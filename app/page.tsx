"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDown, CalendarDays, Flower2, Heart, MapPin, Music2, Pause, Play } from "lucide-react";

const WEDDING_DATE = new Date("2027-02-28T00:00:00+05:30");
const MUSIC_URL = process.env.NEXT_PUBLIC_WEDDING_MUSIC_URL;

function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return useMemo(() => {
    const distance = Math.max(0, WEDDING_DATE.getTime() - now);
    return {
      days: Math.floor(distance / 86_400_000),
      hours: Math.floor((distance / 3_600_000) % 24),
      minutes: Math.floor((distance / 60_000) % 60),
      seconds: Math.floor((distance / 1000) % 60),
      complete: distance === 0,
    };
  }, [now]);
}

function PetalShower() {
  return (
    <div className="petal-layer" aria-hidden="true">
      {Array.from({ length: 28 }, (_, index) => (
        <span
          className="petal"
          key={index}
          style={{
            left: `${(index * 37 + 7) % 100}%`,
            animationDelay: `${(index % 14) * -1.35}s`,
            animationDuration: `${12 + (index % 8) * 1.7}s`,
            transform: `rotate(${index * 31}deg)`,
          }}
        />
      ))}
      {Array.from({ length: 24 }, (_, index) => (
        <span
          className="glow-particle"
          key={`glow-${index}`}
          style={{
            left: `${(index * 43 + 11) % 100}%`,
            top: `${(index * 29 + 8) % 100}%`,
            animationDelay: `${(index % 9) * -0.8}s`,
            animationDuration: `${3.5 + (index % 5) * 0.8}s`,
          }}
        />
      ))}
    </div>
  );
}

