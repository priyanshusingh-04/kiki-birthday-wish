import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ChevronDown,
  Clover,
  Flower2,
  Heart,
  LockKeyhole,
  Mail,
  Music2,
  Pause,
  Play,
  RefreshCw,
  Sparkles,
  Star,
  Sun,
  X,
} from 'lucide-react';

const PASSWORD = 'KIKI';

const birthdayWishes = [
  'May your K-drama year skip the pointless misunderstanding arc and go straight to the satisfying finale.',
  'Wishing you fictional men with excellent screen time and real people with equally excellent communication skills.',
  'May every “one more episode” binge happen on a night when tomorrow has absolutely no responsibilities.',
  'Here’s to a year in which your coffee is strong, your Wi-Fi is loyal, and nobody interrupts the plot at a crucial scene.',
  'May your next obsession be even better than the last one—and may you actually remember to sleep this time.',
  'May the universe send you the kind of plot twist that makes you sit up, point at the screen, and yell, “EXCUSE ME?!”',
  'Wishing you a watchlist full of masterpieces, zero spoilers, and an algorithm that finally understands your taste.',
  'May your standards remain sky-high and your tolerance for badly written characters stay at an all-time low.',
  'Here’s to looking suspiciously refreshed for someone who definitely stayed up finishing an entire season.',
  'May your year contain fewer cliff-hangers and more scenes where everything works out exactly as it should.',
  'Wishing you the confidence of a K-drama lead entering in slow motion and the luck of someone who never misses the last train.',
  'May every new series deliver on its chemistry, every finale stick the landing, and every favourite character survive the writers.',
  'May your phone battery last through the episode, the recap, and the “just checking one edit” that follows.',
  'Here’s hoping your real-life storyline gets a bigger budget, better lighting, and absolutely no filler episodes.',
  'May your coffee arrive before your patience expires, and your food arrive before the next episode auto-plays.',
  'Wishing you the rare luxury of a free evening, a perfect snack, and a series with all episodes already released.',
  'May your fictional crushes stay entertaining and your real-life encounters be refreshingly free of red flags.',
  'May the group chat stay active, the memes stay fresh, and your replies arrive before the next calendar month. 😂',
  'Here’s to ageing like a vampire: no visible effort, increasingly unfair levels of attractiveness, and absolutely no explanation.',
  'May your camera roll collect beautiful places, chaotic screenshots, and evidence that you occasionally leave the house.',
  'Wishing you unexpected good news, suspiciously convenient coincidences, and enough free time to enjoy both.',
  'May every plan you make come with good company, excellent food, and a story that gets funnier each time you tell it.',
  'May the next 365 days treat you like the main character—with better side characters and a much kinder script.',
  'Here’s to finding a new favourite song and playing it so often that everyone around you learns the lyrics unwillingly.',
  'May your future be full of green flags, great plotlines, and people who understand that “I’m on episode 14” means do not disturb.',
  'Wishing you a year of beautiful outfits, accidental perfect photos, and hair that cooperates without a negotiation.',
  'May your biggest problem this year be choosing what to watch next. A difficult life, truly.',
  'May every dramatic soundtrack in your head be matched by an equally dramatic entrance in real life.',
  'Here’s to spontaneous plans that actually happen and cancellations that turn into surprisingly good evenings.',
  'May your next favourite character be complex, well-written, and emotionally available at least once per season.',
  'Wishing you the kind of luck that gets you the best seat, the last slice, and the exact thing you thought was sold out.',
  'May you collect passport stamps, concert memories, and stories that begin with “You will not believe what happened.”',
  'May your ambition stay fierce, your weekends stay protected, and your binge sessions have zero buffering.',
  'Here’s hoping the year brings you a chance to do something wildly out of character—in the best possible way.',
  'May every late-night rabbit hole lead to something entertaining, not a 3 a.m. search about an actor’s entire filmography.',
  'Wishing you a calendar with exciting plans and enough blank spaces to do absolutely nothing without guilt.',
  'May your favourite people be nearby when the good things happen—and available for the full debrief afterwards.',
  'Here’s to being a little more fearless, a lot more amused, and completely unbothered by other people’s unnecessary opinions.',
  'May your next big win arrive with a soundtrack, a slow-motion moment, and people cheering in the background.',
  'Wishing you excellent taste, even better timing, and the wisdom to know when a show should have ended two seasons ago.',
  'May the stories you love keep surprising you, and may your own story become the one you can’t stop talking about.',
  'Here’s to desserts without sharing, holidays without alarms, and plans that don’t require a 47-message group discussion.',
  'May you find a new place that feels like a favourite, a new hobby that steals your attention, and a new reason to feel proud.',
  'Wishing you enough adventures to fill a scrapbook and enough quiet days to recover from them.',
  'May your next year be so good that even the recap episode is worth watching.',
  'Here’s to fewer “I’ll start tomorrow” moments and more “Wait, I actually did that!” celebrations.',
  'May all your favourite fictional universes deliver new seasons while your real-life universe delivers better opportunities.',
  'Wishing you a year full of outrageous laughter, oddly specific inside jokes, and memories that make no sense to anyone else.',
  'May your birthday cake be generous, your candles cooperate, and nobody ask you to share the best slice.',
  'And finally, Kiki: may this next chapter be unmistakably yours—funny, unpredictable, ridiculously good, and worth every minute.',
];

