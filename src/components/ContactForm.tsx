"use client";

import { useState, type FormEvent } from "react";
import { Button } from "./Button";
import styles from "./ContactForm.module.css";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="name">
            Ime i prezime <span className={styles.required}>*</span>
          </label>
          <input
            className={styles.input}
            id="name"
            name="name"
            type="text"
            placeholder="Vaše ime"
            required
            autoComplete="name"
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="email">
            Email <span className={styles.required}>*</span>
          </label>
          <input
            className={styles.input}
            id="email"
            name="email"
            type="email"
            placeholder="vas@email.com"
            required
            autoComplete="email"
          />
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="subject">
          Tema
        </label>
        <input
          className={styles.input}
          id="subject"
          name="subject"
          type="text"
          placeholder="Razlog kontakta"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="message">
          Poruka <span className={styles.required}>*</span>
        </label>
        <textarea
          className={styles.textarea}
          id="message"
          name="message"
          placeholder="Recite nam više o vašoj ideji ili pitanju..."
          required
        />
      </div>

      {submitted && (
        <p className={styles.success} role="status">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          Hvala na poruci! Javićemo vam se u najkraćem roku.
        </p>
      )}

      <Button type="submit" size="large" withArrow>
        Pošalji poruku
      </Button>
    </form>
  );
}
