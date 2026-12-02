import { NextResponse } from "next/server";
import { contactSchema, motifs } from "@/lib/contact-schema";

/**
 * Traitement sécurisé du formulaire de contact (§6.8, §13, §16).
 * - validation côté serveur ;
 * - anti-spam : champ piège invisible, délai minimal de saisie, limitation de débit par IP ;
 * - les clés restent côté serveur (variables d'environnement Vercel), jamais exposées au navigateur ;
 * - aucune donnée n'est stockée par le site : le message est transmis par e-mail à l'équipe Eduguide.
 */

const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const MAX = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  return list.length > MAX;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Trop de tentatives. Merci de réessayer dans quelques minutes." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) fields[String(issue.path[0])] ??= issue.message;
    // Champ piège rempli : on simule un succès pour ne pas renseigner les robots.
    if (fields.site_web) return NextResponse.json({ ok: true });
    return NextResponse.json({ ok: false, error: "Certains champs sont à corriger.", fields }, { status: 422 });
  }

  const d = parsed.data;
  if (Date.now() - d.t < 3000) return NextResponse.json({ ok: true }); // soumission trop rapide = robot

  const motif = d.motif ? motifs[d.motif] : "Non précisé";
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Eduguide <onboarding@resend.dev>";

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] (dev, e-mail non configuré)", { ...d, motif });
      return NextResponse.json({ ok: true });
    }
    console.error("[contact] RESEND_API_KEY ou CONTACT_TO_EMAIL manquant");
    return NextResponse.json(
      { ok: false, error: "Le service d'envoi est momentanément indisponible. Merci de réessayer plus tard." },
      { status: 503 },
    );
  }

  const html = `
    <h2>Nouveau message depuis le site Eduguide</h2>
    <p><strong>Nom :</strong> ${esc(d.nom)}<br/>
    <strong>E-mail :</strong> ${esc(d.email)}<br/>
    <strong>Motif :</strong> ${esc(motif)}<br/>
    <strong>Objet :</strong> ${esc(d.objet)}</p>
    <p style="white-space:pre-wrap">${esc(d.message)}</p>`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: d.email,
        subject: `[Site Eduguide] ${motif} — ${d.objet}`,
        html,
        text: `Nom : ${d.nom}\nE-mail : ${d.email}\nMotif : ${motif}\nObjet : ${d.objet}\n\n${d.message}`,
      }),
    });
    if (!r.ok) throw new Error(`Resend ${r.status}`);
  } catch (e) {
    console.error("[contact] échec d'envoi", e);
    return NextResponse.json({ ok: false, error: "L'envoi a échoué. Merci de réessayer plus tard." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
