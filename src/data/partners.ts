import type { Partner, Startup } from "@/types";

export const partners: Partner[] = [
  {
    name: "EUBID",
    description:
      "Podrška Evropske unije razvoju poslovnih inkubatora — pokrovitelj projekta i podrška mladima i biznis inkubatorima.",
  },
  {
    name: "EU ZA TEBE",
    description:
      "Inicijativa Evropske unije usmerena na osnaživanje lokalnih zajednica i mladih u Srbiji.",
  },
  {
    name: "RISC Novi Pazar",
    description:
      "Regionalni inovacioni startap centar Novi Pazar — strateški partner sa kojim Centar NIT organizuje većinu aktivnosti.",
    url: "https://riscnovipazar.rs",
  },
  {
    name: "Univerzitet u Novom Pazaru",
    description:
      "Saradnja kroz Centar za preduzetništvo i inovacije (CEI) na meetup radionicama i panelima o novim tehnologijama.",
  },
];

export const startups: Startup[] = [
  {
    name: "BusSharp",
    description:
      "Startup razvijen kroz program inkubacije Centra NIT, fokusiran na digitalna poslovna rešenja.",
    url: "https://bussharp.rs",
    sector: "Poslovni softver",
  },
  {
    name: "BauSharp",
    description:
      "Tehnološko rešenje proisteklo iz NIT ekosistema usmereno na digitalizaciju procesa.",
    url: "https://bausharp.com",
    sector: "Softverska rešenja",
  },
  {
    name: "Klinika",
    description:
      "Digitalna platforma razvijena uz podršku inkubatora Centra NIT.",
    url: "https://www.klinika.biz",
    sector: "Zdravstvene tehnologije",
  },
  {
    name: "Ikresoft",
    description:
      "Softverski tim koji je kroz inkubaciju razvio svoje proizvode i usluge.",
    url: "https://www.facebook.com/ikresoft/",
    sector: "Razvoj softvera",
  },
  {
    name: "REZ Studio",
    description:
      "Kreativni i razvojni studio nastao u okviru NIT ekosistema.",
    url: "https://rezstudio.rs",
    sector: "Digitalni studio",
  },
  {
    name: "Skayon",
    description:
      "Startup koji je deo zajednice inkubiranih timova Centra NIT.",
    sector: "Tehnologija",
  },
];
