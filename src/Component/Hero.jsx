
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const CONFIG = {
  name: "Ibaad Bhai",
  date: "28 DECEMBER 2026",
  subtitle: "A little older, a lot more awesome!",
};

const colors = {
  red: "#E9675D",
  yellow: "#E9B84C",
  blue: "#559CC5",
  green: "#76A77C",
  purple: "#9C83B8",
  dark: "#49382E",
};

function BirthdayArtwork({ onComplete }) {
  const svgRef = useRef(null);
  const pencilRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    const pencil = pencilRef.current;

    if (!svg || !pencil) return;

    const paths = [...svg.querySelectorAll(".sketch-line")];
    const fills = [...svg.querySelectorAll(".sketch-color")];

    paths.forEach((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
    });

    gsap.set(pencil, { opacity: 1 });

    const tl = gsap.timeline({
      delay: 0.3,
      onComplete: () => {
        gsap.to(pencil, { opacity: 0, duration: 0.3 });
        onComplete?.();
      },
    });

    paths.forEach((path, index) => {
      const length = path.getTotalLength();

      tl.to(
        path,
        {
          strokeDashoffset: 0,
          duration: Math.max(0.35, length / 220),
          ease: "none",
          onUpdate: () => {
            const offset = Number(
              gsap.getProperty(path, "strokeDashoffset")
            );

            const point = path.getPointAtLength(length - offset);
            const matrix = path.getScreenCTM();

            if (!matrix) return;

            const screenPoint = svg.createSVGPoint();
            screenPoint.x = point.x;
            screenPoint.y = point.y;

            const position = screenPoint.matrixTransform(matrix);
            const rect = svg.getBoundingClientRect();

            gsap.set(pencil, {
              x: position.x - rect.left,
              y: position.y - rect.top,
              rotation: -35,
            });
          },
        },
        index * 0.07
      );
    });

    tl.to(
      fills,
      {
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
      },
      "-=2"
    );

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div className="drawing-wrapper">
      <svg
        ref={svgRef}
        className="birthday-drawing"
        viewBox="0 0 700 440"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path className="sketch-line" stroke={colors.red} d="M125 140 C70 130 70 65 115 45 C165 25 190 85 155 120 Q140 135 125 140Z" />
        <path className="sketch-line" stroke={colors.red} d="M125 140 Q100 180 120 205 Q135 225 115 250" />
        <path className="sketch-color" stroke={colors.red} d="M100 60 Q85 100 120 125 M120 50 Q105 100 135 125 M140 55 Q125 100 150 120" />

        <path className="sketch-line" stroke={colors.blue} d="M570 140 C520 125 520 65 560 45 C610 20 645 80 610 120 Q590 135 570 140Z" />
        <path className="sketch-line" stroke={colors.blue} d="M570 140 Q590 180 570 210 Q560 230 580 250" />
        <path className="sketch-color" stroke={colors.blue} d="M550 60 Q535 100 570 125 M570 50 Q555 100 585 125 M590 55 Q575 100 600 120" />

        <path className="sketch-line" stroke={colors.blue} d="M290 230 L290 170 M350 230 L350 160 M410 230 L410 170" />
        <path className="sketch-line" stroke={colors.yellow} d="M280 160 Q290 135 300 160 Q290 180 280 160Z M340 150 Q350 120 360 150 Q350 170 340 150Z M400 160 Q410 135 420 160 Q410 180 400 160Z" />

        <path className="sketch-line" stroke={colors.dark} d="M220 240 Q350 205 480 240 L465 300 Q350 335 235 300Z" />
        <path className="sketch-line" stroke={colors.dark} d="M220 240 Q350 275 480 240" />
        <path className="sketch-line" stroke={colors.dark} d="M235 300 Q350 335 465 300 L455 365 Q350 400 245 365Z" />

        <path className="sketch-line" stroke={colors.red} d="M230 275 Q250 295 270 280 Q290 305 310 290 Q330 315 350 295 Q375 315 395 290 Q420 305 440 280 Q455 290 470 275" />
        <path className="sketch-line" stroke={colors.yellow} d="M250 340 Q350 370 450 340" />

        <path className="sketch-color" stroke="#F4B8A5" d="M245 250 Q350 280 455 250 M245 260 Q350 290 455 260" />
        <path className="sketch-color" stroke="#EBAA9A" d="M255 320 Q350 345 445 320" />
        <path className="sketch-color" stroke="#E9B84C" d="M260 350 Q350 380 440 350" />

        <path className="sketch-line" stroke={colors.yellow} d="M190 210 L200 230 L220 235 L200 245 L190 265 L180 245 L160 235 L180 230Z" />
        <path className="sketch-color" stroke={colors.yellow} d="M185 220 L195 240 M175 235 L200 240" />

        <path className="sketch-line" stroke={colors.purple} d="M510 210 L520 230 L540 235 L520 245 L510 265 L500 245 L480 235 L500 230Z" />
        <path className="sketch-color" stroke={colors.purple} d="M505 220 L515 240 M495 235 L520 240" />

        <path className="sketch-line" stroke={colors.green} d="M220 100 L220 130 M205 115 L235 115 M480 100 L480 130 M465 115 L495 115" />
        <path className="sketch-line" stroke={colors.red} d="M350 80 L350 105 M338 92 L362 92" />
        <path className="sketch-line" stroke={colors.blue} d="M170 310 L180 320 M180 310 L170 320 M520 310 L530 320 M530 310 L520 320" />

        <path className="sketch-line" stroke={colors.red} d="M300 90 C280 65 250 90 300 125 C350 90 320 65 300 90Z" />
        <path className="sketch-color" stroke={colors.red} d="M300 100 Q290 90 280 92 M305 108 Q320 95 318 90" />
      </svg>

      <div className="moving-pencil" ref={pencilRef}>
        <div className="pencil-body" />
        <div className="pencil-tip" />
      </div>
    </div>
  );
}

