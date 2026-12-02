import './MagicBento.css';

// Adapted from React Bits Magic Bento for cards with text content.
const followPointer = (event) => {
  if (event.pointerType === 'touch') return;

  const positions = Array.from(event.currentTarget.children, (card) => {
    const { left, top } = card.getBoundingClientRect();
    return { card, x: event.clientX - left, y: event.clientY - top };
  });

  for (const { card, x, y } of positions) {
    card.style.setProperty('--mb-x', `${x}px`);
    card.style.setProperty('--mb-y', `${y}px`);
  }
};

const playWave = (event) => {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  if (!(event.target instanceof Element) || !event.target.closest('.magic-bento__card')) return;

  const grid = event.currentTarget;
  const { width, height } = grid.getBoundingClientRect();
  const diameter = 2 * Math.hypot(width, height);
  const origins = Array.from(grid.children, (card) => {
    const { left, top } = card.getBoundingClientRect();
    return { wave: card.querySelector('.magic-bento__wave'), x: event.clientX - left, y: event.clientY - top };
  });

  for (const { wave, x, y } of origins) {
    if (!wave?.animate) continue;
    for (const animation of wave.getAnimations()) animation.cancel();
    wave.style.left = `${x}px`;
    wave.style.top = `${y}px`;
    wave.style.width = `${diameter}px`;
    wave.animate(
      [
        { transform: 'translate(-50%, -50%) scale(0)', opacity: 0.9 },
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 0 },
      ],
      { duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
  }
};

const MagicBento = ({ items }) => (
  <ul
    className="magic-bento"
    role="list"
    onPointerMove={followPointer}
    onClick={playWave}
  >
    {items.map(({ title, text }) => (
      <li className="magic-bento__card" key={title}>
        <div className="magic-bento__content">
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
        <span className="magic-bento__wave" aria-hidden="true" />
      </li>
    ))}
  </ul>
);

export default MagicBento;
