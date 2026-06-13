import type { Program } from "@/types";

export const programs: Program[] = [
  {
    slug: "it-trening-srednjoskolci-studenti",
    title: "IT trening za srednjoškolce i studente",
    category: "Foundations",
    duration: "4 × 3 meseca",
    schedule: "Nastava 3× sedmično",
    level: "Početni do napredni",
    summary:
      "Sveobuhvatan program koji srednjoškolce i studente vodi od osnova do samostalnog razvoja softvera.",
    description:
      "Intenzivan, praktično orijentisan program podeljen u četiri ciklusa namenjen mladima koji žele da uđu u IT industriju. Polaznici uče logičko razmišljanje, programiranje i timski rad uz mentorsku podršku iskusnih developera.",
    outcomes: [
      "Savladavanje osnova programiranja i razvojnih alata",
      "Izrada portfolio projekata spremnih za poslodavce",
      "Razvoj logičkog i analitičkog razmišljanja",
      "Priprema za prve poslove i prakse u IT sektoru",
    ],
    benefits: [
      "Rad u malim grupama uz mentora",
      "Praktičan rad na realnim projektima",
      "Saradnja sa partnerskim IT kompanijama",
    ],
    applyUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLScKZzut-aNSDbRSPKLK-M2BI5UTQYe4TOl5K9pduPiEfXYogA/viewform",
    featured: true,
  },
  {
    slug: "full-stack-development-it-camp",
    title: "Full Stack Development — IT Camp",
    category: "Development",
    duration: "12 meseci",
    schedule: "Nastava 3× sedmično",
    lessons: "48 lekcija",
    instructor: "Suad Suljović",
    level: "Napredni",
    summary:
      "Intenzivna škola programiranja u četiri ciklusa koja stvara spremne full stack developere.",
    description:
      "IT Camp je sproveden u okviru projekta digitalizacije, u saradnji sa Regionalnim inovacionim startap centrom Novi Pazar i vodećim IT kompanijama u Srbiji. Program kroz četiri ciklusa od po deset radnih sedmica obrađuje HTML, CSS i JavaScript, napredni JavaScript, frontend i backend framework-e (React.JS, Node.JS, React Native) i završni timski rad na realnim projektima uz soft skills obuke.",
    outcomes: [
      "Frontend razvoj sa HTML, CSS i naprednim JavaScript-om",
      "Rad sa React.JS, Node.JS i React Native tehnologijama",
      "Izrada kompletnog portfolija i profesionalnih profila",
      "Timski rad na projektima Centra NIT i partnerskih kompanija",
    ],
    benefits: [
      "Obuka finansirana uz podršku partnerskih IT kompanija",
      "Soft skills: poslovna komunikacija, UI/UX, priprema za intervju",
      "Direktan put ka zaposlenju u IT industriji",
    ],
    applyUrl: "https://centarnit.rs/it-camp/",
    featured: true,
  },
  {
    slug: "graficki-ux-ui-dizajn",
    title: "Grafički i UX/UI dizajn",
    category: "Design",
    duration: "3 meseca",
    schedule: "Nastava 3× sedmično",
    level: "Početni do srednji",
    summary:
      "Kurs koji povezuje vizuelni identitet brenda sa modernim korisničkim iskustvom digitalnih proizvoda.",
    description:
      "Polaznici uče principe grafičkog dizajna, tipografije i boja, kao i metodologiju UX/UI dizajna kroz izradu wireframe-ova, prototipova i finalnih rešenja. Fokus je na praktičnom radu i kreiranju portfolija.",
    outcomes: [
      "Vladanje principima vizuelnog i grafičkog dizajna",
      "Izrada wireframe-ova i interaktivnih prototipova",
      "Dizajn korisničkog iskustva i interfejsa digitalnih proizvoda",
      "Kreiranje profesionalnog dizajnerskog portfolija",
    ],
    benefits: [
      "Praktičan rad u industrijskim alatima",
      "Mentorstvo iskusnih dizajnera",
      "Priprema za rad u IT i kreativnoj industriji",
    ],
    applyUrl: "https://forms.gle/BixxuP5BMyWnapHZA",
    featured: true,
  },
  {
    slug: "it-za-sve-python",
    title: "IT za sve — Python",
    category: "Foundations",
    duration: "3 meseca",
    schedule: "Nastava 2× sedmično",
    lessons: "12 lekcija",
    instructor: "Ajša Beširović",
    level: "Početni",
    summary:
      "Pristupačan uvod u programiranje kroz Python za sve koji žele da zakorače u svet IT-a.",
    description:
      "Program osmišljen da demistifikuje programiranje i učini ga dostupnim svima, bez obzira na prethodno iskustvo. Kroz Python polaznici uče osnove programske logike, rad sa podacima i izradu jednostavnih aplikacija.",
    outcomes: [
      "Razumevanje osnovnih koncepata programiranja",
      "Pisanje i pokretanje Python programa",
      "Rešavanje praktičnih problema kroz kod",
      "Temelj za dalje napredovanje u IT-u",
    ],
    benefits: [
      "Program prilagođen apsolutnim početnicima",
      "Fleksibilan raspored nastave",
      "Podrška mentora tokom celog kursa",
    ],
    applyUrl: "https://centarnit.rs/it-za-sve/",
  },
  {
    slug: "wordpress-online-shop",
    title: "WordPress — Online Shop",
    category: "Web",
    duration: "3 meseca",
    schedule: "Nastava 3× sedmično",
    lessons: "36 lekcija",
    instructor: "Jasmin Husović",
    level: "Početni do srednji",
    summary:
      "Praktičan kurs izrade online prodavnice i organizacije digitalne prodaje na WordPress platformi.",
    description:
      "Polaznici uče da samostalno postave, dizajniraju i vode online prodavnicu, od izbora teme i podešavanja proizvoda do osnova elektronskog marketinga. Program je posebno popularan kroz inicijativu „IT za žene“.",
    outcomes: [
      "Izrada funkcionalne online prodavnice",
      "Upravljanje proizvodima, plaćanjem i isporukom",
      "Osnove elektronskog marketinga i prodaje",
      "Samostalno održavanje web sajta",
    ],
    benefits: [
      "Pokretanje sopstvenog digitalnog biznisa",
      "Praktičan rad na realnoj prodavnici",
      "Podrška kroz inicijative za osnaživanje žena",
    ],
    applyUrl: "https://centarnit.rs/wordpress-online-shop/",
  },
  {
    slug: "qa-testing",
    title: "QA Testing",
    category: "Quality",
    duration: "3 meseca",
    schedule: "Nastava 3× sedmično",
    lessons: "36 lekcija",
    instructor: "Adnan Kadrić",
    level: "Početni do srednji",
    summary:
      "Kurs kontrole kvaliteta softvera koji otvara vrata jednoj od najtraženijih IT profesija.",
    description:
      "Polaznici se upoznaju sa metodologijama testiranja softvera, pisanjem test scenarija, manuelnim i osnovama automatizovanog testiranja. Program priprema za ulazak u QA timove razvojnih kompanija.",
    outcomes: [
      "Razumevanje procesa kontrole kvaliteta softvera",
      "Pisanje test planova i test scenarija",
      "Manuelno testiranje i osnove automatizacije",
      "Priprema za QA pozicije u IT kompanijama",
    ],
    benefits: [
      "Brz ulazak u IT industriju",
      "Praktičan rad na realnim test slučajevima",
      "Mentorstvo iskusnih QA inženjera",
    ],
    applyUrl: "https://centarnit.rs/qa-testing-kurs/",
  },
  {
    slug: "python-osnove-programiranja",
    title: "Python — osnove programiranja",
    category: "Foundations",
    duration: "3 meseca",
    schedule: "Nastava 3× sedmično",
    lessons: "36 lekcija",
    instructor: "Džemil Dupljak",
    level: "Početni",
    summary:
      "Temeljan kurs Python programiranja kroz koji se razvija logika i veštine rešavanja problema.",
    description:
      "Sistematičan uvod u programiranje kroz Python jezik. Polaznici uče sintaksu, strukture podataka, kontrolu toka i izradu praktičnih programa, gradeći čvrst temelj za dalji razvoj karijere.",
    outcomes: [
      "Solidno poznavanje Python sintakse",
      "Rad sa strukturama podataka i funkcijama",
      "Razvoj algoritamskog razmišljanja",
      "Izrada praktičnih programskih zadataka",
    ],
    benefits: [
      "Idealan prvi korak u programiranje",
      "Mentorska podrška kroz ceo program",
      "Osnova za napredne kurseve",
    ],
    applyUrl: "https://centarnit.rs/python-osnove-programiranja/",
  },
  {
    slug: "asp-net-csharp",
    title: "ASP.NET — C# Kurs",
    category: "Development",
    duration: "6 meseci",
    schedule: "Nastava 3× sedmično",
    lessons: "32 lekcije",
    instructor: "Dragan Pepić",
    level: "Srednji do napredni",
    summary:
      "Sveobuhvatan kurs razvoja web aplikacija u C# i ASP.NET ekosistemu.",
    description:
      "Polaznici savladavaju C# jezik i ASP.NET Core MVC framework kroz izradu kompletnih web aplikacija. Program obuhvata rad sa bazama podataka, arhitekturu aplikacija i najbolje prakse u razvoju.",
    outcomes: [
      "Vladanje C# programskim jezikom",
      "Razvoj web aplikacija u ASP.NET Core MVC",
      "Rad sa bazama podataka i poslovnom logikom",
      "Primena profesionalnih razvojnih praksi",
    ],
    benefits: [
      "Tehnologija visoko tražena na tržištu rada",
      "Detaljan program u trajanju od šest meseci",
      "Mentorstvo iskusnog profesora",
    ],
    applyUrl: "https://centarnit.rs/asp-net-core-mvc/",
  },
  {
    slug: "kurs-csharp-osnove",
    title: "C# osnove",
    category: "Development",
    duration: "3 meseca",
    schedule: "Nastava 3× sedmično",
    lessons: "32 lekcije",
    instructor: "Dragan Pepić",
    level: "Početni",
    summary:
      "Uvod u objektno orijentisano programiranje kroz C# jezik.",
    description:
      "Kurs namenjen onima koji žele da nauče osnove jednog od najpopularnijih programskih jezika. Polaznici uče sintaksu, objektno orijentisane koncepte i razvoj jednostavnih aplikacija.",
    outcomes: [
      "Osnove C# sintakse i tipova podataka",
      "Objektno orijentisano programiranje",
      "Izrada konzolnih i jednostavnih aplikacija",
      "Priprema za napredne .NET kurseve",
    ],
    benefits: [
      "Čvrst temelj za .NET razvoj",
      "Praktičan rad od prvih časova",
      "Mentorska podrška",
    ],
    applyUrl: "https://centarnit.rs/kurs-c-osnove/",
  },
  {
    slug: "asp-net-blazor",
    title: "ASP.NET Blazor — osnove i aplikacija",
    category: "Development",
    duration: "3 meseca",
    schedule: "Nastava 3× sedmično",
    lessons: "32 lekcije",
    instructor: "Dragan Pepić",
    level: "Srednji",
    summary:
      "Razvoj modernih web aplikacija u C# uz Blazor framework, bez potrebe za JavaScript-om.",
    description:
      "Polaznici uče da grade interaktivne web aplikacije koristeći Blazor, savremeni .NET framework. Kroz praktičan rad razvijaju komponente, rade sa stanjem aplikacije i povezuju se sa servisima.",
    outcomes: [
      "Razvoj web aplikacija u Blazor framework-u",
      "Izrada komponenti i upravljanje stanjem",
      "Povezivanje sa API-jima i servisima",
      "Razumevanje modernog .NET ekosistema",
    ],
    benefits: [
      "Razvoj full stack aplikacija u C#",
      "Savremena Microsoft tehnologija",
      "Praktična izrada aplikacije",
    ],
    applyUrl: "https://centarnit.rs/asp-net-blazor-osnove-i-aplikacija/",
  },
  {
    slug: "angularjs",
    title: "AngularJS",
    category: "Web",
    duration: "3 meseca",
    schedule: "Nastava 3× sedmično",
    lessons: "32 lekcije",
    instructor: "Sulejman Karišik",
    level: "Srednji",
    summary:
      "Kurs razvoja modernih single-page web aplikacija pomoću Angular framework-a.",
    description:
      "Polaznici uče da grade skalabilne web aplikacije sa Angular-om — od komponenti i servisa do rutiranja i komunikacije sa backend-om. Naglasak je na praktičnom radu i dobrim praksama.",
    outcomes: [
      "Izrada single-page aplikacija u Angular-u",
      "Rad sa komponentama, servisima i rutiranjem",
      "Komunikacija sa REST API-jima",
      "Primena modularne arhitekture",
    ],
    benefits: [
      "Popularna frontend tehnologija",
      "Praktičan rad na projektima",
      "Mentorska podrška",
    ],
    applyUrl: "https://centarnit.rs/angularjs/",
  },
  {
    slug: "vue-js",
    title: "Vue.js",
    category: "Web",
    duration: "3 meseca",
    schedule: "Nastava 3× sedmično",
    lessons: "32 lekcije",
    level: "Srednji",
    summary:
      "Razvoj brzih i reaktivnih korisničkih interfejsa pomoću Vue.js framework-a.",
    description:
      "Kurs koji polaznike upoznaje sa Vue.js ekosistemom kroz izradu modernih, reaktivnih web aplikacija. Obuhvata komponente, upravljanje stanjem i integraciju sa servisima.",
    outcomes: [
      "Izrada reaktivnih interfejsa sa Vue.js",
      "Komponentna arhitektura aplikacija",
      "Upravljanje stanjem aplikacije",
      "Integracija sa backend servisima",
    ],
    benefits: [
      "Lagan i moćan frontend framework",
      "Brza krivulja učenja",
      "Praktičan rad na projektima",
    ],
    applyUrl: "https://centarnit.rs/kurs-vue-js/",
  },
  {
    slug: "python-kurs-robotike",
    title: "Python — Kurs robotike",
    category: "Robotics",
    duration: "3 meseca",
    schedule: "Nastava 3× sedmično",
    lessons: "36 lekcija",
    instructor: "Džemil Dupljak",
    level: "Početni do srednji",
    summary:
      "Spoj programiranja i robotike koji decu i mlade uvodi u svet automatizacije i hardvera.",
    description:
      "Polaznici uče osnove Python programiranja kroz rad sa robotima i senzorima. Kombinacija teorije i praktičnog rada razvija logičko razmišljanje i kreativnost kroz zabavne projekte.",
    outcomes: [
      "Programiranje robota pomoću Python-a",
      "Rad sa senzorima i hardverom",
      "Razvoj logičkog i kreativnog razmišljanja",
      "Izrada praktičnih robotičkih projekata",
    ],
    benefits: [
      "Učenje kroz zabavu i praktičan rad",
      "Spoj softvera i hardvera",
      "Podsticanje inovativnosti kod mladih",
    ],
    applyUrl: "https://centarnit.rs/python-osnove-programiranja/",
  },
  {
    slug: "fll-kurs-robotike",
    title: "FLL — Kurs robotike",
    category: "Robotics",
    duration: "3 meseca",
    schedule: "Nastava 3× sedmično",
    lessons: "35 lekcija",
    instructor: "Aiša Nicević",
    level: "Početni",
    summary:
      "Robotika za najmlađe kroz FIRST LEGO League metodologiju i timski rad.",
    description:
      "Program robotike namenjen deci koje kroz FLL koncept uči osnove inženjerstva, programiranja i timskog rada. Polaznici sklapaju i programiraju robote rešavajući zabavne izazove.",
    outcomes: [
      "Osnove robotike i inženjerskog razmišljanja",
      "Sklapanje i programiranje robota",
      "Timski rad i rešavanje izazova",
      "Razvoj kreativnosti i samopouzdanja",
    ],
    benefits: [
      "Idealno za decu i učenike",
      "Učenje kroz igru i izazove",
      "Razvoj STEM veština",
    ],
    applyUrl: "https://centarnit.rs/kursevi/",
  },
  {
    slug: "kurs-programiranja-za-osnovce",
    title: "Kurs programiranja za osnovce",
    category: "Foundations",
    duration: "Po ciklusima",
    schedule: "Rad u malim grupama",
    level: "Početni",
    summary:
      "Učenici osnovnih škola kroz zabavu i praktičan rad uče da stvaraju tehnologiju, a ne samo da je koriste.",
    description:
      "Program koji otključava kreativni potencijal najmlađih. Kroz zabavne projekte deca uče osnove logičkog razmišljanja, kodiranja i digitalne kreativnosti, gradeći temelje za budućnost u tehnologiji.",
    outcomes: [
      "Razvoj logičkog i kreativnog razmišljanja",
      "Rešavanje problema na zanimljiv način",
      "Osnove programskih jezika (Python, HTML, CSS)",
      "Rad u malim grupama uz podršku mentora",
    ],
    benefits: [
      "Prilagođeno uzrastu osnovaca",
      "Učenje kroz zabavu i kreativnost",
      "Ograničen broj mesta uz individualni pristup",
    ],
    applyUrl: "https://forms.gle/DUb5a3C8Mvzk6caQA",
  },
];

export const featuredPrograms = programs.filter((program) => program.featured);

export function getProgramBySlug(slug: string): Program | undefined {
  return programs.find((program) => program.slug === slug);
}
