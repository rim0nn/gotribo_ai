"use client";

import { useEffect, useRef, useState } from "react";

const GREETINGS = [
  "Need a little help? \u2708\ufe0f",
  "Where to next? \ud83c\udf0d",
  "Ready for takeoff? \ud83e\udded",
  "Let's plan a trip \ud83d\uddfa\ufe0f",
];

const BLINK_MS = 150;

/** Small head-only face, used inside the chat panel. */
export function RoboAvatar({ className = "", mood = "happy" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="4" y="21" width="4" height="9" rx="2" className="fill-sky-300" />
      <rect x="40" y="21" width="4" height="9" rx="2" className="fill-sky-300" />
      <rect x="8" y="13" width="32" height="26" rx="9" className="fill-white" />
      <rect x="8" y="13" width="32" height="26" rx="9" fill="none" strokeWidth="1.5" className="stroke-sky-200" />
      <rect x="13" y="18" width="22" height="15" rx="5" className="fill-slate-100" />

      {mood === "wink" ? (
        <>
          <circle cx="19" cy="24.5" r="2.4" className="fill-slate-800" />
          <path d="M26.4 25.2q2.8-3 5.6 0" fill="none" strokeWidth="1.8" strokeLinecap="round" className="stroke-slate-800" />
        </>
      ) : mood === "sleep" ? (
        <>
          <path d="M16.5 24.5q2.5 2 5 0" fill="none" strokeWidth="1.6" strokeLinecap="round" className="stroke-slate-800" />
          <path d="M26.5 24.5q2.5 2 5 0" fill="none" strokeWidth="1.6" strokeLinecap="round" className="stroke-slate-800" />
        </>
      ) : (
        <>
          <circle cx="19" cy="24.5" r="2.4" className="fill-slate-800" />
          <circle cx="29" cy="24.5" r="2.4" className="fill-slate-800" />
        </>
      )}

      <path d="M20 29.6q4 2.8 8 0" fill="none" strokeWidth="1.6" strokeLinecap="round" className="stroke-slate-800" />
    </svg>
  );
}

