import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import { FaGithub } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import type { IconType } from "react-icons";

type socialMedia = {
  name: string;
  url: string;
  icon: IconType;
};

const socialMedias: socialMedia[] = [
  {
    name: "GitHub",
    url: "https://github.com/Fatah385",
    icon: FaGithub,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/yahya_alfth/",
    icon: FaSquareInstagram,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/fatah385/",
    icon: FaLinkedin,
  },
];

export default function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setSuccess(true);
      formRef.current.reset();
    } catch (error) {
      console.error("Email sending failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24 flex gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-10 order-1 text-center md:text-left">
          Contact
          <span className="text-emerald-400">.</span>
        </h2>

        <div className="md:row-span-4 order-3 md:order-2">
          <form
            ref={formRef}
            onSubmit={sendEmail}
            className="max-w-xl space-y-4 flex flex-col"
          >
            <input
              type="text"
              name="name"
              required
              placeholder="Your name"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-zinc-100 focus:border-emerald-400 outline-none"
            />

            <input
              type="email"
              name="email"
              required
              placeholder="Your email"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-zinc-100 focus:border-emerald-400 outline-none"
            />

            <textarea
              name="message"
              required
              rows={5}
              placeholder="Your massage"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-zinc-100 focus:border-emerald-400 outline-none"
            />

            <Button
              type="submit"
              disabled={loading}
              className="bg-emerald-400 text-zinc-800 hover:bg-emerald-500 hover:scale-105 transition-transform"
            >
              {loading ? "Sending..." : "Send Message"}
            </Button>

            {success && (
              <p className="text-sm text-emerald-400">
                Message sent successfully!
              </p>
            )}
          </form>
        </div>

        <div className="order-2 md:order-3">
          <p className="text-sm md:text-md text-zinc-100 mb-8">
            I’m currently open to frontend developer opportunities, internships,
            or freelance projects. Feel free to reach out.
          </p>
        </div>

        <div className="mt-2 order-3">
          <span className="font-semibold">Find me on :</span>

          <div className="flex flex-wrap gap-4 mt-4">
            {socialMedias.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-zinc-900 border border-zinc-800 p-2 rounded-full"
              >
                <social.icon
                  size={24}
                  className="text-zinc-100 hover:text-emerald-400 transition"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
