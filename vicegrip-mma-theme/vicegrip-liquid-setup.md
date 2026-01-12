# VICEGRIP MMA - Shopify Liquid Template Setup Guide

## 📁 Theme Directory Structure

```
vicegrip-mma-theme/
├── assets/
│   ├── vg-modern.css           # Main stylesheet
│   ├── vg-modern.js            # Main JavaScript
│   └── fonts/                  # Custom fonts
├── config/
│   └── settings_schema.json    # Theme settings
├── layout/
│   └── theme.liquid            # Main layout wrapper
├── locales/
│   └── en.default.json        # Translations
├── sections/
│   ├── vg-announcement-bar.liquid
│   ├── vg-header-modern.liquid
│   ├── vg-hero-modern.liquid
│   ├── vg-collection-hero.liquid
│   ├── vg-filter-bar.liquid
│   ├── vg-filter-sidebar.liquid
│   ├── vg-collection-grid.liquid
│   ├── vg-product-grid.liquid
│   ├── vg-categories.liquid
│   ├── vg-newsletter.liquid
│   └── vg-footer-modern.liquid
├── snippets/
│   ├── vg-product-card-modern.liquid
│   ├── vg-quick-view.liquid
│   ├── vg-cart-drawer.liquid
│   └── vg-icon-[name].liquid
├── templates/
│   ├── index.json              # Homepage
│   ├── collection.vg-modern.json
│   ├── product.vg-modern.json
│   └── cart.vg-modern.json
└── templates.json

```

## 🚀 Step 1: Initialize Theme Files

### 1.1 Create Theme Configuration (config/settings_schema.json)

```json
[
  {
    "name": "VICEGRIP MMA Modern Theme",
    "theme_name": "VICEGRIP MMA",
    "theme_version": "3.0.0",
    "theme_author": "VICEGRIP Development",
    "theme_documentation_url": "https://vicegripmma.com/docs",
    "theme_support_url": "https://vicegripmma.com/support"
  },
  {
    "name": "🎨 Brand Colors",
    "settings": [
      {
        "type": "color",
        "id": "color_black",
        "label": "True Black",
        "default": "#0A0A0A"
      },
      {
        "type": "color",
        "id": "color_blood",
        "label": "Blood Red",
        "default": "#8B0000"
      },
      {
        "type": "color",
        "id": "color_steel",
        "label": "Steel Gray",
        "default": "#E5E5E5"
      },
      {
        "type": "color",
        "id": "color_white",
        "label": "Pure White",
        "default": "#FFFFFF"
      },
      {
        "type": "color",
        "id": "color_charcoal",
        "label": "Charcoal",
        "default": "#1a1a1a"
      },
      {
        "type": "color",
        "id": "color_crimson",
        "label": "Crimson Hover",
        "default": "#DC143C"
      }
    ]
  },
  {
    "name": "⚙️ Global Settings",
    "settings": [
      {
        "type": "checkbox",
        "id": "enable_announcement_bar",
        "label": "Enable Announcement Bar",
        "default": true
      },
      {
        "type": "checkbox",
        "id": "enable_floating_cards",
        "label": "Enable Floating Product Cards",
        "default": true
      },
      {
        "type": "checkbox",
        "id": "enable_quick_view",
        "label": "Enable Quick View",
        "default": true
      },
      {
        "type": "checkbox",
        "id": "enable_wishlist",
        "label": "Enable Wishlist",
        "default": true
      },
      {
        "type": "select",
        "id": "cart_type",
        "label": "Cart Type",
        "options": [
          {
            "value": "drawer",
            "label": "Drawer"
          },
          {
            "value": "page",
            "label": "Page"
          }
        ],
        "default": "drawer"
      }
    ]
  }
]
```

## 🎨 Step 2: Main CSS File (assets/vg-modern.css)

