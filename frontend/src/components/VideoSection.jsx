import { useRef, useState } from "react";
import Reveal from "./Reveal";
import "./VideoSection.css";

// Use either `src` (your own mp4) or `youtubeId` (the part after v= in a YouTube link)
function VideoSection({ eyebrow = "Watch", title, text, src, youtubeId, poster }) {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);

  const cover = poster || (youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : undefined);

  const handleStart = () => {
    setStarted(true);
    videoRef.current?.play();
  };

  return (
    <section className="video-section">
      <Reveal className="video-head">
        <p className="video-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {text && <p className="video-text">{text}</p>}
      </Reveal>

      <Reveal className="video-frame" delay={120}>
        {youtubeId && started ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <>
            {src && (
              <video
                ref={videoRef}
                src={`${src}#t=0.1`}
                poster={poster}
                controls={started}
                playsInline
                preload="metadata"
              />
            )}

            {!started && (
              <button type="button" className="video-cover" onClick={handleStart} aria-label={`Play video: ${title}`}>
                {cover && youtubeId && <img src={cover} alt="" loading="lazy" />}
                <span className="video-play" aria-hidden="true" />
              </button>
            )}
          </>
        )}
      </Reveal>
    </section>
  );
}

export default VideoSection;