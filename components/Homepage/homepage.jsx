
// import Navbar from "../components/Navbar";
import Navbar from "../Navbar/navbar";
import styles from "./homepage.module.css";

export default function HomePage({business}) {
  return (
    <main className={styles.home} id="home">

      {/* Background Overlay */}
      <div className={styles.backgroundOverlay}></div>

      {/* Navbar */}
      <Navbar business={business}/>

      {/* Hero Section */}
      <section className={styles.hero}>

        <div className={styles.heroContent}>

          <div className={styles.eyebrow}>
            <span></span>
            <p>PREMIUM NAIL SERVICES</p>
            <span></span>
          </div>

          <h1>
            Elegant Nails.
            <br />
            Elevated <i>You.</i>
          </h1>

          <p className={styles.heroDescription}>
            Indulge in luxury nail care, where
            <br className={styles.desktopBreak} />
            beauty meets precision.
          </p>

          <a href="#services" className={styles.exploreButton}>
            <span>Explore Services</span>

            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M4 12H20M13 5L20 12L13 19"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

        </div>

        {/* Bottom Features */}
        <div className={styles.heroBottom}>

          <div className={styles.features}>

            <div className={styles.feature}>
              <svg viewBox="0 0 40 40" fill="none">
                <path
                  d="M5 13L12 6H28L35 13L20 34L5 13Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M5 13H35M12 6L20 34L28 6"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
              <span>Premium<br />Quality</span>
            </div>

            <div className={styles.feature}>
              <svg viewBox="0 0 40 40" fill="none">
                <path
                  d="M20 5C13 11 12 17 20 25C28 17 27 11 20 5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M20 25C11 25 7 20 6 14C13 14 18 18 20 25Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M20 25C29 25 33 20 34 14C27 14 22 18 20 25Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M20 25V36"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
              <span>Expert<br />Technicians</span>
            </div>

            <div className={styles.feature}>
              <svg viewBox="0 0 40 40" fill="none">
                <path
                  d="M20 34S4 24 4 14C4 4 17 3 20 13C23 3 36 4 36 14C36 24 20 34 20 34Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M13 19H17L20 13L23 25L26 19H29"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Relaxing<br />Experience</span>
            </div>

          </div>

          {/* Scroll Indicator */}
          <a href="#services" className={styles.scrollIndicator}>
            <span>Scroll Down</span>

            <div className={styles.mouse}>
              <span></span>
            </div>
          </a>

        </div>

      </section>

    </main>
  );
}
