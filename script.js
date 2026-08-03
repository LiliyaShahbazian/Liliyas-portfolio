const body = document.body;
const menuToggle = document.querySelector('.menu-toggle');
const mobileLinks = document.querySelectorAll('.mobile-menu a');
const dialog = document.querySelector('.project-dialog');
const dialogClose = document.querySelector('.dialog-close');
const dialogTitle = document.querySelector('#dialog-title');
const dialogKind = document.querySelector('#dialog-kind');
const dialogDescription = document.querySelector('#dialog-description');
const dialogTags = document.querySelector('#dialog-tags');
const toast = document.querySelector('.toast');
const gamePlayer = document.querySelector('.game-player');
const gamePlayerClose = document.querySelector('.game-player__close');
const gamePlayerTitle = document.querySelector('#game-player-title');
const gamePlayerFrame = document.querySelector('.game-player__frame');

const projects = {
  'pink-hours': {
    title: 'Pink Hours',
    kind: 'ART DIRECTION · IDENTITY',
    description:
      'A sun-soaked visual identity built around that dreamy hour when the whole city turns rosy. Soft gradients, bold type and a tiny bit of nostalgia make the world feel warm and wonderfully optimistic.',
    tags: ['Creative direction', 'Identity', 'Digital', '2026'],
    color: '#ffc9ac',
  },
  'sweet-nothings': {
    title: 'Sweet Nothings',
    kind: 'CAMPAIGN · SOCIAL',
    description:
      'A joyful campaign about the little notes, tiny gestures and everyday things that make life sweeter. Designed as a flexible collection of stickers, messages and motion moments.',
    tags: ['Campaign', 'Copywriting', 'Social', 'Motion'],
    color: '#ffe791',
  },
  'petal-club': {
    title: 'The Petal Club',
    kind: 'BRAND WORLD · PACKAGING',
    description:
      'A playful flower brand for people who never wait for a special occasion. The identity mixes oversized petals, expressive typography and packaging made to be kept long after the flowers fade.',
    tags: ['Brand strategy', 'Packaging', 'Illustration', 'Art direction'],
    color: '#cfc3f1',
  },
};

const unityGames = {
  'royal-run': {
    title: 'Royal Run',
    path: 'royal-run',
    loader: 'RoyalRun.loader.js',
    data: 'RoyalRun.data',
    framework: 'RoyalRun.framework.js',
    code: 'RoyalRun.wasm',
    version: '1.0',
  },
  'galaxy-strike': {
    title: 'Galaxy Strike',
    path: 'galaxy-strike',
    loader: 'GalaxyStrikeFixed.loader.js',
    data: 'GalaxyStrikeFixed.data',
    framework: 'GalaxyStrikeFixed.framework.js',
    code: 'GalaxyStrikeFixed.wasm',
    version: '1.0',
  },
  'rocket-boost': {
    title: 'Rocket Boost',
    path: 'rocket-boost',
    loader: 'RocketBoostGame-Liliya1.loader.js',
    data: 'RocketBoostGame-Liliya1.data.unityweb',
    framework: 'RocketBoostGame-Liliya1.framework.js.unityweb',
    code: 'RocketBoostGame-Liliya1.wasm.unityweb',
    version: '0.1.0',
  },
};

