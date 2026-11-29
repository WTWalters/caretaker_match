import { CONTACT_EMAIL } from "@/lib/site-config";

/**
 * Email call-to-action used in place of the old contact/partner forms.
 * A mailto link needs no server, no email provider and no API keys, and it
 * cannot silently drop a submission.
 */
export default function EmailCta({
  subject,
  prompt,
  buttonLabel,
}: {
  subject: string;
  prompt: string;
  buttonLabel: string;
}) {
  const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        background: "var(--white)",
        border: "1px solid var(--line)",
        borderRadius: "18px",
        padding: "30px",
        textAlign: "center",
      }}
    >
      <p style={{ color: "var(--ink-soft)", margin: "0 0 20px" }}>{prompt}</p>
      <a href={href} className="btn btn-primary">
        {buttonLabel}
      </a>
      <p style={{ fontSize: "13px", color: "var(--ink-soft)", margin: "18px 0 0" }}>
        Or write to us directly at <a href={href}>{CONTACT_EMAIL}</a>
      </p>
    </div>
  );
}
