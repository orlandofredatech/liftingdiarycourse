# Clerk Sign In / Sign Up Back Button Bug

## Symptom

Clicking **Sign In** or **Sign Up**, then pressing the browser's **Back** button, caused the buttons to become unresponsive. Clicking them again did nothing.

## Root Cause

`<SignInButton>` and `<SignUpButton>` default to `mode="redirect"`. In redirect mode, clicking the button navigates the browser away from the app to Clerk's externally hosted sign-in/sign-up page (e.g., `https://accounts.<your-domain>.com/sign-in`).

When the user presses the browser Back button, Next.js App Router restores the previous page from the back/forward cache (bfcache) or performs a client-side navigation back to `/`. However, Clerk's JavaScript SDK does not fully re-initialize in this scenario — its internal state (the `ClerkJS` instance and its event listeners) is out of sync with the restored DOM. As a result, the buttons render but their click handlers are non-functional.

## Fix

Switch both buttons to `mode="modal"`:

```tsx
<SignInButton mode="modal" />
<SignUpButton mode="modal" />
```

In modal mode, clicking a button opens an overlay on top of the current page. The browser never navigates away, so:

- There is no back-button navigation to trigger the re-initialization problem.
- Clerk's JS state remains intact for the full lifetime of the page.
- The user experience is smoother — dismissing the modal returns focus to the page instantly.

## Files Changed

- `src/app/layout.tsx` — added `mode="modal"` to both `<SignInButton>` and `<SignUpButton>`