const createUnityPlayerDocument = (game) => {
  const gameRoot = `https://liliyashahbazian.github.io/games/${game.path}`;
  const buildRoot = `${gameRoot}/Build`;

  return `<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style>
          * { box-sizing: border-box; }
          html, body { width: 100%; height: 100%; margin: 0; overflow: hidden; background: #171220; }
          body { display: grid; place-items: center; color: #fff5fa; font-family: system-ui, sans-serif; }
          #player { position: relative; display: grid; width: 100%; height: 100%; place-items: center; }
          #unity-canvas { display: block; width: min(100%, calc(100vh * 1.6)); max-height: 100%; aspect-ratio: 16 / 10; background: #231f20; }
          #loading { position: absolute; inset: 0; display: grid; align-content: center; justify-items: center; gap: 16px; background: #171220; transition: opacity 250ms ease; }
          #loading.is-done { opacity: 0; pointer-events: none; }
          #loading strong { color: #f5b4d2; font-size: clamp(20px, 3vw, 30px); font-weight: 600; }
          #track { width: min(330px, 66vw); height: 10px; overflow: hidden; border: 1px solid rgba(255,255,255,.24); border-radius: 999px; background: rgba(255,255,255,.08); }
          #progress { width: 0; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #d9568d, #f5b4d2); transition: width 150ms ease; }
          #error { max-width: 520px; margin: 0 24px; color: #ffdce9; font-size: 14px; line-height: 1.55; text-align: center; }
          #fullscreen { position: absolute; right: 16px; bottom: 16px; z-index: 3; padding: 9px 14px; border: 1px solid rgba(255,255,255,.5); border-radius: 999px; background: rgba(23,18,32,.72); color: white; cursor: pointer; font: 600 12px system-ui, sans-serif; backdrop-filter: blur(8px); }
          @media (max-width: 700px) { #fullscreen { right: 10px; bottom: 10px; } }
        </style>
      </head>
      <body>
        <div id="player">
          <canvas id="unity-canvas" width="960" height="600" tabindex="-1"></canvas>
          <div id="loading">
            <strong>Loading ${game.title}…</strong>
            <div id="track"><div id="progress"></div></div>
            <p id="error"></p>
          </div>
          <button id="fullscreen" type="button">Fullscreen</button>
        </div>
        <script>
          const canvas = document.querySelector('#unity-canvas');
          const loading = document.querySelector('#loading');
          const progress = document.querySelector('#progress');
          const error = document.querySelector('#error');
          const fullscreen = document.querySelector('#fullscreen');
          const loader = document.createElement('script');
          let unityInstance;

          loader.src = '${buildRoot}/${game.loader}';
          loader.onload = () => {
            createUnityInstance(canvas, {
              dataUrl: '${buildRoot}/${game.data}',
              frameworkUrl: '${buildRoot}/${game.framework}',
              codeUrl: '${buildRoot}/${game.code}',
              streamingAssetsUrl: '${gameRoot}/StreamingAssets',
              companyName: 'DefaultCompany',
              productName: '${game.title}',
              productVersion: '${game.version}',
              showBanner: (message) => { error.textContent = message; },
            }, (value) => {
              progress.style.width = Math.round(value * 100) + '%';
            }).then((instance) => {
              unityInstance = instance;
              loading.classList.add('is-done');
            }).catch((message) => {
              error.textContent = 'The game could not load. ' + message;
            });
          };
          loader.onerror = () => { error.textContent = 'The game loader could not be reached. Please try again.'; };
          fullscreen.addEventListener('click', () => unityInstance?.SetFullscreen(1));
          document.body.appendChild(loader);
        </script>
      </body>
    </html>`;
};

const setMenu = (isOpen) => {
  body.classList.toggle('menu-open', isOpen);
  menuToggle?.setAttribute('aria-expanded', String(isOpen));
};

menuToggle?.addEventListener('click', () => {
  setMenu(!body.classList.contains('menu-open'));
});

mobileLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && body.classList.contains('menu-open')) setMenu(false);
});

const openProject = (key) => {
  const project = projects[key];
  if (!project || !dialog) return;

  dialogTitle.textContent = project.title;
  dialogKind.textContent = project.kind;
  dialogDescription.textContent = project.description;
  dialogTags.replaceChildren(
    ...project.tags.map((tag) => {
      const element = document.createElement('span');
      element.textContent = tag;
      return element;
    }),
  );
  dialog.querySelector('.dialog-art').style.background = project.color;
  dialog.showModal();
};

document.querySelectorAll('[data-project]').forEach((button) => {
  button.addEventListener('click', () => openProject(button.dataset.project));
});

dialogClose?.addEventListener('click', () => dialog.close());

dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

const closeGame = () => {
  if (gamePlayer?.open) gamePlayer.close();
};

