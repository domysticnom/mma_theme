# VICEGRIP MMA Modern Liquid Template Guide v3.0
**Complete Shopify Implementation Based on Approved Designs**

## Table of Contents
1. [Design System Constants](#design-system-constants)
2. [Theme Layout Structure](#theme-layout-structure)
3. [Hero Section with Floating Cards](#hero-section-with-floating-cards)
4. [Product Grid with Overlays](#product-grid-with-overlays)
5. [Shop Page with Advanced Filters](#shop-page-with-advanced-filters)
6. [Custom Components](#custom-components)
7. [JavaScript Functionality](#javascript-functionality)
8. [Performance Optimizations](#performance-optimizations)

---

## Design System Constants

### Theme Settings Schema (config/settings_schema.json)
```json
[
  {
    "name": "VICEGRIP Modern Theme",
    "theme_name": "VICEGRIP MMA v3.0",
    "theme_version": "3.0.0",
    "theme_author": "VICEGRIP Development"
  },
  {
    "name": "Brand Colors",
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
        "id": "color_crimson",
        "label": "Crimson Hover",
        "default": "#DC143C"
      }
    ]
  },
  {
    "name": "Typography",
    "settings": [
      {
        "type": "range",
        "id": "type_display_size",
        "label": "Display Font Size",
        "min": 48,
        "max": 120,
        "step": 4,
        "default": 120,
        "unit": "px"
      },
      {
        "type": "checkbox",
        "id": "enable_floating_cards",
        "label": "Enable Floating Product Cards",
        "default": true
      }
    ]
  }
]
```

### Base CSS (assets/vg-modern.css)
```css
/* CSS Variables - Modern Design System */
:root {
  --vg-black: {{ settings.color_black | default: '#0A0A0A' }};
  --vg-blood: {{ settings.color_blood | default: '#8B0000' }};
  --vg-steel: {{ settings.color_steel | default: '#E5E5E5' }};
  --vg-white: #FFFFFF;
  --vg-charcoal: #1a1a1a;
  --vg-crimson: {{ settings.color_crimson | default: '#DC143C' }};
  --vg-gradient: linear-gradient(135deg, var(--vg-blood) 0%, var(--vg-black) 100%);
  
  /* Typography */
  --vg-display: clamp(48px, 8vw, {{ settings.type_display_size }}px);
  --vg-h1: 64px;
  --vg-h2: 48px;
  --vg-h3: 32px;
  --vg-h4: 16px;
  
  /* Spacing */
  --vg-section-padding: 100px 40px;
  --vg-section-padding-mobile: 60px 20px;
  --vg-grid-gap: 30px;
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

/* Glass Morphism Mixin */
.vg-glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Float Animation */
@keyframes vg-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
```

---

## Theme Layout Structure

### Main Theme Layout (layout/theme.liquid)
```liquid
<!DOCTYPE html>
<html lang="{{ request.locale.iso_code }}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{ page_title }} | VICEGRIP MMA</title>
  
  <!-- Preload Critical Fonts -->
  <link rel="preload" as="font" href="{{ 'helvetica-neue-bold.woff2' | asset_url }}" type="font/woff2" crossorigin>
  
  <!-- Critical CSS Inline -->
  <style>
    :root {
      --vg-black: #0A0A0A;
      --vg-blood: #8B0000;
      --vg-white: #FFFFFF;
    }
    body {
      background: var(--vg-black);
      color: var(--vg-white);
      margin: 0;
    }
  </style>
  
  <!-- Main Stylesheet -->
  {{ 'vg-modern.css' | asset_url | stylesheet_tag }}
  
  {{ content_for_header }}
</head>
<body class="template-{{ template.name }}">
  <!-- Announcement Bar -->
  {% section 'vg-announcement-bar' %}
  
  <!-- Header with Sticky Navigation -->
  {% section 'vg-header-modern' %}
  
  <main role="main">
    {{ content_for_layout }}
  </main>
  
  {% section 'vg-footer-modern' %}
  
  <!-- Modern JavaScript -->
  {{ 'vg-modern.js' | asset_url | script_tag }}
</body>
</html>
```

---

## Hero Section with Floating Cards

### Hero Section (sections/vg-hero-modern.liquid)
```liquid
<section class="vg-hero" id="hero-{{ section.id }}">
  <div class="vg-hero-bg">
    {% if section.settings.background_video %}
      <video class="vg-hero-video" autoplay muted loop playsinline>
        <source src="{{ section.settings.background_video }}" type="video/mp4">
      </video>
    {% endif %}
  </div>
  
  <div class="vg-hero-content">
    {% if section.settings.badge_text %}
      <div class="vg-hero-badge">{{ section.settings.badge_text }}</div>
    {% endif %}
    
    <h1 class="vg-hero-title">
      {{ section.settings.title_line_1 }}<br>
      <span class="outline">{{ section.settings.title_line_2 }}</span>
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
          {% assign product = all_products[block.settings.product] %}
          <div class="vg-floating-card" {{ block.shopify_attributes }}>
            {% if product.featured_image %}
              {{ product.featured_image | image_url: width: 200 | image_tag:
                 loading: 'lazy',
                 class: 'vg-floating-card-image'
              }}
            {% endif %}
            <div class="vg-floating-card-title">{{ product.title | truncate: 20 }}</div>
            <div class="vg-floating-card-price">{{ product.price | money }}</div>
          </div>
        {% endfor %}
      </div>
    {% endif %}
  </div>
  
  <div class="vg-scroll-indicator">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M12 5v14M19 12l-7 7-7-7"/>
    </svg>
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
      "type": "url",
      "id": "background_video",
      "label": "Background Video URL (Optional)"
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
  .vg-hero {
    position: relative;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  
  .vg-hero-bg {
    position: absolute;
    inset: 0;
    background: var(--vg-gradient);
    opacity: 0.1;
  }
  
  .vg-hero-content {
    position: relative;
    z-index: 2;
    text-align: center;
    max-width: 900px;
    padding: 0 20px;
  }
  
  .vg-hero-badge {
    display: inline-block;
    background: var(--vg-blood);
    padding: 8px 20px;
    font-size: 12px;
    letter-spacing: 2px;
    margin-bottom: 30px;
    clip-path: polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%);
    animation: pulse 2s infinite;
  }
  
  .vg-hero-title {
    font-size: var(--vg-display);
    font-weight: 900;
    line-height: 0.9;
    margin-bottom: 20px;
    text-transform: uppercase;
    letter-spacing: -3px;
  }
  
  .vg-hero-title .outline {
    -webkit-text-stroke: 2px var(--vg-white);
    -webkit-text-fill-color: transparent;
  }
  
  .vg-floating-products {
    display: flex;
    gap: 20px;
    justify-content: center;
    margin-top: 60px;
  }
  
  .vg-floating-card {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    padding: 15px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s;
    animation: vg-float 3s ease-in-out infinite;
  }
  
  .vg-floating-card:nth-child(2) { animation-delay: 0.5s; }
  .vg-floating-card:nth-child(3) { animation-delay: 1s; }
  
  .vg-floating-card:hover {
    transform: translateY(-15px);
    border-color: var(--vg-blood);
    box-shadow: 0 10px 30px rgba(139, 0, 0, 0.3);
  }
  
  .vg-floating-card-image {
    width: 100px;
    height: 100px;
    object-fit: cover;
    margin-bottom: 10px;
    border-radius: 4px;
  }
  
  .vg-floating-card-price {
    font-size: 16px;
    font-weight: 700;
    color: var(--vg-blood);
  }
  
  .vg-scroll-indicator {
    position: absolute;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%);
    color: var(--vg-white);
    opacity: 0.6;
    animation: bounce 2s infinite;
    cursor: pointer;
  }
  
  @keyframes bounce {
    0%, 100% { transform: translateX(-50%) translateY(0); }
    50% { transform: translateX(-50%) translateY(10px); }
  }
</style>
```

---

## Product Grid with Overlays

### Product Card Snippet (snippets/vg-product-card-modern.liquid)
```liquid
{% comment %}
  Modern Product Card with Hover Overlay
  
  Accepts:
  - product: Product object
  - show_badges: Boolean
  - show_quick_add: Boolean
  - lazy_load: Boolean
  
  Usage:
  {% render 'vg-product-card-modern', product: product, show_badges: true %}
{% endcomment %}

<div class="vg-product-card" data-product-id="{{ product.id }}">
  {% if show_badges %}
    <div class="vg-product-badges">
      {% if product.compare_at_price > product.price %}
        {% assign savings = product.compare_at_price | minus: product.price | times: 100 | divided_by: product.compare_at_price %}
        <span class="vg-badge vg-badge--sale">-{{ savings }}%</span>
      {% endif %}
      
      {% assign days_ago = product.created_at | date: '%s' | minus: 'now' | date: '%s' | divided_by: 86400 %}
      {% if days_ago < 30 %}
        <span class="vg-badge vg-badge--new">NEW</span>
      {% endif %}
      
      {% if product.available == false %}
        <span class="vg-badge vg-badge--soldout">SOLD OUT</span>
      {% endif %}
    </div>
  {% endif %}
  
  <button class="vg-wishlist-btn" data-product-id="{{ product.id }}" aria-label="Add to wishlist">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  </button>
  
  <div class="vg-product-image-container">
    <a href="{{ product.url }}">
      {% if product.featured_image %}
        {{ product.featured_image | image_url: width: 600 | image_tag:
           class: 'vg-product-image vg-product-image--primary',
           loading: lazy_load,
           alt: product.featured_image.alt | default: product.title
        }}
        
        {% if product.images[1] %}
          {{ product.images[1] | image_url: width: 600 | image_tag:
             class: 'vg-product-image vg-product-image--secondary',
             loading: 'lazy',
             alt: product.images[1].alt | default: product.title
          }}
        {% endif %}
      {% endif %}
    </a>
    
    {% if show_quick_add %}
      <div class="vg-product-overlay">
        <button class="vg-quick-add-btn" data-variant-id="{{ product.selected_or_first_available_variant.id }}">
          ADD TO CART
        </button>
        <button class="vg-quick-view-btn" data-product-handle="{{ product.handle }}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
      </div>
    {% endif %}
  </div>
  
  <div class="vg-product-info">
    <div class="vg-product-category">{{ product.type | upcase }}</div>
    <h3 class="vg-product-title">
      <a href="{{ product.url }}">{{ product.title | upcase | truncate: 50 }}</a>
    </h3>
    
    {% if product.metafields.reviews.rating %}
      <div class="vg-product-rating">
        <span class="vg-stars" data-rating="{{ product.metafields.reviews.rating }}">
          {% for i in (1..5) %}
            {% if i <= product.metafields.reviews.rating %}★{% else %}☆{% endif %}
          {% endfor %}
        </span>
        <span class="vg-rating-count">({{ product.metafields.reviews.count }})</span>
      </div>
    {% endif %}
    
    <div class="vg-product-price">
      <span class="vg-price-current">{{ product.price | money }}</span>
      {% if product.compare_at_price > product.price %}
        <span class="vg-price-original">{{ product.compare_at_price | money }}</span>
        {% assign savings = product.compare_at_price | minus: product.price %}
        <span class="vg-price-save">SAVE {{ savings | money }}</span>
      {% endif %}
    </div>
    
    {% if product.options_with_values.size > 0 %}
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
    {% endif %}
  </div>
</div>

<style>
  .vg-product-card {
    position: relative;
    background: var(--vg-charcoal);
    border: 1px solid rgba(255, 255, 255, 0.1);
    overflow: hidden;
    cursor: pointer;
    transition: all 0.4s;
  }
  
  .vg-product-card:hover {
    transform: translateY(-5px);
    border-color: var(--vg-blood);
    box-shadow: 0 10px 30px rgba(139, 0, 0, 0.2);
  }
  
  .vg-product-image--secondary {
    position: absolute;
    top: 0;
    left: 0;
    opacity: 0;
    transition: opacity 0.4s;
  }
  
  .vg-product-card:hover .vg-product-image--secondary {
    opacity: 1;
  }
  
  .vg-product-overlay {
    position: absolute;
    bottom: -60px;
    left: 0;
    right: 0;
    background: rgba(10, 10, 10, 0.95);
    padding: 15px;
    transition: bottom 0.3s;
    display: flex;
    gap: 10px;
  }
  
  .vg-product-card:hover .vg-product-overlay {
    bottom: 0;
  }
</style>
```

---

## Shop Page with Advanced Filters

### Collection Template (templates/collection.vg-modern.json)
```json
{
  "sections": {
    "hero": {
      "type": "vg-collection-hero"
    },
    "filters": {
      "type": "vg-filter-bar"
    },
    "products": {
      "type": "vg-collection-grid",
      "settings": {
        "products_per_page": 12,
        "enable_filtering": true,
        "enable_sorting": true,
        "enable_view_toggle": true
      }
    }
  },
  "order": ["hero", "filters", "products"]
}
```

### Filter Sidebar Section (sections/vg-filter-sidebar.liquid)
```liquid
<aside class="vg-filter-sidebar" id="filterSidebar" data-collection="{{ collection.handle }}">
  <!-- Category Filter -->
  <div class="vg-filter-group">
    <div class="vg-filter-group-title" data-toggle="category">
      CATEGORY
      <span class="vg-filter-toggle">−</span>
    </div>
    <div class="vg-filter-options">
      {% for product_type in shop.types %}
        <label class="vg-filter-option">
          <input type="checkbox" 
                 class="vg-filter-checkbox" 
                 data-filter="type" 
                 value="{{ product_type | handle }}">
          <span class="vg-checkbox-custom"></span>
          <span class="vg-filter-label">{{ product_type }}</span>
          <span class="vg-filter-count">
            ({{ collections.all.products | where: 'type', product_type | size }})
          </span>
        </label>
      {% endfor %}
    </div>
  </div>
  
  <!-- Price Range Filter -->
  <div class="vg-filter-group">
    <div class="vg-filter-group-title" data-toggle="price">
      PRICE
      <span class="vg-filter-toggle">−</span>
    </div>
    <div class="vg-filter-options">
      <div class="vg-price-range">
        <div class="vg-price-slider-container">
          <div class="vg-price-slider-track">
            <div class="vg-price-slider-range" id="priceRange"></div>
          </div>
          <div class="vg-price-slider-wrapper">
            <input type="range" id="priceMin" min="0" max="{{ collection.products | map: 'price' | max | divided_by: 100 }}" value="0">
            <input type="range" id="priceMax" min="0" max="{{ collection.products | map: 'price' | max | divided_by: 100 }}" value="{{ collection.products | map: 'price' | max | divided_by: 100 }}">
          </div>
        </div>
        <div class="vg-price-values">
          <span id="minValue">{{ 0 | money }}</span>
          <span id="maxValue">{{ collection.products | map: 'price' | max | money }}</span>
        </div>
        <div class="vg-price-inputs">
          <div class="vg-price-input-wrapper">
            <span class="vg-price-prefix">$</span>
            <input type="number" class="vg-price-input" id="minInput" value="0">
          </div>
          <span class="vg-price-separator">-</span>
          <div class="vg-price-input-wrapper">
            <span class="vg-price-prefix">$</span>
            <input type="number" class="vg-price-input" id="maxInput" value="{{ collection.products | map: 'price' | max | divided_by: 100 }}">
          </div>
        </div>
      </div>
    </div>
  </div>
  
  <!-- Size Filter -->
  <div class="vg-filter-group">
    <div class="vg-filter-group-title" data-toggle="size">
      SIZE
      <span class="vg-filter-toggle">−</span>
    </div>
    <div class="vg-filter-options">
      {% assign sizes = 'XS,S,M,L,XL,XXL' | split: ',' %}
      {% for size in sizes %}
        <label class="vg-filter-option">
          <input type="checkbox" 
                 class="vg-filter-checkbox" 
                 data-filter="size" 
                 value="{{ size }}">
          <span class="vg-checkbox-custom"></span>
          <span class="vg-filter-label">{{ size }}</span>
        </label>
      {% endfor %}
    </div>
  </div>
  
  <!-- Brand Filter -->
  <div class="vg-filter-group">
    <div class="vg-filter-group-title" data-toggle="brand">
      BRAND
      <span class="vg-filter-toggle">−</span>
    </div>
    <div class="vg-filter-options">
      {% for vendor in shop.vendors %}
        <label class="vg-filter-option">
          <input type="checkbox" 
                 class="vg-filter-checkbox" 
                 data-filter="vendor" 
                 value="{{ vendor | handle }}"
                 {% if vendor == 'VICEGRIP' %}checked{% endif %}>
          <span class="vg-checkbox-custom"></span>
          <span class="vg-filter-label">{{ vendor }}</span>
          <span class="vg-filter-count">
            ({{ collections.all.products | where: 'vendor', vendor | size }})
          </span>
        </label>
      {% endfor %}
    </div>
  </div>
</aside>

<style>
  .vg-filter-sidebar {
    width: 280px;
    position: sticky;
    top: 140px;
    max-height: calc(100vh - 160px);
    overflow-y: auto;
    padding-right: 10px;
  }
  
  .vg-filter-sidebar::-webkit-scrollbar {
    width: 6px;
  }
  
  .vg-filter-sidebar::-webkit-scrollbar-thumb {
    background: rgba(139, 0, 0, 0.5);
    border-radius: 3px;
  }
  
  .vg-filter-sidebar::-webkit-scrollbar-thumb:hover {
    background: var(--vg-blood);
  }
  
  .vg-filter-checkbox {
    display: none;
  }
  
  .vg-checkbox-custom {
    width: 18px;
    height: 18px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    display: inline-block;
    position: relative;
    transition: all 0.3s;
  }
  
  .vg-filter-checkbox:checked + .vg-checkbox-custom {
    background: var(--vg-blood);
    border-color: var(--vg-blood);
  }
  
  .vg-filter-checkbox:checked + .vg-checkbox-custom::after {
    content: '✓';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: var(--vg-white);
    font-size: 12px;
  }
  
  .vg-price-slider-wrapper {
    position: relative;
    height: 4px;
  }
  
  .vg-price-slider-wrapper input[type="range"] {
    position: absolute;
    width: 100%;
    height: 4px;
    background: transparent;
    pointer-events: none;
    -webkit-appearance: none;
    margin: 0;
  }
  
  .vg-price-slider-wrapper input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 16px;
    height: 16px;
    background: var(--vg-white);
    border: 2px solid var(--vg-blood);
    border-radius: 50%;
    cursor: pointer;
    pointer-events: all;
    position: relative;
    z-index: 2;
    transition: all 0.3s;
  }
  
  .vg-price-slider-wrapper input[type="range"]::-webkit-slider-thumb:hover {
    transform: scale(1.2);
    box-shadow: 0 2px 10px rgba(139, 0, 0, 0.5);
  }
</style>
```

---

## Custom Components

### Quick View Modal (snippets/vg-quick-view.liquid)
```liquid
<div class="vg-quick-view-modal" id="quickViewModal" style="display: none;">
  <div class="vg-quick-view-overlay"></div>
  <div class="vg-quick-view-content">
    <button class="vg-quick-view-close" aria-label="Close">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </button>
    
    <div class="vg-quick-view-grid">
      <div class="vg-quick-view-images">
        <!-- Images loaded via JS -->
      </div>
      
      <div class="vg-quick-view-info">
        <h2 class="vg-quick-view-title"></h2>
        <div class="vg-quick-view-price"></div>
        <div class="vg-quick-view-description"></div>
        
        <form class="vg-quick-view-form" action="/cart/add" method="post">
          <input type="hidden" name="id" class="vg-variant-id">
          
          <div class="vg-quick-view-options">
            <!-- Options loaded via JS -->
          </div>
          
          <div class="vg-quick-view-quantity">
            <button type="button" class="vg-qty-btn" data-action="minus">−</button>
            <input type="number" name="quantity" value="1" min="1" class="vg-qty-input">
            <button type="button" class="vg-qty-btn" data-action="plus">+</button>
          </div>
          
          <button type="submit" class="vg-btn vg-btn--primary vg-btn--full">
            ADD TO ARSENAL
          </button>
        </form>
        
        <a href="#" class="vg-quick-view-link">View Full Details →</a>
      </div>
    </div>
  </div>
</div>
```

### Cart Drawer (snippets/vg-cart-drawer.liquid)
```liquid
<div class="vg-cart-drawer" id="cartDrawer">
  <div class="vg-cart-drawer-overlay"></div>
  <div class="vg-cart-drawer-content">
    <div class="vg-cart-drawer-header">
      <h3>YOUR ARSENAL</h3>
      <button class="vg-cart-drawer-close" aria-label="Close cart">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </div>
    
    <div class="vg-cart-drawer-items">
      {% for item in cart.items %}
        <div class="vg-cart-item" data-line="{{ forloop.index }}">
          <div class="vg-cart-item-image">
            {{ item.image | image_url: width: 100 | image_tag }}
          </div>
          <div class="vg-cart-item-details">
            <h4>{{ item.product.title | upcase }}</h4>
            {% unless item.variant.title == 'Default Title' %}
              <p class="vg-cart-item-variant">{{ item.variant.title }}</p>
            {% endunless %}
            <div class="vg-cart-item-quantity">
              <button class="vg-qty-btn" data-action="minus" data-line="{{ forloop.index }}">−</button>
              <input type="number" value="{{ item.quantity }}" min="1" data-line="{{ forloop.index }}">
              <button class="vg-qty-btn" data-action="plus" data-line="{{ forloop.index }}">+</button>
            </div>
          </div>
          <div class="vg-cart-item-price">
            {{ item.final_line_price | money }}
          </div>
          <button class="vg-cart-item-remove" data-line="{{ forloop.index }}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      {% endfor %}
    </div>
    
    <div class="vg-cart-drawer-footer">
      <div class="vg-cart-drawer-subtotal">
        <span>SUBTOTAL</span>
        <span>{{ cart.total_price | money }}</span>
      </div>
      <p class="vg-cart-drawer-note">Shipping calculated at checkout</p>
      <a href="/checkout" class="vg-btn vg-btn--primary vg-btn--full">
        PROCEED TO CHECKOUT
      </a>
      <a href="/cart" class="vg-cart-drawer-link">View Cart</a>
    </div>
  </div>
</div>
```

---

## JavaScript Functionality

### Modern JavaScript (assets/vg-modern.js)
```javascript
// VICEGRIP Modern JavaScript v3.0

class ViceGripTheme {
  constructor() {
    this.initScrollEffects();
    this.initProductCards();
    this.initFilters();
    this.initQuickView();
    this.initCartDrawer();
    this.initPriceSlider();
    this.initWishlist();
  }
  
  // Smooth Scroll with Indicator
  initScrollEffects() {
    const scrollIndicator = document.querySelector('.vg-scroll-indicator');
    if (scrollIndicator) {
      scrollIndicator.addEventListener('click', () => {
        const target = document.querySelector('.featured-collection');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
    
    // Parallax effect on hero
    const hero = document.querySelector('.vg-hero');
    if (hero) {
      window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
      });
    }
  }
  
  // Product Card Interactions
  initProductCards() {
    // Quick Add to Cart
    document.querySelectorAll('.vg-quick-add-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        const variantId = btn.dataset.variantId;
        
        const formData = {
          items: [{
            id: variantId,
            quantity: 1
          }]
        };
        
        try {
          const response = await fetch('/cart/add.js', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-Requested-With': 'XMLHttpRequest'
            },
            body: JSON.stringify(formData)
          });
          
          const data = await response.json();
          this.updateCartCount();
          this.openCartDrawer();
          this.showNotification('Added to cart!');
        } catch (error) {
          console.error('Error adding to cart:', error);
        }
      });
    });
    
    // Quick View
    document.querySelectorAll('.vg-quick-view-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const handle = btn.dataset.productHandle;
        this.loadQuickView(handle);
      });
    });
  }
  
  // Advanced Filter System
  initFilters() {
    const filterSidebar = document.getElementById('filterSidebar');
    if (!filterSidebar) return;
    
    // Toggle filter groups
    document.querySelectorAll('.vg-filter-group-title').forEach(title => {
      title.addEventListener('click', () => {
        const group = title.parentElement;
        group.classList.toggle('collapsed');
        const toggle = title.querySelector('.vg-filter-toggle');
        toggle.textContent = group.classList.contains('collapsed') ? '+' : '−';
      });
    });
    
    // Apply filters
    document.querySelectorAll('.vg-filter-checkbox').forEach(checkbox => {
      checkbox.addEventListener('change', () => {
        this.applyFilters();
      });
    });
    
    // View toggle
    document.querySelectorAll('.vg-view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.vg-view-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const grid = document.querySelector('.vg-product-grid');
        if (btn.dataset.view === 'list') {
          grid.classList.add('vg-list-view');
        } else {
          grid.classList.remove('vg-list-view');
        }
      });
    });
  }
  
  // Price Range Slider
  initPriceSlider() {
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    const minInput = document.getElementById('minInput');
    const maxInput = document.getElementById('maxInput');
    const minValue = document.getElementById('minValue');
    const maxValue = document.getElementById('maxValue');
    const priceRange = document.getElementById('priceRange');
    
    if (!priceMin || !priceMax) return;
    
    function updatePriceRange() {
      let min = parseInt(priceMin.value);
      let max = parseInt(priceMax.value);
      
      // Prevent overlap
      if (min > max - 10) {
        if (event.target.id === 'priceMin') {
          priceMin.value = max - 10;
          min = max - 10;
        } else {
          priceMax.value = min + 10;
          max = min + 10;
        }
      }
      
      // Update display
      minValue.textContent = `$${min}`;
      maxValue.textContent = `$${max}`;
      minInput.value = min;
      maxInput.value = max;
      
      // Update range bar
      const maxRange = parseInt(priceMax.max);
      const percentMin = (min / maxRange) * 100;
      const percentMax = (max / maxRange) * 100;
      priceRange.style.left = `${percentMin}%`;
      priceRange.style.width = `${percentMax - percentMin}%`;
      
      // Apply filter
      this.applyFilters();
    }
    
    priceMin.addEventListener('input', updatePriceRange.bind(this));
    priceMax.addEventListener('input', updatePriceRange.bind(this));
    
    minInput.addEventListener('change', function() {
      priceMin.value = this.value;
      updatePriceRange();
    });
    
    maxInput.addEventListener('change', function() {
      priceMax.value = this.value;
      updatePriceRange();
    });
    
    // Initialize
    updatePriceRange();
  }
  
  // Quick View Modal
  async loadQuickView(handle) {
    try {
      const response = await fetch(`/products/${handle}.js`);
      const product = await response.json();
      
      const modal = document.getElementById('quickViewModal');
      if (!modal) return;
      
      // Populate modal with product data
      modal.querySelector('.vg-quick-view-title').textContent = product.title;
      modal.querySelector('.vg-quick-view-price').innerHTML = this.formatPrice(product.price);
      modal.querySelector('.vg-quick-view-description').innerHTML = product.description;
      modal.querySelector('.vg-quick-view-link').href = product.url;
      
      // Handle images
      const imagesContainer = modal.querySelector('.vg-quick-view-images');
      imagesContainer.innerHTML = product.images.map(img => 
        `<img src="${img}" alt="${product.title}">`
      ).join('');
      
      // Handle variants
      if (product.variants.length > 1) {
        // Build variant selectors
        const optionsHtml = product.options.map((option, index) => `
          <div class="vg-option-group">
            <label>${option.name}</label>
            <select data-option-index="${index}">
              ${option.values.map(value => 
                `<option value="${value}">${value}</option>`
              ).join('')}
            </select>
          </div>
        `).join('');
        
        modal.querySelector('.vg-quick-view-options').innerHTML = optionsHtml;
      }
      
      // Set default variant
      modal.querySelector('.vg-variant-id').value = product.variants[0].id;
      
      // Show modal
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      
    } catch (error) {
      console.error('Error loading quick view:', error);
    }
  }
  
  // Cart Drawer
  initCartDrawer() {
    // Open cart drawer
    document.querySelectorAll('[data-cart-toggle]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleCartDrawer();
      });
    });
    
    // Close cart drawer
    const closeBtn = document.querySelector('.vg-cart-drawer-close');
    const overlay = document.querySelector('.vg-cart-drawer-overlay');
    
    [closeBtn, overlay].forEach(el => {
      if (el) {
        el.addEventListener('click', () => {
          this.closeCartDrawer();
        });
      }
    });
    
    // Update quantity
    document.querySelectorAll('.vg-cart-item-quantity button').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const line = e.target.dataset.line;
        const action = e.target.dataset.action;
        const input = e.target.parentElement.querySelector('input');
        let quantity = parseInt(input.value);
        
        if (action === 'plus') {
          quantity++;
        } else if (action === 'minus' && quantity > 1) {
          quantity--;
        }
        
        await this.updateCartItem(line, quantity);
      });
    });
  }
  
  async updateCartItem(line, quantity) {
    try {
      const response = await fetch('/cart/change.js', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          line: parseInt(line),
          quantity: quantity
        })
      });
      
      const cart = await response.json();
      this.updateCartDrawer(cart);
      this.updateCartCount();
      
    } catch (error) {
      console.error('Error updating cart:', error);
    }
  }
  
  // Wishlist Functionality
  initWishlist() {
    document.querySelectorAll('.vg-wishlist-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const productId = btn.dataset.productId;
        const isActive = btn.classList.toggle('active');
        
        // Update wishlist in localStorage
        let wishlist = JSON.parse(localStorage.getItem('vg_wishlist') || '[]');
        
        if (isActive) {
          wishlist.push(productId);
          this.showNotification('Added to wishlist!');
        } else {
          wishlist = wishlist.filter(id => id !== productId);
          this.showNotification('Removed from wishlist');
        }
        
        localStorage.setItem('vg_wishlist', JSON.stringify([...new Set(wishlist)]));
      });
    });
    
    // Load wishlist state
    const wishlist = JSON.parse(localStorage.getItem('vg_wishlist') || '[]');
    wishlist.forEach(productId => {
      const btn = document.querySelector(`.vg-wishlist-btn[data-product-id="${productId}"]`);
      if (btn) btn.classList.add('active');
    });
  }
  
  // Helper Functions
  formatPrice(cents) {
    return `$${(cents / 100).toFixed(2)}`;
  }
  
  showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'vg-notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
  
  openCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    if (drawer) {
      drawer.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }
  
  closeCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    if (drawer) {
      drawer.classList.remove('open');
      document.body.style.overflow = '';
    }
  }
  
  async updateCartCount() {
    try {
      const response = await fetch('/cart.js');
      const cart = await response.json();
      
      document.querySelectorAll('.vg-cart-count').forEach(el => {
        el.textContent = cart.item_count;
      });
    } catch (error) {
      console.error('Error updating cart count:', error);
    }
  }
  
  applyFilters() {
    // Collect active filters
    const filters = {
      type: [],
      vendor: [],
      size: [],
      price: {
        min: document.getElementById('priceMin')?.value || 0,
        max: document.getElementById('priceMax')?.value || 999999
      }
    };
    
    document.querySelectorAll('.vg-filter-checkbox:checked').forEach(checkbox => {
      const filterType = checkbox.dataset.filter;
      const value = checkbox.value;
      
      if (filters[filterType]) {
        filters[filterType].push(value);
      }
    });
    
    // Build URL parameters
    const params = new URLSearchParams();
    
    if (filters.type.length) {
      params.append('filter.p.product_type', filters.type.join(','));
    }
    if (filters.vendor.length) {
      params.append('filter.p.vendor', filters.vendor.join(','));
    }
    if (filters.size.length) {
      params.append('filter.v.option.size', filters.size.join(','));
    }
    params.append('filter.v.price.gte', filters.price.min);
    params.append('filter.v.price.lte', filters.price.max);
    
    // Update URL and reload products
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({}, '', newUrl);
    
    // Reload products via AJAX
    this.reloadProducts(newUrl);
  }
  
  async reloadProducts(url) {
    try {
      const response = await fetch(url, {
        headers: {
          'X-Requested-With': 'XMLHttpRequest'
        }
      });
      
      const html = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      
      // Update product grid
      const newGrid = doc.querySelector('.vg-product-grid');
      const currentGrid = document.querySelector('.vg-product-grid');
      
      if (newGrid && currentGrid) {
        currentGrid.innerHTML = newGrid.innerHTML;
        this.initProductCards(); // Reinitialize event listeners
      }
      
      // Update results count
      const newCount = doc.querySelector('.vg-results-count');
      const currentCount = document.querySelector('.vg-results-count');
      
      if (newCount && currentCount) {
        currentCount.textContent = newCount.textContent;
      }
      
    } catch (error) {
      console.error('Error reloading products:', error);
    }
  }
}

// Initialize theme
document.addEventListener('DOMContentLoaded', () => {
  window.vgTheme = new ViceGripTheme();
});

// Shopify events
document.addEventListener('shopify:section:load', () => {
  window.vgTheme = new ViceGripTheme();
});
```

---

## Performance Optimizations

### Critical CSS Inline (layout/theme.liquid addition)
```liquid
<style>
  /* Critical CSS - Inline for performance */
  :root {
    --vg-black: #0A0A0A;
    --vg-blood: #8B0000;
    --vg-white: #FFFFFF;
  }
  
  body {
    margin: 0;
    background: var(--vg-black);
    color: var(--vg-white);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }
  
  .vg-hero {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .vg-btn--primary {
    background: var(--vg-blood);
    color: var(--vg-white);
    padding: 18px 40px;
    border: none;
    font-weight: 700;
    text-transform: uppercase;
    cursor: pointer;
  }
</style>
```

### Lazy Loading Images
```liquid
{% comment %} Responsive image with lazy loading {% endcomment %}
{{ product.featured_image | image_url: width: 1920 | image_tag:
   loading: 'lazy',
   sizes: '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',
   widths: '375, 550, 750, 1100, 1500, 1920',
   class: 'vg-responsive-image'
}}
```

### Preload Key Resources
```liquid
<link rel="preload" as="image" href="{{ section.settings.hero_image | image_url: width: 1920 }}" media="(min-width: 768px)">
<link rel="preload" as="style" href="{{ 'vg-modern.css' | asset_url }}">
<link rel="preconnect" href="https://cdn.shopify.com">
```

---

## Implementation Checklist

### Phase 1: Core Setup
- [ ] Install theme files and directory structure
- [ ] Configure settings_schema.json
- [ ] Upload vg-modern.css and vg-modern.js
- [ ] Create theme.liquid layout
- [ ] Test responsive breakpoints

### Phase 2: Homepage
- [ ] Implement hero section with floating cards
- [ ] Add product grid with hover overlays
- [ ] Create category grid
- [ ] Add newsletter section
- [ ] Implement smooth scroll indicators

### Phase 3: Shop Page
- [ ] Build collection template
- [ ] Implement filter sidebar
- [ ] Add price range slider
- [ ] Create view toggle (grid/list)
- [ ] Add quick view functionality

### Phase 4: Interactive Features
- [ ] Implement AJAX cart
- [ ] Add wishlist functionality
- [ ] Create quick view modal
- [ ] Build cart drawer
- [ ] Add product recommendations

### Phase 5: Performance
- [ ] Inline critical CSS
- [ ] Implement lazy loading
- [ ] Add resource hints
- [ ] Optimize images
- [ ] Test Core Web Vitals

---

## Shopify CLI Commands

```bash
# Development
shopify theme dev --store=vicegrip-mma.myshopify.com

# Push theme
shopify theme push --theme-id=[theme-id]

# Pull current theme
shopify theme pull

# Check theme
shopify theme check

# Serve with hot reload
shopify theme serve
```

---

**END OF MODERN LIQUID TEMPLATE GUIDE v3.0**

This guide provides complete implementation details for the approved modern design system in Shopify Liquid format, maintaining all the aggressive aesthetics, glass morphism effects, and interactive features from the HTML prototypes.