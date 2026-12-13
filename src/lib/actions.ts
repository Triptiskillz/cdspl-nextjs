"use server";

import { isMailConfigured, sendEnquiryEmails } from "./mail";
import { siteConfig } from "./site";

export type EnquiryState = { ok: boolean; message: string } | null;

const field = (fd: FormData, key: string, max = 200) => String(fd.get(key) ?? "").trim().slice(0, max);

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
  };

  // The contact page's WILP / other enquiry forms have no message box but need a phone number and topic.
  const short = enquiry.type === "wilp" || enquiry.type === "other";
  const missing = short
    ? !enquiry.phone || !enquiry.programme
    : !enquiry.message || (enquiry.type === "employer" && !enquiry.company);
  if (!enquiry.name || !enquiry.email || missing) {
    return { ok: false, message: "Please fill in all required fields." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }
  if (short && enquiry.phone.replace(/\D/g, "").length < 10) {
    return { ok: false, message: "Please enter a valid phone number." };
  }

  if (!isMailConfigured()) {
    console.warn("[enquiry] SMTP not configured — enquiry logged only:", enquiry);
    return { ok: true, message: "Thank you! Our team will get back to you shortly." };
  }

  try {
    await sendEnquiryEmails(enquiry);
  } catch (err) {
    console.error("[enquiry] email failed:", err);
    return {
      ok: false,
      message: `Sorry, we couldn't send your message. Please call ${siteConfig.phone} or email ${siteConfig.email}.`,
    };
  }

  return { ok: true, message: "Thank you! We've emailed you a confirmation and our team will be in touch shortly." };
}
