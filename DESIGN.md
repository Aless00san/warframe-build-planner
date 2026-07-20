# Frontend Design Document

## 1. Project Overview

This document defines the visual direction and component design for the Warframe build planner web application. The goal is a modern, clean, sci-fi-tinged UI that feels at home in the Warframe universe while remaining readable, fast, and easy to maintain.

**Brand name:** `TENNOFORGE`. A short, memorable portmanteau of *Tenno* (Warframe's player faction) and *forge* (crafting/building). Confirmed.

---

## 2. Design Principles

- **Dark-first, blue-led.** The signature palette is deep navy/black with a vivid blue accent. The light theme is a clean, airy inversion.
- **Modern app, not game UI.** Avoid over-the-top sci-fi chrome; keep it clean, card-based, and information-dense where useful.
- **One signature element.** The *subtle hex-grid background* and *in-game mod grid preview* are the distinctive pieces. Everything else stays quiet and disciplined.
- **Clarity over decoration.** Every visual choice should serve navigation or comprehension.

---

## 3. Color Palette

### Dark Theme (`dark`)

| Token | Hex | Usage |
|-------|-----|-------|
| `bg-primary` | `#11121F` | Main page background |
| `bg-secondary` | `#111827` | Cards, panels, secondary surfaces |
| `bg-tertiary` | `#1A2332` | Hover states, raised inputs, dropdowns |
| `border` | `#243447` | Card borders, dividers, input borders |
| `border-focus` | `#0EA5E9` | Focus rings, active borders |
| `text-primary` | `#F8FAFC` | Headings, primary text |
| `text-secondary` | `#94A3B8` | Muted text, labels, timestamps |
| `text-tertiary` | `#64748B` | Disabled, placeholders |
| `accent-blue` | `#0EA5E9` | Primary buttons, links, active tabs |
| `accent-blue-hover` | `#38BDF8` | Hovers on accent elements |
| `accent-gold` | `#F59E0B` | Forma count, premium highlights, ratings |
| `accent-gold-hover` | `#FBBF24` | Hovers on gold elements |
| `accent-red` | `#EF4444` | Errors, destructive actions |
| `accent-green` | `#22C55E` | Success, online indicators |

### Light Theme (`light`)

| Token | Hex | Usage |
|-------|-----|-------|
| `bg-primary` | `#F8FAFC` | Main page background |
| `bg-secondary` | `#FFFFFF` | Cards, panels |
| `bg-tertiary` | `#E2E8F0` | Hover states, raised inputs |
| `border` | `#CBD5E1` | Card borders, dividers |
| `border-focus` | `#0284C7` | Focus rings |
| `text-primary` | `#0F172A` | Headings, primary text |
| `text-secondary` | `#475569` | Muted text, labels |
| `text-tertiary` | `#94A3B8` | Disabled, placeholders |
| `accent-blue` | `#0284C7` | Primary buttons, links, active tabs |
| `accent-blue-hover` | `#0EA5E9` | Hovers |
| `accent-gold` | `#D97706` | Forma count, premium highlights |
| `accent-gold-hover` | `#F59E0B` | Hovers on gold elements |
| `accent-red` | `#DC2626` | Errors |
| `accent-green` | `#16A34A` | Success |

---

## 4. Typography

- **Font family:** `Inter` (Google Fonts) for all text. No display font.
- **Weights:**
  - Headings: `700`–`800`
  - Body: `400`–`500`
  - Labels / badges: `600`
  - Numbers / stats: `600` (tabular-nums where applicable)

### Type Scale

| Level | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| `display` | 2.5rem / 40px | 800 | 1.1 | Hero headline |
| `h1` | 2rem / 32px | 700 | 1.2 | Page title |
| `h2` | 1.5rem / 24px | 700 | 1.3 | Section title |
| `h3` | 1.25rem / 20px | 700 | 1.4 | Card title |
| `h4` | 1rem / 16px | 600 | 1.4 | Subsection |
| `body` | 0.875rem / 14px | 400 | 1.5 | Paragraphs |
| `small` | 0.75rem / 12px | 500 | 1.5 | Badges, timestamps, meta |
| `tiny` | 0.6875rem / 11px | 600 | 1.4 | Stat numbers, labels |

---

## 5. Background & Signature

- **Background:** a very dark navy (`#11121F`) in dark mode, very light blue-grey (`#F8FAFC`) in light mode.
- **Hex-grid pattern:** subtle, low-contrast SVG overlay, 1px stroke, 8% opacity. It covers the entire viewport behind content and does not scroll with content (fixed position).
- **Light mode pattern:** same hex grid, but at 4% opacity so it does not clutter the clean look.

The hex grid is the *signature* visual element. It should be faint enough that text remains easy to read.

---

## 6. Layout

### Global Container

- Max-width: `1440px`
- Horizontal padding: `1rem` on mobile, `2rem` on tablet, `3rem` on desktop
- Vertical padding: `2rem` top, `3rem` bottom

### Top Navigation

- Fixed/sticky top bar, height `64px`.
- Background: `bg-secondary` with 80% opacity and a backdrop blur (`backdrop-filter: blur(12px)`).
- Border-bottom: 1px `border`.
- Left: logo + brand name.
- Center/left: nav links `Home`, `Builds`, `Manage Builds`, `Profile`.
- Right: theme toggle, auth button (login / user avatar + dropdown).
- Active link: accent-blue underline or pill background.
- Mobile: hamburger menu with slide-out drawer.

### Page Structure

- Pages are vertically stacked sections:
  1. **Hero / page header** (optional, full-width)
  2. **Toolbar / filters** (sticky below nav if needed)
  3. **Content area** (cards, grids, forms)

---

## 7. Component Design

### Buttons

- **Primary:** `accent-blue` background, white text, `6px` border-radius, `0.75rem` font, `0.625rem 1.25rem` padding, `600` weight.
- **Secondary:** transparent background, `border` color border, `text-primary` text.
- **Ghost:** transparent, no border, text only with hover background.
- **Hover:** lift slightly (`translateY(-1px)`) and brighten background.
- **Focus:** `2px` accent-blue ring with `2px` offset.

### Cards

- Background: `bg-secondary`.
- Border: `1px solid border`.
- Border-radius: `12px`.
- Shadow: subtle, only on hover (`0 4px 24px rgba(0,0,0,0.15)` in dark; `0 2px 12px rgba(0,0,0,0.06)` in light).
- Padding: `1rem`.

### Inputs

- Background: `bg-secondary` in dark, `bg-tertiary` in light.
- Border: `1px solid border`.
- Border-radius: `8px`.
- Height: `40px`.
- Focus: `border-focus` color.

### Badges

- Small pill-shaped labels.
- Categories: blue/ghost style.
- Stats (forma, endo): gold/grey style.

### Mod Grid (In-Game Preview)

- A compact, scaled-down version of the in-game mod grid.
- Warframe: 3 rows × 5 mod slots (15 total) + 2 arcane slots.
- Weapons: shaped to match the weapon type (e.g., 2 rows × 4 for rifles, 2 rows × 3 for melee, etc.).
- Each slot is a square with a subtle border.
- Empty slots: 20% opacity of border color.
- Occupied slots: mod icon with a colored border matching the mod polarity/type.
- The grid is not interactive on cards; on the build detail page it becomes interactive.

### Stat Strip

- Vertical or horizontal mini panel on the edge of a card or detail page.
- Shows key stats as label + value pairs.
- Uses `tiny` text and `text-secondary` for labels, `text-primary` for values.
- Example stats on cards: armor, health, energy, shields, duration, range, strength, efficiency.

---

## 8. Page-by-Page Structure

### Home

1. **Hero section**
   - Large headline: "Forge your perfect Warframe loadout."
   - Subtext: "Create, share, and discover builds for Warframes, weapons, and more."
   - CTA buttons: "Create a Build" (primary) and "Browse Builds" (secondary).
   - Background: hero can have a subtle gradient or no extra treatment beyond the global hex grid.
2. **Featured / top builds**
   - Section title: "Top Builds This Week"
   - Horizontal row of 3–4 wide build cards, or a grid of cards.
3. **Item categories**
   - Grid of category cards: Warframes, Primary, Secondary, Melee, Archwing, Companions.
4. **Recent builds**
   - Vertical list of wide build cards.

### Builds (Feed)

1. **Page header**
   - Title: "Builds"
   - Search input + category filter tabs + sort dropdown.
2. **Filter bar**
   - Tabs: All, Warframes, Primary, Secondary, Melee, etc.
   - Sort: Newest, Top Rated, Most Liked, Most Forma.
3. **Build grid**
   - Wide horizontal cards in a 1-column list (desktop can optionally show 2 columns if cards are compact enough).
   - Cards are the primary unit of this page.

### Build Card (Wide Horizontal)

From left to right:
1. **Item thumbnail** — 80×80px square, rounded `8px`.
2. **Meta column** —
   - Breadcrumb header: `WARFRAME / MESA` (all caps, `tiny`, `text-secondary`).
   - Build name: `h3`.
   - Author row: avatar + username + relative timestamp.
   - Resource badges: forma count, endo placeholder.
3. **Mod grid preview** — compact in-game grid.
4. **Stats strip** — vertical list of key stats (e.g., armor, health, shields, strength, duration, range, efficiency).

Hover: card lifts slightly and shadow increases.

### Build Detail

1. **Hero header**
   - Large item image (128px or 160px).
   - Breadcrumb: category + item name.
   - Build name + author + date.
   - Action buttons: edit, delete (owner), favorite, upvote, share.
2. **Two-column layout**
   - **Left/main (65–70%):**
     - Full in-game mod grid (interactive on hover/click).
     - Mod list with names and ranks.
     - Arcanes, forma, helminth sections.
     - Description.
   - **Right sidebar (30–35%):**
     - Stats panel (armor, health, shields, energy, etc.).
     - Build metadata: visibility, forma count, endo, creation date.
     - Tags.
     - Likes / rating mini card.
3. **Comments / ratings** (future)

### Manage Builds

1. **Page header**: "Your Builds" + "Create New Build" button.
2. **Tabs / filters**: All, Public, Unlisted, Private.
3. **List/table** or cards showing owned builds with quick actions: edit, delete, change visibility.

### Create / Edit Build

1. **Step header** or flat form.
2. **Sections:**
   - Item selection (searchable selector).
   - Build name + description + visibility.
   - Mod slots (interactive mod grid).
   - Mod selector modal/popover.
   - Arcanes, forma, helminth, polarities.
3. **Sticky footer** with save/cancel.

### Profile

1. **Header**: avatar, username, join date.
2. **Stats**: builds created, total likes, reputation.
3. **Tabs**: Public Builds, Favorites, Settings.

### Auth (Login / Register)

1. **Centered card** on a clean page with the hex-grid background.
2. Form fields: email, password, confirm password.
3. Primary submit button, link to toggle login/register.

### Not Found

1. Clean centered message with a return-home button.

---

## 9. Theme System

- CSS variables are the source of truth.
- A `data-theme` attribute on `<html>` switches between `dark` and `light`.
- Theme toggle in the top nav.
- Default: `dark` (matches Warframe's signature look).
- Persist preference in `localStorage`.
- Use `@media (prefers-color-scheme: light)` as a fallback if no user preference exists.

---

## 10. Responsive Breakpoints

| Breakpoint | Width | Notes |
|------------|-------|-------|
| `mobile` | < 640px | Single column, stacked cards, hamburger menu |
| `tablet` | 640–1024px | 2-column grids, simplified cards |
| `desktop` | 1024–1440px | Full layout |
| `wide` | > 1440px | Centered max-width container |

On mobile, the wide horizontal build card may collapse to:
- item thumbnail + meta on top,
- mod grid preview below (scrollable horizontally),
- stats strip as a horizontal row below the grid.

---

## 11. Icons & Imagery

- **Icons:** `Phosphor Icons` (modern, clean, consistent) or `Heroicons`.
- **Item images:** continue using wiki image URLs with a fallback placeholder.
- **Fallback placeholder:** a hexagon silhouette with a question mark or item category icon.
- **No custom illustrations** for the first pass; rely on the hex grid and item images for visual interest.

---

## 12. Motion & Micro-interactions

- **Page transitions:** fade in on route change (200ms ease-out).
- **Card hover:** `translateY(-2px)` + shadow increase (150ms ease).
- **Button hover:** background color brighten + slight lift.
- **Mod slot hover:** border glow (accent-blue) and tooltip with mod name.
- **Skeleton loading:** pulsing `bg-tertiary` blocks for cards and images.
- **No heavy animations** — keep the app snappy and avoid an "AI-generated" feel.

---

## 13. Open Decisions

These are the items that should be confirmed before implementation begins:

1. **Brand name:** `TENNOFORGE` is proposed. Confirm or replace.
2. **Accent color:** `accent-blue` is `#0EA5E9` (cyan-ish). If you want a deeper Warframe blue, we can shift to `#2563EB`.
3. **Build card layout:** confirmed wide horizontal card with stats strip on either side.
4. **Build detail layout:** confirmed left/main + right-sidebar split.

Once these are confirmed, implementation can begin.
