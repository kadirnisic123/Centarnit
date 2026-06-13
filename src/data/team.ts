import type { TeamMember } from "@/types";

export const teamMembers: TeamMember[] = [
  { name: "Ajša Beširović", role: "Innovation Manager", group: "management" },
  { name: "Džejlana Dupljak", role: "Office Manager", group: "management" },
  { name: "Šemsudin Plojović", role: "Tim podrške", group: "support" },
  { name: "Remzo Gusinac", role: "Tim podrške", group: "support" },
  { name: "Emin Kočan", role: "Tim podrške", group: "support" },
  { name: "Aldin Halilović", role: "Tim podrške", group: "support" },
  { name: "Džemil Dupljak", role: "Tim podrške", group: "support" },
  { name: "Dženan Košuta", role: "Tim podrške", group: "support" },
  { name: "Dželal Dupljak", role: "Tim podrške", group: "support" },
  { name: "Amel Nicević", role: "Tim podrške", group: "support" },
  { name: "Hana Plojović", role: "Tim podrške", group: "support" },
  { name: "Nerma Hot", role: "Tim podrške", group: "support" },
  { name: "Merisa Beširović", role: "Tim podrške", group: "support" },
  { name: "Belma Maljanović", role: "Tim podrške", group: "support" },
];

export const managementTeam = teamMembers.filter(
  (member) => member.group === "management",
);

export const supportTeam = teamMembers.filter(
  (member) => member.group === "support",
);
