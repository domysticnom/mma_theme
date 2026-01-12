# Shopify Dawn Theme - Comprehensive Structure Reference

## 📁 Directory Overview

```
dawn-theme/
├── assets/           # CSS, JS, images, SVG icons
├── config/           # Theme settings and data
├── layout/           # Layout templates
├── locales/          # Translation files
├── sections/         # Modular page sections
├── snippets/         # Reusable code chunks
└── templates/        # Page-level templates
```

---

## 🎨 Assets Directory Structure

### CSS Architecture (Component-Based)

**Base Styles:**
- `base.css` - Core CSS variables, reset, typography, utilities

**Component Styles:**
- `component-card.css` - Product/collection cards
- `component-cart-*.css` - Cart drawer, notification, items
- `component-list-menu.css` - Navigation menus
- `component-mega-menu.css` - Large dropdown menus
- `component-menu-drawer.css` - Mobile slide-out menu
- `component-search.css` - Search functionality
- `component-price.css` - Product pricing display
- `component-pagination.css` - Page navigation
- `component-facets.css` - Collection filtering
- `component-slider.css` - Image sliders/carousels

**Section Styles:**
- `section-main-product.css` - Product page layout
- `section-featured-product.css` - Featured product section
- `section-image-banner.css` - Hero banners
- `section-footer.css` - Footer styling
- `section-rich-text.css` - Text content blocks

**Template Styles:**
- `template-collection.css` - Collection page layout
- `template-giftcard.css` - Gift card template

### JavaScript Architecture (Module-Based)

**Core JS:**
- `global.js` - Main theme initialization
- `constants.js` - Theme constants and utilities
- `pubsub.js` - Event system for component communication

**Component JS:**
- `cart-drawer.js` - Cart drawer functionality
- `cart-notification.js` - Add to cart notifications
- `product-form.js` - Product form handling
- `product-modal.js` - Quick view modals
- `predictive-search.js` - Search autocomplete
- `facets.js` - Collection filtering
- `details-modal.js` - Modal dialogs
- `media-gallery.js` - Product image gallery

**Feature JS:**
- `localization-form.js` - Country/language switching
- `quick-add.js` - Quick add to cart
- `share.js` - Social sharing
- `animations.js` - Scroll animations

### Icons (SVG)
87 SVG icons covering:
- UI elements (arrows, close, hamburger, caret)
- E-commerce (cart, search, heart, star)
- Social media (all major platforms)
- Product attributes (sizing, materials, features)

---

## 🔧 Configuration

### settings_schema.json Structure
```json
[
  {
    "name": "theme_info",
    "theme_name": "Dawn",
    "theme_version": "15.0.0"
  },
  {
    "name": "Colors",
    "settings": [
      {
        "type": "color_scheme_group",
        "id": "color_schemes"
      }
    ]
  },
  {
    "name": "Typography",
    "settings": [...]
  }
]
```

**Key Setting Groups:**
- Logo & Brand
- Colors & Color Schemes
- Typography (heading/body fonts)
- Layout (page width, spacing)
- Product Cards
- Social Media
- Cart Settings
- Search Settings

---

## 📄 Layout Templates

### theme.liquid
**Purpose:** Main HTML wrapper for all pages

**Key Features:**
- HTML head with meta tags
- CSS/JS loading strategy
- Color scheme CSS variables
- Main content wrapper
- Footer scripts

**Critical CSS Variables:**
```liquid
{%- for scheme in settings.color_schemes -%}
  {% assign scheme_classes = scheme_classes | append: ' color-' | append: scheme.id %}
  {%- if forloop.index == 1 -%}
    :root {
      --color-background: {{ scheme.settings.background.red }}, {{ scheme.settings.background.green }}, {{ scheme.settings.background.blue }};
    }
  {%- endif -%}
{%- endfor -%}
```

---

## 🧩 Sections Architecture

### Header System
**Files:**
- `sections/header.liquid` - Main header logic
- `sections/header-group.json` - Header configuration
- `snippets/header-dropdown-menu.liquid` - Horizontal navigation
- `snippets/header-mega-menu.liquid` - Large dropdown menus
- `snippets/header-drawer.liquid` - Mobile menu drawer

