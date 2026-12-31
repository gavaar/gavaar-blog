import { FbBatch, generateDocId } from '@app/firebase';

import { Habit, HabitUtils, NonZeroDateString, Task } from '../../entities';

export interface SaveTaskOptions {
  completeGoal?: boolean;
}

export class TaskUpdater {
  private readonly batch = new FbBatch();
  private readonly habit: Habit;
  private readonly task: Task;
  private readonly taskDate: NonZeroDateString;
  private readonly baseUri: string;
  private readonly taskUri: string;
  private readonly today = HabitUtils.today();

  constructor(habit: Habit, task: Task, userId: string) {
    this.habit = { ...habit };
    this.task = { ...task };
    this.baseUri = `non-zero/${userId}/habit/${habit.id}`;
    this.taskDate = HabitUtils.dateToNonZero(new Date(task.date.seconds * 1000));
    this.taskUri = `${this.baseUri}/task/${this.taskDate}`;
  }

  /** Preparation errors throw synchronously. The promise resolves only after the batch commits. */
  save({ completeGoal }: SaveTaskOptions): Promise<{ habit: Habit; taskDate: NonZeroDateString }> {
    this.updateTaskMemory();
    this.updateStreak();
    this.batch.update(this.taskUri, this.task);
    if (completeGoal) this.completeGoal();

    return this.commit();
  }

  private async commit() {
    await this.batch.commit();
    return { habit: this.habit, taskDate: this.taskDate };
  }

  private updateTaskMemory(): void {
    const filteredTasks = this.filterOutdatedTasks();

    const outdatedTaskEffort = Math.max(filteredTasks[this.taskDate]?.effort || 0, 0);
    const updatedTaskEffort = Math.max(this.task.effort || 0, 0);
    const effortDiff = updatedTaskEffort - outdatedTaskEffort;
    this.habit.effort = (this.habit.effort || 0) + effortDiff;

    const { effort, message } = this.task;
    filteredTasks[this.taskDate] = { effort, message };
    this.batch.update(this.baseUri, { latestTasks: filteredTasks });
    this.habit.latestTasks = filteredTasks;
  }

  private updateStreak(): void {
    if (!this.taskIsToday()) return;

    const yesterday = HabitUtils.dateToNonZero(HabitUtils.xDaysAgo(1));
    const yesterdayStreak = this.habit.latestTasks[yesterday]?.streak || 0;
    const todayEffort = this.habit.latestTasks[this.today]?.effort;

    if (todayEffort < 0) return;

    let streak = 0;
    if (todayEffort > 0) {
      streak = yesterdayStreak + 1;
    }
    if (todayEffort === 0) {
      streak = yesterdayStreak;
    }
    this.batch.update(this.baseUri, { latestTasks: { [this.today]: { streak } } });
    this.habit.latestTasks[this.today].streak = streak;
  }

  private completeGoal(): void {
    if (!this.habit.currentGoal || !this.taskIsToday()) return;

    const goalUrl = `${this.baseUri}/goal`;
    const goalId = generateDocId(goalUrl);

    const { title, started } = this.habit.currentGoal;

    this.batch.update(`${goalUrl}/${goalId}`, { goal: title, start: started, end: this.today });
    this.batch.update(this.baseUri, { currentGoal: null });
    delete this.habit.currentGoal;
  }

  private taskIsToday(): boolean {
    return this.today === this.taskDate;
  }

  private filterOutdatedTasks(): Habit['latestTasks'] {
    if (!this.habit) throw Error('Habit ${habitId} does not exist');

    const tasks = { ...this.habit.latestTasks };
    (Object.keys(tasks) as NonZeroDateString[]).forEach((taskDate) => {
      const pivotDate = HabitUtils.dateToNonZero(HabitUtils.xDaysAgo(56));
      if (HabitUtils.dateIsOlderThan(taskDate, pivotDate)) {
        delete tasks[taskDate];
      }
    });

    return tasks;
  }
}