```css
/* VICEGRIP MMA Modern Theme v3.0 */

/* CSS Reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* CSS Variables from Theme Settings */
:root {
  --vg-black: {{ settings.color_black | default: '#0A0A0A' }};
  --vg-blood: {{ settings.color_blood | default: '#8B0000' }};
  --vg-steel: {{ settings.color_steel | default: '#E5E5E5' }};
  --vg-white: {{ settings.color_white | default: '#FFFFFF' }};
  --vg-charcoal: {{ settings.color_charcoal | default: '#1a1a1a' }};
  --vg-crimson: {{ settings.color_crimson | default: '#DC143C' }};
  
  /* Gradients */
  --vg-gradient: linear-gradient(135deg, var(--vg-blood) 0%, var(--vg-black) 100%);
  --vg-gradient-dark: linear-gradient(180deg, var(--vg-black) 0%, var(--vg-charcoal) 100%);
  
  /* Typography */
  --vg-display: clamp(48px, 8vw, 120px);
  --vg-h1: 64px;
  --vg-h2: 48px;
  --vg-h3: 32px;
  --vg-h4: 16px;
  --vg-body: 16px;
  --vg-small: 14px;
  --vg-micro: 11px;
  
  /* Spacing */
  --vg-section-padding: 100px 40px;
  --vg-section-padding-mobile: 60px 20px;
  --vg-grid-gap: 30px;
  --vg-container-max: 1400px;
  
  /* Transitions */
  --vg-transition-fast: 0.2s ease;
  --vg-transition-base: 0.3s ease;
  --vg-transition-slow: 0.4s ease;
}

/* Base Styles */
body {
  font-family: 'Helvetica Neue', -apple-system, BlinkMacSystemFont, sans-serif;
  background: var(--vg-black);
  color: var(--vg-white);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 12px;
  background: var(--vg-black);
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-left: 1px solid rgba(255, 255, 255, 0.1);
}

::-webkit-scrollbar-thumb {
  background: var(--vg-blood);
  border-radius: 0;
  transition: all 0.3s;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

::-webkit-scrollbar-thumb:hover {
  background: var(--vg-crimson);
  box-shadow: 0 0 10px rgba(139, 0, 0, 0.5);
}

/* Glass Morphism Effect */
.vg-glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Animations */
@keyframes vg-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes vg-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
}

@keyframes vg-shine {
  0% { left: -100%; }
  100% { left: 100%; }
}

/* Continue with all component styles... */
```

## 📄 Step 3: Main Layout File (layout/theme.liquid)

```liquid
<!DOCTYPE html>
<html lang="{{ request.locale.iso_code }}" class="no-js">
<head>
  <meta charset="utf-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="{{ settings.color_blood }}">
  
  <link rel="canonical" href="{{ canonical_url }}">
  
  {%- if settings.favicon != blank -%}
    <link rel="icon" type="image/png" href="{{ settings.favicon | image_url: width: 32 }}">
  {%- endif -%}
  
  <title>
    {{ page_title }}
    {%- if current_tags %} &ndash; tagged "{{ current_tags | join: ', ' }}"{% endif -%}
    {%- if current_page != 1 %} &ndash; Page {{ current_page }}{% endif -%}
    {%- unless page_title contains shop.name %} &ndash; {{ shop.name }}{% endunless -%}
  </title>
  
  {% if page_description %}
    <meta name="description" content="{{ page_description | escape }}">
  {% endif %}
  
  <!-- Preload Critical Resources -->
  <link rel="preload" as="style" href="{{ 'vg-modern.css' | asset_url }}">
  <link rel="preload" as="script" href="{{ 'vg-modern.js' | asset_url }}">
  
  <!-- Critical CSS (Inline for Performance) -->
  <style>
    :root {
      --vg-black: #0A0A0A;
      --vg-blood: #8B0000;
      --vg-white: #FFFFFF;
    }
    body {
      margin: 0;
      background: var(--vg-black);
      color: var(--vg-white);
      font-family: -apple-system, BlinkMacSystemFont, sans-serif;
    }
    .vg-loading {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: var(--vg-black);
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  </style>
  
  <!-- Main Stylesheet -->
  {{ 'vg-modern.css' | asset_url | stylesheet_tag }}
  
  <!-- Shopify Header Scripts -->
  {{ content_for_header }}
  
  <script>document.documentElement.className = document.documentElement.className.replace('no-js', 'js');</script>
</head>

<body class="template-{{ template.name }} {% if customer %}customer-logged-in{% endif %}">
  
  <!-- Loading Screen -->
  <div class="vg-loading" id="vgLoader">
    <div class="vg-loader-spinner"></div>
  </div>
  
  <!-- Announcement Bar -->
  {% section 'vg-announcement-bar' %}
  
  <!-- Header -->
  {% section 'vg-header-modern' %}
  
  <!-- Main Content -->
  <main role="main" id="MainContent">
    {{ content_for_layout }}
  </main>
  
  <!-- Footer -->
  {% section 'vg-footer-modern' %}
  
  <!-- Quick View Modal -->
  {% render 'vg-quick-view' %}
  
  <!-- Cart Drawer -->
  {% if settings.cart_type == 'drawer' %}
    {% render 'vg-cart-drawer' %}
  {% endif %}
  
  <!-- Main JavaScript -->
  {{ 'vg-modern.js' | asset_url | script_tag }}
  
  <script>
    // Remove loader after page load
    window.addEventListener('load', function() {
      document.getElementById('vgLoader').style.display = 'none';
    });
  </script>
</body>
</html>
```

