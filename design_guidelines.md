# Design Guidelines: Coach Admin Panel

## Design Approach

**Selected Approach:** Design System (Shadcn/ui + Modern Admin Dashboard)

**References:** Linear's clean data management aesthetic, Vercel Dashboard's modern minimalism, and Notion's information hierarchy

**Core Principles:**
- Data clarity over decoration
- Instant feedback for all actions
- Scannable information architecture
- Progressive disclosure (modals for forms)

---

## Typography System

**Font Family:** Inter (via Google Fonts CDN)

**Hierarchy:**
- **Page Titles:** text-2xl font-semibold (Dashboard section headers)
- **Card/Modal Titles:** text-lg font-semibold
- **Table Headers:** text-sm font-medium uppercase tracking-wide
- **Body Text:** text-sm font-normal (table cells, form labels)
- **Helper Text:** text-xs (form hints, metadata)
- **Buttons:** text-sm font-medium

---

## Layout System

**Spacing Primitives:** Tailwind units of **2, 3, 4, 6, 8, 12, 16**
- Micro spacing (between related elements): 2, 3
- Component internal padding: 4, 6
- Section spacing: 8, 12
- Major layout gaps: 16

**Container Strategy:**
- Main content area: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- Modal content: max-w-2xl
- Forms: max-w-lg within modals

**Grid System:**
- Dashboard cards: grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Form fields: Single column with consistent spacing (space-y-4)

---

## Component Library

### Navigation & Shell

**Top Navigation Bar:**
- Fixed height: h-16
- Contains: Logo/brand, page title, user profile dropdown
- Layout: flex items-center justify-between px-6
- Border bottom: border-b with subtle separator

**Sidebar (Desktop):**
- Width: w-64
- Sections: Dashboard overview, Coaches management, Settings
- Active state: Highlighted background with left border accent
- Sticky positioning for long content

**Mobile Navigation:**
- Hamburger menu icon (Heroicons)
- Slide-in drawer from left
- Overlay backdrop with backdrop-blur-sm

### Data Display

**Coach Table:**
- Full-width responsive table with horizontal scroll on mobile
- **Columns:** Avatar (40px circle), Name, Email, Category (badge), Rating (stars), Status (toggle), Actions (dropdown)
- Row height: Comfortable spacing with py-4
- Alternating row treatment for scannability
- Hover state: Subtle background change
- Empty state: Centered illustration with "Add your first coach" CTA

**Rating Display:**
- 5-star layout using Heroicons star icons
- Filled stars for rating value, outlined for remainder
- Size: w-4 h-4 with gap-0.5 between stars
- Display inline with rating number: "4.5" in text-sm

**Status Badge:**
- Pill-shaped: rounded-full px-3 py-1 text-xs font-medium
- Active: Solid treatment with icon indicator
- Inactive: Muted treatment with outline style
- Include dot indicator (w-1.5 h-1.5 rounded-full)

**Category Badge:**
- Rounded-md px-2 py-1 text-xs font-medium
- Variants for Fitness, Yoga, Cricket, etc.
- Icon prefix optional (from Heroicons)

### Interactive Elements

**Action Buttons:**
- **Primary CTA** (Add Coach): Solid background, px-4 py-2, rounded-md, shadow-sm
- **Secondary** (Cancel, Close): Outline style with border
- **Danger** (Delete): Destructive variant
- **Icon Buttons** (Table actions): p-2 rounded-md, hover background
- All buttons: transition-colors duration-200

**Table Action Menu:**
- Dropdown trigger: Three-dot icon (Heroicons ellipsis-vertical)
- Menu items: Edit, View details, Delete with icons
- Hover states with background transition
- Divide items with separator for Delete action

**Search & Filter Bar:**
- Layout: flex gap-4 items-center mb-6
- **Search input:** flex-1 max-w-md with leading search icon
- **Category filter:** Dropdown select, min-w-[200px]
- **Add Coach button:** ml-auto (pushed right)
- Mobile: Stack vertically with full-width elements

**Status Toggle:**
- Switch component (Shadcn/ui style)
- Width: w-11, Height: h-6
- Animated transition: transition-all duration-200
- Active indicator slides left/right
- Click area extends beyond visual element

### Forms & Modals

**Add/Edit Coach Modal:**
- Overlay: backdrop with backdrop-blur-sm
- Panel: Centered, max-w-2xl, rounded-lg, shadow-2xl
- Header: Sticky with title, close button (X icon), border-bottom
- Body: p-6 with max-h-[calc(100vh-200px)] overflow-y-auto
- Footer: Sticky with action buttons, border-top

**Form Layout:**
- Labels: text-sm font-medium mb-1.5
- Input fields: Full-width with h-10, rounded-md, border, px-3
- Focus state: Ring treatment (ring-2 ring-offset-2)
- Error state: Border treatment with error text below (text-xs text-red-600 mt-1)
- Helper text: text-xs below input in muted tone

**Field Structure:**
- Name: Text input with placeholder "John Doe"
- Email: Email input with validation icon (checkmark when valid)
- Category: Select dropdown with icon indicators
- Rating: Star selector (interactive, click to set rating)
- Status: Radio group or toggle (Active/Inactive)
- Spacing between fields: space-y-5

**Delete Confirmation Dialog:**
- Smaller modal: max-w-md
- Warning icon: Large (w-12 h-12) in danger treatment
- Title: "Delete Coach?"
- Description: "This action cannot be undone. Coach name will be permanently removed."
- Actions: Cancel (secondary) + Delete (danger), gap-3

### Notifications

**Toast System:**
- Position: Fixed top-right with top-4 right-4
- Width: w-96 max-w-full
- Variants: Success (checkmark icon), Error (X icon), Loading (spinner)
- Auto-dismiss: 3-5 seconds with progress bar
- Animation: Slide-in from right with fade
- Stack multiple toasts with gap-2

---

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px (sm)
- Tablet: 768px - 1024px (md)
- Desktop: > 1024px (lg)

**Mobile Adaptations:**
- Table: Horizontal scroll or card-based layout
- Sidebar: Hidden, accessible via hamburger menu
- Search/Filter: Stack vertically, full-width
- Modal: Full-screen on mobile with slide-up animation
- Reduce padding: px-4 on mobile vs px-8 on desktop

---

## Animations

**Use Sparingly:**
- Modal enter/exit: Scale + fade (duration-200)
- Toast notifications: Slide + fade (duration-300)
- Dropdown menus: Fade in (duration-150)
- Status toggle: Smooth slide (duration-200)
- **Avoid:** Page transitions, decorative animations, scroll effects

---

## Icons

**Library:** Heroicons (via CDN)

**Usage:**
- Search: magnifying-glass
- Filter: funnel
- Add: plus
- Edit: pencil
- Delete: trash
- Menu: ellipsis-vertical
- Close: x-mark
- Star (rating): star (solid/outline)
- Status indicator: check-circle
- Consistent size: w-5 h-5 for buttons, w-4 h-4 for inline elements

---

## Images

This admin panel does not require a hero section or decorative imagery. Focus on:
- **User avatars:** 40px circles with fallback initials
- **Empty states:** Simple icon-based illustrations (use Heroicons composed)
- **Logo:** Simple text or icon in navigation bar