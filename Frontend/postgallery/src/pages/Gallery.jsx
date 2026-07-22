import axios from 'axios';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PolaroidCard from '../components/PolaroidCard.jsx';
import './gallery.css';

const BASE_URL = 'https://classic-photo-journal.onrender.com';

// Deterministic pseudo-random tilt per card so the board looks hand-pinned
// but doesn't re-shuffle on every render.
function tiltFor(id, index) {
  const seed = String(id ?? index)
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return ((seed % 7) - 3) * 0.9; // roughly -2.7deg to 2.7deg
}

function formatDate(value) {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function Gallery() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    axios.get(`${BASE_URL}/gallery`)
      .then((response) => {
        setPosts(response.data.posts ?? []);
        setStatus('ready');
      })
      .catch((error) => {
        console.error('Error fetching posts:', error);
        setErrorMsg(error.message || 'The corkboard wouldn\u2019t load.');
        setStatus('error');
      });
  }, []);

  const count = posts.length;
  const countLabel = useMemo(() => {
    if (count === 0) return 'No prints yet';
    if (count === 1) return '1 print pinned';
    return `${count} prints pinned`;
  }, [count]);

  return (
    <main>
      <div className="page-head gallery-head">
        <div>
          <p className="page-eyebrow">The corkboard</p>
          <h1 className="page-title">
            Every print, <em>pinned in place.</em>
          </h1>
        </div>
        <p className="gallery-count">{status === 'ready' ? countLabel : '\u00A0'}</p>
      </div>

      {status === 'loading' && (
        <div className="board board-loading" aria-busy="true">
          {[0, 1, 2, 3].map((i) => (
            <div className="polaroid-skeleton" key={i} />
          ))}
        </div>
      )}

      {status === 'error' && (
        <div className="board-empty">
          <p className="board-empty-title">The board wouldn&rsquo;t load.</p>
          <p className="board-empty-sub">{errorMsg}</p>
        </div>
      )}

      {status === 'ready' && count === 0 && (
        <div className="board-empty">
          <p className="board-empty-title">Nothing&rsquo;s pinned up yet.</p>
          <p className="board-empty-sub">
            Your first print is one click away.
          </p>
          <Link to="/" className="btn btn-primary">Develop a photo</Link>
        </div>
      )}

      {status === 'ready' && count > 0 && (
        <div className="board">
          {posts.map((post, i) => (
            <PolaroidCard
              key={post._id || post.id || i}
              src={post.img}
              caption={post.caption}
              timestamp={formatDate(post.createdAt || post.updatedAt)}
              rotate={tiltFor(post._id || post.id, i)}
            />
          ))}
        </div>
      )}
    </main>
  );
}
