import React, { useEffect, useMemo, useState } from "react";


export default function App() {
  const [step, setStep] = useState("ask"); // "ask" | "yay"
  const [noCount, setNoCount] = useState(0);
  const [shake, setShake] = useState(false);
  const [userImage, setUserImage] = useState(null);


  const noPhrases = useMemo(
    () => [
      "No",
      "Are you sure?",
      "Really sure?",
      "Think again 😳",
      "Please reconsider 🥺",
      "Don’t do this to me 😭",
      "I’ll be sad…",
      "Very sad…",
      "Okay, last chance 😶",
      "You’re breaking my heart 💔",
      "Still no? 🥲",
      "Be my Valentine? 🥹",
    ],
    []
  );

  const noText = noPhrases[Math.min(noCount, noPhrases.length - 1)];

  // Yes grows; No shrinks
  const yesScale = Math.min(1 + noCount * 0.22, 2.8);
  const noScale = Math.max(1 - noCount * 0.12, 0.45);

  // A bit of movement for the "No" button (feels more viral)
  const noOffsetY = Math.min(noCount * 6, 36);

  const onClickNo = () => {
    setNoCount((c) => c + 1);
    setShake(true);
  };

  const onClickYes = () => {
    setStep("yay");
  };

  useEffect(() => {
    if (!shake) return;
    const t = setTimeout(() => setShake(false), 420);
    return () => clearTimeout(t);
  }, [shake]);

  return (
    <div style={styles.page}>
      <style>{keyframesCss}</style>
      <BackgroundGlow />
      <HeartsOverlay active={step === "ask"} intensity={Math.min(12, 5 + noCount)} />

      {step === "ask" ? (
        <div style={styles.center}>
          <div style={{ ...styles.card, ...(shake ? styles.cardShake : null) }}>
            <div style={styles.badge}>💌 Valentine’s Question</div>

            <h1 style={styles.title}>Will you be my Valentine?</h1>
            <p style={styles.subtitle}>
              {noCount === 0
                ? "Choose wisely 😌"
                : "The more you press “No”, the bigger “Yes” becomes."}
            </p>

            <div style={styles.buttonRow}>
              <button
                onClick={onClickYes}
                style={{
                  ...styles.yesBtn,
                  transform: `scale(${yesScale})`,
                }}
              >
                Yes 💖
              </button>

              <button
                onClick={onClickNo}
                style={{
                  ...styles.noBtn,
                  transform: `translateY(${noOffsetY}px) scale(${noScale})`,
                  opacity: Math.max(0.55, 1 - noCount * 0.06),
                }}
              >
                {noText}
              </button>
            </div>

            <div style={styles.hint}>
              {noCount >= 2 && (
                <span>Tip: keep pressing “No” and “Yes” will keep growing 😈</span>
              )}
            </div>

          </div>

          <div style={styles.footer}>
            <span style={styles.footerDot}>✨</span>
            <span>Built with React</span>
            <span style={styles.footerDot}>✨</span>
          </div>
        </div>
      ) : (
        <YayScreen
          onRestart={() => {
            setStep("ask");
            setNoCount(0);
          }}
        />
      )}
    </div>
  );
}

function YayScreen({ onRestart }) {
  const [images, setImages] = useState([
    "/default.jpg", // initial full-size image
  ]);

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file.");
      return;
    }

    const url = URL.createObjectURL(file);
    setImages((prev) => [...prev, url]);
  };

  const isSingle = images.length === 1;

  return (
    <div style={styles.center}>
      <div style={{ ...styles.card, ...styles.yayCard }}>
        <div style={styles.bigHeart}>💘</div>

        <h1 style={{ ...styles.title, marginBottom: 6 }}>YAY!!!</h1>
        <p style={{ ...styles.subtitle, marginBottom: 14 }}>
          You said YES 🥰
          <br />
          Save your memories here.
        </p>

        {/* Dynamic image area */}
        <div
          style={{
            ...(isSingle ? styles.singleImageWrap : styles.gallery),
          }}
        >
          {images.map((src, index) => (
            <div
              key={index}
              style={isSingle ? styles.singleImageItem : styles.galleryItem}
            >
              <img
                src={src}
                alt={`memory-${index}`}
                style={isSingle ? styles.singleImage : styles.galleryImage}
              />
            </div>
          ))}
        </div>

        {/* Upload more */}
        <label style={styles.uploadMore}>
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            style={{ display: "none" }}
          />
          ➕ Upload another photo
        </label>

        <div style={{ marginTop: 18 }}>
          <button onClick={onRestart} style={styles.secondaryBtn}>
            Play again
          </button>
        </div>
      </div>

      <HeartsOverlay active intensity={14} />
    </div>
  );
}





