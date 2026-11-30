import { useState } from 'react'

// The sample flip-through book. Spreads are passed in as JSX so the pages stay plain markup.
export default function MagazineViewer({ spreads, titles }) {
  const [i, setI] = useState(0)
  const last = spreads.length - 1
  const go = (n) => setI(Math.max(0, Math.min(last, n)))
  return (
    <div className="nw-mbwrap" id="mb">
      <div className="nw-mt">
        <b>{titles[i]}</b>
        <span aria-live="polite">Spread {i + 1} of {spreads.length}. Sample pages.</span>
      </div>
      <div className="nw-spread">
        <div className="nw-sp nw-on" key={i}>{spreads[i]}</div>
      </div>
      <div className="nw-mnav">
        <button type="button" onClick={() => go(i - 1)} disabled={i === 0}>{'‹'} Previous</button>
        <div className="nw-dts" role="group" aria-label="Choose a spread">
          {spreads.map((_, k) => (
            <i key={k} role="button" tabIndex={0} aria-label={`Go to ${titles[k]}`} aria-current={k === i} className={k === i ? 'nw-on' : ''} onClick={() => go(k)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(k) } }} />
          ))}
        </div>
        <button type="button" onClick={() => go(i + 1)} disabled={i === last}>Next {'›'}</button>
      </div>
    </div>
  )
}
