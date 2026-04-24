document.addEventListener('DOMContentLoaded', () => {
  // Add Material Ripple Effect
  const rippleElements = document.querySelectorAll('.ripple-btn');

  rippleElements.forEach(element => {
    element.addEventListener('mousedown', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      // Set initial position
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Form submission handling override
  const bookingForm = document.querySelector('.booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = bookingForm.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<span class="material-symbols-outlined" style="animation: spin 1s linear infinite;">autorenew</span> Searching...';
      btn.style.opacity = '0.9';

      // Add spin animation to doc dynamically
      if (!document.getElementById('spin-keyframes')) {
        const style = document.createElement('style');
        style.id = 'spin-keyframes';
        style.innerHTML = `
          @keyframes spin {
            100% { transform: rotate(360deg); }
          }
        `;
        document.head.appendChild(style);
      }

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.opacity = '1';
        alert('Simulation: Loading search results based on inputs...');
      }, 1200);
    });
  }

  // Utility Bar Date Time
  function updateDateTime() {
    const dtElement = document.getElementById('datetime-display');
    if (!dtElement) return;
    const now = new Date();
    const dateOptions = { day: '2-digit', month: 'short', year: 'numeric' };
    const datePart = now.toLocaleDateString('en-GB', dateOptions).replace(/ /g, '-');
    const timePart = now.toTimeString().split(' ')[0];
    dtElement.textContent = `${datePart} [${timePart}]`;
  }
  setInterval(updateDateTime, 1000);
  updateDateTime();

  // Accessibility Font Controls
  const htmlElement = document.documentElement;
  let currentFontSize = 16;

  const increaseFont = document.getElementById('font-increase');
  const decreaseFont = document.getElementById('font-decrease');
  const defaultFont = document.getElementById('font-default');

  if (increaseFont) increaseFont.addEventListener('click', () => { if (currentFontSize < 20) { currentFontSize += 2; htmlElement.style.fontSize = `${currentFontSize}px`; } });
  if (decreaseFont) decreaseFont.addEventListener('click', () => { if (currentFontSize > 12) { currentFontSize -= 2; htmlElement.style.fontSize = `${currentFontSize}px`; } });
  if (defaultFont) defaultFont.addEventListener('click', () => { currentFontSize = 16; htmlElement.style.fontSize = `${currentFontSize}px`; });

  // Pre-fill Date
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
  }

  // Banner Carousel Logic
  const carousel = document.getElementById('bannerCarousel');
  const prevBtn = document.getElementById('bannerPrev');
  const nextBtn = document.getElementById('bannerNext');

  if (carousel && prevBtn && nextBtn) {
    nextBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: carousel.clientWidth, behavior: 'smooth' });
    });
    prevBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: -carousel.clientWidth, behavior: 'smooth' });
    });
  }

  // Dismiss Banner Logic
  const dismissBtns = document.querySelectorAll('.dismiss-btn');
  dismissBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const banner = this.closest('.announcement-banner');
      if (banner) {
        banner.style.opacity = '0';
        setTimeout(() => {
          banner.style.display = 'none';

          // Check if all banners are dismissed to hide section padding
          const visibleBanners = carousel.querySelectorAll('.announcement-banner[style*="opacity: 0"]');
          const allBanners = carousel.querySelectorAll('.announcement-banner');
          if (visibleBanners.length === allBanners.length) {
            document.querySelector('.banner-section').style.display = 'none';
          }
        }, 300);
      }
    });
  });

  // Mobile Menu Logic
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu-primary');

  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('mobile-open');
    });
  }

  // --- Login Modal Logic ---
  const authModal = document.getElementById('authModal');
  const loginBtn = document.querySelector('.utility-login-btn');
  const closeAuthModal = document.getElementById('closeAuthModal');
  const authForm = document.getElementById('authForm');

  const toggleAuthModal = () => {
    if (authModal) authModal.classList.toggle('active');
  };

  if (loginBtn) {
    loginBtn.addEventListener('click', toggleAuthModal);
  }

  if (closeAuthModal) {
    closeAuthModal.addEventListener('click', toggleAuthModal);
  }

  // Close when clicking outside on the overlay
  if (authModal) {
    authModal.addEventListener('click', (e) => {
      if (e.target === authModal) toggleAuthModal();
    });
  }

  if (authForm) {
    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Login logic triggered (Simulated)');
      toggleAuthModal();
    });
  }

  // --- Floating Chat Widget Logic ---
  const chatWidget = document.getElementById('chatWidget');
  const chatToggleBtn = document.getElementById('chatToggleBtn');
  const closeChatBtn = document.getElementById('closeChatBtn');

  if (chatToggleBtn && chatWidget) {
    chatToggleBtn.addEventListener('click', () => {
      chatWidget.classList.toggle('open');
    });
  }

  if (closeChatBtn && chatWidget) {
    closeChatBtn.addEventListener('click', () => {
      chatWidget.classList.remove('open');
    });
  }

  // --- Translation Logic ---
  const langToggleBtn = document.querySelector('.lang-toggle');
  let currentLang = localStorage.getItem('selected_language') || 'English';

  const translations = {
    "Home": { "English": "Home", "Hindi": "होम" },
    "Book Ticket": { "English": "Book Ticket", "Hindi": "टिकट बुक करें" },
    "Train Schedule": { "English": "Train Schedule", "Hindi": "ट्रेन समय सारिणी" },
    "PNR Status": { "English": "PNR Status", "Hindi": "पीएनआर स्थिति" },
    "Contact Us": { "English": "Contact Us", "Hindi": "संपर्क करें" },
    "LOGIN / REGISTER": { "English": "LOGIN / REGISTER", "Hindi": "लॉगिन / पंजीकरण करें" },
    "CONTACT US": { "English": "CONTACT US", "Hindi": "संपर्क करें" },
    "TRAINS": { "English": "TRAINS", "Hindi": "ट्रेनें" },
    "MEALS": { "English": "MEALS", "Hindi": "भोजन" },
    "LOYALTY": { "English": "LOYALTY", "Hindi": "लॉयल्टी" },
    "E-WALLET": { "English": "E-WALLET", "Hindi": "ई-वॉलेट" },
    "ALERTS": { "English": "ALERTS", "Hindi": "अलर्ट" },
    "OTHER SERVICES": { "English": "OTHER SERVICES", "Hindi": "अन्य सेवाएं" },
    "Book Train Tickets": { "English": "Book Train Tickets", "Hindi": "ट्रेन टिकट बुक करें" },
    "Search Trains": { "English": "Search Trains", "Hindi": "ट्रेन खोजें" },
    "Quick Actions": { "English": "Quick Actions", "Hindi": "त्वरित क्रियाएं" },
    "Live Train Status": { "English": "Live Train Status", "Hindi": "लाइव ट्रेन स्थिति" },
    "Seat Availability": { "English": "Seat Availability", "Hindi": "सीट उपलब्धता" },
    "Cancel Ticket": { "English": "Cancel Ticket", "Hindi": "टिकट रद्द करें" },
    "Refund Status": { "English": "Refund Status", "Hindi": "धनवापसी स्थिति" }
  };

  const traverseAndTranslate = (node, translateFn) => {
    if (node.nodeType === 3) { // Text node
      const originalText = node.textContent.trim();
      const newText = translateFn(originalText);
      if (newText && newText !== originalText) {
        node.textContent = newText;
      }
    } else if (node.nodeType === 1) { // Element node
      if (node.tagName === 'SCRIPT' || node.tagName === 'STYLE') return;

      if (node.tagName === 'INPUT' && node.placeholder) {
        const originalPh = node.placeholder.trim();
        const newPh = translateFn(originalPh);
        if (newPh) node.placeholder = newPh;
        return;
      }

      const children = Array.from(node.childNodes);
      children.forEach(child => traverseAndTranslate(child, translateFn));
    }
  };

  const getTranslation = (text, targetLang) => {
    for (const key in translations) {
      if (translations[key].English.replace(/\s+/g, ' ') === text.replace(/\s+/g, ' ') ||
        translations[key].Hindi.replace(/\s+/g, ' ') === text.replace(/\s+/g, ' ')) {
        return translations[key][targetLang];
      }
    }
    return null;
  };

  const applyLanguage = (lang) => {
    document.body.style.opacity = '0';
    setTimeout(() => {
      traverseAndTranslate(document.body, (text) => getTranslation(text, lang));

      if (langToggleBtn) {
        langToggleBtn.innerHTML = lang === 'English' ? 'English / <span style="opacity: 0.5;">हिंदी</span>' : '<span style="opacity: 0.5;">English</span> / हिंदी';
      }
      document.body.style.transition = 'opacity 0.3s';
      document.body.style.opacity = '1';
    }, 150);
  };

  // Initial setup
  if (langToggleBtn) {
    applyLanguage(currentLang);

    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'English' ? 'Hindi' : 'English';
      localStorage.setItem('selected_language', currentLang);
      applyLanguage(currentLang);
    });
  }

});