const partyBits = Array.from({ length: 48 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 11) % 100}%`,
  delay: `${(index % 9) * -0.23}s`,
  duration: `${2.8 + (index % 5) * 0.35}s`,
  rotate: `${(index * 47) % 360}deg`,
}));

function FloralSprig({ className = '' }) {
  return (
    <svg className={`floral-sprig ${className}`} viewBox="0 0 180 240" aria-hidden="true">
      <path d="M22 225 C48 175 77 128 126 19" fill="none" stroke="#9E9B78" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M55 164 C22 166 12 143 18 124 C46 124 62 139 55 164Z" fill="#B7C2A0" />
      <path d="M78 123 C108 126 124 105 119 84 C93 83 77 99 78 123Z" fill="#C5C9A7" />
      <path d="M101 74 C73 71 63 49 74 32 C96 38 109 55 101 74Z" fill="#B7C2A0" />
      <g transform="translate(126 23)">
        <ellipse cx="0" cy="-13" rx="8" ry="15" fill="#E7A3AE" />
        <ellipse cx="13" cy="-1" rx="8" ry="15" transform="rotate(72 13 -1)" fill="#F0B8BF" />
        <ellipse cx="8" cy="14" rx="8" ry="15" transform="rotate(144 8 14)" fill="#E8A3B0" />
        <ellipse cx="-8" cy="14" rx="8" ry="15" transform="rotate(216 -8 14)" fill="#F2C4C7" />
        <ellipse cx="-13" cy="-1" rx="8" ry="15" transform="rotate(288 -13 -1)" fill="#E7A3AE" />
        <circle r="5" fill="#D7AC70" />
      </g>
      <g transform="translate(75 111) scale(.58)">
        <ellipse cx="0" cy="-13" rx="8" ry="15" fill="#E7A3AE" />
        <ellipse cx="13" cy="-1" rx="8" ry="15" transform="rotate(72 13 -1)" fill="#F0B8BF" />
        <ellipse cx="8" cy="14" rx="8" ry="15" transform="rotate(144 8 14)" fill="#E8A3B0" />
        <ellipse cx="-8" cy="14" rx="8" ry="15" transform="rotate(216 -8 14)" fill="#F2C4C7" />
        <ellipse cx="-13" cy="-1" rx="8" ry="15" transform="rotate(288 -13 -1)" fill="#E7A3AE" />
        <circle r="5" fill="#D7AC70" />
      </g>
    </svg>
  );
}

function FourLeafClover({ clicks, onClick }) {
  const cloverImage = `${import.meta.env.BASE_URL}images/clover-reference.webp`;
  const leafPaths = [
    'M146 148 L145 88 C145 45 126 12 96 7 C69 2 52 21 57 48 C31 40 10 58 6 85 C2 119 24 143 62 147 Z',
    'M148 148 L149 88 C149 45 168 12 198 7 C225 2 242 21 237 48 C263 40 284 58 288 85 C292 119 270 143 232 147 Z',
    'M146 153 L145 213 C145 256 126 289 96 294 C69 299 52 280 57 253 C31 261 10 243 6 216 C2 182 24 158 62 154 Z',
    'M148 153 L149 213 C149 256 168 289 198 294 C225 299 242 280 237 253 C263 261 284 243 288 216 C292 182 270 158 232 154 Z',
  ];

  return (
    <button
      className="clover-hit-area"
      type="button"
      onClick={onClick}
      disabled={clicks >= 4}
      aria-label={`Colour the clover. ${clicks} of 4 leaves coloured.`}
    >
      <svg className="clover-art" viewBox="0 0 294 349" role="img" aria-label="The four-leaf clover from the birthday design, coloured one leaf at a time">
        <defs>
          <filter id="clover-uncoloured">
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="linear" slope="0.33" intercept="0.64" />
              <feFuncG type="linear" slope="0.33" intercept="0.64" />
              <feFuncB type="linear" slope="0.33" intercept="0.64" />
            </feComponentTransfer>
          </filter>
          {leafPaths.map((path, index) => (
            <clipPath id={`clover-leaf-${index}`} key={index}>
              <path d={path} />
            </clipPath>
          ))}
          <clipPath id="clover-stem">
            <path d="M149 278 C145 301 137 323 120 343 C114 351 103 347 108 336 C126 308 132 288 136 274 Z" />
          </clipPath>
        </defs>
        <image href={cloverImage} width="294" height="349" preserveAspectRatio="none" filter="url(#clover-uncoloured)" />
        {leafPaths.map((path, index) => clicks > index && (
          <image key={index} href={cloverImage} width="294" height="349" preserveAspectRatio="none" clipPath={`url(#clover-leaf-${index})`} className="clover-revealed-leaf" />
        ))}
        {clicks >= 4 && <image href={cloverImage} width="294" height="349" preserveAspectRatio="none" clipPath="url(#clover-stem)" />}
      </svg>
      <span className="clover-click-hint">{clicks >= 4 ? 'Lucky clover complete!' : 'Tap the clover to colour a leaf'}</span>
    </button>
  );
}

