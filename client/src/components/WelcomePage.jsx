import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import {
  FiHeart,
  FiSun,
  FiMoon,
  FiGift,
  FiStar,
  FiFeather,
  FiMusic,
  FiPlay,
  FiPause,
  FiVolume2,
  FiVolumeX,
  FiSend,
  FiZap,
  FiSmile,
  FiInstagram,
} from 'react-icons/fi';
import NameReveal from './NameReveal.jsx';

const ThreeScene = lazy(() => import('./ThreeScene.jsx'));

const floatingHearts = Array.from({ length: 10 }, (_, index) => ({
  id: index,
  left: `${(index * 11) % 100}%`,
  delay: index * 0.6,
  size: 16 + (index % 4) * 4,
}));

const floatingFlowers = Array.from({ length: 8 }, (_, index) => ({
  id: index,
  left: `${(index * 13) % 100}%`,
  delay: index * 0.9,
  size: 18 + (index % 3) * 6,
}));

const shayari = [
  'तू हँसी की धूप, मेरी हर शाम का रंग है।',
  'हर पल तेरी याद में, मन को भी सुकून मिलता है।',
  'तू मुस्कुराए तो दुनिया अपनी ममता भूल जाए।',
  'बहुत खूबसूरत है तेरी हँसी, जैसे चाँद भी झुक जाए।',
  'सिर्फ तेरे नाम से ही दिल का आँगन खिल उठता है।',
  'तेरी रौशनी से मेरी रातें भी उजली लगती हैं।',
  'तू मेरे सपनों की सबसे प्यारी धुन है।',
  'हर मुश्किल में तेरी याद एक रंगीन उम्मीद बन जाती है।',
  'तेरी मौजूदगी से हर दिन थोड़ा और खास लगता है।',
  'खुशियाँ तेरे साथ चलें, यही मेरी दुआ है।',
  'मुस्कान तेरी, मन की सच्ची शांति है।',
  'तू हर सोच में रंग भर दे, यही मेरी चाहत है।',
  'तेरी यादों का सफर भी बहुत सुंदर लगता है।',
  'आँखों में तेरी चमक, दिल में तेरी छवि।',
  'तू जितनी प्यारी है, उतना ही मेरे मन का सच्चा हिस्सा है।',
  'तू चाहें तो हर दुख भी फूल बन जाए।',
  'तेरे लिए मेरे मन में अनंत प्यार की बात है।',
  'तू मेरे दिल की वो खास जगह है जहाँ हमेशा उजाला है।',
  'हर मुस्कान पर तेरी, मन में नई रोशनी जगती है।',
  'तेरे साथ हर पल एक ख़ास कहानी बन जाता है।',
  'तू सिर्फ एक नाम नहीं, मेरी सबसे प्यारी परिभाषा है।',
  'तू हर दिन की खूबसूरत सुबह बन जाती है।',
  'तेरी हँसी मेरे लिए सबसे सुंदर एहसास है।',
  'तू मेरे जीवन का सबसे प्यारा आशीष है।',
];

const positiveWishes = [
  'Every day becomes lighter when your heart feels calm.',
  'May your laughter always echo through every room.',
  'Let this day carry gentle grace and lovely surprises.',
  'A beautiful soul deserves soft joy and bright peace.',
  'Hope your path is lined with kindness and easy smiles.',
];

const butterflyWishes = [
  'Khushi, your kindness blooms in every space you touch.',
  'A lovely heart deserves lovely dreams and lovely days.',
  'Keep shining, because your light is rare and radiant.',
  'Your smile is a miniature sunrise for everyone around you.',
];

const flowerMessages = Array.from({ length: 30 }, (_, index) => ({
  id: index,
  emoji: ['🌷', '🌸', '🌼', '💐', '🌺'][index % 5],
  message: `Flower ${index + 1}: Keep believing in your glow and your bloom.`,
}));

const stars = [
  'Your life is meant for wonder and warmth.',
  'Joy waits for you in the smallest beautiful moments.',
  'Soft dreams are still powerful dreams.',
  'A radiant heart always finds its way home.',
  'Let this moment be gentle and full of grace.',
];

