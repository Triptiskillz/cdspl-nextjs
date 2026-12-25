"use server";

import { isMailConfigured, sendEnquiryEmails } from "./mail";
import { RESUME_MAX_MB, resumeTypes } from "./jobs";
import { siteConfig } from "./site";

export type EnquiryState = { ok: boolean; message: string } | null;

const field = (fd: FormData, key: string, max = 200) =>
  String(fd.get(key) ?? "")
    .trim()
    .slice(0, max);

// Used by every enquiry form on the site: contact/info pages, employer form and the chat widget.
export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot: real visitors never fill this hidden field; bots usually do.
  if (field(formData, "website")) return { ok: true, message: "Thank you! Our team will get back to you shortly." };

  const enquiry = {
    type: field(formData, "type") || "general",
    name: field(formData, "name", 100),
    email: field(formData, "email", 150),
    phone: field(formData, "phone", 30),
    company: field(formData, "company", 150),
    programme: field(formData, "programme", 150),
    message: field(formData, "message", 3000),
    city: field(formData, "city", 100),
    experience: field(formData, "experience", 50),
  };
  const job = enquiry.type === "jobseeker";
  const campus = enquiry.type === "campus";
  // Channel partner registrations need phone, city and partner type; the message is optional.
  const partner = enquiry.type === "partner";

  // The contact page's WILP / other enquiry forms have no message box but need a phone number and topic.
  const short = enquiry.type === "wilp" || enquiry.type === "other";
  // Job applications need phone, city, role and experience; campus registrations phone, city and college. The message is optional.
  const missing = partner
    ? !enquiry.phone || !enquiry.city || !enquiry.programme
    : campus
      ? !enquiry.phone || !enquiry.city || !enquiry.company
      : job
        ? !enquiry.phone || !enquiry.city || !enquiry.programme || !enquiry.experience
        : short
          ? !enquiry.phone || !enquiry.programme
          : !enquiry.message || (enquiry.type === "employer" && !enquiry.company);
  if (!enquiry.name || !enquiry.email || missing) {
    return { ok: false, message: "Please fill in all required fields." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }
  if ((short || job || campus || partner) && enquiry.phone.replace(/\D/g, "").length < 10) {
    return { ok: false, message: "Please enter a valid phone number." };
  }

  // Optional CV on job applications.
  let resume: { filename: string; content: Buffer; contentType: string } | undefined;
  const file = job ? formData.get("resume") : null;
  if (file instanceof File && file.size > 0) {
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!resumeTypes[ext]) return { ok: false, message: "Please upload your CV as a PDF or Word file." };
    if (file.size > RESUME_MAX_MB * 1024 * 1024) {
      return { ok: false, message: `Your CV is too large — please keep it under ${RESUME_MAX_MB} MB.` };
    }
    const safeName = enquiry.name.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "applicant";
    resume = { filename: `CV-${safeName}.${ext}`, content: Buffer.from(await file.arrayBuffer()), contentType: resumeTypes[ext] };
  }

  if (!isMailConfigured()) {
    console.warn("[enquiry] SMTP not configured — enquiry logged only:", { ...enquiry, resume: resume?.filename });
    return { ok: true, message: "Thank you! Our team will get back to you shortly." };
  }

  try {
    await sendEnquiryEmails({ ...enquiry, resume });
  } catch (err) {
    console.error("[enquiry] email failed:", err);
    return {
      ok: false,
      message: `Sorry, we couldn't send your message. Please call ${siteConfig.phone} or email ${siteConfig.email}.`,
    };
  }

  return { ok: true, message: "Thank you! We've emailed you a confirmation and our team will be in touch shortly." };
}
