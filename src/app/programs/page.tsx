import { PageBanner } from "@/components/PageBanner";
import { SectionHeader } from "@/components/SectionHeader";
import { ProgramCard } from "@/components/ProgramCard";
import { CTASection } from "@/components/CTASection";
import { Button } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { programs } from "@/data/programs";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structuredData";
import type { IconName } from "@/types";
import styles from "./programs.module.css";

export const metadata = createMetadata({
  title: "Programi",
  description:
    "Istražite IT obuke i kurseve Centra NIT — full stack razvoj, web tehnologije, UX/UI dizajn, Python, robotika, QA testiranje i još mnogo toga.",
  path: "/programs",
});

const breadcrumb = breadcrumbJsonLd([
  { name: "Početna", path: "/" },
  { name: "Programi", path: "/programs" },
]);

const benefits: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "users",
    title: "Rad u malim grupama",
    description:
      "Individualni pristup i posvećena mentorska podrška tokom celog programa.",
  },
  {
    icon: "code",
    title: "Praktičan rad",
    description:
      "Učenje kroz realne projekte koji grade portfolio spreman za poslodavce.",
  },
  {
    icon: "handshake",
    title: "Partnerske kompanije",
    description:
      "Saradnja sa IT kompanijama i prilike za prakse i zaposlenje.",
  },
  {
    icon: "graduation",
    title: "Iskusni predavači",
    description:
      "Predavači sa industrijskim iskustvom koji znanje prenose iz prakse.",
  },
  {
    icon: "network",
    title: "RISC Novi Pazar",
    description:
      "Kursevi se organizuju u saradnji sa Regionalnim inovacionim startap centrom.",
  },
  {
    icon: "spark",
    title: "Karijerne veštine",
    description:
      "Soft skills, izrada CV-a i priprema za intervju kao deo programa.",
  },
];

const applySteps = [
  {
    title: "Odaberite program",
    description:
      "Pregledajte ponudu kurseva i izaberite onaj koji odgovara vašim ciljevima.",
  },
  {
    title: "Popunite prijavu",
    description:
      "Prijavite se putem online formulara za izabrani program u par minuta.",
  },
  {
    title: "Pridružite se grupi",
    description:
      "Naš tim vas kontaktira sa detaljima o početku nastave i rasporedu.",
  },
];

export default function ProgramsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <PageBanner
        current="Programi"
        eyebrow="Obuke i kursevi"
        title="Započnite avanturu u"
        highlight="IT industriji"
        subtitle="Započnite karijeru i otkrijte svoju profesiju u IT industriji. Puno vežbe, praktičnog rada — i posao vas čeka. Kurseve organizujemo u saradnji sa Regionalnim inovacionim startap centrom Novi Pazar."
      />

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Svi programi"
            title="Kompletna ponuda obuka i kurseva"
            subtitle="Od prvih koraka u programiranju do naprednog razvoja softvera, dizajna i robotike."
          />
        </Reveal>
        <div className={styles.grid} style={{ marginTop: "2.75rem" }}>
          {programs.map((program, index) => (
            <Reveal key={program.slug} delay={(index % 3) * 90}>
              <ProgramCard program={program} detailed />
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Zašto Centar NIT"
            title="Prednosti učenja kod nas"
            subtitle="Sve što vam je potrebno da znanje pretvorite u karijeru."
            align="center"
          />
        </Reveal>
        <div className={styles.benefitsGrid} style={{ marginTop: "2.75rem" }}>
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 80}>
              <article className={styles.benefitCard}>
                <span className={styles.benefitIcon}>
                  <Icon name={benefit.icon} size={26} />
                </span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <div className={styles.applyPanel}>
            <div className={styles.applyGlow} aria-hidden="true" />
            <div>
              <SectionHeader
                eyebrow="Prijava"
                title="Kako da se prijavite"
                subtitle="Proces prijave je jednostavan i brz — već u nekoliko koraka možete započeti svoju IT priču."
              />
              <div style={{ marginTop: "1.75rem" }}>
                <Button href="/contact" withArrow>
                  Kontaktiraj nas za prijavu
                </Button>
              </div>
            </div>
            <div className={styles.steps}>
              {applySteps.map((step, index) => (
                <div key={step.title} className={styles.step}>
                  <span className={styles.stepNum}>{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <CTASection
            eyebrow="Spremni da počnete?"
            title="Vaša IT karijera"
            highlight="počinje ovde."
            text="Pridružite se zajednici polaznika koji su svoje znanje pretvorili u priliku. Prijavite se na program koji vam odgovara."
            primary={{ label: "Pridruži se", href: "/contact" }}
            secondary={{ label: "Saznaj o inkubatoru", href: "/incubator" }}
          />
        </Reveal>
      </section>
    </>
  );
}
