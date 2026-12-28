import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const insideMoments = [
  {
    tag: "INSIDE JOKE #001",
    title: "That one stupid joke",
    text: "Bro, we still laugh at this. Explain it to someone else and suddenly we're the weird ones.",
    emoji: "😭",
    color: "#f1c7a3",
    rotate: "-3deg",
  },
  {
    tag: "CLASSIFIED CONVERSATION",
    title: "The secret talks",
    text: "The conversations that should never see the light of day. What happens here stays here.",
    emoji: "🤫",
    color: "#c9d4b9",
    rotate: "2deg",
  },
  {
    tag: "WORLD WAR: US EDITION",
    title: "Our stupid fights",
    text: "One minute we're fighting like enemies. Five minutes later we're sharing memes like nothing happened.",
    emoji: "🤡",
    color: "#e8c3c6",
    rotate: "-2deg",
  },
  {
    tag: "NO CONTEXT NEEDED",
    title: "The uncontrollable laughs",
    text: "One look. One word. Absolute madness. Nobody else understands and honestly, they never will.",
    emoji: "🤣",
    color: "#c9c9e4",
    rotate: "3deg",
  },
];


const chatMessages = [
  { from: "me", message: "Bhai sun..." },
  { from: "him", message: "Kya hua ab? 💀" },
  { from: "me", message: "Kuch nahi 😂" },
  { from: "him", message: "Teri wajah se hi sab hota hai." },
  { from: "me", message: "Love you too bhai ❤️" },
];

function Doodle({ children, className }) {
  return <span className={`bond-doodle ${className}`}>{children}</span>;
}

