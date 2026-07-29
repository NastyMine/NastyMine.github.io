"use client";

import { useState } from "react";

const Arrow = () => <span aria-hidden="true">↗</span>;
const Play = () => <span className="play-icon" aria-hidden="true">▶</span>;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Mr Melody home">
          <span className="brand-g">M</span>
          <span>MR MELODY</span>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">
          {["Music", "Videos", "Story", "Live", "News"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#connect">Connect <Arrow /></a>
        <button className="menu-button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow"><span /> New single out now</p>
          <h1>MR<br /><em>MELODY</em></h1>
          <p className="hero-copy">Jamaican soul. Florida heat.<br />No rules between the lines.</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => setPlaying(!playing)}>
              {playing ? "Pause track" : "Listen now"} <Play />
            </button>
            <a className="text-link" href="#videos">Watch the visual <Arrow /></a>
          </div>
        </div>
        <div className="release-stamp">
          <span>Latest release</span>
          <strong>BAD LIKE YUH</strong>
          <small>2026 · Single</small>
        </div>
        <div className="scroll-cue"><span /> Scroll to enter</div>
      </section>

      <section className="marquee" aria-label="Genres">
        <div>REGGAE <i>✦</i> DANCEHALL <i>✦</i> R&amp;B <i>✦</i> INDEPENDENT <i>✦</i> REGGAE <i>✦</i> DANCEHALL</div>
      </section>

      <section className="release section" id="music">
        <div className="section-heading">
          <p className="kicker">01 / Latest sound</p>
          <h2>THE NEW<br /><em>FREQUENCY</em></h2>
        </div>
        <div className="record-wrap">
          <div className="record-glow" />
          <div className={playing ? "record playing" : "record"}>
            <div className="record-label"><b>GM</b><span>Bad Like Yuh</span></div>
          </div>
        </div>
        <div className="release-details">
          <p className="quote">“A midnight confession built for<br />the speakers and the street.”</p>
          <div className="track-meta">
            <span>BAD LIKE YUH</span><span>03:18</span>
          </div>
          <div className="waveform" aria-hidden="true">
            {Array.from({ length: 35 }).map((_, i) => <i key={i} style={{ height: `${12 + ((i * 17) % 38)}px` }} />)}
          </div>
          <button className="primary-button coral" onClick={() => setPlaying(!playing)}>
            {playing ? "Now playing" : "Play single"} <Play />
          </button>
          <div className="platforms"><span>SPOTIFY</span><span>APPLE MUSIC</span><span>YOUTUBE MUSIC</span></div>
        </div>
      </section>

      <section className="video-section" id="videos">
        <div className="video-overlay" />
        <div className="video-copy">
          <p className="kicker light">02 / Official visual</p>
          <h2>NO FILTER.<br /><em>ALL FEELING.</em></h2>
          <button className="video-play" aria-label="Play Bad Like Yuh official video"><Play /></button>
          <div><strong>BAD LIKE YUH</strong><span>OFFICIAL VIDEO · 4K</span></div>
        </div>
      </section>

      <section className="youtube-tracks section">
        <div className="section-heading row">
          <div><p className="kicker">Video archive</p><h2>WATCH ON<br /><em>YOUTUBE</em></h2></div>
          <p>Five cuts from the<br />Mr Melody catalog.</p>
        </div>
        <div className="youtube-grid">
          {[
            ["OgpgURrIwPI", "01", "/youtube-thumbnails/track-01.jpg"],
            ["g7vwCaduUhg", "02", "/youtube-thumbnails/track-02.jpg"],
            ["3QEF6A9UL9c", "03", "/youtube-thumbnails/track-03.jpg"],
            ["SHfs00FJJvU", "04", "/youtube-thumbnails/track-04.jpg"],
            ["kojQpF6TeL0", "05", "/youtube-thumbnails/track-05.jpg"],
          ].map(([id, number, image]) => (
            <a className="youtube-card" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer" key={id}>
              <div className="youtube-thumb" style={{ backgroundImage: `url(${image})` }}>
                <span className="youtube-play"><Play /></span>
                <small>{number}</small>
              </div>
              <div><strong>MR MELODY</strong><span>WATCH OFFICIAL VIDEO <Arrow /></span></div>
            </a>
          ))}
        </div>
      </section>

      <section className="story section" id="story">
        <div className="story-line" />
        <div className="story-intro">
          <p className="kicker">03 / The story</p>
          <p className="large-copy">FROM KINGSTON ROOTS<br />TO FLORIDA NIGHTS —<br /><em>THE SOUND TRAVELS.</em></p>
        </div>
        <div className="story-body">
          <p>First-generation Jamaican. Florida raised. Mr Melody makes music where memory, movement, and modern production meet.</p>
          <p>Reggae is the foundation. Dancehall brings the voltage. R&amp;B gives every line room to breathe. The result is honest, cinematic, and entirely independent.</p>
          <a className="text-link gold" href="#connect">Read the full story <Arrow /></a>
        </div>
        <div className="story-stat"><strong>876</strong><span>ROOTS IN EVERY<br />RECORD</span></div>
      </section>

      <section className="collab">
        <div className="collab-card">
          <p className="kicker light">Creative alliance</p>
          <h2>MR MELODY<br /><span>×</span> NASTYNOYZ</h2>
          <p>Two backgrounds. One frequency. Artist vision meets German precision in the studio, the garage, and everywhere creation happens.</p>
          <div className="collab-tags"><span>PRODUCTION</span><span>ENGINEERING</span><span>CRAFT</span></div>
        </div>
        <div className="metal-panel"><span>BUILT<br />DIFFERENT.</span></div>
      </section>

      <section className="shows section" id="live">
        <div className="section-heading row">
          <div><p className="kicker">04 / Live</p><h2>MEET ME<br /><em>AFTER DARK</em></h2></div>
          <p>Florida dates incoming.<br />Join the list for first access.</p>
        </div>
        <div className="show-list">
          {[
            ["AUG 22", "MIAMI, FL", "THE GROUND", "RSVP"],
            ["SEP 06", "FORT LAUDERDALE, FL", "REVOLUTION LIVE", "TICKETS"],
            ["OCT 18", "ORLANDO, FL", "THE SOCIAL", "TICKETS"],
          ].map((show) => (
            <a href="#connect" className="show-row" key={show[0]}>
              <b>{show[0]}</b><span>{show[1]}</span><span>{show[2]}</span><small>{show[3]} <Arrow /></small>
            </a>
          ))}
        </div>
      </section>

      <section className="news section" id="news">
        <p className="kicker">05 / Transmission</p>
        <div className="news-grid">
          <article className="news-main">
            <div className="news-image main-image"><span>STUDIO<br />DIARIES</span></div>
            <small>JUL 18, 2026 · BEHIND THE SCENES</small>
            <h3>Inside the making of “Bad Like Yuh”</h3>
            <a className="text-link" href="#connect">Enter the session <Arrow /></a>
          </article>
          <article>
            <div className="news-image car-image"><span>PAINT / SOUND</span></div>
            <small>JUN 29, 2026 · CULTURE</small>
            <h3>Chrome, coral, and the craft behind the sound</h3>
            <a className="text-link" href="#connect">Read story <Arrow /></a>
          </article>
        </div>
      </section>

      <section className="newsletter" id="connect">
        <p className="kicker light">Stay in the frequency</p>
        <h2>FIRST TO HEAR.<br /><em>FIRST TO KNOW.</em></h2>
        {subscribed ? (
          <p className="success">You&apos;re in. Welcome to the frequency.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}>
            <label className="sr-only" htmlFor="email">Email address</label>
            <input id="email" type="email" required placeholder="YOUR EMAIL ADDRESS" />
            <button type="submit">Join the list <Arrow /></button>
          </form>
        )}
        <p className="fine-print">New music, private drops, and live dates. No noise.</p>
      </section>

      <footer>
        <a className="brand" href="#top"><span className="brand-g">M</span><span>MR MELODY</span></a>
        <div className="socials">
          <a href="https://www.instagram.com/darealgdonv/" target="_blank" rel="noreferrer">INSTAGRAM <Arrow /></a>
          <a href="https://www.youtube.com/@mrmelody2420" target="_blank" rel="noreferrer">YOUTUBE <Arrow /></a>
          <a href="https://www.tiktok.com/@roadrunazz" target="_blank" rel="noreferrer">TIKTOK <Arrow /></a>
        </div>
        <p>© 2026 MR MELODY.<br />INDEPENDENTLY MADE.</p>
      </footer>
    </main>
  );
}
