import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Permissions } from '@app/clients/permissions.service';
import { GavLoading } from '@app/components';
import { BgImgUrlPipe } from '@app/pipes/bg-img-url.pipe';

import { PostClient } from '../../clients/post.client';

@Component({
  selector: 'gav-post-list',
  imports: [DatePipe, RouterLink, BgImgUrlPipe, GavLoading],
  templateUrl: './post-list.html',
  styleUrl: './post-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GavPostList {
  private readonly postService = inject(PostClient);
  private readonly data = inject(ActivatedRoute).snapshot.data as {
    title: string;
    description?: string;
  };

  protected readonly title = this.data.title;
  protected readonly description = this.data.description;
  protected posts = this.postService.cache.list;
  protected readonly admin = inject(Permissions).admin;

  // Admin stuff
  deletePost(id: string): void {
    if (confirm('Sure?')) {
      this.postService.deletePost(id).catch(console.error);
    }
  }
}