export default function ThingsOnlyWeUnderstand() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // -----------------------------------------
      // 1. HEADING - handwritten-style reveal
      // -----------------------------------------

      const heading = document.querySelector(".bond-heading");

      const headingTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: heading,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      headingTimeline
        .fromTo(
          ".bond-kicker",
          {
            opacity: 0,
            clipPath: "inset(0 100% 0 0)",
          },
          {
            opacity: 1,
            clipPath: "inset(0 0% 0 0)",
            duration: 1,
            ease: "power1.inOut",
          }
        )
        .fromTo(
          ".bond-heading h2",
          {
            opacity: 0,
            clipPath: "inset(0 100% 0 0)",
            x: -12,
          },
          {
            opacity: 1,
            clipPath: "inset(0 0% 0 0)",
            x: 0,
            duration: 1.5,
            ease: "power1.inOut",
          },
          "-=0.3"
        )
        .fromTo(
          ".bond-heading p",
          {
            opacity: 0,
            y: 8,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
          },
          "-=0.4"
        );

      // -----------------------------------------
      // 2. INTRO CARD - paper unfolding effect
      // -----------------------------------------

      gsap.fromTo(
        ".bond-intro-card",
        {
          opacity: 0,
          clipPath: "inset(0 0 100% 0)",
          y: 15,
          rotation: -2,
        },
        {
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
          y: 0,
          rotation: -1,
          duration: 1.5,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: ".bond-intro-card",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Intro text reveals in sequence.
      gsap.fromTo(
        ".bond-intro-card > *",
        {
          opacity: 0,
          y: 8,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.18,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".bond-intro-card",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // -----------------------------------------
      // 3. MEMORY CARDS - unfold like paper notes
      // -----------------------------------------

      gsap.utils.toArray(".bond-memory").forEach((card, index) => {
        const content = card.querySelectorAll(
          ".bond-memory-tag, .bond-memory-emoji, h3, p, .bond-note-scribble"
        );

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });

        timeline.fromTo(
          card,
          {
            opacity: 0,
            clipPath: "inset(0 0 100% 0)",
            y: 25,
            rotation: index % 2 === 0 ? -3 : 3,
          },
          {
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            rotation: Number(card.dataset.rotation),
            duration: 1.3,
            ease: "power2.inOut",
          }
        );

        timeline.fromTo(
          content,
          {
            opacity: 0,
            y: 7,
            clipPath: "inset(0 100% 0 0)",
          },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0 0% 0 0)",
            duration: 0.8,
            stagger: 0.18,
            ease: "power1.inOut",
          },
          "-=0.3"
        );
      });

      // -----------------------------------------
      // 4. CHAT - messages appear progressively
      // -----------------------------------------

      const chatTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".bond-chat",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      chatTimeline.fromTo(
        ".bond-chat-top",
        {
          opacity: 0,
          y: 10,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
        }
      );

      gsap.utils.toArray(".bond-chat-message").forEach((message) => {
        chatTimeline.fromTo(
          message,
          {
            opacity: 0,
            scale: 0.94,
            y: 8,
            clipPath: "inset(0 100% 0 0)",
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            clipPath: "inset(0 0% 0 0)",
            duration: 0.7,
            ease: "power1.out",
          },
          "+=0.12"
        );
      });

      chatTimeline.fromTo(
        ".bond-chat-footer",
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration: 0.5,
        }
      );

      // -----------------------------------------
      // 5. CHAT CAPTION - handwritten reveal
      // -----------------------------------------

      gsap.fromTo(
        ".bond-chat-caption",
        {
          opacity: 0,
          clipPath: "inset(0 100% 0 0)",
          x: -8,
        },
        {
          opacity: 1,
          clipPath: "inset(0 0% 0 0)",
          x: 0,
          duration: 1.2,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: ".bond-chat-caption",
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // -----------------------------------------
      // 6. FIGHT - reveal like a comic sequence
      // -----------------------------------------

      const fightTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".bond-fight",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      fightTimeline
        .fromTo(
          ".bond-fight-label",
          {
            opacity: 0,
            clipPath: "inset(0 100% 0 0)",
          },
          {
            opacity: 1,
            clipPath: "inset(0 0% 0 0)",
            duration: 0.8,
          }
        )
        .fromTo(
          ".bond-fight-row:first-of-type",
          {
            opacity: 0,
            x: -20,
            rotation: -3,
          },
          {
            opacity: 1,
            x: 0,
            rotation: 0,
            duration: 0.8,
            ease: "power2.out",
          }
        )
        .fromTo(
          ".bond-fight-arrow",
          {
            opacity: 0,
            scaleX: 0,
          },
          {
            opacity: 1,
            scaleX: 1,
            duration: 0.8,
            ease: "power2.inOut",
          }
        )
        .fromTo(
          ".bond-fight-second",
          {
            opacity: 0,
            x: 20,
            rotation: 3,
          },
          {
            opacity: 1,
            x: 0,
            rotation: 0,
            duration: 0.8,
            ease: "power2.out",
          }
        )
        .fromTo(
          ".bond-fight-foot",
          {
            opacity: 0,
            y: 8,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          }
        );

      // -----------------------------------------
      // 7. FINAL SECTION - slow emotional reveal
      // -----------------------------------------

      const finalTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".bond-final",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      finalTimeline
        .fromTo(
          ".bond-heart",
          {
            opacity: 0,
            scale: 0,
            rotation: -30,
          },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 1,
            ease: "back.out(1.7)",
          }
        )
        .fromTo(
          ".bond-final-kicker",
          {
            opacity: 0,
            clipPath: "inset(0 100% 0 0)",
          },
          {
            opacity: 1,
            clipPath: "inset(0 0% 0 0)",
            duration: 0.9,
          }
        )
        .fromTo(
          ".bond-final h3",
          {
            opacity: 0,
            y: 15,
            clipPath: "inset(0 100% 0 0)",
          },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0 0% 0 0)",
            duration: 1.4,
            ease: "power1.inOut",
          }
        )
        .fromTo(
          ".bond-final > p",
          {
            opacity: 0,
            y: 12,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power2.out",
          }
        )
        .fromTo(
          ".bond-signature",
          {
            opacity: 0,
            clipPath: "inset(0 100% 0 0)",
            rotation: -7,
          },
          {
            opacity: 1,
            clipPath: "inset(0 0% 0 0)",
            rotation: -3,
            duration: 1.4,
            ease: "power1.inOut",
          }
        );

      // -----------------------------------------
      // 8. FLOATING DOODLES - gentle paper movement
      // -----------------------------------------

      gsap.to(".bond-floating", {
        y: -12,
        rotation: 8,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        stagger: 0.5,
        ease: "sine.inOut",
      });

      // -----------------------------------------
      // 9. HEARTBEAT - subtle pulse
      // -----------------------------------------

      gsap.to(".bond-heart", {
        scale: 1.12,
        duration: 1.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        transformOrigin: "50% 50%",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="bond-section" ref={sectionRef}>
      <div className="bond-grain" />

      <div className="bond-container">
        <Doodle className="bond-floating bond-doodle-one">✳</Doodle>
        <Doodle className="bond-floating bond-doodle-two">♡</Doodle>
        <Doodle className="bond-floating bond-doodle-three">✦</Doodle>

        <header className="bond-heading">
          <span className="bond-kicker">03 — THE UNEXPLAINABLE STUFF</span>

          <h2>
            Things only
            <br />
            <span>we understand.</span>
          </h2>

          <p>
            No context. No explanation. Just two idiots
            with a lifetime supply of memories.
          </p>
        </header>

        <div className="bond-intro-card">
          <span className="bond-intro-label">A VERY IMPORTANT NOTICE</span>
          <h3>
            Outsiders may not
            <br />
            <span>understand this page.</span>
          </h3>
          <p>
            Please don't ask for explanations.
            Even we don't have any. 💀
          </p>
          <span className="bond-stamp">TOP SECRET</span>
        </div>

        <div className="bond-memory-grid">
          {insideMoments.map((moment) => (
            <article
              className="bond-memory"
              key={moment.tag}
              data-rotation={moment.rotate.replace("deg", "")}
              style={{ "--note-color": moment.color }}
            >
              <span className="bond-memory-tag">{moment.tag}</span>

              <div className="bond-memory-emoji">{moment.emoji}</div>

              <h3>{moment.title}</h3>

              <p>{moment.text}</p>

              <span className="bond-note-scribble">only we know ♡</span>
            </article>
          ))}
        </div>

        <div className="bond-chat-area">
          <div className="bond-chat-title">
            <span>EXHIBIT B — PRIVATE CHAT HISTORY</span>
            <h3>Average conversation between us.</h3>
          </div>

          <div className="bond-chat">
            <div className="bond-chat-top">
              <span className="bond-chat-avatar">B</span>
              <div>
                <strong>My favourite headache</strong>
                <small>online (unfortunately)</small>
              </div>
              <span className="bond-chat-dots">•••</span>
            </div>

            <div className="bond-chat-body">
              {chatMessages.map((chat, index) => (
                <div
                  className={`bond-chat-message ${chat.from}`}
                  key={index}
                >
                  {chat.message}
                  <small>{index % 2 === 0 ? "11:42 PM" : "11:43 PM"}</small>
                </div>
              ))}
            </div>

            <div className="bond-chat-footer">
              <span>Message</span>
              <span>♡</span>
            </div>
          </div>

          <p className="bond-chat-caption">
            Screenshots are strictly prohibited. 😭
          </p>
        </div>

        <div className="bond-fight">
          <span className="bond-fight-label">A HISTORICAL RECONSTRUCTION</span>

          <div className="bond-fight-row">
            <span className="bond-fight-emoji">😤</span>
            <p>"I'm never talking to you again."</p>
          </div>

          <div className="bond-fight-arrow">↓ 3 MINUTES LATER ↓</div>

          <div className="bond-fight-row bond-fight-second">
            <span className="bond-fight-emoji">😂</span>
            <p>"Bhai dekh ye meme."</p>
          </div>

          <span className="bond-fight-foot">
            Our fights have a shorter lifespan than a Snapchat story.
          </span>
        </div>

        <div className="bond-final">
          <span className="bond-heart">♥</span>

          <span className="bond-final-kicker">BUT SERIOUSLY...</span>

          <h3>
            The world sees ordinary moments.
            <br />
            <span>We see our whole universe.</span>
          </h3>

          <p>
            Maybe we don't say it every day, and maybe we spend
            half our time annoying each other. But all these
            little stupid things are what make this bond special.
            And I wouldn't trade them for anything.
          </p>

          <span className="bond-signature">Your partner in crime ♡</span>
        </div>
      </div>
    </section>
  );
}

