import { useState } from 'react';
import { Icon } from '../components/Icon';
import { nearbyNote } from '../mock';

/** Fortune-cookie notes: only open when you're at the place. Mock data for now. */
export function Nearby() {
  const [open, setOpen] = useState(false);

  return (
    <main className="screen flush">
      <div className="mini-map" aria-hidden="true">
        <span className="road h" style={{ top: 90 }} />
        <span className="road h" style={{ top: 210 }} />
        <span className="road v" style={{ left: '31%' }} />
        <span className="road v" style={{ left: '72%' }} />
        <span className="park" />
        <span className="you" />
        <span className="note-pin">
          <svg width="26" height="26" viewBox="0 0 36 36"><path d="M4 22c0-9 7-15 14-15s14 6 14 15c-5-4-9-5-14-5s-9 1-14 5z" fill="#D9A05B" stroke="#8A5A2B" strokeWidth="1.5" /></svg>
        </span>
        <span className="here">You're at {nearbyNote.place}</span>
      </div>

      <div className="sheet">
        <span className="eyebrow">A crumb was left here for you</span>
        <h1 className="display">Someone left you a fortune cookie</h1>

        {!open ? (
          <button className="fortune" onClick={() => setOpen(true)} aria-label="Tap to crack the cookie open">
            <svg width="120" height="80" viewBox="0 0 120 80" aria-hidden="true">
              <path d="M8 58C8 28 32 10 60 10s52 18 52 48C96 46 80 42 60 42S24 46 8 58z" fill="#D9A05B" stroke="#8A5A2B" strokeWidth="3" strokeLinejoin="round" />
              <path d="M60 12c-6 10-6 22 0 30" fill="none" stroke="#8A5A2B" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <strong>Tap to crack it open</strong>
          </button>
        ) : (
          <div className="stack cracked">
            <div className="halves" aria-hidden="true">
              <svg width="70" height="56" viewBox="0 0 70 56"><path d="M6 44C6 22 22 8 40 8l-4 16 8 8-6 12C26 40 14 40 6 44z" fill="#D9A05B" stroke="#8A5A2B" strokeWidth="3" strokeLinejoin="round" /></svg>
              <svg width="70" height="56" viewBox="0 0 70 56"><path d="M64 44C64 22 48 8 30 8l4 16-8 8 6 12c12-4 24-4 32 0z" fill="#D9A05B" stroke="#8A5A2B" strokeWidth="3" strokeLinejoin="round" /></svg>
            </div>
            <p className="slip">{nearbyNote.text}</p>
            <span className="muted small center">Left by someone who's been here · {nearbyNote.left}</span>
            <div className="row">
              <button className="btn primary grow">Leave one back</button>
              <button className="btn grow">Save to jar</button>
            </div>
          </div>
        )}

        <p className="muted small row tight footnote"><Icon name="lock" size={16} /> Notes only open when you're within 50 m.</p>
      </div>
    </main>
  );
}
