
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const photos = [
  { src: "/img3.jpeg", caption: "One for the memories ❤️", className: "photo-tall" },
  { src: "/img4.jpeg", caption: "The crazy moments 😂", className: "photo-small" },
  { src: "/img5.jpeg", caption: "Always a vibe ✨", className: "photo-small" },
  { src: "/img6.jpeg", caption: "Our kind of happiness", className: "photo-tall" },
];

const wishes = [
  "May your smile never fade. ❤️",
  "Tere saare dreams poore ho!",
  "Hamesha healthy aur happy rehna.",
  "May success follow you everywhere.",
  "Life tujhe har woh khushi de jo tu deserve karta hai.",
  "Keep shining, keep growing!",
  "Har saal aur bhi amazing ho!",
  "Aur bhai, party dena mat bhoolna! 😂",
];

function Confetti() {
  return (
    <div className="birthday-confetti" aria-hidden="true">
      {Array.from({ length: 35 }).map((_, i) => (
        <span
          key={i}
          style={{
            "--x": `${(i * 37) % 100}%`,
            "--delay": `${(i % 9) * -0.7}s`,
            "--duration": `${5 + (i % 5)}s`,
            "--rotation": `${i * 43}deg`,
          }}
        >
          {["✦", "♡", "✧", "✳", "♥"][i % 5]}
        </span>
      ))}
    </div>
  );
}

