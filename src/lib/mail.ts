// Server-side email sending.
// On GoDaddy Node.js Hosting, mail goes through the platform's built-in email gateway
// (outbound SMTP ports are blocked there). Elsewhere (e.g. local dev) it falls back to SMTP,
// configured with the SMTP_* variables in .env.local. ENQUIRY_TO sets the admin inbox and the
// optional EMAIL_FROM sets a verified sender on a connected domain for the gateway.
import nodemailer from "nodemailer";
import { siteConfig } from "./site";
import { sendEmail, GatewayUnreachableError } from "./emailGateway";

export type Enquiry = {
  type: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  programme: string;
  message: string;
  city?: string;
  experience?: string;
  /** CV attached to job applications. */
  resume?: { filename: string; content: Buffer; contentType: string };
};

const sourceLabel: Record<string, string> = {
  general: "Contact form",
  employer: "Employer enquiry",
  wilp: "WILP program enquiry",
  other: "Other enquiry",
  jobseeker: "Job application",
  campus: "Campus drive registration",
  partner: "Channel partner registration",
  chat: "Website chat",
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function smtpConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

export function isMailConfigured() {
  return smtpConfigured() || Boolean(process.env.ENQUIRY_TO);
}

function transporter() {
  const port = Number(process.env.SMTP_PORT ?? 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

type MailMessage = {
  from: string;
  to: string;
  replyTo: string | { name: string; address: string };
  subject: string;
  text: string;
  html: string;
  attachments?: { filename: string; content: Buffer; contentType: string }[];
};

/** Sends via the hosting email gateway; falls back to SMTP when the gateway isn't available. */
async function deliver(m: MailMessage) {
  try {
    await sendEmail({
      to: m.to,
      subject: m.subject,
      text: m.text,
      html: m.html,
      replyTo: typeof m.replyTo === "string" ? m.replyTo : m.replyTo.address,
      from: process.env.EMAIL_FROM || undefined,
      attachments: m.attachments,
    });
  } catch (err) {
    if (err instanceof GatewayUnreachableError && smtpConfigured()) {
      await transporter().sendMail(m);
      return;
    }
    throw err;
  }
}

function layout(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#18181b">
  <div style="max-width:560px;margin:24px auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e4e4e7">
    <div style="background:#09090b;padding:20px 24px;color:#fff;font-size:20px;font-weight:800">
      My<span style="color:#e11d1f">skills</span>versity
    </div>
    <div style="height:4px;background:#a80708"></div>
    <div style="padding:24px">
      <h1 style="margin:0 0 16px;font-size:18px">${title}</h1>
      ${body}
    </div>
    <div style="padding:16px 24px;background:#fafafa;color:#71717a;font-size:12px">
      ${esc(siteConfig.legalName)} · ${esc(siteConfig.phone)} · ${esc(siteConfig.email)}
    </div>
  </div></body></html>`;
}

/** Sends the enquiry to the admin inbox, plus a confirmation to the visitor. */
export async function sendEnquiryEmails(e: Enquiry) {
  const from = process.env.SMTP_FROM || `${siteConfig.name} <${process.env.SMTP_USER}>`;
  const adminTo = process.env.ENQUIRY_TO || siteConfig.email;
  const source = sourceLabel[e.type] ?? e.type;

  const rows: [string, string][] = [
    ["Source", source],
    ["Name", e.name],
    ["Email", e.email],
    ["Phone", e.phone],
    [e.type === "campus" ? "College / university" : "Company", e.company],
    [
      e.type === "jobseeker"
        ? "Applying for"
        : e.type === "campus"
          ? "Candidate type"
          : e.type === "partner"
            ? "Partner type"
            : "Enquiring about",
      e.programme,
    ],
    [e.type === "campus" ? "Year of passing" : "Experience", e.experience ?? ""],
    ["City", e.city ?? ""],
    ["CV", e.resume ? `${e.resume.filename} (attached)` : ""],
  ];
  const table = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#71717a;white-space:nowrap">${k}</td><td style="padding:6px 0;font-weight:600">${esc(v)}</td></tr>`,
    )
    .join("");
  const msg = e.message
    ? `<div style="margin-top:16px;padding:16px;background:#f4f4f5;border-radius:8px;white-space:pre-wrap">${esc(e.message)}</div>`
    : "";

  const t = { sendMail: deliver };
  await Promise.all([
    // 1. Admin notification — "Reply" goes straight to the visitor.
    t.sendMail({
      from,
      to: adminTo,
      replyTo: { name: e.name, address: e.email },
      subject: `New ${source.toLowerCase()}: ${e.name}${e.programme ? ` — ${e.programme}` : ""}`,
      text:
        rows
          .filter(([, v]) => v)
          .map(([k, v]) => `${k}: ${v}`)
          .join("\n") + (e.message ? `\n\nMessage:\n${e.message}` : ""),
      html: layout(`New enquiry — ${esc(source)}`, `<table style="font-size:14px">${table}</table>${msg}`),
      attachments: e.resume ? [e.resume] : undefined,
    }),
    // 2. Confirmation to the visitor.
    t.sendMail({
      from,
      to: e.email,
      replyTo: adminTo,
      subject: `We've received your ${e.type === "jobseeker" ? "job application" : e.type === "campus" ? "campus drive registration" : e.type === "partner" ? "channel partner registration" : "enquiry"} — ${siteConfig.name}`,
      text: `Hi ${e.name},\n\nThank you for contacting ${siteConfig.name}. Our team will get back to you shortly.\nFor urgent queries call us on ${siteConfig.phone}.${e.message ? `\n\nYour message:\n${e.message}` : ""}\n\n— Team ${siteConfig.name}`,
      html: layout(
        `Thank you, ${esc(e.name)}!`,
        `<p style="font-size:14px;line-height:1.6">We've received your enquiry and our team will get back to you shortly. For urgent queries call us on <b>${esc(siteConfig.phone)}</b>.</p>
         ${msg ? `<p style="font-size:13px;color:#71717a;margin:20px 0 0">Your message</p>${msg}` : ""}`,
      ),
    }),
  ]);
}
