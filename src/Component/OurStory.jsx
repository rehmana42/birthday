
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Replace these sample images and captions with your real memories.
const memories = [
  {
    year: "THE BEGINNING",
    title: "The first chapter",
    caption:
      "Every great story starts somewhere. Ours started with little moments that slowly became unforgettable memories.",
    image:
      "/img.jpeg",
    side: "left",
    color: "#e8a85c",
    number: "01",
  },
  {
    year: "THE CHILDHOOD DAYS",
    title: "Partners in mischief",
    caption:
      "The silly jokes, random adventures and all those moments when we laughed until our stomachs hurt.",
    image:
      "/img2.jpeg",
    side: "right",
    color: "#91a9c4",
    number: "02",
  },
  {
    year: "GROWING UP",
    title: "A little older, still us",
    caption:
      "Things changed, we grew up, life got busy — but some bonds only get stronger with time.",
    image:
      "/img3.jpeg",
    side: "left",
    color: "#c98c9c",
    number: "03",
  },
  {
    year: "ALL THESE YEARS",
    title: "More memories to make",
    caption:
      "From childhood chaos to grown-up conversations. The best part? This story is nowhere near its last page.",
    image:
      "/img4.jpeg",
    side: "right",
    color: "#91a77c",
    number: "04",
  },
];

function MemoryCard({ memory, index }) {
  return (
    <article
      className={`story-memory story-${memory.side}`}
      data-memory
    >
      <div className="story-photo-wrap">
        <span className="story-tape" />

        <div className="story-photo">
          <img
            src={memory.image}
            alt={memory.title}
            loading="lazy"
          />
          <span className="photo-number">{memory.number}</span>
        </div>

        <span className="photo-sparkle">✳</span>
      </div>

      <div className="story-note">
        <span
          className="story-year"
          style={{ color: memory.color }}
        >
          {memory.year}
        </span>

        <h3>{memory.title}</h3>

        <p>{memory.caption}</p>

        <span className="handwritten-heart">♡</span>
      </div>
    </article>
  );
}

