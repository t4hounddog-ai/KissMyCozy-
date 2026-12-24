import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Gift, Instagram, Mail, PartyPopper, Youtube } from "lucide-react";
import heroBg from "@/assets/granny-hero.png";
import logo from "@/assets/grannys-route-logo.png";
import rangerSquadCover from "@/assets/ranger-squad-cover.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      {
        title:
          "Granny's Route — RV Travel for Grandparents: Low-Bridge Navigation, Books & Apps",
      },
      {
        name: "description",
        content:
          "Granny's Route & CO helps solo travelers, grandparents, and survivalists camp and travel the RV way with peace of mind: Navigation with BridgeSafe low-bridge warnings and free overnight stops, The $5 Ranger Squad camping books teaching grandkids money with the 5 Jars, and Cozy the Pomapoo at Kiss My Cozy.",
      },
      {
        property: "og:title",
        content:
          "Granny's Route — RV Travel for Grandparents: Low-Bridge Navigation, Books & Apps",
      },
      {
        property: "og:description",
        content:
          "Granny's Route & CO helps solo travelers, grandparents, and survivalists camp and travel the RV way with peace of mind: Navigation with BridgeSafe low-bridge warnings and free overnight stops, The $5 Ranger Squad camping books teaching grandkids money with the 5 Jars, and Cozy the Pomapoo at Kiss My Cozy.",
      },
    ],
  }),
});

