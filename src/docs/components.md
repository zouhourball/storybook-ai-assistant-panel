# Design System Component Documentation

## Button

**Type:** React component (TypeScript, `.tsx`)

**Description:** The primary interactive element for triggering actions. It is a React functional component that renders a native `<button>` HTML element.

**Props:**
- `primary` (boolean): renders the primary style when true, secondary style when false. Default: `false`
- `label` (string): required — the text content of the button
- `backgroundColor` (string): optional custom background color
- `size` (string): `"small" | "medium" | "large"` — controls button size. Default: `"medium"`
- `onClick` (function): optional click handler

**Usage example:**
```tsx
<Button primary label="Save changes" />
<Button label="Cancel" size="large" onClick={() => handleCancel()} />
```

**Accessibility requirements:**
- Uses `type="button"` by default to prevent accidental form submission
- Use `aria-label` if the button has no visible text

**When to use:** Use for any user-triggered action. Use `primary` for the main call-to-action, leave `primary` false for secondary actions.

**When NOT to use:** Do not use a Button for navigation — use a link instead.

---

## Modal

**Description:** An overlay dialog that focuses user attention on a specific task or information.

**Props:**
- `open` (boolean): controls visibility. Default: `false`
- `title` (string): required — displayed in the modal header
- `size` (string): `"sm" | "md" | "lg" | "fullscreen"`. Default: `"md"`
- `closable` (boolean): shows a close button in the header. Default: `true`
- `onClose` (function): callback triggered when the modal is dismissed

**Accessibility requirements:**
- MUST have `aria-labelledby` pointing to the modal title element
- MUST have `aria-modal="true"` and `role="dialog"`
- Focus MUST be trapped inside the modal when open
- When closed, focus MUST return to the element that triggered it
- The close button MUST have `aria-label="Close"`
- Press Escape key MUST close the modal

**Usage example:**
```html
<ds-modal open title="Confirm deletion" size="sm">
  <p>Are you sure you want to delete this item?</p>
  <ds-button variant="danger">Delete</ds-button>
  <ds-button variant="ghost">Cancel</ds-button>
</ds-modal>
```

**When to use:** For confirmations, focused forms, or content that requires full user attention before continuing.

---

## Input

**Description:** A text input field for collecting user data.

**Props:**
- `label` (string): required — visible label for the field
- `type` (string): `"text" | "email" | "password" | "number" | "search"`. Default: `"text"`
- `placeholder` (string): hint text shown when empty
- `value` (string): controlled value
- `error` (string): error message displayed below the field
- `hint` (string): helper text displayed below the field
- `disabled` (boolean): disables the input. Default: `false`
- `required` (boolean): marks the field as required. Default: `false`

**Accessibility requirements:**
- MUST always have a visible `label` — never use `placeholder` as the only label
- If `required` is true, add `aria-required="true"`
- If `error` is set, add `aria-invalid="true"` and `aria-describedby` pointing to the error message
- Associate label with input using `for` / `id` pair or wrapping

**Usage example:**
```html
<ds-input
  label="Email address"
  type="email"
  required
  error="Please enter a valid email"
  aria-invalid="true"
/>
```

---

## Card

**Description:** A container that groups related content and actions.

**Props:**
- `variant` (string): `"flat" | "elevated" | "outlined"`. Default: `"flat"`
- `interactive` (boolean): adds hover/focus styles if the card is clickable. Default: `false`
- `href` (string): if provided, renders the card as a link
- `padding` (string): `"none" | "sm" | "md" | "lg"`. Default: `"md"`

**Accessibility requirements:**
- If `interactive` is true and `href` is set, the card MUST have a descriptive `aria-label`
- If the card contains an image, the image MUST have a meaningful `alt` attribute
- Interactive cards MUST be keyboard focusable and show a visible focus ring

**Usage example:**
```html
<ds-card variant="elevated" interactive href="/profile" aria-label="View user profile">
  <img src="avatar.png" alt="Profile picture of Jane Doe" />
  <h3>Jane Doe</h3>
</ds-card>
```

---

## Alert

**Description:** A banner component to communicate status messages to the user.

**Props:**
- `type` (string): `"info" | "success" | "warning" | "error"`. Default: `"info"`
- `title` (string): optional bold heading for the alert
- `dismissible` (boolean): shows a close button. Default: `false`
- `icon` (boolean): shows the status icon. Default: `true`

**Accessibility requirements:**
- MUST have `role="alert"` for `error` and `warning` types (announces immediately to screen readers)
- Use `role="status"` for `info` and `success` types
- If `dismissible`, the close button MUST have `aria-label="Dismiss alert"`

**Usage example:**
```html
<ds-alert type="error" title="Submission failed" role="alert">
  Please fix the errors below before continuing.
</ds-alert>
```

---

## Badge

**Description:** A small label used to highlight status, count, or category.

**Props:**
- `variant` (string): `"neutral" | "info" | "success" | "warning" | "error"`. Default: `"neutral"`
- `size` (string): `"sm" | "md"`. Default: `"md"`
- `dot` (boolean): renders as a small colored dot instead of text. Default: `false`

**Accessibility requirements:**
- If `dot` is true and conveys meaning, add visually hidden text or `aria-label` to describe the status
- Do NOT rely on color alone to convey meaning — always pair with text or icon

**Usage example:**
```html
<ds-badge variant="success">Active</ds-badge>
<ds-badge variant="error" dot aria-label="Error status"></ds-badge>
```