export default function OurStory() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const line = lineRef.current;
      const memoriesEls = gsap.utils.toArray("[data-memory]");

      // Paint the central timeline as the user scrolls.
      if (line) {
        const length = line.getTotalLength();

        gsap.set(line, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        gsap.to(line, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 85%",
            scrub: 1,
          },
        });
      }

      // Reveal each memory like a scrapbook page being placed.
      memoriesEls.forEach((card, index) => {
        const photo = card.querySelector(".story-photo-wrap");
        const note = card.querySelector(".story-note");
        const image = card.querySelector("img");

        gsap.set(card, {
          opacity: 0,
        });

        gsap.set(photo, {
          opacity: 0,
          scale: 0.82,
          rotation: index % 2 === 0 ? -8 : 8,
        });

        gsap.set(note, {
          opacity: 0,
          y: 35,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 78%",
            end: "top 35%",
            toggleActions: "play none none reverse",
          },
        });

        tl.to(card, {
          opacity: 1,
          duration: 0.2,
        })
          .to(
            photo,
            {
              opacity: 1,
              scale: 1,
              rotation: index % 2 === 0 ? -3 : 3,
              duration: 0.85,
              ease: "back.out(1.5)",
            },
            0
          )
          .to(
            note,
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
            },
            0.3
          );

        // Small photo movement as the user scrolls.
        if (image) {
          gsap.to(image, {
            yPercent: -7,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });

      // Paint the section heading.
      gsap.from(".story-heading > *", {
        y: 35,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".story-heading",
          start: "top 85%",
        },
      });

      // Floating decorative doodles.
      gsap.to(".story-doodle", {
        y: -12,
        rotation: 8,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        stagger: 0.4,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="our-story" ref={sectionRef}>
      <div className="story-paper-texture" />

      <div className="story-inner">
        <header className="story-heading">
          <span className="story-eyebrow">
            ✳ A COLLECTION OF LITTLE MOMENTS
          </span>

          <h2>
            Our story,
            <br />
            <span>from day one.</span>
          </h2>

          <p>
            A thousand little memories, a million laughs
            and one bond that keeps getting better.
          </p>

          <div className="story-heading-line" />
        </header>

        <span className="story-doodle doodle-one">✳</span>
        <span className="story-doodle doodle-two">♡</span>
        <span className="story-doodle doodle-three">✦</span>

        <div className="story-timeline">
          <svg
            className="story-timeline-svg"
            viewBox="0 0 100 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="story-line-shadow"
              d="M50 0 C38 100 65 160 50 250 S35 400 50 500 S65 650 50 750 S38 900 50 1000"
            />
            <path
              ref={lineRef}
              className="story-line"
              d="M50 0 C38 100 65 160 50 250 S35 400 50 500 S65 650 50 750 S38 900 50 1000"
            />
          </svg>

          <div className="story-memories">
            {memories.map((memory, index) => (
              <MemoryCard
                key={memory.number}
                memory={memory}
                index={index}
              />
            ))}
          </div>
        </div>

        <div className="story-ending">
          <span className="ending-star">✳</span>
          <p>And the story continues...</p>
          <span className="ending-caption">
            More laughs. More adventures. More memories.
          </span>
        </div>
      </div>
    </section>
  );
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

.our-story {
  --paper: #f8f1e4;
  --ink: #403b32;
  position: relative;
  overflow: hidden;
  width: 100%;
  padding: 130px 24px 110px;
  color: var(--ink);
  background:
    radial-gradient(ellipse at 12% 15%, rgba(228, 192, 133, .15), transparent 35%),
    radial-gradient(ellipse at 85% 65%, rgba(199, 171, 145, .15), transparent 35%),
    #f8f1e4;
  font-family: 'DM Sans', sans-serif;
}

.story-paper-texture {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: .2;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.18'/%3E%3C/svg%3E");
}

.story-inner {
  position: relative;
  z-index: 1;
  max-width: 1120px;
  margin: 0 auto;
}

.story-heading {
  position: relative;
  z-index: 2;
  max-width: 650px;
  margin: 0 auto 125px;
  text-align: center;
}

.story-eyebrow {
  display: inline-block;
  margin-bottom: 22px;
  color: #b47a4d;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
}

.story-heading h2 {
  margin: 0;
  color: #443e34;
  font-family: 'Playfair Display', serif;
  font-size: clamp(48px, 7vw, 83px);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -3px;
}

.story-heading h2 span {
  color: #b87953;
  font-family: 'Caveat', cursive;
  font-size: 1.12em;
  font-weight: 600;
  letter-spacing: -1px;
}

.story-heading p {
  max-width: 440px;
  margin: 25px auto 0;
  color: #817768;
  font-size: 14px;
  line-height: 1.9;
}

.story-heading-line {
  width: 90px;
  height: 3px;
  margin: 30px auto 0;
  border-radius: 50%;
  background: #c78d61;
  transform: rotate(-2deg);
}

.story-doodle {
  position: absolute;
  z-index: 1;
  color: #c98e62;
  font-family: 'Caveat', cursive;
  font-size: 35px;
}

.doodle-one {
  top: 120px;
  left: 4%;
}

.doodle-two {
  top: 350px;
  right: 4%;
  font-size: 55px;
}

.doodle-three {
  top: 780px;
  left: 3%;
}

.story-timeline {
  position: relative;
}

.story-timeline-svg {
  position: absolute;
  z-index: 0;
  top: 0;
  left: 50%;
  width: 100px;
  height: 100%;
  overflow: visible;
  transform: translateX(-50%);
}

.story-line-shadow,
.story-line {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.story-line-shadow {
  stroke: #d9c9af;
  stroke-width: 2;
  stroke-dasharray: 4 12;
}

.story-line {
  stroke: #b77b51;
  stroke-width: 3;
  filter: drop-shadow(1px 1px 0 #e4c49d);
}

.story-memories {
  position: relative;
  z-index: 1;
}

.story-memory {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  min-height: 420px;
  gap: 70px;
  padding: 25px 0;
}

.story-left .story-photo-wrap {
  grid-column: 1;
  justify-self: end;
}

.story-left .story-note {
  grid-column: 2;
  justify-self: start;
}

.story-right .story-photo-wrap {
  grid-column: 2;
  grid-row: 1;
  justify-self: start;
}

.story-right .story-note {
  grid-column: 1;
  grid-row: 1;
  justify-self: end;
  text-align: right;
}

.story-photo-wrap {
  position: relative;
  width: min(100%, 360px);
  padding: 12px 12px 35px;
  background: #fffdf7;
  box-shadow:
    0 12px 28px rgba(75, 57, 38, .13),
    2px 3px 0 rgba(132, 104, 75, .1);
  transform-origin: center center;
}

.story-photo {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 255px;
  background: #e8dece;
}

.story-photo img {
  display: block;
  width: 100%;
  height: 115%;
  object-fit: cover;
  filter: saturate(.78) sepia(.08);
}

.story-tape {
  position: absolute;
  z-index: 3;
  top: -12px;
  left: 50%;
  width: 85px;
  height: 25px;
  background: rgba(218, 190, 139, .65);
  transform: translateX(-50%) rotate(-3deg);
  box-shadow: 0 2px 3px rgba(0,0,0,.04);
}

.photo-number {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border-radius: 50%;
  color: #fff;
  background: rgba(64, 59, 50, .65);
  font-family: 'Caveat', cursive;
  font-size: 18px;
}

.photo-sparkle {
  position: absolute;
  right: -22px;
  bottom: 18px;
  color: #c78b59;
  font-size: 28px;
}

.story-note {
  position: relative;
  width: min(100%, 340px);
  padding: 15px 5px;
}

.story-year {
  display: block;
  margin-bottom: 12px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2.5px;
}

.story-note h3 {
  margin: 0 0 15px;
  color: #51473b;
  font-family: 'Caveat', cursive;
  font-size: clamp(32px, 4vw, 43px);
  font-weight: 600;
  line-height: 1.1;
}

.story-note p {
  margin: 0;
  color: #807567;
  font-size: 13px;
  line-height: 2;
}

.handwritten-heart {
  display: inline-block;
  margin-top: 14px;
  color: #c47e76;
  font-family: 'Caveat', cursive;
  font-size: 38px;
  transform: rotate(-12deg);
}

.story-ending {
  position: relative;
  margin: 90px auto 0;
  text-align: center;
}

.ending-star {
  display: block;
  margin-bottom: 12px;
  color: #c58a5e;
  font-size: 35px;
}

.story-ending p {
  margin: 0;
  color: #504638;
  font-family: 'Caveat', cursive;
  font-size: clamp(35px, 5vw, 52px);
  font-weight: 600;
}

.ending-caption {
  display: block;
  margin-top: 12px;
  color: #918575;
  font-size: 11px;
  letter-spacing: 1.5px;
}

@media (max-width: 700px) {
  .our-story {
    padding: 90px 20px 75px;
  }

  .story-heading {
    margin-bottom: 65px;
  }

  .story-heading h2 {
    letter-spacing: -1.5px;
  }

  .story-heading p {
    font-size: 13px;
  }

  .story-timeline-svg {
    left: 13px;
    width: 35px;
  }

  .story-memory {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
    min-height: auto;
    padding: 30px 0 65px 45px;
  }

  .story-photo-wrap {
    width: min(100%, 340px);
    align-self: center;
  }

  .story-photo {
    height: 225px;
  }

  .story-note {
    width: 100%;
    text-align: left !important;
    padding: 0 5px;
  }

  .story-note h3 {
    font-size: 37px;
  }

  .story-right .story-note {
    order: 2;
  }

  .story-right .story-photo-wrap {
    order: 1;
  }

  .story-doodle {
    opacity: .5;
  }

  .doodle-one {
    top: 30px;
    left: 2%;
  }

  .doodle-two {
    top: 280px;
    right: 2%;
  }

  .story-ending {
    margin-top: 35px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .story-memory,
  .story-photo-wrap,
  .story-note {
    opacity: 1 !important;
    transform: none !important;
  }
}
`;

if (typeof document !== "undefined") {
  const styleId = "our-story-styles";

  if (!document.getElementById(styleId)) {
    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = styles;
    document.head.appendChild(style);
  }
}
