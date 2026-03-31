export default function Home() {
  const gallery = Array.from({ length: 27 }).map((_, i) => ({
    id: i + 1,
    label: ["Sports", "Activity", "Event", "Workshop", "Achievement"][i % 5],
  }));

  return (
    <div className="flex flex-1 flex-col bg-[#f3f4f6]">
      <main className="mx-auto w-full max-w-6xl px-3 pb-10 pt-4 sm:px-6 lg:px-8">
        {/* TOP STRIP */}
        <section className="rounded-xl border border-border/60 bg-white shadow-sm">
          <div className="grid gap-3 p-3 sm:grid-cols-[1fr_240px] sm:items-stretch">
            <div className="rounded-lg bg-gradient-to-r from-[#b91c1c] via-[#ef4444] to-[#f59e0b] p-3 text-white">
              <div className="text-xs font-semibold uppercase tracking-wide opacity-90">
                Admissions Open
              </div>
              <div className="mt-1 text-sm font-semibold">
                Best CBSE & ICSE School Experience
              </div>
            </div>
            <div className="rounded-lg border border-border/60 bg-white p-3">
              <div className="text-xs font-semibold text-zinc-800">
                Quick Enquiry
              </div>
              <div className="mt-2 grid gap-2">
                <div className="h-9 rounded-md bg-zinc-100" />
                <div className="h-9 rounded-md bg-zinc-100" />
                <div className="h-9 rounded-md bg-zinc-900" />
              </div>
            </div>
          </div>
        </section>

        {/* TWO FEATURE CARDS */}
        <section className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { title: "Our Campus", tag: "Explore" },
            { title: "Our Programs", tag: "Discover" },
          ].map((c) => (
            <div
              key={c.title}
              className="relative overflow-hidden rounded-xl border border-border/60 bg-white shadow-sm"
            >
              <div className="aspect-[16/9] w-full bg-gradient-to-br from-zinc-200 to-zinc-50" />
              <div className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white">
                {c.tag}
              </div>
              <div className="p-3">
                <div className="text-sm font-semibold text-zinc-900">
                  {c.title}
                </div>
                <div className="mt-1 text-xs text-zinc-600">
                  Dummy content matching the attached layout.
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* JOIN OUR... */}
        <section className="mt-4 overflow-hidden rounded-xl border border-border/60 bg-white shadow-sm">
          <div className="bg-[#b91c1c] px-4 py-3 text-center text-sm font-extrabold uppercase tracking-wide text-white">
            Join Our Journey • Admissions • Enroll Now
          </div>
          <div className="grid gap-3 p-3 sm:grid-cols-2">
            {["Book a Visit", "Talk to Counsellor"].map((t) => (
              <div
                key={t}
                className="relative overflow-hidden rounded-xl border border-border/60 bg-white"
              >
                <div className="aspect-[16/9] w-full bg-gradient-to-br from-zinc-100 to-zinc-200" />
                <div className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-3 py-2 text-sm font-semibold text-zinc-900 shadow-sm">
                  {t}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ICON ROW SECTION */}
        <section className="mt-4 overflow-hidden rounded-xl border border-border/60 bg-white shadow-sm">
          <div className="bg-[#b91c1c] px-4 py-3 text-center text-sm font-extrabold uppercase tracking-wide text-white">
            What Makes Us Different
          </div>
          <div className="grid grid-cols-3 gap-2 p-3 sm:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-center rounded-lg bg-zinc-50 py-3"
              >
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#ef4444] to-[#f59e0b]" />
              </div>
            ))}
          </div>
        </section>

        {/* TWO WIDE IMAGE CARDS */}
        <section className="mt-4 grid gap-3 sm:grid-cols-2">
          {["Learning by Doing", "Safe & Caring Environment"].map((t) => (
            <div
              key={t}
              className="overflow-hidden rounded-xl border border-border/60 bg-white shadow-sm"
            >
              <div className="aspect-[16/10] bg-gradient-to-br from-zinc-200 to-zinc-50" />
              <div className="border-t border-border/60 p-3 text-sm font-semibold text-zinc-900">
                {t}
              </div>
            </div>
          ))}
        </section>

        {/* CHAMPIONS BAND */}
        <section className="mt-6 overflow-hidden rounded-xl border border-border/60 bg-white shadow-sm">
          <div className="bg-[#b91c1c] px-4 py-3 text-center text-sm font-extrabold uppercase tracking-wide text-white">
            Get to Know Our Champions!
          </div>
          <div className="aspect-[16/7] bg-gradient-to-r from-[#111827] via-[#b91c1c] to-[#f59e0b]" />
        </section>

        {/* LARGE GALLERY GRID */}
        <section className="mt-4 overflow-hidden rounded-xl border border-border/60 bg-white shadow-sm">
          <div className="grid grid-cols-3 gap-2 p-3 sm:grid-cols-4 lg:grid-cols-6">
            {gallery.map((g) => (
              <div
                key={g.id}
                className="relative overflow-hidden rounded-lg border border-border/60 bg-white"
              >
                <div className="aspect-square bg-gradient-to-br from-zinc-100 to-zinc-300" />
                <div className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                  {g.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-6 overflow-hidden rounded-xl border border-border/60 bg-zinc-950 text-zinc-200 shadow-sm">
          <div className="grid gap-6 px-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="text-sm font-bold">School</div>
              <div className="mt-2 space-y-2 text-xs text-zinc-300">
                <div className="h-3 w-40 rounded bg-zinc-800" />
                <div className="h-3 w-36 rounded bg-zinc-800" />
                <div className="h-3 w-44 rounded bg-zinc-800" />
              </div>
            </div>
            {["Quick Links", "Programs", "Contact"].map((h) => (
              <div key={h}>
                <div className="text-sm font-bold">{h}</div>
                <div className="mt-2 space-y-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-3 w-36 rounded bg-zinc-800"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-zinc-800 px-5 py-4 text-center text-xs text-zinc-400">
            © {new Date().getFullYear()} School Website • Dummy UI layout
          </div>
        </footer>
      </main>
    </div>
  );
}