document.querySelectorAll('.game-card').forEach((card) => {
  card.addEventListener('click', (event) => {
    if (!gamePlayer || !gamePlayerFrame || !gamePlayerTitle) return;

    event.preventDefault();
    const gameKey = card.getAttribute('href')?.split('/').filter(Boolean).pop();
    const game = gameKey ? unityGames[gameKey] : null;
    if (!game) return;

    gamePlayer.classList.remove('is-ready');
    gamePlayerTitle.textContent = card.dataset.gameTitle || game.title;
    gamePlayerFrame.title = `${gamePlayerTitle.textContent} playable game`;
    gamePlayerFrame.srcdoc = createUnityPlayerDocument(game);
    gamePlayer.showModal();
  });
});

gamePlayerFrame?.addEventListener('load', () => {
  if (gamePlayerFrame.srcdoc) gamePlayer?.classList.add('is-ready');
});

gamePlayerClose?.addEventListener('click', closeGame);

gamePlayer?.addEventListener('click', (event) => {
  if (event.target === gamePlayer) closeGame();
});

gamePlayer?.addEventListener('close', () => {
  gamePlayer.classList.remove('is-ready');
  if (gamePlayerFrame) gamePlayerFrame.srcdoc = '';
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.13 },
);

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

let toastTimer;
document.querySelector('.copy-email')?.addEventListener('click', async (event) => {
  const email = event.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const textArea = document.createElement('textarea');
    textArea.value = email;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    textArea.remove();
  }

  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2300);
});

document.querySelector('#year').textContent = new Date().getFullYear();

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const hero = document.querySelector('.hero');
const header = document.querySelector('.site-header');
const progressBar = document.querySelector('.scroll-progress');
const vfxField = document.querySelector('.hero__motion-field');
const pageTear = document.querySelector('.page-tear');

if (!reduceMotion && hero && vfxField) {
  const particleStyles = ['long', 'soft', 'tiny'];

  Array.from({ length: 11 }).forEach((_, index) => {
    const particle = document.createElement('span');
    particle.className = `vfx-particle vfx-particle--${particleStyles[index % particleStyles.length]}`;
    particle.style.setProperty('--vfx-x', `${5 + Math.random() * 90}%`);
    particle.style.setProperty('--vfx-y', `${12 + Math.random() * 76}%`);
    particle.style.setProperty('--vfx-size', `${6 + Math.random() * 12}px`);
    particle.style.setProperty('--vfx-opacity', `${0.22 + Math.random() * 0.43}`);
    particle.style.setProperty('--vfx-duration', `${3.6 + Math.random() * 4.8}s`);
    particle.style.setProperty('--vfx-delay', `${Math.random() * -7}s`);
    vfxField.appendChild(particle);
  });

  hero.addEventListener('click', (event) => {
    if (event.target.closest('a, button')) return;
    const bounds = hero.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    Array.from({ length: 7 }).forEach((_, index) => {
      const spark = document.createElement('span');
      const angle = (Math.PI * 2 * index) / 7 + Math.random() * 0.25;
      const distance = 34 + Math.random() * 40;
      spark.className = 'vfx-burst';
      spark.style.setProperty('--burst-x', `${x}px`);
      spark.style.setProperty('--burst-y', `${y}px`);
      spark.style.setProperty('--burst-dx', `${Math.cos(angle) * distance}px`);
      spark.style.setProperty('--burst-dy', `${Math.sin(angle) * distance}px`);
      hero.appendChild(spark);
      spark.addEventListener('animationend', () => spark.remove(), { once: true });
    });
  });
}

let progressFrame;
const updatePageProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
  progressBar?.style.setProperty('--page-progress', `${progress}%`);
  header?.classList.toggle('is-scrolled', window.scrollY > 46);
  progressFrame = null;
};

window.addEventListener(
  'scroll',
  () => {
    if (!progressFrame) progressFrame = requestAnimationFrame(updatePageProgress);
  },
  { passive: true },
);
updatePageProgress();

