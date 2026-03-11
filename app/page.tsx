export default function DadflixBirthdaySite() {
  const heroImage = "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=1600&q=80";

  const trendingMessages = [
    { title: "From Mum", subtitle: "A message full of love", thumb: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80" },
    { title: "From Family", subtitle: "Memories through the years", thumb: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80" },
    { title: "From Friends", subtitle: "Funny stories and wishes", thumb: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80" },
    { title: "From Me", subtitle: "Why I'm proud of you", thumb: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80" },
  ];

  const greatestHits = [
    "Childhood Years",
    "Wedding Day",
    "Family Holidays",
    "Best Dad Moments",
    "Cricket & BBQ Era",
    "48 Years of Greatness",
  ];

  const timeline = [
    { year: "1978", text: "Born and already iconic." },
    { year: "1990s", text: "Big dreams, big energy, big heart." },
    { year: "2000s", text: "Built a family and a life full of love." },
    { year: "2010s", text: "Created unforgettable family memories." },
    { year: "2026", text: "48 legendary years worth celebrating." },
  ];

  const topPicks = [
    { title: "Favourite Movie", detail: "Add his favourite film trailer or streaming link here" },
    { title: "Dad Playlist", detail: "Embed his favourite songs from Spotify or YouTube" },
    { title: "Family Messages", detail: "Add WhatsApp or recorded birthday videos" },
    { title: "Memory Gallery", detail: "Photos from childhood to now" },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <section
        className="relative min-h-[80vh] bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(to right, rgba(0,0,0,.9), rgba(0,0,0,.45), rgba(0,0,0,.8)), url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/30" />

        <header className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12">
          <div className="text-3xl font-extrabold tracking-tight text-red-600">DADFLIX</div>
          <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
            48th Birthday Special
          </div>
        </header>

        <div className="relative z-10 flex min-h-[65vh] items-center px-6 pb-16 md:px-12">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center rounded-full bg-red-600/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
              New Release
            </div>
            <h1 className="text-5xl font-black leading-none md:text-7xl">48 Years of Dad</h1>
            <p className="mt-5 max-w-xl text-base text-white/85 md:text-lg">
              A birthday tribute filled with love, video messages, favourite memories, classic moments,
              and the story of an amazing dad.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button className="rounded-md bg-white px-6 py-3 text-base font-semibold text-black transition hover:scale-[1.02]">
                ▶ Play Birthday Message
              </button>
              <button className="rounded-md bg-white/20 px-6 py-3 text-base font-semibold backdrop-blur transition hover:bg-white/30">
                ＋ My List
              </button>
            </div>
            <div className="mt-6 text-sm text-white/70">Family • Memories • Videos • Timeline • Love</div>
          </div>
        </div>
      </section>

      <main className="-mt-8 space-y-10 pb-16">
        <Row title="Trending Memories">
          {trendingMessages.map((item) => (
            <Card key={item.title} title={item.title} subtitle={item.subtitle} thumb={item.thumb} />
          ))}
        </Row>

        <Row title="Dad's Greatest Hits">
          {greatestHits.map((item, i) => (
            <SimpleCard key={item} label={item} number={i + 1} />
          ))}
        </Row>

        <section className="px-6 md:px-12">
          <h2 className="mb-4 text-2xl font-bold">The Story of Dad</h2>
          <div className="grid gap-4 md:grid-cols-5">
            {timeline.map((item) => (
              <div key={item.year} className="rounded-2xl border border-white/10 bg-zinc-900 p-5 shadow-xl">
                <div className="text-lg font-bold text-red-500">{item.year}</div>
                <p className="mt-2 text-sm leading-6 text-white/80">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="grid gap-6 rounded-3xl border border-white/10 bg-zinc-900/80 p-6 md:grid-cols-2 md:p-8">
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.25em] text-red-500">Featured Note</div>
              <h2 className="mt-3 text-3xl font-bold">A Message From Me</h2>
              <p className="mt-4 text-base leading-7 text-white/80">
                Dad, thank you for every sacrifice, every lesson, every laugh, and every moment you have
                given our family. I am so proud of you and so grateful for everything you do. This page is
                just a small way of showing how much you mean to us.
              </p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-red-700 via-red-600 to-red-900 p-6 shadow-2xl">
              <div className="text-sm uppercase tracking-[0.25em] text-white/80">Top 10 Dad Traits</div>
              <ul className="mt-4 space-y-3 text-sm text-white/95">
                <li>• Always there for the family</li>
                <li>• Gives the best advice</li>
                <li>• Quietly works hard for everyone</li>
                <li>• Funny without even trying</li>
                <li>• Makes ordinary moments special</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="px-6 md:px-12">
          <h2 className="mb-4 text-2xl font-bold">Top Picks For Dad</h2>
          <div className="grid gap-4 md:grid-cols-4">
            {topPicks.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-zinc-900 p-5 transition hover:-translate-y-1 hover:border-white/20">
                <div className="text-lg font-semibold">{item.title}</div>
                <p className="mt-2 text-sm leading-6 text-white/70">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function Row({ title, children }) {
  return (
    <section className="px-6 md:px-12">
      <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-6">{children}</div>
    </section>
  );
}

function Card({ title, subtitle, thumb }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-xl transition duration-300 hover:z-10 hover:scale-105 hover:border-white/20">
      <div className="h-44 bg-cover bg-center" style={{ backgroundImage: `url(${thumb})` }} />
      <div className="p-4">
        <div className="text-base font-semibold">{title}</div>
        <div className="mt-1 text-sm text-white/65">{subtitle}</div>
      </div>
    </div>
  );
}

function SimpleCard({ label, number }) {
  return (
    <div className="flex h-44 items-end rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-800 to-zinc-950 p-4 shadow-xl transition hover:scale-105 hover:border-white/20">
      <div>
        <div className="text-4xl font-black text-white/15">{number}</div>
        <div className="mt-2 text-base font-semibold">{label}</div>
      </div>
    </div>
  );
}
