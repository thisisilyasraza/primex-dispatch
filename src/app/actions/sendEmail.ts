"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactEmail(formData: FormData) {
  try {
    const truckType = formData.get("truckType") as string;
    const fullName = formData.get("fullName") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;
    const mcNumber = formData.get("mcNumber") as string;
    const message = formData.get("message") as string;

    // Read destination email securely from the environment variables
    const toEmail = process.env.CONTACT_EMAIL;

    if (!toEmail) {
      console.error("Missing CONTACT_EMAIL environment variable.");
      return { success: false, error: "Server configuration error." };
    }

    const { data, error } = await resend.emails.send({
      from: "Primex Dispatch <onboarding@resend.dev>",
      to: [toEmail],
      subject: `🚨 New Dispatch Lead: ${fullName} (${truckType})`,
      html: `
        <h2>New Dispatch Lead Received</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Phone:</strong> <a href="tel:${phone}">${phone}</a></p>
        <p><strong>Truck Type:</strong> ${truckType}</p>
        <p><strong>MC / DOT Number:</strong> ${mcNumber}</p>
        ${email ? `<p><strong>Email:</strong> ${email}</p>` : ""}
        ${message ? `<p><strong>Message:</strong><br/>${message}</p>` : ""}
      `,
    });

    if (error) {
      console.error("Resend Error:", error);
      return { success: false, error: "Failed to send email." };
    }

    return { success: true };
  } catch (err) {
    console.error("Server Action Error:", err);
    return { success: false, error: "An unexpected error occurred." };
  }
}
