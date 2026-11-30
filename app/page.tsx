"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, CalendarDays, CalendarPlus, ExternalLink, Flower2, Heart, MapPin, MessageCircle, Music2, Pause, Phone, Play } from "lucide-react";

const WEDDING_DATE = new Date("2027-02-28T00:00:00+05:30");
const MUSIC_URL = process.env.NEXT_PUBLIC_WEDDING_MUSIC_URL || "/audio/RHTDM-Rain%20theme%20Base%20Boosted%20Music.mp3.mpeg";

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
    <div className="mandap-artwork watercolor-mandap" aria-hidden="true">
      <div className="mandap-image" />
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
    let active = true;
    player.loop = true;
    player.volume = 0.35;
    setAudio(player);

    // Attempt audible autoplay. Mobile browsers may block this until a user gesture.
    player.play().then(() => {
      if (active) {
        setPlaying(true);
        setNotice("");
      }
    }).catch(() => {
      if (active) {
        setPlaying(false);
        setNotice("Tap Play music to start the soundtrack.");
      }
    });

    return () => {
      active = false;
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



const guidedSections = [
  { id: "home", duration: 4000 },
  { id: "countdown", duration: 5000 },
  { id: "story", duration: 6000 },
  { id: "families", duration: 6000 },
  { id: "photos", duration: 6000 },
  { id: "celebrations", duration: 4000 },
  { id: "venue", duration: 8000 },
  { id: "rsvp", duration: 0 },
] as const;

function GuidedAutoScroll() {
  const timerRef = useRef<number | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const programmaticRef = useRef(false);
  const celebrationCardIndexRef = useRef(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const clearTimers = () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
      timerRef.current = null;
      idleTimerRef.current = null;
    };

    const findVisibleSection = () => {
      const viewportHeight = window.innerHeight;
      let bestIndex = 0;
      let bestVisible = -1;
      guidedSections.forEach((section, index) => {
        const element = document.getElementById(section.id);
        if (!element) return;
        const rect = element.getBoundingClientRect();
        const visible = Math.max(0, Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0));
        if (visible > bestVisible) {
          bestVisible = visible;
          bestIndex = index;
        }
      });

      if (guidedSections[bestIndex].id === "celebrations") {
        const cards = Array.from(document.querySelectorAll<HTMLElement>("#celebrations .event-card"));
        if (cards.length) {
          const viewportCenter = window.innerHeight / 2;
          let nearestIndex = 0;
          let nearestDistance = Number.POSITIVE_INFINITY;
          cards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            const distance = Math.abs((rect.top + rect.bottom) / 2 - viewportCenter);
            if (distance < nearestDistance) {
              nearestDistance = distance;
              nearestIndex = index;
            }
          });
          celebrationCardIndexRef.current = nearestIndex;
        }
      } else {
        celebrationCardIndexRef.current = 0;
      }
      return bestIndex;
    };

    const hasActiveInteraction = () => {
      const active = document.activeElement;
      return Boolean(
        document.querySelector("#primary-navigation.nav-open") ||
        document.querySelector('[role="dialog"][aria-modal="true"]') ||
        (active instanceof HTMLElement && active.matches("input, textarea, select, [contenteditable='true'], iframe")) ||
        document.querySelector(".rsvp-form:focus-within")
      );
    };

    const scheduleAdvance = (delay: number) => {
      if (hasActiveInteraction()) return;
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        if (hasActiveInteraction()) return;
        const current = findVisibleSection();

        // Let guests view each celebration card for four seconds before moving on.
        if (guidedSections[current].id === "celebrations") {
          const cards = Array.from(document.querySelectorAll<HTMLElement>("#celebrations .event-card"));
          const nextCard = cards[celebrationCardIndexRef.current + 1];
          if (nextCard) {
            celebrationCardIndexRef.current += 1;
            programmaticRef.current = true;
            nextCard.scrollIntoView({ behavior: "smooth", block: "center" });
            window.setTimeout(() => {
              programmaticRef.current = false;
              scheduleAdvance(4000);
            }, 900);
            return;
          }
          celebrationCardIndexRef.current = 0;
        }

        // RSVP is the final destination; never scroll past or cycle the page.
        if (guidedSections[current].id === "rsvp" || current >= guidedSections.length - 1) return;

        const nextIndex = current + 1;
        const nextElement = document.getElementById(guidedSections[nextIndex].id);
        if (!nextElement) return;
        programmaticRef.current = true;
        nextElement.scrollIntoView({ behavior: "smooth", block: "start" });
        window.setTimeout(() => {
          programmaticRef.current = false;
          scheduleAdvance(guidedSections[nextIndex].duration);
        }, 1100);
      }, delay);
    };

    const waitForIdle = () => {
      if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(() => {
        idleTimerRef.current = null;
        if (hasActiveInteraction()) {
          waitForIdle();
          return;
        }
        const current = findVisibleSection();
        if (guidedSections[current].id === "rsvp") return;
        // Resume from the section/card currently in view, never from an earlier step.
        scheduleAdvance(guidedSections[current].duration);
      }, 5000);
    };

    const handleInteraction = (event: Event) => {
      if (event.type === "scroll" && programmaticRef.current) return;

      // A real user action interrupts an in-progress smooth scroll immediately.
      if (programmaticRef.current && event.type !== "scroll") {
        programmaticRef.current = false;
        window.scrollTo(window.scrollX, window.scrollY);
      }

      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = null;
      findVisibleSection();
      waitForIdle();
    };

    findVisibleSection();
    scheduleAdvance(2500);
    window.addEventListener("wheel", handleInteraction, { passive: true, capture: true });
    window.addEventListener("touchstart", handleInteraction, { passive: true, capture: true });
    window.addEventListener("pointerdown", handleInteraction, true);
    window.addEventListener("keydown", handleInteraction, true);
    window.addEventListener("click", handleInteraction, true);
    window.addEventListener("scroll", handleInteraction, { passive: true, capture: true });
    document.addEventListener("focusin", handleInteraction, true);
    document.addEventListener("focusout", handleInteraction, true);

    return () => {
      clearTimers();
      window.removeEventListener("wheel", handleInteraction, true);
      window.removeEventListener("touchstart", handleInteraction, true);
      window.removeEventListener("pointerdown", handleInteraction, true);
      window.removeEventListener("keydown", handleInteraction, true);
      window.removeEventListener("click", handleInteraction, true);
      window.removeEventListener("scroll", handleInteraction, true);
      document.removeEventListener("focusin", handleInteraction, true);
      document.removeEventListener("focusout", handleInteraction, true);
    };
  }, []);

  return null;
}

