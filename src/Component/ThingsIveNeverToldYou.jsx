
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const letterParagraphs = [
  "Sabse pehle... HAPPY BIRTHDAY IBAAD BHAI! ❤️🎂 Aaj ka din tere liye bohot special ho. Main dil se chahta hoon ki tere face pe hamesha woh smile rahe, aur life tujhe woh saari khushiyan de jo tu deserve karta hai.",

  "Pata hai bhai, birthday pe usually wishes dete hain, cake cut karte hain aur party karte hain. Lekin aaj socha ki tujhe kuch aisa bhi bolun jo shayad normal days mein kabhi bol nahi paata. Isliye ye chhota sa letter, just for you.",

  "Cousin hone se shayad hamara relation start hua tha, lekin mere liye tu sirf cousin nahi hai. Tu mera bada bhai hai, ek dost hai aur woh insaan hai jiske saath main bina soche kuch bhi share kar sakta hoon. Tere saath jo comfort hai na bhai, woh genuinely special hai.",

  "Ek baat jo main genuinely tere andar admire karta hoon, woh hai tera attitude aur cheezon ko handle karne ka tareeka. Tu jis tarah situations face karta hai, responsibilities leta hai aur difficult time mein bhi aage badhta hai, woh notice hota hai bhai. Shayad main roz bolta nahi, lekin main teri respect karta hoon.",

  "Kabhi kabhi insaan khud realise nahi karta ki uske actions doosron ko kitna kuch sikha rahe hote hain. Teri kuch baatein, tere decisions aur jis tarah tu situations handle karta hai, unse maine bhi kaafi kuch seekha hai. Ho sakta hai tujhe iska idea bhi na ho.",

  "Tujhse ek cheez samajh aayi ki strong hone ka matlab ye nahi ki life mein sab kuch sorted hona chahiye. Strong hone ka matlab hai problems ke baad bhi khade rehna, apni mistakes se seekhna aur give up na karna. Ye cheez maine tujhse seekhi hai bhai.",

  "Aur ek baat, tera hona hi kaafi matter karta hai. Sirf tab nahi jab hum saath mein has rahe hote hain ya masti kar rahe hote hain, balki normal days mein bhi. Kabhi kabhi family mein kisi apne ka hona hi enough hota hai. Aur tu mere liye wahi insaan hai.",

  "Aisi bohot saari chhoti chhoti cheezein hain jinke liye main tujhe thank you bolna chahta hoon. Kuch moments jo shayad tere liye normal honge, kuch baatein jo tu kab ka bhool gaya hoga, lekin mujhe yaad hain. Tere saath bitaye hue moments mere liye genuinely special hain.",

  "Aur agar main ye sab roz nahi bolta, toh iska matlab ye bilkul nahi ki mujhe farak nahi padta. Kabhi kabhi emotional hone se easy lagta hai ek joke maar dena. Kabhi dil mein bohot kuch hota hai, lekin muh se bas 'haan bhai' nikalta hai. 😂",

  "Mujhe pata hai main bhi koi perfect insaan nahi hoon. Kabhi tujhe irritate karta hoon, faltu ke arguments karta hoon aur kabhi kabhi tera patience bhi test karta hoon. Lekin in sab bakwaas ke peeche ek cheez hamesha real hai — tere liye respect, affection aur gratitude.",

  "Is naye saal mein main dil se chahta hoon ki life tujhe woh sab de jiske liye tu mehnat kar raha hai. Tere saare dreams poore hon, tujhe har woh opportunity mile jo tu deserve karta hai, aur tere paas hamesha khush rehne ki wajah ho. Har naya din tere liye kuch achha lekar aaye.",

  "Main hope karta hoon ki tu life mein bohot aage jaaye, apne goals achieve kare aur ek din peeche mudkar dekhe toh tujhe khud pe proud feel ho. Aur jab kabhi life difficult ho, toh yaad rakhna ki tere saath tera chhota bhai hamesha khada hai.",

  "Ho sakta hai main ye sab roz na bolun. Aur ye letter padhne ke baad bhi main wapas tujhe irritate karna start kar doon. Lekin ek baat sach hai bhai, teri happiness mere liye matter karti hai. Teri growth matter karti hai. Aur tu life mein jo bhi ban raha hai, mujhe uski genuinely khushi hai.",

  "Toh thank you bhai. Har us memory ke liye, har hasi ke liye, har lesson ke liye aur bas apna hone ke liye. Kuch relationships ko explain karne ki zarurat nahi hoti. Bas ek feeling hoti hai ki haan, ye insaan apna hai. Aur tu unhi logon mein se hai.",

  "Once again, HAPPY BIRTHDAY BHAI! ❤️ Hamesha khush rehna, healthy rehna, apne dreams ke peeche bhaagte rehna aur kabhi apni smile mat khona. I genuinely wish ki tera aane wala har saal pichhle saal se better ho. You deserve all the good things coming your way."
];

