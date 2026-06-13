import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { SectionHeader } from "@/components/SectionHeader";
import { ProgramCard } from "@/components/ProgramCard";
import { NewsCard } from "@/components/NewsCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { CTASection } from "@/components/CTASection";
import { Button } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { featuredPrograms } from "@/data/programs";
import { news } from "@/data/news";
import { pillars } from "@/data/about";
import { incubatorBenefits } from "@/data/incubator";
import { startups, partners } from "@/data/partners";
import { testimonials } from "@/data/testimonials";
import styles from "./page.module.css";

const homeNews = news.slice(0, 3);
const homeFeatures = incubatorBenefits.slice(0, 6);

function partnerInitials(name: string) {
  return name
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className={`${styles.section} container`} aria-label="Statistika">
        <Stats />
      </section>

      <section className={`${styles.section} container`}>
        <div className={styles.pillarsWrap}>
          <Reveal>
            <SectionHeader
              eyebrow="Tri stuba našeg rada"
              title="Jedan ekosistem, tri pravca delovanja"
              subtitle="Centar NIT povezuje obrazovanje, preduzetništvo i zajednicu kako bi mladima omogućio da ostanu, rastu i stvaraju u regionu."
            />
          </Reveal>
          <div className={styles.pillarsList}>
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 90}>
                <article className={styles.pillar}>
                  <span className={styles.pillarIcon}>
                    <Icon name={pillar.icon} size={26} />
                  </span>
                  <div>
                    <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                    <p className={styles.pillarText}>{pillar.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} container`} id="programi">
        <div className={styles.headRow}>
          <SectionHeader
            eyebrow="Programi i obuke"
            title="Pogledajte naše izdvojene kurseve"
            subtitle="Praktične obuke koje vode od osnova do prvog posla u IT industriji."
          />
          <Button href="/programs" variant="ghost" withArrow>
            Svi programi
          </Button>
        </div>
        <div className={styles.cardsGrid}>
          {featuredPrograms.map((program, index) => (
            <Reveal key={program.slug} delay={index * 90}>
              <ProgramCard program={program} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <div className={styles.incubatorPanel}>
            <div className={styles.incubatorGlow} aria-hidden="true" />
            <div className={styles.incubatorInner}>
              <div>
                <SectionHeader
                  eyebrow="Biznis inkubator"
                  title="Vaša ideja, naše iskustvo"
                  subtitle="Centar NIT obezbeđuje visoko energično i timsko okruženje sa podrškom za razvijanje startapova u održiva i profitabilna preduzeća — od prototipa do pripreme za investiranje."
                />
                <div className={styles.incubatorFeatures}>
                  {homeFeatures.map((feature) => (
                    <div key={feature.title} className={styles.feature}>
                      <span>
                        <Icon name={feature.icon} size={18} />
                      </span>
                      {feature.title}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: "2rem" }}>
                  <Button href="/incubator" withArrow>
                    Saznaj više o inkubatoru
                  </Button>
                </div>
              </div>
              <div>
                <div className={styles.startupGrid}>
                  {startups.map((startup) => (
                    <div key={startup.name} className={styles.startupTile}>
                      <div className={styles.startupName}>{startup.name}</div>
                      <div className={styles.startupSector}>
                        {startup.sector}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Priče o uspehu"
            title="Šta kažu naši polaznici i timovi"
            subtitle="Znanje, mentorstvo i zajednica koji menjaju karijere i pokreću nove ideje."
            align="center"
          />
        </Reveal>
        <div className={styles.cardsGrid} style={{ marginTop: "2.75rem" }}>
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 90}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <div className={styles.headRow}>
          <SectionHeader
            eyebrow="Najnovije vesti"
            title="Vesti i događaji iz IT zajednice"
            subtitle="Pratite naše aktivnosti, meetup-ove i uspešne priče zajednice."
          />
          <Button href="/news" variant="ghost" withArrow>
            Sve vesti
          </Button>
        </div>
        <div className={styles.newsGrid}>
          {homeNews.map((article, index) => (
            <Reveal key={article.slug} delay={index * 90}>
              <NewsCard article={article} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Naši partneri"
            title="Podrška koja pokreće region"
            subtitle="Pokrovitelji i partneri ovog projekta velika su podrška mladima i biznis inkubatorima — EUBID (Podrška EU razvoju poslovnih inkubatora) i EU ZA TEBE."
            align="center"
          />
        </Reveal>
        <div className={styles.partnerGrid} style={{ marginTop: "2.75rem" }}>
          {partners.map((partner, index) => (
            <Reveal key={partner.name} delay={index * 80}>
              <div className={styles.partnerLogo}>
                <span className={styles.partnerBadge}>
                  {partnerInitials(partner.name)}
                </span>
                <span className={styles.partnerName}>{partner.name}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <CTASection
            title="Imate ideju?"
            highlight="Zajedno je pretvaramo u uspeh."
            text="Bilo da želite da naučite nove veštine, pokrenete startup ili se povežete sa zajednicom — Centar NIT je vaš partner na putu ka uspehu."
            primary={{ label: "Kontaktiraj nas", href: "/contact" }}
            secondary={{ label: "Pogledaj programe", href: "/programs" }}
          />
        </Reveal>
      </section>
    </>
  );
}