function ConfettiCelebration({ wishMade, onMakeWish, onClose }) {
  return (
    <div className="celebration-overlay" role="dialog" aria-modal="true" aria-labelledby="wish-title">
      <div className="party-confetti" aria-hidden="true">
        {partyBits.map((bit) => (
          <span
            key={bit.id}
            className={`confetti-piece confetti-${bit.id % 4}`}
            style={{
              left: bit.left,
              animationDelay: bit.delay,
              animationDuration: bit.duration,
              transform: `rotate(${bit.rotate})`,
            }}
          />
        ))}
      </div>
      <div className="party-balloons" aria-hidden="true">
        <span className="balloon balloon-pink" />
        <span className="balloon balloon-yellow" />
        <span className="balloon balloon-lilac" />
        <span className="balloon balloon-mint" />
        <span className="balloon balloon-coral" />
      </div>
      <div className="wish-modal">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close celebration">
          <X size={19} />
        </button>
        <div className="party-icons" aria-hidden="true">🎊 🎈 🎉 🎈 🎊</div>
        <p className="eyebrow">FOUR LEAVES. A WHOLE LOT OF LUCK.</p>
        <h2 id="wish-title">You did it, Kiki!</h2>
        <p className="wish-subtitle">The clover is complete. Birthday luck and party mode: activated.</p>
        <div className={`candle-scene ${wishMade ? 'candle-blown' : ''}`}>
          <div className="candle-flame" />
          <div className="candle-wick" />
          <div className="candle-stick"><span /></div>
          <div className="candle-base" />
        </div>
        <h3>Make a wish!</h3>
        <p className="wish-subtitle">Close your eyes, think of something wonderful, and make it count.</p>
        {!wishMade ? (
          <button className="primary-button" type="button" onClick={onMakeWish}>I’ve made my wish <Sparkles size={17} /></button>
        ) : (
          <div className="wish-confirmation">
            <span>✨</span>
            <p>Wish sent into the universe. Now let's see this year make it happen!</p>
            <button className="primary-button" type="button" onClick={onClose}>Back to the birthday page</button>
          </div>
        )}
      </div>
    </div>
  );
}

