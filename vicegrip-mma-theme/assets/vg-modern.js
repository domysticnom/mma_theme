// VICEGRIP Modern JavaScript v3.0

class ViceGripTheme {
  constructor() {
    this.init();
  }
  
  init() {
    this.initScrollEffects();
    this.initProductCards();
    this.initFilters();
    this.initQuickView();
    this.initCartDrawer();
    this.initPriceSlider();
    this.initWishlist();
    this.initMobileMenu();
    this.initLazyLoading();
    this.initAnimations();
  }
  
  // Smooth Scroll with Indicator
  initScrollEffects() {
    const scrollIndicator = document.querySelector('.vg-scroll-indicator');
    if (scrollIndicator) {
      scrollIndicator.addEventListener('click', () => {
        const target = document.querySelector('.vg-featured-collection') || 
                      document.querySelector('.vg-categories') ||
                      document.querySelector('main > section:nth-child(2)');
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
        if (scrolled < window.innerHeight) {
          hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
      });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }
  
  // Product Card Interactions
  initProductCards() {
    // Quick Add to Cart
    document.querySelectorAll('.vg-quick-add-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const variantId = btn.dataset.variantId;
        const productCard = btn.closest('.vg-product-card');
        
        // Show loading state
        btn.innerHTML = '<span class="vg-loading-spinner"></span>';
        btn.disabled = true;
        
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
          
          if (!response.ok) throw new Error('Add to cart failed');
          
          const data = await response.json();
          this.updateCartCount();
          this.openCartDrawer();
          this.showNotification('Added to cart!', 'success');
          
          // Add success animation
          productCard.classList.add('vg-added-to-cart');
          setTimeout(() => {
            productCard.classList.remove('vg-added-to-cart');
          }, 2000);
          
        } catch (error) {
          console.error('Error adding to cart:', error);
          this.showNotification('Failed to add to cart', 'error');
        } finally {
          // Reset button
          btn.innerHTML = 'ADD TO CART';
          btn.disabled = false;
        }
      });
    });
    
    // Quick View
    document.querySelectorAll('.vg-quick-view-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const handle = btn.dataset.productHandle;
        this.loadQuickView(handle);
      });
    });
    
    // Product image hover effect
    document.querySelectorAll('.vg-product-card').forEach(card => {
      const primaryImage = card.querySelector('.vg-product-image--primary');
      const secondaryImage = card.querySelector('.vg-product-image--secondary');
      
      if (primaryImage && secondaryImage) {
        card.addEventListener('mouseenter', () => {
          primaryImage.style.opacity = '0';
          secondaryImage.style.opacity = '1';
        });
        
        card.addEventListener('mouseleave', () => {
          primaryImage.style.opacity = '1';
          secondaryImage.style.opacity = '0';
        });
      }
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
        const options = group.querySelector('.vg-filter-options');
        const toggle = title.querySelector('.vg-filter-toggle');
        
        if (options.style.maxHeight) {
          options.style.maxHeight = null;
          toggle.textContent = '+';
          group.classList.remove('expanded');
        } else {
          options.style.maxHeight = options.scrollHeight + 'px';
          toggle.textContent = '−';
          group.classList.add('expanded');
        }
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
    
    // Clear all filters
    const clearFiltersBtn = document.querySelector('.vg-clear-filters');
    if (clearFiltersBtn) {
      clearFiltersBtn.addEventListener('click', () => {
        document.querySelectorAll('.vg-filter-checkbox').forEach(cb => cb.checked = false);
        this.applyFilters();
      });
    }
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
    
    const updatePriceRange = () => {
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
      minValue.textContent = this.formatPrice(min * 100);
      maxValue.textContent = this.formatPrice(max * 100);
      minInput.value = min;
      maxInput.value = max;
      
      // Update range bar
      const maxRange = parseInt(priceMax.max);
      const percentMin = (min / maxRange) * 100;
      const percentMax = (max / maxRange) * 100;
      priceRange.style.left = `${percentMin}%`;
      priceRange.style.width = `${percentMax - percentMin}%`;
      
      // Apply filter after delay
      clearTimeout(this.priceFilterTimeout);
      this.priceFilterTimeout = setTimeout(() => {
        this.applyFilters();
      }, 500);
    };
    
    priceMin.addEventListener('input', updatePriceRange);
    priceMax.addEventListener('input', updatePriceRange);
    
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
      if (!response.ok) throw new Error('Product not found');
      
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
      if (product.images && product.images.length > 0) {
        imagesContainer.innerHTML = product.images.map((img, index) => 
          `<img src="${img}" alt="${product.title}" class="${index === 0 ? 'active' : ''}">`
        ).join('');
      }
      
      // Handle variants
      if (product.variants && product.variants.length > 1) {
        const optionsContainer = modal.querySelector('.vg-quick-view-options');
        const optionsHtml = product.options.map((option, index) => `
          <div class="vg-option-group">
            <label>${option.name}</label>
            <select data-option-index="${index}" class="vg-variant-select">
              ${option.values.map(value => 
                `<option value="${value}">${value}</option>`
              ).join('')}
            </select>
          </div>
        `).join('');
        
        optionsContainer.innerHTML = optionsHtml;
        
        // Initialize variant selection
        this.initVariantSelection(product);
      }
      
      // Set default variant
      modal.querySelector('.vg-variant-id').value = product.variants[0].id;
      
      // Show modal
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      
      // Initialize modal interactions
      this.initQuickViewModal();
      
    } catch (error) {
      console.error('Error loading quick view:', error);
      this.showNotification('Failed to load product details', 'error');
    }
  }
  
  // Initialize variant selection in quick view
  initVariantSelection(product) {
    const variantSelects = document.querySelectorAll('.vg-variant-select');
    const variantIdInput = document.querySelector('.vg-variant-id');
    
    variantSelects.forEach(select => {
      select.addEventListener('change', () => {
        const selectedOptions = Array.from(variantSelects).map(s => s.value);
        const variant = product.variants.find(v => 
          v.option1 === selectedOptions[0] && 
          v.option2 === selectedOptions[1] && 
          v.option3 === selectedOptions[2]
        );
        
        if (variant) {
          variantIdInput.value = variant.id;
          
          // Update price
          const priceElement = document.querySelector('.vg-quick-view-price');
          priceElement.innerHTML = this.formatPrice(variant.price);
          
          // Update image if variant has image
          if (variant.featured_image) {
            const activeImage = document.querySelector('.vg-quick-view-images img.active');
            if (activeImage) {
              activeImage.classList.remove('active');
            }
            const variantImage = document.querySelector(`.vg-quick-view-images img[src="${variant.featured_image}"]`);
            if (variantImage) {
              variantImage.classList.add('active');
            }
          }
        }
      });
    });
  }
  
  // Initialize quick view modal interactions
  initQuickViewModal() {
    const modal = document.getElementById('quickViewModal');
    const closeBtn = modal.querySelector('.vg-quick-view-close');
    const overlay = modal.querySelector('.vg-quick-view-overlay');
    
    // Close modal
    [closeBtn, overlay].forEach(el => {
      el.addEventListener('click', () => {
        this.closeQuickView();
      });
    });
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeQuickView();
      }
    });
    
    // Quantity controls
    const qtyBtns = modal.querySelectorAll('.vg-qty-btn');
    const qtyInput = modal.querySelector('.vg-qty-input');
    
    qtyBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        let quantity = parseInt(qtyInput.value);
        
        if (action === 'plus') {
          quantity++;
        } else if (action === 'minus' && quantity > 1) {
          quantity--;
        }
        
        qtyInput.value = quantity;
      });
    });
    
    // Add to cart form
    const form = modal.querySelector('.vg-quick-view-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const variantId = form.querySelector('.vg-variant-id').value;
      const quantity = parseInt(form.querySelector('.vg-qty-input').value);
      
      const formData = {
        items: [{
          id: variantId,
          quantity: quantity
        }]
      };
      
      try {
        const response = await fetch('/cart/add.js', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData)
        });
        
        if (!response.ok) throw new Error('Add to cart failed');
        
        this.updateCartCount();
        this.closeQuickView();
        this.openCartDrawer();
        this.showNotification('Added to cart!', 'success');
        
      } catch (error) {
        console.error('Error adding to cart:', error);
        this.showNotification('Failed to add to cart', 'error');
      }
    });
  }
  
  // Close quick view modal
  closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    modal.style.display = 'none';
    document.body.style.overflow = '';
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
    
    // Remove item
    document.querySelectorAll('.vg-cart-item-remove').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const line = e.target.dataset.line;
        await this.updateCartItem(line, 0);
      });
    });
  }
  
  // Update cart item quantity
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
      
      if (!response.ok) throw new Error('Update failed');
      
      const cart = await response.json();
      this.updateCartDrawer(cart);
      this.updateCartCount();
      
    } catch (error) {
      console.error('Error updating cart:', error);
      this.showNotification('Failed to update cart', 'error');
    }
  }
  
  // Update cart drawer content
  updateCartDrawer(cart) {
    const itemsContainer = document.querySelector('.vg-cart-drawer-items');
    const subtotalElement = document.querySelector('.vg-cart-drawer-subtotal span:last-child');
    
    if (cart.item_count === 0) {
      itemsContainer.innerHTML = '<div class="vg-cart-empty">Your cart is empty</div>';
      subtotalElement.textContent = '$0.00';
    } else {
      // Rebuild cart items
      itemsContainer.innerHTML = cart.items.map((item, index) => `
        <div class="vg-cart-item" data-line="${index + 1}">
          <div class="vg-cart-item-image">
            <img src="${item.image}" alt="${item.title}">
          </div>
          <div class="vg-cart-item-details">
            <h4>${item.title}</h4>
            ${item.variant_title !== 'Default Title' ? `<p class="vg-cart-item-variant">${item.variant_title}</p>` : ''}
            <div class="vg-cart-item-quantity">
              <button class="vg-qty-btn" data-action="minus" data-line="${index + 1}">−</button>
              <input type="number" value="${item.quantity}" min="1" data-line="${index + 1}">
              <button class="vg-qty-btn" data-action="plus" data-line="${index + 1}">+</button>
            </div>
          </div>
          <div class="vg-cart-item-price">
            ${this.formatPrice(item.final_line_price)}
          </div>
          <button class="vg-cart-item-remove" data-line="${index + 1}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      `).join('');
      
      subtotalElement.textContent = this.formatPrice(cart.total_price);
      
      // Reinitialize event listeners
      this.initCartDrawer();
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
          this.showNotification('Added to wishlist!', 'success');
        } else {
          wishlist = wishlist.filter(id => id !== productId);
          this.showNotification('Removed from wishlist', 'info');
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
  
  // Mobile Menu
  initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.vg-mobile-menu-btn');
    const mobileMenu = document.querySelector('.vg-mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
      });
      
      // Close on overlay click
      const overlay = mobileMenu.querySelector('.vg-mobile-menu-overlay');
      if (overlay) {
        overlay.addEventListener('click', () => {
          mobileMenu.classList.remove('open');
          document.body.style.overflow = '';
        });
      }
    }
  }
  
  // Lazy Loading
  initLazyLoading() {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            observer.unobserve(img);
          }
        });
      });
      
      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
      });
    }
  }
  
  // Animations
  initAnimations() {
    if ('IntersectionObserver' in window) {
      const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('vg-animate');
          }
        });
      }, { threshold: 0.1 });
      
      document.querySelectorAll('.vg-animate-on-scroll').forEach(el => {
        animationObserver.observe(el);
      });
    }
  }
  
  // Cart Drawer Controls
  toggleCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    if (drawer) {
      drawer.classList.toggle('open');
      document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
    }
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
  
  // Update cart count
  async updateCartCount() {
    try {
      const response = await fetch('/cart.js');
      if (!response.ok) throw new Error('Failed to fetch cart');
      
      const cart = await response.json();
      
      document.querySelectorAll('.vg-cart-count').forEach(el => {
        el.textContent = cart.item_count;
      });
      
      // Update cart drawer if open
      if (document.getElementById('cartDrawer')?.classList.contains('open')) {
        this.updateCartDrawer(cart);
      }
      
    } catch (error) {
      console.error('Error updating cart count:', error);
    }
  }
  
  // Apply filters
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
    params.append('filter.v.price.gte', filters.price.min * 100);
    params.append('filter.v.price.lte', filters.price.max * 100);
    
    // Update URL and reload products
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({}, '', newUrl);
    
    // Reload products via AJAX
    this.reloadProducts(newUrl);
  }
  
  // Reload products via AJAX
  async reloadProducts(url) {
    try {
      const response = await fetch(url, {
        headers: {
          'X-Requested-With': 'XMLHttpRequest'
        }
      });
      
      if (!response.ok) throw new Error('Failed to reload products');
      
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
      
      // Show notification
      this.showNotification('Products updated', 'info');
      
    } catch (error) {
      console.error('Error reloading products:', error);
      this.showNotification('Failed to update products', 'error');
    }
  }
  
  // Helper Functions
  formatPrice(cents) {
    return `$${(cents / 100).toFixed(2)}`;
  }
  
  showNotification(message, type = 'info') {
    // Remove existing notifications
    document.querySelectorAll('.vg-notification').forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `vg-notification vg-notification--${type}`;
    notification.innerHTML = `
      <span class="vg-notification-message">${message}</span>
      <button class="vg-notification-close">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
      notification.classList.add('show');
    }, 100);
    
    // Close button
    notification.querySelector('.vg-notification-close').addEventListener('click', () => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    });
    
    // Auto hide
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 4000);
  }
  
  // Initialize section after Shopify section load
  initSection(section) {
    // Reinitialize components for the specific section
    if (section.classList.contains('vg-hero')) {
      this.initScrollEffects();
    }
    if (section.classList.contains('vg-product-grid')) {
      this.initProductCards();
    }
    if (section.classList.contains('vg-filter-sidebar')) {
      this.initFilters();
      this.initPriceSlider();
    }
  }
}

// Initialize theme when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.vgTheme = new ViceGripTheme();
});

// Shopify events
document.addEventListener('shopify:section:load', (event) => {
  if (window.vgTheme && typeof window.vgTheme.initSection === 'function') {
    window.vgTheme.initSection(event.target);
  }
});

document.addEventListener('shopify:section:reorder', () => {
  // Reinitialize theme after section reorder
  if (window.vgTheme) {
    window.vgTheme.init();
  }
});

// Export for global access
window.ViceGripTheme = ViceGripTheme;
