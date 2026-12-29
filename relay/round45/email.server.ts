// Shared Resend sender for every transactional email on the site. Requires
// the RESEND_API_KEY secret (configured in the website's settings) — until
// it's set, this throws instead of silently succeeding.
const DEFAULT_FROM_EMAIL = "The Beauty Ritual <hello@thebeautyritual.sg>";

export async function sendEmail(options: { to: string; subject: string; html: string; text: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("Email delivery isn't configured yet.");
  }
  const fromAddress = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [options.to],
      subject: options.subject,
      html: options.html,
      text: options.text,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Could not send email (${response.status}). ${detail.slice(0, 200)}`.trim());
  }
}

const SITE_URL = "https://the-beauty-ritual.higgsfield.app";

function emailShell(bodyHtml: string): string {
  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background-color:#f7f2e9;font-family:Georgia,'Times New Roman',serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f7f2e9;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" style="max-width:480px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #ede1cc;">
            <tr>
              <td style="padding:32px 32px 16px 32px;text-align:center;">
                <div style="font-size:22px;color:#2e241d;letter-spacing:0.02em;">The Beauty</div>
                <div style="font-size:10px;letter-spacing:0.4em;color:#6b5d52;text-transform:uppercase;margin-top:2px;font-family:Arial,sans-serif;">Ritual</div>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 32px 32px 32px;font-family:Arial,Helvetica,sans-serif;color:#4b3626;font-size:14px;line-height:1.6;">
                ${bodyHtml}
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px;border-top:1px solid #ede1cc;font-family:Arial,sans-serif;font-size:11px;color:#6b5d52;text-align:center;">
                The Beauty Ritual Studio Pte Ltd &middot; Singapore
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function ctaButtonHtml(label: string, href: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;">
    <tr>
      <td style="border-radius:999px;background:linear-gradient(90deg,#a8713f,#c08a52);">
        <a href="${href}" style="display:inline-block;padding:12px 28px;color:#f7f2e9;text-decoration:none;font-size:13px;font-weight:600;letter-spacing:0.02em;">${label}</a>
      </td>
    </tr>
  </table>`;
}

export function renderVerifyEmail(firstName: string, token: string) {
  const link = `${SITE_URL}/verify-email?token=${token}`;
  const html = emailShell(
    `<p>Hi ${firstName},</p>
     <p>Thanks for creating an account with The Beauty Ritual. Please confirm your email address to activate it.</p>
     ${ctaButtonHtml("Verify Email Address", link)}
     <p style="font-size:12px;color:#6b5d52;">If you didn't create this account, you can safely ignore this email.</p>`,
  );
  const text = `Hi ${firstName}, please verify your email address: ${link}`;
  return { subject: "Verify your email — The Beauty Ritual", html, text };
}

export function renderPasswordResetEmail(firstName: string, token: string) {
  const link = `${SITE_URL}/reset-password?token=${token}`;
  const html = emailShell(
    `<p>Hi ${firstName},</p>
     <p>We received a request to reset your password. This link is valid for 1 hour.</p>
     ${ctaButtonHtml("Reset Password", link)}
     <p style="font-size:12px;color:#6b5d52;">If you didn't request this, you can safely ignore this email — your password will stay the same.</p>`,
  );
  const text = `Reset your password: ${link} (valid for 1 hour)`;
  return { subject: "Reset your password — The Beauty Ritual", html, text };
}

export function renderWelcomeEmail(firstName: string) {
  const html = emailShell(
    `<p>Hi ${firstName},</p>
     <p>Welcome to The Beauty Ritual. Your account is ready — you can now check out faster, track orders and save your addresses for next time.</p>
     ${ctaButtonHtml("Start Shopping", `${SITE_URL}/shop`)}`,
  );
  const text = `Welcome to The Beauty Ritual, ${firstName}. Your account is ready.`;
  return { subject: "Welcome to The Beauty Ritual", html, text };
}

export { emailShell, ctaButtonHtml, SITE_URL };
