# Tablet & Phone Responsiveness Checklist

Tracks work for issue #1 (`MrSanito/temp-portfolio`).

## Target Viewports
- **Phone:** `320px`, `375px`, `390px`, `430px`
- **Tablet:** `768px`, `820px`, `1024px`

## Audit & Fix Checklist
- [ ] Hero stage height / sticky layer clipping on `< 1024px` (`app/portfolio/portfolio.css`, `app/portfolio/components/HeroSection.tsx`)
- [ ] `.nk-greeting` font scaling for narrow phones (`< 375px`)
- [ ] `.nk-name` scale between `641px` and `1023px`
- [ ] Mobile `LiveClock` + `TurntablePlayer` spacing and fit on `<= 360px`
- [ ] `.nk-project-card-grid` 2-column breakpoint and padding on portrait tablets (`768px`)
- [ ] `.nk-stack-deck` heights across short phone/tablet viewports
- [ ] `.nk-nav-pill`, logo, and mobile menu across `320px`–`1023px`
- [ ] `.nk-service-card .nk-svc-preview` around `901px`–`1024px`
- [ ] Corkboard, bookshelf, polaroid marquee cards, modals, and footer on touch devices
- [ ] Verify no horizontal overflow on `/` and `/portfolio`