import { ui } from "../i18n/ui";
import type { L } from "../i18n/types";

/** Navigation links. `id` must match the section's id attribute. */
export const navLinks: { id: string; label: L }[] = [
  { id: "about", label: ui.nav.about },
  { id: "education", label: ui.nav.education },
  { id: "experience", label: ui.nav.experience },
  { id: "skills", label: ui.nav.skills },
  { id: "projects", label: ui.nav.projects },
  { id: "creative", label: ui.nav.creative },
  { id: "hobbies", label: ui.nav.hobbies },
  { id: "contact", label: ui.nav.contact },
];
