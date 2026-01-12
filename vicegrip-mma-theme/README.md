# VICEGRIP MMA Shopify Theme

A premium, aggressive Shopify e-commerce theme designed specifically for VICEGRIP MMA, a high-end MMA fighting gear brand. This theme embodies the warrior spirit with a dark, premium aesthetic focused on conversion and modern UI patterns.

## 🥊 Theme Features

### Design System
- **Color Palette**: True Black (#0A0A0A), Blood Red (#8B0000), Steel Gray (#E5E5E5), Pure White (#FFFFFF), Charcoal (#1a1a1a), Crimson (#DC143C)
- **Typography**: Helvetica Neue with system fallbacks, ALL CAPS for product titles and CTAs, -3px letter-spacing for headlines
- **Visual Effects**: Glass morphism overlays, floating animations, smooth hover transitions, custom scrollbar, sharp edges (NO rounded corners)
- **Responsive**: Mobile-first design with breakpoints at 768px (tablet) and 1024px (desktop)

### Core Sections
1. **Hero Section** (`vg-hero-modern.liquid`) - 100vh height with floating product cards
2. **Product Grid** (`vg-product-grid.liquid`) - Responsive product display with quick add/view
3. **Collection Page** - Hero, filter bar, sidebar filters, and responsive grid
4. **Product Cards** (`vg-product-card-modern.liquid`) - Dual image hover, badges, quick actions
5. **Filter System** - Advanced filtering with price range, categories, brands, sizes, colors
6. **Cart Drawer** - Slide-out cart with AJAX updates
7. **Quick View Modal** - Product preview without page navigation

### JavaScript Functionality
- **ViceGripTheme Class** - Centralized theme management
- **Floating Cards Animation** - Hero section product animations
- **Filter System** - Dynamic product filtering and sorting
- **Cart Management** - AJAX cart updates and drawer functionality
- **Wishlist System** - LocalStorage-based product wishlist
- **Lazy Loading** - IntersectionObserver for performance optimization
- **Mobile Menu** - Responsive navigation with smooth animations

## 🚀 Installation & Setup

### Prerequisites
- Shopify store with admin access
- Shopify CLI (optional, for development)

### Quick Setup
1. **Upload Theme Files**
   - Download all theme files
   - Upload to your Shopify store via Admin → Online Store → Themes → Upload theme

2. **Activate Theme**
   - Go to Admin → Online Store → Themes
   - Click "Customize" on the VICEGRIP MMA theme
   - Click "Publish" to make it live

3. **Configure Settings**
   - Customize colors, fonts, and layout options in the theme editor
   - Set up collections and products
   - Configure navigation menus

### Development Setup
```bash
# Install Shopify CLI
npm install -g @shopify/cli @shopify/theme

# Clone theme to local machine
shopify theme pull

# Start development server
shopify theme dev

# Deploy changes
shopify theme push
```

## 📁 File Structure

```
vicegrip-mma-theme/
├── assets/
│   ├── vg-modern.css          # Main stylesheet with CSS variables
│   └── vg-modern.js           # Main JavaScript functionality
├── config/
│   └── settings_schema.json   # Theme customization options
├── layout/
│   └── theme.liquid           # Main layout wrapper
├── sections/
│   ├── vg-announcement-bar.liquid      # Top announcement bar
│   ├── vg-header-modern.liquid         # Main navigation header
│   ├── vg-hero-modern.liquid           # Homepage hero section
│   ├── vg-product-grid.liquid          # Product grid display
│   ├── vg-collection-hero.liquid       # Collection page hero
│   ├── vg-filter-bar.liquid            # Collection filter bar
│   ├── vg-filter-sidebar.liquid        # Collection filter sidebar
│   ├── vg-collection-grid.liquid       # Collection product grid
│   ├── vg-categories.liquid            # Homepage categories
│   ├── vg-newsletter.liquid            # Newsletter signup
│   └── vg-footer-modern.liquid         # Site footer
├── snippets/
│   ├── vg-product-card-modern.liquid   # Product card component
│   ├── vg-quick-view.liquid            # Quick view modal
│   └── vg-cart-drawer.liquid           # Cart drawer component
├── templates/
│   ├── index.json                       # Homepage layout
│   └── collection.vg-modern.json       # Collection page layout
└── locales/
    └── en.default.json                 # English translations
```

## 🎨 Customization

### Theme Settings
Access theme customization via Admin → Online Store → Themes → Customize:

- **Brand Colors**: Customize the color palette
- **Global Settings**: Enable/disable features like quick view, wishlist, cart type
- **Homepage Sections**: Configure hero content, featured collections, categories
- **Shop & Collections**: Set up filters, sorting, and display options
- **Mobile & Responsiveness**: Configure mobile-specific behaviors
- **Performance**: Enable lazy loading and image optimization

### CSS Variables
The theme uses CSS custom properties for easy customization:

```css
:root {
  --vg-color-true-black: #0A0A0A;
  --vg-color-blood: #8B0000;
  --vg-color-steel-gray: #E5E5E5;
  --vg-color-pure-white: #FFFFFF;
  --vg-color-charcoal: #1a1a1a;
  --vg-color-crimson: #DC143C;
  
  --vg-font-family-display: 'Helvetica Neue', Arial, sans-serif;
  --vg-font-weight-black: 900;
  --vg-letter-spacing-tight: -3px;
  
  --vg-transition-fast: 0.3s ease;
  --vg-spacing-lg: 32px;
}
```

### Adding Custom Sections
Create new sections in the `sections/` directory:

```liquid
{% comment %}
  Custom Section Name
  Description of what this section does
{% endcomment %}

<section class="vg-custom-section" data-section-id="{{ section.id }}" data-section-type="vg-custom-section">
  <!-- Section content -->
</section>

<style>
  /* Section-specific styles */
</style>

<script>
  // Section-specific JavaScript
</script>

{% schema %}
{
  "name": "Custom Section",
  "tag": "section",
  "class": "vg-custom-section",
  "settings": [
    // Section settings
  ]
}
{% endschema %}
```

## 🔧 Technical Details

### Performance Features
- **Lazy Loading**: Images below the fold load only when needed
- **Critical CSS**: Essential styles inlined in `<head>`
- **Responsive Images**: Shopify's image optimization with multiple sizes
- **Minified Assets**: CSS and JS files optimized for production
- **Skeleton Screens**: Loading states for better perceived performance

### Browser Support
- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile**: iOS Safari 14+, Chrome Mobile 90+
- **Fallbacks**: Graceful degradation for older browsers

### JavaScript Architecture
```javascript
class ViceGripTheme {
  constructor() {
    this.init();
  }
  
  init() {
    this.initScrollEffects();
    this.initProductCards();
    this.initFilters();
    this.initCartDrawer();
    this.initWishlist();
    this.initMobileMenu();
    this.initLazyLoading();
    this.initAnimations();
  }
  
  // Individual initialization methods...
}
```

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px (single column, touch-friendly)
- **Tablet**: 768px - 1024px (2 columns, optimized touch)
- **Desktop**: > 1024px (4 columns, full features)

### Mobile Features
- **Touch Targets**: Minimum 48px for all interactive elements
- **Swipe Gestures**: Mobile-friendly navigation and interactions
- **Optimized Layout**: Single column product grids, collapsible filters
- **Performance**: Reduced animations and effects on mobile

## 🚀 Deployment

### Production Checklist
- [ ] Test all sections in Shopify preview mode
- [ ] Verify responsive behavior across devices
- [ ] Check performance with Lighthouse
- [ ] Validate Liquid syntax
- [ ] Test all interactive features
- [ ] Verify image optimization
- [ ] Check browser compatibility

### Performance Targets
- **Lighthouse Score**: 90+ (Performance, Accessibility, Best Practices, SEO)
- **Load Time**: < 3 seconds on 3G connection
- **First Contentful Paint**: < 1.5 seconds
- **Largest Contentful Paint**: < 2.5 seconds

## 🐛 Troubleshooting

### Common Issues

**Theme Not Loading**
- Check file permissions and upload integrity
- Verify all required files are present
- Clear browser cache and Shopify CDN cache

**JavaScript Errors**
- Check browser console for error messages
- Verify jQuery is loaded (if using)
- Check for conflicting third-party scripts

**Styling Issues**
- Verify CSS variables are properly defined
- Check for CSS conflicts with other themes/apps
- Ensure responsive breakpoints are correct

**Performance Issues**
- Optimize image sizes and formats
- Minimize third-party app usage
- Enable lazy loading and image optimization

### Debug Mode
Enable debug mode in theme settings to see detailed error messages and performance metrics.

## 📚 Resources

### Documentation
- [Shopify Liquid Documentation](https://shopify.dev/docs/themes/liquid)
- [Shopify Theme Development](https://shopify.dev/docs/themes)
- [Shopify CLI Documentation](https://shopify.dev/docs/themes/tools/cli)

### Support
- **Theme Issues**: Check this README and theme documentation
- **Shopify Support**: Contact Shopify support for platform issues
- **Development**: Use Shopify's theme development tools and forums

## 📄 License

This theme is proprietary to VICEGRIP MMA. All rights reserved.

## 🏆 Credits

**Theme Development**: Built with modern web technologies and Shopify best practices
**Design System**: VICEGRIP MMA brand guidelines and MMA aesthetic
**Performance**: Optimized for conversion and user experience

---

**VICEGRIP MMA** - Built for the fight, designed for victory. 🥊
