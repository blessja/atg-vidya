"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import Typography from "@/components/Typography/Typography";
import Button from "@/components/Button/Button";
import { FaEnvelope } from "react-icons/fa";
import contactUsBG from "@/assets/images/contact-us/contactUsBG.jpg";

export default function ContactUs() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    if (!form.first_name || !form.email) {
      setError("First name and email are required.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(process.env.NEXT_PUBLIC_CONTACT_API as string, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSuccess(true);
        setForm({
          first_name: "",
          last_name: "",
          email: "",
          phone: "",
          company: "",
          message: "",
        });
      } else {
        setError("Failed to submit. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    }
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <main
        className="w-full min-h-screen flex flex-col items-center justify-center pt-32 pb-0"
        style={{
          background: `url('${contactUsBG.src}')`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="w-full max-w-[1300px] flex flex-col md:flex-row items-center justify-between gap-10 px-6 md:px-0">
          {/* Left Section */}
          <div className="flex flex-col gap-3 max-w-[500px] md:h-[600px] justify-center md:justify-center md:self-center">
            <Typography
              as="span"
              variant="smallBold"
              className="text-[#1668E4] mb-2"
            >
              Lets Connect
            </Typography>
            <Typography
              as="h1"
              variant="headingVarient"
              className="font-helvetica text-[#222] leading-tight mb-2"
            >
              Vidya Networks<br />Private Limited
            </Typography>
            <Typography
              as="p"
              variant="regularVariant"
              className="font-helvetica text-[#222] text-[20px] mb-2"
            >
              At Vidya Networks Private Limited, we are rethinking education with AI that adapts to each learner.<br />
              Connect with us to explore customised courses and opportunities.
            </Typography>
            <div className="flex items-center gap-3 mt-4">
              <span className="bg-[#1668E4] rounded-full p-2">
                <FaEnvelope className="text-white w-6 h-6" />
              </span>
              <Typography
                as="span"
                variant="regularVariant"
                className="font-helvetica text-[#222] text-[18px]"
              >
                admin@atg.world
              </Typography>
            </div>
          </div>
          {/* Right Section: Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-[700px] min-h-[600px] flex flex-col justify-between">
            <div>
              <Typography
                as="h2"
                variant="regular"
                className="font-helvetica text-[#222] mb-2"
              >
                We’d love to hear from you
              </Typography>
              <Typography
                as="p"
                variant="regularVariant"
                className="font-helvetica text-[#222] mb-6"
              >
                Share your query, feedback, or ideas and we’ll respond as <br />
                quickly as possible.
              </Typography>
            </div>
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="flex gap-4">
                <input
                  type="text"
                  name="first_name"
                  placeholder="First name"
                  value={form.first_name}
                  onChange={handleChange}
                  required
                  className="bg-[#F3F7FF] rounded-md mt-8 px-4 py-3 w-1/2 outline-none text-[16px]"
                />
                <input
                  type="text"
                  name="last_name"
                  placeholder="Last name"
                  value={form.last_name}
                  onChange={handleChange}
                  className="bg-[#F3F7FF] rounded-md mt-8 px-4 py-3 w-1/2 outline-none text-[16px]"
                />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
                className="bg-[#F3F7FF] rounded-md px-4 py-3 w-full outline-none text-[16px]"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone number"
                value={form.phone}
                onChange={handleChange}
                className="bg-[#F3F7FF] rounded-md px-4 py-3 w-full outline-none text-[16px]"
              />
              <input
                type="text"
                name="company"
                placeholder="Company/Organisation name"
                value={form.company}
                onChange={handleChange}
                className="bg-[#F3F7FF] rounded-md px-4 py-3 w-full outline-none text-[16px]"
              />
              <textarea
                name="message"
                placeholder="Message/Inquiry"
                value={form.message}
                onChange={handleChange}
                className="bg-[#F3F7FF] rounded-md mb-8 px-4 pb-16 pt-3 w-full outline-none min-h-[80px] text-[16px]"
              />
              <Button
                type="submit"
                variant="primary"
                className="mt-2 self-end px-8 py-3 text-[16px] shadow"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit"}
              </Button>
              {error && <p className="text-red-500 mt-2">{error}</p>}
              {success && <p className="text-green-600 mt-2">Submitted successfully!</p>}
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}