# Tablet & Phone Responsiveness Checklist

Tracks work for issue #1 (`MrSanito/temp-portfolio`).

## Target Viewports
- **Phone:** `320px`, `375px`, `390px`, `430px`
- **Tablet:** `768px`, `820px`, `1024px`

## Audit & Fix Checklist
- [x] Hero stage height / sticky layer clipping on `< 1024px` (`app/portfolio/portfolio.css`, `app/portfolio/components/HeroSection.tsx`, `app/portfolio/PortfolioClient.tsx`)
- [x] `.nk-greeting` font scaling for narrow phones (`< 375px`)
- [x] `.nk-name` scale between `641px` and `1023px`
- [x] Mobile `LiveClock` + `TurntablePlayer` spacing and fit on `<= 360px`
- [x] `.nk-project-card-grid` 2-column breakpoint and padding on portrait tablets (`768px`)
- [x] `.nk-stack-card-static` badge offset and tilt softening on narrow phones
- [x] `.nk-nav-pill`, logo, and mobile menu across `320px`–`1023px` (plus Escape/resize close)
- [x] `.nk-service-card .nk-svc-preview` hidden below `1024px`
- [x] Bookshelf, curious folder tooltips, polaroid marquee cards, lightbox close button, `VenomButton`, and footer on touch devices
- [x] Root `/` responsive fixes (`Navbar` mobile drawer, `HeroSection`, `ClockWidget`, `BentoGrid` filter tabs, `AboutSection` terminal)
- [x] Automated Puppeteer verification across `320px`, `375px`, `390px`, `430px`, `768px`, `820px`, `1024px`, and `1440px` (`0px` horizontal overflow, `0px` nav overflow, `0px` hero clipping) plus visual screenshot inspection of phone & tablet views
- [ ] Optional polish: full-scroll manual QA across lower sections on a physical phone/tablet (and Urdu `سلام،` descender spacing on `1024px`)