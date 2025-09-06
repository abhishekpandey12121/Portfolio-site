/*
NextGen WebWorks - Single-file React landing page (TailwindCSS)

How to use:
1. Paste this file into a Next.js project page (e.g. app/page.jsx or pages/index.jsx).
2. Ensure Tailwind CSS is configured in the project.
3. Replace FORM_ENDPOINT with your Formspree/endpoint or wire up an API route.
4. Replace logo with your actual logo image.
5. Deploy to Vercel or Netlify.

This component is production-ready for small agencies and includes:
- Hero with CTA
- Services cards
- Pricing cards
- Contact form (POST placeholder)
- PayPal checkout integration
- Footer
*/

import React from 'react';

const FORM_ENDPOINT = '/api/contact'; // replace with Formspree or your endpoint

export default function NextGenLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-slate-900 to-indigo-900 text-slate-100 antialiased">
      <header className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.jpeg" alt="NextGen WebWorks Logo" className="w-12 h-12 rounded-full" />
          <div>
            <h1 className="font-extrabold tracking-tight text-xl">NextGen WebWorks</h1>
            <p className="text-xs text-slate-400">Web • SEO • Automation • Branding</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 text-slate-300">
          <a className="hover:text-white" href="#services">Services</a>
          <a className="hover:text-white" href="#pricing">Pricing</a>
          <a className="hover:text-white" href="#contact">Contact</a>
        </nav>
        <button className="hidden md:inline-block bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-900 px-4 py-2 rounded-lg font-semibold">Get a Free Growth Plan</button>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-6 pb-20">
        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">Next-Gen Websites. <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-indigo-300">Smarter SEO.</span> Automated Growth.</h2>
            <p className="mt-6 text-slate-300 max-w-xl">We build fast, beautiful websites, boost search rankings, and automate repetitive tasks — so your business grows while you sleep.</p>

            <div className="mt-8 flex gap-4">
              <a href="#contact" className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-900 px-5 py-3 rounded-lg font-semibold">🚀 Get a Free Growth Plan</a>
              <a href="#pricing" className="inline-flex items-center gap-2 border border-slate-700 px-4 py-3 rounded-lg text-slate-300">View Pricing</a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-slate-800/40 p-4 rounded-lg">
                <p className="text-xs text-slate-400">Fast delivery</p>
                <p className="font-semibold">Launch in 7 days</p>
              </div>
              <div className="bg-slate-800/40 p-4 rounded-lg">
                <p className="text-xs text-slate-400">Results focused</p>
                <p className="font-semibold">SEO-ready sites</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-indigo-800 to-slate-900 rounded-2xl p-6 shadow-2xl">
              <div className="bg-gradient-to-br from-slate-800/40 to-transparent rounded-xl p-6">
                <div className="h-56 md:h-72 bg-gradient-to-br from-slate-700/30 to-transparent rounded-lg flex items-center justify-center">
                  <svg width="220" height="120" viewBox="0 0 220 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="216" height="116" rx="12" stroke="#334155" strokeWidth="3"/>
                    <circle cx="48" cy="48" r="20" fill="#06b6d4"/>
                    <rect x="84" y="30" width="110" height="8" rx="4" fill="#94a3b8"/>
                    <rect x="84" y="48" width="80" height="8" rx="4" fill="#94a3b8"/>
                    <rect x="84" y="66" width="60" height="8" rx="4" fill="#94a3b8"/>
                  </svg>
                </div>
                <p className="mt-4 text-slate-300">Sample site mockup — modern, fast, and SEO-friendly. Replace this with client screenshots.</p>
              </div>
            </div>

            <div className="absolute -right-6 -bottom-10 transform rotate-6 bg-gradient-to-r from-cyan-400 to-violet-500 p-4 rounded-xl shadow-2xl">
              <p className="font-bold text-slate-900">Starter</p>
              <p className="text-xs text-slate-800">1 page + SEO</p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mt-20">
          <h3 className="text-3xl font-extrabold">Core Services</h3>
          <p className="text-slate-400 mt-3 max-w-2xl">Everything you need to dominate your market and automate your success.</p>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-gradient-to-b from-slate-800/30 to-transparent border border-slate-700">
              <div className="w-12 h-12 rounded-md bg-gradient-to-r from-purple-500 to-cyan-400 flex items-center justify-center text-slate-900 font-bold">W</div>
              <h4 className="mt-4 font-semibold text-xl">Website Design & Development</h4>
              <p className="mt-2 text-slate-400">Stunning, mobile-ready, future-proof websites that convert visitors into customers.</p>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-b from-slate-800/30 to-transparent border border-slate-700">
              <div className="w-12 h-12 rounded-md bg-gradient-to-r from-cyan-400 to-indigo-400 flex items-center justify-center text-slate-900 font-bold">S</div>
              <h4 className="mt-4 font-semibold text-xl">SEO & Growth</h4>
              <p className="mt-2 text-slate-400">Strategic SEO that drives targeted traffic and increases your online visibility with measurable results.</p>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-b from-slate-800/30 to-transparent border border-slate-700">
              <div className="w-12 h-12 rounded-md bg-gradient-to-r from-emerald-400 to-green-400 flex items-center justify-center text-slate-900 font-bold">A</div>
              <h4 className="mt-4 font-semibold text-xl">Automation Solutions</h4>
              <p className="mt-2 text-slate-400">Save hours with smart workflows, AI, and integrations that handle repetitive tasks for you.</p>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mt-20">
          <h3 className="text-3xl font-extrabold">Pricing</h3>
          <p className="text-slate-400 mt-3 max-w-2xl">Transparent packages for fast results.</p>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-gradient-to-b from-slate-800/20 to-transparent border border-slate-700">
              <h4 className="font-semibold text-xl">Starter</h4>
              <p className="mt-2 text-slate-400">1-page site + basic SEO</p>
              <div className="mt-4 font-bold text-2xl">$399</div>
              <ul className="mt-4 text-slate-400 space-y-2 text-sm">
                <li>Logo concepts (3)</li>
                <li>1-page website</li>
                <li>10 keyword research</li>
              </ul>
              <form action="https://www.paypal.com/bizsignup/" method="get">
                <button type="submit" className="mt-6 inline-block bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-900 px-4 py-2 rounded-lg font-semibold">Choose Starter</button>
              </form>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-b from-slate-800/20 to-transparent border border-slate-700">
              <h4 className="font-semibold text-xl">Growth</h4>
              <p className="mt-2 text-slate-400">5-page site + on-page SEO + automation</p>
              <div className="mt-4 font-bold text-2xl">$899</div>
              <ul className="mt-4 text-slate-400 space-y-2 text-sm">
                <li>Unlimited logo revisions</li>
                <li>5-page website</li>
                <li>SEO + basic automation</li>
              </ul>
              <form action="https://paypal.me/AbhiP690" method="get">
                <button type="submit" className="mt-6 inline-block bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-900 px-4 py-2 rounded-lg font-semibold">Choose Growth</button>
              </form>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-b from-slate-800/20 to-transparent border border-slate-700">
              <h4 className="font-semibold text-xl">Premium</h4>
              <p className="mt-2 text-slate-400">Full website + SEO content + automation funnel</p>
              <div className="mt-4 font-bold text-2xl">$1,499</div>
              <ul className="mt-4 text-slate-400 space-y-2 text-sm">
                <li>Brand kit + logo</li>
                <li>Up to 10 pages</li>
                <li>3 SEO blogs + automation funnel</li>
              </ul>
              <form action="https://paypal.me/AbhiP690" method="get">
                <button type="submit" className="mt-6 inline-block bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-900 px-4 py-2 rounded-lg font-semibold">Choose Premium</button>
              </form>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-20">
          <h3 className="text-3xl font-extrabold">Ready to scale your business?</h3>
          <p className="text-slate-400 mt-3 max-w-2xl">Let's discuss how we can transform your digital presence and automate your growth. Get your free consultation today.</p>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <form action={FORM_ENDPOINT} method="POST" className="bg-slate-800/30 p-6 rounded-xl border border-slate-700">
              <div className="grid grid-cols-1 gap-4">
                <input name="name" placeholder="Your Name" required className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700" />
                <input name="email" type="email" placeholder="Your Email" required className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700" />
                <input name="company" placeholder="Your Business/Company" className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700" />
                <select name="service" className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700">
                  <option value="website">Website</option>
                  <option value="seo">SEO</option>
                  <option value="automation">Automation</option>
                  <option value="brand">Branding</option>
                </select>
                <textarea name="message" placeholder="Tell us about your goals" className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700 h-28" />
                <button type="submit" className="mt-2 bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-900 px-4 py-3 rounded-lg font-semibold">🚀 Get Started Today</button>
              </div>
            </form>

            <div className="p-6 rounded-xl border border-slate-700 bg-gradient-to-b from-slate-800/30 to-transparent">
              <h4 className="font-semibold text-xl">Why working with us works</h4>
              <ul className="mt-4 text-slate-400 space-y-3">
                <li>Fast turnarounds — launch in as little as 7 days.</li>
                <li>AI-assisted workflows to save time and cost.</li>
                <li>Clear pricing and milestones.</li>
                <li>Support during the first 30 days.</li>
              </ul>

              <div className="mt-6">
                <p className="text-slate-400">Need something custom? We offer tailored plans for higher-scale projects.</p>
                <a href="#" className="mt-4 inline-block text-cyan-300">Book a call</a>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="border-t border-slate-800/40 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-semibold">NextGen WebWorks</p>
            <p className="text-xs text-slate-400">© {new Date().getFullYear()} NextGen WebWorks — All rights reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
