import { PageBanner } from "@/components/PageBanner";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { NewsGrid } from "./NewsGrid";
import { featuredArticle } from "@/data/news";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structuredData";
import styles from "./news.module.css";

export const metadata = createMetadata({
  title: "Vesti",
  description:
    "Vesti i događaji iz IT zajednice Centra NIT — meetup-ovi, radionice, startup vikendi, uspešne priče polaznika i novosti iz Novog Pazara.",
  path: "/news",
});

const breadcrumb = breadcrumbJsonLd([
  { name: "Početna", path: "/" },
  { name: "Vesti", path: "/news" },
]);

export default function NewsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <PageBanner
        current="Vesti"
        eyebrow="Novosti i događaji"
        title="Vesti iz"
        highlight="IT zajednice"
        subtitle="Pratite naše aktivnosti, meetup druženja, radionice sa developerima, startup događaje i uspešne priče zajednice koju gradimo."
      />

      <section className={`${styles.section} container`}>
        <Reveal>
          <article className={styles.featured}>
            <div className={styles.featuredVisual}>
              <span className={styles.featuredMark} aria-hidden="true">
                NIT
              </span>
            </div>
            <div className={styles.featuredBody}>
              <span className={styles.featuredTag}>
                Izdvojeno · {featuredArticle.category}
              </span>
              <time
                className={styles.featuredDate}
                dateTime={featuredArticle.isoDate}
              >
                {featuredArticle.date}
              </time>
              <h2 className={styles.featuredTitle}>{featuredArticle.title}</h2>
              <p className={styles.featuredExcerpt}>
                {featuredArticle.excerpt}
              </p>
              <div>
                <Button href={featuredArticle.url} withArrow>
                  Pročitaj članak
                </Button>
              </div>
            </div>
          </article>
        </Reveal>

        <NewsGrid />
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <CTASection
            eyebrow="Budite u toku"
            title="Pridruži se"
            highlight="IT zajednici."
            text="Ne propustite naše meetup-ove, radionice i događaje. Javite nam se i postanite deo zajednice koja oblikuje budućnost tehnologije u regionu."
            primary={{ label: "Kontaktiraj nas", href: "/contact" }}
            secondary={{ label: "Naši programi", href: "/programs" }}
          />
        </Reveal>
      </section>
    </>
  );
}
