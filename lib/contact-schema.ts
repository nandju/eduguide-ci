import { z } from "zod";

export const motifs = {
  information: "Demande d'information",
  partenariat: "Partenariat",
  presse: "Presse",
  autre: "Autre",
} as const;

export const contactSchema = z.object({
  nom: z.string().trim().min(2, "Indiquez votre nom (2 caractères minimum).").max(100, "Nom trop long."),
  email: z.string().trim().email("Indiquez une adresse e-mail valide.").max(160),
  objet: z.string().trim().min(3, "Indiquez l'objet de votre message.").max(150, "Objet trop long."),
  motif: z.enum(["information", "partenariat", "presse", "autre", ""]).optional(),
  message: z.string().trim().min(20, "Votre message doit contenir au moins 20 caractères.").max(5000, "Message trop long (5000 caractères max)."),
  consentement: z.literal(true, { message: "Votre accord est nécessaire pour traiter votre demande." }),
  // anti-spam
  site_web: z.string().max(0).optional(),
  t: z.number(),
});

export type ContactInput = z.infer<typeof contactSchema>;
