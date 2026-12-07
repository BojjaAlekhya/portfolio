import { NextResponse } from "next/server";
import { portfolioData } from "@/data/portfolio";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Honeypot check: silently accept spam bot submissions
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Thank you! Your message has been received.",
    });
  }

  const name = cleanString(body.name, 100);
  const email = cleanString(body.email, 160);
  const subject = cleanString(body.subject, 160);
  const message = cleanString(body.message, 3000);

  const errors: Record<string, string> = {};
  if (name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (subject.length < 3) {
    errors.subject = "Please enter a subject (at least 3 characters).";
  }
  if (message.length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please fix the highlighted validation errors.",
        errors,
      },
      { status: 400 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || portfolioData.personal.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
  const resendApiKey = process.env.RESEND_API_KEY;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  // Option 1: Resend API integration (recommended for Vercel serverless)
  if (resendApiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Resend delivery failed:", res.status, errorText);
        return NextResponse.json(
          {
            ok: false,
            message:
              "Email service could not deliver right now. Please email me directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        message: "Message sent successfully! I will get back to you soon.",
      });
    } catch (error) {
      console.error("Resend request error:", error);
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to reach email service. Please try again shortly.",
        },
        { status: 502 }
      );
    }
  }

  // Option 2: Generic Webhook integration (Formspree / Slack / Discord / Zapier)
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            message: "Webhook delivery failed. Please email me directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        message: "Message sent successfully! Thank you for reaching out.",
      });
    } catch (error) {
      console.error("Webhook delivery error:", error);
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to deliver message right now. Please email directly.",
        },
        { status: 502 }
      );
    }
  }

  // Fallback for local development / unconfigured preview environment
  console.info("[Portfolio Contact Submission - Preview Mode]", {
    name,
    email,
    subject,
    messageLength: message.length,
    timestamp: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    delivered: false,
    message:
      "Message validated and logged in preview mode! Add RESEND_API_KEY or CONTACT_WEBHOOK_URL in .env.local for live email delivery.",
  });
}
