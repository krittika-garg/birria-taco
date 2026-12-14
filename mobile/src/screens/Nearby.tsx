import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Crumbs } from '../components/Cookie';
import { Icon } from '../components/Icon';
import { dur, ease, spring, t } from '../motion';
import { nearbyNote } from '../mock';

/** Fortune-cookie notes: only open when you're at the place. Mock data for now. */
export function Nearby() {
  const [open, setOpen] = useState(false);

  return (
    <main className="nearby">
      <Map />
      <span className="here">You're at {nearbyNote.place}</span>

      <motion.div className="nearby-card" layout transition={spring.gentle}>
        <motion.h1 layout="position" className="display">Someone left you a fortune cookie</motion.h1>

        <AnimatePresence mode="popLayout" initial={false}>
          {!open ? (
            <motion.button key="closed" className="fortune" onClick={() => setOpen(true)} aria-label="Tap to crack the cookie open"
              whileTap={{ scale: 0.92, rotate: -5 }} transition={spring.bouncy} exit={{ opacity: 0, transition: t.exit(0.1) }}>
              <FortuneCookie width={190} />
              <span className="btn primary">Tap to crack it open</span>
            </motion.button>
          ) : (
            <motion.div key="open" className="stack loose">
              <div className="halves" aria-hidden="true">
                <motion.span initial={{ x: 0, rotate: 0 }} animate={{ x: -34, y: 6, rotate: -24 }} transition={spring.bouncy}><FortuneCookie width={84} half="left" /></motion.span>
                <motion.span initial={{ x: 0, rotate: 0 }} animate={{ x: 34, y: 6, rotate: 24 }} transition={spring.bouncy}><FortuneCookie width={84} half="right" /></motion.span>
                <Crumbs />
              </div>
              {/* The slip unrolls from its middle. */}
              <motion.p className="slip" role="status" initial={{ clipPath: 'inset(0% 50% 0% 50%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ duration: dur.large, ease: ease.ios, delay: 0.15 }}>{nearbyNote.text}</motion.p>
              <span className="footnote center">Left by someone who's been here · {nearbyNote.left}</span>
              <div className="pair">
                <button className="btn primary">Leave one back</button>
                <button className="btn">Save to jar</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.p layout="position" className="footnote lock-note"><Icon name="lock" size={15} /> Notes only open when you're within 50 m.</motion.p>
      </motion.div>
    </main>
  );
}

/** A drawn stand-in for the real map. */
function Map() {
  return (
    <svg className="map" viewBox="0 0 390 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="390" height="420" fill="#F3F1EC" />
      <path d="M-10 330C60 300 90 350 160 340S300 400 400 370V430H-10Z" fill="#BFE0F2" />
      <rect x="22" y="196" width="104" height="86" rx="14" fill="#CBE5B4" />
      <g fill="#E6E2DA">
        <rect x="26" y="24" width="96" height="60" rx="8" /><rect x="160" y="24" width="110" height="60" rx="8" /><rect x="306" y="24" width="90" height="60" rx="8" />
        <rect x="26" y="118" width="96" height="50" rx="8" /><rect x="160" y="222" width="50" height="62" rx="8" /><rect x="306" y="118" width="90" height="50" rx="8" /><rect x="306" y="208" width="90" height="90" rx="8" />
      </g>
      <g fill="none" stroke="#fff" strokeLinecap="round">
        <path d="M-10 101H400M-10 186C120 180 250 200 400 184M141-10V330M288-10V360" strokeWidth="18" />
        <path d="M74-10V101M215 101V330M-10 306C80 290 190 316 400 316" strokeWidth="9" />
      </g>
      <circle className="you-pulse" cx="215" cy="187" r="30" fill="#1E7CF2" opacity="0.18" />
      <circle cx="215" cy="187" r="10" fill="#1E7CF2" stroke="#fff" strokeWidth="4" />
      <g transform="translate(268 150)">
        <path d="M0 46C-6 34-26 28-26 2a26 26 0 0 1 52 0C26 28 6 34 0 46Z" fill="var(--accent)" />
        <g transform="translate(-17 -9) scale(0.285)"><FortunePaths line="#fff" /></g>
      </g>
    </svg>
  );
}

const HALVES = { left: '0 0 60 72', right: '60 0 60 72' };

/** The whole fortune cookie, or one half of it once it's cracked. */
function FortuneCookie({ width, half }: { width: number; half?: keyof typeof HALVES }) {
  return (
    <svg width={width} viewBox={half ? HALVES[half] : '0 0 120 72'} aria-hidden="true">
      <FortunePaths line="var(--crust)" />
    </svg>
  );
}

function FortunePaths({ line }: { line: string }) {
  return (
    <>
      <path d="M8 50C4 24 30 6 60 6s56 18 52 44c-2 15-19 20-30 10-8-7-13-16-22-16s-14 9-22 16C27 70 10 65 8 50z"
        fill="var(--dough)" stroke={line} strokeWidth="4" strokeLinejoin="round" />
      <path d="M60 7c-7 10-7 26 0 36" fill="none" stroke={line} strokeWidth="3" strokeLinecap="round" />
      <path d="M20 35c6-9 14-14 24-17" fill="none" stroke="var(--dough-light)" strokeWidth="5" strokeLinecap="round" />
    </>
  );
}