function MandapArtwork() {
  return (
    <div className="mandap-artwork traditional-mandap" aria-hidden="true">
      <div className="mandap-glow" />
      <svg className="mandap-illustration" viewBox="0 0 1200 850" preserveAspectRatio="xMidYMid meet" role="presentation">
        <defs>
          <linearGradient id="redWood" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9f3e35" />
            <stop offset=".48" stopColor="#70231f" />
            <stop offset="1" stopColor="#b65a46" />
          </linearGradient>
          <linearGradient id="goldMetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f4d9a0" />
            <stop offset=".5" stopColor="#b77b3d" />
            <stop offset="1" stopColor="#f1d49a" />
          </linearGradient>
          <linearGradient id="ivoryDrape" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f8e8c9" stopOpacity=".95" />
            <stop offset=".5" stopColor="#fff5df" stopOpacity=".68" />
            <stop offset="1" stopColor="#e8c99f" stopOpacity=".92" />
          </linearGradient>
          <g id="redBloom">
            <circle r="7" fill="#8e2828"/><circle cx="-7" r="5" fill="#b4473d"/><circle cx="7" r="5" fill="#b4473d"/>
            <circle cy="-7" r="5" fill="#b4473d"/><circle cy="7" r="5" fill="#b4473d"/><circle r="2.5" fill="#e7bd71"/>
          </g>
          <g id="leaf">
            <path d="M0 0Q-15 -18 -3 -34Q10 -21 0 0" fill="#344f36"/>
            <path d="M0 0Q14 -15 12 -29Q-1 -21 0 0" fill="#526c46"/>
          </g>
        </defs>

        {/* Cascading green foliage and crimson flower strings */}
        <path d="M105 35Q150 130 120 255M190 20Q220 125 205 225M300 18Q320 120 292 205M900 18Q880 120 908 205M1010 20Q980 125 995 225M1095 35Q1050 130 1080 255" fill="none" stroke="#526c46" strokeWidth="3"/>
        {Array.from({length:24},(_,i)=><use key={i} href="#leaf" transform={`translate(${110+i*42} ${50+(i%4)*8}) rotate(${(i%2?1:-1)*12}) scale(.72)`}/> )}
        {Array.from({length:18},(_,i)=><use key={`leaf2-${i}`} href="#leaf" transform={`translate(${135+i*54} ${125+(i%3)*14}) rotate(${(i%2?1:-1)*18}) scale(.62)`}/> )}
        {[[120,190],[160,225],[270,175],[340,130],[860,130],[930,175],[1040,225],[1080,190],[410,95],[790,95]].map(([x,y],i)=><use key={i} href="#redBloom" transform={`translate(${x} ${y}) scale(1.35)`}/> )}

        {/* Antique brass hanging temple lamps */}
        {[255,390,810,945].map((x,i)=><g key={i} transform={`translate(${x} ${115+(i%2)*55})`} stroke="url(#goldMetal)" strokeWidth="3" fill="none">
          <path d="M0 -65V-5M-8 -5Q0 7 8 -5L14 20Q0 42 -14 20Z" fill="#b47a43" fillOpacity=".24"/>
          <path d="M-17 20H17L11 32H-11Z" fill="#b47a43" fillOpacity=".28"/>
          <circle cy="43" r="3" fill="#e9c783" stroke="none"/>
        </g>)}

        {/* Domed red carved mandap */}
        <path d="M285 380Q300 180 600 145Q900 180 915 380L875 405H325Z" fill="url(#redWood)" stroke="#6d241f" strokeWidth="7"/>
        <path d="M325 350Q360 205 600 180Q840 205 875 350" fill="none" stroke="url(#goldMetal)" strokeWidth="7"/>
        <path d="M390 285Q600 210 810 285" fill="none" stroke="#d49b62" strokeWidth="3"/>
        <path d="M600 145V110M580 150Q600 80 620 150" fill="none" stroke="url(#goldMetal)" strokeWidth="7"/>
        <path d="M300 370Q360 335 420 365T540 365T660 365T780 365T900 370" fill="none" stroke="#e7c58b" strokeWidth="8"/>
        <path d="M300 386Q360 350 420 382T540 382T660 382T780 382T900 386" fill="none" stroke="#fff0d4" strokeWidth="4"/>
        {Array.from({length:25},(_,i)=><use key={`canopy-${i}`} href="#redBloom" transform={`translate(${310+i*24} ${370+Math.sin(i/24*Math.PI)*-13}) scale(.85)`}/> )}

        {/* Carved pillars, cream curtains and floral side arrangements */}
        <g>
          {[330,835].map((x,i)=><g key={i}>
            <rect x={x} y="370" width="42" height="370" rx="5" fill="url(#redWood)" stroke="#6b2822" strokeWidth="5"/>
            <path d={`M${x-13} 390H${x+55}M${x-13} 430H${x+55}M${x-13} 690H${x+55}`} stroke="url(#goldMetal)" strokeWidth="7"/>
            <path d={`M${x+8} 450V665M${x+31} 450V665`} stroke="#d89e65" strokeWidth="2" opacity=".8"/>
            <path d={`M${x+3} 385Q${x+21} 415 ${x+39} 385`} fill="none" stroke="#f0d09a" strokeWidth="3"/>
          </g>)}
          <path d="M380 390Q420 485 435 650Q405 610 390 560Q380 470 380 390Z" fill="url(#ivoryDrape)" stroke="#d8b77e" strokeWidth="3"/>
          <path d="M820 390Q780 485 765 650Q795 610 810 560Q820 470 820 390Z" fill="url(#ivoryDrape)" stroke="#d8b77e" strokeWidth="3"/>
          <path d="M395 390Q420 500 430 635M805 390Q780 500 770 635" fill="none" stroke="#fff7e7" strokeWidth="5"/>
        </g>
        <path d="M285 735H915L870 790H330Z" fill="url(#redWood)" stroke="#6b2822" strokeWidth="6"/>
        <path d="M315 755H885M345 775H855" stroke="url(#goldMetal)" strokeWidth="5"/>
        <g fill="#f0dfc5" opacity=".95">
          {Array.from({length:12},(_,i)=><circle key={i} cx={300+i*55} cy={710+Math.sin(i/11*Math.PI)*-12} r="5"/>)}
        </g>

        {/* Small rear-view bride and groom beneath the mandap */}
        <g className="wedding-couple" transform="translate(600 640)">
          <ellipse cx="-30" cy="100" rx="27" ry="8" fill="#5a3027" opacity=".18"/>
          <ellipse cx="30" cy="100" rx="27" ry="8" fill="#5a3027" opacity=".18"/>
          <circle cx="-32" cy="-36" r="13" fill="#7b4939"/>
          <path d="M-47 -43Q-34 -64 -18 -43L-20 -31H-46Z" fill="#272522"/>
          <path d="M-53 -20Q-32 -30 -11 -20L-5 70H-59Z" fill="#f0dfc5" stroke="#c7a878" strokeWidth="2"/>
          <path d="M-50 -10L-32 12L-14 -10M-32 12V65" fill="none" stroke="#c6a16b" strokeWidth="2"/>
          <path d="M-48 68L-48 99M-17 68L-17 99" stroke="#f0dfc5" strokeWidth="8"/>
          <circle cx="27" cy="-39" r="12" fill="#7b4939"/>
          <path d="M14 -45Q28 -63 40 -44L39 -31H14Z" fill="#211d1b"/>
          <path d="M5 -23Q28 -34 51 -22L68 78Q28 99 -8 78Z" fill="#9d302e" stroke="#d4a35e" strokeWidth="2"/>
          <path d="M7 -8Q27 12 50 -8M28 -12V82" fill="none" stroke="#e8c17a" strokeWidth="2"/>
          <path d="M6 10Q-5 48 2 83Q28 104 57 83Q65 48 50 10Q28 28 6 10Z" fill="#7f2427" opacity=".62"/>
          <path d="M18 -51Q27 -65 39 -51" fill="none" stroke="#d9b36d" strokeWidth="4"/>
          <circle cx="27" cy="-53" r="3" fill="#e8c17a"/>
          <path d="M13 78L13 100M47 78L47 100" stroke="#9d302e" strokeWidth="8"/>
        </g>
        <g fill="none" stroke="#506744" strokeWidth="4">
          <path d="M180 750Q215 650 265 690Q290 625 320 680M1020 750Q985 650 935 690Q910 625 880 680"/>
        </g>
        {[[205,700],[240,680],[270,705],[995,700],[960,680],[930,705]].map(([x,y],i)=><use key={i} href="#redBloom" transform={`translate(${x} ${y}) scale(1.5)`}/> )}
      </svg>
      <div className="mandap-floor" />
    </div>
  );
}
function RoyalWeddingFigures() {
  return (
    <div className="royal-figures" aria-hidden="true">
      <svg viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="royalGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f0d4b0" />
            <stop offset=".5" stopColor="#b97870" />
            <stop offset="1" stopColor="#8e3154" />
          </linearGradient>
          <linearGradient id="brideSilk" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff1e9" />
            <stop offset="1" stopColor="#d99aaa" />
          </linearGradient>
          <linearGradient id="groomSherwani" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f4dfc5" />
            <stop offset="1" stopColor="#b87962" />
          </linearGradient>
        </defs>

        {/* Hanging floral strings and a central crystal-inspired chandelier */}
        <g fill="none" stroke="url(#royalGold)" strokeWidth="2.2" opacity=".8">
          <path d="M300 0Q300 100 335 145M900 0Q900 100 865 145M600 0V105" />
          <path d="M285 0Q290 80 300 112M915 0Q910 80 900 112" strokeDasharray="3 7"/>
        </g>
        <g fill="#c58b75" opacity=".8">
          {Array.from({length:9},(_,i)=><circle key={`h1-${i}`} cx={300+i*4.5} cy={115+i*7} r={i%3===0?5:3}/>)}
          {Array.from({length:9},(_,i)=><circle key={`h2-${i}`} cx={900-i*4.5} cy={115+i*7} r={i%3===0?5:3}/>)}
        </g>
        <g transform="translate(600 120)" stroke="url(#royalGold)" fill="none" strokeWidth="2">
          <path d="M0 0V48M-38 25Q0 60 38 25M-25 38L-12 65H12L25 38" />
          <path d="M-12 65L0 83L12 65" fill="#f4d9b5" />
          <circle cy="88" r="7" fill="#fff1c9"/>
        </g>

        {/* Symmetrical ornamental peacocks */}
        <g className="royal-peacock peacock-left" transform="translate(235 500)">
          <path d="M-4 50Q-115 -15 -95 -150Q-20 -112 0 -25Q20 -112 95 -150Q115 -15 4 50" fill="#b94e72" opacity=".16" stroke="url(#royalGold)" strokeWidth="3"/>
          {Array.from({length:7},(_,i)=>{
            const x=-84+i*28;
            const y=-105+Math.abs(3-i)*10;
            return <g key={i} transform={`translate(${x} ${y}) rotate(${(i-3)*9})`}><path d="M0 0Q-18 -40 0 -68Q18 -40 0 0" fill="none" stroke="url(#royalGold)" strokeWidth="2.5"/><ellipse cy="-43" rx="5" ry="9" fill="#287b75" opacity=".65"/><ellipse cy="-43" rx="2" ry="5" fill="#e9c68f"/></g>;
          })}
          <path d="M0 35Q-42 10 -24 -35Q-8 -60 12 -42Q31 -20 8 0Q42 -25 50 4Q56 33 20 45Z" fill="#287b75" stroke="url(#royalGold)" strokeWidth="3"/>
          <path d="M7 -39Q-2 -63 13 -72Q29 -75 30 -57L23 -47M14 -67L7 -84M14 -67L27 -83" fill="none" stroke="url(#royalGold)" strokeWidth="3" strokeLinecap="round"/>
          <circle cx="19" cy="-57" r="3" fill="#f5d99b"/>
          <path d="M2 42L-6 63M17 42L23 63" stroke="#b97870" strokeWidth="3"/>
          <path d="M-9 64L-22 69M22 64L35 69" stroke="#b97870" strokeWidth="3"/>
        </g>
        <g className="royal-peacock peacock-right" transform="translate(965 500) scale(-1 1)">
          <path d="M-4 50Q-115 -15 -95 -150Q-20 -112 0 -25Q20 -112 95 -150Q115 -15 4 50" fill="#b94e72" opacity=".16" stroke="url(#royalGold)" strokeWidth="3"/>
          {Array.from({length:7},(_,i)=>{
            const x=-84+i*28;
            const y=-105+Math.abs(3-i)*10;
            return <g key={i} transform={`translate(${x} ${y}) rotate(${(i-3)*9})`}><path d="M0 0Q-18 -40 0 -68Q18 -40 0 0" fill="none" stroke="url(#royalGold)" strokeWidth="2.5"/><ellipse cy="-43" rx="5" ry="9" fill="#287b75" opacity=".65"/><ellipse cy="-43" rx="2" ry="5" fill="#e9c68f"/></g>;
          })}
          <path d="M0 35Q-42 10 -24 -35Q-8 -60 12 -42Q31 -20 8 0Q42 -25 50 4Q56 33 20 45Z" fill="#287b75" stroke="url(#royalGold)" strokeWidth="3"/>
          <path d="M7 -39Q-2 -63 13 -72Q29 -75 30 -57L23 -47M14 -67L7 -84M14 -67L27 -83" fill="none" stroke="url(#royalGold)" strokeWidth="3" strokeLinecap="round"/>
          <circle cx="19" cy="-57" r="3" fill="#f5d99b"/>
          <path d="M2 42L-6 63M17 42L23 63" stroke="#b97870" strokeWidth="3"/>
          <path d="M-9 64L-22 69M22 64L35 69" stroke="#b97870" strokeWidth="3"/>
        </g>

        {/* Small floral medallions at the lower edges */}
        <g fill="none" stroke="url(#royalGold)" strokeWidth="2" opacity=".75">
          <circle cx="95" cy="650" r="25"/><circle cx="95" cy="650" r="15"/>
          <circle cx="1105" cy="650" r="25"/><circle cx="1105" cy="650" r="15"/>
          <path d="M95 615V685M60 650H130M1105 615V685M1070 650H1140"/>
        </g>
      </svg>
    </div>
  );
}

