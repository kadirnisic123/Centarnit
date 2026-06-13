import { PageBanner } from "@/components/PageBanner";
import { SectionHeader } from "@/components/SectionHeader";
import { PartnerCard } from "@/components/PartnerCard";
import { Faq } from "@/components/Faq";
import { CTASection } from "@/components/CTASection";
import { Button } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import {
  incubatorIntro,
  incubatorBenefits,
  incubatorServices,
  incubatorProcess,
  externalInvestment,
  incubatorFaqs,
} from "@/data/incubator";
import { startups } from "@/data/partners";
import { siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structuredData";
import type { IconName } from "@/types";
import styles from "./incubator.module.css";

export const metadata = createMetadata({
  title: "Startup Inkubator",
  description:
    "Biznis inkubator Centra NIT pruža co-working prostor, mentorstvo, profesionalne usluge i pripremu za investiranje — sve što startapima treba za rast.",
  path: "/incubator",
});

const breadcrumb = breadcrumbJsonLd([
  { name: "Početna", path: "/" },
  { name: "Inkubator", path: "/incubator" },
]);

const resources: { icon: IconName; label: string }[] = [
  { icon: "briefcase", label: "Kancelarijski prostor sa infrastrukturom" },
  { icon: "shield", label: "Knjigovodstvene i računovodstvene usluge" },
  { icon: "balance", label: "Poslovno pravo i poresko savetovanje" },
  { icon: "chart", label: "Povećanje konkurentske prednosti proizvoda" },
  { icon: "layers", label: "Deljeni hosting i tehnička podrška" },
  { icon: "network", label: "Umrežavanje sa investitorima u Srbiji i SAD" },
];

export default function IncubatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <PageBanner
        current="Inkubator"
        eyebrow="Poslovna inkubacija"
        title="Pretvaramo ideje u"
        highlight="održiva preduzeća"
        subtitle="Visoko energično i timsko okruženje sa podrškom za razvijanje startapova — od prvog prototipa do pripreme za eksterno investiranje."
      />

      <section className={`${styles.section} container`}>
        <div className={styles.overview}>
          <Reveal className={styles.overviewText}>
            <SectionHeader
              eyebrow={incubatorIntro.subtitle}
              title={incubatorIntro.title}
            />
            <p>{incubatorIntro.description}</p>
            <div style={{ marginTop: "1.75rem" }}>
              <Button href="/contact" withArrow>
                Prijavi svoju ideju
              </Button>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className={styles.phoneCard}>
              <span className={styles.phoneLabel}>Pozovite nas</span>
              <div className={styles.phoneNumber}>+381 60 0390 702</div>
              <p>
                Imate poslovnu ideju za koju smatrate da zaslužuje pažnju?
                Javite se timu Centra NIT i dobijte inhouse ili podršku na
                daljinu.
              </p>
              <Button
                href={`tel:${siteConfig.phonePrimary}`}
                variant="secondary"
                withArrow
              >
                Pozovi odmah
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Pogodnosti"
            title="Šta dobijaju naši stanari"
            subtitle="Sveobuhvatna podrška koja startapima omogućava da se fokusiraju na rast i razvoj proizvoda."
            align="center"
          />
        </Reveal>
        <div className={styles.benefitsGrid} style={{ marginTop: "2.75rem" }}>
          {incubatorBenefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 60}>
              <article className={styles.benefitCard}>
                <span className={styles.benefitIcon}>
                  <Icon name={benefit.icon} size={24} />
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
          <SectionHeader
            eyebrow="Naš proces"
            title="Put od ideje do tržišta"
            subtitle="Radimo sa stanarima kroz programe inkubacije i akceleracije u jasno definisanim fazama."
            align="center"
          />
        </Reveal>
        <div className={styles.processGrid} style={{ marginTop: "2.75rem" }}>
          {incubatorProcess.map((step, index) => (
            <Reveal key={step.title} delay={index * 100}>
              <article className={styles.processCard}>
                <div className={styles.processNum}>{step.step}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <div className={styles.servicesPanel}>
            <div className={styles.servicesGlow} aria-hidden="true" />
            <div>
              <SectionHeader
                eyebrow="Usluge"
                title={incubatorServices.title}
                subtitle={incubatorServices.description}
              />
            </div>
            <div className={styles.investBox}>
              <h3>{externalInvestment.title}</h3>
              <p>{externalInvestment.description}</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Resursi"
            title="Infrastruktura i podrška"
            subtitle="Konkretni resursi koje obezbeđujemo odabranim učesnicima inkubatora."
          />
        </Reveal>
        <div className={styles.resourceList} style={{ marginTop: "2.5rem" }}>
          {resources.map((resource, index) => (
            <Reveal key={resource.label} delay={index * 60}>
              <div className={styles.resource}>
                <span>
                  <Icon name={resource.icon} size={18} />
                </span>
                {resource.label}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Priče o uspehu"
            title="Startapi iz našeg ekosistema"
            subtitle="Timovi koji su kroz inkubaciju razvili svoje proizvode i pokrenuli poslovanje."
          />
        </Reveal>
        <div className={styles.startupGrid} style={{ marginTop: "2.75rem" }}>
          {startups.map((startup, index) => (
            <Reveal key={startup.name} delay={index * 80}>
              <PartnerCard item={startup} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Česta pitanja"
            title="Sve što treba da znate"
            subtitle="Odgovori na najčešća pitanja o procesu inkubacije."
            align="center"
          />
        </Reveal>
        <div style={{ marginTop: "2.5rem", maxWidth: 820, marginInline: "auto" }}>
          <Faq items={incubatorFaqs} />
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <CTASection
            eyebrow="Imate ideju?"
            title="Pokrenimo vaš startup"
            highlight="zajedno."
            text="Centar NIT vam olakšava celokupan proces i put ka uspehu — delimo svoje znanje i pomažemo iskustvom svim startapima."
            primary={{ label: "Prijavi ideju", href: "/contact" }}
            secondary={{ label: "Pogledaj programe", href: "/programs" }}
          />
        </Reveal>
      </section>
    </>
  );
}
