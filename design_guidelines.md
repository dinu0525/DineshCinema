# Design Guidelines for Dinesh Singh Portfolio Website

## Design Approach
**Reference-Based Approach**: Cinematic, premium portfolio aesthetic inspired by high-end creative studios and video production houses. Focus on visual storytelling, generous whitespace, and smooth, polished interactions that mirror the quality of video editing work showcased.

## Color Palette
- **Background**: Dark charcoal `#0F1724`
- **Primary Accent**: Warm amber `#FFBB00` 
- **Neutral**: Soft off-white `#F7F8FA`
- **Highlight**: Subtle emerald `#37E21E` (micro-details only)

## Typography
- **Headings**: Poppins (bold, confident, large scale)
- **Body**: Inter (comfortable line-height, excellent readability)
- **Hierarchy**: Large, cinematic headlines with generous spacing

## Layout System
- **Grid**: 12-column responsive grid
- **Spacing**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- **Philosophy**: Generous negative space, large airy sections, premium browsing experience

## Component Library

### Hero Section (Homepage)
- Full-viewport cinematic section with subtle animated gradient background or muted looping video
- Large headline: "We turn messy footage into cinematic ads"
- Sub-headline: "Fast edits. Cinematic sound design. Motion graphics that convert."
- Dual CTAs: "See Work" (primary, amber) and "Get a Quote" (secondary, outlined)
- Buttons on gradient/video must have blurred backgrounds for readability

### Introduction Section
- Personal introduction block below hero
- Warm, conversational text introducing Dinesh Singh
- Centered or left-aligned depending on viewport

### Services Preview
- Clean grid layout showcasing service categories
- Icon or visual representation for each service type
- Hover micro-interactions with subtle lift and glow

### Featured Work Slider
- Horizontal carousel showcasing 6-8 portfolio pieces
- Video thumbnails with 3-second WebM preview loops on hover
- Smooth transitions, drag-to-scroll capability
- Category tags visible on each card

### Process Breakdown
- Three-column layout: Plan → Edit → Deliver
- Icon/number for each step
- Brief description under each phase
- Connected with subtle lines or progression indicators

### Portfolio Grid (Portfolio Page)
- Filterable masonry or standard grid
- Category filters: Ads, Reels, Motion Graphics, Real Estate, Talking-Head, Spec Work
- Rounded cards with hover elevation
- "Spec Work / Demo" labels clearly visible
- Video poster images with play icon overlay

### Case Study Pages
- Full-width hero image or video for the project
- Narrative structure sections: Problem → Approach → Execution → Deliverables → Outcome
- Large section breaks with generous padding (py-20 to py-32)
- Embedded responsive videos with captions support
- Tools/tech stack displayed as badges
- CTA at bottom encouraging similar inquiries

### About/Studio Page
- Personal story told in friendly, authentic sections
- Photo placeholder for Dinesh
- Equipment list in clean card format
- Timeline or milestones visualization (2019 PUBG montages → professional work)
- Strong CTA to work together

### Contact/Hire Page
- Two-column layout: Form on left, information/Calendly on right (stacks on mobile)
- Comprehensive form fields: Name, Email, Project Type (dropdown), Budget Range (dropdown), Description (textarea), Deadline Preference, Drive/Dropbox Link
- Calendly embedded iframe for scheduling
- Thank-you confirmation page with next steps

### Footer
- Multi-column layout with social links, email signup, contact info, brand details
- Newsletter signup with simple input + submit button
- Consistent across all pages

## Video Handling
- Poster images for all embedded videos
- 3-second WebM/WebP preview loops for thumbnails
- Lazy loading on all media
- Responsive video embeds with 16:9 aspect ratio containers
- Autoplay only in modals, always muted
- Caption support (VTT files)

## Interaction Design
- Smooth scroll behavior
- Hover micro-interactions: subtle lift (translateY), shadow elevation, accent color glow
- Rounded cards (border-radius: 12-16px)
- Minimal lines, focus on spacing and elevation for hierarchy
- Lightweight animations (avoid heavy motion unless hero section)

## Responsive Strategy
- Mobile-first approach
- Grid collapses from multi-column to single column on mobile
- Hero text scales down appropriately
- Portfolio grid: 3 columns desktop, 2 columns tablet, 1 column mobile
- Touch-friendly tap targets (min 44x44px)

## Images
**Large Hero Image**: Yes - Homepage hero uses either a subtle looping background video or animated gradient backdrop. Additional hero images/videos used for case study pages.

**Thumbnail Images**: Video poster frames for all portfolio items, generated as optimized JPG/WebP with play icon overlay.

**About Page**: Professional photo of Dinesh Singh.