/** A few specks drifting in the light. Fixed positions, so every visit looks the same. */
const specks = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 11) % 97}%`,
  top: `${(i * 53 + 23) % 92}%`,
  size: 1.5 + (i % 3),
  duration: `${11 + (i % 5) * 3}s`,
  delay: `${-(i * 1.7)}s`,
}));

const Dust = () => (
  <div aria-hidden className="dust pointer-events-none absolute inset-0 overflow-hidden">
    {specks.map((s, i) => (
      <i key={i} style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDuration: s.duration, animationDelay: s.delay }} />
    ))}
  </div>
);
export default Dust;
