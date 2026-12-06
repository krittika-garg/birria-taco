import { Link } from 'react-router-dom';
import { wrapped } from '../mock';

export function Wrapped() {
  return (
    <main className="screen wrapped">
      <div className="story-bars" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => <span key={n} className={n <= 3 ? 'on' : ''} />)}
      </div>
      <span className="eyebrow light">Palate Wrapped · {wrapped.year}</span>
      <div className="stack tight big-stat">
        <span>This year you ate at</span>
        <strong className="huge">{wrapped.places}</strong>
        <span className="display">places. {wrapped.topCuisineCount} of them were {wrapped.topCuisine}.</span>
      </div>
      <div className="card">
        <span className="eyebrow">Your #1</span>
        <span className="display small">{wrapped.number1}</span>
        <span className="muted small">Beat {wrapped.beat} other places in head-to-heads.</span>
      </div>
      <div className="stats two">
        <div className="stat outline"><span>Home turf</span><strong>{wrapped.homeTurf}</strong></div>
        <div className="stat outline"><span>Most eaten with</span><strong>{wrapped.eatenWith}</strong></div>
      </div>
      <button className="btn cookie-btn">Share my crumb trail</button>
      <Link className="btn link light" to="/me">Close</Link>
    </main>
  );
}
