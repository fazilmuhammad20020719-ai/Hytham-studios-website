/** Infinite marquee that pauses on hover, with faded edges. */
export default function Marquee({ items, render, className = '', speed = 40, reverse = false }) {
  const list = [...items, ...items];
  return (
    <div className={`group mask-fade-x overflow-hidden ${className}`}>
      <div
        className="flex w-max animate-marquee group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {list.map((item, i) => (
          <div key={i} aria-hidden={i >= items.length} className="shrink-0">{render(item, i)}</div>
        ))}
      </div>
    </div>
  );
}
