/**
 * BEAT 0a · announcement strip (§11, page chrome).
 * "25,000+ CLIENTS TRANSFORMED | TRUSTED ACROSS 20+ COUNTRIES", verbatim,
 * each figure lifted into a chip. Rendered twice: the second run is the
 * seamless loop for the phone marquee, hidden on desktop and from AT.
 */
const ITEMS = [
  { pre: '', num: '25,000+', post: 'Clients Transformed' },
  { pre: 'Trusted Across', num: '20+', post: 'Countries' },
] as const;

function Run() {
  return (
    <span className="sdp-announce-copy">
      {ITEMS.map((it, i) => (
        <span className="sdp-announce-item" key={it.num}>
          {i > 0 && (
            <span className="sdp-announce-sep" aria-hidden>
              |
            </span>
          )}
          {it.pre && <span className="sdp-announce-label">{it.pre}</span>}
          <b className="sdp-announce-num">{it.num}</b>
          <span className="sdp-announce-label">{it.post}</span>
        </span>
      ))}
    </span>
  );
}

export function AnnounceStrip() {
  return (
    <div className="sdp-announce" role="note">
      <span className="sdp-announce-dot" aria-hidden />
      <span className="sdp-announce-track">
        <Run />
        <span className="sdp-announce-dup" aria-hidden>
          <Run />
        </span>
      </span>
    </div>
  );
}
