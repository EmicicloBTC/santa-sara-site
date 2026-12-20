import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useIsPresent } from "framer-motion";
import { productImages, products } from "../data/products.js";
import { Hotspot } from "./Hotspot.jsx";
import { HotspotEditor } from "./HotspotEditor.jsx";
import { OrnamentGallery } from "./OrnamentGallery.jsx";
import { ChevronLeft, ChevronRight } from "./icons.jsx";
import { useT, useLocalizedProduct, useLocalizedScene } from "../i18n/index.jsx";

const SWIPE_THRESHOLD = 60;
const AUTO_ADVANCE_MS = 30_000;

// Chiave segreta per attivare l'editor in produzione.
// In sviluppo (npm run dev) l'editor è sempre disponibile.
// In produzione devi aprire il sito con questa stringa nell'URL.
// Funzionano TUTTE queste forme:
//   https://...netlify.app/#santa-edit   (hash)
//   https://...netlify.app/?santa-edit   (query string)
//   https://...netlify.app/santa-edit    (path)
// Cambia il valore se vuoi una chiave personale.
const EDITOR_KEY = "santa-edit";

function isEditorAllowed() {
  if (typeof window === "undefined") return false;
  if (import.meta.env.DEV) return true;
  const { hash, search, pathname } = window.location;
  return (
    hash.includes(EDITOR_KEY) ||
    search.includes(EDITOR_KEY) ||
    pathname.includes(EDITOR_KEY)
  );
}

// Curva morbida tipo "ease-in-out" cinematografico, e tempi calibrati per
// dare la sensazione di un dissolvenza pulita senza essere lenti.
const SCENE_EASE = [0.4, 0, 0.2, 1];
const SCENE_TRANSITION = {
  opacity: { duration: 1.1, ease: SCENE_EASE },
  filter: { duration: 1.1, ease: SCENE_EASE },
  scale: { duration: 1.4, ease: SCENE_EASE },
};

/**
 * Hook: true quando lo schermo è in formato verticale (telefono in piedi,
 * tablet stretto, ecc.). Si aggiorna in tempo reale se l'utente ruota.
 */
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(orientation: portrait), (max-width: 767px)").matches;
  });
  useEffect(() => {
    const mql = window.matchMedia("(orientation: portrait), (max-width: 767px)");
    const onChange = (e) => setIsMobile(e.matches);
    mql.addEventListener?.("change", onChange);
    return () => mql.removeEventListener?.("change", onChange);
  }, []);
  return isMobile;
}

// Cache "fire-and-forget" per i preload delle scene: evita di rilanciare la
// stessa richiesta più volte.
const preloadedScenes = new Set();
function preloadScene(url) {
  if (!url || preloadedScenes.has(url) || typeof window === "undefined") return;
  preloadedScenes.add(url);
  const img = new Image();
  img.decoding = "async";
  img.src = url;
}

function getProductFocusImage(scene) {
  const product = products[scene.productId];
  if (!product) return "";
  const images = productImages(product);
  if (!images.length) return "";
  const idx = Math.max(0, (scene.productImageIndex ?? 1) - 1);
  return images[idx] ?? images[0];
}

