(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-link');
  const year = document.querySelector('#year');

  if (year) year.textContent = new Date().getFullYear();

  menuButton?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton?.setAttribute('aria-expanded', 'false');
    });
  });

  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Efeito de texto rotativo no título principal.
  const typewriter = document.querySelector('#typewriter');
  const words = ['em formação', 'criando soluções', 'sempre aprendendo'];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typewriter && !reduceMotion) {
    let wordIndex = 0;
    let charIndex = words[0].length;
    let deleting = true;

    function type() {
      const current = words[wordIndex];
      typewriter.textContent = current.slice(0, charIndex);

      if (deleting) {
        charIndex--;
        if (charIndex < 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          charIndex = 0;
          setTimeout(type, 350);
          return;
        }
        setTimeout(type, 45);
      } else {
        charIndex++;
        if (charIndex > words[wordIndex].length) {
          deleting = true;
          setTimeout(type, 1500);
          return;
        }
        setTimeout(type, 75);
      }
    }
    setTimeout(type, 1800);
  }
})();