function Countdown() {
  const time = useCountdown();
  const units = [
    ["Days", time.days],
    ["Hours", time.hours],
    ["Minutes", time.minutes],
    ["Seconds", time.seconds],
  ] as const;

  return (
    <div className="countdown-grid" aria-label="Countdown to the wedding">
      {units.map(([label, value]) => (
        <div className="countdown-unit" key={label}>
          <span className="countdown-value">{String(value).padStart(2, "0")}</span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

function MusicControl() {
  const [playing, setPlaying] = useState(false);
  const [notice, setNotice] = useState("");
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!MUSIC_URL) return;
    const player = new Audio(MUSIC_URL);
    player.loop = true;
    player.volume = 0.35;
    setAudio(player);
    return () => {
      player.pause();
      player.src = "";
    };
  }, []);

  async function toggleMusic() {
    if (!audio) {
      setNotice("Music will be available once the soundtrack is added.");
      return;
    }
    if (playing) {
      audio.pause();
      setPlaying(false);
      setNotice("");
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
      setNotice("");
    } catch {
      setNotice("Your browser could not start the music. Please try again.");
    }
  }

  return (
    <div className="music-control-wrap">
      <button className="music-control" onClick={toggleMusic} aria-label={playing ? "Pause music" : "Play music"}>
        {playing ? <Pause size={15} /> : <Play size={15} />}
        <span>{playing ? "Pause music" : "Play music"}</span>
        <Music2 size={15} />
      </button>
      {notice && <span className="music-notice" role="status">{notice}</span>}
    </div>
  );
}


const celebrationDays = [
  {
    date: "Saturday, 27 February 2027",
    events: [
      {
        time: "1:30 PM Onwards",
        title: "Engagement Ceremony & Lunch",
        dressCode: "Festive Pastels",
        description: "Powder blue, blush pink, mauve, lavender, or peach",
        colors: [
          ["Powder blue", "#AFCBE5"], ["Blush pink", "#E8B9BE"], ["Mauve", "#B58AA5"],
          ["Lavender", "#C5B5DF"], ["Peach", "#F2B99E"],
        ],
      },
      {
        time: "5:30 PM Onwards",
        title: "Mehendi Ceremony & Evening Snacks",
        dressCode: "Vibrant & Breezy",
        description: "Fresh greens, coral, or florals",
        colors: [["Fresh green", "#79A86B"], ["Coral", "#E98B78"], ["Floral", "floral"]],
      },
      {
        time: "7:30 PM Onwards",
        title: "Sangeet Night & Dinner",
        dressCode: "Glam & Festive",
        description: "Emerald green, wine, rose gold, champagne, or lavender",
        colors: [
          ["Emerald green", "#176B50"], ["Wine", "#722F46"], ["Rose gold", "#B97870"],
          ["Champagne", "#D8C69A"], ["Lavender", "#C5B5DF"],
        ],
      },
    ],
  },
  {
    date: "Sunday, 28 February 2027",
    events: [
      {
        time: "11:00 AM Onwards",
        title: "Haldi & Lunch",
        dressCode: "Sunshine & Florals",
        description: "Yellow, marigold, peach, or floral prints",
        colors: [["Yellow", "#F3D45C"], ["Marigold", "#E9A52D"], ["Peach", "#F2B99E"], ["Floral", "floral"]],
      },
      {
        time: "7:30 PM Onwards",
        title: "Wedding Ceremonies & Gala Dinner",
        dressCode: "Festive Traditional",
        description: "Emerald green, royal blue, navy, mauve, or pastel pink",
        colors: [
          ["Emerald green", "#176B50"], ["Royal blue", "#315DA8"], ["Navy", "#202E50"],
          ["Mauve", "#B58AA5"], ["Pastel pink", "#E8B9BE"],
        ],
      },
    ],
  },
] as const;

const navItems = [
  ["Our Story", "#story"],
  ["Celebrations", "#celebrations"],
  ["The Venue", "#venue"],
  ["RSVP", "#rsvp"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [attendance, setAttendance] = useState("joyfully-accept");
  const [guests, setGuests] = useState("1");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [rsvpStatus, setRsvpStatus] = useState("");

  async function submitRsvp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setRsvpStatus("");
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guestName, phone, attendance, guests: Number(guests), message }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to submit your RSVP.");
      setRsvpStatus("Thank you! Your RSVP has been received.");
      setGuestName("");
      setPhone("");
      setAttendance("joyfully-accept");
      setGuests("1");
      setMessage("");
    } catch (error) {
      setRsvpStatus(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <PetalShower />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="MankiVish home">
          <span className="brand-mark">M<span>&</span>V</span>
          <span className="brand-name">MankiVish</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          <span /><span />
        </button>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-rsvp" href="#rsvp" onClick={() => setMenuOpen(false)}>Join us</a>
        </nav>
        <MusicControl />
      </header>

      <section className="hero hero-mughal" id="home">
        <MandapArtwork />
        <div className="hero-ornament ornament-left">✿</div>
        <div className="hero-ornament ornament-right">✿</div>
        <div className="hero-frame-corner frame-top-left" />
        <div className="hero-frame-corner frame-top-right" />
        <div className="hero-frame-corner frame-bottom-left" />
        <div className="hero-frame-corner frame-bottom-right" />
        <div className="hero-content">
          <p className="eyebrow hero-reveal reveal-one"><span /> A royal celebration of love <span /></p>
          <p className="hero-kicker hero-reveal reveal-two">Together with our families</p>
          <h1 className="hero-reveal reveal-three"><span className="name-first">Mansi</span><span className="ampersand">&</span><span className="name-second">Veral</span></h1>
          <p className="hero-subtitle hero-reveal reveal-four">invite you to celebrate the beginning<br className="desktop-break" /> of their forever</p>
          <div className="hero-divider hero-reveal reveal-four"><span /><Flower2 size={21} /><span /></div>
          <p className="hero-date hero-reveal reveal-five">SUNDAY <i /> 28 FEBRUARY 2027</p>
          <p className="hero-location hero-reveal reveal-five">THE KRATI RESORTS <span>·</span> BAREILLY</p>
          <a className="discover-link hero-reveal reveal-six" href="#countdown"><span>Explore our celebration</span><ArrowDown size={16} /></a>
        </div>
        <div className="hero-bottom-note">TWO SOULS <span>·</span> ONE FOREVER</div>
        <div className="hero-side-note side-note-left">M&nbsp; ✦ &nbsp;V</div>
        <div className="hero-side-note side-note-right">28 · 02 · 2027</div>
      </section>

      <section className="countdown-section section-pad" id="countdown">
        <p className="eyebrow">The day is getting closer</p>
        <h2>Counting down to <em>forever</em></h2>
        <Countdown />
        <p className="countdown-note">We can&apos;t wait to celebrate with you.</p>
      </section>

      <section className="story-section section-pad" id="story">
        <div className="section-heading">
          <p className="eyebrow">A little bit of us</p>
          <h2>From a hello to <em>happily ever after</em></h2>
          <span className="heading-flourish">❧</span>
        </div>
        <div className="story-card">
          <div className="story-monogram">M<span>&</span>V</div>
          <div className="story-copy">
            <p className="story-date">THE BEGINNING OF OUR STORY</p>
            <h3>Some stories are written in the stars.</h3>
            <p>Ours began with a friendship, grew through countless conversations and little moments, and slowly became a love we knew we wanted to keep choosing — for a lifetime.</p>
            <p>Now, with the blessings of our families, we are ready to turn the next page. We would love for you to be part of our favourite chapter yet.</p>
            <span className="signature">Mansi & Veral</span>
          </div>
        </div>
      </section>

      <section className="celebrations-section section-pad" id="celebrations">
        <div className="section-heading">
          <p className="eyebrow">Save the moments</p>
          <h2>Our <em>celebrations</em></h2>
          <p className="section-intro">A few beautiful moments, made even more special with you by our side.</p>
        </div>
        <div className="event-days">
          {celebrationDays.map((day) => (
            <div className="event-day" key={day.date}>
              <div className="event-day-heading">
                <span className="event-day-ornament">✳</span>
                <h3>{day.date}</h3>
                <span className="event-day-ornament">✳</span>
              </div>
              <div className="event-list">
                {day.events.map((event) => (
                  <article className="event-card" key={event.title}>
                    <div className="event-time">{event.time}</div>
                    <h4>{event.title}</h4>
                    <div className="event-dress-label">Dress Code · {event.dressCode}</div>
                    <p className="event-dress-description">{event.description}</p>
                    <div className="dress-swatches" aria-label={`Dress code colours: ${event.description}`}>
                      {event.colors.map(([name, color]) => (
                        <span className={color === "floral" ? "dress-swatch floral-swatch" : "dress-swatch"}
                          key={name} title={name} aria-label={name}
                          style={color === "floral" ? undefined : { backgroundColor: color }} />
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="venue-section section-pad" id="venue">
        <div className="venue-copy">
          <p className="eyebrow">The place where we celebrate</p>
          <h2>Meet us where <em>forever begins</em></h2>
          <p>We warmly invite you to join us for two days of love, laughter, and celebration. All ceremonies will take place at the same beautiful venue.</p>
          <div className="venue-detail"><CalendarDays size={18} /><span>27–28 February 2027</span></div>
          <div className="venue-detail"><MapPin size={18} /><span>The Krati Resorts, Bareilly</span></div>
          <a className="venue-map-link" href="https://maps.app.goo.gl/Eh6fJ6G8tjxEoBx18" target="_blank" rel="noreferrer">
            <MapPin size={16} /> Get directions on Google Maps <span aria-hidden="true">↗</span>
          </a>
          <p className="venue-note">We look forward to welcoming you.</p>
        </div>
        <div className="venue-art" aria-label="The Krati Resorts, Bareilly">
          <div className="venue-art-inner">
            <Flower2 size={48} />
            <span>The Krati<br />Resorts</span>
            <small>BAREILLY · 27–28 FEB 2027</small>
          </div>
        </div>
        <div className="venue-map-panel">
          <div className="venue-map-heading">
            <div>
              <p className="eyebrow">Find your way to us</p>
              <h3>The celebration <em>starts here</em></h3>
            </div>
            <a href="https://maps.app.goo.gl/Eh6fJ6G8tjxEoBx18" target="_blank" rel="noreferrer">Open in Google Maps ↗</a>
          </div>
          <div className="venue-map-frame">
            <iframe
              title="Map showing The Krati Resorts in Bareilly"
              src="https://maps.google.com/maps?q=The%20Krati%20Resorts%2C%20Bareilly%2C%20Uttar%20Pradesh%2C%20India&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="rsvp-section section-pad" id="rsvp">
        <div className="section-heading">
          <p className="eyebrow">Kindly reply</p>
          <h2>Will you join our <em>celebration?</em></h2>
          <p className="section-intro">Your presence would mean the world to us. Please let us know if you can make it.</p>
        </div>
        <form className="rsvp-form" onSubmit={submitRsvp}>
          <label>Your name<input required value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="Full name" maxLength={100} /></label>
          <label>Mobile number<input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Your contact number" maxLength={20} /></label>
          <label>Will you be joining us?
            <select value={attendance} onChange={(e) => setAttendance(e.target.value)}>
              <option value="joyfully-accept">Joyfully accepts</option>
              <option value="regretfully-decline">Regretfully declines</option>
            </select>
          </label>
          <label>Number of guests
            <select value={guests} onChange={(e) => setGuests(e.target.value)}>
              {[1, 2, 3, 4, 5, 6].map((number) => <option key={number} value={number}>{number}</option>)}
            </select>
          </label>
          <label className="form-wide">A note for the couple <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Leave us a little note (optional)" rows={3} maxLength={500} /></label>
          <button className="submit-rsvp" type="submit" disabled={submitting}>{submitting ? "Sending..." : "Send your RSVP"} <Heart size={16} /></button>
          {rsvpStatus && <p className="rsvp-status form-wide" role="status">{rsvpStatus}</p>}
        </form>
      </section>

      <footer className="site-footer">
        <div className="footer-flourish">❧</div>
        <p>With love,</p>
        <h2>Mansi <span>&</span> Veral</h2>
        <p className="footer-date">28 · 02 · 2027</p>
        <p className="footer-credit">MADE WITH LOVE · MANKIVISH</p>
      </footer>
    </main>
  );
}
