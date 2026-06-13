import type { IncubatorBenefit, ProcessStep, FaqItem } from "@/types";

export const incubatorIntro = {
  title: "Poslovna inkubacija",
  subtitle: "Visoko energično i timsko okruženje",
  description:
    "Centar NIT teži da obezbedi visoko energično, timsko okruženje sa podrškom za razvijanje startapova kako bi postali održiva i profitabilna preduzeća. U okviru svojih aktivnosti pružamo podršku razvoju poslovnih ideja svojim stanarima — zainteresovani klijenti sa poslovnom idejom mogu se javiti timu NIT i dobiti inhouse ili podršku na daljinu.",
};

export const incubatorBenefits: IncubatorBenefit[] = [
  {
    title: "Co-working prostor",
    description:
      "Moderan radni prostor sa pristupom kompjuterima, programima i opremi.",
    icon: "briefcase",
  },
  {
    title: "Prostor za sastanke",
    description:
      "Sobe za sastanke i konferencije, kao i prostor za rekreaciju i odmor.",
    icon: "users",
  },
  {
    title: "Profesionalne usluge",
    description:
      "Angažovanje računovođa, advokata, knjigovođa, grafičkih i web dizajnera po ugovoru.",
    icon: "shield",
  },
  {
    title: "Deljeni hosting",
    description:
      "Zajednička tehnička infrastruktura i hosting za digitalne proizvode.",
    icon: "layers",
  },
  {
    title: "Umrežavanje",
    description:
      "Povezivanje sa osnivačima, ekspertima i investitorima u Srbiji i Americi.",
    icon: "network",
  },
  {
    title: "Finansiranje i ulaganje",
    description:
      "Prilike za finansiranje, ulaganje i pripremu za eksterno investiranje.",
    icon: "growth",
  },
  {
    title: "Poslovno mentorstvo",
    description:
      "Kontinuirana mentorska podrška iskusnih stručnjaka tokom celog procesa.",
    icon: "compass",
  },
  {
    title: "Regrutovanje asistenata",
    description:
      "Pomoć u pronalaženju i angažovanju asistenata i članova tima.",
    icon: "handshake",
  },
];

export const incubatorServices = {
  title: "Tu smo da vaš biznis podignemo na viši nivo",
  description:
    "Za sve koji budu odabrani za učesnike poslovnog inkubatora, Centar NIT obezbeđuje kancelarijski prostor sa potrebnom infrastrukturom, usluge knjigovodstva, usluge u sferi poslovnog prava i poreskog savetovanja, kao i usluge u domenu povećanja konkurentske prednosti proizvoda.",
};

export const incubatorProcess: ProcessStep[] = [
  {
    step: "01",
    title: "Istraživanje i prototip",
    description:
      "Validacija ideje, istraživanje tržišta i razvoj prvog prototipa proizvoda.",
  },
  {
    step: "02",
    title: "Razvoj i lansiranje",
    description:
      "Iskustvo razvoja i lansiranja proizvoda uz mentorsku i tehničku podršku.",
  },
  {
    step: "03",
    title: "Podrška i ažuriranje",
    description:
      "Kontinuirana podrška, ažuriranje proizvoda i priprema za rast.",
  },
];

export const externalInvestment = {
  title: "Priprema za spoljno investiranje",
  description:
    "Centar NIT radi sa svojim stanarima na programima inkubacije i akceleracije. Za one koji su zainteresovani, organizuje se i priprema za eksterno investiranje — organizacija prezentacija proizvoda zainteresovanim investitorima i priprema pregovaranja o uslovima investiranja.",
};

export const incubatorFaqs: FaqItem[] = [
  {
    question: "Kako da prijavim svoju ideju za inkubaciju?",
    answer:
      "Zainteresovani klijenti sa poslovnom idejom mogu se javiti timu Centra NIT putem kontakt forme, emaila ili telefona. Nakon prijave, naš tim procenjuje ideju i dogovara dalje korake.",
  },
  {
    question: "Da li moram da budem fizički prisutan u inkubatoru?",
    answer:
      "Ne nužno. Centar NIT pruža kako inhouse podršku u našem co-working prostoru, tako i podršku na daljinu, u zavisnosti od potreba vašeg tima.",
  },
  {
    question: "Koje vrste podrške mogu da očekujem?",
    answer:
      "Pružamo kancelarijski prostor i infrastrukturu, mentorstvo, profesionalne usluge (računovodstvo, pravo, dizajn), umrežavanje sa investitorima, kao i pripremu za eksterno investiranje.",
  },
  {
    question: "Da li postoji program pripreme za investitore?",
    answer:
      "Da. Za zainteresovane startapove organizujemo pripremu za eksterno investiranje, uključujući prezentacije proizvoda investitorima i pripremu za pregovore o uslovima investiranja.",
  },
];