/** Full-body 3D-ish robo standing on the ledge. */
function RoboBody({ blinking, waving }) {
  return (
    <svg viewBox="0 0 160 184" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="tiko-shell" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#f5f9fe" />
          <stop offset="1" stopColor="#d5e2f1" />
        </linearGradient>
        <linearGradient id="tiko-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#eef5fd" />
          <stop offset="1" stopColor="#cddcee" />
        </linearGradient>
        <linearGradient id="tiko-visor" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#1b3348" />
          <stop offset="1" stopColor="#0a1624" />
        </linearGradient>
        <linearGradient id="tiko-accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#0d9488" />
        </linearGradient>
        <filter id="tiko-eyeglow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="1.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* backpack peeking out */}
      <rect x="35" y="104" width="21" height="40" rx="9" fill="#f2c078" stroke="#d99a4e" strokeWidth="1.5" />
      <rect x="39" y="112" width="13" height="11" rx="4" fill="#e0a45c" />

      {/* legs and shoes */}
      <rect x="60" y="144" width="14" height="24" rx="7" fill="#cfdcec" />
      <rect x="86" y="144" width="14" height="24" rx="7" fill="#cfdcec" />
      <rect x="52" y="158" width="28" height="16" rx="8" fill="#243449" />
      <rect x="80" y="158" width="28" height="16" rx="8" fill="#243449" />
      <rect x="56" y="160" width="18" height="3.5" rx="1.75" fill="#94a3b8" opacity="0.45" />
      <rect x="84" y="160" width="18" height="3.5" rx="1.75" fill="#94a3b8" opacity="0.45" />

      {/* torso */}
      <rect x="48" y="88" width="64" height="70" rx="30" fill="url(#tiko-body)" stroke="#c6d8ea" strokeWidth="1.5" />
      <ellipse cx="69" cy="106" rx="12" ry="7" fill="#ffffff" opacity="0.6" transform="rotate(-18 69 106)" />
      <circle cx="80" cy="121" r="14" fill="url(#tiko-accent)" />
      <circle cx="80" cy="121" r="14" fill="none" stroke="#ffffff" strokeWidth="1.6" opacity="0.5" />
      <path d="M80 111.5l4.2 9.5-4.2 9.5-4.2-9.5z" fill="#ffffff" />
      <circle cx="80" cy="121" r="2.2" fill="#0e7490" />
      <rect x="62" y="142" width="36" height="3.5" rx="1.75" fill="#c6d8ea" />

      {/* left arm, relaxed */}
      <g transform="rotate(8 41 98)">
        <rect x="34" y="98" width="14" height="38" rx="7" fill="#eef5fc" stroke="#c6d8ea" strokeWidth="1.5" />
        <circle cx="41" cy="140" r="8" fill="#f4f9fe" stroke="#c6d8ea" strokeWidth="1.5" />
      </g>

      {/* neck, ears, head */}
      <rect x="72" y="82" width="16" height="14" rx="6" fill="#b9cadf" />
      <rect x="24" y="50" width="10" height="24" rx="5" fill="url(#tiko-accent)" opacity="0.9" />
      <rect x="126" y="50" width="10" height="24" rx="5" fill="url(#tiko-accent)" opacity="0.9" />

      <rect x="32" y="24" width="96" height="78" rx="34" fill="url(#tiko-shell)" stroke="#c6d8ea" strokeWidth="1.5" />
      <ellipse cx="58" cy="36" rx="18" ry="7" fill="#ffffff" opacity="0.9" transform="rotate(-14 58 36)" />
      <rect x="43" y="37" width="74" height="52" rx="20" fill="url(#tiko-visor)" />
      <ellipse cx="61" cy="45" rx="15" ry="5" fill="#7dd3fc" opacity="0.25" />

      {blinking ? (
        <>
          <rect x="56" y="60" width="16" height="4" rx="2" fill="#67e8f9" />
          <rect x="88" y="60" width="16" height="4" rx="2" fill="#67e8f9" />
        </>
      ) : (
        <>
          <path
            d="M56 65q8-12 16 0"
            fill="none"
            stroke="#67e8f9"
            strokeWidth="5.5"
            strokeLinecap="round"
            filter="url(#tiko-eyeglow)"
          />
          <path
            d="M88 65q8-12 16 0"
            fill="none"
            stroke="#67e8f9"
            strokeWidth="5.5"
            strokeLinecap="round"
            filter="url(#tiko-eyeglow)"
          />
        </>
      )}

      <path d="M72 74q8 8 16 0" fill="none" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" />
      <circle cx="52" cy="68" r="4" fill="#38bdf8" opacity="0.18" />
      <circle cx="108" cy="68" r="4" fill="#38bdf8" opacity="0.18" />

      {/* right arm raised beside the head, drawn last so the wave reads */}
      <g transform="translate(124 108) rotate(24)">
        <g className="robo-arm">
          <rect x="-7" y="-48" width="14" height="52" rx="7" fill="#eef5fc" stroke="#c6d8ea" strokeWidth="1.5" />
          <circle cx="0" cy="-52" r="8.5" fill="#f4f9fe" stroke="#c6d8ea" strokeWidth="1.5" />
          <path
            d="M-3 -62v-6M5 -60v-6M12 -56v-5"
            stroke="#f59e0b"
            strokeWidth="2.6"
            strokeLinecap="round"
            opacity={waving ? 1 : 0.5}
          />
        </g>
      </g>

      {/* antenna */}
      <line x1="80" y1="24" x2="80" y2="9" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <circle cx="80" cy="6" r="12" fill="#38bdf8" opacity="0.2" />
      <circle className="robo-antenna" cx="80" cy="6" r="6" fill="url(#tiko-accent)" stroke="#ffffff" strokeWidth="1.5" />
    </svg>
  );
}

const LEDGE_PATH =
  "M420 470L500 402C520 392 540 389 570 388C615 386 652 383 680 380L680 470Z";

const RIDGE_PATH = "M420 470L500 402C520 392 540 389 570 388C615 386 652 383 680 380";
const ROAD_PATH = "M440 472C520 454 610 444 692 438";

/** Holds a road object. It moves along the road, or stays put when motion is off. */
function Mover({ x, y, begin, still, children }) {
  if (still) {
    return <g transform={`translate(${x} ${y}) rotate(-8)`}>{children}</g>;
  }
  return (
    <g>
      <animateMotion dur="26s" begin={begin} repeatCount="indefinite" rotate="auto" path={ROAD_PATH} />
      {children}
    </g>
  );
}

