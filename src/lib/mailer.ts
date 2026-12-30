import nodemailer from "nodemailer";
import type { EnquiryItem } from "@/types/agency";

export async function sendEnquiryNotification(
  enquiry: EnquiryItem,
  notifyEmail: string
): Promise<{ sent: boolean; mode: "smtp" | "logged" }> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.info(
      `[Enquiry Notification Logged] New enquiry from ${enquiry.fullName} (${enquiry.email}) for ${enquiry.service} — Budget: ${enquiry.budget}`
    );
    return { sent: false, mode: "logged" };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || `"WEBTEAMSERVICES" <${user}>`,
      to: process.env.ENQUIRY_NOTIFY_EMAIL || notifyEmail,
      replyTo: enquiry.email,
      subject: `[WEBTEAMSERVICES Enquiry] ${enquiry.fullName} — ${enquiry.service}`,
      html: `
        <div style="font-family: Plus Jakarta Sans, Inter, Arial, sans-serif; max-width: 640px; margin: 0 auto; padding: 32px; background: #080C26; color: #FFFFFF; border-radius: 16px;">
          <div style="border-bottom: 1px solid rgba(255,255,255,0.14); padding-bottom: 16px; margin-bottom: 24px;">
            <span style="color: #FFE2B5; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; font-size: 11px;">WEBTEAMSERVICES · New Project Enquiry</span>
            <h1 style="margin: 8px 0 0; font-size: 26px; color: #FFFFFF;">${enquiry.fullName}</h1>
          </div>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #C5C7D0;">Email</td><td style="padding: 8px 0;">${enquiry.email}</td></tr>
            <tr><td style="padding: 8px 0; color: #C5C7D0;">Phone</td><td style="padding: 8px 0;">${enquiry.phone}</td></tr>
            <tr><td style="padding: 8px 0; color: #C5C7D0;">Company</td><td style="padding: 8px 0;">${enquiry.company || "—"}</td></tr>
            <tr><td style="padding: 8px 0; color: #C5C7D0;">Business Category</td><td style="padding: 8px 0;">${enquiry.businessCategory || "—"}</td></tr>
            <tr><td style="padding: 8px 0; color: #C5C7D0;">Required Services</td><td style="padding: 8px 0; color: #4868FF; font-weight: 600;">${enquiry.service}</td></tr>
            <tr><td style="padding: 8px 0; color: #C5C7D0;">Estimated Budget</td><td style="padding: 8px 0;">${enquiry.budget}</td></tr>
          </table>
          <div style="margin-top: 24px; padding: 16px; background: #171B48; border-left: 3px solid #5145CD; border-radius: 8px;">
            <div style="color: #C5C7D0; font-size: 11px; text-transform: uppercase; margin-bottom: 8px;">Project Description</div>
            <div style="line-height: 1.6; white-space: pre-wrap;">${enquiry.description}</div>
          </div>
        </div>
      `,
    });

    return { sent: true, mode: "smtp" };
  } catch (err) {
    console.error("[Enquiry SMTP Error]", err);
    return { sent: false, mode: "logged" };
  }
}
