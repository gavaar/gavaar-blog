# GavEgoHeader

Component

```typescript
import { GavEgoHeader } from '@lib/components';
```

Template

```html
<gav-ego-header profileImgUrl="assets/me.jpg" backgroundImgUrl="assets/default_background.png">
  <button class="gav-ego-header__left">
    I'm a button that will show on the left side of the header
  </button>
  <button class="gav-ego-header__right">
    I'm a button that will show on the right side of the header
  </button>
</gav-ego-header>
```

## Inputs

**profileImgUrl**: the profile image for the header (the one in the middle).

- does not default to anything. it is **required**.

**backgroundImgUrl**: the backgroundUrl for the header.

- does not default to anything. it is **required**.

Clicking the portrait navigates to `/`.
