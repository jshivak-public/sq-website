import logo from "./assets/sq_logo.png";
import intro from "./assets/intro1.png";
import gobIdle from "./assets/gob1.png";
import gobHurt from "./assets/gob4.png";
import yesImg from "./assets/yes.jpg";
import pleaseImg from "./assets/please.jpg";
import helloImg from "./assets/hello.jpg";
import happyImg from "./assets/happy.jpg";

const PLAYTEST_LINK =
  "https://docs.google.com/forms/d/1xlQO8ZLu_vfchKFDMiTODlYkwdu7joU-bE-h42OsHhY/viewform";
const DEMO_LINK = "#demo";

const lessons = [
  { title: "Camera Setup", xp: "10 XP", status: "Ready" },
  { title: "YES & NO", xp: "20 XP", status: "Practice" },
  { title: "PLEASE & THANK YOU", xp: "20 XP", status: "Mission" },
  { title: "Boss Battle", xp: "100 XP", status: "Final" },
];

const signs = [
  {
    word: "YES",
    type: "Quick response",
    cue: "Close fist with a nodding motion",
    tag: "Starter sign",
  },
  {
    word: "PLEASE",
    type: "Polite phrase",
    cue: "Flat hand circles on chest",
    tag: "Everyday use",
  },
  {
    word: "HELLO",
    type: "Greeting",
    cue: "Open hand moves outward from forehead",
    tag: "Conversation",
  },
  {
    word: "HAPPY",
    type: "Feeling",
    cue: "Brush hands upward on chest",
    tag: "Expression",
  },
];
const features = [
  {
    kicker: "Learn",
    title: "Short quests instead of long lectures",
    body:
      "Sign Quest breaks beginner ASL into small missions with clear target signs, example clips, and simple practice goals.",
  },
  {
    kicker: "Practice",
    title: "Camera feedback while learners sign",
    body:
      "Learners sign back to the app and get guided feedback so practice feels active, not passive.",
  },
  {
    kicker: "Play",
    title: "Games, XP, and boss battles keep momentum",
    body:
      "Progress paths, review games, and silly challenges make repetition feel like part of the adventure.",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="arrow-icon">
      <path d="M5 12h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="check-icon">
      <path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Nav() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Sign Quest home">
        <img src={logo} alt="Sign Quest logo" />
        <span>Sign Quest</span>
      </a>

      <nav className="nav-links" aria-label="Main navigation">
        <a href="#why">Why SQ</a>
        <a href="#features">Features</a>
        <a href="#demo">Demo</a>
      </nav>

      <a className="nav-cta" href={PLAYTEST_LINK}>Join playtest</a>
    </header>
  );
}

function HeroPreview() {
  return (
    <div className="hero-preview" aria-label="Sign Quest product preview">
      <div className="preview-topbar">
        <div className="dot-row" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p>Lesson: HELLO</p>
        <strong>92%</strong>
      </div>

      <div className="practice-window">
        <div className="reference-card">
          <img src={intro} alt="Illustrated learner signing hello" />
          <span>Reference</span>
        </div>

        <div className="camera-card">
          <div className="camera-grid" />
          <div className="scan-line" />
          <div className="hand-outline" aria-hidden="true">✋</div>
          <span>Your camera</span>
        </div>
      </div>

      <div className="feedback-strip">
        <div className="feedback-badge"><CheckIcon /> Great sign</div>
        <div className="xp-pill">+20 XP</div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="top">
      <div className="hero-copy">
        <p className="eyebrow">ASL learning, rebuilt</p>
        <h1>Learn signs by actually signing.</h1>
        <p className="hero-text">
          Sign Quest is a game-style ASL learning app for beginners. Students watch clear sign examples, practice with their camera, and get real-time feedback through interactive lessons, games, and boss battles.
        </p>

        <div className="hero-actions">
          <a className="primary-button" href={PLAYTEST_LINK}>Join the playtest <ArrowIcon /></a>
          <a className="secondary-button" href={DEMO_LINK}>See the product</a>
        </div>

        <div className="trust-row" aria-label="Sign Quest highlights">
          <span>Real-time practice</span>
          <span>Beginner-friendly ASL</span>
          <span>Game-based lessons</span>
        </div>
      </div>

      <HeroPreview />
    </section>
  );
}

function ProblemSolution() {
  return (
    <section className="split-section section-shell" id="why">
      <div className="section-heading">
        <p className="eyebrow">Why it matters</p>
        <h2>Most ASL apps stop at watching. Sign Quest makes learners practice.</h2>
      </div>

      <div className="split-grid">
        <article className="issue-card">
          <span className="card-tag muted">The problem</span>
          <h3>Video-only learning leaves beginners guessing.</h3>
          <p>
            Learners can watch a sign over and over, but they still may not know if their hand shape, timing, or movement is close enough.
          </p>
        </article>

        <article className="issue-card solution-card">
          <span className="card-tag">The Sign Quest approach</span>
          <h3>Practice becomes interactive and measurable.</h3>
          <p>
            The app turns each sign into a mission: learn the meaning, copy the reference, sign from memory, and review through games.
          </p>
        </article>
      </div>
    </section>
  );
}

