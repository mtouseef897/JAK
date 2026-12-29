"use client";

import { useEffect, useMemo, useState } from "react";

// A searchable grid of the images already in the repository.
export default function ImageLibrary({ api, onPick, onClose }) {
  const [images, setImages] = useState(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    api("/api/admin/images")
      .then((data) => setImages(data.images))
      .catch((loadError) => setError(loadError.message));
  }, [api]);

  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (images || []).filter((url) => !needle || url.toLowerCase().includes(needle));
  }, [images, query]);

  return (
    <div className="adm-modal" role="dialog" aria-modal="true" aria-labelledby="image-library-title" onClick={onClose}>
      <div className="adm-modal-card adm-modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="adm-row">
          <h2 id="image-library-title">Choose an image</h2>
          <span className="adm-spacer" />
          <button type="button" className="adm-btn adm-btn-ghost" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <input
          type="search"
          placeholder="Search by file name"
          value={query}
          autoFocus
          onChange={(e) => setQuery(e.target.value)}
        />
        {error ? <p className="adm-error">{error}</p> : null}
        {!images && !error ? <p className="adm-muted">Loading…</p> : null}
        <div className="adm-library">
          {shown.map((url) => (
            <button key={url} type="button" className="adm-library-item" onClick={() => onPick(url)} title={url}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="" loading="lazy" />
              <span>{url.split("/").pop()}</span>
            </button>
          ))}
        </div>
        {images && !shown.length ? <p className="adm-muted">No images match.</p> : null}
      </div>
    </div>
  );
}
