import { inject, Injectable, InjectionToken } from '@angular/core';

import { GavListCache } from '@lib/helpers';

import {
  deleteFbDocument,
  readFbCollection,
  readFbDocument,
  updateFbDocument,
} from '@app/firebase';

import { BlogPost } from '../entities/blog-post.types';

export const POST_CATEGORY = new InjectionToken<string>('post_category', {
  providedIn: 'root',
  factory: () => 'default',
});

@Injectable()
export class PostClient {
  category = inject(POST_CATEGORY);
  private readonly pendingPosts = new Map<string, Promise<BlogPost>>();

  cache = new GavListCache<BlogPost>(
    readFbCollection<BlogPost>('posts', {
      orderBy: 'date',
      limit: 12,
      asMap: true,
      where: ['category', '==', this.category],
    }),
  );

  /** Concurrent callers share a read. A failed read can be retried immediately. */
  post(id: string): Promise<BlogPost> {
    const foundPost = this.cache.get(id);
    if (foundPost) return Promise.resolve(foundPost);

    const pending = this.pendingPosts.get(id);
    if (pending) return pending;

    const request = readFbDocument<BlogPost>(`posts/${id}`)
      .then((post) => {
        this.cache.put(post);
        return post;
      })
      .finally(() => {
        this.pendingPosts.delete(id);
      });

    this.pendingPosts.set(id, request);
    return request;
  }

  async savePost(post: Partial<BlogPost> & { id: string }): Promise<BlogPost> {
    const { id, ...updatedPost } = post;

    await updateFbDocument(`posts/${id}`, updatedPost);
    this.cache.put(post);
    return this.cache.listMap()[id];
  }

  async deletePost(id: string): Promise<void> {
    await deleteFbDocument(`posts/${id}`);
    this.cache.delete(id);
  }
}