function PasswordGate({ onUnlock }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function submit(event) {
    event.preventDefault();
    if (password.trim().toUpperCase() === PASSWORD) {
      setError('');
      onUnlock();
    } else {
      setError('Not quite. Try the four-letter birthday code.');
    }
  }

  return (
    <main className="gate-screen">
      <div className="gate-wash gate-wash-one" />
      <div className="gate-wash gate-wash-two" />
      <FloralSprig className="gate-flower gate-flower-left" />
      <FloralSprig className="gate-flower gate-flower-right" />
      <div className="gate-card">
        <div className="brand-mark"><Flower2 size={24} strokeWidth={1.5} /><span>BirthdayWish</span></div>
        <div className="gate-icon"><LockKeyhole size={23} /></div>
        <p className="eyebrow">A LITTLE BIRTHDAY SURPRISE</p>
        <h1>For Kiki<span className="pink-dot">.</span></h1>
        <p className="gate-copy">A tiny birthday corner made by your friend. Slightly extra, obviously.</p>
        <form className="password-form" onSubmit={submit}>
          <label htmlFor="birthday-password">Your secret passcode</label>
          <input
            id="birthday-password"
            type="password"
            autoComplete="off"
            placeholder="Enter the code"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="primary-button" type="submit">Enter the birthday page <ArrowRight size={17} /></button>
        </form>
        <p className="gate-footnote"><Sparkles size={13} /> No spoilers. Enter the secret code to continue.</p>
      </div>
    </main>
  );
}

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState('');
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [cloverClicks, setCloverClicks] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [wishMade, setWishMade] = useState(false);
  const [wishIndex, setWishIndex] = useState(() => Math.floor(Math.random() * birthdayWishes.length));
  const [letterOpen, setLetterOpen] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(`${import.meta.env.BASE_URL}music/soft-instrumental.mp3`);
    audio.loop = true;
    audio.volume = 0.34;
    audio.preload = 'auto';
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) {
      audio.play().catch(() => setMusicOn(false));
    } else {
      audio.pause();
    }
  }, [musicOn]);

  const wishNumber = useMemo(() => String(wishIndex + 1).padStart(2, '0'), [wishIndex]);

  function colourNextLeaf() {
    setCloverClicks((current) => {
      const next = Math.min(4, current + 1);
      if (next === 4) {
        setWishMade(false);
        setShowCelebration(true);
      }
      return next;
    });
  }

  function shuffleWish() {
    setWishIndex((current) => {
      let next = current;
      while (next === current) next = Math.floor(Math.random() * birthdayWishes.length);
      return next;
    });
  }

  if (!unlocked) return <PasswordGate onUnlock={() => setUnlocked(true)} />;

  return (
    <div className="site-shell">
      <div className="ambient-petals" aria-hidden="true">
        {Array.from({ length: 13 }, (_, index) => <span key={index} className={`ambient-petal petal-${index % 5}`} style={{ left: `${(index * 23 + 5) % 100}%`, animationDelay: `${index * -1.2}s`, animationDuration: `${13 + (index % 5) * 2}s` }} />)}
      </div>

      <header className="site-header">
        <a className="brand-mark" href="#top" aria-label="BirthdayWish home"><Flower2 size={23} strokeWidth={1.6} /><span>BirthdayWish</span></a>
        <div className="header-actions">
          <span className="header-note">A little birthday chaos, served with flowers</span>
          <button className={`music-toggle ${musicOn ? 'is-playing' : ''}`} type="button" onClick={() => setMusicOn((value) => !value)} aria-pressed={musicOn}>
            {musicOn ? <Pause size={16} /> : <Play size={16} />}
            <span>{musicOn ? 'Pause music' : 'Play music'}</span>
            <Music2 className="music-bars" size={16} />
          </button>
        </div>
      </header>

      <main id="top" className="main-content">
        <section className="hero-section">
          <FloralSprig className="hero-sprig hero-sprig-left" />
          <FloralSprig className="hero-sprig hero-sprig-right" />
          <div className="hero-sparkle sparkle-one">✧</div>
          <div className="hero-sparkle sparkle-two">✦</div>
          <div className="hero-content">
            <p className="eyebrow"><span /> THE DAY HAS FINALLY ARRIVED <span /></p>
            <h1>Happy Birthday,<br /><em>Kiki!</em></h1>
            <p className="hero-subtitle">Another year hotter, sharper, and somehow still getting away with all that chaos.</p>
            <div className="hero-bottomline"><span /> Main-character energy only <span /></div>
            <a className="scroll-cue" href="#play-corner" aria-label="Scroll to birthday games"><ArrowDown size={17} /></a>
          </div>
          <div className="hero-hill" />
        </section>

        <section className="starter-section content-section" aria-labelledby="starter-title">
          <div className="section-heading centered-heading">
            <p className="eyebrow">A VERY IMPORTANT BIRTHDAY CHECKLIST</p>
            <h2 id="starter-title">Your birthday starter pack</h2>
            <p>May the essentials never be in short supply.</p>
          </div>
          <div className="starter-grid">
            <div className="starter-tile tile-peach"><span className="starter-icon"><Sun size={24} /></span><strong>Good chaos</strong><small>The fun kind, obviously.</small></div>
            <div className="starter-tile tile-pink"><span className="starter-icon"><Heart size={24} /></span><strong>Great friends</strong><small>Top-tier company only.</small></div>
            <div className="starter-tile tile-lilac"><span className="starter-icon"><Sparkles size={24} /></span><strong>Dream dates</strong><small>Fictional or otherwise.</small></div>
          </div>
        </section>

        <section id="play-corner" className="play-section content-section" aria-labelledby="play-title">
          <div className="section-heading">
            <p className="eyebrow">LESS SCROLLING, MORE PLAYING</p>
            <h2 id="play-title">Kiki’s play corner</h2>
            <p>Because a birthday page should have more than just a letter.</p>
          </div>

          <div className="game-grid">
            <article className="card game-card trivia-card">
              <div className="card-heading-row">
                <div className="round-icon pink-icon"><Star size={21} /></div>
                <div><p className="card-kicker">GAME 01</p><h3>Kiki trivia</h3></div>
                <span className="game-number">01</span>
              </div>
              <p className="game-question">What is most likely to steal Kiki’s entire evening?</p>
              <div className="answer-list">
                {[
                  ['binge', 'A “one episode only” 16-episode binge'],
                  ['edits', 'A “quick” edit that lasts three hours'],
                  ['rabbit-hole', 'Falling into a fan-edit rabbit hole'],
                ].map(([value, label]) => (
                  <button key={value} type="button" className={`answer-option ${quizAnswer === value ? 'selected' : ''}`} onClick={() => { setQuizAnswer(value); setQuizSubmitted(false); }}>
                    <span className="radio-dot">{quizAnswer === value && <span />}</span>
                    {label}
                  </button>
                ))}
              </div>
              <button className="secondary-button" type="button" disabled={!quizAnswer} onClick={() => setQuizSubmitted(true)}>Lock in my answer <ArrowRight size={15} /></button>
              {quizSubmitted && <p className="quiz-feedback" role="status">{quizAnswer === 'binge' ? 'Correct. The 16-episode binge allegations are well documented. 😂' : 'Bold guess. But we both know that watchlist has other plans. 😂'}</p>}
            </article>

            <article className="card game-card clover-card">
              <div className="card-heading-row">
                <div className="round-icon green-icon"><Clover size={22} /></div>
                <div><p className="card-kicker">GAME 02</p><h3>Four-leaf clover</h3></div>
                <span className="game-number">02</span>
              </div>
              <p className="game-question">A little birthday luck for Kiki. Click the clover four times and watch each leaf turn green.</p>
              <div className="clover-game-area">
                <FourLeafClover clicks={cloverClicks} onClick={colourNextLeaf} />
                <div className="clover-progress" aria-label={`${cloverClicks} of 4 leaves coloured`}>
                  {[0, 1, 2, 3].map((item) => <span key={item} className={cloverClicks > item ? 'filled' : ''} />)}
                  <b>{cloverClicks}/4</b>
                </div>
                <p className="clover-hint">{cloverClicks === 4 ? 'Lucky clover complete!' : `${4 - cloverClicks} more ${4 - cloverClicks === 1 ? 'click' : 'clicks'} until the birthday surprise!`}</p>
                {cloverClicks === 4 && <button className="text-button" type="button" onClick={() => setShowCelebration(true)}>Open the party again <Sparkles size={14} /></button>}
              </div>
              <p className="clover-note"><span>✦</span> Four leaves, four times the luck <span>✦</span></p>
            </article>
          </div>
        </section>

        <section className="wish-machine-section content-section" aria-labelledby="wish-machine-title">
          <div className="wish-machine-card">
            <div className="wish-machine-flower flower-a">✿</div>
            <div className="wish-machine-flower flower-b">✧</div>
            <div className="wish-machine-topline"><Sparkles size={16} /><span>THE BIRTHDAY WISH MACHINE</span><Sparkles size={16} /></div>
            <h2 id="wish-machine-title">A little wish, on demand.</h2>
            <p className="wish-machine-subtitle">50 oddly specific birthday wishes. One random pick at a time.</p>
            <div className="wish-display" aria-live="polite" aria-atomic="true">
              <span className="wish-index">WISH {wishNumber} / 50</span>
              <p key={wishIndex} className="wish-copy">“{birthdayWishes[wishIndex]}”</p>
            </div>
            <button className="shuffle-button" type="button" onClick={shuffleWish}><RefreshCw size={16} /> Shuffle</button>
          </div>
        </section>

        <section className="inbox-section content-section" aria-labelledby="inbox-title">
          <div className="inbox-heading-row">
            <div className="inbox-icon"><Mail size={25} strokeWidth={1.5} /></div>
            <div className="inbox-heading-copy">
              <p className="eyebrow">SOMETHING MADE JUST FOR YOU</p>
              <h2 id="inbox-title">Your inbox</h2>
              <p>A birthday message from your favourite nuisance (probably).</p>
            </div>
            <span className="new-message-pill"><span /> 1 new message</span>
          </div>
          <button className={`inbox-message ${letterOpen ? 'message-open' : ''}`} type="button" onClick={() => setLetterOpen((value) => !value)} aria-expanded={letterOpen} aria-controls="birthday-letter">
            <span className="envelope-thumb"><Mail size={27} strokeWidth={1.4} /></span>
            <span className="inbox-message-copy"><strong>A birthday letter for Kiki</strong><small>From: Your friend</small><em>Contains birthday wishes and questionable compliments...</em></span>
            <span className="inbox-message-action">{letterOpen ? <ChevronDown size={21} /> : <ArrowRight size={21} />}</span>
          </button>

          {letterOpen && (
            <article id="birthday-letter" className="birthday-letter">
              <div className="letter-top-decoration"><span>✿</span><span className="letter-line" /><span>✧</span></div>
              <p className="letter-kicker">A NOTE FROM YOUR FRIEND</p>
              <h2>Happy Birthday, Kiki!!</h2>
              <p>Honestly, I’m genuinely so hyped today is your birthday. You deserve every bit of good energy coming your way, mostly because you’re hands-down one of my favorite people to exist around—and also because it’s completely unfair how you’re aging like an ancient, dangerously attractive vampire. Every year you somehow get hotter, sharper, and slightly more lethal while looking like you’ve never known a day of stress in your life.</p>
              <p>If your life were a K-drama, today would be the episode where the main character walks in wearing something devastating, the soundtrack hits its peak, and the universe finally hands you everything you’ve been manifesting. No tragic backstories or unnecessary plot twists allowed this year—just pure main-character energy.</p>
              <p>And since it’s your birthday, I’m officially putting it out into the universe that this is your year for top-tier BL-level tension, prolonged eye contact that lasts a little too long, and men (fictional or real—though let’s manifest some real ones too) who are completely ruined by you. May your standards stay higher than a vampire’s body count, your coffee stay strong, and your late-night watchlists stay full of morally gray men making terrible, delicious decisions.</p>
              <p>Seriously though, thank you for being such an incredible friend. Having you in my corner makes life so much more fun, and I’m always cheering the loudest for whatever you go after next.</p>
              <p>Go out there, cause a little chaos, break a few hearts, and have the absolute best birthday. Let’s celebrate properly very soon!</p>
              <div className="letter-signoff"><span>Cheers,</span><div className="letter-signature-mark"><Flower2 size={30} strokeWidth={1.2} /><span>your friend</span></div></div>
              <div className="letter-footer-note">✧ Sent with friendship, flowers & a bit of drama ✧</div>
            </article>
          )}
        </section>
      </main>

      <footer className="site-footer"><Flower2 size={15} /><span>Made for Kiki. Stay chaotic, stay fabulous.</span><Flower2 size={15} /></footer>

      {showCelebration && <ConfettiCelebration wishMade={wishMade} onMakeWish={() => setWishMade(true)} onClose={() => setShowCelebration(false)} />}
    </div>
  );
}
