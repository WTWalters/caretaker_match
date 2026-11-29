import EmailCta from "./EmailCta";

export default function PartnerSignupForm() {
  return (
    <EmailCta
      subject="Community Care Partner sign-up"
      prompt="Send us your name, phone, city or region, and availability. We'll follow up with background check and training details."
      buttonLabel="Sign up by email"
    />
  );
}
