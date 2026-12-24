import type { Metadata } from "next";
import { ProsePage } from "@/components/layout/prose-page";

export const metadata: Metadata = { title: "Privacy Policy | PixelMart" };

export default function PrivacyPage() {
  return (
    <ProsePage title="Privacy Policy" intro="Last updated: December 2026">
      <section>
        <h2>What we collect</h2>
        <ul>
          <li>Account details: your name, email address and, optionally, a profile photo, phone number and bio.</li>
          <li>Purchase and sales records, so you can see your orders and sellers can see their earnings.</li>
          <li>Reviews you write, and messages you send through our contact form.</li>
        </ul>
      </section>
      <section>
        <h2>Payments</h2>
        <p>
          Payments are handled by Stripe. We never see or store your card number.
          We keep only the payment reference, amount and status.
        </p>
      </section>
      <section>
        <h2>How we use it</h2>
        <p>
          To run your account, process orders, deliver downloads, show reviews and
          keep the marketplace safe. We do not sell your personal data.
        </p>
      </section>
      <section>
        <h2>Services we rely on</h2>
        <p>
          Stripe (payments), Supabase (file storage), MongoDB Atlas (database),
          Google (optional sign-in) and an AI service for product suggestions. Only
          the text you type into the suggestion box is sent to the AI service.
        </p>
      </section>
      <section>
        <h2>Cookies</h2>
        <p>We use a secure session cookie to keep you signed in. We do not use advertising cookies.</p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>
          You can edit your profile at any time. To ask us to correct or delete your
          data, use the contact page.
        </p>
      </section>
    </ProsePage>
  );
}