# TicketHub UI Premium Redesign - TODO

## Step 1: Foundation (Design System)
- [ ] Update `src/index.css` with glassmorphism styles, gradients, subtle background grid, and keyframes.
- [ ] Update `src/App.jsx` theme defaults (background, radius, shadows) to align with premium look.

## Step 2: Smooth Page Transitions
- [ ] Add `src/components/PageTransition.jsx` (CSS-based to avoid new deps) and wire it into `src/App.jsx` routes.

## Step 3: Glassmorphism Upgrade Across Pages
- [ ] Update `src/pages/Dashboard.jsx` stat tiles + ticket cards to glass UI.
- [ ] Update `src/pages/SearchTickets.jsx` cards and filter panel to glass UI.
- [ ] Update `src/pages/SeatSelection.jsx` seat map + summary + dialog panels to glass UI + animations.
- [ ] Update `src/pages/BookingConfirmation.jsx` and `src/pages/Payment.jsx` to match glass panels.
- [ ] Update `src/pages/BookingHistory.jsx`, `src/pages/Profile.jsx`, `src/pages/Notifications.jsx` for consistent premium styling.
- [ ] Update `src/pages/AdminDashboard.jsx` panels to glass UI.

## Step 4: Revenue Charts + User Statistics
- [ ] Decide chart approach (use lightweight SVG charts if no chart library installed).
- [ ] Implement monthly revenue chart + route stats visualization in `src/pages/AdminDashboard.jsx`.
- [ ] Implement user statistics visualization in `src/pages/AdminDashboard.jsx`.

## Step 5: Booking Flow Animations
- [ ] Add animated step reveal behavior (CSS-based) across booking steps.

## Step 6: Loading + Micro-Interactions
- [ ] Upgrade `src/components/Loading.jsx` to glass-style skeleton/loader.
- [ ] Add hover glow/lift to interactive elements.

## Step 7: QA / Run
- [ ] Run `npm run dev` and validate desktop + mobile responsiveness.
- [ ] Validate dark/light mode persistence.
- [ ] Validate seat selection max seats and booked/available visuals.