function HandwrittenName({ name, onComplete }) {
  const textRef = useRef(null);
  const pencilRef = useRef(null);

  useEffect(() => {
    const text = textRef.current;
    const pencil = pencilRef.current;

    if (!text || !pencil) return;

    const length = text.getComputedTextLength();

    text.style.strokeDasharray = length;
    text.style.strokeDashoffset = length;

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(pencil, { opacity: 0, duration: 0.3 });
        onComplete?.();
      },
    });

    tl.set(pencil, { opacity: 1 })
      .to(text, {
        strokeDashoffset: 0,
        duration: 3.5,
        ease: "none",
        onUpdate: () => {
          const progress =
            1 -
            Number(gsap.getProperty(text, "strokeDashoffset")) / length;

          const x = 50 + length * progress;

          gsap.set(pencil, {
            x,
            y: 0,
            rotation: -35,
          });
        },
      })
      .to(text, { fillOpacity: 1, duration: 0.5 });

    return () => tl.kill();
  }, [name, onComplete]);

  return (
    <div className="handwriting-container">
      <span className="name-intro">The one and only</span>

      <div className="name-svg-wrap">
        <svg
          viewBox="0 0 650 125"
          className="name-svg"
          preserveAspectRatio="xMidYMid meet"
        >
          <text
            ref={textRef}
            x="50%"
            y="88"
            textAnchor="middle"
            className="handwritten-name"
          >
            {name}
          </text>
        </svg>

        <div className="name-pencil" ref={pencilRef}>
          <div className="name-pencil-body" />
          <div className="name-pencil-tip" />
        </div>
      </div>
    </div>
  );
}

