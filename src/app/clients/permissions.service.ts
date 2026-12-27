import { computed, effect, inject, Injectable, signal } from '@angular/core';

import { readFbDocument } from '@app/firebase';

import { AuthClient } from './auth.client';

type PermissionMap = { admin: boolean };
const DEFAULT_PERMISSIONS: PermissionMap = { admin: false };

@Injectable({ providedIn: 'root' })
export class Permissions {
  private authUser = inject(AuthClient).user;
  private permissions = signal<PermissionMap>(DEFAULT_PERMISSIONS);
  admin = computed(() => this.permissions().admin);

  constructor() {
    effect(() => {
      const userUid = this.authUser()?.uid;

      if (userUid) {
        readFbDocument<PermissionMap>(`permissions/${userUid}`)
          .then((perms) => this.permissions.set(perms || DEFAULT_PERMISSIONS))
          .catch(console.error);
      }
    });
  }
}
