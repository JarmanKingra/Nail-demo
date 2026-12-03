"use client";

import { useState, useEffect } from "react";
import styles from "./bookNow.module.css";

const services = [
  "Manicure",
  "Nail Extensions",
  "Pedicure",
  "Nail Art",
  "Removals & Repairs",
];

const times = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

export default function BookNow() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [service, setService] = useState("");

  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-CA"));
  }, []);

  const handleBooking = (e) => {
    e.preventDefault();

    if (!date || !time || !service) {
      alert("Please select a date, time and service.");
      return;
    }

    const message = `Hello! I'd like to book an appointment.

Service: ${service}
Date: ${date}
Time: ${time}`;

    // Replace with your salon's WhatsApp number.
    const phone = "441234567890";

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  return (
    <section className={styles.booking} id="book-now">
      <div className={styles.bookingContent}>
        {/* Decorative Lotus */}
        <div className={styles.ornament}>
          <span></span>

          <svg viewBox="0 0 64 48" fill="none" aria-hidden="true">
            <path
              d="M32 43C20 32 18 17 32 5C46 17 44 32 32 43Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M32 43C15 41 5 30 9 18C22 18 30 29 32 43Z"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path
              d="M32 43C49 41 59 30 55 18C42 18 34 29 32 43Z"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path
              d="M32 43C20 39 13 30 16 23C25 26 30 34 32 43Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M32 43C44 39 51 30 48 23C39 26 34 34 32 43Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M10 43H54" stroke="currentColor" strokeWidth="1.5" />
          </svg>

          <span></span>
        </div>

        {/* Heading */}
        <h2 className={styles.title}>Book Your Experience</h2>

        <div className={styles.subtitleWrapper}>
          <span></span>
          <p>Look good. Feel amazing.</p>
          <span></span>
        </div>

        {/* Booking Form */}
        <form className={styles.form} onSubmit={handleBooking}>
          <div className={styles.fields}>
            {/* Date */}
            <label className={styles.field}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="16"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M7 3V7M17 3V7M3 10H21M7 14H8M12 14H13M17 14H18M7 17H8M12 17H13"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>

              <input
                type="date"
                value={date}
                min={today || undefined}
                onChange={(e) => setDate(e.target.value)}
                aria-label="Select appointment date"
                required
              />
            </label>

            {/* Time */}
            <label className={styles.field}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M12 7V12L15.5 14"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>

              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              >
                <option value="" disabled>
                  Select Time
                </option>

                {times.map((item) => (
                  <option value={item} key={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            {/* Service */}
            <label className={styles.field}>
              <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                <path
                  d="M24 40C14 29 14 16 24 6C34 16 34 29 24 40Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M24 40C11 38 5 30 8 21C17 22 22 30 24 40Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M24 40C37 38 43 30 40 21C31 22 26 30 24 40Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path d="M8 43H40" stroke="currentColor" strokeWidth="1.7" />
              </svg>

              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                required
              >
                <option value="" disabled>
                  Choose Service
                </option>

                {services.map((item) => (
                  <option value={item} key={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Golden Booking Button */}
          <div className={styles.buttonRow}>
            <span></span>

            <button type="submit" className={styles.bookButton}>
              <span>Book Now</span>
              <span className={styles.arrow}>→</span>
            </button>

            <span></span>
          </div>

          {/* Security Note */}
          <div className={styles.security}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2L20 5V11C20 16 16.5 20 12 22C7.5 20 4 16 4 11V5L12 2Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M8.5 12L11 14.5L15.5 9.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <p>Secure &amp; Easy Booking</p>
          </div>
        </form>
      </div>
    </section>
  );
}