function BackgroundGlow() {
  return (
    <>
      <div style={styles.glow1} />
      <div style={styles.glow2} />
    </>
  );
}

function HeartsOverlay({ active, intensity = 8 }) {
  const hearts = useMemo(() => {
    const n = Math.max(6, Math.min(18, intensity));
    return new Array(n).fill(0).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2.2,
      duration: 4.8 + Math.random() * 3.4,
      size: 14 + Math.random() * 22,
      opacity: 0.25 + Math.random() * 0.35,
      rotate: -20 + Math.random() * 40,
      emoji: Math.random() > 0.35 ? "💗" : "💞",
    }));
  }, [intensity]);

  if (!active) return null;

  return (
    <div style={styles.heartsLayer}>
      {hearts.map((h) => (
        <span
          key={h.id}
          style={{
            position: "absolute",
            left: `${h.left}%`,
            top: "-10%",
            fontSize: h.size,
            opacity: h.opacity,
            transform: `rotate(${h.rotate}deg)`,
            animation: `fall ${h.duration}s linear ${h.delay}s infinite`,
            filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.18))",
            userSelect: "none",
            pointerEvents: "none",
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}

const keyframesCss = `
@keyframes fall {
  0%   { transform: translateY(0) translateX(0) rotate(0deg); }
  30%  { transform: translateY(35vh) translateX(12px) rotate(10deg); }
  60%  { transform: translateY(70vh) translateX(-10px) rotate(-10deg); }
  100% { transform: translateY(115vh) translateX(6px) rotate(6deg); }
}
@keyframes pop {
  0%   { transform: scale(1); }
  40%  { transform: scale(1.03); }
  100% { transform: scale(1); }
}
@keyframes shake {
  0% { transform: translateX(0); }
  25% { transform: translateX(-6px); }
  50% { transform: translateX(6px); }
  75% { transform: translateX(-4px); }
  100% { transform: translateX(0); }
}
`;

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    position: "relative",
    overflow: "hidden",
    background:
      "radial-gradient(1200px 600px at 20% 20%, rgba(255, 135, 189, 0.45), transparent 60%)," +
      "radial-gradient(900px 500px at 85% 15%, rgba(255, 211, 105, 0.35), transparent 55%)," +
      "radial-gradient(1000px 700px at 60% 90%, rgba(141, 120, 255, 0.35), transparent 60%)," +
      "linear-gradient(135deg, #120016 0%, #16002a 35%, #07112b 100%)",
    color: "white",
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial, "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji"',
  },

  center: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
    padding: "36px 16px",
    position: "relative",
    zIndex: 2,
  },

  card: {
    width: "min(560px, 92vw)",
    borderRadius: 22,
    padding: "26px 22px",
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.14)",
    boxShadow: "0 24px 80px rgba(0,0,0,0.45)",
    backdropFilter: "blur(14px)",
    animation: "pop 2.6s ease-in-out infinite",
  },

  cardShake: {
    animation: "shake 0.42s ease-in-out",
  },

  yayCard: {
    textAlign: "center",
    padding: "30px 22px",
  },

  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "8px 12px",
    borderRadius: 999,
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.14)",
    fontSize: 12,
    letterSpacing: 0.4,
    color: "rgba(255,255,255,0.88)",
    marginBottom: 14,
  },

  title: {
    margin: "6px 0 8px",
    fontSize: 34,
    lineHeight: 1.15,
    letterSpacing: -0.6,
    textShadow: "0 14px 40px rgba(0,0,0,0.35)",
  },

  subtitle: {
    margin: 0,
    fontSize: 14.5,
    lineHeight: 1.55,
    color: "rgba(255,255,255,0.80)",
  },

  buttonRow: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 14,
    marginTop: 22,
    marginBottom: 10,
    minHeight: 86,
    flexWrap: "wrap",
  },

  yesBtn: {
    cursor: "pointer",
    border: "none",
    borderRadius: 16,
    padding: "14px 18px",
    fontSize: 18,
    fontWeight: 800,
    letterSpacing: 0.2,
    color: "#1a0012",
    background:
      "linear-gradient(135deg, rgba(255, 223, 241, 1) 0%, rgba(255, 143, 199, 1) 55%, rgba(255, 214, 120, 1) 100%)",
    boxShadow: "0 18px 48px rgba(255, 113, 186, 0.35)",
    transition: "transform 180ms ease",
    transformOrigin: "center",
  },

  noBtn: {
    cursor: "pointer",
    borderRadius: 16,
    padding: "14px 16px",
    fontSize: 15,
    fontWeight: 750,
    color: "rgba(255,255,255,0.92)",
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.18)",
    boxShadow: "0 12px 32px rgba(0,0,0,0.30)",
    transition: "transform 180ms ease, opacity 180ms ease",
    transformOrigin: "center",
  },

  hint: {
    marginTop: 10,
    fontSize: 12.5,
    color: "rgba(255,255,255,0.72)",
  },

  footer: {
    marginTop: 18,
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontSize: 12,
    color: "rgba(255,255,255,0.65)",
  },

  footerDot: {
    opacity: 0.85,
  },

  bigHeart: {
    fontSize: 54,
    marginBottom: 8,
    filter: "drop-shadow(0 18px 40px rgba(255, 115, 190, 0.35))",
  },

  secondaryBtn: {
    cursor: "pointer",
    padding: "12px 16px",
    borderRadius: 14,
    background: "rgba(0,0,0,0.22)",
    border: "1px solid rgba(255,255,255,0.18)",
    color: "rgba(255,255,255,0.90)",
    fontWeight: 750,
  },

  heartsLayer: {
    position: "absolute",
    inset: 0,
    overflow: "hidden",
    pointerEvents: "none",
    zIndex: 1,
  },

  glow1: {
    position: "absolute",
    width: 520,
    height: 520,
    left: -180,
    top: -160,
    background: "radial-gradient(circle, rgba(255,120,190,0.35), transparent 65%)",
    filter: "blur(10px)",
    zIndex: 0,
  },

  glow2: {
    position: "absolute",
    width: 560,
    height: 560,
    right: -220,
    bottom: -220,
    background: "radial-gradient(circle, rgba(120,160,255,0.35), transparent 65%)",
    filter: "blur(10px)",
    zIndex: 0,
  },

    /* ===== Single image (initial full-size state) ===== */
  singleImageWrap: {
    width: "100%",
    marginBottom: 14,
  },

  singleImageItem: {
    width: "100%",
    height: 320,
    borderRadius: 18,
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.18)",
    background: "rgba(255,255,255,0.08)",
    boxShadow: "0 18px 60px rgba(0,0,0,0.45)",
  },

  singleImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },

  /* ===== Gallery (after multiple uploads) ===== */
  gallery: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
    gap: 10,
    marginBottom: 14,
  },

  galleryItem: {
    borderRadius: 14,
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.18)",
    background: "rgba(255,255,255,0.08)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
  },

  galleryImage: {
    width: "100%",
    height: 120,
    objectFit: "cover",
    display: "block",
  },

  /* ===== Upload area ===== */
  uploadMore: {
    display: "inline-block",
    marginTop: 8,
    padding: "10px 14px",
    borderRadius: 14,
    background: "rgba(255,255,255,0.10)",
    border: "1px dashed rgba(255,255,255,0.25)",
    cursor: "pointer",
    fontSize: 13.5,
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
  },

  /* ===== Optional: upload placeholder (if you still use it elsewhere) ===== */
  uploadBox: {
    width: "100%",
    height: 260,
    margin: "0 auto 14px",
    borderRadius: 18,
    border: "2px dashed rgba(255,255,255,0.25)",
    background: "rgba(255,255,255,0.06)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    overflow: "hidden",
    boxShadow: "0 18px 60px rgba(0,0,0,0.35)",
  },

  uploadPlaceholder: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
  },

  uploadedPhoto: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },




};
