import { Mail, Phone, Briefcase } from "lucide-react";

const contactCards = [
  {
    title: "Email",
    subtitle: "Our friendly team is here to help.",
    detail: "info@school.edu.in",
    Icon: Mail,
  },
  {
    title: "Careers",
    subtitle: "Job related queries",
    detail: "careers@school.edu.in",
    Icon: Briefcase,
  },
  {
    title: "Phone",
    subtitle: "Mon-Sat from 8 AM to 5 PM",
    detail: "+91 9XX-XXX-XXXX",
    Icon: Phone,
  },
];

export default function ContactPage() {
  return (
    <div className="bg-[#f7f7f7]">
      <main className="mx-auto w-full max-w-7xl">
        <section className="px-4 py-14 text-center sm:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            We&apos;d love to hear from you
          </h1>
          <p className="mt-3 text-sm text-zinc-600">
            Our friendly team is always here to chat.
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            School is one of the leading education groups.
          </p>
        </section>

        <section className="grid gap-4 px-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {contactCards.map(({ title, subtitle, detail, Icon }) => (
            <article
              key={title}
              className="rounded-2xl border border-[#f3dfe4] bg-[#fff7fa] p-6 text-center shadow-sm"
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#a5002d] text-white">
                <Icon className="h-4 w-4" />
              </div>
              <h2 className="mt-4 text-3xl font-semibold text-zinc-900">{title}</h2>
              <p className="mt-2 text-sm text-zinc-600">{subtitle}</p>
              <p className="mt-1 text-sm font-semibold text-zinc-800">{detail}</p>
            </article>
          ))}
        </section>

        <section className="px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-7">
            <h2 className="text-center text-3xl font-bold text-zinc-900">
              Get in touch
            </h2>
            <p className="mt-2 text-center text-sm text-zinc-600">
              We&apos;d love to hear from you. Please fill out this form.
            </p>
            <form className="mt-6 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  className="h-11 rounded-md border border-zinc-200 px-3 text-sm outline-none ring-[#a5002d] placeholder:text-zinc-400 focus:ring-2"
                  placeholder="First Name"
                />
                <input
                  className="h-11 rounded-md border border-zinc-200 px-3 text-sm outline-none ring-[#a5002d] placeholder:text-zinc-400 focus:ring-2"
                  placeholder="Last Name"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  className="h-11 rounded-md border border-zinc-200 px-3 text-sm outline-none ring-[#a5002d] placeholder:text-zinc-400 focus:ring-2"
                  placeholder="Email ID"
                />
                <input
                  className="h-11 rounded-md border border-zinc-200 px-3 text-sm outline-none ring-[#a5002d] placeholder:text-zinc-400 focus:ring-2"
                  placeholder="Mobile"
                />
              </div>
              <textarea
                className="min-h-28 w-full rounded-md border border-zinc-200 p-3 text-sm outline-none ring-[#a5002d] placeholder:text-zinc-400 focus:ring-2"
                placeholder="Message"
              />
              <button
                type="button"
                className="h-11 w-full rounded-md bg-[#a5002d] text-sm font-semibold text-white transition-colors hover:bg-[#8e0027]"
              >
                Send message
              </button>
            </form>
          </div>
        </section>

        <section className="bg-[#b00035] px-4 py-10 text-white sm:px-8">
          <h3 className="text-center text-2xl font-bold uppercase">
            We are also listed in
          </h3>
          <div className="mx-auto mt-6 grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 12 }).map((_, index) => (
              <div
                key={index}
                className="flex h-12 items-center justify-center rounded-md bg-white/10 text-xs font-semibold"
              >
                Partner {index + 1}
              </div>
            ))}
          </div>
        </section>

        <footer className="bg-[#0d0d0d] px-4 py-10 text-zinc-300 sm:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="text-xl font-bold text-white">School</h4>
              <p className="mt-3 text-sm text-zinc-400">
                A leading chain of schools focused on holistic and future-ready
                education.
              </p>
              <div className="mt-4 space-y-1 text-sm">
                <p>+91 9999-431999</p>
                <p>info@school.edu.in</p>
                <p>careers@school.edu.in</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white">Quick Links</h4>
              <ul className="mt-3 space-y-2 text-sm">
                {[
                  "Careers",
                  "Resources",
                  "News",
                  "Contact Us",
                  "Admission Procedure",
                  "Curriculum",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white">Our Schools</h4>
              <ul className="mt-3 space-y-2 text-sm">
                {[
                  "Best Schools in Bangalore",
                  "Best Schools in Mumbai",
                  "Best Schools in Pune",
                  "Best Schools in Hyderabad",
                  "Best Schools in Delhi",
                  "Best Schools in Chennai",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white">Connect</h4>
              <div className="mt-3 flex gap-2">
                {["f", "x", "ig", "in"].map((social) => (
                  <div
                    key={social}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-800 text-xs uppercase"
                  >
                    {social}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mx-auto mt-8 max-w-7xl border-t border-zinc-800 pt-4 text-xs text-zinc-500">
            Copyright @2026 | School Website
          </div>
        </footer>
      </main>
    </div>
  );
}

