import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Music2, VolumeX, Sparkles } from 'lucide-react';
import './style.css';

function App() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const openLetter = async () => {
    setOpened(true);
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch (error) {
        setPlaying(false);
      }
    }
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch (error) {
        setPlaying(false);
      }
    }
  };

  return (
    <main className="page">
      <div className="glow glow-a" />
      <div className="glow glow-b" />
      <audio ref={audioRef} src="/birthday-song.mp3" loop preload="auto" />

      <header className="header">
        <span className="brand">a little gift <Heart size={13} fill="currentColor" /></span>
        {opened && <button className="music-button" onClick={toggleMusic}>
          {playing ? <Music2 size={16}/> : <VolumeX size={16}/>}
          <span>{playing ? 'Music on' : 'Music off'}</span>
        </button>}
      </header>

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.section key="intro" className="content"
            initial={{opacity:0, y:15}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.97}}
            transition={{duration:.45}}>
            <div className="eyebrow"><Sparkles size={14}/> A LITTLE SURPRISE FOR YOU</div>
            <p className="script">Someone special deserves</p>
            <h1>A little<br/><em>magic.</em></h1>
            <p className="subtext">There is a little note waiting for you.</p>

            <button className="envelope-button" onClick={openLetter} aria-label="Open your birthday letter">
              <motion.div className="envelope" whileHover={{y:-8, rotate:-2}} whileTap={{scale:.96}}>
                <div className="letter-peek"><Heart size={25} fill="currentColor"/></div>
                <div className="flap"/>
                <div className="front-left"/>
                <div className="front-right"/>
                <div className="seal"><Heart size={18} fill="currentColor"/></div>
              </motion.div>
            </button>
            <p className="tap-hint">TAP THE ENVELOPE TO OPEN</p>
          </motion.section>
        ) : (
          <motion.section key="greeting" className="content greeting"
            initial={{opacity:0,y:24}} animate={{opacity:1,y:0}}
            transition={{duration:.8, ease:'easeOut'}}>
            <motion.div className="heart-mark" initial={{scale:0}} animate={{scale:1}}
              transition={{type:'spring', delay:.2}}><Heart size={27} fill="currentColor"/></motion.div>
            <div className="eyebrow">TODAY IS YOUR DAY</div>
            <p className="script">To someone truly special</p>
            <h1>Happy Birthday,<br/><em>Shoruq!</em></h1>
            <div className="divider"><span/>♡<span/></div>
            <p className="message">
              I hope your birthday is as lovely as the happiness you bring
              to the people around you. May this new year of your life be
              filled with beautiful moments, peaceful days, endless laughter,
              and everything your heart wishes for.
            </p>
            <p className="closing">You deserve all the beautiful things. <Heart size={15} fill="currentColor"/></p>
            <div className="sparkles">✦　♡　✧　♡　✦</div>
            <button className="replay" onClick={() => setOpened(false)}>Read it again</button>
          </motion.section>
        )}
      </AnimatePresence>

      <footer>MADE WITH CARE, JUST FOR SHORUQ <span>✦</span></footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);