// Main JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
  // Smooth scrolling for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80; // Adjust for fixed header
        
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Form submission handling
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Basic form validation
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      
      let isValid = true;
      
      // Reset previous error states
      document.querySelectorAll('.error-message').forEach(el => el.remove());
      document.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(el => {
        el.classList.remove('border-red-500');
      });
      
      // Validate required fields
      if (!name.value.trim()) {
        showError(name, 'Please enter your full name');
        isValid = false;
      }
      
      if (!email.value.trim()) {
        showError(email, 'Please enter your email address');
        isValid = false;
      } else if (!isValidEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
      }
      
      if (!message.value.trim()) {
        showError(message, 'Please enter your message');
        isValid = false;
      }
      
      if (isValid) {
        // Simulate form submission
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        submitButton.innerHTML = 'Sending...';
        submitButton.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
          alert('Thank you for your message! We will get back to you within 24 hours.');
          contactForm.reset();
          submitButton.innerHTML = originalText;
          submitButton.disabled = false;
        }, 1500);
      }
    });
  }
  
  // Property search functionality
  const searchButton = document.querySelector('.search-filters button');
  if (searchButton) {
    searchButton.addEventListener('click', function() {
      // Get filter values
      const location = document.getElementById('location').value;
      const type = document.getElementById('type').value;
      const sort = document.getElementById('sort').value;
      const bedrooms = document.getElementById('bedrooms').value;
      const baths = document.getElementById('baths').value;
      const minPrice = document.getElementById('min-price').value;
      const maxPrice = document.getElementById('max-price').value;
      
      // In a real application, this would make an API call
      console.log('Search filters:', {
        location, type, sort, bedrooms, baths, minPrice, maxPrice
      });
      
      // Show loading state
      this.innerHTML = 'Searching...';
      this.disabled = true;
      
      // Simulate search
      setTimeout(() => {
        alert('Search completed! This would show filtered results in a real application.');
        this.innerHTML = 'Search Properties';
        this.disabled = false;
      }, 1000);
    });
  }
  
  // Image lazy loading
  const lazyImages = document.querySelectorAll('img[data-src]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
  } else {
    // Fallback for older browsers
    lazyImages.forEach(img => {
      img.src = img.dataset.src;
    });
  }
  
  // Helper functions
  function showError(input, message) {
    input.classList.add('border-red-500');
    
    const errorElement = document.createElement('p');
    errorElement.className = 'error-message text-red-500 text-sm mt-1';
    errorElement.textContent = message;
    
    input.parentNode.appendChild(errorElement);
  }
  
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  
  // Add loading state to all buttons with primary-button class
  const primaryButtons = document.querySelectorAll('.primary-button');
  primaryButtons.forEach(button => {
    button.addEventListener('click', function() {
      if (this.getAttribute('href') && this.getAttribute('href').startsWith('#')) {
        return; // Don't add loading state for anchor links
      }
      
      const originalText = this.innerHTML;
      this.innerHTML = 'Loading...';
      this.disabled = true;
      
      setTimeout(() => {
        this.innerHTML = originalText;
        this.disabled = false;
      }, 2000);
    });
  });
});