function Confetti({ active }) {
  if (!active) return null;

  return (
    <div className="confetti-layer">
      {Array.from({ length: 75 }).map((_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 47) % 100}%`,
            animationDelay: `${(i % 12) * 0.12}s`,
            background: [
              colors.red,
              colors.yellow,
              colors.blue,
              colors.green,
              colors.purple,
            ][i % 5],
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const [drawingDone, setDrawingDone] = useState(false);
  const [nameDone, setNameDone] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        ".top-label",
        { opacity: 0, y: -15 },
        { opacity: 1, y: 0, duration: 0.7 }
      )
        .fromTo(
          ".hero-heading",
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
          }
        )
        .fromTo(
          ".little-label",
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.7 }
        )
        .fromTo(
          ".hero-subtitle",
          { opacity: 0 },
          { opacity: 1, duration: 0.8 }
        );

      gsap.to(".hero-decoration", {
        y: -15,
        rotation: 10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        stagger: 0.4,
        ease: "sine.inOut",
      });

      gsap.to(".hero-star", {
        rotation: 360,
        duration: 15,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".scroll-indicator span", {
        y: 8,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    return () => ctx.revert();
  }, []);

  const handleCelebrate = () => {
    setCelebrating(true);

    gsap.fromTo(
      ".hero-heading",
      { scale: 1 },
      {
        scale: 1.06,
        duration: 0.3,
        yoyo: true,
        repeat: 3,
      }
    );
  };

  return (
    <main className="birthday-page">
      <Confetti active={celebrating} />

      <div className="hero-background-decoration">
        <span className="hero-decoration hero-deco-one">✳</span>
        <span className="hero-decoration hero-deco-two">♡</span>
        <span className="hero-decoration hero-deco-three">✦</span>
        <span className="hero-decoration hero-deco-four">✿</span>
      </div>

      <div className="paper-sheet">
        <div className="paper-inner-border" />

        <header className="top-label">
          <span>✎ A DAY WORTH CELEBRATING</span>
          <span>{CONFIG.date}</span>
        </header>

        <section className="hero-content">
          <div className="little-label">
            <span>✦</span> TODAY THE SPOTLIGHT IS ON <span>✦</span>
          </div>

          <h1 className="hero-heading">
            It's your day,
            <br />
            <span>birthday boy!</span>
          </h1>

          <HandwrittenName
            name={CONFIG.name}
            onComplete={() => setNameDone(true)}
          />

          <p className="hero-subtitle">{CONFIG.subtitle}</p>
        </section>

        <section className="art-section">
          <BirthdayArtwork
            onComplete={() => setDrawingDone(true)}
          />

          <div className="art-caption">
            <span>✎ hand drawn with love</span>
            <span>coloured with happiness ♡</span>
          </div>
        </section>

        <div
          className={`message ${
            drawingDone && nameDone ? "message-visible" : ""
          }`}
        >
          <p>More smiles. More adventures. More unforgettable memories.</p>
        </div>

        <footer className="hero-footer">
          <span>MADE FOR A LEGEND</span>

          <button onClick={handleCelebrate}>
            {celebrating ? "HAPPY BIRTHDAY! 🎉" : "LET'S CELEBRATE"}
            <span>✦</span>
          </button>

          <span>WITH ALL THE LOVE ♡</span>
        </footer>

        <div className="scroll-indicator">
          <span>↓</span>
          <small>SCROLL TO EXPLORE</small>
        </div>
      </div>

      {celebrating && (
        <div
          className="celebration-modal"
          onClick={() => setCelebrating(false)}
        >
          <div
            className="celebration-card"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="celebration-emoji">🎂</div>
            <h2>HAPPY BIRTHDAY!</h2>
            <p>{CONFIG.name}, this one's all about you!</p>
            <span>Keep shining, keep smiling. ❤️</span>
            <small onClick={() => setCelebrating(false)}>
              Click anywhere to close
            </small>
          </div>
        </div>
      )}
    </main>
  );
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700;800&family=Patrick+Hand&display=swap');

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
}

.birthday-page {
  min-height: 100svh;
  width: 100%;
  padding: 35px;
  background: #eee5d5;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.paper-sheet {
  width: min(100%, 1500px);
  min-height: calc(100svh - 70px);
  padding: 38px 7%;
  background-color: #fffaf0;
  background-image: radial-gradient(#d9cbb0 0.6px, transparent 0.6px);
  background-size: 9px 9px;
  border: 1px solid #e5d7bf;
  box-shadow: 0 30px 90px rgba(75,54,35,.15);
  position: relative;
  overflow: hidden;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.paper-inner-border {
  position: absolute;
  inset: 13px;
  border: 1px dashed #d9cbb5;
  pointer-events: none;
  z-index: 0;
}

.top-label {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  color: #967c5c;
  font-size: 10px;
  letter-spacing: 2px;
  font-weight: 700;
  position: relative;
  z-index: 2;
}

.hero-content {
  text-align: center;
  margin: 45px auto 0;
  position: relative;
  z-index: 2;
  width: 100%;
}

.little-label {
  color: #9b8262;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 3px;
}

.little-label span {
  color: #e5aa48;
  padding: 0 8px;
}

.hero-heading {
  font-size: clamp(55px, 7.5vw, 112px);
  line-height: 1.02;
  color: #49382e;
  letter-spacing: -5px;
  margin: 25px 0 25px;
  font-weight: 800;
}

.hero-heading span {
  color: #e9675d;
  font-family: 'Caveat', cursive;
  font-size: 1.25em;
  letter-spacing: -1px;
}

.handwriting-container {
  margin: 15px auto 5px;
  text-align: center;
}

.name-intro {
  display: block;
  font-family: 'Caveat', cursive;
  font-size: 28px;
  color: #76a77c;
  transform: rotate(-4deg);
}

.name-svg-wrap {
  width: min(100%, 760px);
  margin: auto;
  position: relative;
}

.name-svg {
  width: 100%;
  display: block;
  overflow: visible;
}

.handwritten-name {
  font-family: 'Caveat', cursive;
  font-size: 105px;
  font-weight: 700;
  fill: #559cc5;
  fill-opacity: 0;
  stroke: #559cc5;
  stroke-width: 1.3px;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.name-pencil {
  position: absolute;
  top: 48%;
  left: 0;
  width: 55px;
  height: 12px;
  opacity: 0;
  pointer-events: none;
  transform-origin: 10% 50%;
  z-index: 5;
}

.name-pencil-body {
  width: 45px;
  height: 9px;
  background: linear-gradient(90deg, #e9675d, #f4bb54);
  border-radius: 2px;
  box-shadow: 0 2px 3px #b98c6a;
}

.name-pencil-tip {
  position: absolute;
  top: 0;
  right: 0;
  border-top: 5px solid transparent;
  border-bottom: 5px solid transparent;
  border-left: 12px solid #b18b65;
}

.hero-subtitle {
  font-family: 'Patrick Hand', cursive;
  font-size: 24px;
  color: #907b60;
  margin-top: 12px;
}

.art-section {
  width: min(100%, 850px);
  margin: 5px auto 0;
  position: relative;
}

.drawing-wrapper {
  position: relative;
  width: 100%;
}

.birthday-drawing {
  width: 100%;
  max-height: 410px;
  display: block;
  overflow: visible;
}

.sketch-line {
  fill: none;
  stroke-width: 3.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sketch-color {
  fill: none;
  stroke-width: 7;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
  mix-blend-mode: multiply;
}

.moving-pencil {
  position: absolute;
  width: 65px;
  height: 12px;
  left: 0;
  top: 0;
  pointer-events: none;
  z-index: 3;
  transform-origin: 10% 50%;
}

.pencil-body {
  position: absolute;
  width: 52px;
  height: 9px;
  left: 0;
  top: 1px;
  background: linear-gradient(90deg, #e65d58, #ffb65b);
  border-radius: 2px;
  box-shadow: 0 2px 3px #b98c6a;
}

.pencil-tip {
  position: absolute;
  right: 0;
  top: 0;
  width: 0;
  height: 0;
  border-top: 5px solid transparent;
  border-bottom: 5px solid transparent;
  border-left: 13px solid #b18b65;
}

.art-caption {
  display: flex;
  justify-content: space-between;
  font-family: 'Caveat', cursive;
  font-size: 20px;
  color: #957d60;
  padding: 0 50px;
  margin-top: -12px;
}

.message {
  text-align: center;
  font-family: 'Patrick Hand', cursive;
  font-size: 22px;
  color: #927a5c;
  opacity: 0;
  transform: translateY(10px);
  transition: all .8s ease;
}

.message-visible {
  opacity: 1;
  transform: translateY(0);
}

.hero-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-top: 25px;
  position: relative;
  z-index: 2;
}

.hero-footer > span {
  font-size: 10px;
  color: #a38d6d;
  letter-spacing: 1.5px;
  font-weight: 700;
}

.hero-footer button {
  background: #e9675d;
  border: 2px solid #e9675d;
  color: white;
  padding: 16px 30px;
  border-radius: 50px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
  cursor: pointer;
  box-shadow: 3px 4px 0 #b74e47;
  transition: all .25s ease;
}

.hero-footer button:hover {
  transform: translateY(-4px) rotate(-2deg);
  box-shadow: 4px 8px 0 #b74e47;
}

.hero-footer button span {
  margin-left: 10px;
}

.hero-background-decoration {
  position: fixed;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

.hero-decoration {
  position: absolute;
  font-family: 'Caveat', cursive;
  font-size: 55px;
}

.hero-deco-one {
  top: 12%;
  left: 5%;
  color: #e9b84c;
}

.hero-deco-two {
  top: 22%;
  right: 6%;
  color: #e9675d;
  font-size: 75px;
}

.hero-deco-three {
  bottom: 17%;
  left: 7%;
  color: #76a77c;
}

.hero-deco-four {
  bottom: 12%;
  right: 7%;
  color: #559cc5;
}

.scroll-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  margin: 28px auto 0;
  color: #a38d6d;
  font-size: 9px;
  letter-spacing: 2px;
  font-weight: 700;
}

.scroll-indicator span {
  font-size: 22px;
}

.confetti-layer {
  position: fixed;
  inset: 0;
  z-index: 30;
  pointer-events: none;
  overflow: hidden;
}

.confetti-layer span {
  position: absolute;
  top: -20px;
  width: 9px;
  height: 16px;
  border-radius: 2px;
  animation: fall 4s linear infinite;
}

@keyframes fall {
  0% {
    transform: translateY(-30px) rotate(0deg);
    opacity: 0;
  }
  10% { opacity: 1; }
  100% {
    transform: translateY(110vh) rotate(750deg);
    opacity: 0;
  }
}

.celebration-modal {
  position: fixed;
  inset: 0;
  background: rgba(40,29,20,.6);
  backdrop-filter: blur(6px);
  display: grid;
  place-items: center;
  padding: 20px;
  z-index: 40;
}

.celebration-card {
  width: min(100%, 430px);
  background: #fffaf0;
  padding: 45px 25px;
  text-align: center;
  border: 2px dashed #e9b84c;
  box-shadow: 0 20px 80px rgba(0,0,0,.15);
  animation: pop .5s cubic-bezier(.2,1.5,.5,1);
}

.celebration-emoji {
  font-size: 65px;
}

.celebration-card h2 {
  color: #e9675d;
  font-family: 'Caveat', cursive;
  font-size: 48px;
  margin: 10px 0;
}

.celebration-card p {
  font-family: 'Patrick Hand', cursive;
  font-size: 23px;
  color: #6e5944;
}

.celebration-card span,
.celebration-card small {
  display: block;
  color: #987f60;
  margin-top: 15px;
}

.celebration-card small {
  cursor: pointer;
}

@keyframes pop {
  from {
    opacity: 0;
    transform: scale(.5) rotate(-7deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(0);
  }
}

@media (min-width: 1200px) {
  .hero-content {
    margin-top: 55px;
  }

  .hero-heading {
    margin-top: 30px;
    margin-bottom: 30px;
  }
}

@media (max-width: 650px) {
  .birthday-page {
    padding: 10px;
    min-height: 100svh;
  }

  .paper-sheet {
    min-height: calc(100svh - 20px);
    padding: 28px 20px;
  }

  .top-label {
    font-size: 8px;
    letter-spacing: 1px;
  }

  .hero-content {
    margin-top: 55px;
  }

  .hero-heading {
    font-size: clamp(48px, 12vw, 70px);
    letter-spacing: -2px;
    margin: 22px 0;
  }

  .little-label {
    font-size: 8px;
    letter-spacing: 1px;
  }

  .hero-subtitle {
    font-size: 19px;
  }

  .handwritten-name {
    font-size: 105px;
  }

  .art-section {
    margin-top: 20px;
  }

  .art-caption {
    font-size: 15px;
    padding: 0 5px;
  }

  .hero-footer {
    flex-direction: column;
    margin-top: 25px;
  }

  .scroll-indicator {
    margin-top: 25px;
  }

  .hero-decoration {
    font-size: 30px;
  }

  .hero-deco-two {
    font-size: 45px;
  }
}

@media (max-height: 750px) and (min-width: 651px) {
  .paper-sheet {
    min-height: 700px;
  }

  .hero-content {
    margin-top: 25px;
  }

  .hero-heading {
    font-size: 65px;
    margin: 15px 0;
  }

  .art-section {
    width: min(100%, 600px);
  }

  .birthday-drawing {
    max-height: 280px;
  }

  .scroll-indicator {
    margin-top: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .confetti-layer span {
    animation: none;
  }
}
`;

if (typeof document !== "undefined") {
  const styleId = "birthday-hero-styles";

  if (!document.getElementById(styleId)) {
    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = styles;
    document.head.appendChild(style);
  }
}