function FeatureCards() {
  return (
    <section className="features section-shell" id="features">
      <div className="section-heading center-heading">
        <p className="eyebrow">Core experience</p>
        <h2>Built around the loop learners need.</h2>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <article className="feature-card" key={feature.title}>
            <p>{feature.kicker}</p>
            <h3>{feature.title}</h3>
            <span>{feature.body}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function LessonPath() {
  return (
    <section className="demo-section section-shell" id="demo">
      <div className="demo-left">
        <p className="eyebrow">Product demo</p>
        <h2>A learning path that feels like a quest.</h2>
        <p>
          Sign Quest organizes ASL fundamentals into missions with XP, unlockable
          progress, sign reviews, and final challenges that push learners to recall
          what they practiced.
        </p>

        <div className="demo-callout-box">
          <span>What the demo includes</span>
          <h3>Beginner ASL lessons with real practice built in.</h3>
          <p>
            Learners move through short missions, copy clear sign examples, practice
            with their camera, earn XP, and review signs through games instead of just
            watching videos.
          </p>
        </div>
        
      </div>

      <div className="path-card">
        <div className="unit-banner">
          <div>
            <p>Unit 1</p>
            <h3>First Conversations</h3>
          </div>
          <span>Quest Path</span>
        </div>

        <div className="lesson-path">
          {lessons.map((lesson, index) => (
            <div className={`lesson-node node-${index % 2 === 0 ? "left" : "right"}`} key={lesson.title}>
              <div className="lesson-circle">{index === lessons.length - 1 ? "🏆" : "✋"}</div>
              <div className="lesson-info">
                <span>{lesson.xp}</span>
                <h4>{lesson.title}</h4>
                <p>{lesson.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GameSection() {
  return (
    <section className="game-section section-shell">
      <div className="game-card-large">
        <div className="boss-stage">
          <img className="gob gob-idle" src={gobIdle} alt="Finger Goblin boss character" />
          <img className="gob gob-hurt" src={gobHurt} alt="Finger Goblin defeated pose" />
        </div>

        <div className="game-copy">
          <p className="eyebrow">Games that teach</p>
          <h2>Practice stays fun after the first lesson.</h2>
          <p>
            Learners review signs in mini-games, match prompts, and defeat the Finger Goblin by signing correctly. The goal is simple: make repetition feel rewarding enough that beginners keep going.
          </p>
          <div className="game-pills">
            <span>Sign Match</span>
            <span>Recall Practice</span>
            <span>Boss Battle</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="how-section section-shell">
      <div className="section-heading center-heading">
        <p className="eyebrow">How it works</p>
        <h2>Watch. Sign. Improve.</h2>
      </div>

      <div className="steps-grid">
        <article>
          <strong>01</strong>
          <h3>Watch the target sign</h3>
          <p>Each lesson starts with a focused example and the meaning behind the sign.</p>
        </article>
        <article>
          <strong>02</strong>
          <h3>Practice with the camera</h3>
          <p>The learner signs back and receives instant feedback inside the practice screen.</p>
        </article>
        <article>
          <strong>03</strong>
          <h3>Review through games</h3>
          <p>XP, unlocks, and challenges reinforce signs until learners can recall them.</p>
        </article>
      </div>
    </section>
  );
}

function Waitlist() {
  return (
    <section className="waitlist section-shell" id="waitlist">
      <div className="waitlist-copy">
        <p className="eyebrow">Playtesting now</p>
        <h2>Request early access to Sign Quest.</h2>
        <p>
          We’re inviting early users, educators, parents, students, and ASL
          learners to try the demo and help shape the next version of Sign
          Quest.
        </p>
      </div>

      <div className="waitlist-form playtest-card">
        <label>Interested in trying Sign Quest?</label>

        <p className="playtest-card-text">
          Fill out the interest form to request playtest access, get updates,
          or tell us how you’d want to use Sign Quest.
        </p>

        <a
          className="playtest-button"
          href={PLAYTEST_LINK}
          target="_blank"
          rel="noreferrer"
        >
          Request Playtest Access <ArrowIcon />
        </a>

        <small>
          The current demo focuses on beginner signs, camera-based practice,
          XP, review games, and boss battles.
        </small>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a className="brand footer-brand" href="#top" aria-label="Back to top">
        <img src={logo} alt="Sign Quest logo" />
        <span>Sign Quest</span>
      </a>
      <p>ASL learning, rebuilt for real practice.</p>
    </footer>
  );
}

export default function App() {
  return (
    <main>
      <Nav />
      <Hero />
      <ProblemSolution />
      <FeatureCards />
      <LessonPath />
      <GameSection />
      <HowItWorks />
      <Waitlist />
      <Footer />
    </main>
  );
}
