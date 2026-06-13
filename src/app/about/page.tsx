import { PageBanner } from "@/components/PageBanner";
import { SectionHeader } from "@/components/SectionHeader";
import { TeamCard } from "@/components/TeamCard";
import { PartnerCard } from "@/components/PartnerCard";
import { CTASection } from "@/components/CTASection";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import {
  aboutIntro,
  pillars,
  mission,
  vision,
  values,
  history,
  documents,
} from "@/data/about";
import { managementTeam, supportTeam } from "@/data/team";
import { partners } from "@/data/partners";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structuredData";
import styles from "./about.module.css";

export const metadata = createMetadata({
  title: "O nama",
  description:
    "Upoznajte Centar NIT — biznis inkubator, obrazovni centar i pokretač IT zajednice iz Novog Pazara. Naša misija, vizija, vrednosti, istorija i tim.",
  path: "/about",
});

const breadcrumb = breadcrumbJsonLd([
  { name: "Početna", path: "/" },
  { name: "O nama", path: "/about" },
]);

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <PageBanner
        current="O nama"
        eyebrow="O organizaciji"
        title="Tehnološki hub koji"
        highlight="osnažuje region"
        subtitle="Od ideje nekoliko entuzijasta do regionalnog centra za inovacije, obrazovanje i preduzetništvo — gradimo budućnost IT sektora u Novom Pazaru i okolini."
      />

      <section className={`${styles.section} container`}>
        <div className={styles.intro}>
          <Reveal className={styles.introText}>
            <SectionHeader
              eyebrow="Naša priča"
              title={aboutIntro.title}
            />
            {aboutIntro.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </Reveal>
          <Reveal delay={120}>
            <div className={styles.pillarsCard}>
              {pillars.map((pillar) => (
                <div key={pillar.title} className={styles.pillarRow}>
                  <span className={styles.pillarIcon}>
                    <Icon name={pillar.icon} size={22} />
                  </span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <div className={styles.mvGrid}>
          <Reveal>
            <article className={styles.mvCard}>
              <span className={styles.mvIcon}>
                <Icon name="target" size={28} />
              </span>
              <h2>Naša misija</h2>
              <p>{mission}</p>
            </article>
          </Reveal>
          <Reveal delay={120}>
            <article className={styles.mvCard}>
              <span className={styles.mvIcon}>
                <Icon name="compass" size={28} />
              </span>
              <h2>Naša vizija</h2>
              <p>{vision}</p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Naše vrednosti"
            title="Vrednosti koje delimo i promovišemo"
            subtitle="Principi koji vode naš rad i oblikuju zajednicu koju gradimo."
            align="center"
          />
        </Reveal>
        <div className={styles.valuesGrid} style={{ marginTop: "2.75rem" }}>
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 70}>
              <article className={styles.valueCard}>
                <span className={styles.valueIcon}>
                  <Icon name={value.icon} size={24} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Naš put"
            title="Kako smo rasli"
            subtitle="Od prvog projekta do regionalnog tehnološkog huba."
            align="center"
          />
        </Reveal>
        <div className={styles.timeline} style={{ marginTop: "2.75rem" }}>
          {history.map((item, index) => (
            <Reveal key={item.title} delay={index * 90}>
              <div className={styles.timelineItem}>
                <span className={styles.timelineDot}>
                  <span />
                </span>
                <span className={styles.timelineStep}>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Naš tim"
            title="Menadžment tim"
            subtitle="Ljudi koji vode i razvijaju Centar NIT."
            align="center"
          />
        </Reveal>
        <div className={styles.teamGrid} style={{ marginTop: "2.75rem" }}>
          {managementTeam.map((member, index) => (
            <Reveal key={member.name} delay={index * 90}>
              <TeamCard member={member} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Tim podrške"
            title="Ljudi iza naše zajednice"
            subtitle="Mentori, predavači i saradnici koji svakodnevno doprinose misiji Centra NIT."
            align="center"
          />
        </Reveal>
        <div className={styles.supportGrid} style={{ marginTop: "2.75rem" }}>
          {supportTeam.map((member, index) => (
            <Reveal key={member.name} delay={index * 50}>
              <TeamCard member={member} compact />
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Partneri"
            title="Saradnja koja pokreće razvoj"
            subtitle="Zajedno sa institucijama i pokroviteljima gradimo održiv IT ekosistem."
          />
        </Reveal>
        <div className={styles.partnerGrid} style={{ marginTop: "2.75rem" }}>
          {partners.map((partner, index) => (
            <Reveal key={partner.name} delay={index * 80}>
              <PartnerCard item={partner} />
            </Reveal>
          ))}
        </div>
        <div className={styles.docs}>
          {documents.map((doc) => (
            <a
              key={doc.title}
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.docLink}
            >
              <Icon name="shield" size={16} />
              {doc.title}
            </a>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <CTASection
            eyebrow="Pridruži se misiji"
            title="Postanite deo"
            highlight="naše zajednice."
            text="Bilo da želite da učite, mentorišete ili sarađujete — vrata Centra NIT su otvorena."
            primary={{ label: "Kontaktiraj nas", href: "/contact" }}
            secondary={{ label: "Naši programi", href: "/programs" }}
          />
        </Reveal>
      </section>
    </>
  );
}
