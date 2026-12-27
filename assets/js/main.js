/**
 * Executive Techno-Functional Portfolio Script
 * Karan Deepak Arora — NetSuite ERP Administrator & Techno-Functional Consultant
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. DYNAMIC EXPERIENCE CALCULATION
  // Counted from March 2022, so the figure is always true.
  const now = new Date();
  const months = (now.getFullYear() - 2022) * 12 + (now.getMonth() - 2);
  const years = Math.floor(months / 12);
  const formattedExp = months % 12 >= 9 ? `Nearly ${years + 1}` : `${years}+`;

  document.querySelectorAll('.dynamic-exp-val').forEach(el => {
    el.textContent = formattedExp + ' Yrs';
  });
  document.querySelectorAll('.dynamic-exp-text').forEach(el => {
    el.textContent = formattedExp.toLowerCase() + ' years';
  });

  // 2. ULTRA-SMOOTH SCROLLING
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        e.preventDefault();
        const navHeight = 72;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: calm ? 'auto' : 'smooth'
        });

        if (history.pushState) {
          history.pushState(null, null, targetId);
        }
      }
    });
  });

  // 3. NAVBAR SCROLL EFFECT
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  }, { passive: true });

  // 4. MOBILE SLIDE-OVER DRAWER
  const mobileToggleBtn = document.getElementById('mobile_toggle_btn');
  const drawerCloseBtn = document.getElementById('drawer_close_btn');
  const mobileDrawer = document.getElementById('mobile_drawer');
  const drawerBackdrop = document.getElementById('drawer_backdrop');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    mobileDrawer?.classList.add('open');
    drawerBackdrop?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer?.classList.remove('open');
    drawerBackdrop?.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (mobileToggleBtn) mobileToggleBtn.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
  drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));

  // 5. ACTIVE NAV SECTION OBSERVER
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(item => {
          if (item.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(sec => sectionObserver.observe(sec));

  // 6. CASE STUDY FILTERING
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter || category.includes(filter)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 7. ACCORDION DETAILS TOGGLE
  document.querySelectorAll('.breakdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const content = toggle.nextElementSibling;
      const isExpanded = content.classList.contains('open');

      if (isExpanded) {
        content.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.querySelector('.toggle-arrow').textContent = 'Show details';
      } else {
        content.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.querySelector('.toggle-arrow').textContent = 'Hide details';
      }
    });
  });

  // 8. SIMPLIFIED SECURE INQUIRY FORM SUBMISSION & GA4 EVENT TRACKING
  const contactForm = document.getElementById('consultation_form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Send GA4 Event
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'submit_lead_form', {
          event_category: 'Contact',
          event_label: 'Inquiry Form Submission'
        });
      }

      // There is no server behind this site, so the visitor's own email app sends the message.
      const value = id => document.getElementById(id).value.trim();
      const subject = encodeURIComponent(`Portfolio enquiry from ${value('consult_name')}`);
      const body = encodeURIComponent(`${value('consult_message')}\n\n${value('consult_name')}\n${value('consult_email')}`);
      // The address is built only on submit, so it is not readable in the page source.
      const to = String.fromCharCode(114,53,104,121,118,121,104,56,58,55,58,71,110,116,104,112,115,53,106,118,116).split('').map(c => String.fromCharCode(c.charCodeAt(0) - 7)).join('');
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      showToast('Opening your email app. If nothing opens, message me on LinkedIn.');
    });
  }

  // 9. GA4 EVENT TRACKING FOR CONNECT BUTTONS
  // The chat link is built only on click, so the number is not readable in the page source
  document.querySelectorAll('[data-chat]').forEach(btn => {
    btn.addEventListener('click', () => {
      const to = [64,56,64,64,63,62,59,58,55,55,57,57].map(c => String.fromCharCode(c - 7)).join('');
      const text = encodeURIComponent("Hi Karan, I'd like to connect with you.");
      window.open(`https://wa.me/${to}?text=${text}`, '_blank', 'noopener');
      if (typeof window.gtag === 'function') window.gtag('event', 'click_whatsapp', { event_category: 'Connect' });
    });
  });

  // Fill the message when a visitor asks for the resume
  document.querySelectorAll('[data-request-resume]').forEach(btn => {
    btn.addEventListener('click', () => {
      const box = document.getElementById('consult_message');
      if (box && !box.value) box.value = 'Hi Karan, please share your resume. Role and company: ';
    });
  });

  document.querySelectorAll('a[href*="linkedin.com"]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'click_linkedin', {
          event_category: 'Connect',
          event_label: 'LinkedIn Profile CTA'
        });
      }
    });
  });
});

// Toast Notification Generator
function showToast(message) {
  let toast = document.getElementById('global_toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global_toast';
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}
