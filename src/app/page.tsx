"use client";

import { useEffect, useRef, useState } from "react";

type Flower = {
  id: "lily" | "sunflower";
  name: string;
  note: string;
  src: string;
};

const FLOWERS: Flower[] = [
  {
    id: "lily",
    name: "Lily",
    note: "Soft petals, quiet pink, a little bit of grace.",
    src: "/lily.html",
  },
  {
    id: "sunflower",
    name: "Sunflower",
    note: "Golden rays, warm heart, always facing the light.",
    src: "/sunflower.html",
  },
];

export default function Home() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [modal, setModal] = useState<"hidden" | "choose" | "view">("hidden");
  const [selected, setSelected] = useState<Flower | null>(null);
  const timerRef = useRef<number | null>(null);

  const openEnvelope = () => {
    if (envelopeOpen) return;
    setEnvelopeOpen(true);
    timerRef.current = window.setTimeout(() => {
      setModal("choose");
    }, 900);
  };

  const closeModal = () => {
    setModal("hidden");
    setSelected(null);
    setEnvelopeOpen(false);
  };

  const pickFlower = (flower: Flower) => {
    setSelected(flower);
    setModal("view");
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (modal === "hidden") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal]);

  return (
    <main className="page">
      <p className="eyebrow">A little note for you</p>
      <h1 className="headline">
        Something is <em>blooming.</em>
      </h1>
      <p className="sub">
        A small surprise, wrapped with care. Something inside is waiting for
        you.
      </p>

      <div className="stage">
        <button
          type="button"
          className={`envelope ${envelopeOpen ? "is-open" : ""}`}
          onClick={openEnvelope}
          aria-label={envelopeOpen ? "Envelope opened" : "Open the envelope"}
          aria-expanded={envelopeOpen}
        >
          <div className="env-back" />

          <div className="env-letter" aria-hidden="true">
            <span className="letter-top">Just for you</span>
            <div className="letter-main">
              For a softer <span>afternoon</span>
            </div>
            <div className="letter-rule" />
            <span className="letter-sub">a little pause, made with care</span>
          </div>

          <div className="env-front">
            <div className="env-bottom" />
          </div>

          <div className="env-flap">
            <div className="env-flap-shape" />
          </div>

          <div className="seal" aria-hidden="true">
            <span>✦</span>
          </div>
        </button>

        <p className={`stage-hint ${envelopeOpen ? "gone" : ""}`}>
          Click to open
        </p>
      </div>

      <div
        className={`overlay ${modal === "choose" ? "show" : ""}`}
        aria-hidden={modal !== "choose"}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="modal" role="dialog" aria-modal="true" aria-label="Pick a little something">
          <button type="button" className="modal-close" onClick={closeModal} aria-label="Close">
            ×
          </button>
          <span className="modal-eyebrow">The envelope reveals</span>
          <h2 className="modal-title">
            Pick a little <em>something</em>
          </h2>
          <p className="modal-sub">
            A small pause for a long day. Open one, take a breath, and
            remember — everything opens in its own time.
          </p>

          <div className="choices">
            {FLOWERS.map((flower, i) => (
              <button
                type="button"
                key={flower.id}
                className="choice"
                onClick={() => pickFlower(flower)}
                aria-label="Open this one"
              >
                <div className="choice-preview">
                  <div className="choice-cover" aria-hidden="true">
                    <span className="choice-cover-mark">✦</span>
                    <span className="choice-cover-label">A secret bloom</span>
                  </div>
                </div>
                <div className="choice-body">
                  <span className="choice-cta">Open</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`overlay ${modal === "view" ? "show" : ""}`}
        aria-hidden={modal !== "view"}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="viewer" role="dialog" aria-modal="true" aria-label={selected ? selected.name : "Flower"}>
          <div className="viewer-bar">
            <span className="viewer-name">{selected?.name ?? ""}</span>
            <button type="button" className="viewer-close" onClick={closeModal}>
              Close
            </button>
          </div>
          {selected && modal === "view" && (
            <iframe className="viewer-frame" src={selected.src} title={selected.name} />
          )}
        </div>
      </div>
    </main>
  );
}