**Header Navigation Structure:**
```liquid
<!-- For menu_type_desktop: "dropdown" -->
<nav class="header__inline-menu">
  <ul class="list-menu list-menu--inline">
    <li>
      <summary class="header__menu-item list-menu__item link">
        {{ link.title }}
      </summary>
    </li>
  </ul>
</nav>
```

**CSS Classes:**
- `.header__inline-menu` - Navigation container
- `.header__menu-item` - Individual menu links
- `.list-menu__item` - List item wrapper
- `.header__submenu` - Dropdown submenus

### Product System
**Sections:**
- `main-product.liquid` - Product page template
- `featured-product.liquid` - Homepage product showcase
- `related-products.liquid` - Product recommendations

**Snippets:**
- `card-product.liquid` - Product card component
- `product-media-gallery.liquid` - Image gallery
- `product-variant-picker.liquid` - Size/color selection
- `buy-buttons.liquid` - Add to cart buttons
- `price.liquid` - Price display

**Product Card Structure:**
```liquid
<div class="card-wrapper">
  <div class="card card--card">
    <div class="card__media">
      <!-- Product image -->
    </div>
    <div class="card__content">
      <h3 class="card__heading">
        <a class="card__heading-link">{{ product.title }}</a>
      </h3>
      <div class="card__information">
        {% render 'price', product: product %}
      </div>
    </div>
  </div>
</div>
```

### Collection System
**Sections:**
- `main-collection-banner.liquid` - Collection hero
- `main-collection-product-grid.liquid` - Product grid with filters
- `collection-list.liquid` - List of collections

**Snippets:**
- `facets.liquid` - Filter sidebar
- `card-collection.liquid` - Collection cards

### Cart System
**Sections:**
- `cart-drawer.liquid` - Slide-out cart
- `cart-notification-*.liquid` - Add to cart feedback
- `main-cart-*.liquid` - Cart page components

**Cart Drawer Structure:**
```liquid
<cart-drawer class="drawer">
  <div class="cart-drawer__overlay"></div>
  <div class="cart-drawer__inner">
    <div class="cart-drawer__header">
      <h2>Your cart</h2>
    </div>
    <div class="cart-drawer__contents">
      <!-- Cart items -->
    </div>
  </div>
</cart-drawer>
```

---

## 🎯 Template System

### JSON Templates (Online Store 2.0)
**Structure:**
```json
{
  "sections": {
    "main": {
      "type": "main-product",
      "settings": {...}
    }
  },
  "order": ["main"]
}
```

**Key Templates:**
- `index.json` - Homepage
- `product.json` - Product pages
- `collection.json` - Collection pages
- `blog.json` - Blog pages
- `cart.json` - Cart page

### Template Hierarchy
1. **JSON Templates** (preferred) - Online Store 2.0
2. **Liquid Templates** (fallback) - Legacy system

---

## 🎨 CSS Architecture Deep Dive

### CSS Variables System
**Base Variables (base.css):**
```css
:root {
  /* Colors */
  --color-background: 255, 255, 255;
  --color-foreground: 18, 18, 18;
  --color-button: 18, 18, 18;
  
  /* Typography */
  --font-heading-family: Assistant, sans-serif;
  --font-body-family: Assistant, sans-serif;
  
  /* Spacing */
  --page-width: 120rem;
  --grid-desktop-vertical-spacing: 3rem;
}
```

### Component CSS Pattern
**Example: component-card.css**
```css
.card-wrapper {
  color: inherit;
  text-decoration: none;
}

.card {
  position: relative;
  display: block;
}

.card__media {
  position: relative;
  overflow: hidden;
}

.card__content {
  padding: 1rem;
}
```

### Responsive Design
**Breakpoints:**
- Mobile: `< 750px`
- Tablet: `750px - 989px`
- Desktop: `990px+`

**Pattern:**
```css
@media screen and (min-width: 750px) {
  /* Tablet+ styles */
}

@media screen and (min-width: 990px) {
  /* Desktop styles */
}
```

---

## 🔍 Key Component APIs

### Product Card API
**Snippet:** `card-product.liquid`
**Parameters:**
- `card_product` - Product object
- `media_aspect_ratio` - Image ratio
- `show_secondary_image` - Hover image
- `show_vendor` - Brand name
- `show_rating` - Star ratings

### Price Component API
**Snippet:** `price.liquid`
**Parameters:**
- `product` - Product object
- `use_variant` - Use variant pricing
- `show_badges` - Sale badges
- `price_class` - Custom CSS class

