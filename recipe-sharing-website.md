# 🍳 Recipe Sharing Website — Full Project Brief

> **Project Codename:** TasteHub (or any name from the list below)
> **Type:** Static Website
> **Tech Stack:** HTML · Tailwind CSS · Vanilla JavaScript
> **Goal:** A visually rich, modern recipe sharing platform where users can discover, browse, and share recipes.

---

## 📁 Folder Structure

```
tastehub/
├── index.html                  # Homepage
├── recipes.html                # All Recipes / Browse Page
├── recipe-detail.html          # Single Recipe Detail Page
├── categories.html             # Category Listing Page
├── chefs.html                  # Popular Chefs Page
├── about.html                  # About Page
├── contact.html                # Contact Page
│
├── assets/
│   ├── css/
│   │   └── style.css           # Custom CSS (animations, glassmorphism, dark mode overrides)
│   ├── js/
│   │   ├── main.js             # Global JS (dark/light toggle, navbar scroll behavior)
│   │   ├── search.js           # Search bar filter logic (UI only, no backend)
│   │   ├── filter.js           # Category filter logic
│   │   └── slider.js           # Testimonials / Featured slider
│   └── images/
│       ├── hero-bg.jpg         # Hero section background
│       ├── logo.svg            # Website logo
│       ├── recipes/
│       │   ├── carbonara.jpg
│       │   ├── adobo.jpg
│       │   ├── tacos.jpg
│       │   ├── chocolate-cake.jpg
│       │   └── ...             # More recipe images
│       └── chefs/
│           ├── chef-1.jpg
│           ├── chef-2.jpg
│           └── chef-3.jpg
│
├── components/                 # Reusable HTML snippets (if using includes or JS injection)
│   ├── navbar.html
│   ├── footer.html
│   └── recipe-card.html
│
└── README.md                   # Project documentation
```

---

## 🎨 Design System

### Color Palette

| Role            | Light Mode     | Dark Mode      |
|-----------------|----------------|----------------|
| Primary         | `#F97316`      | `#FB923C`      | ← Warm orange (food/cooking feel)
| Background      | `#FAFAF9`      | `#1C1917`      |
| Surface / Card  | `#FFFFFF`      | `#292524`      |
| Text Primary    | `#1C1917`      | `#FAFAF9`      |
| Text Secondary  | `#78716C`      | `#A8A29E`      |
| Border          | `#E7E5E4`      | `#44403C`      |
| Accent          | `#16A34A`      | `#22C55E`      | ← Green for "Healthy" tag

### Typography

- **Heading Font:** `Playfair Display` (Google Fonts) — elegant, food-magazine feel
- **Body Font:** `Inter` (Google Fonts) — clean, readable
- **Sizes:** Tailwind defaults (`text-sm`, `text-base`, `text-xl`, `text-3xl`, `text-5xl`)

### UI Style

- **Glassmorphism cards:** `backdrop-blur`, semi-transparent background, subtle border
- **Rounded corners:** `rounded-2xl` for cards, `rounded-full` for tags/badges
- **Shadows:** `shadow-lg` on cards, `shadow-orange-100` for primary elements
- **Hover effects:** Scale up card (`hover:scale-105`), darken overlay on image
- **Transitions:** `transition-all duration-300 ease-in-out`

---

## 🏠 Page 1: Homepage (`index.html`)

### Section 1 — Navbar

- Logo (left): SVG icon + site name
- Navigation links (center): Home · Recipes · Categories · Chefs · About
- Right side: Search icon · Dark/Light toggle · "Share Recipe" CTA button (orange)
- Sticky on scroll with `shadow` added after scrolling past hero
- Mobile: Hamburger menu with slide-down drawer

### Section 2 — Hero

```
Background: Full-width food photography image with dark gradient overlay
Centered content layout:

  [ Small badge: "🌍 Recipes from 50+ Countries" ]

  Discover, Share, and Cook
  Amazing Recipes

  Explore delicious recipes from around the world
  and share your own culinary creations.

  [ Explore Recipes ]  [ Share a Recipe ]

  [ Stats row: 1,200+ Recipes  |  300+ Chefs  |  50K+ Home Cooks ]
```

### Section 3 — Search & Filter Bar

- Prominent search input: `🔍 Search recipes, ingredients, or chefs...`
- Quick filter pills below: `All · Breakfast · Lunch · Dinner · Desserts · Snacks · Healthy`
- Filter pills are clickable, active state highlighted in orange
- (UI only — no backend, just JavaScript DOM filtering)

### Section 4 — Featured Recipes

