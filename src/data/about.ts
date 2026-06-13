import type { ValueItem, ProcessStep } from "@/types";

export const aboutIntro = {
  title: "O Centru NIT",
  paragraphs: [
    "NIT je počeo kao projekat nekoliko entuzijasta koji su imali za cilj da industriji odeće pomognu implementacijom IT rešenja u njihovim poslovnim aktivnostima. Kasnije smo uvideli da i drugim industrijama treba pomoć u implementaciji IT rešenja u poslovanju i okrenuli se promociji primene IT rešenja u različitim aspektima poslovanja i osnaživanju IT zajednice u Novom Pazaru i okolini.",
    "Kako bismo ispunili novoformirane ciljeve, naše snage smo usmerili na tri povezana projekta: IT biznis inkubator, IT obuke i promociju primene IT rešenja uz jačanje IT zajednice.",
    "Od 2020. godine većinu naših aktivnosti organizujemo u saradnji sa Regionalnim inovacionim startap centrom Novi Pazar, u želji da postignemo sinergijski efekat i damo Novom Pazaru novu snagu. Vremenom smo proširili aktivnosti na Rašku, Sjenicu, Tutin, Gračanicu, Leposavić, Lešak, Rožaje, Petnjicu, Gusinje i Bijelo Polje.",
  ],
};

export const pillars = [
  {
    title: "IT biznis inkubator",
    description:
      "Stimulativan ekosistem u kome startapovi rastu uz mentorstvo, prostor i podršku.",
    icon: "rocket" as const,
  },
  {
    title: "IT obuke",
    description:
      "Praktični kursevi i programi koji mlade pripremaju za karijeru u tehnologiji.",
    icon: "graduation" as const,
  },
  {
    title: "Jačanje IT zajednice",
    description:
      "Promocija primene IT rešenja i okupljanje zajednice kroz meetup-ove i događaje.",
    icon: "network" as const,
  },
];

export const mission =
  "Misija organizacije je da uspostavi stimulativan ekosistem u kome IT startapovi mogu da se razvijaju i ostvare svoj puni potencijal kroz znanje i inovacije. Težimo da pružimo podršku kroz edukativne programe, mentorstvo i pristup finansiranju, kako bismo osigurali da mladi preduzetnici i stručnjaci imaju sve potrebne resurse za uspeh, i da stvorimo održivu zajednicu koja neguje kreativnost, saradnju i tehnološki napredak.";

export const vision =
  "Vizija organizacije je da razvije IT sektor koji će omogućiti mladim ljudima da ostanu u području Novog Pazara. Cilj je da im se pruže mogućnosti za pristojan rad, karijerni razvoj i život u prosperitetnoj zajednici. Naša vizija uključuje stvaranje modernog, tehnološki naprednog okruženja koje podstiče inovacije i dugoročni ekonomski rast regiona.";

export const values: ValueItem[] = [
  {
    title: "Inovacija",
    description:
      "Podsticanje kreativnosti i novih ideja u svakodnevnom radu.",
    icon: "lightbulb",
  },
  {
    title: "Obrazovanje",
    description:
      "Stalno unapređivanje znanja i veština kroz edukativne programe i obuke.",
    icon: "graduation",
  },
  {
    title: "Zajedništvo",
    description:
      "Jačanje zajednice kroz saradnju i podršku među članovima.",
    icon: "users",
  },
  {
    title: "Održivost",
    description:
      "Posvećenost dugoročnom razvoju i ekološkoj odgovornosti.",
    icon: "leaf",
  },
  {
    title: "Integritet",
    description:
      "Rad sa visokim moralnim standardima, poštenjem i transparentnošću.",
    icon: "shield",
  },
  {
    title: "Jednakost",
    description:
      "Promocija ravnopravnosti i inkluzije kroz jednake šanse za sve.",
    icon: "balance",
  },
  {
    title: "Tehnološki napredak",
    description:
      "Korišćenje i promocija najnovijih tehnoloških dostignuća.",
    icon: "chip",
  },
  {
    title: "Podrška preduzetništvu",
    description:
      "Pružanje pomoći i resursa za razvoj i uspeh startapova.",
    icon: "handshake",
  },
];

export const history: ProcessStep[] = [
  {
    step: "Početak",
    title: "Ideja nekoliko entuzijasta",
    description:
      "NIT nastaje kao projekat usmeren na implementaciju IT rešenja u industriji odeće.",
  },
  {
    step: "Rast",
    title: "Širenje misije",
    description:
      "Fokus se proširuje na promociju IT rešenja u različitim industrijama i jačanje lokalne IT zajednice.",
  },
  {
    step: "2020",
    title: "Sinergija sa RISC Novi Pazar",
    description:
      "Većina aktivnosti se organizuje u saradnji sa Regionalnim inovacionim startap centrom.",
  },
  {
    step: "Danas",
    title: "Regionalni tehnološki hub",
    description:
      "Aktivnosti pokrivaju više od deset gradova regiona uz rastući broj programa i startapova.",
  },
];

export const documents = [
  {
    title: "Statut Centra NIT",
    url: "https://centarnit.rs/wp-content/uploads/2024/12/AprDoc-2.tif",
  },
  {
    title: "Registraciona prijava",
    url: "https://centarnit.rs/wp-content/uploads/2024/12/8730002190226-1.pdf",
  },
  {
    title: "Polugodišnji izveštaj o aktivnostima za 2024",
    url: "https://centarnit.rs/wp-content/uploads/2024/08/Izvestaj_Januar-Jun.-1-4.pdf",
  },
];