const celebrationDays = [
  {
    date: "Saturday, 27 February 2027",
    events: [
      {
        time: "1:30 PM Onwards",
        title: "Engagement",
        hospitality: "Followed by a celebratory lunch",
        image: "/images/hero/Elegant%20Burgundy%20Rings%20and%20Floral%20Diamond.png",
        dressCode: "Pastel Palette",
        description: "Pastel blue, pink, and peach",
        colors: [
          ["Pastel blue", "#AFCBE5"], ["Pink", "#E8B9BE"], ["Peach", "#F2B99E"],
        ],
      },
      {
        time: "5:30 PM Onwards",
        title: "Mehendi",
        hospitality: "Evening refreshments to follow",
        image: "/images/hero/Elegant%20Maroon%20Mehendi%20Paisley%20and%20Henna%20Bowl.png",
        dressCode: "Vibrant & Breezy",
        description: "Fresh greens, coral, or florals",
        colors: [["Fresh green", "#79A86B"], ["Coral", "#E98B78"], ["Floral", "floral"]],
      },
      {
        time: "7:30 PM Onwards",
        title: "Sangeet Night",
        hospitality: "Dinner to follow",
        image: "/images/hero/Burgundy%20and%20Gold%20Sangeet%20Cocktails.png",
        dressCode: "Evening Palette",
        description: "Emerald green, wine, and blue",
        colors: [
          ["Emerald green", "#176B50"], ["Wine", "#722F46"], ["Blue", "#315DA8"],
        ],
      },
    ],
  },
  {
    date: "Sunday, 28 February 2027",
    events: [
      {
        time: "11:00 AM Onwards",
        title: "Haldi",
        hospitality: "Followed by lunch",
        image: "/images/hero/Elegant%20Burgundy%20and%20Gold%20Haldi%20Arrangement.png",
        dressCode: "Sunshine & Florals",
        description: "Yellow, peach, or floral prints",
        colors: [["Yellow", "#F3D45C"], ["Peach", "#F2B99E"], ["Floral", "floral"]],
      },
      {
        time: "7:30 PM Onwards",
        title: "Wedding",
        hospitality: "Gala dinner to follow",
        image: "/images/hero/Elegant%20Burgundy%20and%20Gold%20Wedding%20Mandap.png",
        dressCode: "Classic Elegance",
        description: "Pastel pink, navy blue, and ivory",
        colors: [
          ["Pastel pink", "#E8B9BE"], ["Navy blue", "#202E50"], ["Ivory", "#F3EBDD"],
        ],
      },
    ],
  },
] as const;


