// Wait for DOM to load completely
document.addEventListener('DOMContentLoaded', function() {
  // Update current year in the footer
  document.getElementById('current-year').textContent = new Date().getFullYear();
  
  // Instagram Feed Implementation
  const instagramFeed = document.getElementById('instagram-posts');
  if (instagramFeed) {
    fetchInstagramFeed();
  }
  
  // Mobile menu functionality
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const closeMenuBtn = document.querySelector('.close-menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (mobileMenuBtn && closeMenuBtn && mobileMenu) {
    // Open mobile menu
    mobileMenuBtn.addEventListener('click', function() {
      mobileMenu.classList.add('show');
      document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
    });
    
    // Close mobile menu
    closeMenuBtn.addEventListener('click', function() {
      mobileMenu.classList.remove('show');
      document.body.style.overflow = ''; // Re-enable scrolling
    });
    
    // Close menu when clicking on a link
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');
    mobileMenuLinks.forEach(link => {
      link.addEventListener('click', function() {
        mobileMenu.classList.remove('show');
        document.body.style.overflow = '';
      });
    });
  }
  
  // Header scroll effect
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.style.padding = '0.5rem 0';
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
      } else {
        header.style.padding = '1rem 0';
        header.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.05)';
      }
    });
  }
  
  // Contact form functionality
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const newMessageBtn = document.getElementById('newMessageBtn');
  
  if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Simple form validation
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      let isValid = true;
      
      if (!name.value.trim()) {
        markInvalid(name, 'Por favor, informe seu nome');
        isValid = false;
      } else {
        markValid(name);
      }
      
      if (!email.value.trim()) {
        markInvalid(email, 'Por favor, informe seu e-mail');
        isValid = false;
      } else if (!isValidEmail(email.value)) {
        markInvalid(email, 'Por favor, informe um e-mail válido');
        isValid = false;
      } else {
        markValid(email);
      }
      
      if (!message.value.trim()) {
        markInvalid(message, 'Por favor, digite sua mensagem');
        isValid = false;
      } else {
        markValid(message);
      }
      
      if (isValid) {
        // In a real project, you would send the form data to a server here
        // Since this is a static project, we'll just simulate a successful submission
        setTimeout(function() {
          contactForm.style.display = 'none';
          formSuccess.style.display = 'block';
        }, 1000);
      }
    });
    
    // Allow user to submit a new message
    if (newMessageBtn) {
      newMessageBtn.addEventListener('click', function() {
        contactForm.reset();
        contactForm.style.display = 'flex';
        formSuccess.style.display = 'none';
      });
    }
  }
  
 
  
  // Helper functions for form validation
  function markInvalid(field, message) {
    field.style.borderColor = '#e06c75';
    
    // Check if an error message already exists
    let errorElement = field.parentElement.querySelector('.error-message');
    if (!errorElement) {
      errorElement = document.createElement('span');
      errorElement.className = 'error-message';
      errorElement.style.color = '#e06c75';
      errorElement.style.fontSize = '0.875rem';
      errorElement.style.marginTop = '0.25rem';
      field.parentElement.appendChild(errorElement);
    }
    errorElement.textContent = message;
  }
  
  function markValid(field) {
    field.style.borderColor = '';
    const errorElement = field.parentElement.querySelector('.error-message');
    if (errorElement) {
      errorElement.remove();
    }
  }
  
  function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }
  
  // Instagram Feed functionality
  function fetchInstagramFeed() {
    const instagramFeed = document.getElementById('instagram-posts');
    
    // Check if we have an Instagram Access Token
    const hasAccessToken = false; // Set to true if you have an Instagram API token
    
    if (hasAccessToken) {
      // This would be the real implementation with Instagram API
      // For that we would need an Instagram Basic Display API token
      // instagramApiRequest(accessToken);
      displayPlaceholderData();
    } else {
      // If no access token available, use the fallback approach with iframe embeds
      displayInstagramEmbeds();
    }
  }
  
  function displayInstagramEmbeds() {
    const instagramFeed = document.getElementById('instagram-posts');
    if (!instagramFeed) return;
    
    // Clear the loading indicator
    instagramFeed.innerHTML = '';
    
    // Instagram username - change this to the actual account username
    const username = 'esteticadebora.alves';
 
    
    const embedContainer = document.createElement('div');
    embedContainer.className = 'instagram-embed';
    embedContainer.innerHTML = `
      <iframe 
        src="https://www.instagram.com/esteticadebora.alves/embed" 
        width="100%" 
        height="450" 
        frameborder="0" 
        scrolling="no" 
        allowtransparency="true">
      </iframe>
      <p class="instagram-note">Veja mais fotos e vídeos no nosso <a href="https://www.instagram.com/${esteticadebora.alves}" target="_blank">Instagram</a></p>
    `;
    
    instagramFeed.appendChild(embedContainer);
    
    // Style for the embed container
    const style = document.createElement('style');
    style.textContent = `
      .instagram-embed {
        width: 100%;
        max-width: 900px;
        margin: 0 auto;
        border-radius: var(--radius-md);
        overflow: hidden;
        box-shadow: var(--shadow-md);
      }
      .instagram-note {
        text-align: center;
        margin-top: var(--spacing-sm);
        color: var(--text-light);
      }
    `;
    document.head.appendChild(style);
  }
  
  // For demonstration purposes - this would typically use real Instagram API data
  function displayPlaceholderData() {
    const instagramFeed = document.getElementById('instagram-posts');
    if (!instagramFeed) return;
    
    // Clear the loading indicator
    instagramFeed.innerHTML = '';
    
    // Create 6 sample post placeholders
    for (let i = 1; i <= 6; i++) {
      const post = document.createElement('div');
      post.className = 'instagram-post';
      
      // We'd normally use actual images fetched from Instagram API
      post.innerHTML = `
        <img src="images/instagram-${i}.jpg" alt="Post do Instagram">
        <div class="instagram-overlay">
          <span class="instagram-icon">
            <i class="icon-instagram"></i>
          </span>
        </div>
      `;
      
      instagramFeed.appendChild(post);
      
      // Add click event to open Instagram in a new tab
      post.addEventListener('click', function() {
        window.open('https://www.instagram.com/deboraalves.estetica', '_blank');
      });
    }
  }
});