import { PageBanner } from "@/components/PageBanner";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { contactDetails, siteConfig } from "@/data/site";
import { contactFaqs } from "@/data/faq";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structuredData";
import styles from "./contact.module.css";

export const metadata = createMetadata({
  title: "Kontakt",
  description:
    "Kontaktirajte Centar NIT u Novom Pazaru — adrese, email i telefonski brojevi. Zajedno kreirajmo napredak za sjajan posao i super ideje.",
  path: "/contact",
});

const breadcrumb = breadcrumbJsonLd([
  { name: "Početna", path: "/" },
  { name: "Kontakt", path: "/contact" },
]);

const mapSrc =
  "https://www.google.com/maps?q=Novi%20Pazar%2C%20Stevana%20Nemanje%202&output=embed";

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <PageBanner
        current="Kontakt"
        eyebrow="Kontaktirajte nas"
        title="Zajedno kreirajmo"
        highlight="napredak"
        subtitle="Imate pitanje, ideju ili želite da se prijavite na program? Naš tim vam stoji na raspolaganju — javite nam se i započnimo razgovor."
      />

      <section className={`${styles.section} container`}>
        <div className={styles.layout}>
          <Reveal className={styles.details}>
            <SectionHeader
              eyebrow="Naši podaci"
              title="Stupite u kontakt"
            />
            {contactDetails.map((detail, index) => (
              <div
                key={`${detail.label}-${index}`}
                className={styles.detailCard}
              >
                <span className={styles.detailIcon}>
                  <Icon name={detail.icon} size={22} />
                </span>
                <div>
                  <p className={styles.detailLabel}>{detail.label}</p>
                  <p className={styles.detailValue}>
                    {detail.href ? (
                      <a href={detail.href}>{detail.value}</a>
                    ) : (
                      detail.value
                    )}
                  </p>
                </div>
              </div>
            ))}
            <p className={styles.complaint}>
              Ukoliko imate žalbu, zamerku, predlog, komentar ili sugestiju,
              možete se obratiti na{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <SectionHeader
              eyebrow="Pošaljite poruku"
              title="Recite nam više o vašoj ideji"
            />
            <div style={{ marginTop: "1.75rem" }}>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Lokacija"
            title="Posetite naš centar"
            subtitle="Nalazimo se u srcu Novog Pazara. Svratite i upoznajte naš tim i prostor."
          />
        </Reveal>
        <Reveal delay={100}>
          <div className={styles.mapWrap} style={{ marginTop: "2.5rem" }}>
            <iframe
              className={styles.map}
              src={mapSrc}
              title="Lokacija Centra NIT u Novom Pazaru"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </section>

      <section className={`${styles.section} container`}>
        <Reveal>
          <SectionHeader
            eyebrow="Česta pitanja"
            title="Odgovori na vaša pitanja"
            subtitle="Sve što treba da znate pre nego što nam se javite."
            align="center"
          />
        </Reveal>
        <div className={styles.faqWrap} style={{ marginTop: "2.5rem" }}>
          <Faq items={contactFaqs} />
        </div>
      </section>
    </>
  );
}
