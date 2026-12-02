import { useEffect, useRef, useState } from "react";
import { Feather, Zap, Music, HeartHandshake, X } from "lucide-react";

import { passions } from "../../data/about";
import CardConstellation from "../../components/ui/CardConstellation";
import "./AboutPassions.css";

const icons = {
  poetry: Feather,
  badminton: Zap,
  kpop: Music,
  friends: HeartHandshake,
};

/* ========================================
   NAME TAGS ON A PHOTO
   Each tag: a glowing dot on the person (x, y), a thin line,
   and a name label (lx, ly). All values are % of the photo.
======================================== */

function PhotoTags({ tags }) {
  return (
    <div className="photo-tags" aria-hidden="true">

      {/* Lines: drawn in a 100x100 box stretched over the photo */}
      <svg className="photo-tag-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        {tags.map((tag) => (
          <line
            key={tag.name}
            x1={tag.x}
            y1={tag.y}
            x2={tag.lx}
            y2={tag.ly}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {tags.map((tag, index) => (
        <span
          key={tag.name}
          className="photo-tag-dot"
          style={{ left: `${tag.x}%`, top: `${tag.y}%`, "--tag-index": index }}
        />
      ))}

      {tags.map((tag, index) => (
        <span
          key={tag.name}
          className={`photo-tag-label${tag.me ? " is-me" : ""}`}
          style={{ left: `${tag.lx}%`, top: `${tag.ly}%`, "--tag-index": index }}
        >
          {tag.name}
        </span>
      ))}
    </div>
  );
}

/* ========================================
   POP-UP WINDOW
   Uses the browser's built-in <dialog>: it traps keyboard
   focus inside, closes with Esc, and sits above everything.
======================================== */

function PassionDialog({ passion, onClose }) {

  const dialogRef = useRef(null);

  useEffect(() => {

    const dialog = dialogRef.current;

    if (passion && !dialog.open) dialog.showModal();
    if (!passion && dialog.open) dialog.close();

  }, [passion]);

  // Click on the dark backdrop (outside the panel) to close
  function handleClick(event) {
    if (event.target === dialogRef.current) onClose();
  }

  const Icon = passion ? icons[passion.icon] : null;

  return (
    <dialog
      ref={dialogRef}
      className="passion-dialog"
      aria-labelledby="passion-dialog-title"
      onClose={onClose}
      onClick={handleClick}
      style={passion ? { "--accent-rgb": passion.accent } : undefined}
    >
      {passion && (
        <div className="passion-panel">

          <button
            type="button"
            className="passion-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>

          <span className="passion-transmission">
            ✧ INCOMING TRANSMISSION
          </span>

          <div className="passion-panel-heading">
            <span className="passion-orb" aria-hidden="true">
              <Icon size={22} />
            </span>

            <h3 id="passion-dialog-title">{passion.heading}</h3>
          </div>

          {passion.paragraphs.map((text) => (
            <p key={text} className="passion-text">{text}</p>
          ))}

          {/* Poetry: the poem itself */}
          {/* Poetry: each poem with its title, date and stanzas */}
          {passion.poems?.map((poem, poemIndex) => (
            <figure key={poem.title} className="passion-poem">
              <figcaption>
                <strong>{poem.title}</strong>
                {poem.meta && <small>{poem.meta}</small>}
              </figcaption>

              <blockquote>
                {poem.stanzas.map((stanza, index) => (
                  <p
                    key={index}
                    style={{ "--line-index": poemIndex * 4 + index }}
                  >
                    {stanza.map((line, lineIndex) => (
                      <span key={lineIndex}>
                        {line}
                        {lineIndex < stanza.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                ))}
              </blockquote>

              {passion.author && (
                <span className="passion-poem-signature">
                  Written by {passion.author}
                </span>
              )}
            </figure>
          ))}

          {passion.note && (
            <p className="passion-note">{passion.note}</p>
          )}

          {/* K-pop: one section per group with song, tour and photos */}
          {passion.artists?.map((artist, index) => (
            <section
              key={artist.name}
              className="passion-artist"
              style={{ "--line-index": index }}
            >
              <h4>{artist.name}</h4>

              <dl className="passion-artist-facts">
                <div>
                  <dt>Favourite song</dt>
                  <dd>{artist.song}</dd>
                </div>
                {artist.tour && (
                  <div>
                    <dt>Concert</dt>
                    <dd>{artist.tour}</dd>
                  </div>
                )}
              </dl>

              {artist.photos?.length > 0 && (
                <div className="passion-photos">
                  {artist.photos.map((photo) => (
                    <figure key={photo.src}>
                      <img src={photo.src} alt={photo.caption} loading="lazy" />
                      <figcaption>{photo.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </section>
          ))}

          {/* Photos for the passion itself (e.g. badminton) */}
          {passion.photos?.length > 0 && (
            <div className={`passion-photos${passion.photos.length === 1 ? " is-single" : ""}`}>
              {passion.photos.map((photo) => (
                <figure key={photo.src}>
                  <div className="passion-photo-frame">
                    <img src={photo.src} alt={photo.caption} loading="lazy" />
                    {photo.tags && <PhotoTags tags={photo.tags} />}
                  </div>
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}

          {/* Badminton / My Circle: list of details */}
          {passion.list && (
            <div className="passion-list">
              <span>{passion.listTitle}</span>

              <ul>
                {passion.list.map((item, index) => (
                  <li key={item} style={{ "--line-index": index }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>
      )}
    </dialog>
  );
}

/* ========================================
   CLICKABLE PASSION CARDS
   (sit inside the About info card grid)
======================================== */

function AboutPassions() {

  const [openId, setOpenId] = useState(null);

  const openPassion = passions.find((item) => item.id === openId) ?? null;

  return (
    <>
      {passions.map((passion, index) => {

        const Icon = icons[passion.icon];

        return (
          <button
            key={passion.id}
            type="button"
            className={`about-info-card about-passion-card has-constellation passion-${passion.id}`}
            style={{ "--accent-rgb": passion.accent, "--cc": passion.accent }}
            onClick={() => setOpenId(passion.id)}
            aria-haspopup="dialog"
          >
            {/* Bottom corner: the "Tap to open" hint is top-right */}
            <CardConstellation pattern={index + 1} size="bottom" />

            <span>{passion.label}</span>

            <h4>
              <Icon size={15} aria-hidden="true" />
              {passion.title}
            </h4>

            <p>{passion.teaser}</p>

            <em className="passion-open-hint" aria-hidden="true">
              Tap to open ✧
            </em>
          </button>
        );
      })}

      <PassionDialog
        passion={openPassion}
        onClose={() => setOpenId(null)}
      />
    </>
  );
}

export default AboutPassions;
