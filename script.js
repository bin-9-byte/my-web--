/**
 * COLLECTIV GALLERY - CLIENT-SIDE ROUTING & INTERACTIONS
 * 
 * Features:
 * - Hash-based page routing
 * - Active navigation state management
 * - Smooth scroll behaviors
 * - Form handling
 */

// ============================================
// 1. PAGE ROUTING SYSTEM
// ============================================

/**
 * Initialize routing on page load
 */
function initRouting() {
  // Handle initial page load
  handleRouteChange();
  
  // Listen for hash changes
  window.addEventListener('hashchange', handleRouteChange);
  
  // Prevent default anchor behavior and handle routing
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href !== '#') {
        // Scroll to top on page change
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

/**
 * Handle route changes
 */
function handleRouteChange() {
  const hash = window.location.hash.slice(1) || 'home'; // Default to 'home'
  const validPages = ['home', 'on-view', 'about'];
  
  // Validate page
  const currentPage = validPages.includes(hash) ? hash : 'home';
  
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  
  // Show current page
  const activePage = document.getElementById(currentPage);
  if (activePage) {
    activePage.classList.add('active');
  }
  
  // Update navigation active state
  updateNavigation(currentPage);
  
  // Update document title
  updatePageTitle(currentPage);
}

/**
 * Update navigation active state
 */
function updateNavigation(currentPage) {
  // Remove active class from all nav links
  document.querySelectorAll('.navbar-link').forEach(link => {
    link.classList.remove('active');
  });
  
  // Add active class to current page link
  const activeLink = document.querySelector(`.navbar-link[data-page="${currentPage}"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }
  
  // Special case: home page (logo)
  if (currentPage === 'home') {
    document.querySelectorAll('.navbar-link').forEach(link => {
      link.classList.remove('active');
    });
  }
}

/**
 * Update page title based on current page
 */
function updatePageTitle(page) {
  const titles = {
    'home': 'Collectiv Gallery',
    'on-view': 'On View - Collectiv Gallery',
    'about': 'About - Collectiv Gallery'
  };
  
  document.title = titles[page] || titles['home'];
}

// ============================================
// 2. NEWSLETTER FORM HANDLING
// ============================================

/**
 * Handle newsletter subscription
 */
function initNewsletterForm() {
  const form = document.querySelector('.footer-newsletter');
  const input = form?.querySelector('input[type="email"]');
  const button = form?.querySelector('button');
  
  if (!form || !input || !button) return;
  
  button.addEventListener('click', (e) => {
    e.preventDefault();
    
    const email = input.value.trim();
    
    // Simple email validation
    if (validateEmail(email)) {
      // Success feedback
      showNotification('Thank you for subscribing!', 'success');
      input.value = '';
    } else {
      // Error feedback
      showNotification('Please enter a valid email address', 'error');
      input.focus();
    }
  });
  
  // Submit on Enter key
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      button.click();
    }
  });
}

/**
 * Validate email format
 */
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

/**
 * Show notification message
 */
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    background: ${type === 'success' ? '#4CAF50' : '#f44336'};
    color: white;
    border-radius: 4px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// ============================================
// 3. SCROLL ANIMATIONS
// ============================================

/**
 * Initialize Intersection Observer for scroll animations
 */
function initScrollAnimations() {
  // Add fade-in animation style
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
    
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .fade-in-up {
      opacity: 0;
      animation: fadeInUp 0.6s ease forwards;
    }
  `;
  document.head.appendChild(style);
  
  // Create observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-up');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  // Observe all sections
  document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
  });
}

// ============================================
// 4. ARTWORK CARD INTERACTIONS
// ============================================

/**
 * Add interactive behaviors to artwork cards
 */
function initArtworkCards() {
  document.querySelectorAll('.artwork-card').forEach(card => {
    card.addEventListener('click', () => {
      // Placeholder for future functionality
      // Could open a modal with artwork details
      console.log('Artwork clicked:', card.querySelector('.artwork-card-title')?.textContent);
    });
  });
}

// ============================================
// 5. INITIALIZE ON PAGE LOAD
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all features
  initRouting();
  initNewsletterForm();
  initScrollAnimations();
  initArtworkCards();
  
  console.log('Collectiv Gallery initialized ✨');
});

// ============================================
// 6. UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function for performance
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Smooth scroll to element
 */
function scrollToElement(elementId, offset = 0) {
  const element = document.getElementById(elementId);
  if (element) {
    const top = element.offsetTop - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
