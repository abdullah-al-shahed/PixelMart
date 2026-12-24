import type { Metadata } from "next";
import { ProsePage } from "@/components/layout/prose-page";

export const metadata: Metadata = { title: "Terms of Service | PixelMart" };

export default function TermsPage() {
  return (
    <ProsePage title="Terms of Service" intro="Last updated: December 2026">
      <section>
        <h2>Your account</h2>
        <p>
          Keep your login details safe. You are responsible for activity on your
          account. We may block accounts that break these terms.
        </p>
      </section>
      <section>
        <h2>Buying</h2>
        <p>
          Products are digital files delivered after payment is confirmed. Because
          files are delivered instantly, purchases are generally not refundable,
          except when a file is faulty or not as described. Contact us and we will
          look into it.
        </p>
      </section>
      <section>
        <h2>Selling</h2>
        <ul>
          <li>You must own, or have the right to sell, everything you upload.</li>
          <li>Every product is reviewed by an admin and may be rejected or removed.</li>
          <li>PixelMart keeps a 10% commission on each sale; you receive 90%.</li>
        </ul>
      </section>
      <section>
        <h2>Not allowed</h2>
        <ul>
          <li>Copyrighted or pirated material, malware, or anything illegal.</li>
          <li>Fake or abusive reviews.</li>
          <li>Trying to access other people&apos;s accounts, files or data.</li>
        </ul>
      </section>
      <section>
        <h2>Reviews</h2>
        <p>
          Only buyers who purchased a product can review it. We may remove reviews
          that break these terms.
        </p>
      </section>
      <section>
        <h2>Changes</h2>
        <p>We may update these terms. Continuing to use PixelMart means you accept the updated terms.</p>
      </section>
    </ProsePage>
  );
}