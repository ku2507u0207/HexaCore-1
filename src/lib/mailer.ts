import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD, // Gmail App Password (not your login password)
  },
});

export async function sendOTPEmail(email: string, otp: string, name?: string) {
  const mailOptions = {
    from: `"MediQueue" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: "Your MediQueue Verification Code",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        </head>
        <body style="margin:0;padding:0;background:#f0fdfa;font-family:'Helvetica Neue',Arial,sans-serif;">
          <div style="max-width:520px;margin:40px auto;background:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
            
            <!-- Header -->
            <div style="background:linear-gradient(135deg,#0d9488,#059669);padding:36px 40px;text-align:center;">
              <div style="display:inline-flex;align-items:center;gap:10px;margin-bottom:6px;">
                <div style="width:36px;height:36px;background:rgba(255,255,255,0.25);border-radius:10px;display:inline-flex;align-items:center;justify-content:center;">
                  <span style="color:white;font-size:18px;">⚕</span>
                </div>
                <span style="color:white;font-size:22px;font-weight:800;letter-spacing:-0.5px;">MediQueue</span>
              </div>
              <p style="color:#ccfbf1;margin:0;font-size:14px;">Smart Patient Queue Management</p>
            </div>

            <!-- Body -->
            <div style="padding:40px;">
              <h2 style="margin:0 0 8px;font-size:22px;font-weight:700;color:#111827;">
                ${name ? `Hi ${name},` : "Hello,"} verify your email
              </h2>
              <p style="color:#6b7280;font-size:15px;line-height:1.6;margin:0 0 32px;">
                Use the 6-digit code below to complete your MediQueue registration. 
                This code expires in <strong>10 minutes</strong>.
              </p>

              <!-- OTP Box -->
              <div style="background:#f0fdfa;border:2px dashed #99f6e4;border-radius:16px;padding:28px;text-align:center;margin-bottom:32px;">
                <p style="margin:0 0 8px;font-size:12px;font-weight:600;color:#0d9488;text-transform:uppercase;letter-spacing:1.5px;">
                  Your Verification Code
                </p>
                <div style="font-size:48px;font-weight:800;letter-spacing:12px;color:#0f766e;font-family:'Courier New',monospace;">
                  ${otp}
                </div>
              </div>

              <div style="background:#fefce8;border:1px solid #fde68a;border-radius:12px;padding:16px;margin-bottom:24px;">
                <p style="margin:0;font-size:13px;color:#92400e;">
                  ⚠️ <strong>Never share this code</strong> with anyone. MediQueue will never ask for your OTP via phone or chat.
                </p>
              </div>

              <p style="color:#9ca3af;font-size:13px;margin:0;">
                If you didn't request this, you can safely ignore this email.
              </p>
            </div>

            <!-- Footer -->
            <div style="background:#f9fafb;border-top:1px solid #f3f4f6;padding:20px 40px;text-align:center;">
              <p style="margin:0;font-size:12px;color:#9ca3af;">
                © 2024 MediQueue · Built for better healthcare
              </p>
            </div>
          </div>
        </body>
      </html>
    `,
  };

  await transporter.sendMail(mailOptions);
}

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
