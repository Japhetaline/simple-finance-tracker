# Simple Finance Tracker – Design Guidelines

## Theme
- Light theme with soft palette
  - Primary accents: muted blue (e.g., `#3B82F6` via `text-blue-500`) and green (e.g., `#10B981` via `text-green-500`).
  - Backgrounds mostly white or subtle gray (`bg-white`, `bg-gray-50`).

## Typography
- Font: system stack (default in project)
- Headings: larger scale (`text-2xl`/`text-3xl`, bold)
- Body: comfortable reading (`text-base`, `leading-relaxed`)

## Components
- Cards: `rounded-2xl shadow-md p-4 bg-white`
- Buttons: `px-4 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500`
- Inputs: `p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500`

## Layout
- Mobile-first
- Content width: `max-w-5xl mx-auto px-4`
- Spacing scale: 2/4/8/16 → `gap-1 gap-2 gap-4 gap-8` and `p-1 p-2 p-4 p-8`

## Accessibility
- Ensure sufficient color contrast for text and UI
- Always provide visible focus styles (`focus:ring-*`, `focus:outline-none`)
- Use semantic HTML (`<header>`, `<main>`, `<nav>`, `<button>`, `<label>`)

## Tailwind Examples

### Card
```html
<section class="rounded-2xl shadow-md p-4 bg-white">
  <h3 class="text-lg font-semibold mb-2">Card Title</h3>
  <p class="text-sm text-gray-600">Card content...</p>
  <button class="mt-3 px-4 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">Action</button>
  <button class="mt-3 ml-2 px-4 py-2 rounded-lg font-medium bg-gray-100 text-gray-900 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300">Secondary</button>
 </section>
```

### Header
```html
<header class="w-full border-b bg-white">
  <nav class="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
    <h1 class="text-lg font-semibold">Simple Finance Tracker</h1>
    <div class="flex gap-4 text-sm">
      <a class="hover:underline">Dashboard</a>
      <a class="hover:underline">Transactions</a>
    </div>
  </nav>
 </header>
```

### Input Row
```html
<div class="flex flex-col gap-2">
  <label for="amount" class="text-sm font-medium">Amount</label>
  <input id="amount" type="number" class="p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />
</div>
```