/** Side-view traffic for the ledge road. */
function Bus() {
  return (
    <g>
      <rect x="-15" y="-10" width="30" height="15" rx="3.5" fill="#f6a23c" />
      <rect x="-12" y="-7" width="24" height="6" rx="1.6" fill="#fff8ea" />
      <rect x="-15" y="2.5" width="30" height="2.6" rx="1.3" fill="#de8b2a" />
      <circle cx="-8" cy="6" r="2.7" fill="#334155" />
      <circle cx="8.5" cy="6" r="2.7" fill="#334155" />
    </g>
  );
}

function Truck() {
  return (
    <g>
      <rect x="-13" y="-9" width="17" height="12" rx="2" fill="#dbe6f1" stroke="#93a8bd" strokeWidth="0.9" />
      <path d="M4-5.5h5.5l3.5 5.5v4H4Z" fill="#7f94a8" />
      <rect x="6" y="-4" width="4.5" height="3" rx="0.8" fill="#bae6fd" />
      <circle cx="-8" cy="4.5" r="2.4" fill="#334155" />
      <circle cx="8.5" cy="4.5" r="2.4" fill="#334155" />
    </g>
  );
}

function Car() {
  return (
    <g>
      <rect x="-9" y="-6" width="18" height="7" rx="2.6" fill="#38bdf8" />
      <path d="M-5.5-6l2.8-3.6h5.6L5.6-6Z" fill="#bbe8fd" />
      <circle cx="-5" cy="2" r="2.1" fill="#334155" />
      <circle cx="5" cy="2" r="2.1" fill="#334155" />
    </g>
  );
}

function Bicycle() {
  return (
    <g fill="none" strokeLinecap="round">
      <circle cx="-5.5" cy="0" r="3.6" stroke="#425466" strokeWidth="1.2" />
      <circle cx="6.5" cy="0" r="3.6" stroke="#425466" strokeWidth="1.2" />
      <path d="M-5.5 0l4-5.5h5.5M2.5-5.5l3 5.5M0-5.5l-2.5 5.5" stroke="#0d9488" strokeWidth="1.3" />
      <circle cx="3" cy="-6.4" r="1.7" fill="#0f172a" stroke="none" />
    </g>
  );
}

function Pine({ x, y, scale = 1, tone = "#4f9a5f" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-2" y="-6" width="4" height="8" rx="1" fill="#7d5a3c" />
      <path d="M0 -34 L-13 -8 L13 -8 Z" fill={tone} />
      <path d="M0 -20 L-16 6 L16 6 Z" fill={tone} />
    </g>
  );
}

function House({ x, y, scale = 1, wall = "#f6ead4", roof = "#b07a52" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-11" y="-14" width="22" height="14" rx="1.5" fill={wall} />
      <path d="M-15-13L0-26L15-13Z" fill={roof} />
      <rect x="-7" y="-9" width="6" height="5" rx="1" fill="#fcd34d" />
      <rect x="3" y="-9" width="5" height="9" rx="0.8" fill="#a9794c" />
      <rect x="8" y="-24" width="3" height="7" fill="#8b6a48" />
    </g>
  );
}

function Birds({ x, y, scale = 1 }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      fill="none"
      stroke="#9db3c9"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.8"
    >
      <path d="M0 0q2.8-2.6 5.6 0" />
      <path d="M5.6 0q2.8-2.6 5.6 0" />
      <path d="M16 8q2.4-2.2 4.8 0" />
      <path d="M20.8 8q2.4-2.2 4.8 0" />
      <path d="M-7 10q2-1.8 4 0" />
      <path d="M-3 10q2-1.8 4 0" />
    </g>
  );
}

function Tourist({ jacket = "#2f7d6b", hat = "#b98a4e", pack = "#d97706" }) {
  return (
    <g>
      <rect x="-2.4" y="-8" width="1.9" height="8" rx="0.9" fill="#334155" />
      <rect x="0.6" y="-8" width="1.9" height="8" rx="0.9" fill="#475569" />
      <rect x="-3.4" y="-15" width="6.6" height="7.6" rx="2.4" fill={jacket} />
      <rect x="1.4" y="-14" width="2.4" height="5.6" rx="1" fill={pack} />
      <circle cx="0" cy="-17.4" r="2.4" fill="#f3c9a4" />
      <path d="M-2.6-18.1a2.6 2.6 0 1 1 5.2 0Z" fill={hat} />
    </g>
  );
}