const bondStyles = `
@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

.bond-section {
  position: relative;
  overflow: hidden;
  padding: 130px 25px 120px;
  color: #443e34;
  background:
    radial-gradient(ellipse at 5% 20%, rgba(224, 174, 142, .16), transparent 35%),
    radial-gradient(ellipse at 90% 70%, rgba(190, 180, 210, .13), transparent 35%),
    #f8f1e4;
  font-family: 'DM Sans', sans-serif;
}

.bond-grain {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: .18;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.2'/%3E%3C/svg%3E");
}

.bond-container {
  position: relative;
  z-index: 1;
  max-width: 1060px;
  margin: 0 auto;
}

.bond-heading {
  max-width: 690px;
  margin: 0 auto 90px;
  text-align: center;
}

.bond-kicker,
.bond-intro-label,
.bond-memory-tag,
.bond-chat-title > span,
.bond-fight-label,
.bond-final-kicker {
  color: #ae7959;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2.5px;
}

.bond-heading h2 {
  margin: 22px 0;
  font-family: 'Playfair Display', serif;
  font-size: clamp(48px, 7vw, 82px);
  line-height: 1.08;
  letter-spacing: -3px;
}

.bond-heading h2 span {
  color: #bb806d;
  font-family: 'Caveat', cursive;
  font-size: 1.13em;
  letter-spacing: -1px;
}

.bond-heading p {
  max-width: 440px;
  margin: 0 auto;
  color: #897c6d;
  font-size: 14px;
  line-height: 1.9;
}

.bond-doodle {
  position: absolute;
  color: #c18a69;
  font-family: 'Caveat', cursive;
  pointer-events: none;
}

.bond-doodle-one {
  top: 180px;
  left: 1%;
  font-size: 45px;
}

.bond-doodle-two {
  top: 460px;
  right: 2%;
  font-size: 65px;
}

.bond-doodle-three {
  top: 1100px;
  left: 2%;
  font-size: 40px;
}

.bond-intro-card {
  position: relative;
  width: min(100%, 620px);
  margin: 0 auto 90px;
  padding: 45px 35px;
  border: 1px dashed #c8a98d;
  background: rgba(255, 252, 244, .7);
  box-shadow: 8px 10px 0 rgba(157, 126, 96, .08);
  text-align: center;
  transform: rotate(-1deg);
}

.bond-intro-card h3 {
  margin: 20px 0 12px;
  font-family: 'Caveat', cursive;
  font-size: clamp(38px, 5vw, 55px);
  line-height: 1.05;
}

.bond-intro-card h3 span {
  color: #b87568;
}

.bond-intro-card p {
  color: #887d6e;
  font-size: 13px;
  line-height: 1.8;
}

.bond-stamp {
  position: absolute;
  right: 18px;
  bottom: 15px;
  padding: 6px 10px;
  border: 2px solid #c47d75;
  color: #c47d75;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 2px;
  transform: rotate(-12deg);
}

.bond-memory-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 35px;
  margin-bottom: 140px;
}

.bond-memory {
  position: relative;
  min-height: 290px;
  padding: 35px 32px 28px;
  background: var(--note-color);
  box-shadow: 0 12px 25px rgba(74, 55, 39, .10);
  transform-origin: center;
}

.bond-memory:nth-child(2) {
  margin-top: 55px;
}

.bond-memory:nth-child(3) {
  margin-top: -45px;
}

.bond-memory:nth-child(4) {
  margin-top: 10px;
}

.bond-memory-tag {
  color: rgba(63, 57, 48, .65);
  font-size: 9px;
  letter-spacing: 1.8px;
}

.bond-memory-emoji {
  margin: 25px 0 10px;
  font-size: 39px;
  filter: drop-shadow(2px 3px 0 rgba(0,0,0,.06));
}

.bond-memory h3 {
  margin: 0 0 12px;
  color: #4c443a;
  font-family: 'Caveat', cursive;
  font-size: 37px;
  font-weight: 600;
}

.bond-memory p {
  max-width: 360px;
  margin: 0;
  color: #665d52;
  font-size: 13px;
  line-height: 1.9;
}

.bond-note-scribble {
  display: block;
  margin-top: 20px;
  color: rgba(76, 65, 55, .75);
  font-family: 'Caveat', cursive;
  font-size: 21px;
  text-align: right;
  transform: rotate(-4deg);
}

.bond-chat-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 140px;
  text-align: center;
}

.bond-chat-title h3 {
  margin: 14px 0 35px;
  font-family: 'Caveat', cursive;
  font-size: clamp(35px, 5vw, 48px);
}

.bond-chat {
  width: min(100%, 420px);
  overflow: hidden;
  border: 1px solid #ded8ce;
  border-radius: 20px;
  background: #f5f0e8;
  box-shadow: 0 18px 45px rgba(70, 55, 40, .13);
  text-align: left;
}

.bond-chat-top {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px;
  border-bottom: 1px solid #e4ddd3;
  background: #fffaf2;
}

.bond-chat-avatar {
  display: grid;
  width: 39px;
  height: 39px;
  place-items: center;
  border-radius: 50%;
  color: white;
  background: #bb8b77;
  font-family: 'Caveat', cursive;
  font-size: 24px;
}

.bond-chat-top strong,
.bond-chat-top small {
  display: block;
}

.bond-chat-top strong {
  color: #51483d;
  font-size: 12px;
}

.bond-chat-top small {
  margin-top: 4px;
  color: #9b8e7e;
  font-size: 10px;
}

.bond-chat-dots {
  margin-left: auto;
  color: #9e8e7d;
  letter-spacing: 3px;
}

.bond-chat-body {
  display: flex;
  flex-direction: column;
  gap: 13px;
  min-height: 280px;
  padding: 25px 17px;
  background:
    radial-gradient(circle at 10% 20%, rgba(210, 195, 171, .12), transparent 30%),
    #f5f0e8;
}

.bond-chat-message {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: fit-content;
  max-width: 80%;
  padding: 11px 14px;
  border-radius: 13px;
  color: #554b40;
  background: white;
  box-shadow: 0 2px 5px rgba(0,0,0,.04);
  font-size: 12px;
}

.bond-chat-message.me {
  align-self: flex-end;
  border-bottom-right-radius: 3px;
  background: #d9e8ce;
}

.bond-chat-message.him {
  align-self: flex-start;
  border-bottom-left-radius: 3px;
}

.bond-chat-message small {
  align-self: flex-end;
  color: #968b7d;
  font-size: 8px;
}

.bond-chat-footer {
  display: flex;
  justify-content: space-between;
  padding: 14px 18px;
  border-top: 1px solid #e4ddd3;
  color: #9b8e7e;
  background: #fffaf2;
  font-size: 12px;
}

.bond-chat-footer span:last-child {
  color: #c27c78;
  font-size: 18px;
}

.bond-chat-caption {
  margin-top: 20px;
  color: #a18b7b;
  font-family: 'Caveat', cursive;
  font-size: 22px;
  transform: rotate(-2deg);
}

.bond-fight {
  width: min(100%, 650px);
  margin: 0 auto 140px;
  padding: 40px 30px;
  border: 1px dashed #c9b59d;
  background: rgba(255, 251, 242, .65);
  text-align: center;
}

.bond-fight-label {
  display: block;
  margin-bottom: 35px;
}

.bond-fight-row {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
}

.bond-fight-emoji {
  font-size: 35px;
}

.bond-fight-row p {
  margin: 0;
  color: #665749;
  font-family: 'Caveat', cursive;
  font-size: clamp(25px, 4vw, 36px);
}

.bond-fight-arrow {
  margin: 25px 0;
  color: #b27d5f;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}

.bond-fight-second p {
  color: #77926e;
}

.bond-fight-foot {
  display: block;
  margin-top: 30px;
  color: #938777;
  font-family: 'Caveat', cursive;
  font-size: 20px;
}

.bond-final {
  max-width: 720px;
  margin: 0 auto;
  text-align: center;
}

.bond-heart {
  display: block;
  margin-bottom: 22px;
  color: #c47d78;
  font-size: 38px;
  transform-origin: center;
}

.bond-final h3 {
  margin: 20px 0;
  color: #4c443a;
  font-family: 'Playfair Display', serif;
  font-size: clamp(29px, 4.5vw, 46px);
  font-weight: 500;
  line-height: 1.35;
}

.bond-final h3 span {
  color: #b67e69;
  font-family: 'Caveat', cursive;
  font-size: 1.25em;
}

.bond-final > p {
  max-width: 570px;
  margin: 25px auto;
  color: #817668;
  font-size: 13px;
  line-height: 2.1;
}

.bond-signature {
  display: inline-block;
  margin-top: 12px;
  color: #b47b66;
  font-family: 'Caveat', cursive;
  font-size: 28px;
  transform: rotate(-3deg);
}

@media (max-width: 700px) {
  .bond-section {
    padding: 90px 20px 85px;
  }

  .bond-heading {
    margin-bottom: 60px;
  }

  .bond-heading h2 {
    letter-spacing: -1.5px;
  }

  .bond-intro-card {
    padding: 38px 20px 50px;
    margin-bottom: 65px;
  }

  .bond-memory-grid {
    grid-template-columns: 1fr;
    gap: 25px;
    margin-bottom: 90px;
  }

  .bond-memory,
  .bond-memory:nth-child(2),
  .bond-memory:nth-child(3),
  .bond-memory:nth-child(4) {
    min-height: auto;
    margin-top: 0;
    padding: 30px 25px;
  }

  .bond-chat-area,
  .bond-fight {
    margin-bottom: 90px;
  }

  .bond-fight {
    padding: 35px 15px;
  }

  .bond-fight-row {
    gap: 9px;
  }

  .bond-fight-emoji {
    font-size: 27px;
  }

  .bond-doodle-two {
    right: -5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bond-section * {
    scroll-behavior: auto !important;
  }
}
`;

if (typeof document !== "undefined") {
  const styleId = "things-only-we-understand-styles";

  if (!document.getElementById(styleId)) {
    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = bondStyles;
    document.head.appendChild(style);
  }
}