import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';

import { Timestamp } from 'firebase/firestore/lite';

import { GavIcon, GavInput, GavRichText, Icon } from '@lib/components';

import { Permissions } from '@app/clients/permissions.service';
import { ViewsTracker } from '@app/clients/views-tracker.service';

import { PostClient } from '../../clients/post.client';
import { BlogPost } from '../../entities/blog-post.types';

const required = Validators.required.bind(Validators);

@Component({
  selector: 'gav-blog-post',
  imports: [DatePipe, ReactiveFormsModule, GavInput, GavRichText, GavIcon],
  templateUrl: './blog-post.html',
  styleUrl: './blog-post.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GavBlogPost {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private permissionsService = inject(Permissions);
  private postClient = inject(PostClient);
  private viewService = inject(ViewsTracker);

  protected blogPost = signal<BlogPost | null>(null);
  protected views = signal(0);
  protected Icon = Icon;
  protected admin = this.permissionsService.admin;
  protected postForm = new FormGroup({
    id: new FormControl('', { nonNullable: true, validators: required }),
    assetURI: new FormControl('', { nonNullable: true }),
    title: new FormControl('', { nonNullable: true, validators: required }),
    description: new FormControl('', { nonNullable: true, validators: required }),
    category: new FormControl(this.postClient.category, {
      nonNullable: true,
      validators: required,
    }),
    content: new FormControl('', { nonNullable: true }),
    date: new FormControl<Timestamp | null>(null),
    updated: new FormControl<Timestamp | null>(null),
  });
  protected showCreated = signal(false);

  constructor() {
    const meta = inject(Meta);
    const postId = this.activatedRoute.snapshot.paramMap.get('id');

    if (postId) {
      this.postForm.controls.id.disable();

      this.postClient
        .post(postId)
        .then((post) => {
          this.viewService
            .increaseViews('posts', postId)
            .then((views) => this.views.set(views))
            .catch(console.error);
          this.blogPost.set(post);

          this.postForm.setValue({
            id: post.id,
            assetURI: post.assetURI,
            category: post.category,
            content: post.content,
            description: post.description,
            title: post.title,
            date: post.date,
            updated: post.updated,
          });
          meta.updateTag({ name: 'description', content: post.description });
        })
        .catch(console.error);
    }
  }

  protected async savePost(): Promise<void> {
    const existing = this.blogPost();

    if (this.postForm.valid && confirm('Save?')) {
      const { id, content, assetURI, category, description, title } = this.postForm.getRawValue();
      const now = Timestamp.now();

      const updatedPost = await this.postClient.savePost({
        ...existing,
        id,
        content,
        assetURI,
        category,
        description,
        title,
        date: existing?.date ?? now,
        updated: now,
      });

      if (!existing) {
        await this.router.navigateByUrl(`${updatedPost.category}/${updatedPost.id}`);
        return;
      }

      this.blogPost.set(updatedPost);
      this.postForm.markAsPristine();
    }
  }
}