- Section title: **"Featured Recipes"** with subtitle: *"Hand-picked favorites from our community"*
- Display **4 recipe cards** in a responsive grid (2 cols on mobile, 4 on desktop)
- Each card contains:
  - Full-width image with category badge overlay (top-left)
  - Difficulty badge overlay (top-right): Easy / Medium / Hard
  - Card body:
    - Recipe title (bold)
    - Short description (1 line, truncated)
    - Chef avatar + chef name
    - Row: `⏱ 30 min` · `👤 2 servings` · `⭐ 4.8 (120)`
    - "View Recipe →" link

**Sample Cards:**

| Recipe | Time | Difficulty | Rating |
|---|---|---|---|
| Spaghetti Carbonara | 25 min | Medium | ⭐ 4.9 |
| Chicken Adobo | 45 min | Easy | ⭐ 4.8 |
| Beef Tacos | 30 min | Easy | ⭐ 4.7 |
| Chocolate Lava Cake | 20 min | Hard | ⭐ 4.9 |

### Section 5 — Browse by Category

- Section title: **"What Are You Craving?"**
- 6 category cards in a 2×3 or 3×2 grid (responsive)
- Each category card has:
  - Full background food image with gradient overlay
  - Category name (large, white, bold)
  - Recipe count: `48 Recipes`
  - Hover: slight zoom on image + orange border

| Category | Icon | Example Count |
|---|---|---|
| Breakfast | 🍳 | 48 recipes |
| Lunch | 🥗 | 62 recipes |
| Dinner | 🍽️ | 95 recipes |
| Desserts | 🍰 | 54 recipes |
| Snacks | 🥨 | 37 recipes |
| Healthy Meals | 🥦 | 41 recipes |

### Section 6 — Popular Chefs

- Section title: **"Meet Our Top Chefs"**
- 3–4 chef profile cards in a row:
  - Circular avatar image
  - Chef name
  - Specialty (e.g., "Italian Cuisine")
  - Number of recipes published
  - Star rating
  - "Follow" button (UI only)

**Sample Chefs:**

| Chef | Specialty | Recipes | Rating |
|---|---|---|---|
| Maria Santos | Filipino Cuisine | 38 recipes | ⭐ 4.9 |
| Marco Bellini | Italian Cuisine | 52 recipes | ⭐ 4.8 |
| Sarah Kim | Fusion & Asian | 29 recipes | ⭐ 4.7 |

### Section 7 — How It Works

- 3-step horizontal layout with icons and connecting line
- Steps:
  1. **Browse Recipes** — Search thousands of recipes by ingredient, cuisine, or chef
  2. **Save Favorites** — Bookmark your favorite dishes to your personal collection
  3. **Share Your Own** — Upload your recipe and inspire the community

### Section 8 — Testimonials

- Section title: **"What Our Community Says"**
- Carousel/slider with 3 testimonials:
  - Avatar + name + location
  - Star rating
  - Quote text
- Auto-slides every 4 seconds, with dot indicators

```
"I found my favorite adobo recipe here. My whole family loves it now!"
— Ana R., Manila 🇵🇭 ⭐⭐⭐⭐⭐

"The website is so easy to use. I discover new recipes every single day."
— James T., London 🇬🇧 ⭐⭐⭐⭐⭐

"I shared my grandmother's recipe here and got 500+ saves in one week!"
— Chen L., Singapore 🇸🇬 ⭐⭐⭐⭐⭐
```

### Section 9 — Newsletter

- Background: Warm orange gradient (`from-orange-500 to-red-500`)
- Text: **"Get Weekly Recipe Inspiration"**
- Subtitle: *"Join 50,000+ food lovers. No spam, just delicious recipes every Thursday."*
- Email input + "Subscribe" button (white button, orange text)

### Section 10 — Footer

```
[ Logo + tagline ]

[ About ]     [ Recipes ]     [ Community ]     [ Legal ]
About Us      All Recipes     Share a Recipe    Privacy Policy
Our Story     Categories      Become a Chef     Terms of Use
Careers       Popular Chefs   Newsletter        Cookie Policy
Contact       Submit Recipe

[ Social: Instagram · YouTube · Pinterest · TikTok · Facebook ]

© 2025 TasteHub. Made with ❤️ for food lovers everywhere.
```

---

## 📄 Page 2: All Recipes (`recipes.html`)

- **Header:** "All Recipes" with breadcrumb `Home > Recipes`
- **Sidebar (desktop):**
  - Category filter checkboxes
  - Difficulty filter (Easy / Medium / Hard)
  - Cook time range slider (5 min – 120 min)
  - Rating filter (3★ and above, etc.)
  - "Clear Filters" button
- **Main grid:** 3-column recipe card grid (responsive)
- **Sort bar:** "Sort by: Most Popular · Newest · Cook Time · Rating"
- **Pagination:** Previous / 1 / 2 / 3 / Next

---

