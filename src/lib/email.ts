import { Resend } from "resend";
import { getJourney } from "@/content/journeys";
import { shareUrl } from "@/lib/referral";

function resend() {
  return new Resend(process.env.RESEND_API_KEY as string);
}

const FROM = () => process.env.EMAIL_FROM || "Journey <onboarding@resend.dev>";

function wrap(inner: string): string {
  return `
  <div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;padding:32px 20px;color:#141815;">
    ${inner}
    <p style="margin-top:40px;font-size:12px;color:#8a938c;">
      You joined this journey with your email. Reply "stop" any time and you're out — no hard feelings.
    </p>
  </div>`;
}

export async function sendWelcome(to: string, journeySlug: string, refCode: string) {
  const j = getJourney(journeySlug);
  await resend().emails.send({
    from: FROM(),
    to,
    subject: j.emails.welcome.subject,
    html: wrap(`
      <p>${j.emails.welcome.body}</p>
      <p><a href="${j.leadMagnet.url}" style="color:#1c46c9;">→ Get "${j.leadMagnet.name}"</a></p>
      <p style="margin-top:28px;padding:16px;border:1.5px dashed #141815;border-radius:6px;">
        Your personal share link — when 3 people join through it, I send you
        <strong>${j.viral.milestoneReward}</strong> free:<br/>
        <a href="${shareUrl(refCode)}" style="color:#1c46c9;font-family:monospace;">${shareUrl(refCode)}</a>
      </p>`)
  });
}

export async function sendSequence(to: string, journeySlug: string, step: 2 | 3) {
  const j = getJourney(journeySlug);
  const e = step === 2 ? j.emails.day2 : j.emails.day4;
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  await resend().emails.send({
    from: FROM(),
    to,
    subject: e.subject,
    html: wrap(`
      <p>${e.body}</p>
      <p><a href="${base}/p/${j.slug}" style="color:#1c46c9;">→ ${e.cta}</a></p>`)
  });
}

export async function sendDelivery(to: string, journeySlug: string, refCode: string) {
  const j = getJourney(journeySlug);
  await resend().emails.send({
    from: FROM(),
    to,
    subject: `Your copy of ${j.product.name} is ready`,
    html: wrap(`
      <p>It's yours. Download it here, keep it forever:</p>
      <p><a href="${j.product.deliveryUrl()}" style="color:#1c46c9;">→ Download ${j.product.name}</a></p>
      <p style="margin-top:28px;padding:16px;border:1.5px dashed #141815;border-radius:6px;">
        You now have an owner's share link. Every 3 people who join through it earn you
        <strong>${j.viral.milestoneReward}</strong>:<br/>
        <a href="${shareUrl(refCode)}" style="color:#1c46c9;font-family:monospace;">${shareUrl(refCode)}</a>
      </p>`)
  });
}

export async function sendMilestone(to: string, journeySlug: string, count: number) {
  const j = getJourney(journeySlug);
  await resend().emails.send({
    from: FROM(),
    to,
    subject: `${count} people joined through you — reward unlocked`,
    html: wrap(`
      <p>Your share link just crossed ${count} sign-ups. As promised:
      <strong>${j.viral.milestoneReward}</strong>.</p>
      <p><a href="${j.viral.rewardUrl()}" style="color:#1c46c9;">→ Claim it</a></p>
      <p>Keep the link alive — the counter never resets.</p>`)
  });
}
