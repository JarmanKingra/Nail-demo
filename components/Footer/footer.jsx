
import Link from "next/link";
import {
  FaHome,
  FaInfoCircle,
  FaThLarge,
  FaCalendarAlt,
  FaEnvelope,
  FaHeart,
  FaPhone,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaPinterestP,
  FaShareAlt
} from "react-icons/fa";

import styles from "./footer.module.css";

const quickLinks = [
  { label: "Home", href: "#home", icon: <FaHome /> },
  { label: "About Us", href: "#about", icon: <FaInfoCircle /> },
  { label: "Services", href: "#services", icon: <FaThLarge /> },
  { label: "Book Appointment", href: "#book-now", icon: <FaCalendarAlt /> },
  { label: "Contact Us", href: "#contact", icon: <FaEnvelope /> },
];

const services = [
  "Classic Manicure",
  "Gel Nails",
  "Nail Art",
  "Pedicure",
  "Nail Care",
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: <FaFacebookF />,
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: <FaInstagram />,
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: <FaYoutube />,
  },
  {
    label: "Pinterest",
    href: "https://pinterest.com",
    icon: <FaPinterestP />,
  },
];

export default function Footer({business}) {
  return (
    <footer className={styles.footer} id="contact">

      <div className={styles.footerContainer}>

        {/* BRAND COLUMN */}
        <div className={styles.brandColumn}>

          <div className={styles.brandLogo}>

            {/* Decorative Hand Illustration */}
            <svg
              className={styles.handLogo}
              viewBox="0 0 150 95"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M17 79C29 64 35 51 42 36C47 25 53 17 59 15C64 13 67 17 64 24L54 48C65 30 79 13 88 9C94 6 98 11 94 17L70 48C83 30 99 18 108 17C114 16 117 21 112 26L82 55C95 43 109 34 119 34C126 34 127 40 120 45L91 69C78 81 65 86 47 87L17 79Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M45 47L31 69M62 44L47 70M80 47L63 71M99 52L78 73"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M133 17V34M124.5 25.5H141.5M127 19.5L139 31.5M139 19.5L127 31.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>

            <h2>{business?.name}</h2>

            <div className={styles.brandTagline}>
              <span></span>
              <p>Care · Style · Confidence</p>
              <span></span>
            </div>

          </div>

          <p className={styles.brandDescription}>
            Your one-stop destination for
            stunning nails and premium care.
          </p>

        </div>

        {/* QUICK LINKS */}
        <div className={styles.footerColumn}>

          <h3>Quick Links</h3>

          <ul>
            {quickLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>
                  <span className={styles.linkIcon}>
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

        </div>

        {/* SERVICES */}
        <div className={styles.footerColumn}>

          <h3>Our Services</h3>

          <ul>
            {services.map((service) => (
              <li key={service}>
                <Link href="#services">
                  <span className={styles.linkIcon}>
                    <FaHeart />
                  </span>
                  {service}
                </Link>
              </li>
            ))}
          </ul>

        </div>

        {/* CONTACT */}
        <div className={styles.footerColumn}>

          <h3 className={styles.headingWithIcon}>
            <FaPhone />
            Contact Us
          </h3>

          <ul className={styles.contactList}>

            <li>
              <FaPhone className={styles.contactIcon} />
              <a href={business.phone}>
                {business.phone}
              </a>
            </li>

            <li>
              <FaEnvelope className={styles.contactIcon} />
              <a href={business.email}>
                {business.email}
              </a>
            </li>

            <li>
              <FaMapMarkerAlt className={styles.contactIcon} />
              <span>
                {business.city}
              </span>
            </li>

          </ul>

        </div>

        {/* SOCIAL LINKS */}
        <div className={styles.footerColumn}>

          <h3 className={styles.headingWithIcon}>
            <span><FaShareAlt /></span>
            Follow Us
          </h3>

          <div className={styles.socialLinks}>
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>

        </div>

      </div>

      {/* COPYRIGHT */}
      <div className={styles.copyright}>

        <span></span>

        <div className={styles.copyrightText}>
          <span className={styles.copyrightLotus}>♧</span>
          <p>© 2026 {business.name}. All Rights Reserved.</p>
        </div>

        <span></span>

      </div>

    </footer>
  );
}
