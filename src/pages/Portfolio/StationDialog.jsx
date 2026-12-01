import { useEffect, useRef, useState } from "react";
import {
  X,
  ImageIcon,
  GitBranch,
  ExternalLink,
  ArrowLeft,
  ArrowRight,
  FileText,
  Download,
} from "lucide-react";

const MAX_CARD_TECH = 4;

// Pictures can be a plain path, or { src, caption, fit }.
// fit "contain" shows the whole picture (logos, certificates).
function toImage(entry, item) {
  const image = typeof entry === "string" ? { src: entry } : entry;
  return { ...image, fit: image.fit ?? item.imageFit };
}

// Detail gallery: the photos, or the cover if there are no photos yet
function galleryImages(item) {
  if (item.images?.length > 0) return item.images;
  return item.cover ? [item.cover] : [];
}

// Card picture: the cover if there is one, otherwise the first
// picture, otherwise a placeholder
function ItemMedia({ item }) {

  const first = item.cover ?? item.images?.[0];

  if (first) {
    const image = toImage(first, item);
    return (
      <img
        src={image.src}
        alt={image.caption ? `${item.title}: ${image.caption}` : item.title}
        loading="lazy"
        className={image.fit === "contain" ? "is-contained" : undefined}
      />
    );
  }

  return (
    <span className="station-item-placeholder">
      <ImageIcon size={24} aria-hidden="true" />
      <small>Photos coming soon</small>
    </span>
  );
}

// GitHub / live links, or a placeholder for repos still to come
function ItemLinks({ item }) {

  const github = item.links?.github;
  const live = item.links?.live;

  if (!github && !live && !item.repoPending) return null;

  return (
    <div className="station-links">

      {github ? (
        <a className="station-repo" href={github} target="_blank" rel="noopener noreferrer">
          <GitBranch size={14} aria-hidden="true" />
          View on GitHub
        </a>
      ) : item.repoPending ? (
        <span className="station-repo is-pending">
          <GitBranch size={14} aria-hidden="true" />
          Repository link coming soon
        </span>
      ) : null}

      {live && (
        <a className="station-repo is-live" href={live} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={14} aria-hidden="true" />
          Live website
        </a>
      )}

    </div>
  );
}

// Category · year line
function ItemMeta({ item }) {
  const parts = [item.category, item.year].filter(Boolean);
  if (parts.length === 0) return null;
  return <span className="station-item-meta">{parts.join(" · ")}</span>;
}

function ChipList({ items, className = "" }) {
  return (
    <ul className={`station-item-tags ${className}`}>
      {items.map((label) => (
        <li key={label}>{label}</li>
      ))}
    </ul>
  );
}

/* ========================================
   CARD
======================================== */

