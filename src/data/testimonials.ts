export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Kroz program Centra NIT prešao sam put od osnova programiranja do prvog posla u IT industriji. Mentorska podrška i praktičan rad napravili su ključnu razliku.",
    name: "Polaznik IT Camp programa",
    role: "Full Stack Developer",
  },
  {
    quote:
      "Inkubator nam je obezbedio prostor, mentorstvo i pristup mreži investitora. Naša ideja je dobila strukturu i pravac koji su nam bili potrebni.",
    name: "Osnivač startapa",
    role: "Inkubirani tim",
  },
  {
    quote:
      "Zahvaljujući programu „IT za žene“ napravila sam svoj prvi online shop i pokrenula sopstveni digitalni biznis. Znanje koje sam stekla menja moju svakodnevicu.",
    name: "Polaznica WordPress kursa",
    role: "Vlasnica online prodavnice",
  },
];
