/**
 * Team members shown on the About page, as supplied by the company.
 * Names are taken from each person's LinkedIn profile URL. Add `role` only
 * with the person's own wording; never invent titles or experience.
 */
export interface TeamMember {
  name: string;
  linkedin: string;
  role?: string;
}

export const team: TeamMember[] = [
  { name: "Muhammad Noman", linkedin: "https://www.linkedin.com/in/muhammadnoman-ai/" },
  { name: "Anoosh Ali", linkedin: "https://www.linkedin.com/in/anoosh-ali-328149322/" },
  { name: "Rao Faizan Raza", linkedin: "https://www.linkedin.com/in/rao-faizan-raza/" },
  { name: "Ubaid Farhan", linkedin: "https://www.linkedin.com/in/ubaid-farhan/" },
];