const galleryItems = [
  { title: 'Golden Glow', gradient: 'linear-gradient(135deg, #ff7bbd, #7c3aed)', emoji: '🌈' },
  { title: 'Moonlit Bloom', gradient: 'linear-gradient(135deg, #2dd4bf, #2563eb)', emoji: '🌙' },
  { title: 'Velvet Sky', gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)', emoji: '✨' },
  { title: 'Soft Heart', gradient: 'linear-gradient(135deg, #ec4899, #f472b6)', emoji: '💗' },
  { title: 'Dreamscape', gradient: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', emoji: '☁️' },
  { title: 'Lunar Petals', gradient: 'linear-gradient(135deg, #0f766e, #a21caf)', emoji: '🌸' },
];

export default function WelcomePage() {
  const [darkMode, setDarkMode] = useState(true);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [selectedWish, setSelectedWish] = useState(butterflyWishes[0]);
  const [selectedQuote, setSelectedQuote] = useState(stars[0]);
  const [selectedFlower, setSelectedFlower] = useState(flowerMessages[0]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [giftOpen, setGiftOpen] = useState(false);
  const [burstPieces, setBurstPieces] = useState([]);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [mouseHover, setMouseHover] = useState(false);
  const audioRef = useRef(null);

  const heroTitle = useMemo(() => '🌸 Welcome Khushi 🌸', []);

  useEffect(() => {
    gsap.fromTo('.hero-title', { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' });
    gsap.fromTo('.hero-subtitle', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 0.2, ease: 'power3.out' });
    gsap.fromTo('.hero-button', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, delay: 0.35, ease: 'power3.out' });
    const handleMove = (event) => setCursorPosition({ x: event.clientX, y: event.clientY });
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = muted;
  }, [volume, muted]);

  useEffect(() => {
    if (!audioPlaying) return undefined;
    const audio = audioRef.current;
    if (!audio) return undefined;
    const playPromise = audio.play();
    if (playPromise) {
      playPromise.catch(() => setAudioPlaying(false));
    }
    return undefined;
  }, [audioPlaying]);

  const handleAudioToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audioPlaying) {
      audio.pause();
      setAudioPlaying(false);
    } else {
      try {
        await audio.play();
        setAudioPlaying(true);
      } catch {
        setAudioPlaying(false);
      }
    }
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setCurrentTime(audio.currentTime);
    setDuration(audio.duration || 0);
  };

  const triggerBurst = () => {
    const pieces = Array.from({ length: 24 }, (_, index) => ({
      id: Date.now() + index,
      left: `${50 + Math.cos(index * 0.9) * 30}%`,
      top: `${50 + Math.sin(index * 0.9) * 30}%`,
      color: ['#ff7bcf', '#ffd166', '#7c3aed', '#34d399', '#38bdf8'][index % 5],
    }));
    setBurstPieces(pieces);
    window.setTimeout(() => setBurstPieces([]), 900);
  };

  return (
    <div className={darkMode ? 'theme-dark' : 'theme-light'}>
      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85 }}
        className="app-shell"
      >
        <audio ref={audioRef} src="/music/song.mp3" preload="metadata" onTimeUpdate={handleTimeUpdate} onLoadedMetadata={handleTimeUpdate} />
        <div className="aurora" />
        <div className="stars" />
        <div className="cursor-glow" style={{ left: cursorPosition.x, top: cursorPosition.y }} />
        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <FiSun /> : <FiMoon />}
        </button>

        <div className="music-player">
          <div className="music-pill">
            <FiMusic />
            <span>Premium Sound</span>
          </div>
          <div className="music-controls">
            <button onClick={handleAudioToggle}>{audioPlaying ? <FiPause /> : <FiPlay />}</button>
            <button onClick={() => setMuted(!muted)}>{muted ? <FiVolumeX /> : <FiVolume2 />}</button>
          </div>
          <input type="range" min="0" max={duration || 1} step="0.1" value={currentTime} onChange={(event) => {
            const nextTime = Number(event.target.value);
            if (audioRef.current) {
              audioRef.current.currentTime = nextTime;
            }
            setCurrentTime(nextTime);
          }} />
          <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
          <div className="seek-meta">
            <span>{Math.floor(currentTime)}s</span>
            <span>{Math.floor(duration)}s</span>
          </div>
        </div>

        {floatingHearts.map((heart) => (
          <motion.span
            key={heart.id}
            className="float-heart"
            style={{ left: heart.left, fontSize: heart.size, animationDelay: `${heart.delay}s` }}
            animate={{ y: [0, -22, 0], rotate: [0, 8, -8, 0] }}
            transition={{ duration: 4.5 + (heart.id % 3), repeat: Infinity, ease: 'easeInOut' }}
          >
            ♥
          </motion.span>
        ))}

        {floatingFlowers.map((flower) => (
          <motion.span
            key={flower.id}
            className="float-flower"
            style={{ left: flower.left, fontSize: flower.size, animationDelay: `${flower.delay}s` }}
            animate={{ y: [0, -18, 0], rotate: [0, -10, 10, 0] }}
            transition={{ duration: 5 + (flower.id % 3), repeat: Infinity, ease: 'easeInOut' }}
          >
            🌼
          </motion.span>
        ))}

        <motion.section className="hero-card" whileHover={{ y: -10, scale: 1.008, rotateX: 2, rotateY: -3 }} transition={{ type: 'spring', stiffness: 140, damping: 18 }}>
          <div className="badge-row">
            <span className="pill"><FiStar /> A heartfelt experience</span>
            <span className="pill"><FiGift /> Thoughtfully created for Khushi</span>
          </div>

          <div className="hero-intro">
            <motion.div className="hero-icon" animate={{ y: [0, -8, 0], rotate: [0, -6, 6, 0] }} transition={{ duration: 3.3, repeat: Infinity }}>
              🌸
            </motion.div>
            <div className="hero-title-wrap">
              <h1 className="hero-title">{heroTitle}</h1>
              <NameReveal name="Khushi" />
            </div>
            <p className="hero-subtitle">A luxurious, animated celebration made with care, charm, and gentle admiration.</p>
            <p className="hero-subtitle secondary">Let this little universe bring you smiles, calm, and joy.</p>
            <a className="social-link" href="https://www.instagram.com/shikhu5324?igsh=MTNtM3BxbTZnemU4dg==" target="_blank" rel="noreferrer">
              <FiInstagram /> <span>@shikhu5324</span>
            </a>
            <motion.div className="fairy-note" animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }} transition={{ duration: 2.4, repeat: Infinity }}>
              <span>🧚</span>
              <p>Touch the Khushi heart, and all will feel the same.</p>
            </motion.div>
            <motion.button className="hero-button" whileTap={{ scale: 0.96 }}>
              ✨ Begin the journey ✨
            </motion.button>
          </div>

          <div className="info-grid">
            <div className="info-card">
              <FiHeart />
              <h3>Gentle energy</h3>
              <p>A calm and graceful experience crafted just for you.</p>
            </div>
            <div className="info-card">
              <FiFeather />
              <h3>Soft details</h3>
              <p>Motion, flowers, shimmer, and a glow of warmth.</p>
            </div>
            <div className="info-card">
              <FiStar />
              <h3>Warm wishes</h3>
              <p>Kindness, elegance, and a little magic around every corner.</p>
            </div>
          </div>
        </motion.section>

        <section className="premium-section wishes-section">
          <div className="section-heading">
            <p className="section-eyebrow">Positive Wishes</p>
            <h2>Little words with big light</h2>
          </div>
          <div className="card-grid">
            {positiveWishes.map((wish, index) => (
              <motion.article key={wish} className="glass-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
                <FiZap />
                <p>{wish}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="premium-section shayari-section">
          <div className="section-heading">
            <p className="section-eyebrow">Hindi Shayari Book</p>
            <h2>Turn the page into a dreamy memory</h2>
          </div>
          <div className="shayari-grid">
            {shayari.map((line, index) => (
              <motion.article key={line} className="shayari-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.025 }}>
                <span>{index + 1}</span>
                <p>{line}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="premium-section heart-section">
          <div className="section-heading">
            <p className="section-eyebrow">Heart Universe</p>
            <h2>Let the heart beat with bloom and glow</h2>
          </div>
          <div className="heart-stage">
            <motion.button
              className="heart-button"
              onClick={() => { triggerBurst(); setMouseHover(true); setTimeout(() => setMouseHover(false), 550); }}
              animate={{ scale: mouseHover ? 1.06 : 1, y: [0, -8, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span>❤️</span>
              <small>KHUSHI</small>
            </motion.button>
            <motion.div className="fairy-halo" animate={{ scale: [1, 1.04, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 2.8, repeat: Infinity }}>
              <span>🧚</span>
              <small>soft glow</small>
            </motion.div>
            <AnimatePresence>
              {burstPieces.map((piece) => (
                <motion.span
                  key={piece.id}
                  className="burst-piece"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1.4, x: `${(Math.random() - 0.5) * 220}px`, y: `${(Math.random() - 0.5) * 220}px` }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ duration: 0.8 }}
                  style={{ left: piece.left, top: piece.top, color: piece.color }}
                >
                  ✦
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        </section>

        <section className="premium-section butterfly-section">
          <div className="section-heading">
            <p className="section-eyebrow">Butterfly Garden</p>
            <h2>Fluttering wishes that follow your motion</h2>
          </div>
          <div className="butterfly-stage">
            {['🦋', '🦋', '🦋'].map((icon, index) => (
              <motion.div
                key={index}
                className="butterfly"
                animate={{ x: [0, cursorPosition.x / 16, 0], y: [0, cursorPosition.y / 16, 0] }}
                transition={{ duration: 1.4 + index * 0.15, repeat: Infinity, repeatType: 'mirror' }}
              >
                {icon}
              </motion.div>
            ))}
            <motion.button className="wish-card" onClick={() => setSelectedWish(butterflyWishes[(butterflyWishes.indexOf(selectedWish) + 1) % butterflyWishes.length])} whileTap={{ scale: 0.96 }}>
              <FiSmile />
              <p>{selectedWish}</p>
            </motion.button>
          </div>
        </section>

        <section className="premium-section flower-section">
          <div className="section-heading">
            <p className="section-eyebrow">Flower Garden</p>
            <h2>Thirty blooms, one radiant message at a time</h2>
          </div>
          <div className="flower-grid">
            {flowerMessages.map((flower) => (
              <motion.button key={flower.id} className="flower-chip" onClick={() => setSelectedFlower(flower)} whileHover={{ y: -4, scale: 1.03 }}>
                <span>{flower.emoji}</span>
                <small>{flower.id + 1}</small>
              </motion.button>
            ))}
          </div>
          <div className="message-banner">{selectedFlower.message}</div>
        </section>

        <section className="premium-section night-section">
          <div className="section-heading">
            <p className="section-eyebrow">Night Sky</p>
            <h2>Tap a star and let a quote glow</h2>
          </div>
          <div className="star-row">
            {stars.map((quote, index) => (
              <motion.button key={quote} className="star-button" onClick={() => setSelectedQuote(quote)} whileHover={{ scale: 1.06 }}>
                ⭐
              </motion.button>
            ))}
          </div>
          <div className="message-banner">{selectedQuote}</div>
        </section>

        <section className="premium-section gallery-section">
          <div className="section-heading">
            <p className="section-eyebrow">Gallery</p>
            <h2>A luminous memory wall</h2>
          </div>
          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <motion.button key={item.title} className="gallery-card" style={{ background: item.gradient }} onClick={() => setSelectedImage(item)} whileHover={{ y: -6, scale: 1.01 }}>
                <span>{item.emoji}</span>
                <strong>{item.title}</strong>
              </motion.button>
            ))}
          </div>
        </section>

        <section className="premium-section gift-section">
          <div className="section-heading">
            <p className="section-eyebrow">Gift Box</p>
            <h2>Open the final surprise</h2>
          </div>
          <div className="gift-stage">
            <motion.button className={`gift-box ${giftOpen ? 'open' : ''}`} onClick={() => setGiftOpen(!giftOpen)} whileTap={{ scale: 0.96 }}>
              <span className="gift-lid" />
              <span className="gift-body" />
            </motion.button>
            {giftOpen && (
              <motion.div className="gift-message" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
                <h3>Thank You Khushi 🌸</h3>
                <p>May your life always be full of happiness. Keep Smiling.</p>
              </motion.div>
            )}
          </div>
        </section>

        <section className="premium-section letter-section">
          <div className="section-heading">
            <p className="section-eyebrow">Final Page</p>
            <h2>A handwritten letter of love</h2>
          </div>
          <motion.div className="letter-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p>Dear Khushi,</p>
            <p>May every day feel like a gentle sunrise, and may your heart remain open to sweetness, grace, and endless joy. I hope this little place feels as warm and lovely as the wish behind it.</p>
            <p>With affection and a smile,</p>
            <strong>Your little universe 🌸</strong>
          </motion.div>
        </section>

        <Suspense fallback={<div className="three-fallback">Loading immersive background...</div>}>
          <div className="three-wrapper">
            <ThreeScene />
          </div>
        </Suspense>
      </motion.main>
    </div>
  );
}
