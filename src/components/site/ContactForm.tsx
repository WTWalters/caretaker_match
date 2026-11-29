import EmailCta from "./EmailCta";

export default function ContactForm() {
  return (
    <EmailCta
      subject="CaretakerMatch inquiry"
      prompt="Send us a note about who you are and what you're looking for. We'll follow up within a few business days."
      buttonLabel="Email us"
    />
  );
}
