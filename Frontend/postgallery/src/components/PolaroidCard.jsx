import './polaroid.css';

/**
 * A print pinned to the corkboard. `rotate` gives it a natural, unposed
 * angle; `developing` plays the fade-up-from-white "still in the tray"
 * animation for a print that just finished uploading.
 */
export default function PolaroidCard({ src, caption, timestamp, rotate = 0, developing = false }) {
  return (
    <figure
      className={'polaroid' + (developing ? ' polaroid-developing' : '')}
      style={{ '--tilt': `${rotate}deg` }}
    >
      <span className="polaroid-pin" aria-hidden="true" />
      <div className="polaroid-frame">
        <img src={src} alt={caption || 'Untitled print'} loading="lazy" />
        <div className="polaroid-wash" aria-hidden="true" />
      </div>
      <figcaption>
        <p className="polaroid-caption">{caption || 'Untitled'}</p>
        {timestamp && <p className="polaroid-time">{timestamp}</p>}
      </figcaption>
    </figure>
  );
}