## 🏠 Step 4: Homepage Template (templates/index.json)

```json
{
  "sections": {
    "hero": {
      "type": "vg-hero-modern",
      "settings": {
        "badge_text": "NEW COLLECTION 2025",
        "title_line_1": "UNLEASH YOUR",
        "title_line_2": "INNER WARRIOR",
        "subtitle": "Professional MMA gear engineered for champions",
        "cta_primary_text": "SHOP COLLECTION",
        "cta_primary_link": "/collections/all",
        "cta_secondary_text": "WATCH VIDEO",
        "cta_secondary_link": "#",
        "enable_floating_cards": true
      },
      "blocks": {
        "product_1": {
          "type": "floating_product",
          "settings": {
            "product": "pro-fight-gloves"
          }
        },
        "product_2": {
          "type": "floating_product",
          "settings": {
            "product": "combat-shorts"
          }
        },
        "product_3": {
          "type": "floating_product",
          "settings": {
            "product": "elite-shin-guards"
          }
        }
      }
    },
    "featured_collection": {
      "type": "vg-product-grid",
      "settings": {
        "section_label": "FIGHTER'S CHOICE",
        "section_title": "BESTSELLING GEAR",
        "collection": "bestsellers",
        "products_to_show": 4,
        "enable_quick_add": true
      }
    },
    "categories": {
      "type": "vg-categories",
      "settings": {
        "section_label": "EXPLORE",
        "section_title": "SHOP BY CATEGORY"
      },
      "blocks": {
        "category_1": {
          "type": "category",
          "settings": {
            "collection": "striking-equipment",
            "label": "MASTER THE ART",
            "title": "STRIKING EQUIPMENT"
          }
        },
        "category_2": {
          "type": "category",
          "settings": {
            "collection": "grappling-gear",
            "label": "GROUND GAME",
            "title": "GRAPPLING GEAR"
          }
        }
      }
    },
    "newsletter": {
      "type": "vg-newsletter",
      "settings": {
        "title": "JOIN THE FIGHT CLUB",
        "subtitle": "Get exclusive access to new drops, fighter tips, and 15% off your first order",
        "button_text": "SUBSCRIBE"
      }
    }
  },
  "order": ["hero", "featured_collection", "categories", "newsletter"]
}
```

## 🛍️ Step 5: Collection/Shop Template (templates/collection.vg-modern.json)

```json
{
  "sections": {
    "hero": {
      "type": "vg-collection-hero",
      "settings": {
        "show_collection_image": true,
        "show_collection_description": true,
        "show_stats": true
      }
    },
    "filter_bar": {
      "type": "vg-filter-bar",
      "settings": {
        "enable_quick_filters": true,
        "enable_sort": true,
        "enable_view_toggle": true
      }
    },
    "main": {
      "type": "vg-collection-grid",
      "settings": {
        "products_per_page": 12,
        "enable_filtering": true,
        "enable_sidebar_filters": true,
        "enable_infinite_scroll": false
      }
    }
  },
  "order": ["hero", "filter_bar", "main"]
}
```

## 🧩 Step 6: Key Section Files

### Hero Section (sections/vg-hero-modern.liquid)

