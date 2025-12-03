import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Terms and Conditions | Vidya",
  description:
    "Vidya offers global internship opportunities and curated courses for students and professionals. Explore, learn, and grow with our app-based platform.",
};
export default function Page() {
  return (
    <main className="pt-nav-height">
      {/* <h1 className="font-bold text-black text-fluid-2xl mb-3 lg:leading-12 text-center">
        Terms and conditions
      </h1> */}
      <div className="max-w-4xl mx-auto px-4 py-12 text-gray-800">
        <h1 className="text-3xl font-bold mb-6">Terms and Conditions</h1>
        <p className="text-sm text-gray-500 mb-10">
          Last Updated: 10 June 2025
        </p>

        <section className="mb-8">
          <p>
            At <strong>ATGWORLD NETWORKS PRIVATE LIMITED</strong>, accessible from{" "}
            <a href="https://atg.world" className="text-blue-600 underline">
              https://atg.world
            </a>{" "}
            and our mobile application (&quot;App&quot;), which allows users to discover,
            learn, and purchase AI-generated and personalized courses.
          </p>
          <p className="mt-4">
            By accessing or using our website or app, you agree to be bound by
            these Terms. If you do not agree, please do not use our services.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">1. Use of Our Services</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>You must be at least 13 years old to use our platform.</li>
            <li>You agree to use our platform only for lawful purposes.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            2. Account Registration
          </h2>
          <ul className="list-disc list-inside space-y-1">
            <li>
              You may be required to create an account to access certain
              features.
            </li>
            <li>
              You are responsible for maintaining the confidentiality of your
              account details.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">3. Course Content</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>
              All courses are AI-generated and may be updated at any time.
            </li>
            <li>
              Personalized courses are tailored to your input but do not
              constitute professional advice.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            4. Purchases and Payments
          </h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Paid courses require full payment at the time of purchase.</li>
            <li>All payments are non-refundable unless explicitly stated.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            5. Intellectual Property
          </h2>
          <p>
            All course materials and platform content are owned or licensed by
            us. You may not copy, redistribute, or exploit any content without
            written permission.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">6. User Conduct</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Do not use the platform for illegal activities.</li>
            <li>Do not impersonate others or misuse AI-generated content.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            7. Disclaimer of Warranties
          </h2>
          <p>
            We provide all content &quot;as is&quot; without warranties. We do not
            guarantee uninterrupted or error-free service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            8. Limitation of Liability
          </h2>
          <p>
            We are not liable for any damages resulting from the use of our
            content or services, including indirect or consequential damages.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            9. Modifications to Terms
          </h2>
          <p>
            We may revise these Terms at any time. Continued use of our services
            after changes means you accept the updated Terms.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">10. Governing Law</h2>
          <p>
            These Terms shall be governed by the laws of India, without regard
            to conflict of law principles.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">11. Contact Us</h2>
          <p>
            For questions or concerns, please contact us at{" "}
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
