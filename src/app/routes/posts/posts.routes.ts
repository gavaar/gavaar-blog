import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router, Routes } from '@angular/router';

import { POST_CATEGORY, PostClient } from './clients/post.client';
import { BlogPost } from './entities/blog-post.types';

const loadPost = async (
  activatedRouteSnapshot: ActivatedRouteSnapshot,
): Promise<BlogPost | undefined> => {
  const postService = inject(PostClient);
  const router = inject(Router);
  const id = activatedRouteSnapshot.paramMap.get('id');
  const category = inject(POST_CATEGORY);

  if (!id) return;
  try {
    const post = await postService.post(id);
    return post;
  } catch {
    router.navigateByUrl(category).catch(console.error);
  }
  return;
};

const loadTitle = async (activatedRouteSnapshot: ActivatedRouteSnapshot): Promise<string> => {
  const bp = await loadPost(activatedRouteSnapshot);
  return `Gavaar | ${bp?.title || ''}`;
};

const loadPortrait = async (activatedRouteSnapshot: ActivatedRouteSnapshot): Promise<string> => {
  const bp = await loadPost(activatedRouteSnapshot);
  return bp?.assetURI || '';
};

export const POST_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./routes/post-list/post-list').then((c) => c.GavPostList),
  },
  {
    path: 'new',
    loadComponent: () => import('./routes/blog-post/blog-post').then((c) => c.GavBlogPost),
  },
  {
    path: ':id',
    loadComponent: () => import('./routes/blog-post/blog-post').then((c) => c.GavBlogPost),
    title: loadTitle,
    resolve: { portrait: loadPortrait },
  },
];