```liquid
<section class="vg-hero" id="hero-{{ section.id }}">
  {% if section.settings.background_video %}
    <video class="vg-hero-video" autoplay muted loop playsinline>
      <source src="{{ section.settings.background_video }}" type="video/mp4">
    </video>
  {% elsif section.settings.background_image %}
    {{ section.settings.background_image | image_url: width: 1920 | image_tag:
       class: 'vg-hero-bg-image',
       loading: 'eager'
    }}
  {% else %}
    <div class="vg-hero-bg"></div>
  {% endif %}
  
  <div class="vg-hero-content">
    {% if section.settings.badge_text != blank %}
      <div class="vg-hero-badge">{{ section.settings.badge_text }}</div>
    {% endif %}
    
    <h1 class="vg-hero-title">
      {{ section.settings.title_line_1 }}<br>
      <span class="vg-outline">{{ section.settings.title_line_2 }}</span>
    </h1>
    
    <p class="vg-hero-subtitle">{{ section.settings.subtitle }}</p>
    
    <div class="vg-hero-cta">
      <a href="{{ section.settings.cta_primary_link }}" class="vg-btn vg-btn--primary">
        {{ section.settings.cta_primary_text }}
      </a>
      <a href="{{ section.settings.cta_secondary_link }}" class="vg-btn vg-btn--secondary">
        {{ section.settings.cta_secondary_text }}
      </a>
    </div>
    
    {% if section.settings.enable_floating_cards %}
      <div class="vg-floating-products">
        {% for block in section.blocks %}
          {% case block.type %}
            {% when 'floating_product' %}
              {% assign product = all_products[block.settings.product] %}
              {% if product != blank %}
                <div class="vg-floating-card" {{ block.shopify_attributes }}>
                  {{ product.featured_image | image_url: width: 200 | image_tag:
                     loading: 'lazy',
                     class: 'vg-floating-card-image'
                  }}
                  <div class="vg-floating-card-title">{{ product.title | truncate: 20 }}</div>
                  <div class="vg-floating-card-price">{{ product.price | money }}</div>
                </div>
              {% endif %}
          {% endcase %}
        {% endfor %}
      </div>
    {% endif %}
  </div>
  
  <div class="vg-scroll-indicator">
    {% render 'vg-icon-arrow-down' %}
  </div>
</section>

{% schema %}
{
  "name": "Hero Modern",
  "settings": [
    {
      "type": "text",
      "id": "badge_text",
      "label": "Badge Text",
      "default": "NEW COLLECTION 2025"
    },
    {
      "type": "text",
      "id": "title_line_1",
      "label": "Title Line 1",
      "default": "UNLEASH YOUR"
    },
    {
      "type": "text",
      "id": "title_line_2",
      "label": "Title Line 2 (Outline)",
      "default": "INNER WARRIOR"
    },
    {
      "type": "text",
      "id": "subtitle",
      "label": "Subtitle",
      "default": "Professional MMA gear engineered for champions"
    },
    {
      "type": "text",
      "id": "cta_primary_text",
      "label": "Primary CTA Text",
      "default": "SHOP COLLECTION"
    },
    {
      "type": "url",
      "id": "cta_primary_link",
      "label": "Primary CTA Link"
    },
    {
      "type": "text",
      "id": "cta_secondary_text",
      "label": "Secondary CTA Text",
      "default": "WATCH VIDEO"
    },
    {
      "type": "url",
      "id": "cta_secondary_link",
      "label": "Secondary CTA Link"
    },
    {
      "type": "checkbox",
      "id": "enable_floating_cards",
      "label": "Enable Floating Product Cards",
      "default": true
    },
    {
      "type": "image_picker",
      "id": "background_image",
      "label": "Background Image"
    },
    {
      "type": "url",
      "id": "background_video",
      "label": "Background Video URL"
    }
  ],
  "blocks": [
    {
      "type": "floating_product",
      "name": "Floating Product",
      "settings": [
        {
          "type": "product",
          "id": "product",
          "label": "Product"
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "Hero Modern",
      "blocks": [
        {
          "type": "floating_product"
        },
        {
          "type": "floating_product"
        },
        {
          "type": "floating_product"
        }
      ]
    }
  ]
}
{% endschema %}

<style>
  #hero-{{ section.id }} {
    position: relative;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  
  /* Section-specific styles can go here */
</style>
```

## 🛒 Step 7: Product Card Snippet (snippets/vg-product-card-modern.liquid)

