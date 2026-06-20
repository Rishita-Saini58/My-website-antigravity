document.addEventListener('DOMContentLoaded', () => {

  /*--------------------------------------------------------------
  # STICKY HEADER & ACTIVE NAV LINKS
  --------------------------------------------------------------*/
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Add scanned class on header
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Dynamic active state on navigation scroll
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(li => {
      li.classList.remove('active');
      const href = li.querySelector('a').getAttribute('href').substring(1);
      if (href === current) {
        li.classList.add('active');
      }
    });
  });

  /*--------------------------------------------------------------
  # MOBILE NAV MENU TOGGLE
  --------------------------------------------------------------*/
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-links');
  const navMenuLinks = navMenu.querySelectorAll('a');

  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when a link is clicked
  navMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  /*--------------------------------------------------------------
  # COUNTER STATS ANIMATION (INTERSECTION OBSERVER)
  --------------------------------------------------------------*/
  const statsSection = document.querySelector('.stats-grid');
  const statNumbers = document.querySelectorAll('.stat-number');
  let animated = false;

  const countUp = (element) => {
    const target = +element.getAttribute('data-target');
    const duration = 2000; // 2 seconds count up
    const increment = target / (duration / 16); // ~60fps
    let current = 0;

    const updateCount = () => {
      current += increment;
      if (current < target) {
        element.innerText = Math.ceil(current) + (target === 96 ? '%' : '+');
        requestAnimationFrame(updateCount);
      } else {
        element.innerText = target + (target === 96 ? '%' : '+');
      }
    };
    updateCount();
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        statNumbers.forEach(stat => countUp(stat));
        animated = true;
      }
    });
  }, { threshold: 0.2 });

  if (statsSection) {
    observer.observe(statsSection);
  }

  /*--------------------------------------------------------------
  # CAMPUS LIFE GALLERY FILTER & LIGHTBOX
  --------------------------------------------------------------*/
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxCaption = document.getElementById('lightbox-caption');

  // Filter functionality
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active class on buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // Lightbox view
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('.gallery-img');
      const captionText = item.querySelector('.gallery-info h4').innerText;

      lightboxImg.src = img.src;
      lightboxCaption.innerText = captionText;
      lightbox.classList.add('active');
    });
  });

  // Close Lightbox
  const closeLightbox = () => {
    lightbox.classList.remove('active');
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Esc key closure
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });

  /*--------------------------------------------------------------
  # FACILITIES TAB PANEL SYSTEM
  --------------------------------------------------------------*/
  const tabBtns = document.querySelectorAll('.facility-tab-btn');
  const panes = document.querySelectorAll('.facility-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from buttons and panes
      tabBtns.forEach(b => b.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      // Add active state to selected tab
      btn.classList.add('active');
      const tabId = btn.getAttribute('data-tab');
      const activePane = document.getElementById(`pane-${tabId}`);
      if (activePane) {
        activePane.classList.add('active');
      }
    });
  });

  /*--------------------------------------------------------------
  # STUDENT TESTIMONIALS SLIDER
  --------------------------------------------------------------*/
  const track = document.getElementById('testimonials-track');
  const slides = Array.from(track.children);
  const nextBtn = document.getElementById('slider-next');
  const prevBtn = document.getElementById('slider-prev');
  const dotsContainer = document.getElementById('slider-dots');
  let currentIndex = 0;
  let autoplayTimer;

  // Dynamically build indicator dots
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => moveToSlide(index));
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.children);

  const updateDots = (targetIndex) => {
    dots.forEach(d => d.classList.remove('active'));
    dots[targetIndex].classList.add('active');
  };

  const moveToSlide = (index) => {
    track.style.transform = `translateX(-${index * 100}%)`;
    currentIndex = index;
    updateDots(index);
    resetAutoplay();
  };

  const nextSlide = () => {
    let nextIndex = currentIndex + 1;
    if (nextIndex >= slides.length) {
      nextIndex = 0;
    }
    moveToSlide(nextIndex);
  };

  const prevSlide = () => {
    let prevIndex = currentIndex - 1;
    if (prevIndex < 0) {
      prevIndex = slides.length - 1;
    }
    moveToSlide(prevIndex);
  };

  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  // Autoplay
  const startAutoplay = () => {
    autoplayTimer = setInterval(nextSlide, 5000); // Change slide every 5 seconds
  };

  const resetAutoplay = () => {
    clearInterval(autoplayTimer);
    startAutoplay();
  };

  startAutoplay();

  /*--------------------------------------------------------------
  # SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
  --------------------------------------------------------------*/
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Trigger only once
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  /*--------------------------------------------------------------
  # ADMISSION FORM VALIDATION
  --------------------------------------------------------------*/
  const contactForm = document.getElementById('contact-form');
  const formMsg = document.getElementById('form-message');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Reset status message
    formMsg.className = 'form-message';
    formMsg.innerText = '';

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const course = document.getElementById('course').value;
    const message = document.getElementById('message').value.trim();

    // Basic Validation Check
    if (!name || !email || !mobile || !course || !message) {
      formMsg.classList.add('error');
      formMsg.innerText = 'Please fill out all fields before submitting.';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      formMsg.classList.add('error');
      formMsg.innerText = 'Please enter a valid email address.';
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(mobile)) {
      formMsg.classList.add('error');
      formMsg.innerText = 'Please enter a valid 10-digit mobile number starting with 6-9.';
      return;
    }

    // Success State Animation Simulation
    formMsg.classList.add('success');
    formMsg.innerText = `Thank you, ${name}! Your admission inquiry for ${course} has been submitted successfully. Our admission team will contact you shortly.`;
    
    // Clear Form inputs
    contactForm.reset();
  });

  /*--------------------------------------------------------------
  # NEWSLETTER FORM ACTION
  --------------------------------------------------------------*/
  const newsletterForm = document.getElementById('newsletter-form');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('.newsletter-input');
    const email = emailInput.value.trim();

    if (email) {
      alert(`Thank you for subscribing to our bulletin with: ${email}`);
      emailInput.value = '';
    }
  });

  /*--------------------------------------------------------------
  # HOVER METADATA PARALLAX (TILT SENSITIVE)
  --------------------------------------------------------------*/
  // Subtle interactive hover tilt for course cards
  const courseCards = document.querySelectorAll('.course-card');
  courseCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within the element.
      const y = e.clientY - rect.top;  // y position within the element.
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * 5; // Max 5 degrees
      const rotateY = -((x - centerX) / centerX) * 5;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

});