export default function BirthdayEnding() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".ending-eyebrow, .ending-title, .ending-subtitle", {
        opacity: 0,
        y: 35,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ending-hero",
          start: "top 75%",
        },
      });

      gsap.from(".ending-photo", {
        opacity: 0,
        y: 65,
        rotation: () => gsap.utils.random(-8, 8),
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ending-gallery",
          start: "top 80%",
        },
      });

      gsap.from(".wish-note", {
        opacity: 0,
        y: 35,
        rotation: () => gsap.utils.random(-5, 5),
        duration: 0.8,
        stagger: 0.12,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: ".ending-wishes",
          start: "top 80%",
        },
      });

      gsap.from(".ending-final-message", {
        opacity: 0,
        scale: 0.9,
        y: 35,
        duration: 1.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ending-final-message",
          start: "top 85%",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="birthday-ending" ref={sectionRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700;800&display=swap');

        .birthday-ending {
          position: relative;
          overflow: hidden;
          padding: 110px 22px 65px;
          background: #eee9dc;
          color: #342d27;
          font-family: 'DM Sans', sans-serif;
        }

        .ending-hero {
          position: relative;
          max-width: 1000px;
          margin: 0 auto;
          text-align: center;
          padding: 50px 15px 90px;
        }

        .ending-eyebrow {
          color: #a64b45;
          font-size: 12px;
          letter-spacing: 5px;
          font-weight: 800;
          margin-bottom: 25px;
        }

        .ending-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(45px, 9vw, 105px);
          font-weight: 800;
          line-height: 1;
          margin: 0;
          color: #393c51;
        }

        .ending-title span {
          display: block;
          color: #a64b45;
          font-style: italic;
          margin-top: 12px;
        }

        .ending-subtitle {
          font-family: 'Caveat', cursive;
          font-size: clamp(24px, 4vw, 34px);
          color: #81756a;
          margin-top: 28px;
        }

        .ending-star {
          position: absolute;
          color: #b77b4b;
          font-size: 30px;
          animation: endingFloat 4s ease-in-out infinite;
        }

        .ending-star.one { top: 10%; left: 10%; }
        .ending-star.two { top: 20%; right: 9%; animation-delay: -2s; }
        .ending-star.three { bottom: 15%; left: 18%; animation-delay: -1s; }

        @keyframes endingFloat {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-15px) rotate(15deg); }
        }

        .ending-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          margin: 10px auto 65px;
          color: #a64b45;
          font-family: 'Caveat', cursive;
          font-size: 23px;
        }

        .ending-divider::before,
        .ending-divider::after {
          content: "";
          height: 1px;
          width: min(100px, 15vw);
          background: #c6a999;
        }

        .ending-gallery-heading {
          text-align: center;
          margin-bottom: 45px;
        }

        .ending-gallery-heading h2,
        .ending-wishes-heading h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(32px, 5vw, 52px);
          color: #393c51;
          margin: 0;
        }

        .ending-gallery-heading p,
        .ending-wishes-heading p {
          font-family: 'Caveat', cursive;
          font-size: 24px;
          color: #8b7b6d;
          margin-top: 10px;
        }

        .ending-gallery {
          max-width: 1050px;
          margin: 0 auto 110px;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 25px;
          align-items: start;
        }

        .ending-photo {
          position: relative;
          background: #fffdf5;
          padding: 10px 10px 38px;
          box-shadow: 0 10px 25px rgba(55,42,25,.12);
          transition: transform .4s ease, box-shadow .4s ease;
        }

        .ending-photo:nth-child(odd) {
          transform: rotate(-3deg);
        }

        .ending-photo:nth-child(even) {
          transform: rotate(3deg);
          margin-top: 35px;
        }

        .ending-photo:hover {
          transform: rotate(0deg) translateY(-12px) scale(1.04);
          z-index: 2;
          box-shadow: 0 22px 40px rgba(55,42,25,.2);
        }

        .ending-photo img {
          width: 100%;
          display: block;
          object-fit: cover;
          background: #e2d9ca;
        }

        .ending-photo.photo-tall img {
          aspect-ratio: 3 / 4;
        }

        .ending-photo.photo-small img {
          aspect-ratio: 1 / 1;
        }

        .ending-photo figcaption {
          font-family: 'Caveat', cursive;
          font-size: 19px;
          text-align: center;
          color: #6e5d51;
          margin-top: 9px;
        }

        .ending-wishes {
          max-width: 1000px;
          margin: 0 auto 120px;
        }

        .ending-wishes-heading {
          text-align: center;
          margin-bottom: 45px;
        }

        .ending-wishes-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .wish-note {
          min-height: 140px;
          padding: 25px 17px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          background: #fffdf5;
          border: 1px solid rgba(130,100,65,.15);
          box-shadow: 0 8px 20px rgba(55,42,25,.07);
        }

        .wish-note:nth-child(3n + 1) {
          transform: rotate(-2deg);
        }

        .wish-note:nth-child(3n + 2) {
          transform: rotate(2deg);
        }

        .wish-note span {
          color: #b46b5e;
          font-size: 22px;
          margin-bottom: 10px;
        }

        .wish-note p {
          font-family: 'Caveat', cursive;
          color: #4c4850;
          font-size: 22px;
          line-height: 1.25;
          margin: 0;
        }

        .ending-final-message {
          position: relative;
          max-width: 850px;
          margin: 0 auto;
          padding: clamp(40px, 7vw, 75px) 25px;
          text-align: center;
          background: #fffdf5;
          border: 1px solid rgba(130,100,65,.18);
          box-shadow: 0 20px 50px rgba(55,42,25,.12);
        }

        .ending-final-message .final-heart {
          color: #a64b45;
          font-size: 45px;
          margin-bottom: 18px;
          display: block;
        }

        .ending-final-message h2 {
          font-family: 'Playfair Display', serif;
          color: #393c51;
          font-size: clamp(32px, 6vw, 58px);
          line-height: 1.15;
          margin: 0;
        }

        .ending-final-message p {
          font-family: 'Caveat', cursive;
          color: #81756a;
          font-size: clamp(23px, 3vw, 30px);
          line-height: 1.5;
          max-width: 650px;
          margin: 25px auto;
        }

        .final-birthday-wish {
          font-family: 'Caveat', cursive;
          color: #a64b45;
          font-size: clamp(32px, 5vw, 45px);
          transform: rotate(-3deg);
          margin-top: 35px;
        }

        .ending-footer {
          text-align: center;
          padding-top: 70px;
          font-family: 'Caveat', cursive;
          font-size: 23px;
          color: #8b7b6d;
        }

        .ending-footer span {
          color: #a64b45;
        }

        .birthday-confetti {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .birthday-confetti span {
          position: absolute;
          left: var(--x);
          top: -30px;
          color: #b46b5e;
          opacity: .5;
          font-size: 19px;
          animation: confettiFall var(--duration) linear infinite;
          animation-delay: var(--delay);
          transform: rotate(var(--rotation));
        }

        @keyframes confettiFall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 0; }
          15% { opacity: .6; }
          85% { opacity: .5; }
          100% { transform: translateY(110vh) rotate(350deg); opacity: 0; }
        }

        @media (max-width: 800px) {
          .ending-gallery {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            max-width: 600px;
            gap: 22px;
          }

          .ending-wishes-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .birthday-ending {
            padding: 75px 15px 40px;
          }

          .ending-hero {
            padding: 45px 5px 65px;
          }

          .ending-gallery {
            gap: 13px;
            margin-bottom: 85px;
          }

          .ending-photo {
            padding: 7px 7px 28px;
          }

          .ending-photo figcaption {
            font-size: 16px;
          }

          .ending-wishes-grid {
            gap: 12px;
          }

          .wish-note {
            min-height: 125px;
            padding: 18px 10px;
          }

          .wish-note p {
            font-size: 19px;
          }

          .ending-final-message {
            padding: 45px 18px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .birthday-confetti,
          .ending-star {
            display: none;
          }

          .ending-photo,
          .wish-note {
            transform: none !important;
          }
        }
      `}</style>

      <Confetti />

      {/* FINAL BIRTHDAY HERO */}
      <div className="ending-hero">
        <span className="ending-star one">✦</span>
        <span className="ending-star two">♡</span>
        <span className="ending-star three">✧</span>

        <div className="ending-eyebrow">
          AND FINALLY...
        </div>

        <h1 className="ending-title">
          HAPPY BIRTHDAY
          <span>IBAAD BHAI!</span>
        </h1>

        <p className="ending-subtitle">
          Aaj ka din sirf tera hai bhai! ❤️
        </p>
      </div>

      <div className="ending-divider">
        A little collection of memories
      </div>

      {/* PHOTO GALLERY */}
      <div className="ending-gallery-heading">
        <h2>Our Little Memory Lane</h2>
        <p>Kuch photos, hazaar yaadein...</p>
      </div>

      <div className="ending-gallery">
        {photos.map((photo, index) => (
          <figure
            className={`ending-photo ${photo.className}`}
            key={photo.src}
          >
            <img
              src={photo.src}
              alt={`Ibaad Bhai memory ${index + 1}`}
              loading="lazy"
            />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      {/* BIRTHDAY WISHES */}
      <div className="ending-wishes">
        <div className="ending-wishes-heading">
          <h2>Sending You All The Wishes!</h2>
          <p>Dil se, tere liye...</p>
        </div>

        <div className="ending-wishes-grid">
          {wishes.map((wish, index) => (
            <div className="wish-note" key={index}>
              <span>
                {["♡", "✦", "✧", "♥"][index % 4]}
              </span>
              <p>{wish}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FINAL EMOTIONAL MESSAGE */}
      <div className="ending-final-message">
        <span className="final-heart">♡</span>

        <h2>
          Here's to another year
          <br />
          of being YOU!
        </h2>

        <p>
          Chahe life kitni bhi busy ho jaaye, chahe kitne bhi saal
          beet jaayein, I hope hamari bonding aur ye memories
          hamesha aise hi bani rahein.
          Tere saath aur bhi bohot saari memories create karni hain bhai.
        </p>

        <div className="final-birthday-wish">
          Love you, Ibaad Bhai! ❤️
        </div>
      </div>

      <footer className="ending-footer">
        Made with lots of love <span>♥</span> just for you.
        <br />
        <span>Once again, Happy Birthday Bhai!</span>
      </footer>
    </section>
  );
}