```liquid
{% comment %}
  Modern Product Card Component
  Usage: {% render 'vg-product-card-modern', product: product %}
{% endcomment %}

<div class="vg-product-card" data-product-id="{{ product.id }}">
  <!-- Badges -->
  <div class="vg-product-badges">
    {% if product.compare_at_price > product.price %}
      {% assign discount = product.compare_at_price | minus: product.price | times: 100 | divided_by: product.compare_at_price %}
      <span class="vg-badge vg-badge--sale">-{{ discount }}%</span>
    {% endif %}
    
    {% if product.tags contains 'new' %}
      <span class="vg-badge vg-badge--new">NEW</span>
    {% endif %}
    
    {% if product.available == false %}
      <span class="vg-badge vg-badge--soldout">SOLD OUT</span>
    {% endif %}
  </div>
  
  <!-- Wishlist Button -->
  {% if settings.enable_wishlist %}
    <button class="vg-wishlist-btn" data-product-id="{{ product.id }}" aria-label="Add to wishlist">
      {% render 'vg-icon-heart' %}
    </button>
  {% endif %}
  
  <!-- Product Image -->
  <div class="vg-product-image-container">
    <a href="{{ product.url }}">
      {{ product.featured_image | image_url: width: 600 | image_tag:
         class: 'vg-product-image vg-product-image--primary',
         loading: 'lazy'
      }}
      
      {% if product.images[1] %}
        {{ product.images[1] | image_url: width: 600 | image_tag:
           class: 'vg-product-image vg-product-image--secondary',
           loading: 'lazy'
        }}
      {% endif %}
    </a>
    
    <!-- Quick Actions Overlay -->
    {% if settings.enable_quick_view or settings.enable_quick_add %}
      <div class="vg-product-overlay">
        {% if settings.enable_quick_add %}
          <button class="vg-quick-add-btn" 
                  data-variant-id="{{ product.selected_or_first_available_variant.id }}">
            ADD TO CART
          </button>
        {% endif %}
        
        {% if settings.enable_quick_view %}
          <button class="vg-quick-view-btn" 
                  data-product-handle="{{ product.handle }}">
            {% render 'vg-icon-eye' %}
          </button>
        {% endif %}
      </div>
    {% endif %}
  </div>
  
  <!-- Product Info -->
  <div class="vg-product-info">
    <div class="vg-product-category">{{ product.type | upcase }}</div>
    <h3 class="vg-product-title">
      <a href="{{ product.url }}">{{ product.title | upcase | truncate: 50 }}</a>
    </h3>
    
    <!-- Product Rating -->
    {% if product.metafields.reviews.rating %}
      <div class="vg-product-rating">
        {% assign rating = product.metafields.reviews.rating %}
        <span class="vg-stars" data-rating="{{ rating }}">
          {% for i in (1..5) %}
            {% if i <= rating %}★{% else %}☆{% endif %}
          {% endfor %}
        </span>
        <span class="vg-rating-count">({{ product.metafields.reviews.count }})</span>
      </div>
    {% endif %}
    
    <!-- Price -->
    <div class="vg-product-price">
      <span class="vg-price-current">{{ product.price | money }}</span>
      {% if product.compare_at_price > product.price %}
        <span class="vg-price-original">{{ product.compare_at_price | money }}</span>
        <span class="vg-price-save">SAVE {{ product.compare_at_price | minus: product.price | money }}</span>
      {% endif %}
    </div>
    
    <!-- Variant Colors -->
    {% for option in product.options_with_values %}
      {% if option.name == 'Color' %}
        <div class="vg-product-variants">
          {% for value in option.values %}
            <div class="vg-variant-color" 
                 data-color="{{ value }}" 
                 style="background: {{ value | handle | replace: '-', '' }};"
                 title="{{ value }}">
            </div>
          {% endfor %}
        </div>
      {% endif %}
    {% endfor %}
  </div>
</div>
```

## 🚀 Step 8: Deployment Instructions

### 8.1 Using Shopify CLI

```bash
# Install Shopify CLI
npm install -g @shopify/cli @shopify/theme

# Login to your store
shopify login --store vicegrip-mma.myshopify.com

# Create new theme
shopify theme init vicegrip-mma-theme

# Push theme to store
shopify theme push

# Serve theme locally with hot reload
shopify theme dev

# Watch for changes
shopify theme dev --store vicegrip-mma.myshopify.com
```

