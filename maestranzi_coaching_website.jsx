import React from "react";
import { Mail, Phone, Instagram, Linkedin, Twitter } from "lucide-react";

export default function MaestranziCoachingSite() {
  const accent = "#00FF4C"; // electric green

  const services = [
    {
      title: "1-to-1 Coaching",
      desc: "Individual sessions focused on technical ability, first touch, dribbling and decision-making under pressure.",
    },
    {
      title: "Small-Group Sessions",
      desc: "Small groups (2-4) emphasizing game situations, combination play, and competitive drills.",
    },
    {
      title: "Player Development Plan",
      desc: "Short-term training plans and ongoing development guidance to track progress and reach goals.",
    },
  ];

  const posts = [
    {
      title: "3 Drills to Improve Your First Touch",
      excerpt: "Simple drills you can do in 10 minutes to control the game from the moment the ball arrives.",
    },
    {
      title: "How to Build a Pre-Session Warmup",
      excerpt: "A practical warmup that prepares your body and mind for focused technical training.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      <style>{` .accent { color: ${accent}; } .bg-accent { background-color: ${accent}; } .ring-accent:focus { box-shadow: 0 0 0 3px rgba(0,255,76,0.18); } `}</style>

      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            <svg width="56" height="56" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <rect width="120" height="120" rx="20" fill="#0F1722" />
              <g transform="translate(18,18)">
                <circle cx="42" cy="42" r="42" fill="white" fillOpacity="0" />
                <path d="M10 55 L24 18 L38 55" stroke={accent} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M46 18 L70 18 L58 50" stroke={accent} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 74 L80 74" stroke={accent} strokeWidth="6" strokeLinecap="round" />
              </g>
            </svg>
            <div>
              <div className="font-extrabold text-lg tracking-wide" style={{ letterSpacing: "0.06em" }}>MAESTRANZI COACHING</div>
              <div className="text-sm text-gray-500">Tahlequah • NSU Campus</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:opacity-80">About</a>
            <a href="#services" className="hover:opacity-80">Services</a>
            <a href="#posts" className="hover:opacity-80">Posts</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
            <a href="#contact" className="ml-2 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-black font-semibold">Contact Thomas</a>
          </nav>

          {/* mobile menu placeholder */}
          <div className="md:hidden text-gray-700">☰</div>
        </div>
      </header>

      <main id="home">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Sharpen Your Touch. Elevate Your Game.</h1>
              <p className="mt-4 text-gray-700 text-lg">Personalized 1-to-1 and small-group coaching on the NSU campus in Tahlequah — technical training, game IQ, and confident performance.</p>

              <div className="mt-8 flex gap-4">
                <a href="#contact" className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-accent text-black font-semibold">Contact Thomas</a>
                <a href="#services" className="inline-flex items-center gap-3 px-5 py-3 rounded-lg border border-gray-200">View Services</a>
              </div>

              <div className="mt-8">
                <h3 className="text-sm text-gray-500 uppercase tracking-wider">Quick wins</h3>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700">
                  <li className="p-3 border rounded-lg">Improve first touch in 2 weeks</li>
                  <li className="p-3 border rounded-lg">Better decision-making under pressure</li>
                  <li className="p-3 border rounded-lg">Custom weekly practice plan</li>
                  <li className="p-3 border rounded-lg">Trackable progress</li>
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-center">
              {/* Placeholder player image - replace with your own action photo */}
              <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-xl" style={{ border: `6px solid ${accent}` }}>
                <div className="aspect-[4/5] bg-gray-100 flex items-center justify-center">
                  <div className="text-center text-gray-400">Your action photo here (replace)</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="max-w-5xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold">About Thomas</h2>
              <p className="mt-4 text-gray-700">I'm Thomas Maestranzi — a dedicated coach focused on helping players take control of the ball, think faster, and play smarter. I bring a practical approach that blends technical repetition with realistic game scenarios so improvements stick.</p>

              <p className="mt-4 text-gray-700">I coach on the NSU campus in Tahlequah and work with players who want targeted attention, measurable progress, and mentorship to reach their next level.</p>

              <blockquote className="mt-6 border-l-4 pl-4 italic text-gray-600">"Training is where skill meets decision — I help players master both."</blockquote>
            </div>
            <div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">Experience: Club & college training</div>
                <div className="p-4 border rounded-lg">Age groups: youth through college</div>
                <div className="p-4 border rounded-lg">Approach: Technical + Tactical + Mindset</div>
                <div className="p-4 border rounded-lg">Location: NSU Campus, Tahlequah</div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="bg-gray-50 py-16">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl font-bold">Services</h2>
            <p className="mt-2 text-gray-600">Choose the right setup to match your goals — focused individual attention or competitive small groups.</p>

            <div className="mt-8 grid md:grid-cols-3 gap-6">
              {services.map((s) => (
                <div key={s.title} className="p-6 bg-white border rounded-lg shadow-sm">
                  <h3 className="font-semibold text-lg">{s.title}</h3>
                  <p className="mt-3 text-gray-600">{s.desc}</p>
                  <div className="mt-6">
                    <a href="#contact" className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-accent text-black font-medium">Get Started</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Posts */}
        <section id="posts" className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold">Posts & Training Tips</h2>
          <p className="mt-2 text-gray-600">Short, practical posts to help you train smarter.</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {posts.map((p) => (
              <article key={p.title} className="p-5 border rounded-lg">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-2 text-gray-600">{p.excerpt}</p>
                <a className="mt-4 inline-block text-sm text-accent" href="#">Read more →</a>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-gray-900 text-white py-16">
          <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-start">
            <div>
              <h2 className="text-3xl font-bold">Contact</h2>
              <p className="mt-3 text-gray-200">Interested in private coaching or group sessions? Reach out and let's set up a session.</p>

              <div className="mt-6 space-y-4">
                <a href="mailto:you@yourdomain.com" className="flex items-center gap-3">
                  <Mail />
                  <span>you@yourdomain.com</span>
                </a>

                <a href="tel:+15555555555" className="flex items-center gap-3">
                  <Phone />
                  <span>+1 (555) 555-5555</span>
                </a>

                <div className="flex items-center gap-4 mt-4">
                  {/* Replace links with your real social profiles */}
                  <a href="#" aria-label="Instagram" className="p-2 rounded-md bg-white/5 hover:bg-white/10"><Instagram /></a>
                  <a href="#" aria-label="Twitter" className="p-2 rounded-md bg-white/5 hover:bg-white/10"><Twitter /></a>
                  <a href="#" aria-label="LinkedIn" className="p-2 rounded-md bg-white/5 hover:bg-white/10"><Linkedin /></a>
                </div>

                <p className="mt-4 text-gray-400 text-sm">Location: Tahlequah — training on the NSU campus</p>

              </div>
            </div>

            <div>
              <div className="p-6 bg-white text-gray-900 rounded-lg">
                <h3 className="font-semibold">Quick contact</h3>
                <p className="mt-2 text-sm text-gray-700">Prefer emailing? Send a message to start the conversation — I typically reply within 24-48 hours.</p>

                <div className="mt-4 space-y-3">
                  <div>
                    <label className="block text-sm text-gray-600">Name</label>
                    <input className="mt-1 w-full rounded-md border-gray-200 p-2" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600">Email</label>
                    <input className="mt-1 w-full rounded-md border-gray-200 p-2" placeholder="you@email.com" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600">Message</label>
                    <textarea className="mt-1 w-full rounded-md border-gray-200 p-2" rows={4} placeholder="Tell me about your goals..." />
                  </div>
                  <div className="text-right">
                    <button className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-accent text-black font-medium">Send message</button>
                  </div>
                </div>

                <p className="mt-4 text-xs text-gray-500">Note: this contact UI is static — connect it to your preferred email/CRM or use the mailto link above.</p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-600">© {new Date().getFullYear()} Maestranzi Coaching — Tahlequah, OK</div>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <a href="#contact">Contact</a>
            <a href="#posts">Posts</a>
            <a href="#" className="ml-4">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