### Cart Drawer API
**Section:** `cart-drawer.liquid`
**Key Classes:**
- `.cart-drawer` - Main container
- `.cart-items` - Items list
- `.cart-drawer__footer` - Checkout area

---

## 🎭 Animation System

### Scroll Animations
**File:** `animations.js`
**Classes:**
- `.scroll-trigger` - Elements to animate
- `.animate--fade-in` - Fade in effect
- `.animate--slide-in` - Slide in effect

### CSS Transitions
**Standard Pattern:**
```css
.element {
  transition: transform var(--duration-short) ease;
}

.element:hover {
  transform: translateY(-0.2rem);
}
```

---

## 🎨 Customization Best Practices

### 1. CSS Variable Overrides
```css
:root {
  --color-background: 10, 10, 10; /* Override to dark */
  --color-button: 139, 0, 0;      /* Custom brand color */
}
```

### 2. Component Extensions
```css
/* Extend existing components */
.card-wrapper {
  /* Add custom hover effects */
}

.header__menu-item {
  /* Customize navigation */
}
```

### 3. Custom Sections
**File Structure:**
```liquid
<!-- sections/custom-section.liquid -->
<div class="custom-section">
  <!-- Content -->
</div>

{% schema %}
{
  "name": "Custom Section",
  "settings": [...]
}
{% endschema %}
```

---

## 🔧 Development Workflow

### 1. Local Development
```bash
shopify theme dev --store=your-store.myshopify.com
```

### 2. CSS Loading Strategy
**Critical CSS:** Inline in `<head>`
**Component CSS:** Load with `media="print" onload="this.media='all'"`
**Non-critical CSS:** Async loading

### 3. JavaScript Loading
**Global JS:** `{{ 'global.js' | asset_url | script_tag }}`
**Component JS:** Conditional loading based on page/section

---

## 🎯 Performance Considerations

### CSS Performance
- Modular loading (only load what's needed)
- Critical CSS inlined
- Non-critical CSS loaded async
- CSS custom properties for theming

### JavaScript Performance
- Minimal JavaScript usage
- Component-based loading
- Event delegation
- Intersection Observer for animations

### Image Performance
- Responsive images with `sizes` attribute
- WebP format support
- Lazy loading with `loading="lazy"`

---

## 🚀 Common Customization Patterns

### 1. Navigation Styling
**Target:** `.header__inline-menu .header__menu-item`
**Common Customizations:**
- Hover effects
- Typography
- Spacing

### 2. Product Card Styling
**Target:** `.card-wrapper`, `.card`
**Common Customizations:**
- Hover transforms
- Border/shadow effects
- Badge styling

### 3. Button Styling
**Target:** `.button`, `.btn`
**Common Customizations:**
- Background/border
- Hover animations
- Typography

### 4. Color Scheme Overrides
**Method:** CSS custom property overrides
**Impact:** Site-wide color changes

---

## 🔍 Debugging Guide

### 1. CSS Not Loading
**Check:**
- File exists in `assets/`
- Properly referenced in template
- No syntax errors
- Shopify CLI sync

### 2. JavaScript Not Working
**Check:**
- File loaded correctly
- No console errors
- Event listeners attached
- DOM ready state

### 3. Sections Not Displaying
**Check:**
- Section file exists
- Properly configured in template JSON
- Schema validation
- Block ordering

---

## 📚 Key Files Quick Reference

### Essential Files to Understand:
1. `layout/theme.liquid` - Main wrapper
2. `sections/header.liquid` - Header logic
3. `snippets/header-dropdown-menu.liquid` - Navigation
4. `snippets/card-product.liquid` - Product cards
5. `assets/base.css` - Core styles
6. `assets/global.js` - Main JavaScript

### Navigation Files:
- `snippets/header-dropdown-menu.liquid` - Horizontal menu
- `snippets/header-mega-menu.liquid` - Large dropdowns
- `snippets/header-drawer.liquid` - Mobile menu

### Product Files:
- `sections/main-product.liquid` - Product page
- `snippets/card-product.liquid` - Product cards
- `snippets/price.liquid` - Pricing display

### Cart Files:
- `sections/cart-drawer.liquid` - Cart drawer
- `snippets/cart-notification.liquid` - Add to cart feedback

---

**This reference covers Dawn's complete architecture. Use this to understand exactly how components work before making customizations.**
