# Design Guidelines: Multiplayer Drawing & Guessing Game

## Design Approach

**Selected Approach:** Gaming-Focused Custom Design
**Inspiration:** Discord (friends/chat), Skribbl.io (game mechanics), Figma (canvas tools)
**Key Principles:** 
- Dark theme optimized for extended play sessions
- Vibrant accents for engagement and visual feedback
- Clear information hierarchy for game state
- Responsive layout that maintains functionality on mobile

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary):**
- Background: 220 15% 8% (deep navy-black)
- Surface: 220 15% 12% (elevated dark panels)
- Surface Hover: 220 15% 15%
- Border: 220 15% 20%

**Brand Colors:**
- Primary (Blue): 220 90% 56%
- Secondary (Pink): 330 85% 60%
- Accent (Purple): 270 75% 65%

**Functional Colors:**
- Success (Correct Guess): 142 76% 45%
- Warning (Time Running Out): 38 92% 50%
- Error: 0 84% 60%
- Info: 199 89% 48%

**Text:**
- Primary: 0 0% 98%
- Secondary: 0 0% 70%
- Muted: 0 0% 50%

### B. Typography

**Fonts:** 
- Display/Headings: 'Inter', sans-serif (700-800 weight)
- Body/UI: 'Inter', sans-serif (400-600 weight)
- Monospace (scores/timers): 'JetBrains Mono', monospace

**Scale:**
- Hero/Page Title: text-4xl to text-5xl (font-bold)
- Section Headers: text-2xl to text-3xl (font-bold)
- Card Titles: text-lg to text-xl (font-semibold)
- Body: text-sm to text-base
- Small/Meta: text-xs to text-sm

### C. Layout System

**Spacing Units:** Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Common padding: p-4, p-6, p-8
- Section spacing: space-y-6, space-y-8
- Component gaps: gap-4, gap-6

**Container Widths:**
- Game Canvas Area: max-w-4xl
- Chat/Sidebar: w-80 (desktop), full width (mobile)
- Auth Forms: max-w-md
- Dashboard: max-w-7xl

### D. Component Library

**Navigation:**
- Top bar: Fixed header with logo, user profile, notifications
- Background: 220 15% 10% with backdrop-blur
- Height: h-16
- Include friend request counter badge

**Game Room Layout:**
- 3-column desktop: Players sidebar (w-64) | Canvas (flex-1) | Chat (w-80)
- Mobile: Stacked tabs with canvas full-width, collapsible chat drawer
- Canvas container: Rounded corners (rounded-lg), border accent when active

**Drawing Canvas:**
- White/light background (0 0% 98%) for drawing visibility
- Tool palette: Horizontal bar below canvas
- Color picker: Grid of preset colors (8-12 colors) with custom picker
- Brush sizes: 3-4 options visualized as circles
- Clear button: Prominent red outline button

**Chat System:**
- Message bubbles: Subtle background (220 15% 14%)
- Correct guesses: Highlighted with success color gradient
- User avatars: Circular (w-8 h-8) with online status dot
- Input: Sticky bottom with send button (primary color)

**Friends List:**
- Card-based list with avatar, username, online status indicator
- Online: Green dot (142 76% 45%)
- Offline: Gray dot (0 0% 40%)
- Hover state: Slight elevation and border glow
- Action buttons: Send message, invite to game (icon buttons)

**Scoreboard:**
- Table layout with player rankings
- Highlight current player row with subtle gradient
- Crown icon for first place
- Animate score changes with Framer Motion

**Authentication:**
- Centered card (max-w-md) on gradient background
- Background gradient: From 220 90% 12% to 270 75% 15%
- Form inputs: Dark with subtle border, focus state with primary color glow
- Buttons: Full-width, primary color, prominent

**Room Creation/Join:**
- Modal overlay with backdrop blur
- Code input: Large, monospace font for room codes
- Public/Private toggle: Switch component with labels

**User Profile:**
- Stats grid: 2x2 or 3-column layout showing games played, wins, win rate, friends count
- Achievement badges: Icon grid with tooltips
- Recent games: List with mini-scoreboards

### E. Animations

**Use Sparingly:**
- Player join/leave: Slide-in/fade-out (duration-300)
- Round start countdown: Scale pulse on numbers (duration-200)
- Correct guess celebration: Confetti effect (react-confetti, 2s duration)
- Score updates: Number count-up with color flash
- Tool selection: Active state with subtle scale (scale-105)

**Transitions:**
- Page navigation: Fade crossfade (duration-200)
- Modal open/close: Scale + fade (duration-300)
- Drawer toggle: Slide (duration-200)

## Images

**Hero/Landing Page (Pre-Auth):**
- Large hero image showing illustrated players drawing together
- Placement: Full-width background with overlay gradient
- Style: Playful, colorful illustration of people engaged in drawing game
- Overlay: 220 90% 12% at 60% opacity for text readability

**Empty States:**
- Friends list empty: Small illustration of people connecting
- No active games: Illustration of drawing tools with invitation to start
- Profile with no stats: Motivational illustration to play first game

**Avatar Placeholders:**
- Geometric gradient patterns as default user avatars
- Colors: Rotate through primary, secondary, accent colors

## Key Interface States

**Waiting Room:**
- Player list with ready indicators (checkmarks)
- Room code displayed prominently (text-3xl, monospace, copy button)
- Start game button disabled until minimum players ready

**Active Game - Drawer View:**
- Secret word displayed at top (text-2xl, highlighted background)
- Canvas tools immediately accessible
- Timer countdown prominent (top-right, large digits)

**Active Game - Guesser View:**
- Word length hint (underscores)
- Chat input focused and prominent
- Previous guesses visible with strikethrough for wrong answers

**Round End:**
- Winner announcement with confetti
- Scoreboard slide-up animation
- Next round countdown (5s) with cancel option

## Responsive Breakpoints

- Mobile (<768px): Single column, drawer navigation, canvas full-width
- Tablet (768px-1024px): Two-column when possible, collapsible sidebars
- Desktop (>1024px): Three-column game layout, persistent sidebars