function GiftForm({ giftName, buttonText, formId }: { giftName: string; buttonText: string; formId: string }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <p className="text-sm text-foreground leading-relaxed">
        <PartyPopper className="inline w-4 h-4 mr-1 text-accent" aria-hidden="true" />
        Thank you! You&rsquo;re on the list &mdash; watch your inbox for your gift. Want all ten adventures?{" "}
        <a href="https://payhip.com/b/E5Wl3" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent transition">
          Get the complete collection on Payhip
        </a>
        .
      </p>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        try {
          await fetch(`https://app.kit.com/forms/${formId}/subscriptions`, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({ email_address: email.trim(), utf8: "✓" }),
          });
        } catch {
          // Kit still receives most submissions; the thank-you state follows either way.
        }
        setSent(true);
      }}
    >
      <label className="block text-xs text-muted-foreground mb-2 text-left" htmlFor={`gift-email-${giftName}`}>
        Your email address
      </label>
      <div className="flex flex-col sm:flex-row gap-2">
        <span className="flex items-center gap-2 flex-1 bg-background border border-border rounded-full px-4 py-2.5">
          <Mail className="w-4 h-4 text-muted-foreground shrink-0" aria-hidden="true" />
          <input
            id={`gift-email-${giftName}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground min-w-0"
          />
        </span>
        <button type="submit" className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition whitespace-nowrap">
          {buttonText}
        </button>
      </div>
    </form>
  );
}

function GiftForms() {
  return (
    <div className="grid md:grid-cols-2 gap-4 text-left">
      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-secondary text-accent mb-3">
          <Gift className="w-5 h-5" aria-hidden="true" />
        </span>
        <h3 className="font-display text-xl text-foreground mb-2">Cozy&rsquo;s 2027 Calendar &mdash; FREE</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Twelve months of Cozy&rsquo;s Hiding! puzzles &mdash; a new hidden-Cozy picture for every month of 2027, with a 5 Jars money tip on every page.
        </p>
        <GiftForm giftName="calendar" buttonText="SEND MY CALENDAR" formId="10252984" />
      </div>
      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-secondary text-accent mb-3">
          <Gift className="w-5 h-5" aria-hidden="true" />
        </span>
        <h3 className="font-display text-xl text-foreground mb-2">The $5 Ranger Squad, Book 1 (Route I) &mdash; FREE</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          The very first adventure, free. Meet Granny, Pappy, Xander, Addie &amp; Bear &mdash; and learn the 5 Jars around the campfire.
        </p>
        <GiftForm giftName="route1" buttonText="SEND MY BOOK" formId="10252664" />
      </div>
    </div>
  );
}

function Index() {
  return (
    <div
      className="min-h-screen text-foreground overflow-x-hidden bg-background bg-cover bg-center bg-fixed bg-no-repeat"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Nav */}
      <header className="absolute top-0 left-0 right-0 z-20 px-[5vw] sm:px-6 md:px-12 py-6 flex items-center justify-center gap-4">
        <span className="font-display italic text-[8vw] sm:text-4xl md:text-5xl text-primary tracking-tight leading-none whitespace-nowrap">
          Granny's Route
        </span>
      </header>


      {/* Hero */}
      <main>
      <section className="relative flex flex-col">
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/55 to-background/70" />



        <div className="relative z-10 px-[5vw] md:px-12 pt-[96px] max-w-3xl mx-auto text-center">
          <h1 className="sr-only">Granny's Route — RV Safety Tools and Travel Stories</h1>
          <p className="mt-[60pt] mb-8 text-lg md:text-xl font-semibold text-foreground/80">
            An adventure awaits — safe travels, warm fires, and memorable stories.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 w-full">
            <a
              href="#trails"
              className="inline-block whitespace-nowrap w-[90vw] sm:w-auto sm:max-w-full px-4 sm:px-11 md:px-14 py-3 sm:py-5 md:py-7 rounded-full bg-primary text-primary-foreground text-[4.5vw] sm:text-3xl md:text-5xl font-display italic font-medium hover:bg-accent transition shadow-lg shadow-accent/20 text-center"
            >
              Granny's App Family
            </a>
          </div>
          <div className="mt-5 flex items-center justify-center w-full">
            <a href="https://kissmycozy.com/free" className="inline-block whitespace-nowrap px-8 py-4 rounded-full bg-[#3b2416] text-[#fff7e8] text-lg font-bold hover:opacity-90 transition shadow-lg text-center">Get Route I FREE</a>
          </div>

        </div>

        <div className="relative z-10 mt-8 px-6 md:px-12 pb-6 flex flex-col items-center text-center gap-2">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">
            Est. by hand & by heart.
          </p>
        </div>
      </section>


      {/* Trails */}
      <section id="trails" className="px-6 md:px-12 pt-4 pb-10 md:pb-14 max-w-6xl mx-auto text-center">
        <div className="grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.3em] text-accent mb-2">Safer Travels:</p>
            <h2 className="font-display italic text-[0.96rem] md:text-[1.2rem] text-primary leading-tight">
              Tools  - Routing for Peace of Mind
            </h2>

          </div>
          <div className="md:col-span-8 grid sm:grid-cols-2 gap-4">
            {trails.map((t, i) => {
              const cardClass =
                "group block p-4 rounded-2xl bg-card border border-border hover:border-accent/40 transition text-center";
              const cardBody = (
                <>
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-xs text-muted-foreground">0{i + 1}</span>
                    <span className="text-xs text-accent">{t.distance}</span>
                  </div>
                  <h3 className="font-display text-2xl text-foreground mb-1">{t.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t.note}</p>
                </>
              );
              return t.href ? (
                <a key={t.name} href={t.href} className={cardClass}>
                  {cardBody}
                </a>
              ) : (
                <article key={t.name} className={cardClass}>
                  {cardBody}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stories CTA */}
      <section className="px-4 sm:px-6 md:px-12 pt-6 pb-4 max-w-3xl mx-auto text-center">
        <a
          href="#stories"
          className="inline-block px-8 sm:px-12 md:px-16 py-4 sm:py-6 md:py-8 rounded-full font-display italic text-2xl sm:text-4xl md:text-6xl text-foreground/70 hover:text-foreground transition"
        >
          Read our Stories →
        </a>
        <div className="mt-6 flex flex-col items-center gap-3">
          <div className="flex items-center justify-center gap-6">
            <img
              src={rangerSquadCover}
              alt="The $5 Ranger Squad book cover by Granny and Pappy Foor"
              className="w-28 md:w-36 rounded-md shadow-lg"
            />
            <span className="font-display italic text-accent text-xl md:text-3xl text-center">
              THE $5 RANGER SQUAD
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            available on{" "}
            <a
              href="https://payhip.com/b/E5Wl3"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-accent transition"
            >
              Payhip
            </a>
            {" "}&mdash; and Book 1 is free below.
          </p>
        </div>
      </section>

      {/* Free Gifts */}
      <section id="gifts" className="px-6 md:px-12 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Free Gifts</p>
          <h2 className="font-display italic text-2xl md:text-3xl text-primary mb-3">
            A little gift, from Granny &amp; Cozy
          </h2>
          <p className="text-sm text-muted-foreground mb-8">
            Two presents, no strings. Just tell us where to send them.
          </p>
          <GiftForms />
        </div>
      </section>

      {/* Crumb — Give Some */}
      <section className="px-6 md:px-12 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm text-left">
            <h2 className="font-display text-xl text-foreground mb-2">Crumb &mdash; a business that gives back</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Cozy, our Pomapoo puppy, wears a Crumb tag on her pink collar. If she ever wandered off, anyone who finds her can scan it and help her home &mdash; no app needed.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              When you sign up for Crumb through Cozy&rsquo;s link, <strong className="text-foreground">Crumb sends $10 to Animal Charity of Ohio</strong>. Your pup gets a way home, and a shelter dog gets help. That&rsquo;s a business worth supporting.
            </p>
            <p>
              <a href="https://crumb.pet/r/sheri-mestichelli-foor-t8il0e" target="_blank" rel="noopener noreferrer" className="inline-block px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition">
                Get Cozy&rsquo;s Crumb Link
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Stories */}
      <section id="stories" className="px-6 md:px-12 py-12 bg-secondary/60 backdrop-blur-sm">

        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent mb-4">A note from Granny</p>
          <blockquote className="font-display italic text-lg md:text-2xl text-foreground leading-relaxed text-center space-y-3">
            <p>
              I was the passenger while my loving, truck-driver husband, Terry, did all the driving. I realized how naive and vulnerable I was as a Solo RV traveler. I needed to reduce the stress! Be safe as possible! I researched safe travel, posts, blogs, etc.
            </p>
            <p>
              My head was filling with questions. Is my rig ready? Is my route safe for the RV? Are bridges an issue? Where can I stop free and safe?
            </p>
            <p>Finding answers was daunting with several dead-ends.</p>
            <p>
              The results are mobile ready, time saving, digital products like RVbridgesafe app and a grannysroute app for FREE OVERNIGHT STAYS!!!
            </p>
            <p>
              Love &amp; Prayers,
              <br />
              Granny Foor
            </p>
          </blockquote>
          <p className="mt-4 text-xs text-muted-foreground not-italic text-center">
            P.S. A paper map is a good backup plan!
          </p>
        </div>
      </section>

      {/* Journal / Join */}
      <section id="join" className="px-6 md:px-12 py-8 max-w-xl mx-auto text-center">
        <h2 className="font-display italic text-2xl md:text-3xl text-primary mb-3">
          Quick Links
        </h2>
        <ul className="flex flex-wrap justify-center gap-2">
          {quickLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-3 py-1 rounded-full bg-card border border-border text-xs text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          I may earn from qualifying purchases
        </p>

        <h3 className="font-display italic text-xl md:text-2xl text-primary mt-8 mb-3">
          Granny&rsquo;s RV Picks
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Gear that rides in Granny&rsquo;s RV &mdash; the real things I use on the road.
        </p>
        <ul className="flex flex-wrap justify-center gap-2">
          {rvPicks.map((p) => (
            <li key={p.label}>
              {p.href ? (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-3 py-1 rounded-full bg-card border border-border text-xs text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition"
                >
                  {p.label}
                </a>
              ) : (
                <span className="inline-block px-3 py-1 rounded-full bg-card border border-border text-xs text-foreground">
                  {p.label}
                </span>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          I may earn from qualifying purchases
        </p>

        <nav aria-label="Social media" className="mt-8 flex flex-wrap items-start justify-center gap-8">
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1.5 text-foreground hover:text-accent transition"
            >
              <Icon className="w-6 h-6" aria-hidden="true" />
              <span className="text-xs">{label}</span>
            </a>
          ))}
        </nav>
      </section>


      {/* Dedication */}
      <section id="dedication" className="px-6 md:px-12 py-12 md:py-16 bg-secondary/60 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Dedication</p>
          <div className="font-display italic text-lg md:text-2xl text-foreground leading-relaxed space-y-3 text-center">
            <p>To Terry —</p>
            <p>my truck-driver, my cowboy, my tender-hearted Pappy.</p>
            <p>You taught us that every mile is better with love and when you</p>
            <p>Save some, Fix some, Fun some, and Give some.</p>
            <p>Your Giving jar was never empty.</p>
            <p>We're keeping it full for you.</p>
            <p>For Xander, Addie, and Bear —</p>
            <p>the best Ranger Squad a Granny could ask for.</p>
            <p>Keep wandering safe.</p>
            <p>And for every grandparent and grandchild</p>
            <p>learning to pay it forward, one jar at a time.</p>
            <p>
              With love,
              <br />
              Granny Foor
            </p>
          </div>
        </div>
      </section>
      </main>







      <footer className="px-6 md:px-12 py-8 border-t border-border flex flex-col items-center gap-6 text-xs text-muted-foreground">
        <img src={logo} alt="Granny's Route logo" className="w-12 h-12 rounded-full" />
        <div className="flex flex-col items-center gap-1 text-sm text-foreground">
          <a href="https://grannysroute.org" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">grannysroute.org</a>
          <a href="mailto:grannysroute@gmail.com" className="hover:text-accent transition">grannysroute@gmail.com</a>
          <a href="/about/" className="hover:text-accent transition">About</a>
          <a href="/contact/" className="hover:text-accent transition">Contact</a>
          <a href="/privacy/" className="hover:text-accent transition">Privacy Policy</a>
          <a href="/support/" className="hover:text-accent transition">We Support Rescue</a>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 w-full pt-4">
          <span>© {new Date().getFullYear()} Granny's Route. Walk gently.</span>
          <span className="font-display italic text-accent">An adventure awaits.</span>
        </div>
      </footer>
    </div>
  );
}

type IconProps = { className?: string; "aria-hidden"?: boolean | "true" | "false" };

const PinterestIcon = ({ className, ...rest }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...rest}>
    <path d="M12 0a12 12 0 0 0-4.37 23.17c-.1-.94-.2-2.4.04-3.43.22-.93 1.4-5.94 1.4-5.94s-.36-.72-.36-1.78c0-1.67.97-2.92 2.18-2.92 1.03 0 1.52.77 1.52 1.7 0 1.03-.66 2.58-1 4.02-.29 1.2.6 2.18 1.78 2.18 2.14 0 3.78-2.26 3.78-5.51 0-2.88-2.07-4.9-5.02-4.9-3.42 0-5.43 2.57-5.43 5.22 0 1.03.4 2.14.9 2.75.1.12.11.22.08.34l-.33 1.36c-.05.22-.17.27-.4.16-1.5-.7-2.43-2.88-2.43-4.64 0-3.78 2.74-7.25 7.9-7.25 4.15 0 7.37 2.96 7.37 6.92 0 4.13-2.6 7.45-6.21 7.45-1.22 0-2.36-.63-2.75-1.38l-.75 2.85c-.27 1.04-1 2.35-1.49 3.15A12 12 0 1 0 12 0z" />
  </svg>
);

const TikTokIcon = ({ className, ...rest }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...rest}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.14V9.4a6.84 6.84 0 0 0-1-.07A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.79a8.16 8.16 0 0 0 4.77 1.52V6.85a4.85 4.85 0 0 1-1.84-.16z" />
  </svg>
);

const socialLinks: { label: string; href: string; Icon: React.ComponentType<IconProps> }[] = [
  { label: "Facebook", href: "https://facebook.com/grannysroute", Icon: Facebook },
  { label: "Instagram", href: "https://instagram.com/grannysroute", Icon: Instagram },
  { label: "YouTube", href: "https://youtube.com/@grannysroute", Icon: Youtube },
  { label: "Pinterest", href: "https://pinterest.com/grannysroute", Icon: PinterestIcon },
  { label: "TikTok", href: "https://tiktok.com/@grannysroute", Icon: TikTokIcon },
];

const quickLinks: { label: string; href: string }[] = [
  { label: "The $5 Ranger Squad — The Book", href: "https://grannysroute.org/book/" },
  { label: "Kiss My Cozy", href: "https://kissmycozy.com" },
  { label: "Cozy's Walmart Picks", href: "https://walmrt.us/4APTelS" },
  { label: "Granny's Amazon Shop", href: "https://www.amazon.com/shop/influencer-45f60d38" },
];

const rvPicks: { label: string; href?: string }[] = [
  {
    label: "VEVOR 8kW Diesel Heater",
    href: "https://www.vevor.com/diesel-heater-c_10321/vevor-diesel-air-heater-12v-24v-8kw-bluetooth-app-remote-control-for-vehicles-p_010692097003",
  },
  {
    label: "ALLPOWERS S2000 Solar Generator Kit — with 400W Solar Panel",
    href: "https://walmrt.us/4APTelS",
  },
  { label: "Solar-to-XT60 Charge Cable", href: "https://walmrt.us/4APTelS" },
  { label: "Portable Water Distiller" },
  {
    label: "Polar Fleece RV Dinette Cushion Covers",
    href: "https://walmrt.us/4APTelS",
  },
];

const trails: { name: string; distance: string; note: string; href?: string }[] = [
  { name: "GrannysRoute", distance: "", note: "The safety-first navigational companion." },
  { name: "Granny's RV Garage", distance: "", note: "Safety begins with our rig. Maintenance tracker and receipt storage.", href: "https://muse.ai/s/granny-s-rv-garage-zs6xcxdxsxoxxxbaxf/wFW57E64iUVxG0rKG8lzdXNkrOzzAvWT6W4duhBWkyo" },
  { name: "RVBridgesafe", distance: "", note: "Checks for bridge heights for safest route." },
  { name: "Granny's RV Pre-trip Check", distance: "", note: "Pack up! Be road ready.", href: "https://grannysroute.org/pre-trip/" },
  { name: "Granny's Solar Weekend Power Check", distance: "", note: "Will I have enough power?", href: "https://grannysroute.org/power-check/" },
];

