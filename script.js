function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");

  document.body.style.overflow = 'auto';
}

document.addEventListener('DOMContentLoaded', function() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    observer.observe(section);
  });

  const detailsContainers = document.querySelectorAll('.details-container');
  detailsContainers.forEach((container, index) => {
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    container.style.transition = `opacity 0.6s ease-out ${index * 0.1}s, transform 0.6s ease-out ${index * 0.1}s`;

    const containerObserver = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    containerObserver.observe(container);
  });

  const articles = document.querySelectorAll('article');
  articles.forEach((article, index) => {
    article.style.opacity = '0';
    article.style.transform = 'translateX(-20px)';
    article.style.transition = `opacity 0.5s ease-out ${index * 0.05}s, transform 0.5s ease-out ${index * 0.05}s`;

    const articleObserver = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
        }
      });
    }, observerOptions);

    articleObserver.observe(article);
  });

  // Enhanced smooth scrolling with proper offset calculation
  const navLinks = document.querySelectorAll('.nav-links a, .menu-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
          // Close mobile menu if open
          const menu = document.querySelector(".menu-links");
          const icon = document.querySelector(".hamburger-icon");
          if (menu.classList.contains('open')) {
            menu.classList.remove('open');
            icon.classList.remove('open');
          }

          // Calculate proper offset
          const isMobile = window.innerWidth <= 1200;
          const nav = document.querySelector('nav');
          const navHeight = nav ? nav.offsetHeight : 0;
          const offset = isMobile ? navHeight + 10 : navHeight;
          
          const targetPosition = targetSection.offsetTop - offset;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Enhanced button hover effects (disabled on touch devices)
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  
  if (!isTouchDevice) {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
      button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
      });
      button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
      });
    });

    const socialIcons = document.querySelectorAll('#socials-container .icon');
    socialIcons.forEach(icon => {
      icon.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.1) rotate(5deg)';
      });
      icon.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
      });
    });
  }

  // Enhanced navigation shadow on scroll
  let lastScroll = 0;
  const nav = document.querySelector('nav');

  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
      nav.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    } else {
      nav.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
  });

  // Prevent body scroll when mobile menu is open
  const hamburgerIcon = document.querySelector('.hamburger-icon');
  if (hamburgerIcon) {
    hamburgerIcon.addEventListener('click', function() {
      const menu = document.querySelector(".menu-links");
      if (window.innerWidth <= 600) {
        if (menu.classList.contains('open')) {
          document.body.style.overflow = 'hidden';
        } else {
          document.body.style.overflow = 'auto';
        }
      }
    });
  }

  // Optimize animations on mobile
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches) {
    document.querySelectorAll('*').forEach(el => {
      el.style.animation = 'none';
      el.style.transition = 'none';
    });
  }

  // Handle orientation change
  window.addEventListener('orientationchange', function() {
    setTimeout(function() {
      window.scrollTo(0, window.pageYOffset);
    }, 100);
  });

  // Improve touch responsiveness
  if (isTouchDevice) {
    const clickableElements = document.querySelectorAll('.btn, .icon, a');
    clickableElements.forEach(el => {
      el.style.cursor = 'pointer';
    });
  }
});