## 📄 Page 3: Recipe Detail (`recipe-detail.html`)

```
Breadcrumb: Home > Recipes > Dinner > Spaghetti Carbonara

[ Hero image — full width, max 500px height ]

Title: Spaghetti Carbonara
       ⭐ 4.9  (234 reviews)  |  Saved by 1.2k people

[ Chef info card: Avatar · Marco Bellini · "Italian Cuisine" · Follow ]

[ Quick stats bar ]
⏱ Prep: 10 min  |  🔥 Cook: 15 min  |  ⏰ Total: 25 min
👤 Servings: 2  |  📊 Difficulty: Medium  |  🌍 Cuisine: Italian

[ Tab bar: Ingredients | Instructions | Nutrition | Reviews ]

--- INGREDIENTS TAB ---
• 200g spaghetti
• 100g pancetta or guanciale
• 2 large eggs + 2 egg yolks
• 60g Pecorino Romano, grated
• Black pepper to taste
• Salt for pasta water

--- INSTRUCTIONS TAB ---
Step 1: Boil salted water and cook spaghetti until al dente.
Step 2: Fry pancetta until crisp. Remove from heat.
Step 3: Whisk eggs, yolks, and cheese together.
...

--- NUTRITION TAB ---
Per serving: 520 cal | 28g protein | 62g carbs | 18g fat

--- REVIEWS TAB ---
User reviews with avatars, ratings, and comments

[ Related Recipes — "You Might Also Like" row of 3 cards ]
```

---

## 📄 Page 4: Categories (`categories.html`)

- Large hero with title: **"Browse by Category"**
- Grid of all 6 category cards (larger version of homepage section)
- Each category expands to show top 3 recipes below it on click (accordion style, JS)

---

## 📄 Page 5: Popular Chefs (`chefs.html`)

- Hero: **"Meet the TasteHub Community Chefs"**
- Grid of 6–9 chef cards
- Each card:
  - Cover banner + circular avatar
  - Name, specialty, bio (2 lines)
  - Recipe count, follower count
  - Top 3 recipe thumbnails
  - "View Recipes" button

---

## ✨ JavaScript Features

| Feature | File | Description |
|---|---|---|
| Dark / Light toggle | `main.js` | Saves preference to `localStorage`, toggles `dark` class on `<html>` |
| Sticky navbar | `main.js` | Adds shadow + background on scroll via `IntersectionObserver` |
| Mobile menu | `main.js` | Toggles hamburger nav drawer open/close |
| Search bar | `search.js` | Filters recipe cards in DOM by matching title text |
| Category filter | `filter.js` | Toggles active class on pills and shows/hides matching cards |
| Testimonial slider | `slider.js` | Auto-advances every 4s, supports manual dot navigation |
| Tab switcher | `main.js` | Switches between Ingredients / Instructions / Nutrition / Reviews tabs |

---

## 🌙 Dark / Light Mode Implementation

```javascript
// main.js
const toggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Load saved preference
if (localStorage.getItem('theme') === 'dark') {
  html.classList.add('dark');
}

toggle.addEventListener('click', () => {
  html.classList.toggle('dark');
  localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
});
```

Tailwind config:
```javascript
// tailwind.config.js
module.exports = {
  darkMode: 'class',
  // ...
}
```

---

## 📱 Responsive Breakpoints (Tailwind)

| Breakpoint | Width | Layout |
|---|---|---|
| Mobile (default) | < 640px | 1 column, stacked nav |
| `sm:` | 640px+ | 2 columns for cards |
| `md:` | 768px+ | Sidebar visible on recipes page |
| `lg:` | 1024px+ | 3–4 column grid, full navbar |
| `xl:` | 1280px+ | Max-width container centered |

---

## 🔮 Glassmorphism Card CSS

```css
/* style.css */
.glass-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 1rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.dark .glass-card {
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

---

## 🚀 Getting Started (for the Agent)

1. Create the folder structure exactly as shown above
2. Set up `tailwind.config.js` with `darkMode: 'class'`
3. Link Google Fonts: `Playfair Display` + `Inter` in all HTML `<head>` tags
4. Build `index.html` first (homepage), then individual pages
5. Add `style.css` for glassmorphism and any custom animations
6. Wire up `main.js` last (dark mode, navbar, tabs, mobile menu)
7. Test responsiveness at all breakpoints before finalizing

---

## 🏷️ Project Name Options

| Name | Vibe |
|---|---|
| **TasteHub** | Community hub feeling |
| **RecipeNest** | Warm, cozy home feel |
| **CookBook** | Classic and familiar |
| **FlavorShare** | Emphasis on sharing |
| **DishCraft** | Creative, crafted feel |
| **RecipeVault** | Premium, curated feel |
