
import styles from "./about.module.css";

const features = [
  {
    title: "Premium Quality",
    subtitle: "Carefully selected products",
    icon: "diamond",
  },
  {
    title: "Expert Technicians",
    subtitle: "Precision in every detail",
    icon: "lotus",
  },
  {
    title: "A Relaxing Experience",
    subtitle: "Your moment of self-care",
    icon: "heart",
  },
];

const stats = [
  { number: "5+", label: "Years of Experience" },
  { number: "10K+", label: "Happy Clients" },
  { number: "100%", label: "Client Satisfaction" },
];

function FeatureIcon({ type }) {
  if (type === "diamond") {
    return (
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M9 16L16 7H32L39 16L24 40L9 16Z"
          stroke="currentColor" strokeWidth="1.5"
          strokeLinejoin="round" />
        <path d="M9 16H39M16 7L20 16L24 40L28 16L32 7"
          stroke="currentColor" strokeWidth="1.3" />
      </svg>
    );
  }

  if (type === "lotus") {
    return (
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M24 39C14 39 7 34 5 27C13 26 20 30 24 39Z"
          stroke="currentColor" strokeWidth="1.5" />
        <path d="M24 39C34 39 41 34 43 27C35 26 28 30 24 39Z"
          stroke="currentColor" strokeWidth="1.5" />
        <path d="M24 39C15 28 16 16 24 8C32 16 33 28 24 39Z"
          stroke="currentColor" strokeWidth="1.5" />
        <path d="M24 39C8 35 6 24 11 17C19 21 23 29 24 39Z"
          stroke="currentColor" strokeWidth="1.3" />
        <path d="M24 39C40 35 42 24 37 17C29 21 25 29 24 39Z"
          stroke="currentColor" strokeWidth="1.3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" fill="none">
      <path d="M24 40L8.5 25C-1 12 13 3 24 15C35 3 49 12 39.5 25L24 40Z"
        stroke="currentColor" strokeWidth="1.5"
        strokeLinejoin="round" />
    </svg>
  );
}

function Eyebrow({ children }) {
  return (
    <div className={styles.eyebrow}>
      <span />
      <p>{children}</p>
      <span />
    </div>
  );
}

export default function About() {
  return (
    <section className={styles.about} id="about">

      {/* HERO */}
      <div className={styles.hero}>
        <div className={styles.heroContent}>

          <Eyebrow>ABOUT US</Eyebrow>

          <h2>
            More Than Nails,
            <br />
            It’s a Self-Care Ritual
          </h2>

          <p className={styles.heroDescription}>
            At our salon, we believe beautiful nails
            boost confidence, uplift your mood,
            and complete your look.
          </p>

          <a href="#our-story" className={styles.outlineButton}>
            Our Story <span>→</span>
          </a>

          <div className={styles.heroNote}>
            <span className={styles.noteLine} />
            <span>A little luxury, just for you.</span>
          </div>

        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroImageFrame}>
            <img
              src="/images/about-side.png"
              alt="Our nail technicians providing premium nail care"
              className={styles.heroImage}
            />

            <div className={styles.imageOverlay}>
              <span>THE NAILTECH EXPERIENCE</span>
              <p>Beauty in every detail.</p>
            </div>
          </div>

          <div className={styles.imageCaption}>
            <span></span>
            <p>CRAFTED WITH CARE · MADE FOR YOU</p>
            <span></span>
          </div>
        </div>
      </div>

      {/* PHILOSOPHY */}
      <div className={styles.lowerSection} id="our-story">

        {/* IMAGE */}
        <div className={styles.salonImageWrapper}>

          <img
            src="/images/salon-interior.png"
            alt="Elegant and relaxing NailTech salon interior"
            className={styles.salonImage}
          />

          <div className={styles.imageOverlay}>
            <span className={styles.overlayIcon}>✦</span>
            <div>
              <p>THE NAILTECH EXPERIENCE</p>
              <span>Where beauty meets relaxation</span>
            </div>
          </div>

        </div>

        {/* PHILOSOPHY */}
        <div className={styles.philosophy}>

          <div className={styles.philosophyTop}>
            <Eyebrow>OUR PHILOSOPHY</Eyebrow>
            <span className={styles.philosophyDecoration}>✧</span>
          </div>

          <h3>Beauty, Care &amp; Confidence</h3>

          <p className={styles.philosophyDescription}>
            We’re dedicated to providing a luxurious
            and relaxing nail experience, using premium
            products, expert techniques, and a lot of
            love in every detail.
          </p>

          <div className={styles.philosophyQuote}>
            "Because you deserve to feel beautiful,
            confident and cared for."
          </div>

          <a href="#services" className={styles.outlineButton}>
            Discover Our Services <span>→</span>
          </a>

        </div>

        {/* FEATURES */}
        <div className={styles.features}>

          <div className={styles.featureHeading}>
            <span>THE NAILTECH PROMISE</span>
            <div />
          </div>

          {features.map((feature, index) => (
            <div className={styles.feature} key={feature.icon}>

              <div className={styles.featureIcon}>
                <FeatureIcon type={feature.icon} />
              </div>

              <div className={styles.featureText}>
                <p>{feature.title}</p>
                <span>{feature.subtitle}</span>
              </div>

              <span className={styles.featureNumber}>
                0{index + 1}
              </span>

            </div>
          ))}

        </div>

        {/* STATISTICS */}
        <div className={styles.stats}>

          {stats.map((stat, index) => (
            <div className={styles.stat} key={stat.label}>
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
              <span className={styles.statAccent}>
                {index === 0 ? "ESTABLISHED WITH CARE" :
                 index === 1 ? "BEAUTIFUL MOMENTS" :
                 "OUR COMMITMENT"}
              </span>
            </div>
          ))}

        </div>

      </div>

      <div className={styles.bottomDecoration}>
        <span>✧</span>
        <p>BEAUTY IN EVERY LITTLE DETAIL</p>
        <span>✧</span>
      </div>

    </section>
  );
}
