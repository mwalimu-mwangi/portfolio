# Portfolio Website Design Guidelines

## Design Approach: Reference-Based (Productivity/Professional)
Taking inspiration from modern portfolio sites like Notion, Linear, and GitHub profiles for clean, professional aesthetics while maintaining visual appeal for showcasing work.

## Core Design Elements

### A. Color Palette
**Dark Mode (Primary):**
- Background: 222 14% 8% (deep charcoal)
- Surface: 224 12% 12% (elevated cards)
- Primary: 217 91% 60% (professional blue)
- Text: 210 40% 95% (soft white)
- Accent: 142 76% 36% (success green for contact/CTA)

**Light Mode:**
- Background: 0 0% 98% (clean white)
- Surface: 220 14% 96% (subtle gray cards)
- Primary: 217 91% 45% (deeper professional blue)
- Text: 222 84% 5% (rich black)
- Accent: 142 76% 36% (consistent green)

### B. Typography
**Primary:** Inter via Google Fonts (clean, professional)
**Secondary:** JetBrains Mono for code snippets
**Hierarchy:** 
- Hero: text-5xl font-bold
- Section headers: text-3xl font-semibold
- Body: text-base leading-relaxed
- Captions: text-sm text-muted

### C. Layout System
**Tailwind Spacing:** Use units 2, 4, 6, 8, 12, 16
- Consistent padding: p-6, p-8
- Section spacing: py-16, py-20
- Component gaps: gap-4, gap-6
- Max width: max-w-6xl mx-auto

### D. Component Library

**Public Site Components:**
- Hero: Full-width with gradient overlay, centered content, dual CTAs
- Skills Grid: Icon + progress bar cards with hover states
- Project Cards: Screenshot, title, tech stack tags, links
- Pricing Tables: Clean 2-column layout (Software vs Repair)
- Contact Form: Floating labels, validation states
- Navigation: Sticky header with smooth scroll links

**Admin Dashboard:**
- Sidebar Navigation: Collapsible with section icons
- Data Tables: Sortable headers, action buttons
- Modal Forms: Overlay editing for skills/projects
- Stats Cards: Key metrics with subtle icons
- Message List: Inbox-style with read/unread states

### E. Visual Treatments

**Cards & Surfaces:**
- Subtle shadows: shadow-sm, shadow-lg for elevation
- Border radius: rounded-lg, rounded-xl
- Border: border border-gray-200/10 in dark mode

**Interactive Elements:**
- Smooth transitions: transition-all duration-200
- Hover states: Subtle scale and shadow changes
- Loading states: Skeleton loaders for dynamic content

**Hero Section:**
- Background: Subtle gradient from primary to darker shade
- Overlay: Semi-transparent for text readability
- CTA Buttons: Primary solid + outline variant with blur backgrounds

## Responsive Strategy
**Mobile-First Approach:**
- Stack hero content vertically on mobile
- Single-column skill/project grids below md breakpoint
- Collapsible admin sidebar on mobile
- Touch-friendly button sizes (min 44px)

## Special Considerations

**Dark Mode Implementation:**
- System preference detection on load
- Toggle in header (sun/moon icon)
- Consistent across all forms and inputs
- Smooth theme transitions

**Performance:**
- Lazy load project images
- Optimize skill icons via CDN
- Minimal animations (fade-ins only)
- Progressive enhancement

**Accessibility:**
- High contrast ratios (4.5:1 minimum)
- Focus indicators on all interactive elements
- Semantic HTML structure
- Alt text for all images

**Images:**
- Hero: Professional headshot or workspace photo (optional)
- Projects: Screenshot thumbnails (16:9 aspect ratio)
- Skills: Icon library (Heroicons or similar)
- No large decorative images to maintain fast loading

This design creates a professional, trustworthy presence suitable for both software development and repair services while providing a robust admin experience for content management.