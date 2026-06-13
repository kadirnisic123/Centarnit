import type { NewsArticle } from "@/types";
import styles from "./NewsCard.module.css";

interface NewsCardProps {
  article: NewsArticle;
}

export function NewsCard({ article }: NewsCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.thumb}>
        <span className={styles.category}>{article.category}</span>
        <span className={styles.thumbMark} aria-hidden="true">
          NIT
        </span>
      </div>
      <div className={styles.body}>
        <time className={styles.date} dateTime={article.isoDate}>
          {article.date}
        </time>
        <h3 className={styles.title}>
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            {article.title}
          </a>
        </h3>
        <p className={styles.excerpt}>{article.excerpt}</p>
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.readMore}
        >
          Pročitaj više
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
      </div>
    </article>
  );
}
