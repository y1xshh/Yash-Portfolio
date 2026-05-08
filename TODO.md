# TODO — Responsive portfolio hardening (mobile/tablet/desktop)

## 1) Global overflow + sizing
- [ ] Update `app/globals.css` to include safe globals:
  - `* { box-sizing: border-box }`
  - `html, body { max-width: 100%; overflow-x: clip; }`
  - `body { margin: 0; }
`

## 2) Hero section overflow fixes
- [ ] Adjust `HeroSection` avatar wrapper to be responsive using `max-w-full` / `w-full` constraints and `aspect-[...]` where needed.
- [ ] Remove any fixed widths that can overflow (e.g. `w-[420px]`) by switching to breakpoint-based `max-w-[420px]` with `w-full`.

## 3) Navbar mobile menu safety
- [ ] Ensure mobile menu container uses `w-full`, `max-w-6xl` alignment, and does not overflow.
- [ ] Verify buttons/links do not force horizontal scrolling.

## 4) Section grids
- [ ] Confirm each section grid uses correct breakpoints:
  - Projects: 1 col mobile, 2 col md
  - Skills: lg two-column, mobile stacked
  - Contact: lg two-column
  - Experience: timeline remains single column

## 5) Project cards
- [ ] Ensure internal fixed heights (e.g. `h-44`) don’t break layout on very small screens; prefer `min-h` + responsive spacing.

## 6) Validate
- [ ] Run `npm run build` and `npm run dev`.
- [ ] Manually check responsive behavior in browser devtools (375px, 768px, 1024px).