const galleryPhotos = [
  { src: "/images/hero/Photo_1.jpeg", alt: "Mansi and Veral — photo 1" },
  { src: "/images/hero/Photo_2.jpeg", alt: "Mansi and Veral — photo 2" },
  { src: "/images/hero/Photo_3.jpeg", alt: "Mansi and Veral — photo 3" },
  { src: "/images/hero/Photo_4.jpeg", alt: "Mansi and Veral — photo 4" },
] as const;

const navItems = [
  ["Our Story", "#story"],
  ["Families", "#families"],
  ["Celebrations", "#celebrations"],
  ["Photos", "#photos"],
  ["The Venue", "#venue"],
  ["RSVP", "#rsvp"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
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
      <header className="site-header">
        <a className="brand" href="#home" aria-label="MankiVish home">
          <span className="brand-mark">M<span>&</span>V</span>
          <span className="brand-name">MankiVish</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
          <span /><span />
        </button>
        <nav id="primary-navigation" className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-rsvp" href="#rsvp" onClick={() => setMenuOpen(false)}>Join us</a>
        </nav>
        <MusicControl />
      </header>

      <section className="hero hero-mughal hero-watercolor" id="home">
        <MandapArtwork />
        <PetalShower />
        <div className="watercolor-vignette" aria-hidden="true" />
        <div className="hero-content watercolor-copy">
          <p className="watercolor-overline hero-reveal reveal-one">WITH THE BLESSINGS OF OUR FAMILIES</p>
          <h1 className="watercolor-names hero-reveal reveal-three">Mansi <span>&amp;</span> Veral</h1>
          <div className="watercolor-divider hero-reveal reveal-four"><span /><Flower2 size={24} /><span /></div>
          <p className="watercolor-date hero-reveal reveal-five">28 FEBRUARY 2027</p>
          <p className="watercolor-location hero-reveal reveal-five">THE KRATI RESORTS <i>✦</i> BAREILLY</p>
          <a className="watercolor-cta hero-reveal reveal-six" href="#countdown">EXPLORE OUR CELEBRATION <ArrowDown size={16} /></a>
        </div>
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
          <div className="story-monogram story-hashtag" aria-label="Wedding hashtag ManKiVish">
            <span className="story-hashtag-text">#ManKiVish</span>
            <span className="story-hashtag-origin">
              Born from Mansi, the bride&apos;s name, and Vishu, the groom&apos;s nickname.
            </span>
          </div>
          <div className="story-copy">
            <p className="story-date">THE BEGINNING OF OUR STORY</p>
            <h3>Some stories are written in the stars.</h3>
            <p>Ours began with a friendship, grew through countless conversations and little moments, and slowly became a love we knew we wanted to keep choosing — for a lifetime.</p>
            <p>Now, with the blessings of our families, we are ready to turn the next page. We would love for you to be part of our favourite chapter yet.</p>
            <span className="signature">Mansi & Veral</span>
          </div>
        </div>
      </section>

      <section className="families-section section-pad" id="families">
        <div className="section-heading">
          <p className="eyebrow">With love and blessings</p>
          <h2>Together with <em>our families</em></h2>
          <p className="section-intro">As we begin this beautiful new chapter, our families joyfully invite you to celebrate with us.</p>
        </div>
        <div className="families-grid">
          <article className="family-card bride-family-card">
            <span className="family-card-ornament" aria-hidden="true">❧</span>
            <p className="family-role">THE BRIDE</p>
            <h3>Mansi Bisht</h3>
            <span className="family-parent-label">Daughter of</span>
            <p className="family-parent-names">Mrs Geeta Bisht<br />Mr K S Bisht</p>
            <span className="family-card-rule" aria-hidden="true"><i />✦<i /></span>
          </article>
          <div className="families-ampersand" aria-hidden="true">&amp;</div>
          <article className="family-card groom-family-card">
            <span className="family-card-ornament" aria-hidden="true">❧</span>
            <p className="family-role">THE GROOM</p>
            <h3>Veral Agarwal</h3>
            <span className="family-parent-label">Son of</span>
            <p className="family-parent-names">Mrs Amrita Agarwal<br />Mr Anil Agarwal</p>
            <span className="family-card-rule" aria-hidden="true"><i />✦<i /></span>
          </article>
        </div>
      </section>

      <section className="photo-section section-pad" id="photos">
        <div className="section-heading">
          <p className="eyebrow">A few moments to remember</p>
          <h2>Our <em>photographs</em></h2>
          <p className="section-intro">A little glimpse into our story, captured in moments we will cherish forever.</p>
        </div>
        <div className="photo-gallery">
          {galleryPhotos.map((photo, index) => (
            <button
              className={`photo-tile photo-tile-${index + 1}`}
              key={photo.src}
              type="button"
              onClick={() => setActivePhoto(index)}
              aria-label={`View photo ${index + 1} larger`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 600px) 46vw, (max-width: 900px) 45vw, 40vw"
                className="photo-gallery-image"
              />
              <span className="photo-tile-mark" aria-hidden="true">✧</span>
            </button>
          ))}
        </div>
        {activePhoto !== null && (
          <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setActivePhoto(null)}>
            <button className="photo-lightbox-close" type="button" aria-label="Close photo" onClick={() => setActivePhoto(null)}>×</button>
            <button className="photo-lightbox-nav photo-lightbox-prev" type="button" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); setActivePhoto((activePhoto + galleryPhotos.length - 1) % galleryPhotos.length); }}>‹</button>
            <div className="photo-lightbox-frame" onClick={(event) => event.stopPropagation()}>
              <Image
                src={galleryPhotos[activePhoto].src}
                alt={galleryPhotos[activePhoto].alt}
                fill
                sizes="90vw"
                className="photo-lightbox-image"
              />
            </div>
            <button className="photo-lightbox-nav photo-lightbox-next" type="button" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); setActivePhoto((activePhoto + 1) % galleryPhotos.length); }}>›</button>
            <p className="photo-lightbox-count">{activePhoto + 1} / {galleryPhotos.length}</p>
          </div>
        )}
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
                <span className="event-day-ornament">✳︎</span>
                <h3>{day.date}</h3>
                <span className="event-day-ornament">✳︎</span>
              </div>
              <div className="event-list">
                {day.events.map((event) => (
                  <article className="event-card" key={event.title}>
                    <Image
                      src={event.image}
                      alt=""
                      fill
                      sizes="(max-width: 600px) 92vw, (max-width: 900px) 45vw, 30vw"
                      className="event-card-image"
                    />
                    <div className="event-card-shade" aria-hidden="true" />
                    <div className="event-card-content">
                      <h4>{event.title}</h4>
                      <div className="event-time">{event.time}</div>
                      <p className="event-hospitality">{event.hospitality}</p>
                      <div className="event-dress-label">Dress Code · {event.dressCode}</div>
                      <p className="event-dress-description">{event.description}</p>
                      <div className="dress-swatches" aria-label={`Dress code colours: ${event.description}`}>
                        {event.colors.map(([name, color]) => (
                          <span className={color === "floral" ? "dress-swatch floral-swatch" : "dress-swatch"}
                            key={name} title={name} aria-label={name}
                            style={color === "floral" ? undefined : { backgroundColor: color }} />
                        ))}
                      </div>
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
            <MapPin size={16} /> Get directions on Google Maps <ExternalLink size={13} aria-hidden="true" />
          </a>
          <a className="venue-calendar-link" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Mansi%20%26%20Veral%20%E2%80%94%20Wedding&dates=20270228%2F20270301&details=Wedding%20ceremony%20begins%20at%207%3A30%20PM%20onwards.%20Please%20set%20a%20reminder%20for%202%20days%20before.&location=The%20Krati%20Resorts%2C%20Bareilly%2C%20Uttar%20Pradesh%2C%20India&ctz=Asia%2FKolkata" target="_blank" rel="noreferrer">
            <CalendarPlus size={16} /> Save Wedding Day <ExternalLink size={13} aria-hidden="true" />
          </a>
          <p className="venue-note">We look forward to welcoming you.</p>
        </div>
        <div className="venue-art" aria-label="The Krati Resorts, Bareilly">
          <Image
            src="/images/hero/unnamed.webp"
            alt="The Krati Resorts"
            fill
            sizes="(max-width: 680px) 82vw, 390px"
            className="venue-art-image"
          />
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
          <h2>We would be delighted to have you join our <em>celebration.</em></h2>
          <p className="section-intro">We would love to know if you’ll be able to make it.</p>
        </div>
        <form className="rsvp-form" onSubmit={submitRsvp}>
          <label>Your name<input autoComplete="name" required value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="Full name" maxLength={100} /></label>
          <label>Mobile number<input autoComplete="tel" inputMode="tel" required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Your contact number" maxLength={20} /></label>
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


      <section className="contact-section" id="contact" aria-labelledby="contact-heading">
        <div className="contact-inner">
          <div className="contact-copy">
            <p className="eyebrow">Here to help</p>
            <h2 id="contact-heading">Need any <em>assistance?</em></h2>
            <p>Our families would be happy to help you.</p>
          </div>
          <div className="contact-cards">
            <div className="contact-card">
              <div>
                <h3>Bride&apos;s Family</h3>
                <p>Mansi&apos;s Parents</p>
              </div>
              <div className="contact-actions" aria-label="Contact Mansi's family">
                <a href="tel:+919873791296" aria-label="Call Mansi's family" title="Call">
                  <Phone size={17} />
                </a>
                <a href="https://wa.me/919873791296" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Mansi's family" title="WhatsApp">
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>
            <div className="contact-card">
              <div>
                <h3>Groom&apos;s Family</h3>
                <p>Veral&apos;s Parents</p>
              </div>
              <div className="contact-actions" aria-label="Contact Veral's family">
                <a href="tel:+917409302599" aria-label="Call Veral's family" title="Call">
                  <Phone size={17} />
                </a>
                <a href="https://wa.me/917409302599" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Veral's family" title="WhatsApp">
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GuidedAutoScroll />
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
