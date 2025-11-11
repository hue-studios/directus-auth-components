# Directus Auth Components

Complete authentication component library for Directus + Nuxt with GSAP animations and toast notifications.

## 🎨 Features

- ✅ Complete auth flows (login, register, password reset, invitations)
- ✨ Smooth GSAP animations for validation and errors
- 🎯 Vue Sonner toast notifications
- 🎨 Shadcn-vue components integration
- 📦 Zero duplication with peer dependencies
- 🔒 Type-safe with TypeScript

## 📦 Installation

```bash
pnpm add @your-org/directus-auth-components

# Install peer dependencies
pnpm add @vueuse/core vee-validate zod @vee-validate/zod gsap vue-sonner
```

## 🚀 Setup

### 1. Install Shadcn-vue components

```bash
npx shadcn-vue@latest init
npx shadcn-vue@latest add button card input form alert
```

### 2. Add Sonner to your app

```vue
<!-- app.vue or layout -->
<script setup>
import { Toaster } from 'vue-sonner'
</script>

<template>
  <div>
    <Toaster position="top-right" />
    <NuxtPage />
  </div>
</template>
```

### 3. Ensure Directus layer is configured

Your project must have the directus-api layer with `useDirectusAuth()` composable.

## 📖 Usage

### Login Form

```vue
<script setup>
import { AuthLoginForm } from '@your-org/directus-auth-components'
</script>

<template>
  <AuthLoginForm 
    :show-o-auth="true"
    redirect-to="/dashboard"
    @success="handleSuccess"
    @error="handleError"
  />
</template>
```

### Register Form

```vue
<script setup>
import { AuthRegisterForm } from '@your-org/directus-auth-components'
</script>

<template>
  <AuthRegisterForm 
    redirect-to="/login"
    @success="handleSuccess"
    @error="handleError"
  />
</template>
```

### Password Reset Request

```vue
<script setup>
import { AuthPasswordResetRequestForm } from '@your-org/directus-auth-components'
</script>

<template>
  <AuthPasswordResetRequestForm 
    @success="handleSuccess"
    @error="handleError"
  />
</template>
```

### Password Reset

```vue
<script setup>
import { AuthPasswordResetForm } from '@your-org/directus-auth-components'

const route = useRoute()
const token = route.query.token as string
</script>

<template>
  <AuthPasswordResetForm 
    :token="token"
    redirect-to="/login"
    @success="handleSuccess"
    @error="handleError"
  />
</template>
```

### Accept Invitation

```vue
<script setup>
import { AuthAcceptInviteForm } from '@your-org/directus-auth-components'

const route = useRoute()
const token = route.query.token as string
</script>

<template>
  <AuthAcceptInviteForm 
    :token="token"
    redirect-to="/dashboard"
    @success="handleSuccess"
    @error="handleError"
  />
</template>
```

## 🎭 Animation Features

All components include:
- ✨ Smooth entrance animations
- 🔥 Shake animation on validation errors
- 💫 Pulse animation on form errors
- 🎉 Success bounce on completion
- 🔄 Loading state animations

## 🎨 Customization

### Custom Animations

```typescript
import { useFormAnimations } from '@your-org/directus-auth-components'

const { animateError, animateSuccess } = useFormAnimations()

// Use in your own components
animateError(element)
animateSuccess(element)
```

### Import Utilities

```typescript
import { shakeAnimation, fadeInUp, pulseError } from '@your-org/directus-auth-components/utils/animations'

shakeAnimation(element)
fadeInUp(element, 0.2)
pulseError(element)
```

## 📋 Component Props

### All Forms Support

- `title` - Form title
- `description` - Form description
- Events: `@success`, `@error`

### Specific Props

**AuthLoginForm**
- `showOAuth: boolean` - Show OAuth buttons (default: true)
- `redirectTo: string` - Redirect after success (default: '/')

**AuthRegisterForm**
- `redirectTo: string` - Redirect after success (default: '/login')

**AuthPasswordResetForm**
- `token: string` - Reset token from URL (required)
- `redirectTo: string` - Redirect after success (default: '/login')

**AuthAcceptInviteForm**
- `token: string` - Invitation token from URL (required)
- `redirectTo: string` - Redirect after success (default: '/')

## 🔧 Development

```bash
# Install dependencies
pnpm install

# Build library
pnpm build

# Watch mode
pnpm dev

# Type check
pnpm typecheck
```

## 📦 Peer Dependencies

Ensure these are installed in your parent project:
- `@vueuse/core` ^10.0.0
- `vee-validate` ^4.12.0
- `zod` ^3.22.0
- `@vee-validate/zod` ^4.12.0
- `vue` ^3.3.0
- `gsap` ^3.12.0
- `vue-sonner` ^1.0.0
- `nuxt` ^3.0.0

## 📄 License

MIT
