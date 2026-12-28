
import React, { useEffect, useRef, useState } from "react";

export default function BackgroundMusic() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);


    useEffect(() => {
  const audio = audioRef.current;
  if (!audio) return;

  audio.volume = 0.35;

  const handlePlay = () => setPlaying(true);
  const handlePause = () => setPlaying(false);

  audio.addEventListener("play", handlePlay);
  audio.addEventListener("pause", handlePause);

  // Attempt autoplay
  audio.play().catch((error) => {
    console.log("Autoplay blocked:", error);

    const startMusic = () => {
      audio.play().catch(console.error);
      document.removeEventListener("click", startMusic);
    };

    document.addEventListener("click", startMusic, { once: true });
  });

  return () => {
    audio.removeEventListener("play", handlePlay);
    audio.removeEventListener("pause", handlePause);
  };
}, []);


  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setShowPlayer(true);
      } catch (error) {
        console.error("Could not play music:", error);
      }
    } else {
      audio.pause();
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  return (
    <>
      <audio
        ref={audioRef}
         autoPlay
        src="public/Bhai Ka Birthday - RaagTune.mp3"
        loop
        preload="metadata"
      />

      <div className="birthday-music">
        <div className="music-disc">
          <div className={`disc-inner ${playing ? "spinning" : ""}`}>
            <span>♫</span>
          </div>
        </div>

        <div className="music-details">
          <span className="music-label">A LITTLE SURPRISE</span>
          <span className="music-title">A song for Ibaad Bhai</span>
          <span className="music-status">
            {playing ? "♪ Playing your song" : "Your birthday soundtrack"}
          </span>
        </div>

        <button
          className="music-control"
          onClick={togglePlay}
          aria-label={playing ? "Pause music" : "Play music"}
          type="button"
        >
          {playing ? "Ⅱ" : "▶"}
        </button>

        <button
          className="music-mute"
          onClick={toggleMute}
          aria-label={muted ? "Unmute music" : "Mute music"}
          type="button"
        >
          {muted ? "🔇" : "🔊"}
        </button>
      </div>

      <style>{`
        .birthday-music {
          position: fixed;
          z-index: 9999;
          right: 22px;
          bottom: 22px;
          display: flex;
          align-items: center;
          gap: 12px;
          width: 290px;
          padding: 12px 14px;
          background: rgba(255, 250, 240, .94);
          border: 1px solid #d9cbb7;
          border-radius: 18px;
          box-shadow: 0 8px 30px rgba(73, 56, 46, .16);
          backdrop-filter: blur(14px);
          color: #49382e;
          font-family: Georgia, serif;
        }

        .music-disc {
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #49382e;
        }

        .disc-inner {
          width: 16px;
          height: 16px;
          display: grid;
          place-items: center;
          border: 2px solid #e9b84c;
          border-radius: 50%;
          color: #e9b84c;
          font-size: 10px;
        }

        .spinning {
          animation: discSpin 3s linear infinite;
        }

        @keyframes discSpin {
          to { transform: rotate(360deg); }
        }

        .music-details {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .music-label {
          font-size: 8px;
          letter-spacing: 2px;
          color: #b47a45;
        }

        .music-title {
          font-size: 13px;
          font-weight: bold;
        }

        .music-status {
          font-family: Arial, sans-serif;
          font-size: 10px;
          color: #927e6d;
        }

        .music-control, .music-mute {
          border: none;
          cursor: pointer;
          background: #49382e;
          color: #fff8ec;
          border-radius: 50%;
          width: 34px;
          height: 34px;
          flex-shrink: 0;
        }

        .music-mute {
          background: transparent;
          color: #49382e;
          font-size: 15px;
        }

        @media (max-width: 480px) {
          .birthday-music {
            right: 12px;
            bottom: 12px;
            width: min(290px, calc(100vw - 24px));
          }
        }
      `}</style>
    </>
  );
}
