const starsEl = document.getElementById('stars');
for (let i = 0; i < 180; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2.2 + 0.4;
    s.style.cssText = `
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      width:${size}px;
      height:${size}px;
      --d:${(Math.random() * 3 + 1.5).toFixed(1)}s;
      --op:${(Math.random() * 0.7 + 0.2).toFixed(2)};
      animation-delay:${(Math.random() * 4).toFixed(1)}s;
    `;
    starsEl.appendChild(s);
}