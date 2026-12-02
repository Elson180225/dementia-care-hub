import { useEffect, useRef, useState } from "react";

const FRAME = 260;   // on-screen square frame (px)
const OUTPUT = 512;  // saved photo size (px)

/** Zoom and drag a photo inside a square frame, then save the framed part as a new square image. */
export default function PhotoCropper({ src, onCancel, onDone }) {
  const [image, setImage] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [error, setError] = useState("");
  const drag = useRef(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => { setImage(img); setZoom(1); setOffset({ x: 0, y: 0 }); };
    img.onerror = () => setError("This photo could not be opened for adjusting.");
    img.src = src;
  }, [src]);

  // Size of the photo at the current zoom: it always covers the whole frame.
  const base = image ? FRAME / Math.min(image.naturalWidth, image.naturalHeight) : 1;
  const width = image ? image.naturalWidth * base * zoom : FRAME;
  const height = image ? image.naturalHeight * base * zoom : FRAME;
  const clamp = (o, w = width, h = height) => ({ x: Math.min(0, Math.max(FRAME - w, o.x)), y: Math.min(0, Math.max(FRAME - h, o.y)) });
  const pos = clamp({ x: (FRAME - width) / 2 + offset.x, y: (FRAME - height) / 2 + offset.y });

  function changeZoom(next) {
    // Keep the centre of the frame in place while zooming.
    const ratio = next / zoom;
    const cx = FRAME / 2 - pos.x, cy = FRAME / 2 - pos.y;
    const w = width * ratio, h = height * ratio;
    const target = clamp({ x: FRAME / 2 - cx * ratio, y: FRAME / 2 - cy * ratio }, w, h);
    setZoom(next);
    setOffset({ x: target.x - (FRAME - w) / 2, y: target.y - (FRAME - h) / 2 });
  }
  function start(e) { e.currentTarget.setPointerCapture?.(e.pointerId); drag.current = { x: e.clientX, y: e.clientY, from: pos }; }
  function move(e) {
    if (!drag.current) return;
    const next = clamp({ x: drag.current.from.x + e.clientX - drag.current.x, y: drag.current.from.y + e.clientY - drag.current.y });
    setOffset({ x: next.x - (FRAME - width) / 2, y: next.y - (FRAME - height) / 2 });
  }
  function nudge(e) {
    const step = { ArrowLeft: [8, 0], ArrowRight: [-8, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = clamp({ x: pos.x + step[0], y: pos.y + step[1] });
    setOffset({ x: next.x - (FRAME - width) / 2, y: next.y - (FRAME - height) / 2 });
  }

  function save() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = OUTPUT;
    const scale = OUTPUT / FRAME;
    canvas.getContext("2d").drawImage(image, pos.x * scale, pos.y * scale, width * scale, height * scale);
    canvas.toBlob(blob => (blob ? onDone(blob) : setError("The adjusted photo could not be saved.")), "image/jpeg", 0.9);
  }

  return (
    <div className="photo-cropper-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) onCancel(); }}>
      <div className="photo-cropper" role="dialog" aria-modal="true" aria-labelledby="photo-cropper-title">
        <h2 id="photo-cropper-title">Adjust photo</h2>
        <p>Drag the photo to move it, and use the slider to zoom. Arrow keys also move it.</p>
        {error ? <p role="alert" className="admin-profile-error">{error}</p> : (
          <>
            <div className="photo-cropper-frame" style={{ width: FRAME, height: FRAME }} tabIndex={0} aria-label="Photo position. Use arrow keys to move."
              onPointerDown={start} onPointerMove={move} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} onKeyDown={nudge}>
              {image && <img src={src} alt="" draggable={false} style={{ width, height, transform: `translate(${pos.x}px, ${pos.y}px)` }} />}
            </div>
            <label className="photo-cropper-zoom">Zoom
              <input type="range" min="1" max="3" step="0.01" value={zoom} onChange={e => changeZoom(Number(e.target.value))} disabled={!image} />
            </label>
          </>
        )}
        <div className="photo-cropper-actions">
          <button type="button" className="tp-btn tp-btn-ghost" onClick={onCancel}>Cancel</button>
          <button type="button" className="tp-btn" onClick={save} disabled={!image || Boolean(error)}>Use this photo</button>
        </div>
      </div>
    </div>
  );
}
