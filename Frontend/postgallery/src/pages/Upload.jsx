import axios from 'axios';
import { useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PolaroidCard from '../components/PolaroidCard.jsx';
import './upload.css';

const BASE_URL = 'https://classic-photo-journal.onrender.com';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [caption, setCaption] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | submitting | done | error
  const [errorMsg, setErrorMsg] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const handleFile = useCallback((selected) => {
    if (!selected) return;
    if (!selected.type.startsWith('image/')) {
      setStatus('error');
      setErrorMsg('That file isn\u2019t an image. Choose a photo to develop.');
      return;
    }
    setStatus('idle');
    setErrorMsg('');
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
  }, []);

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      setStatus('error');
      setErrorMsg('Choose a photo before developing it.');
      return;
    }
    setStatus('submitting');
    setErrorMsg('');

    const formData = new FormData();
    formData.append('img', file);
    formData.append('caption', caption);

    axios.post(`${BASE_URL}/upload`, formData)
      .then((response) => {
        setStatus('done');
        setTimeout(() => navigate('/gallery'), 900);
      })
      .catch((error) => {
        console.error('Error uploading post:', error);
        setStatus('error');
        setErrorMsg(error.message || 'The print didn\u2019t take. Try again.');
      });
  };

  const reset = () => {
    setFile(null);
    setPreviewUrl(null);
    setCaption('');
    setStatus('idle');
    setErrorMsg('');
  };

  return (
    <main>
      <div className="page-head">
        <p className="page-eyebrow">New print</p>
        <h1 className="page-title">
          Bring a photo <em>into the light.</em>
        </h1>
        <p className="page-sub">
          Drop in an image, write what it deserves, and pin it to your corkboard.
        </p>
      </div>

      <form className="upload-grid" onSubmit={onSubmit}>
        <div
          className={
            'dropzone' +
            (isDragging ? ' dropzone-active' : '') +
            (previewUrl ? ' dropzone-filled' : '')
          }
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          onClick={() => !previewUrl && inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter') inputRef.current?.click(); }}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => handleFile(e.target.files?.[0])}
          />

          {previewUrl ? (
            <div className="dropzone-preview">
              <PolaroidCard
                src={previewUrl}
                caption={caption || 'Your caption will land here'}
                timestamp={status === 'done' ? 'Just developed' : 'In the tray'}
                rotate={-2}
                developing={status === 'done'}
              />
              {status !== 'submitting' && status !== 'done' && (
                <button
                  type="button"
                  className="btn btn-ghost dropzone-swap"
                  onClick={reset}
                >
                  Choose a different photo
                </button>
              )}
            </div>
          ) : (
            <div className="dropzone-empty">
              <span className="dropzone-icon" aria-hidden="true">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
                  <path d="M4 16.5V18a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1.5M7 9l5-5 5 5M12 4v13"
                    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <p className="dropzone-label">Drop a photo here, or click to browse</p>
              <p className="dropzone-hint">JPG, PNG, or HEIC &mdash; one at a time</p>
            </div>
          )}
        </div>

        <div className="upload-form">
          <label className="field-label" htmlFor="caption">
            Caption
          </label>
          <textarea
            id="caption"
            className="caption-input"
            placeholder="What was happening when the shutter clicked?"
            value={caption}
            maxLength={280}
            rows={6}
            onChange={(e) => setCaption(e.target.value)}
          />
          <div className="caption-count">{caption.length}/280</div>

          {status === 'error' && (
            <p className="form-error" role="alert">{errorMsg}</p>
          )}
          {status === 'done' && (
            <p className="form-success">Developed. Carrying it to the corkboard&hellip;</p>
          )}

          <button
            type="submit"
            className="btn btn-primary upload-submit"
            disabled={status === 'submitting' || status === 'done'}
          >
            {status === 'submitting' ? 'Developing\u2026' : 'Develop photo'}
          </button>
        </div>
      </form>
    </main>
  );
}
