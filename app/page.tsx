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
    <div className="mandap-artwork" aria-hidden="true">
      <div className="mandap-glow" />
      <svg className="mandap-illustration" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid meet" role="presentation">
        <defs>
          <linearGradient id="mandapGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d9a58f" />
            <stop offset=".48" stopColor="#a94c6c" />
            <stop offset="1" stopColor="#e7c4a8" />
          </linearGradient>
          <linearGradient id="mandapSilk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f7dfe0" stopOpacity=".72" />
            <stop offset="1" stopColor="#dca9b4" stopOpacity=".22" />
          </linearGradient>
        </defs>
        <path d="M170 720V340Q170 92 600 55Q1030 92 1030 340V720" fill="none" stroke="url(#mandapGold)" strokeWidth="8"/>
        <path d="M205 720V350Q205 130 600 94Q995 130 995 350V720" fill="url(#mandapSilk)" stroke="#c58b75" strokeWidth="2.5"/>
        <path d="M260 720V370Q260 180 600 145Q940 180 940 370V720" fill="none" stroke="#c58b75" strokeWidth="3"/>
        <path d="M260 370Q600 290 940 370" fill="none" stroke="#c58b75" strokeWidth="2" strokeDasharray="5 9"/>
        <path d="M170 340Q210 300 250 340T330 340T410 340T490 340T570 340T650 340T730 340T810 340T890 340T970 340T1030 340" fill="none" stroke="#b94e72" strokeWidth="5"/>
        <path d="M170 365Q205 410 240 365T310 365T380 365T450 365T520 365T590 365T660 365T730 365T800 365T870 365T940 365T1030 365" fill="none" stroke="#d5a18f" strokeWidth="3"/>
        <g fill="none" stroke="url(#mandapGold)" strokeWidth="5">
          <path d="M250 720V400Q250 375 275 375Q300 375 300 400V720"/>
          <path d="M900 720V400Q900 375 925 375Q950 375 950 400V720"/>
          <path d="M225 430H325M875 430H975M225 690H325M875 690H975"/>
          <path d="M250 470Q275 440 300 470M250 510Q275 480 300 510M900 470Q925 440 950 470M900 510Q925 480 950 510"/>
        </g>
        <g fill="#b94e72" opacity=".78">
          {Array.from({length: 13},(_,i)=><circle key={i} cx={300+i*50} cy={350+Math.sin(i/12*Math.PI)*-28} r="7"/>)}
          {Array.from({length: 9},(_,i)=><circle key={`l${i}`} cx={205+i*8} cy={390+i*28} r="5"/>)}
          {Array.from({length: 9},(_,i)=><circle key={`r${i}`} cx={995-i*8} cy={390+i*28} r="5"/>)}
        </g>
        <g fill="#d9a58f" stroke="#fff4ed" strokeWidth="2">
          {[[210,330],[250,350],[290,330],[910,330],[950,350],[990,330],[350,310],[850,310],[600,270]].map(([cx,cy],i)=><g key={i}><circle cx={cx} cy={cy} r="13"/><circle cx={cx-9} cy={cy} r="8"/><circle cx={cx+9} cy={cy} r="8"/><circle cx={cx} cy={cy-9} r="8"/><circle cx={cx} cy={cy+9} r="8"/></g>)}
        </g>
        <path d="M420 720V550Q420 475 600 430Q780 475 780 550V720" fill="none" stroke="#c58b75" strokeWidth="3" opacity=".7"/>
        <path d="M455 720V565Q455 505 600 470Q745 505 745 565V720" fill="none" stroke="#d9a58f" strokeWidth="2" opacity=".65"/>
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

        {/* Bride and groom: stylised miniature royal wedding portrait */}
        <g className="royal-couple" transform="translate(600 590)">
          {/* Groom */}
          <g transform="translate(-70 0)">
            <path d="M-42 135Q-45 65 -27 25Q0 0 27 25Q45 65 42 135Z" fill="url(#groomSherwani)" stroke="#b97870" strokeWidth="2.5"/>
            <path d="M-28 45L0 80L28 45M0 80V135" fill="none" stroke="#9d5367" strokeWidth="2"/>
            <path d="M-24 24Q-32 -10 -12 -29Q10 -43 28 -18Q36 0 24 26Z" fill="#b97870" stroke="#8e3154" strokeWidth="2"/>
            <ellipse cx="0" cy="-8" rx="22" ry="27" fill="#d9a58f"/>
            <path d="M-24 -22Q-8 -52 19 -35Q29 -27 27 -12Q8 -28 -5 -22Q-17 -16 -24 -22" fill="#8e3154"/>
            <path d="M-25 -34Q0 -62 25 -34L18 -27H-18Z" fill="url(#royalGold)" stroke="#b97870" strokeWidth="2"/>
            <circle cx="0" cy="-43" r="5" fill="#f6dfaa"/>
            <path d="M-8 -2Q0 4 8 -2" fill="none" stroke="#8e5368" strokeWidth="1.5"/>
            <path d="M-18 35L-4 47M18 35L4 47" stroke="#fff0df" strokeWidth="3"/>
          </g>
          {/* Bride */}
          <g transform="translate(72 0)">
            <path d="M-48 135Q-50 65 -27 24Q0 2 27 24Q50 65 48 135Z" fill="url(#brideSilk)" stroke="#b94e72" strokeWidth="2.5"/>
            <path d="M-48 135Q-38 80 0 66Q38 80 48 135" fill="none" stroke="#c58b75" strokeWidth="2"/>
            <path d="M-27 24Q-42 -2 -29 -29Q0 -60 29 -29Q42 -2 27 24" fill="#8e3154" stroke="#c58b75" strokeWidth="2"/>
            <ellipse cx="0" cy="-8" rx="21" ry="26" fill="#e2b49e"/>
            <path d="M-23 -19Q-10 -49 14 -39Q30 -31 25 -5Q12 -25 0 -25Q-12 -20 -23 -19" fill="#402a32"/>
            <path d="M-31 -29Q0 -65 31 -29L26 -18H-26Z" fill="#b94e72" stroke="url(#royalGold)" strokeWidth="2"/>
            <path d="M-28 -16Q-52 18 -55 84L-37 135H-24Q-35 69 -20 22M28 -16Q52 18 55 84L37 135H24Q35 69 20 22" fill="#b94e72" opacity=".72" stroke="#c58b75" strokeWidth="2"/>
            <circle cx="0" cy="-2" r="3" fill="#8e3154"/>
            <path d="M-8 0Q0 5 8 0" fill="none" stroke="#8e5368" strokeWidth="1.5"/>
            <path d="M-15 26L0 45L15 26" fill="none" stroke="#f4dcae" strokeWidth="3"/>
            <circle cx="0" cy="51" r="4" fill="#f6dfaa"/>
          </g>
          {/* Shared floral garland */}
          <path d="M-45 42Q0 95 45 42" fill="none" stroke="#b94e72" strokeWidth="3"/>
          {Array.from({length:9},(_,i)=><circle key={i} cx={-40+i*10} cy={55+Math.sin(i/8*Math.PI)*28} r="4.5" fill={i%2?"#fff0e6":"#d9a58f"} stroke="#c58b75" strokeWidth="1"/>)}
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
        <RoyalWeddingFigures />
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
