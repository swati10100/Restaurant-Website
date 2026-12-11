import { useState } from "react";
// Assumes this file is in src/components/ and images are in src/assets/
import slider1 from "../assets/slider1.png";
import slider2 from "../assets/slider2.png";
import slider3 from "../assets/slider3.png";
import slider4 from "../assets/slider4.png";

const slides = [slider1, slider2, slider3, slider4];
const DELAY = 5000;

const css = `
.sl { position: relative; width: 100%; aspect-ratio: 16 / 7; overflow: hidden;
  border-radius: 20px; background: #101826; box-shadow: 0 24px 60px -24px rgba(16,24,38,.55); }
.sl img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
  opacity: 0; transform: scale(1.06); transition: opacity .9s ease, transform 6s ease-out; }
.sl img.on { opacity: 1; transform: scale(1); }
.sl-arrow { position: absolute; top: 50%; translate: 0 -50%; width: 44px; height: 44px;
  border-radius: 50%; border: 1px solid rgba(255,255,255,.5); background: rgba(16,24,38,.4);
  backdrop-filter: blur(8px); color: #fff; font-size: 24px; cursor: pointer; }
.sl-arrow:hover { background: #fff; color: #101826; }
.sl-prev { left: 16px; } .sl-next { right: 16px; }
.sl-bars { position: absolute; left: 50%; bottom: 16px; translate: -50% 0; display: flex; gap: 8px; }
.sl-bar { width: 44px; height: 4px; padding: 0; border: 0; border-radius: 4px;
  background: rgba(255,255,255,.4); overflow: hidden; cursor: pointer; }
.sl-bar.on span { display: block; height: 100%; background: #fff; animation: fill ${DELAY}ms linear forwards; }
.sl.paused .sl-bar span { animation-play-state: paused; }
.sl button:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
@keyframes fill { from { width: 0 } to { width: 100% } }
@media (max-width: 640px) { .sl { aspect-ratio: 4 / 3; border-radius: 12px; } .sl-arrow { display: none; } }
@media (prefers-reduced-motion: reduce) { .sl img { transform: none; transition: none; }
  .sl .sl-bar.on span { animation: none; width: 100%; } } /* no autoplay */
`;

export default function Slider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [startX, setStartX] = useState(null);

  // The progress bar drives autoplay, so pause and resume stay in sync.
  const go = (n) => setIndex((n + slides.length) % slides.length);

  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
    setPaused(false);
  };

  return (
    <section
      className={`sl ${paused ? "paused" : ""}`}
      aria-roledescription="carousel"
      aria-label="Featured images"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
      onTouchStart={(e) => { setStartX(e.touches[0].clientX); setPaused(true); }}
      onTouchEnd={onTouchEnd}
    >
      <style>{css}</style>
      {slides.map((src, i) => (
        <img key={src} src={src} alt={`Slide ${i + 1}`} className={i === index ? "on" : ""} aria-hidden={i !== index} />
      ))}
      <button className="sl-arrow sl-prev" onClick={() => go(index - 1)} aria-label="Previous slide">‹</button>
      <button className="sl-arrow sl-next" onClick={() => go(index + 1)} aria-label="Next slide">›</button>
      <div className="sl-bars">
        {slides.map((src, i) => (
          <button key={src} className={`sl-bar ${i === index ? "on" : ""}`} onClick={() => go(i)} aria-label={`Go to slide ${i + 1}`}>
            {i === index && <span onAnimationEnd={() => go(index + 1)} />}
          </button>
        ))}
      </div>
    </section>
  );
}