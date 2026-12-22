import Link from "next/link";

/**
 * SMS consent line for the Elementor-rendered forms that had none. Wording and links are copied
 * exactly from this site's own contact form (site/contact-form.tsx) and scheduler
 * (sections/hero-footer.tsx). If the wording ever changes, change all three.
 * Same behavior as those forms: a notice under the button, no checkbox, nothing stored.
 */
export function SmsConsent({ className = "" }: { className?: string }) {
  return (
    <p className={`font-display text-[13px] leading-[1.6] text-brand-text/80 ${className}`}>
      By providing your phone number and submitting this form, you agree to receive recurring SMS
      messages from All In One Home Inspections related to scheduling, confirming, following up on
      your home inspection appointment, and marketing &amp; sales. Message frequency varies.
      Message and data rates may apply. Reply STOP to opt out, reply HELP for help. View our{" "}
      <Link href="/privacy-policy/" target="_blank" rel="noopener" className="underline hover:text-brand-red">
        Privacy Policy
      </Link>{" "}
      &amp;{" "}
      <Link href="/terms-of-service/" target="_blank" rel="noopener" className="underline hover:text-brand-red">
        Terms and Conditions
      </Link>
      .
    </p>
  );
}
