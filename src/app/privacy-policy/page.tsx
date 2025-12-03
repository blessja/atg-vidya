import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Privacy Policy | Vidya",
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
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-10">
          Last Updated: 10 June 2025
        </p>

        <section className="mb-8">
          <p>
            At <strong>ATGWORLD NETWORKS PRIVATE LIMITED</strong>, accessible from{" "}
            <a href="https://atg.world" className="text-blue-600 underline">
              https://atg.world
            </a>
            , we are committed to protecting your personal information and your
            right to privacy. This Privacy Policy outlines how we collect, use,
            and protect your data when you use our website or mobile
            application.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            1. Information We Collect
          </h2>
          <ul className="list-disc list-inside space-y-1">
            <li>
              Personal Information: name, email address, age, and location.
            </li>
            <li>
              Usage Data: pages visited, time spent, device type, and
              interaction patterns.
            </li>
            <li>
              Payment Information: only when you purchase courses (processed via
              secure third-party providers).
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            2. How We Use Your Information
          </h2>
          <ul className="list-disc list-inside space-y-1">
            <li>To deliver and personalize AI-generated courses for you.</li>
            <li>To improve our website, app, and services.</li>
            <li>
              To communicate with you regarding updates, offers, and support.
            </li>
            <li>To process payments and prevent fraud.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            3. Sharing Your Information
          </h2>
          <p>
            We do not sell your personal data. We may share information with:
          </p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>
              Third-party services (e.g., payment processors, analytics tools)
              under strict agreements.
            </li>
            <li>
              Law enforcement or government authorities, if required by law.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">4. Data Retention</h2>
          <p>
            We retain your personal information only as long as necessary to
            fulfill the purposes outlined in this policy or as required by law.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">5. Security</h2>
          <p>
            We implement appropriate technical and organizational security
            measures to protect your information. However, no system is 100%
            secure.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            6. Cookies and Tracking
          </h2>
          <p>
            We use cookies to analyze traffic and enhance user experience. You
            can manage cookie preferences through your browser settings.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">7. Children&apos;s Privacy</h2>
          <p>
            Our services are not intended for users under the age of 13. We do
            not knowingly collect personal data from children.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">8. Your Rights</h2>
          <p>
            Depending on your location, you may have rights to access, update,
            or delete your data. You can contact us anytime for assistance with
            your data.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            9. Changes to This Policy
          </h2>
          <p>
            We may update this Privacy Policy periodically. Changes will be
            posted on this page with an updated revision date.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">10. Contact Us</h2>
          <p>
            If you have any questions or concerns about this Privacy Policy,
            please contact us at{" "}
            <a
              href="mailto:support@atg.world"
              className="text-blue-600 underline"
            >
              support@atg.world
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