function TravelScene({ still }) {
  return (
    <svg viewBox="260 40 420 420" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="scene-grass" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#a8db92" />
          <stop offset="0.5" stopColor="#7ec277" />
          <stop offset="1" stopColor="#4f9a5f" />
        </linearGradient>
        <clipPath id="scene-ledge-clip">
          <path d={LEDGE_PATH} />
        </clipPath>
      </defs>

      {/* grassy ledge where the robo stands */}
      <path d={LEDGE_PATH} fill="url(#scene-grass)" />

      {/* scenery on the ledge: soft hills, houses, pines */}
      <g clipPath="url(#scene-ledge-clip)">
        <path
          d="M420 470C468 446 520 424 570 414C612 406 650 402 680 400L680 470Z"
          fill="#e9f8db"
          opacity="0.5"
        />
        <path
          d="M470 470C502 448 540 430 580 422C620 414 652 412 680 410L680 470Z"
          fill="#dff3cf"
          opacity="0.45"
        />
        <House x={470} y={444} scale={0.62} />
        <House x={514} y={432} scale={0.5} wall="#e8f0f7" roof="#8d6b52" />
        <Pine x={440} y={452} scale={0.5} tone="#5aa469" />
        <Pine x={498} y={436} scale={0.42} tone="#4f9a5f" />
        <Pine x={552} y={426} scale={0.34} tone="#5aa469" />
      </g>

      {/* birds over the slope */}
      <Birds x={436} y={404} scale={0.9} />
      <Birds x={492} y={380} scale={0.7} />

      {/* pine on the right, behind the robo */}
      <g transform="translate(644 382)" opacity="0.85">
        <rect x="-2.5" y="-8" width="5" height="12" rx="1.5" fill="#7d5a3c" />
        <path d="M0 -82 L-20 -30 L20 -30 Z" fill="#5aa469" />
        <path d="M0 -54 L-26 2 L26 2 Z" fill="#4f9a5f" />
      </g>

      {/* road along the bottom right */}
      <g clipPath="url(#scene-ledge-clip)">
        <path d={ROAD_PATH} fill="none" stroke="#dfe6ee" strokeWidth="26" strokeLinecap="round" />
        <path
          d={ROAD_PATH}
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeDasharray="7 9"
          strokeLinecap="round"
          opacity="0.95"
        />

        {/* traffic */}
        <Mover x={560} y={450} begin="-2s" still={still}>
          <Bus />
        </Mover>
        <Mover x={600} y={445} begin="-8s" still={still}>
          <Truck />
        </Mover>
        <Mover x={630} y={442} begin="-13s" still={still}>
          <Car />
        </Mover>
        <Mover x={652} y={440} begin="-18s" still={still}>
          <Bicycle />
        </Mover>
        <Mover x={666} y={439} begin="-22s" still={still}>
          <Tourist jacket="#2f7d6b" hat="#b98a4e" pack="#d97706" />
        </Mover>
        <Mover x={676} y={438} begin="-25s" still={still}>
          <Tourist jacket="#b45f7a" hat="#e2d5b5" pack="#3b82a0" />
        </Mover>
      </g>

      {/* barely visible hill and grass, kept inside the ledge */}
      <g clipPath="url(#scene-ledge-clip)">
        <path
          d="M430 470C470 452 530 436 590 428C630 422 660 418 700 414L700 470Z"
          fill="#eefae2"
          opacity="0.22"
        />
        <g stroke="#3f8a52" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7">
          <path d="M566 390v-8M571 392v-10M576 390v-7" />
          <path d="M500 412v-8M505 414v-10M510 412v-7" />
        </g>
        <circle cx="624" cy="402" r="2.4" fill="#fcd34d" />
        <circle cx="540" cy="430" r="2.2" fill="#fda4af" />
      </g>

      {/* lit grass edge */}
      <path d={RIDGE_PATH} fill="none" stroke="#c0e6a8" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function RoboMascot({ open, onToggle }) {
  const [greeting, setGreeting] = useState(0);
  const [bubble, setBubble] = useState(true);
  const [blinking, setBlinking] = useState(false);
  const [waving, setWaving] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [still, setStill] = useState(false);

  const blinkTimer = useRef(null);
  const blinkReset = useRef(null);
  const waveTimer = useRef(null);
  const waveReset = useRef(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (still) return;

    const loop = () => {
      blinkTimer.current = setTimeout(() => {
        setBlinking(true);
        blinkReset.current = setTimeout(() => setBlinking(false), BLINK_MS);
        loop();
      }, 2600 + Math.random() * 2800);
    };
    loop();

    const waveLoop = () => {
      setWaving(true);
      waveReset.current = setTimeout(() => setWaving(false), 1400);
      waveTimer.current = setTimeout(waveLoop, 7000 + Math.random() * 4000);
    };
    waveTimer.current = setTimeout(waveLoop, 4200);

    return () => {
      clearTimeout(blinkTimer.current);
      clearTimeout(blinkReset.current);
      clearTimeout(waveTimer.current);
      clearTimeout(waveReset.current);
    };
  }, [still]);

  useEffect(() => {
    if (still || !bubble || open) return;
    const id = setInterval(() => setGreeting((g) => (g + 1) % GREETINGS.length), 6500);
    return () => clearInterval(id);
  }, [still, bubble, open]);

  function handlePointerMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: px * 6, y: py * -5 });
  }

  function handlePointerLeave() {
    setHovering(false);
    setTilt({ x: 0, y: 0 });
  }

  const isWaving = waving || hovering;

  return (
    <div
      className={`robo-launcher pointer-events-none fixed inset-x-0 bottom-0 z-50 flex origin-bottom-right justify-end transition duration-300 ${
        open ? "pointer-events-none translate-y-8 scale-95 opacity-0" : "opacity-100"
      }`}
    >
      <div className="@container relative aspect-square w-full max-w-[170px] sm:max-w-[240px]">
        <TravelScene still={still} />

        {/* whole scene opens the chat */}
        <button
          type="button"
          onClick={onToggle}
          onPointerEnter={() => setHovering(true)}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          aria-expanded={open}
          aria-controls="gotribo-chat-panel"
          aria-label="Open travel support chat with Tiko the robo"
          className="pointer-events-auto absolute inset-0 z-[5] cursor-pointer bg-transparent focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-sky-400/70"
        />

        {/* robo on the ledge */}
        <div className="pointer-events-none absolute left-[52%] top-[43%] z-10 h-[42.5%] w-[36.9%]">
          <div
            className="h-full w-full transition-transform duration-200 ease-out"
            style={{
              transform: `translate(${tilt.x}px, ${tilt.y}px)`,
              filter: "drop-shadow(0 12px 12px rgba(15, 23, 42, 0.2))",
            }}
          >
            <div className="robo-bob h-full w-full" style={{ animationPlayState: still ? "paused" : "running" }}>
              <RoboBody blinking={blinking} waving={isWaving} />
            </div>
          </div>
        </div>

        {/* speech bubble */}
        {bubble && !open && (
          <div
            key={greeting}
            role="status"
            className="robo-bubble pointer-events-none absolute right-[17%] top-[6%] z-20 w-max max-w-[60%] rounded-[6cqw] rounded-br-md border border-slate-200/90 bg-white px-[4cqw] py-[2.8cqw] font-heading shadow-[0_14px_30px_-14px_rgba(15,23,42,0.4)]"
          >
            <p className="font-heading text-[clamp(10px,3.6cqw,13px)] font-bold tracking-tight text-slate-900">Hey, traveler!</p>
            <p className="mt-0.5 text-[clamp(9px,3.1cqw,11.5px)] leading-snug text-slate-600">{GREETINGS[greeting]}</p>
            <span className="absolute -bottom-[1.2%] right-[48%] h-[3.2cqw] w-[3.2cqw] rotate-45 rounded-br-[1px] border-b border-r border-slate-200/90 bg-white" />
          </div>
        )}

        {/* dismiss greeting */}
        {bubble && !open && (
          <button
            type="button"
            onClick={() => setBubble(false)}
            aria-label="Hide travel greeting"
            className="pointer-events-auto absolute right-0 top-0 z-30 flex h-[clamp(20px,6.6cqw,26px)] w-[clamp(20px,6.6cqw,26px)] cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-500 shadow-sm backdrop-blur transition hover:bg-white hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2f27ce]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="h-3 w-3" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