### 8.2 Manual Upload via Admin

1. **Zip your theme files**
2. **Go to:** Online Store > Themes
3. **Click:** "Upload theme"
4. **Select:** Your theme ZIP file
5. **Preview** before publishing

### 8.3 Version Control Setup

```bash
# Initialize git repository
git init

# Create .gitignore
echo "node_modules/
config/settings_data.json
.DS_Store
*.log" > .gitignore

# Initial commit
git add .
git commit -m "Initial VICEGRIP MMA theme setup"

# Connect to GitHub
git remote add origin https://github.com/vicegrip/shopify-theme.git
git push -u origin main
```

## ✅ Implementation Checklist

### Phase 1: Foundation (Week 1)
- [ ] Set up theme directory structure
- [ ] Install base CSS and JavaScript files
- [ ] Configure settings_schema.json
- [ ] Create main layout file (theme.liquid)
- [ ] Set up responsive grid system
- [ ] Implement custom scrollbar styles
- [ ] Add loading screen

### Phase 2: Core Components (Week 2)
- [ ] Build hero section with floating cards
- [ ] Create product card component
- [ ] Implement header with sticky navigation
- [ ] Add announcement bar
- [ ] Build footer section
- [ ] Create newsletter signup
- [ ] Set up cart drawer

### Phase 3: Shop Features (Week 3)
- [ ] Build collection page with filters
- [ ] Implement filter sidebar
- [ ] Add price range slider
- [ ] Create quick view modal
- [ ] Add wishlist functionality
- [ ] Implement AJAX cart updates
- [ ] Build product recommendations

### Phase 4: Polish & Optimization (Week 4)
- [ ] Add all animations and transitions
- [ ] Implement lazy loading
- [ ] Optimize images (WebP format)
- [ ] Minify CSS and JavaScript
- [ ] Test on all devices
- [ ] Run Lighthouse audits
- [ ] Fix accessibility issues

## 🎯 Performance Targets

```javascript
// Lighthouse Metrics to Achieve
{
  "performance": 90,
  "accessibility": 95,
  "best-practices": 100,
  "seo": 100,
  "metrics": {
    "LCP": "< 2.5s",
    "FID": "< 100ms",
    "CLS": "< 0.1",
    "TTFB": "< 600ms"
  }
}
```

## 🔧 Troubleshooting Common Issues

### Issue: Floating cards not appearing
```liquid
<!-- Check if products are assigned -->
{% if section.blocks.size > 0 %}
  {% for block in section.blocks %}
    {% assign product = all_products[block.settings.product] %}
    {% if product == blank %}
      <!-- Product not found - check handle -->
      <p>Product handle: {{ block.settings.product }} not found</p>
    {% endif %}
  {% endfor %}
{% endif %}
```

### Issue: Filters not working
```javascript
// Ensure filter parameters are correct
const filterParams = new URLSearchParams({
  'filter.p.product_type': 'Gloves',
  'filter.v.price.gte': '0',
  'filter.v.price.lte': '500'
});
```

### Issue: Cart drawer not opening
```javascript
// Check if cart drawer element exists
const cartDrawer = document.getElementById('cartDrawer');
if (!cartDrawer) {
  console.error('Cart drawer element not found');
}
```

## 📚 Additional Resources

- [Shopify Liquid Documentation](https://shopify.dev/docs/themes/liquid)
- [Theme Inspector Chrome Extension](https://chrome.google.com/webstore/detail/shopify-theme-inspector)
- [Shopify CLI Documentation](https://shopify.dev/themes/tools/cli)
- [Performance Best Practices](https://shopify.dev/themes/best-practices/performance)

## 🎉 Launch Checklist

- [ ] All products imported with correct handles
- [ ] Collections created and organized
- [ ] Navigation menus configured
- [ ] Payment methods enabled
- [ ] Shipping zones configured
- [ ] Legal pages created (Terms, Privacy, etc.)
- [ ] Analytics tracking installed
- [ ] SSL certificate active
- [ ] Mobile responsiveness verified
- [ ] Cross-browser testing complete
- [ ] Load testing performed
- [ ] Backup created

---

**Ready to launch your VICEGRIP MMA store! 🚀**

For support or questions, contact: dev@vicegripmma.com