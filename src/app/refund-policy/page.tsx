import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Refund Policy | Vidya",
  description:
    "Vidya offers global internship opportunities and curated courses for students and professionals. Explore, learn, and grow with our app-based platform.",
};
export default function Page() {
  return (
    <main className="pt-nav-height">
      {/* <h1 className="font-bold text-black text-fluid-2xl mb-3 lg:leading-12 text-center">
        Privacy Policy
      </h1> */}
      <div className="max-w-4xl mx-auto px-4 py-12 text-gray-800">
        <h1 className="text-3xl font-bold mb-6">Refund Policy</h1>
        <p className="text-sm text-gray-500 mb-10">
          Last Updated: 10 June 2025
        </p>

        <section className="mb-8">
          <p>
            At <strong>ATGWORLD NETWORKS PRIVATE LIMITED</strong>, accessible from{" "}
            <a href="https://atg.world" className="text-blue-600 underline">
              https://atg.world
            </a>
            , we aim to provide high-quality mobile courses and a satisfying
            learning experience. Please read this Refund Policy carefully before
            purchasing any course through our mobile application or website.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">1. Scope</h2>
          <p>
            This Refund Policy applies to purchases of individual courses and
            course bundles made directly through our official mobile app or
            website. It does not apply to third-party purchases made outside our
            platform.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            2. Eligibility for Refunds
          </h2>
          <ul className="list-disc list-inside space-y-1">
            <li>
              You must request a refund within{" "}
              <strong>7 days of purchase</strong>.
            </li>
            <li>
              You must not have completed more than{" "}
              <strong>20% of the course content</strong> to be eligible.
            </li>
            <li>
              Refunds are considered on a per-course basis. If you purchased a
              bundle, eligibility is determined separately for each course in
              the bundle.
            </li>
            <li>
              If we determine there has been a technical issue that prevented
              you from accessing course content, we may offer a refund or an
              alternative remedy even if the 20% threshold is exceeded.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            3. Non-Refundable Items
          </h2>
          <ul className="list-disc list-inside space-y-1">
            <li>
              Subscription fees (where applicable) and recurring payments.
            </li>
            <li>
              Promotional, deeply discounted, or final sale courses unless
              stated otherwise in the offer terms.
            </li>
            <li>
              Any fees charged by third-party payment processors (these are
              controlled by the provider and may be non-refundable).
            </li>
            <li>
              Access to downloadable materials you have already fully downloaded
              (e.g. PDFs, code files) may make the purchase ineligible for
              refund.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            4. How to Request a Refund
          </h2>
          <p>
            To initiate a refund, contact our support team at{" "}
            <a
              href="mailto:support@atg.world"
              className="text-blue-600 underline"
            >
              support@atg.world
            </a>{" "}
            with the following information:
          </p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>
              Your full name and the email address registered with your account.
            </li>
            <li>Order ID / Transaction ID and course name.</li>
            <li>
              A brief reason for the refund request and any supporting details.
            </li>
          </ul>
          <p className="mt-2">
            Our support team will review your request and may ask for additional
            information to process the claim.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            5. Review & Processing Time
          </h2>
          <ul className="list-disc list-inside space-y-1">
            <li>
              We will acknowledge receipt of your refund request within{" "}
              <strong>1–3 business days</strong>.
            </li>
            <li>
              Refund decisions are typically made within{" "}
              <strong>5–7 business days</strong>
              after receiving all required information.
            </li>
            <li>
              Approved refunds will be issued to the original payment method.
              Depending on your bank or payment provider, it may take an
              additional <strong>7–14 business days</strong> for the refunded
              amount to appear in your account.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            6. Course Cancellations by Vidya
          </h2>
          <p>
            If we cancel or discontinue a course that you have purchased, you
            will be eligible for a full refund regardless of course progress. We
            will notify affected users by email and provide instructions for
            obtaining a refund or alternative access.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            7. Exceptions & Fraud Prevention
          </h2>
          <p>
            We reserve the right to deny refunds where we suspect abuse of the
            refund policy, fraudulent activity, or multiple refund requests for
            the same purchase. Refunds granted in error may be reversed.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            8. Contact & Dispute Resolution
          </h2>
          <p>
            If you have questions about this Refund Policy or wish to dispute a
            decision, please contact us at{" "}
            <a
              href="mailto:support@atg.world"
              className="text-blue-600 underline"
            >
              support@atg.world
            </a>
            . We will make reasonable efforts to resolve disputes in good faith.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            9. Changes to This Policy
          </h2>
          <p>
            We may update this Refund Policy from time to time. Any changes will
            be posted on this page with an updated revision date. Your continued
            use of our services after changes are posted constitutes acceptance
            of the revised policy.
          </p>
        </section>
      </div>
    </main>
  );
}
