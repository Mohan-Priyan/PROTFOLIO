(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Scroll Progress Bar
  const scrollProgress = document.getElementById('scrollProgress');
  const updateScrollProgress = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${progress}%`;
  };
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Kinetic Role Rotator
  const roleRotator = document.getElementById('roleRotator');
  const roles = [
    'Visual Stories & Brand Flyers',
    'Social Media Carousels & Posters',
    'Typography & Vector Graphics',
    'AI & Deep Learning Solutions',
    'Figma UI & Flask Web Apps'
  ];
  let roleIdx = 0;

  if (roleRotator && !prefersReducedMotion) {
    setInterval(() => {
      roleRotator.classList.add('switching');
      setTimeout(() => {
        roleIdx = (roleIdx + 1) % roles.length;
        roleRotator.textContent = roles[roleIdx];
        roleRotator.classList.remove('switching');
      }, 240);
    }, 3000);
  }

  // 4. Scroll Reveal & Skill Bar Animation
  const revealEls = document.querySelectorAll('.reveal');
  const barFills = document.querySelectorAll('.bar-fill');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const targetWidth = entry.target.getAttribute('data-width') || '85%';
          entry.target.style.width = targetWidth;
          barObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  barFills.forEach((bar) => barObserver.observe(bar));

  // 5. Interactive Social Media Carousel
  const slidesWrap = document.getElementById('carouselSlides');
  const carPrev = document.getElementById('carPrev');
  const carNext = document.getElementById('carNext');
  const carCounter = document.getElementById('carCounter');
  let currentSlide = 0;
  const totalSlides = 3;

  const updateCarousel = (index) => {
    currentSlide = (index + totalSlides) % totalSlides;
    if (slidesWrap) {
      slidesWrap.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    if (carCounter) {
      carCounter.textContent = `${currentSlide + 1} / ${totalSlides}`;
    }
  };

  if (carPrev && carNext) {
    carPrev.addEventListener('click', () => updateCarousel(currentSlide - 1));
    carNext.addEventListener('click', () => updateCarousel(currentSlide + 1));

    if (!prefersReducedMotion) {
      setInterval(() => {
        updateCarousel(currentSlide + 1);
      }, 4500);
    }
  }

  // 6. Motion Lab Play/Pause Toggle
  const motionLab = document.getElementById('motionLab');
  const toggleMotionBtn = document.getElementById('toggleMotionBtn');
  if (motionLab && toggleMotionBtn) {
    toggleMotionBtn.addEventListener('click', () => {
      const paused = motionLab.classList.toggle('paused');
      toggleMotionBtn.textContent = paused ? 'Play' : 'Pause';
    });
  }

  // 7. Subtle 3D Tilt Effect on Cards (Desktop)
  if (!prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // 8. Custom Cursor & Magnetic Buttons (Desktop)
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  if (cursorDot && cursorRing && !prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    };
    requestAnimationFrame(animateRing);

    document.querySelectorAll('a, button, .tilt-card').forEach((el) => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('active'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('active'));
    });
  }

  // 9. Interactive Generative Motion Background Canvas
  const canvas = document.getElementById('motionCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: width * 0.5, y: height * 0.5 };
    window.addEventListener('mousemove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    });

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const palette = ['#ff4d2e', '#7c5cff', '#c8ff2e', '#00d2ff'];
    const nodeCount = Math.min(36, Math.max(18, Math.floor(width / 42)));
    const nodes = Array.from({ length: nodeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 2.2 + 1.2,
      color: palette[idx % palette.length]
    }));

    const drawCanvas = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Subtle attraction toward cursor
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 180 && dist > 1) {
          n.x += (dx / dist) * 0.25;
          n.y += (dy / dist) * 0.25;
        }

        // Draw connecting vector lines
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const gap = Math.hypot(n.x - m.x, n.y - m.y);
          if (gap < 150) {
            ctx.strokeStyle = `rgba(124, 92, 255, ${(1 - gap / 150) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = n.color;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      requestAnimationFrame(drawCanvas);
    };

    requestAnimationFrame(drawCanvas);
  }

  // 10. Copy to Clipboard & Toast Feedback
  const toast = document.getElementById('toast');
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy');
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copied "${val}" to clipboard!`);
      } catch {
        showToast(`Contact: ${val}`);
      }
    });
  });

  // 11. Contact Form Feedback
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('name');
      const sender = nameInput ? nameInput.value.trim() : 'there';
      formFeedback.textContent = `Thanks ${sender}! Your message is ready—reach me directly at mohanpriyank7@gmail.com.`;
      showToast('Message noted! Feel free to email directly as well.');
      contactForm.reset();
    });
  }
})();