function HandwrittenParagraph({ text, index }) {
  const paragraphRef = useRef(null);

  useLayoutEffect(() => {
    const chars = paragraphRef.current?.querySelectorAll(".letter-char");
    if (!chars?.length) return;

    const tween = gsap.fromTo(
      chars,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.08,
        stagger: 0.012,
        ease: "none",
        scrollTrigger: {
          trigger: paragraphRef.current,
          start: "top 85%",
          end: "bottom 65%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <p ref={paragraphRef} className="emotional-letter-paragraph">
      {Array.from(text).map((char, i) => (
        <span className="letter-char" key={`${index}-${i}`}>
          {char}
        </span>
      ))}
    </p>
  );
}

function InkHeart() {
  return (
    <svg
      className="ink-heart"
      viewBox="0 0 100 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M50 80 C40 68 8 48 8 27 C8 3 38 0 50 22 C62 0 92 3 92 27 C92 48 60 68 50 80Z"
        stroke="#a64b45"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ThingsIveNeverToldYou() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const paper = section.querySelector(".letter-paper");
      const heading = section.querySelector(".letter-heading");
      const heart = section.querySelector(".ink-heart path");
      const signature = section.querySelector(".letter-signature");

      gsap.fromTo(
        paper,
        {
          y: 100,
          rotation: -3,
          opacity: 0,
          scale: 0.92,
        },
        {
          y: 0,
          rotation: 0,
          opacity: 1,
          scale: 1,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        heading,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      if (heart) {
        const length = heart.getTotalLength();

        gsap.set(heart, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        gsap.to(heart, {
          strokeDashoffset: 0,
          duration: 2,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: heart,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      }

      gsap.fromTo(
        signature,
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: signature,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="emotional-letter-section" ref={sectionRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

        .emotional-letter-section {
          position: relative;
          width: 100%;
          min-height: 100vh;
          padding: 110px 20px 130px;
          overflow: hidden;
          background: #eee9dc;
          color: #342d27;
          font-family: 'DM Sans', sans-serif;
        }

        .letter-heading {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 65px;
          opacity: 0;
        }

        .letter-section-number {
          font-size: 12px;
          letter-spacing: 5px;
          color: #a64b45;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .letter-heading h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(36px, 6vw, 65px);
          line-height: 1.1;
          font-weight: 600;
          margin: 0;
        }

        .letter-heading p {
          font-family: 'Caveat', cursive;
          font-size: 25px;
          color: #81756a;
          margin-top: 15px;
        }

        .letter-paper-wrap {
          width: 100%;
          max-width: 850px;
          margin: auto;
          perspective: 1200px;
        }

        .letter-paper {
          position: relative;
          padding: clamp(35px, 7vw, 75px);
          background:
            radial-gradient(ellipse at 20% 10%, rgba(160,130,90,.07), transparent 45%),
            radial-gradient(ellipse at 80% 90%, rgba(160,130,90,.06), transparent 40%),
            #fffdf5;
          box-shadow:
            0 25px 65px rgba(55,42,25,.16),
            0 4px 12px rgba(55,42,25,.08),
            inset 0 0 45px rgba(145,110,65,.05);
          border: 1px solid rgba(130,100,65,.18);
          transform-origin: top center;
          opacity: 0;
        }

        .letter-paper::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: .35;
          background-image: repeating-linear-gradient(
            transparent,
            transparent 31px,
            rgba(113,145,164,.12) 32px
          );
        }

        .letter-paper::after {
          content: "";
          position: absolute;
          inset: 12px;
          border: 1px solid rgba(145,110,65,.12);
          pointer-events: none;
        }

        .letter-date {
          position: relative;
          z-index: 1;
          text-align: right;
          font-family: 'Caveat', cursive;
          font-size: 21px;
          color: #8a7c6e;
          margin-bottom: 35px;
          transform: rotate(-2deg);
        }

        .letter-greeting {
          position: relative;
          z-index: 1;
          font-family: 'Caveat', cursive;
          font-size: clamp(29px, 4vw, 39px);
          color: #a64b45;
          margin-bottom: 25px;
          transform: rotate(-1deg);
        }

        .emotional-letter-paragraph {
          position: relative;
          z-index: 1;
          font-family: 'Caveat', cursive;
          font-size: clamp(21px, 2.5vw, 27px);
          font-weight: 500;
          line-height: 1.65;
          color: #393c51;
          margin: 0 0 27px;
          letter-spacing: .15px;
        }

        .letter-char {
          opacity: 0;
          white-space: pre-wrap;
        }

        .letter-small-note {
          position: relative;
          z-index: 1;
          font-family: 'Caveat', cursive;
          font-size: 23px;
          color: #a64b45;
          text-align: center;
          margin: 45px 0 15px;
          transform: rotate(-2deg);
        }

        .letter-signature {
          position: relative;
          z-index: 1;
          margin-top: 35px;
          text-align: right;
          opacity: 0;
        }

        .letter-signature p {
          font-family: 'Caveat', cursive;
          color: #8b443f;
          font-size: 25px;
          margin: 0;
        }

        .letter-signature h3 {
          font-family: 'Caveat', cursive;
          font-size: clamp(32px, 5vw, 43px);
          font-weight: 600;
          color: #393c51;
          margin: 5px 0 0;
          transform: rotate(-3deg);
        }

        .ink-heart {
          display: block;
          width: 65px;
          height: 58px;
          margin: 25px 0 0 auto;
          overflow: visible;
        }

        @media (max-width: 600px) {
          .emotional-letter-section {
            padding: 80px 13px 90px;
          }

          .letter-heading {
            margin-bottom: 40px;
          }

          .letter-paper {
            padding: 35px 25px;
          }

          .emotional-letter-paragraph {
            line-height: 1.55;
            margin-bottom: 23px;
          }

          .letter-date {
            margin-bottom: 25px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .letter-char {
            opacity: 1 !important;
          }
        }
      `}</style>

      <div className="letter-heading">
        <div className="letter-section-number">04 — FROM THE HEART</div>
        <h2>Things I've Never Told You</h2>
        <p>Kuch baatein jo shayad kabhi keh nahi paaya...</p>
      </div>

      <div className="letter-paper-wrap">
        <article className="letter-paper">
          <div className="letter-date">28 December, 2026</div>

          <div className="letter-greeting">
            Dear Ibaad Bhai,
          </div>

          {letterParagraphs.map((paragraph, index) => (
            <HandwrittenParagraph
              key={index}
              text={paragraph}
              index={index}
            />
          ))}

          <div className="letter-small-note">
            Bas itna hi kehna tha... baaki tu samajhta hai. ❤️
          </div>

          <div className="letter-signature">
            <p>Hamesha tera...</p>
            <h3>Your little partner in crime ♡</h3>
            <InkHeart />
          </div>
        </article>
      </div>
    </section>
  );
}
