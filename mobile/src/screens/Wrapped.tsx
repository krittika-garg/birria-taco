import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CookieMark } from '../components/Cookie';
import { Icon } from '../components/Icon';
import { dur, ease, spring, t } from '../motion';
import { wrapped } from '../mock';

const COLORS = ['tint-tomato', 'tint-mustard', 'tint-olive', 'tint-sky'];

/** Palate Wrapped as a story: tap the sides or use the arrow keys, pull down to leave. */
export function Wrapped() {
  const navigate = useNavigate();
  const opened = useLocation().key !== 'default';
  const [slide, setSlide] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const last = COLORS.length - 1;
  const step = (by: number) => setSlide((now) => Math.min(last, Math.max(0, now + by)));

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'ArrowRight') setSlide((now) => Math.min(last, now + 1));
      if (event.key === 'ArrowLeft') setSlide((now) => Math.max(0, now - 1));
      if (event.key === 'Escape') setLeaving(true);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [last]);

  return (
    <motion.main className={`story ${COLORS[slide]}`} initial={opened && { y: '100%' }} animate={{ y: leaving ? '100%' : 0 }} transition={t.slide}
      onAnimationComplete={() => leaving && navigate('/me')}
      drag="y" dragSnapToOrigin dragConstraints={{ top: 0 }} dragElastic={{ top: 0 }}
      onDragEnd={(_, { offset, velocity }) => (offset.y > 140 || velocity.y > 600) && setLeaving(true)}>
      <div className="story-head">
        <div className="segments" aria-hidden="true">
          {COLORS.map((color, i) => (
            <span key={color}><motion.span initial={false} animate={{ x: i <= slide ? '0%' : '-101%' }} transition={t.enter(dur.medium)} /></span>
          ))}
        </div>
        <div className="row">
          <h1 className="headline">Palate Wrapped {wrapped.year}</h1>
          <button className="round-btn glass" aria-label="Close" onClick={() => setLeaving(true)}><Icon name="close" size={18} /></button>
        </div>
      </div>

      <button className="story-zone left" aria-label="Previous" disabled={slide === 0} onClick={() => step(-1)} />
      <button className="story-zone right" aria-label="Next" disabled={slide === last} onClick={() => step(1)} />

      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={slide} className="story-slide" aria-live="polite"
          initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.04, transition: t.exit() }}
          transition={{ duration: dur.medium, ease: ease.out }}>
          {slide === 0 && (
            <>
              <CookieCount />
              <p className="story-line">This year you ate at <strong className="huge">{wrapped.places}</strong> places.</p>
            </>
          )}
          {slide === 1 && (
            <>
              <CookieCount left={wrapped.topCuisineCount} />
              <p className="story-line"><strong className="huge">{wrapped.topCuisineCount}</strong> of them were {wrapped.topCuisine}.</p>
            </>
          )}
          {slide === 2 && (
            <>
              <motion.span className="story-cookie" initial={{ rotate: -90, scale: 0.6 }} animate={{ rotate: -8, scale: 1 }} transition={spring.bouncy}>
                <CookieMark size="100%" mood="liked" />
              </motion.span>
              <p className="story-line">Your #1: {wrapped.number1}</p>
              <p className="story-note">Beat {wrapped.beat} other places in head-to-heads.</p>
            </>
          )}
          {slide === 3 && (
            <>
              <div className="story-pair" aria-hidden="true">
                <motion.span initial={{ x: -80, rotate: -50 }} animate={{ x: 0, rotate: -10 }} transition={spring.bouncy}><CookieMark size="min(46vw, 27dvh)" mood="liked" /></motion.span>
                <motion.span initial={{ x: 80, rotate: 50 }} animate={{ x: 0, rotate: 12 }} transition={spring.bouncy}><CookieMark size="min(46vw, 27dvh)" mood="liked" bites={1} /></motion.span>
              </div>
              <dl className="story-facts">
                <div><dt>Home turf</dt><dd>{wrapped.homeTurf}</dd></div>
                <div><dt>Most eaten with</dt><dd>{wrapped.eatenWith}</dd></div>
              </dl>
              <button className="btn dark">Share my crumb trail</button>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.main>
  );
}

/** One cookie per place this year. With `left`, the rest fade back. */
function CookieCount({ left = wrapped.places }: { left?: number }) {
  return (
    <div className="cookie-count" aria-hidden="true">
      {Array.from({ length: wrapped.places }, (_, i) => (
        <motion.span key={i} initial={{ scale: 0.5, opacity: 0, rotate: -60 }} animate={{ scale: i < left ? 1 : 0.7, opacity: i < left ? 1 : 0.25, rotate: i * 47 }}
          transition={{ ...spring.gentle, delay: i * 0.02 }}><CookieMark size="100%" /></motion.span>
      ))}
    </div>
  );
}
