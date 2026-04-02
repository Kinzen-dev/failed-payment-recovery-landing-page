import { NextRequest, NextResponse } from "next/server";
import { getResend, NOTIFICATION_EMAIL } from "@/lib/resend";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, mrrRange, painPoint } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    const timestamp = new Date().toISOString();

    await getResend().emails.send({
      from: "RecoverPay <onboarding@resend.dev>",
      to: NOTIFICATION_EMAIL,
      subject: `New RecoverPay Waitlist Signup: ${name}${company ? ` (${company})` : ""}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #059669;">New Waitlist Signup</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #666; width: 140px;">Name</td>
              <td style="padding: 8px 0;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #666;">Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            ${company ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #666;">Company</td><td style="padding: 8px 0;">${company}</td></tr>` : ""}
            ${mrrRange ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #666;">MRR Range</td><td style="padding: 8px 0;">${mrrRange}</td></tr>` : ""}
            ${painPoint ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #666;">Pain Point</td><td style="padding: 8px 0;">${painPoint}</td></tr>` : ""}
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #666;">Timestamp</td>
              <td style="padding: 8px 0;">${timestamp}</td>
            </tr>
          </table>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Waitlist signup error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