document.querySelectorAll('.portal-option').forEach((portal) => {
  portal.addEventListener('click', (event) => {
    const targetSelector = portal.getAttribute('href');
    const target = targetSelector ? document.querySelector(targetSelector) : null;
    if (!target || !pageTear) return;
    const destination = target.closest('.pink-destination, .blue-destination') ?? target;
    const tearTheme = portal.classList.contains('portal-option--work') ? 'pink' : 'blue';
    const getDestinationScrollTop = () => {
      const destinationTop = destination.getBoundingClientRect().top + window.scrollY;
      if (target === destination) return destinationTop;

      const targetTop = target.getBoundingClientRect().top + window.scrollY;
      const headerClearance = (header?.offsetHeight ?? 84) + 38;
      return Math.max(destinationTop, targetTop - headerClearance);
    };

    event.preventDefault();

    if (reduceMotion) {
      window.scrollTo({ top: getDestinationScrollTop(), behavior: 'auto' });
      target.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
      history.pushState(null, '', targetSelector);
      return;
    }

    if (pageTear.classList.contains('is-active')) return;

    const hole = portal.querySelector('.portal-hole');
    const holeBounds = hole?.getBoundingClientRect() ?? portal.getBoundingClientRect();
    const originX = holeBounds.left + holeBounds.width / 2;
    const originY = holeBounds.top + holeBounds.height / 2;
    const farthestX = Math.max(originX, window.innerWidth - originX);
    const farthestY = Math.max(originY, window.innerHeight - originY);
    const tearScale = Math.max(14, Math.hypot(farthestX, farthestY) / 72 + 3);

    pageTear.style.setProperty('--tear-x', `${originX}px`);
    pageTear.style.setProperty('--tear-y', `${originY}px`);
    pageTear.style.setProperty('--tear-scale', tearScale.toFixed(2));

    body.classList.add('is-page-tearing');
    portal.classList.add('is-opening');
    pageTear.classList.add('is-active', `page-tear--${tearTheme}`);

    window.setTimeout(() => {
      const previousScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo({ top: getDestinationScrollTop(), behavior: 'auto' });
      history.pushState(null, '', targetSelector);
      target.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
      destination.classList.add('is-arriving');
      requestAnimationFrame(() => {
        document.documentElement.style.scrollBehavior = previousScrollBehavior;
      });
    }, 650);

    window.setTimeout(() => pageTear.classList.add('is-leaving'), 760);

    window.setTimeout(() => {
      pageTear.classList.remove('is-active', 'is-leaving', 'page-tear--pink', 'page-tear--blue');
      pageTear.removeAttribute('style');
      body.classList.remove('is-page-tearing');
      portal.classList.remove('is-opening');
      destination.classList.remove('is-arriving');
    }, 1160);
  });
});

if (!reduceMotion && hero) {
  const parallaxItems = hero.querySelectorAll('[data-parallax]');

  if (finePointer) {
    hero.addEventListener('pointermove', (event) => {
      const bounds = hero.getBoundingClientRect();
      const pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      const pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      hero.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
      hero.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);

      parallaxItems.forEach((item) => {
        const depth = Number(item.dataset.parallax || 0);
        item.style.setProperty('--parallax-x', `${pointerX * depth * 18}px`);
        item.style.setProperty('--parallax-y', `${pointerY * depth * 13}px`);
      });
    });

    hero.addEventListener('pointerleave', () => {
      parallaxItems.forEach((item) => {
        item.style.setProperty('--parallax-x', '0px');
        item.style.setProperty('--parallax-y', '0px');
      });
    });
  }

  let scrollFrame;
  const updateScrollMotion = () => {
    const distance = Math.min(window.scrollY, hero.offsetHeight);
    hero.style.setProperty('--title-drift', `${distance * 0.1}px`);
    hero.style.setProperty('--character-lift', `${distance * -0.035}px`);
    scrollFrame = null;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollMotion);
    },
    { passive: true },
  );
  updateScrollMotion();
}

if (!reduceMotion && finePointer) {
  document.querySelectorAll('.project-card').forEach((card) => {
    const art = card.querySelector('.project-card__art');
    if (!art) return;

    card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      art.style.setProperty('--tilt-x', `${y * -5}deg`);
      art.style.setProperty('--tilt-y', `${x * 6}deg`);
    });

    card.addEventListener('pointerleave', () => {
      art.style.setProperty('--tilt-x', '0deg');
      art.style.setProperty('--tilt-y', '0deg');
    });
  });
}
