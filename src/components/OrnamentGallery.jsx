import { useEffect, useRef, useState } from "react";
import { uraniaStory } from "../data/urania.js";
import { mailtoLink } from "../data/site.js";
import { useLang, useT } from "../i18n/index.jsx";
import { ChevronLeft, ChevronRight, Close } from "./icons.jsx";
import "./OrnamentGallery.css";

export function OrnamentGallery({ scene, onOpen, mobile }) {
  const { lang } = useLang();
  const t = useT();
  const panorama = useRef(null);
  const [edges, setEdges] = useState({ left: true, right: true });
  const [imageReady, setImageReady] = useState(false);
  const italian = lang === "it";
  const { width, height, ornaments } = mobile && scene.portrait ? scene.portrait : scene;
  const image = mobile ? scene.imageMobile : scene.image;

  useEffect(() => {
    const viewer = panorama.current;
    function updateEdges() {
      const left = viewer.scrollLeft < 2;
      const right = viewer.scrollLeft + viewer.clientWidth >= viewer.scrollWidth - 2;
      setEdges((current) => current.left === left && current.right === right ? current : { left, right });
    }

    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(viewer);
    observer.observe(viewer.firstElementChild);
    viewer.addEventListener("scroll", updateEdges, { passive: true });
    return () => {
      observer.disconnect();
      viewer.removeEventListener("scroll", updateEdges);
    };
  }, []);

  function pan(direction) {
    const viewer = panorama.current;
    viewer.scrollBy({
      left: direction * viewer.clientWidth * 0.8,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  function handleKey(event) {
    if (edges.left && edges.right) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    event.stopPropagation();
    pan(event.key === "ArrowLeft" ? -1 : 1);
  }

  return (
    <div className="ornament-gallery" style={{ "--ornament-aspect": width / height }}>
      <div aria-hidden className="ornament-backdrop" style={{ backgroundImage: `url(${image})` }} />
      <div
        ref={panorama}
        className={`ornament-panorama${scene.purchaseLinks ? " ornament-panorama-fit" : ""}`}
        tabIndex={0}
        role="region"
        aria-label={scene.title}
        onKeyDown={handleKey}
      >
        <div
          className={`ornament-frame${imageReady ? " ornament-image-ready" : ""}`}
          style={{ aspectRatio: width / height }}
        >
          <img
            src={image}
            alt={scene.alt}
            width={width}
            height={height}
            fetchPriority="high"
            draggable={false}
            onLoad={() => setImageReady(true)}
          />
          {ornaments.map((ornament, index) => {
            const position = {
              left: `${ornament.x}%`,
              top: `${ornament.y}%`,
              width: `${ornament.width}%`,
              height: `${ornament.height}%`,
            };
            const listing = scene.purchaseLinks && !ornament.sale?.sold && ornament.sale?.url;
            if (listing) {
              return (
                <a
                  key={ornament.id}
                  className="ornament-spot"
                  style={position}
                  href={imageReady ? listing : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                  aria-label={`${italian ? "Acquista" : "Buy"} ${ornament.name}`}
                />
              );
            }
            return (
              <button
                key={ornament.id}
                type="button"
                className="ornament-spot"
                style={position}
                disabled={!imageReady}
                aria-haspopup="dialog"
                aria-label={`${t.ui.openProductCard} ${ornament.name}`}
                onClick={(event) => onOpen(index, event.currentTarget)}
              />
            );
          })}
        </div>
      </div>
      {!(edges.left && edges.right) && (
        <div className="ornament-pan-controls">
          <button type="button" disabled={edges.left} onClick={() => pan(-1)}
            aria-label={italian ? "Scorri la foto a sinistra" : "Scroll the photograph left"}>
            <ChevronLeft size={18} />
          </button>
          <button type="button" disabled={edges.right} onClick={() => pan(1)}
            aria-label={italian ? "Scorri la foto a destra" : "Scroll the photograph right"}>
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

export function OrnamentDetail({ ornament, onClose }) {
  const { lang } = useLang();
  const dialog = useRef(null);
  const project = uraniaStory[lang];
  const italian = lang === "it";
  const listing = ornament.sale?.url;
  const subject = `${ornament.name} · Urania’s Mirror`;

  useEffect(() => {
    const element = dialog.current;
    if (!element.open) element.showModal();
  }, []);

  function close() {
    dialog.current.close();
    onClose();
  }

  return (
    <dialog
      ref={dialog}
      className="ornament-detail"
      aria-labelledby="ornament-name"
      aria-describedby="ornament-plate ornament-description"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="ornament-detail-inner">
        <button type="button" autoFocus className="ornament-close" onClick={close}
          aria-label={lang === "it" ? "Chiudi" : "Close"}>
          <Close size={20} />
        </button>
        <img src={ornament.photo} width={900} height={900} alt={ornament.name} />
        <h2 id="ornament-name">{ornament.name}</h2>
        <p id="ornament-plate" className="ornament-plate">
          {project.plate} {ornament.plate} · {project.collection}
        </p>
        <p id="ornament-description" className="ornament-story">{project.text}</p>
        {ornament.sale?.sold ? (
          <span className="ornament-sold">Sold out</span>
        ) : listing ? (
          <a className="ornament-buy" href={listing} target="_blank" rel="noopener noreferrer">
            {italian ? "Acquista qui" : "Buy here"}
          </a>
        ) : (
          <a className="ornament-buy" href={mailtoLink(subject)}>
            {italian ? "Chiedi disponibilità" : "Ask about availability"}
          </a>
        )}
      </div>
    </dialog>
  );
}
