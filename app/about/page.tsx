import Image from "next/image";

const activityCards = [
  { label: "Astronomy", src: "/about/astronomy.jpg" },
  { label: "DIY Lab", src: "/about/diy-lab.jpg" },
  { label: "Horticulture", src: "/about/horticulture.jpg" },
  { label: "Public Speaking", src: "/about/public-speaking.jpg" },
  { label: "Robotics", src: "/about/robotics.jpg" },
  { label: "Taekwondo", src: "/about/taekwondo.jpg" },
];

const petals = [
  {
    title: "A Fortress of Care",
    description:
      "Safe, caring classrooms and supervision so every child—from primary to higher secondary—feels protected and supported.",
  },
  {
    title: "Cultivating the X‑Factor",
    description:
      "Clubs, competitions, and leadership roles that help learners discover their unique strengths and confidence.",
  },
  {
    title: "Future‑Ready Campus",
    description:
      "Modern labs, libraries, and sports facilities that encourage hands‑on exploration and curiosity.",
  },
  {
    title: "Learning Filled With Joy",
    description:
      "Projects, events, and celebrations that make school life memorable instead of monotonous.",
  },
  {
    title: "From Basics to Beyond",
    description:
      "Strong foundations in reading, writing, and numeracy that grow into higher‑order thinking and real‑world skills.",
  },
];

const philosophyItems = [
  {
    title: "Deep Learning & Research",
    description:
      "Students learn to ask questions, investigate, and present findings—not just memorise notes.",
  },
  {
    title: "Physical Fitness",
    description:
      "Timetabled sports and structured fitness programs to build healthy bodies and resilient minds.",
  },
  {
    title: "Exposure & Experiences",
    description:
      "Field visits, expert talks, and community projects that connect classroom learning to real life.",
  },
  {
    title: "Reflective Thinking",
    description:
      "Opportunities to reflect on successes and mistakes so children grow as independent, responsible learners.",
  },
  {
    title: "Self‑Discipline",
    description:
      "Clear routines and expectations that teach children to manage time, behaviour, and responsibilities on their own.",
  },
  {
    title: "Applied Science & Technology",
    description:
      "STEM, coding, and lab work that turn abstract concepts into concrete understanding.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        {/* BREADCRUMB */}
        <nav className="text-xs text-zinc-500">
          <ol className="flex items-center gap-1">
            <li>
              <a href="/" className="hover:text-zinc-700">
                Home
              </a>
            </li>
            <li className="text-zinc-400">/</li>
            <li className="font-medium text-zinc-700">About Us</li>
          </ol>
        </nav>

        {/* HERO */}
        <section className="mt-6 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Every child blooms differently
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-600 sm:text-base">
            From primary to higher secondary, our learners grow with curiosity,
            confidence, and character in a caring school community.
          </p>
          <p className="mx-auto mt-1 max-w-2xl text-xs text-zinc-500 sm:text-sm">
            Nurturing young minds through academics, activities, and values so
            they are ready for the future beyond school.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/contact"
              className="rounded-full bg-[#b00035] px-6 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#8e002a]"
            >
              Enquire Now
            </a>
            <a
              href="/admissions"
              className="rounded-full border border-zinc-300 bg-white px-6 py-2 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50"
            >
              Learn More
            </a>
          </div>
        </section>

        {/* ACTIVITIES GRID */}
        <section className="mt-10">
          <div className="grid gap-4 sm:grid-cols-3">
            {activityCards.map((card) => (
              <div
                key={card.label}
                className="overflow-hidden rounded-2xl bg-zinc-900 text-white shadow-sm"
              >
                <div className="relative h-44 w-full sm:h-52">
                  <Image
                    src={card.src}
                    alt={card.label}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="px-4 py-3 text-center text-sm font-semibold uppercase tracking-wide">
                  {card.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SEAT TO EXCELLENCE */}
        <section className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl">
              Your seat to excellence awaits
            </h2>
            <p className="mt-3 text-sm text-zinc-600 sm:text-base">
              We re‑imagine schooling with concept‑driven teaching, technology‑
              enabled classrooms, experienced faculty, and a balanced focus on
              academics, life skills, and wellbeing. Each stage—from primary,
              middle school, to higher secondary—is thoughtfully designed to
              prepare students for competitive exams and life beyond them.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/contact"
                className="rounded-md bg-[#b00035] px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#8e002a]"
              >
                Book a Campus Visit
              </a>
              <a
                href="/programs"
                className="rounded-md border border-zinc-300 bg-white px-5 py-2 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50"
              >
                Explore Our Programs
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6">
            <dl className="grid gap-4 text-sm text-zinc-800 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Classes
                </dt>
                <dd className="mt-1 text-base font-semibold">
                  Primary to Higher Secondary
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Boards
                </dt>
                <dd className="mt-1 text-base font-semibold">
                  CBSE / State (update as needed)
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Focus
                </dt>
                <dd className="mt-1 text-sm">
                  Concept clarity, communication skills, and values.
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Approach
                </dt>
                <dd className="mt-1 text-sm">
                  Blended learning, projects, and real‑life application.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* PETALS OF PURPOSE */}
        <section className="mt-14">
          <h2 className="text-center text-2xl font-bold text-zinc-900 sm:text-3xl">
            Our five petals of purpose
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-zinc-600 sm:text-base">
            These guiding ideas shape every decision we make—from the way we
            design classrooms to how we plan lessons, events, and assessments.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {petals.map((petal) => (
              <article
                key={petal.title}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
              >
                <h3 className="text-sm font-semibold text-zinc-900">
                  {petal.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-600">
                  {petal.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* OUR PHILOSOPHY */}
        <section className="mt-14">
          <h2 className="text-center text-2xl font-bold text-zinc-900 sm:text-3xl">
            Our learning philosophy
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-zinc-600 sm:text-base">
            We believe education should shape the whole child—mind, body, and
            character. Our philosophy brings together research, reflection, and
            real‑world exposure at every age.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {philosophyItems.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
              >
                <h3 className="text-sm font-semibold text-zinc-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