export function Stage({
  scenes,
  sceneIndex,
  onChangeScene,
  onOpenProduct,
  onOpenOrnament,
  sceneNavLocked = false,
  autoAdvance = false,
}) {
  const t = useT();
  const scene = scenes[sceneIndex];
  const localizedScene = useLocalizedScene(scene);
  const isProductFocus = scene.type === "productFocus";
  const isOrnamentGallery = scene.type === "ornamentGallery";
  const focusProduct = isProductFocus ? products[scene.productId] : null;
  const focusImage = isProductFocus ? getProductFocusImage(scene) : "";
  const sceneCount = scenes.length;
  const detectedMobile = useIsMobile();
  const imgRef = useRef(null);
  const autoAdvanceTimer = useRef(null);
  const autoAdvanceEpoch = useRef(0);
  const editorAllowed = isEditorAllowed();
  const [editor, setEditor] = useState(() => editorAllowed);
  const [lastClick, setLastClick] = useState(null);
  // override manuale per l'editor: "auto" segue il device, "desktop"/"mobile"
  // forzano la variante (utile per posizionare hotspot mobile da PC)
  const [viewOverride, setViewOverride] = useState("auto");

  const isMobile =
    viewOverride === "mobile" ? true : viewOverride === "desktop" ? false : detectedMobile;
  const navPosition = isOrnamentGallery && isMobile ? "bottom-16" : "top-1/2 -translate-y-1/2";

  // sceglie immagine + hotspot in base al device, con fallback intelligente:
  // se manca la foto mobile usiamo la desktop e (di conseguenza) i suoi hotspot
  const useMobileVariant = !isProductFocus && isMobile && Boolean(scene.imageMobile);
  const currentImage = isProductFocus ? "" : useMobileVariant ? scene.imageMobile : scene.image;
  const currentHotspots =
    isProductFocus
      ? []
      : useMobileVariant && scene.hotspotsMobile
        ? scene.hotspotsMobile
        : scene.hotspots;
  const usingMobileSet = useMobileVariant && Boolean(scene.hotspotsMobile);
  const currentVideo =
    isProductFocus ? undefined : isMobile && scene.videoMobile ? scene.videoMobile : scene.video;

  // Precarica la scena precedente e la successiva (sia desktop sia mobile)
  // appena entriamo su una scena: navigare avanti/indietro è istantaneo.
  useEffect(() => {
    const nextIdx = (sceneIndex + 1) % sceneCount;
    const prevIdx = (sceneIndex - 1 + sceneCount) % sceneCount;
    for (const idx of [nextIdx, prevIdx]) {
      const s = scenes[idx];
      if (!s) continue;
      if (s.type === "productFocus") {
        preloadScene(getProductFocusImage(s));
        continue;
      }
      preloadScene(s.image);
      if (s.imageMobile) preloadScene(s.imageMobile);
    }
  }, [scenes, sceneIndex, sceneCount]);

  // Memoria delle scene il cui video è già stato visto in questa sessione:
  // quando l'utente torna su una scena già "vissuta", l'intro non riparte.
  // È volutamente in-memory: se ricarica la pagina, il video torna a partire.
  const [playedVideos, setPlayedVideos] = useState(() => new Set());
  const hasVideo = !isProductFocus && Boolean(currentVideo?.src);

  // Quando la scena ha un video DA RIPRODURRE, gli hotspot sono nascosti
  // finché il video non finisce. Altrimenti (scena senza video o video già
  // visto in una visita precedente) sono subito visibili.
  const [hotspotsReady, setHotspotsReady] = useState(
    !hasVideo || playedVideos.has(scene.id),
  );
  useEffect(() => {
    setHotspotsReady(!hasVideo || playedVideos.has(scene.id));
    // intenzionalmente NON ascolto playedVideos: lo aggiorniamo noi via
    // onVideoEnded e nello stesso momento mettiamo hotspotsReady=true.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene.id, useMobileVariant, hasVideo]);

  function clearAutoAdvanceTimer() {
    if (autoAdvanceTimer.current != null) {
      window.clearTimeout(autoAdvanceTimer.current);
      autoAdvanceTimer.current = null;
    }
  }

  // Un solo timeout per scena: si resetta a ogni cambio (manuale o automatico).
  useEffect(() => {
    clearAutoAdvanceTimer();
    if (!autoAdvance || sceneNavLocked || sceneCount <= 1) return undefined;
    const epoch = autoAdvanceEpoch.current;
    autoAdvanceTimer.current = window.setTimeout(() => {
      autoAdvanceTimer.current = null;
      if (autoAdvanceEpoch.current !== epoch) return;
      onChangeScene((i) => (i + 1) % sceneCount);
    }, AUTO_ADVANCE_MS);
    return clearAutoAdvanceTimer;
  }, [autoAdvance, sceneNavLocked, sceneIndex, sceneCount, onChangeScene]);

  useEffect(() => {
    function onKey(e) {
      const target = e.target;
      const isFormField =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if (isFormField) return;

      // Toggle editor: ?, /, oppure tasto E (più affidabile su tastiera italiana).
      // In produzione richiede la chiave segreta nell'URL (vedi EDITOR_KEY).
      if (e.key === "?" || (e.code === "Slash" && e.shiftKey) || e.key === "e" || e.key === "E") {
        if (!editorAllowed) return;
        e.preventDefault();
        setEditor((v) => !v);
        return;
      }
      if (sceneNavLocked) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1, true);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1, true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sceneIndex, sceneCount, onChangeScene, editorAllowed, sceneNavLocked]);

  function handleStageClick(e) {
    if (!editor || !imgRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setLastClick({ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 });
  }

  function go(delta, fromUser = false) {
    if (fromUser) {
      clearAutoAdvanceTimer();
      autoAdvanceEpoch.current += 1;
    }
    onChangeScene((sceneIndex + delta + sceneCount) % sceneCount);
  }

  return (
    <div
      className={`absolute inset-0 bg-stone-950 ${isOrnamentGallery ? "overflow-clip" : "overflow-hidden"}`}
      onClick={handleStageClick}
    >
      <AnimatePresence initial={false}>
        <SceneLayer
          key={`${scene.id}-${isMobile ? "m" : "d"}`}
          drag={sceneCount > 1 && !isOrnamentGallery ? "x" : false}
          onDragEnd={(_, info) => {
            if (info.offset.x < -SWIPE_THRESHOLD) go(1, true);
            else if (info.offset.x > SWIPE_THRESHOLD) go(-1, true);
          }}
        >
          <div ref={imgRef} className="relative h-full w-full select-none">
            {isOrnamentGallery ? (
              <OrnamentGallery scene={localizedScene} onOpen={onOpenOrnament} mobile={useMobileVariant} />
            ) : isProductFocus && focusProduct ? (
              <ProductFocusSlide
                scene={localizedScene}
                product={focusProduct}
                imageUrl={focusImage}
                onOpen={onOpenProduct}
              />
            ) : (
              <>
                <SceneMedia
                  scene={localizedScene}
                  currentImage={currentImage}
                  currentVideo={currentVideo}
                  playedVideos={playedVideos}
                  onVideoEnded={() => {
                    setHotspotsReady(true);
                    setPlayedVideos((prev) => {
                      if (prev.has(scene.id)) return prev;
                      const next = new Set(prev);
                      next.add(scene.id);
                      return next;
                    });
                  }}
                />

                <motion.div
                  className="absolute inset-0"
                  initial={false}
                  animate={{ opacity: hotspotsReady ? 1 : 0 }}
                  transition={{ duration: 0.7, ease: SCENE_EASE }}
                  style={{ pointerEvents: hotspotsReady ? "auto" : "none" }}
                >
                  {currentHotspots.map((h, i) => (
                    <Hotspot
                      key={`${scene.id}-${h.productId}-${i}`}
                      hotspot={h}
                      product={products[h.productId]}
                      onOpen={onOpenProduct}
                    />
                  ))}
                </motion.div>
              </>
            )}

            {/* leggero gradient per leggibilità header/footer */}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/35 to-transparent" />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/40 to-transparent" />

            {!isProductFocus && !isOrnamentGallery && (
              <HotspotEditor
                enabled={editor && editorAllowed}
                sceneId={scene.id}
                lastClick={lastClick}
                products={products}
                isMobile={isMobile}
                targetField={isMobile ? "hotspotsMobile" : "hotspots"}
                usingMobileSet={usingMobileSet}
                viewOverride={viewOverride}
                onChangeViewOverride={setViewOverride}
              />
            )}
          </div>
        </SceneLayer>
      </AnimatePresence>

      {sceneCount > 1 && (
        <>
          <button
            type="button"
            aria-label={t.ui.prevScene}
            onClick={() => go(-1, true)}
            className={`scene-nav-btn absolute left-3 z-30 sm:left-6 ${navPosition}`}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            aria-label={t.ui.nextScene}
            onClick={() => go(1, true)}
            className={`scene-nav-btn absolute right-3 z-30 sm:right-6 ${navPosition}`}
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}
    </div>
  );
}

/**
 * Singola "scena" animata. Estratta in un sotto-componente per poter usare
 * useIsPresent: quando l'elemento sta uscendo (durante il crossfade) i click
 * non devono più passare ai suoi hotspot.
 */
function SceneLayer({ children, drag, onDragEnd }) {
  const present = useIsPresent();
  return (
    <motion.div
      className="absolute inset-0 will-change-[opacity,filter,transform]"
      style={{ pointerEvents: present ? "auto" : "none" }}
      initial={{ opacity: 0, filter: "blur(10px)", scale: 1.015 }}
      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      exit={{ opacity: 0, filter: "blur(8px)", scale: 1.005 }}
      transition={SCENE_TRANSITION}
      drag={drag}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.18}
      onDragEnd={onDragEnd}
    >
      {children}
    </motion.div>
  );
}

/**
 * Sfondo della scena: <img> statica + (opzionale) <video> intro sovrapposto.
 *
 * Regola d'oro: il <video> NON viene mai smontato durante la riproduzione/fine.
 * Resta in pausa sull'ultimo frame finche' la SceneLayer non viene smontata
 * dall'AnimatePresence (cambio scena), che gestisce gia' un crossfade morbido.
 * Cosi' al termine del video non c'e' nessun "buco" di un frame nero fra video
 * e immagine statica.
 *
 * Decisione presa AL MOUNT: se la scena ha un video da riprodurre, lo
 * renderizziamo subito (con autoplay) e teniamo l'immagine statica nascosta.
 * Quando il video finisce reveliamo l'immagine (che combacia al pixel con
 * l'ultimo frame: nessun salto visivo). Se invece la scena e' gia' stata
 * "vissuta" in questa sessione, il <video> non viene proprio renderizzato e
 * si vede solo l'immagine statica.
 */
function SceneMedia({ scene, currentImage, currentVideo, playedVideos, onVideoEnded }) {
  const hasVideo = Boolean(currentVideo?.src);
  // Catturato una sola volta al mount: e' first-visit per questa scena?
  // Non cambia finche' SceneLayer non rimonta (cambio scena/dispositivo).
  const [showVideo] = useState(() => hasVideo && !playedVideos.has(scene.id));
  const [videoEndedThisVisit, setVideoEndedThisVisit] = useState(false);
  const imgHidden = showVideo && !videoEndedThisVisit;

  return (
    <>
      <img
        src={currentImage}
        alt={scene.alt}
        draggable={false}
        fetchpriority="high"
        decoding="async"
        loading="eager"
        className={
          "absolute inset-0 h-full w-full object-cover" +
          (imgHidden ? " opacity-0" : "")
        }
      />
      {showVideo && (
        <video
          src={currentVideo.src}
          poster={currentVideo.poster}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={(e) => {
            e.currentTarget.pause();
            setVideoEndedThisVisit(true);
            onVideoEnded();
          }}
          className={
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700" +
            (videoEndedThisVisit ? " pointer-events-none opacity-0" : " opacity-100")
          }
        />
      )}
    </>
  );
}

/**
 * Scena intermedia: prodotto a tutto schermo, cliccabile per aprire il modal.
 * Immagine in cover con lento pan/zoom (effetto inquadratura premium).
 */
function ProductFocusSlide({ scene, product, imageUrl, onOpen }) {
  const t = useT();
  const localized = useLocalizedProduct(product);
  const isSold = product.sold === true;
  const isContain = scene.fit === "contain";

  useEffect(() => {
    if (imageUrl) preloadScene(imageUrl);
  }, [imageUrl]);

  return (
    <>
      <div aria-hidden className="absolute inset-0 bg-[#14110f]" />
      {isContain && imageUrl && (
        <img
          src={imageUrl}
          alt=""
          aria-hidden
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-2xl brightness-95"
        />
      )}
      <button
        type="button"
        onClick={() => onOpen(product)}
        aria-label={`${t.ui.openProductCard} ${product.title}${isSold ? ` (${t.modal.sold})` : ""}`}
        className="absolute inset-0 overflow-hidden"
      >
        {imageUrl ? (
          <motion.div
            className="absolute inset-0 will-change-transform"
            initial={{ opacity: 0, scale: isContain ? 1.02 : 1.05, x: isContain ? "0%" : "-1.5%" }}
            animate={
              isContain
                ? { opacity: 1, scale: [1.0, 1.035, 1.0] }
                : {
                    opacity: 1,
                    scale: [1.06, 1.14, 1.06],
                    x: ["-2.8%", "2.8%", "-2.8%"],
                  }
            }
            transition={{
              opacity: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 24, ease: "easeInOut", repeat: Infinity, times: [0, 0.5, 1] },
              x: { duration: 24, ease: "easeInOut", repeat: Infinity, times: [0, 0.5, 1] },
            }}
          >
            <img
              src={imageUrl}
              alt={scene.alt}
              draggable={false}
              decoding="async"
              loading="eager"
              className={
                isContain
                  ? "absolute inset-0 h-full w-full object-contain px-4 py-16 sm:py-12"
                  : "absolute inset-0 h-full w-full object-cover object-center"
              }
            />
          </motion.div>
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-stone-400">
              {t.modal.photosComingSoon}
            </span>
          </div>
        )}
      </button>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/75 via-black/35 to-transparent sm:h-56"
      />
      <div className="pointer-events-none absolute bottom-24 left-1/2 z-10 max-w-[90vw] -translate-x-1/2 text-center sm:bottom-28">
        <p className="font-serif text-2xl tracking-[-0.02em] text-stone-50 sm:text-3xl">{product.title}</p>
        <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.28em] text-stone-300/90">
          {isSold ? t.modal.sold : localized.price} · {t.ui.openProductCard}
        </p>
      </div>
    </>
  );
}