function ItemCard({ item, index, onOpen }) {

  const tech = item.tech ?? item.skills ?? [];
  const shown = tech.slice(0, MAX_CARD_TECH);
  const more = tech.length - shown.length;

  return (
    <article className="station-item" style={{ "--item-index": index }}>

      <div className="station-item-media">
        <ItemMedia item={item} />
      </div>

      <div className="station-item-body">
        <ItemMeta item={item} />
        <h4>{item.title}</h4>
        {item.subtitle && <span className="station-item-subtitle">{item.subtitle}</span>}
        <p>{item.summary}</p>

        {shown.length > 0 && (
          <ChipList items={more > 0 ? [...shown, `+${more} more`] : shown} />
        )}

        <div className="station-item-actions">
          <button
            type="button"
            className="station-details-button"
            data-item-id={item.id}
            onClick={() => onOpen(item)}
          >
            View details
            <ArrowRight size={14} aria-hidden="true" />
          </button>

          {item.links?.github && (
            <a
              className="station-icon-link"
              href={item.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.title} on GitHub`}
            >
              <GitBranch size={15} />
            </a>
          )}

          {item.links?.live && (
            <a
              className="station-icon-link"
              href={item.links.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.title} live website`}
            >
              <ExternalLink size={15} />
            </a>
          )}

          {item.documents?.[0]?.view && (
            <a
              className="station-icon-link"
              href={item.documents[0].view}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.title}: ${item.documents[0].label} (PDF)`}
            >
              <FileText size={15} />
            </a>
          )}
        </div>
      </div>

    </article>
  );
}

/* ========================================
   DETAIL VIEW
======================================== */

function ItemDetail({ item, stationName, onBack, backRef }) {
  return (
    <div className="station-detail">

      <button type="button" className="station-back" onClick={onBack} ref={backRef}>
        <ArrowLeft size={15} aria-hidden="true" />
        Back to {stationName}
      </button>

      <ItemMeta item={item} />
      <h3 id="station-dialog-title" className="station-detail-title">{item.title}</h3>
      {item.subtitle && <p className="station-detail-subtitle">{item.subtitle}</p>}

      {(item.outcome || item.status) && (
        <div className="station-detail-badges">
          {item.outcome && <span>Outcome: {item.outcome}</span>}
          {item.status && <span>Status: {item.status}</span>}
        </div>
      )}

      {/* Photos (or the cover when there are none yet), or a placeholder */}
      <div className="station-gallery">
        {galleryImages(item).length > 0 ? (
          galleryImages(item).map((entry, index) => {
            const image = toImage(entry, item);
            return (
              <figure key={image.src} className="station-gallery-item">
                <img
                  src={image.src}
                  alt={image.caption ? `${item.title}: ${image.caption}` : `${item.title}, picture ${index + 1}`}
                  loading="lazy"
                  className={image.fit === "contain" ? "is-contained" : undefined}
                />
                {image.caption && <figcaption>{image.caption}</figcaption>}
              </figure>
            );
          })
        ) : (
          <span className="station-item-placeholder">
            <ImageIcon size={28} aria-hidden="true" />
            <small>Photos and screenshots coming soon</small>
          </span>
        )}
      </div>

      <p className="station-detail-text">{item.description ?? item.summary}</p>

      {item.moreSoon && (
        <p className="station-more-soon">More details coming soon.</p>
      )}

      {item.sections?.map((section) => (
        <section key={section.heading} className="station-detail-section">
          <h4>{section.heading}</h4>
          <ul className="station-detail-list">
            {section.items.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      ))}

      {item.skills?.length > 0 && (
        <section className="station-detail-section">
          <h4>Skills demonstrated</h4>
          <ChipList items={item.skills} />
        </section>
      )}

      {item.tech?.length > 0 && (
        <section className="station-detail-section">
          <h4>Technologies &amp; tools</h4>
          <ChipList items={item.tech} className="is-tech" />
        </section>
      )}

      {/* Videos load only when played (they can be large) */}
      {item.videos?.length > 0 && (
        <section className="station-detail-section">
          <h4>Video</h4>

          <div className="station-videos">
            {item.videos.map((video) => (
              <figure key={video.src} className="station-video">
                <video
                  src={video.src}
                  poster={video.poster}
                  controls
                  playsInline
                  preload="none"
                >
                  Your browser can&apos;t play this video.
                </video>
                {video.caption && <figcaption>{video.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      {item.documents?.length > 0 && (
        <section className="station-detail-section">
          <h4>Documents</h4>

          <ul className="station-documents">
            {item.documents.map((doc) => (
              <li key={doc.label}>
                <span className="station-document-name">
                  <FileText size={18} aria-hidden="true" />
                  {doc.label}
                </span>

                <span className="station-document-actions">
                  {doc.view && (
                    <a
                      className="station-repo is-live"
                      href={doc.view}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      View PDF
                    </a>
                  )}

                  {doc.download && (
                    <a className="station-repo is-outline" href={doc.download} download>
                      <Download size={14} aria-hidden="true" />
                      Download Word
                    </a>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <ItemLinks item={item} />

    </div>
  );
}

/* ========================================
   STATION CONTENTS (list or detail)
   Keyed by station, so it resets when a new station opens
======================================== */

function StationContents({ station, onClose }) {

  const [selected, setSelected] = useState(null);

  const windowRef = useRef(null);
  const backRef = useRef(null);

  // Which card was opened, and where the list was scrolled to,
  // so "Back" returns to exactly the same spot
  const returnTo = useRef(null);

  function openItem(item) {
    returnTo.current = {
      id: item.id,
      scrollTop: windowRef.current?.scrollTop ?? 0,
    };
    setSelected(item);
  }

  function back() {
    setSelected(null);
  }

  // Move focus (and scroll) when switching between list and detail
  useEffect(() => {

    const panel = windowRef.current;
    if (!panel) return;

    if (selected) {
      panel.scrollTop = 0;
      backRef.current?.focus({ preventScroll: true });
      return;
    }

    if (returnTo.current) {
      const { id, scrollTop } = returnTo.current;
      panel.scrollTop = scrollTop;
      panel
        .querySelector(`[data-item-id="${id}"]`)
        ?.focus({ preventScroll: true });
      returnTo.current = null;
    }

  }, [selected]);

  let cardIndex = 0;

  return (
    <div className="station-window" ref={windowRef}>

      <button
        type="button"
        className="station-close"
        onClick={onClose}
        aria-label="Undock and close"
      >
        <X size={18} />
      </button>

      <span className="station-docked">
        ✧ DOCKED AT · {station.name.toUpperCase()}
      </span>

      {selected ? (

        <ItemDetail
          item={selected}
          stationName={station.name}
          onBack={back}
          backRef={backRef}
        />

      ) : (

        <>
          <h3 id="station-dialog-title">{station.name}</h3>
          <p className="station-window-tagline">{station.tagline}</p>

          {station.groups.map((group) => (
            <section key={group.id} className="station-group">

              {group.title && (
                <h4 className="station-group-title">
                  {group.title}
                  <span>{group.items.length}</span>
                </h4>
              )}

              <div className="station-items">
                {group.items.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    index={cardIndex++}
                    onOpen={openItem}
                  />
                ))}
              </div>

              {group.note && <p className="station-group-note">{group.note}</p>}

            </section>
          ))}
        </>
      )}

    </div>
  );
}

/* ========================================
   DOCKING WINDOW
   The browser's built-in <dialog>: traps keyboard focus,
   closes with Esc, sits above everything.
======================================== */

function StationDialog({ station, onClose }) {

  const dialogRef = useRef(null);

  useEffect(() => {

    const dialog = dialogRef.current;

    if (station && !dialog.open) dialog.showModal();
    if (!station && dialog.open) dialog.close();

  }, [station]);

  // Click on the dark backdrop (outside the window) to close
  function handleClick(event) {
    if (event.target === dialogRef.current) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="station-dialog"
      aria-labelledby="station-dialog-title"
      onClose={onClose}
      onClick={handleClick}
      style={station ? { "--st": station.accent } : undefined}
    >
      {station && (
        <StationContents
          key={station.id}
          station={station}
          onClose={onClose}
        />
      )}
    </dialog>
  );
}

export default StationDialog;
