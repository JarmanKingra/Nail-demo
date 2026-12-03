
import styles from "./testmonials.module.css";

const testimonials = [
  {
    review:
      "Absolutely love my nails! The attention to detail is incredible, and the atmosphere is so relaxing.",
    name: "Emily Carter",
    location: "LONDON, UK",
  },
  {
    review:
      "Professional, friendly and so talented. My nails have never looked better!",
    name: "Sophie Mitchell",
    location: "MANCHESTER, UK",
  },
  {
    review:
      "A truly luxurious experience! I always leave feeling pampered and refreshed.",
    name: "Olivia Bennett",
    location: "BIRMINGHAM, UK",
  },
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials} id="testimonials">

      <div className={styles.content}>

        {/* Section Heading */}
        <div className={styles.heading}>

          <div className={styles.eyebrow}>
            <span></span>
            <p>TESTIMONIALS</p>
            <span></span>
          </div>

          <h2>
            Kind Words From
            <br />
            Our Clients
          </h2>

          <p className={styles.subheading}>
            Real stories. Real confidence.
          </p>

          <div className={styles.heartDivider}>
            <span></span>
            <span className={styles.heart}>♡</span>
            <span></span>
          </div>

        </div>

        {/* Reviews */}
        <div className={styles.reviewGrid}>

          {testimonials.map((item) => (
            <article className={styles.review} key={item.name}>

              <div className={styles.stars} aria-label="5 out of 5 stars">
                ★★★★★
              </div>

              <div className={styles.quoteMark}>”</div>

              <p className={styles.reviewText}>
                {item.review}
              </p>

              <div className={styles.author}>
                <h3>— {item.name}</h3>
                <p>{item.location}</p>
              </div>

            </article>
          ))}

        </div>

        {/* Booking Button */}
        <div className={styles.booking}>
          <a href="#book-now" className={styles.bookingButton}>
            Book Your Experience
            <span>→</span>
          </a>
        </div>

      </div>

    </section>
  );
}
