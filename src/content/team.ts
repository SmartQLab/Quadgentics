/**
 * Co-founders shown on the site, as supplied by the company (names, roles,
 * photos and LinkedIn links). Never invent titles, experience or photos.
 */
export interface TeamMember {
  name: string;
  role: string;
  linkedin: string;
  /** Path under /public; omit to show initials. */
  photo?: string;
}

export const team: TeamMember[] = [
  {
    name: "Ubaid Farhan",
    role: "Co-founder & CEO",
    linkedin: "https://www.linkedin.com/in/ubaid-farhan/",
    photo: "/team/ubaid.webp",
  },
  {
    name: "Muhammad Noman",
    role: "Co-founder & CTO",
    linkedin: "https://www.linkedin.com/in/muhammadnoman-ai/",
    photo: "/team/noman.webp",
  },
  {
    name: "Rao Faizan Raza",
    role: "Co-founder & COO",
    linkedin: "https://www.linkedin.com/in/rao-faizan-raza/",
    photo: "/team/faizan.webp",
  },
  {
    name: "Anoosh Ali",
    role: "Co-founder & Creative Head",
    linkedin: "https://www.linkedin.com/in/anoosh-ali-328149322/",
    photo: "/team/anoosh.webp",
  },
];
