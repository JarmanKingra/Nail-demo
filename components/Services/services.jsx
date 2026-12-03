
import styles from "./services.module.css";

const services = [
  {
    title: "Manicure",
    subtitle: "Polish. Perfect.",
    image: "/images/serviceManicure.png",
    alt: "Luxury manicure with elegant pink nails",
    button: "Book Now",
  },
  {
    title: "Extensions",
    subtitle: "Longer. Stronger.",
    image: "/images/serviceExtention.png",
    alt: "Beautiful premium nail extensions",
    button: "Book Now",
  },
  {
    title: "Pedicure",
    subtitle: "Relax. Refresh.",
    image: "/images/servicePedicure.png",
    alt: "Luxury pedicure treatment",
    button: "Book Now",
  },
  {
    title: "Nail Art",
    subtitle: "Express You.",
    image: "/images/seviceNailart.png",
    alt: "Elegant artistic nail designs",
    button: "Book Now",
  },
  {
    title: "Removals & Repairs",
    subtitle: "Care. Restore.",
    image: "/images/serviceRemoval.png",
    alt: "Professional nail removal and care",
    button: "Book Now",
  },
  {
    title: "Explore All",
    subtitle: "Discover More.",
    image: "/images/servicesAll.png",
    alt: "Premium nail polish and salon tools",
    button: "View Services",
  },
];

export default function Services() {
  return (
    <section className={styles.services} id="services">

      <div className={styles.servicesGrid}>
        {services.map((service) => (
          <article
            className={styles.serviceItem}
            key={service.title}
          >

            {/* Full Image */}
            <img
              src={service.image}
              alt={service.alt}
              className={styles.serviceImage}
            />

            {/* Bottom Gradient */}
            <div className={styles.gradient}></div>

            {/* Text Content */}
            <div className={styles.content}>

              <h2>{service.title}</h2>

              <p>{service.subtitle}</p>

              <a
                href="#booking"
                className={styles.bookButton}
              >
                {service.button}

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12H19M13 6L19 12L13 18"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

            </div>

          </article>
        ))}
      </div>

    </section>
  );
}
