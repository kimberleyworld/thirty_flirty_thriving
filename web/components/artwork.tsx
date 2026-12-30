export function WordArt({ title = "My 30th Birthday!", level = 1, mobileLines }: { title?: string; level?: 1 | 2; mobileLines?: [string, string] }) {
  const Heading = level === 1 ? "h1" : "h2";
  const width = level === 1 ? 950 : Math.max(300, title.length * 65);

  return (
    <Heading className="wordart-heading w-full">
      <span className="sr-only">{title}</span>
      <svg aria-hidden="true" className={`wordart-desktop block w-full ${level === 1 ? "mx-auto" : ""}`} style={{ maxWidth: level === 1 ? width : width * 0.7 }} viewBox={`0 0 ${width} 160`}>
        <defs>
          <linearGradient id="wordart-rainbow" x1="30" x2={width - 30} y1="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#862580" /><stop offset=".19" stopColor="#a72e30" />
            <stop offset=".34" stopColor="#ad5b03" /><stop offset=".46" stopColor="#8e7400" />
            <stop offset=".62" stopColor="#497a10" /><stop offset=".79" stopColor="#124d85" />
            <stop offset="1" stopColor="#561780" />
          </linearGradient>
          <text id="wordart-letters" className="font-wordart" x="31" y="117" fontSize="123" fontWeight="700" textLength={width - 72} lengthAdjust="spacingAndGlyphs">{title}</text>
        </defs>
        <use href="#wordart-letters" transform="matrix(1 0 .38 .31 -45 93)" fill="#a5a5a5" />
        <use href="#wordart-letters" fill="url(#wordart-rainbow)" />
      </svg>
      {mobileLines && (
        <svg aria-hidden="true" className="wordart-mobile mx-auto hidden w-full" viewBox="0 0 950 260">
          <defs>
            <linearGradient id="wordart-rainbow-mobile" x1="30" x2="920" y1="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#862580" /><stop offset=".19" stopColor="#a72e30" />
              <stop offset=".34" stopColor="#ad5b03" /><stop offset=".46" stopColor="#8e7400" />
              <stop offset=".62" stopColor="#497a10" /><stop offset=".79" stopColor="#124d85" />
              <stop offset="1" stopColor="#561780" />
            </linearGradient>
            <text id="wordart-letters-mobile-1" className="font-wordart" x="31" y="105" fontSize="123" fontWeight="700" textLength="888" lengthAdjust="spacingAndGlyphs">{mobileLines[0]}</text>
            <text id="wordart-letters-mobile-2" className="font-wordart" x="31" y="225" fontSize="123" fontWeight="700" textLength="888" lengthAdjust="spacingAndGlyphs">{mobileLines[1]}</text>
          </defs>
          {mobileLines.map((_, index) => (
            <g key={index}>
              <use href={`#wordart-letters-mobile-${index + 1}`} transform={index === 0 ? "matrix(1 0 .38 .31 -45 81)" : "matrix(1 0 .38 .31 -45 201)"} fill="#a5a5a5" />
              <use href={`#wordart-letters-mobile-${index + 1}`} fill="url(#wordart-rainbow-mobile)" />
            </g>
          ))}
        </svg>
      )}
    </Heading>
  );
}

export function Cake() {
  return (
    <svg role="img" aria-label="Pixel art of a pink birthday cake with two lit candles and confetti" viewBox="0 0 350 330" className="mx-auto h-full max-w-full">
      <g shapeRendering="crispEdges">
        <path fill="#2b2045" d="M35 264h280v15h-15v15H50v-15H35zM66 173h17v-22h19v-18h146v18h19v22h17v93H66zM122 83h31v65h-31zM193 83h31v65h-31z"/>
        <path fill="#ded2ff" d="M47 267h256v11H287v6H63v-6H47z"/>
        <path fill="#a38ae7" d="M70 277h210v7H70z"/>
        <path fill="#fb88bb" d="M77 179h196v75H77z"/>
        <path fill="#e74c92" d="M77 214h196v16H77zm0 34h196v6H77z"/>
        <path fill="#ffbcd8" d="M77 197h196v12H77zm0 35h196v12H77z"/>
        <path fill="#fff5e1" d="M94 159h18v-15h126v15h18v18h17v23h-18v10h-20v-15h-24v10h-19v-10h-26v15h-20v-15h-25v10h-19v-10H77v-18h17z"/>
        <path fill="#ffd2e9" d="M95 176h161v10H95zm24-26h113v9H119z"/>
        <path fill="#9568e8" d="M130 91h15v64h-15z"/>
        <path fill="#69d8ed" d="M201 91h15v64h-15z"/>
        <path fill="#fff6e2" d="M130 102h15v7h-15zm0 17h15v7h-15zm71-17h15v7h-15zm0 17h15v7h-15z"/>
        <path fill="#2b2045" d="M129 42h15v12h9v25h-31V56h7zm71-8h15v12h9v32h-31V49h7z"/>
        <path fill="#ff9a45" d="M133 53h8v10h5v9h-17v-9h4zm71-8h8v10h5v16h-17V57h4z"/>
        <path fill="#fff386" d="M135 63h6v9h-6zm71-4h7v12h-7z"/>
        <path fill="#e566a7" d="M33 52h10v10h10v9H43v10H33V71H23v-9h10zm255 58h8v8h8v8h-8v8h-8v-8h-8v-8h8zM38 185h10v10H38z"/>
        <path fill="#8f6be4" d="M271 46h9v9h-9zm47 124h10v10h-10zM71 108h9v9h-9z"/>
        <path fill="#4fa8c6" d="M97 42h8v12h-8zm197 159h12v8h-12zM49 139h13v8H49z"/>
        <path fill="#e68b39" d="M242 86h10v10h-10zM24 107h9v9h-9zm291-34h10v10h-10z"/>
        <path fill="#9865c9" d="M160 162h9v6h-9zm52 8h9v6h-9zm-100 1h9v6h-9z"/>
      </g>
    </svg>
  );
}

export function TopicArt({ kind }: { kind: "cone" | "grid" | "clock" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 100" className="mx-auto h-full max-w-full" fill="none" stroke="#272147" strokeWidth="4" strokeLinejoin="round">
      {kind === "cone" ? <>
        <path d="M28 77 50 18h20l22 59" fill="#ff8b43" />
        <path d="m43 37-6 16h46l-6-16M33 65l-5 12h64l-5-12" fill="#fff6e2" />
        <path d="M21 77h78v12H21z" fill="#ff8b43" />
      </> : kind === "grid" ? <>
        <path d="M48 91 56 15h8l8 76M52 43h16M51 62h18M49 81h22M56 19l12 24-17 19 20 19M64 19 52 43l17 19-20 19M29 54v-8l26-16h10l26 16v8M36 74v-8l16-12h16l16 12v8" />
        <path d="m93 12-9 14h9l-5 13 15-18H93l6-9z" fill="#ffde77" strokeWidth="2" />
      </> : <>
        <path d="M52 8h16v14H52zM81 25l8-8 8 8-8 8" fill="#ffd780" />
        <circle cx="60" cy="57" r="35" fill="#b197f6" />
        <circle cx="60" cy="57" r="26" fill="#fff7e8" />
        <path d="M60 38v19l12 6M60 33v6m24 18h-6M60 81v-6M36 57h6" />
      </>}
    </svg>
  );
}
