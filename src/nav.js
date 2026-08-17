export function mountNav(active) {
  const links = [
    ['Hub', '/'],
    ['Three', '/pages/three.html'],
    ['P5', '/pages/p5.html'],
    ['Motion', '/pages/motion.html'],
    ['Audio', '/pages/audio.html'],
    ['Particles', '/pages/particles.html'],
    ['Generative', '/pages/generative.html'],
    ['Physics', '/pages/physics.html'],
  ];

  const nav = document.createElement('nav');
  nav.className = 'page-nav';
  nav.innerHTML = `
    <div class="brand">NODE<span>/STUDIO</span></div>
    <div class="nav-links">
      ${links.map(([label, href]) => `<a class="${label.toLowerCase() === active ? 'active' : ''}" href="${href}">${label}</a>`).join('')}
    </div>
  `;
  document.body.prepend(nav);
}
