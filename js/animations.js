// Register GSAP Plugin
gsap.registerPlugin(ScrollTrigger);

// Initialize Smooth Scroll (Lenis)
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Hero Animation Sequence
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Text Split & Reveal
  const title = new SplitType('#heroTitle', { types: 'chars' });
  
  const tl = gsap.timeline();

  // Navigation Reveal (Fix: Ensure it's visible if JS fails)
  gsap.set('.nav-header', { y: -100 }); // Set initial state in JS, not CSS
  tl.to('.nav-header', {
    y: 0,
    duration: 1.2,
    ease: 'power4.out'
  });

  // Hero Text Stagger
  tl.to('.hero-title .char', {
    y: 0,
    opacity: 1,
    stagger: 0.03,
    duration: 1,
    ease: 'power4.out'
  }, "-=0.5");

  // Subtitle & Buttons Fade Up
  tl.to(['.hero-subtitle', '.hero-cta'], {
    y: 0,
    opacity: 1,
    stagger: 0.2,
    duration: 1,
    ease: 'power3.out'
  }, "-=0.8");

  // 2. Parallax Background
  gsap.to('.hero-bg', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    },
    yPercent: 30,
    scale: 1.1,
    ease: 'none'
  });

  // 3. Magnetic Buttons
  const magneticBtns = document.querySelectorAll('.magnetic-btn');
  
  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to(btn, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
    
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)'
      });
    });
  });

  // 4. Scroll Reveal for Sections
  const fadeElements = document.querySelectorAll('.section-title, .section-subtitle, .product-card, .category-card, .process-step');
  
  fadeElements.forEach(el => {
    gsap.fromTo(el, 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
        }
      }
    );
  });

  // 5. Horizontal Scroll (Craftsmanship)
  const raceContainer = document.querySelector('.horizontal-container');
  const section = document.querySelector('.craftsmanship-section');
  
  // 5. Horizontal Scroll (Craftsmanship)
  const zelligeSection = document.querySelector('.craftsmanship-section');
  const zelligeContainer = document.querySelector('.horizontal-container');
  const zelligeItems = document.querySelectorAll('.process-card');
  
  if (zelligeContainer && zelligeSection && zelligeItems.length > 0) {
    // Calculate total width to move
    
    let scrollTween = gsap.to(zelligeContainer, {
      xPercent: -100 * (zelligeItems.length - 1) / zelligeItems.length * 100, 
      x: () => -(zelligeContainer.scrollWidth - window.innerWidth + 40), // +40 for padding safety
      ease: "none",
      scrollTrigger: {
        trigger: zelligeSection,
        pin: true,
        scrub: 1,
        end: () => "+=" + zelligeContainer.scrollWidth,
        invalidateOnRefresh: true,
      }
    });
  }

});
