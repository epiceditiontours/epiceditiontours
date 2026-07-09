"use client";

import { useEffect, useState } from "react";
import type { StaticImageData } from "next/image";
import {
  Phone, MessageCircle, MapPin, Mail, Clock, Star, Users, Heart,
  Wallet, Bus, ShieldCheck, Award, Menu, X, ChevronRight, Send, Quote
} from "lucide-react";

import heroCoorg from "@/assets/hero-coorg.jpg";
import heroMysore from "@/assets/hero-mysore.jpg";
import heroChamunditemple from "@/assets/hero-chamunditemple.jpg";
import heroGolden from "@/assets/hero-golden.png";
import heroGrs from "@/assets/hero-grs.jpg";
import heroWonderla from "@/assets/hero-wonderla.jpg";
import heroRamoji from "@/assets/hero-ramoji.jpg";
import heroMunnar from "@/assets/hero-munnar.jpeg";
import hero1 from "@/assets/hero-1.jpeg";
import hero2 from "@/assets/hero-2.jpeg";
import hero3 from "@/assets/hero-3.jpeg";
import hero4 from "@/assets/hero-4.jpeg";
import hero5 from "@/assets/hero-5.jpeg";
import hero6 from "@/assets/hero-6.jpeg";
import hero7 from "@/assets/hero-7.jpeg";
import hero8 from "@/assets/hero-8.jpeg";
import hero9 from "@/assets/hero-9.jpeg";
import hero10 from "@/assets/hero-10.jpeg";
import hero11 from "@/assets/hero-11.jpeg";
import hero12 from "@/assets/hero-12.jpeg";
import hero13 from "@/assets/hero-13.jpeg";
import hero14 from "@/assets/hero-14.jpeg";
import hero15 from "@/assets/hero-15.jpeg";
import hero16 from "@/assets/hero-16.jpeg";
import hero17 from "@/assets/hero-17.jpeg";
import hero18 from "@/assets/hero-18.jpeg";
import hero19 from "@/assets/hero-19.jpeg";
import hero20 from "@/assets/hero-20.jpeg";
import logoramjoji from "@/assets/logo-ramoji.png";
import logowonderla from "@/assets/logo-wonderla.png";
import logogrs from "@/assets/logo-grs.png";




const PHONE = "+91 81478 68228";
const PHONE_TEL = "+918147868228";
const WA = "https://wa.me/918147868228";

const getImageSrc = (image: StaticImageData | string) => (typeof image === "string" ? image : image.src);

const slides = [
  { img: heroCoorg, title: "Comfortable Group Travel", sub: "AC buses ● Friendly tour managers" },
  { img: heroMysore, title: "Comfortable Group Travel", sub: "AC buses ● Friendly tour managers" },
  { img: heroMunnar, title: "Comfortable Group Travel", sub: "AC buses ● Friendly tour managers" },
  { img: heroChamunditemple, title: "Comfortable Group Travel", sub: "AC buses ● Friendly tour managers" },
  { img: heroGolden, title: "Comfortable Group Travel", sub: "AC buses ● Friendly tour managers" },
];

const partnerLogos = [
  { name: "Ramoji Film City", img: logoramjoji, alt: "Ramoji Film City logo" },
  { name: "Wonderla", img: logowonderla, alt: "Wonderla logo" },
  { name: "GRS Fantasy Park", img: logogrs, alt: "GRS Fantasy Park logo" },
];

const nav = ["Home", "Packages", "Reviews", "Gallery", "Contact"];

const packages = [
  {
    name: "3-Day Package: Mysore + GRS + Madikeri Coorg",
    img: heroCoorg,
    days: "3 Days / 2 Nights",
    highlights: [
      "Chamundi Hills",
      "Mysore Palace",
      "Srirangapatna or Mysore Zoo",
      "KRS Dam",
      "Omkareshwar Temple",
      "Arangi Elephant Camp",
      "Golden Temple",
      "Raja Seat",
      "Abbey Falls",
      "GRS Fantasy Park",
    ],
    tag: "Most Booked",
    price: "Rs 7,000 per head",
  },

  {
    name: "3-Day Package: Hyderabad",
    img: heroRamoji,
    days: "3 Days / 2 Nights",
    highlights: [
      "Ramoji Film City",
      "Wonderla",
      "Birla Mandir",
      "Charminar",
      "Salar Jung Museum",
      "Lumbini Park",
    ],
    tag: "Most Booked",
    price: "Rs 12,000 per head",
  },

  {
    name: "3-Day Package: Kerala(Kochi,Munnar, Alappuzha)",
    img: heroMunnar,
    days: "3 Days / 2 Nights",
    highlights: [
      "Cheeyappara Waterfalls",
      "Valara View Point and Waterfalls",
      "Munnar Rose Garden",
      "Mattupetty Dam",
      "Eravikulam National Park",
      "Alappuzha Light House",
      "Chocolate Factory",
      "Kerala Folklore Museum",
      "Mattancherry Palace",
      "Marine drive kochi",
    ],
    tag: "",
    price: "Rs 12,000 per head",
  },

  {
    name: "2-Day Package: Mysore Heritage & GRS",
    img: heroMysore,
    days: "2 Days / 1 Night",
    highlights: [
      "Srirangapatna Ranganatha Swamy Temple",
      "Tippu Summer Palace",
      "Payana Car Museum",
      "Brindavana Gardens",
      "Mysore Palace",
      "Chamundi Hills",
      "GRS Fantasy Park",
    ],

    price: " Rs 5,500 per head",
  },
  {
    name: "2-Day Package: Madikeri & GRS Explorer",
    img: heroGrs,
    days: "2 Days / 1 Night",
    highlights: [
      "Madikeri",
      "Golden Temple",
      "Nisargadhama",
      "Haragni Elephant Camp",
      "St. Philomina Church",
      "GRS Fantasy Park",
      "Snow Park",
    ],

    price: "Rs 4,500 per head ",
  },
  {
    name: "2-Day Package: Mysore Local & GRS Fantasy Park",
    img: heroChamunditemple,
    days: "2 Days / 1 Night",
    highlights: [
      "Chamundi Hills",
      "Mysore Palace",
      "Srirangapatna or Mysore Zoo",
      "KRS Dam",
      "GRS Fantasy Park",
    ],

    price: " Rs 4,000 per head",
  },


  {
    name: "2-Day Package: Madikeri & GRS Fantasy Park",
    img: heroGolden,
    days: "2 Days / 1 Night",
    highlights: [
      "Golden Temple",
      "Curvy Nisargadhama",
      "Arangi Dam",
      "Arangi Elephant Camp",
      "GRS Fantasy Park",
    ],

    price: "Rs 7,000 per head",
  },
  {
    name: "2-Day Package: Mysore & Wonderla",
    img: heroWonderla,
    days: "2 Days / 1 Night",
    highlights: [
      "Chamundi Hills",
      "Mysore Palace",
      "Mysore Zoo or Srirangapatna",
      "KRS Dam",
      "Wonderla Amusement Park",
    ],

    price: "Rs 7,000 per head",
  },

];

const why = [
  { icon: ShieldCheck, title: "Trusted Local Company", desc: "Proudly serving Students and families from Dharwad & across Karnataka." },
  { icon: Wallet, title: "Affordable Pricing", desc: "Honest rates, No hidden charges. " },
  { icon: Heart, title: "Family Friendly Tours", desc: "Safe, comfortable trips designed for kids and seniors." },

  { icon: Award, title: "School Friendly Tours", desc: "Safe, comfortable trips designed for Students." },
  { icon: Users, title: "Experienced Tour Managers", desc: "Kannada, Hindi & English speaking guides on every tour." },
  { icon: Bus, title: "Comfortable Travel", desc: "AC, NON-AC, Sleeper, Semi-Sleeper." }
];

const reviews = [
  { name: "Sunil Balmi", city: "Dharwad", text: "We were experienced the best travelling through epic edition tours I would suggest every one to try once, you can have a best travel experience with the less cost and can cover many places, they provide good hygiene hotel and homestay facility overall awesome experience", rating: 5 },
  { name: "Mohan Daginadar", city: "Dharwad", text: "To make the trip memorable, seek unique cultural experiences and local interactions.", rating: 5 },
  { name: "Chethangowda S", city: "Davangere", text: "We experienced excellent tour arrangement from epic, that to in convenient budget friendly staff and comfortable bus and nice hotel with good ambience I suggest everyone to go for it.", rating: 5 },
  { name: "Salman Shaikh", city: "Mysore", text: "Best tour operators and guys are very good and very loyal , Try  epic edition tours ", rating: 5 },
  { name: "Preetam Shetty", city: "Dharwad", text: "Professional service , Hygienic hotel gathered good memories from Epic Edition Tours I highly recommend", rating: 5 },
  { name: "Rarija Nayak", city: "Dharwad", text: "Good service and got out most care for all of us.Thank you Epic Edition tours.", rating: 5 },
];

const gallery = [hero1, hero2, hero3, hero4, hero5, hero6, hero7, hero8, hero9, hero10, hero11, hero12, hero13, hero14, hero15, hero16, hero17, hero18, hero19, hero20];

const trustedSchools = [
  "KE Board CBSE School, Malamaddi, Dharwad",
  "KE Board High School, Dharwad",
  "Karnataka English Medium School, Kelageri, Dharwad",
  "KNK Girls High School, Dharwad",
  "Jayadevi Tayamma School, Dharwad",
  "Karnataka English Medium School, Kille, Dharwad",
  "Manjunath English Medium School, Dharwad",
  "Arjuna PU College, Dharwad",
  "Lilavati Charantimath School, Dharwad",
  "Orchid International School, Dharwad",
  "Seventh Day English Medium School, Belagavi",
  "Muktangan English Medium School, Belagavi",
  "Sai Sankalpa School, Jamakhandi",
  "Gyana Gangotri School, Jamakhandi",
  "KLE School, Rayapur, Dharwad",
  "GHS, Mummigatti, Dharwad",
  "Global English Medium School, Rayapur, Dharwad",
  "Vigneshwar High School, Hubli",
  "Shantiniketan PU College, Hubli",
  "Janata High School, Kalghatgi",
  "Vanita Girls High School, Kalghatgi",
  "GHS, Kalghatgi",
  "EuroKids English Medium School, Davanagere",
  "Lions English Medium School, Davanagere",
  "Vasvi English Medium School, Hiriyur",
  "Vasvi High School, Hiriyur",
  "Vasvi Vidya Samasthe, Chitradurga",
  "Ninchana Public School, Davanagere",
  "GHS, Navalur, Dharwad",
  "Prerana English Medium High School, Dharwad",
  "Royal Palace School, Jamakhandi",
  "Guru Maharaj Vidyapeetha, Bhairidevarakoppa, Hubli",
  "Rotary School, Saptapur, Dharwad",
  "Adarsh English Medium School, Dharwad",
  "Smt. Vimala Kulkarni Public School, Hubli",
  "Akshara Public School, Hubli",
  "Maharishi International School, Pollachi, Tamil Nadu",
];

const Index = () => {
  const [slide, setSlide] = useState(0);
  const [navOpen, setNavOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    destination: "",
    message: ""
  });

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { placeholder, value } = e.target;
    if (placeholder === "Full Name") setFormData({ ...formData, name: value });
    if (placeholder === "Mobile Number") setFormData({ ...formData, phone: value });
    if (placeholder === "Email (optional)") setFormData({ ...formData, email: value });
    if (placeholder === "Destination Interested In") setFormData({ ...formData, destination: value });
    if (placeholder === "Tell us about your trip - dates, members, budget...") setFormData({ ...formData, message: value });
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const messageText = `Hi Epic Edition Tours! 
    
I'm interested in booking a tour.

Name: ${formData.name || "Not provided"}
Phone: ${formData.phone || "Not provided"}
Email: ${formData.email || "Not provided"}
Destination: ${formData.destination || "Not provided"}
Message: ${formData.message || "Not provided"}

Please get back to me with available packages and pricing.`;

    const whatsappUrl = `https://wa.me/918147868228?text=${encodeURIComponent(messageText)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* TOP STRIP */}
      <div className="hidden md:block bg-maroon text-primary-foreground text-sm">
        <div className="container mx-auto flex justify-between py-2">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Arogya Nagar, Dharwad, Karnataka 580007</span>
            <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Open: Mon-Sat ● 9 AM - 5 PM</span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-1.5 hover:text-gold"><Phone className="h-3.5 w-3.5" /> {PHONE}</a>
            <a href={WA} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-gold"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="h-1.5 trim-border" />

      {/* NAV */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border shadow-sm">
        <div className="container mx-auto flex items-center justify-between py-3">
          <a href="#home" className="flex items-center gap-3">
            <LogoCluster />
          </a>
          <nav className="hidden lg:flex items-center gap-7">
            {nav.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="text-sm font-semibold text-foreground/80 hover:text-saffron transition-colors">{n}</a>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-2">
            <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 bg-saffron text-primary-foreground px-4 py-2.5 rounded-lg font-semibold shadow-warm hover:opacity-95">
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <a href={WA} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-whatsapp text-primary-foreground px-4 py-2.5 rounded-lg font-semibold hover:opacity-95">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
          <button className="lg:hidden p-2" onClick={() => setNavOpen(!navOpen)} aria-label="Menu">
            {navOpen ? <X /> : <Menu />}
          </button>
        </div>
        {navOpen && (
          <div className="lg:hidden border-t border-border bg-background">
            <div className="container mx-auto py-3 flex flex-col gap-1">
              {nav.map((n) => (
                <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setNavOpen(false)} className="py-2 font-semibold text-foreground/80">{n}</a>
              ))}
              <div className="flex gap-2 pt-2">
                <a href={`tel:${PHONE_TEL}`} className="flex-1 text-center bg-saffron text-primary-foreground py-2.5 rounded-lg font-semibold">Call Now</a>
                <a href={WA} className="flex-1 text-center bg-whatsapp text-primary-foreground py-2.5 rounded-lg font-semibold">WhatsApp</a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="relative">
        <div className="relative min-h-[100svh] lg:min-h-[680px] lg:h-[680px] flex flex-col justify-center overflow-hidden py-20 lg:py-0">
          {slides.map((s, i) => (
            <div key={i} className={`absolute inset-0 transition-opacity duration-1000 ${i === slide ? "opacity-100" : "opacity-0"}`}>
              <img src={getImageSrc(s.img)} alt={s.title} className="h-full w-full object-cover fade-slide" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30 lg:from-black/70 lg:via-black/40 lg:to-black/20" />
            </div>
          ))}

          <div className="relative container mx-auto h-full flex items-center">
            <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 w-full items-center">
              <div className="text-primary-foreground max-w-2xl">
                <div className="inline-flex items-center gap-2 bg-gold/95 text-secondary px-4 py-1.5 rounded-full text-sm font-bold mb-5 shadow-warm"></div>
                <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
                  Your Trusted Travel Partner <span className="text-gold">From Karnataka</span>
                </h1>
                <p className="mt-4 text-lg md:text-xl text-primary-foreground/90">
                  School Packages ● Holiday Packages ● Corporate Packages
                </p>
                <p className="mt-2 text-base text-primary-foreground/80">{slides[slide].title} - {slides[slide].sub}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 bg-saffron text-primary-foreground px-6 py-3.5 rounded-xl font-bold text-lg shadow-warm hover:scale-[1.02] transition">
                    <Phone className="h-5 w-5" /> Call {PHONE}
                  </a>
                  <a href={WA} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-whatsapp text-primary-foreground px-6 py-3.5 rounded-xl font-bold text-lg hover:scale-[1.02] transition">
                    <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap gap-5 text-sm text-primary-foreground/90">
                  <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-gold" /> 100% Genuine Tours</span>
                  <span className="flex items-center gap-1.5"><Award className="h-4 w-4 text-gold" /> 3+ Years Experience</span>
                </div>
              </div>

              <div className="lg:justify-self-end w-full max-w-xl rounded-3xl border border-white/20 bg-black/25 backdrop-md p-5 md:p-6 text-primary-foreground shadow-2xl">
                <p className="text-xs uppercase tracking-[0.28em] text-gold font-bold">Authorized Partner Agency</p>
                <p className="mt-3 text-lg md:text-xl font-semibold leading-relaxed text-white/95">
                  We are an authorized partner agency directly tied up with Ramoji Film City, Wonderla , and GRS Fantasy Park
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {partnerLogos.map((partner) => (
                    <div key={partner.name} className="flex flex-col sm:flex-row lg:flex-col items-center gap-3 sm:gap-4 rounded-2xl bg-white/10 p-4 sm:p-5 ring-1 ring-white/15 hover:bg-white/15 transition">
                      <img src={getImageSrc(partner.img)} alt={partner.alt} className="h-14 w-14 sm:h-16 sm:w-16 lg:h-14 lg:w-14 rounded-xl object-cover ring-1 ring-black/10 flex-shrink-0" />
                      <div className="text-center sm:text-left lg:text-center">
                        <p className="text-xs sm:text-sm lg:text-sm font-bold text-white leading-snug">{partner.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setSlide(i)} aria-label={`Slide ${i + 1}`}
                className={`h-2.5 rounded-full transition-all ${i === slide ? "w-8 bg-gold" : "w-2.5 bg-white/60"}`} />
            ))}
          </div>
        </div>

        {/* Quick stats bar */}
        <div className="bg-maroon text-primary-foreground">
          <div className="container mx-auto grid grid-cols-2 md:grid-cols-3 divide-x divide-white/15">
            {[
              ["10,000+", "Happy Travellers"],
              ["3+ Years", "Trusted Service"],
              ["4.9 / 5", "Customer Rating"],
            ].map(([a, b]) => (
              <div key={b} className="text-center py-5">
                <div className="text-xl md:text-2xl font-extrabold text-gold">{a}</div>
                <div className="text-xs md:text-sm text-primary-foreground/80">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="py-16 md:py-20 bg-warm">
        <div className="container mx-auto">
          <SectionTitle eyebrow="Most Popular" title="Tour Packages You'll Love" sub="Hand-crafted for School Packages ● Holiday Packages ● Corporate Packages" />
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">
            {packages.map((p) => (
              <article key={p.name} className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-warm transition group flex flex-col h-full">
                <div className="relative h-56 overflow-hidden shrink-0">
                  <img src={getImageSrc(p.img)} alt={p.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                  <span className="absolute top-3 left-3 bg-saffron text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-warm">{p.tag}</span>
                  <span className="absolute bottom-3 right-3 bg-maroon/95 text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">{p.days}</span>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-maroon">{p.name}</h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-foreground/75 mb-4">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2"><ChevronRight className="h-4 w-4 text-saffron mt-0.5 shrink-0" /> {h}</li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-end justify-between border-t border-border pt-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Package Price</p>
                      <p className="text-sm font-bold text-maroon">{p.price}</p>
                    </div>
                    <a href={WA} target="_blank" rel="noreferrer" className="bg-saffron text-primary-foreground px-4 py-2.5 rounded-lg text-sm font-bold hover:opacity-95">Enquire Now</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-card p-5 md:p-6 shadow-card border border-border">
            <h3 className="text-lg md:text-xl font-bold text-maroon">✨ Custom Holiday Planning</h3>
            <p className="mt-2 text-sm md:text-base text-foreground/75 leading-relaxed">
              We plan custom corporate trips, trekking adventures, and 1N/2D or 2N/3D holiday packages to Chikamagaluru and Madikeri. Travel comfortably in our premium 12-seater vehicles, customized completely to your request.
            </p>
          </div>
        </div>
      </section>

      {/* Karnataka section removed per user request */}

      {/* WHY CHOOSE US */}
      <section className="py-16 md:py-20 bg-warm">
        <div className="container mx-auto">
          <SectionTitle eyebrow="Why Choose Us" title="Travel With Total Peace of Mind" sub="Thousands of Students and families trust Epic Edition Tours" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {why.map((w) => (
              <div key={w.title} className="bg-card rounded-2xl p-6 shadow-card hover:shadow-warm transition border-l-4 border-saffron" style={{ borderLeftColor: "hsl(var(--primary))" }}>
                <div className="h-14 w-14 rounded-full bg-saffron flex items-center justify-center text-primary-foreground shadow-warm">
                  <w.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-maroon">{w.title}</h3>
                <p className="mt-1.5 text-sm text-foreground/75 leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUSTED BY SCHOOLS */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs md:text-sm font-bold tracking-[0.22em] uppercase text-saffron">Trusted By Schools</p>
            <h2 className="mt-3 text-2xl md:text-3xl font-extrabold text-maroon">Schools and Colleges That Trust Our Tours</h2>
            <p className="mt-3 text-sm md:text-base text-foreground/70">A few of the institutions that have travelled with Epic Edition Tours.</p>
            <div className="mt-4 mx-auto h-1 w-20 rounded-full bg-saffron" />
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
            {trustedSchools.map((school) => (
              <div key={school} className="rounded-xl border border-border bg-card px-4 py-2 text-xs md:text-sm text-foreground/80 shadow-sm">
                {school}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="py-16 md:py-20 bg-background">
        <div className="container mx-auto">
          <SectionTitle eyebrow="Customer Reviews" title="What Our Travellers Say" sub="" />
          <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
            <div className="flex items-center gap-2 bg-gold/20 text-secondary px-4 py-2 rounded-full font-bold">
              <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-gold text-gold" />)}</div>
              4.9 / 5 reviews
            </div>
            <span className="text-sm text-muted-foreground">Google ● JustDial verified</span>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-10">
            {reviews.map((r) => (
              <div key={r.name} className="bg-card rounded-2xl p-6 shadow-card border-t-4" style={{ borderTopColor: "hsl(var(--accent))" }}>
                <Quote className="h-7 w-7 text-saffron" />
                <p className="mt-3 text-foreground/80 leading-relaxed">&ldquo;{r.text}&rdquo;</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-saffron text-primary-foreground font-bold flex items-center justify-center">
                    {r.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="font-bold text-maroon">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.city} ● Verified Traveller</div>
                  </div>
                  <div className="ml-auto flex">{[...Array(r.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-gold text-gold" />)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-16 md:py-20 bg-warm">
        <div className="container mx-auto">
          <SectionTitle eyebrow="Memories Gallery" title="Smiles From Our Recent Tours" sub="" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10">
            {gallery.map((g, i) => (
              <div key={i} className={`relative overflow-hidden rounded-xl shadow-card ${i % 5 === 0 ? "md:row-span-2 md:col-span-2 h-full min-h-[260px]" : "h-44"}`}>
                <img src={getImageSrc(g)} alt={`Tour memory ${i + 1}`} loading="lazy" className="h-full w-full object-cover hover:scale-110 transition duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="py-12 bg-saffron text-primary-foreground">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold">Planning a tour? Talk to us today!</h3>
            <p className="opacity-90 mt-1">Free consultation. Best prices guaranteed.</p>
          </div>
          <div className="flex gap-3">
            <a href={`tel:${PHONE_TEL}`} className="bg-card text-saffron px-6 py-3.5 rounded-xl font-bold inline-flex items-center gap-2 shadow-warm"><Phone className="h-5 w-5" /> {PHONE}</a>
            <a href={WA} target="_blank" rel="noreferrer" className="bg-whatsapp text-primary-foreground px-6 py-3.5 rounded-xl font-bold inline-flex items-center gap-2"><MessageCircle className="h-5 w-5" /> WhatsApp</a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 md:py-20 bg-background">
        <div className="container mx-auto">
          <SectionTitle eyebrow="Get In Touch" title="Visit Our Office in Dharwad" sub="We'd love to help plan your next School Trip and family holiday." />
          <div className="grid lg:grid-cols-2 gap-8 mt-10">
            <div className="space-y-5">
              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="text-lg font-bold text-maroon mb-4">Epic Edition Tours</h3>
                <div className="space-y-3 text-foreground/80">
                  <div className="flex items-start gap-3"><MapPin className="h-5 w-5 text-saffron mt-0.5" />Arogya Nagar, Tejaswi Nagar,<br />Dharwad, Karnataka 580007</div>
                  <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-3 hover:text-saffron"><Phone className="h-5 w-5 text-saffron" />{PHONE}</a>
                  <a href={WA} className="flex items-center gap-3 hover:text-saffron"><MessageCircle className="h-5 w-5 text-saffron" />WhatsApp Us</a>
                  <a href={`mailto:epiceditiontours@gmail.com`} className="flex items-center gap-3 hover:text-saffron"><Mail className="h-5 w-5 text-saffron" />epiceditiontours@gmail.com</a>
                  <div className="flex items-center gap-3"><Clock className="h-5 w-5 text-saffron" />Mon - Sat: 9:00 AM to 5:00 PM</div>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-card h-72">
                <iframe
                  title="Epic Edition Tours Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3400.1957994899344!2d75.00969352883605!3d15.437197258230588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d36a95d8cb8f%3A0x139f301a96c242eb!2sEpic%20Edition%20Tours!5e1!3m2!1sen!2sin!4v1782380225518!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>

            <form onSubmit={handleWhatsAppSubmit} className="bg-card rounded-2xl p-6 shadow-card border-t-4" style={{ borderTopColor: "hsl(var(--primary))" }}>
              <h3 className="text-xl font-bold text-maroon">Send Us A Message</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input required placeholder="Full Name" value={formData.name} onChange={handleFormChange} className="px-4 py-3 rounded-lg border border-input bg-background" />
                <input required type="tel" placeholder="Mobile Number" value={formData.phone} onChange={handleFormChange} className="px-4 py-3 rounded-lg border border-input bg-background" />
                <input type="email" placeholder="Email (optional)" value={formData.email} onChange={handleFormChange} className="md:col-span-2 px-4 py-3 rounded-lg border border-input bg-background" />
                <input placeholder="Destination Interested In" value={formData.destination} onChange={handleFormChange} className="md:col-span-2 px-4 py-3 rounded-lg border border-input bg-background" />
                <textarea rows={4} placeholder="Tell us about your trip - dates, members, budget..." value={formData.message} onChange={handleFormChange} className="md:col-span-2 px-4 py-3 rounded-lg border border-input bg-background" />
              </div>
              <button type="submit" className="mt-4 w-full bg-saffron text-primary-foreground font-bold py-3.5 rounded-lg shadow-warm flex items-center justify-center gap-2">
                <Send className="h-4 w-4" /> Send Message
              </button>
              <p className="text-xs text-muted-foreground mt-3 text-center">By submitting you agree to be contacted by our team via phone & WhatsApp.</p>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-maroon text-primary-foreground pt-14 pb-24 md:pb-6">
        <div className="container mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <LogoMark className="h-12 w-12 sm:h-14 sm:w-14 shadow-warm" />
              <img src="/SGH.png" alt="SG Holidays Logo" className="h-12 w-10 sm:h-12 sm:w-12 rounded-full bg-white object-contain shadow-sm ring-1 ring-black/5" />
              <img src="/SDTT.png" alt="Shri Dharmasthala Tours and Travels Logo" className="h-12 w-10 sm:h-12 sm:w-12 rounded-full bg-white object-contain shadow-sm ring-1 ring-black/5" />
              <img src="/VTT.jpeg" alt="Vinayaka Tours and Travels Logo" className="h-12 w-10 sm:h-12 sm:w-12 rounded-full bg-white object-contain shadow-sm ring-1 ring-black/5" />
            </div>
            <div className="font-extrabold text-lg">Epic Edition Tours</div>
            <p className="text-sm text-primary-foreground/80 mt-3 leading-relaxed">
              Karnataka&apos;s trusted travel partner. Affordable, comfortable & memorable tours across India.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-gold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/85">
              {nav.map((n) => <li key={n}><a href={`#${n.toLowerCase()}`} className="hover:text-gold">{n}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gold mb-3">Popular Tours</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/85">
              {["Mysore Package", "Hyderabad Package", "Kerala Package", "Ramoji Film City", "GRS WaterPark", "Wonderla"].map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/85">
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" />Arogya Nagar, Tejaswi Nagar, Dharwad, KA 580007</li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4" />{PHONE}</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4" />epiceditiontours@gmail.com</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto border-t border-white/15 mt-10 pt-5 text-center text-sm text-primary-foreground/70">
         ©  {new Date().getFullYear()} Epic Edition Tours, Dharwad. All rights reserved.
        </div>
      </footer>

      {/* Floating Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden grid grid-cols-2 gap-0 border-t border-border shadow-warm">
        <a href={`tel:${PHONE_TEL}`} className="bg-saffron text-primary-foreground py-3.5 font-bold flex items-center justify-center gap-2"><Phone className="h-4 w-4" />Call Now</a>
        <a href={WA} className="bg-whatsapp text-primary-foreground py-3.5 font-bold flex items-center justify-center gap-2"><MessageCircle className="h-4 w-4" />WhatsApp</a>
      </div>

      {/* Floating WhatsApp (desktop) */}
      <a href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="hidden md:flex fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-whatsapp text-primary-foreground items-center justify-center shadow-warm hover:scale-110 transition">
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
};

const SectionTitle = ({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) => (
  <div className="text-center max-w-2xl mx-auto">
    <div className="inline-block text-xs md:text-sm font-bold tracking-widest uppercase text-saffron bg-saffron/10 px-3 py-1 rounded-full">{eyebrow}</div>
    <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-maroon">{title}</h2>
    {sub && <p className="mt-3 text-foreground/70">{sub}</p>}
    <div className="mt-4 mx-auto h-1 w-20 rounded-full bg-saffron" />
  </div>
);

const LogoMark = ({ className }: { className?: string }) => (
  <div
    className={`rounded-full bg-black text-gold overflow-hidden flex items-center justify-center ${className ?? ""}`}
    aria-hidden="true"
  >
    <img src="/logo.png" alt="Epic Edition Tours logo" className="h-full w-full object-cover" />
  </div>
);

const LogoCluster = () => (
  <div className="flex items-center gap-1.5 sm:gap-3">
    <LogoMark className="h-10 w-10 sm:h-14 sm:w-14 shadow-warm" />
    <img src="/SGH.png" alt="SG Holidays Logo" className="h-9 w-8 sm:h-12 sm:w-12 rounded-full bg-white object-contain shadow-sm ring-1 ring-black/5" />
    <img src="/SDTT.png" alt="Shri Dharmasthala Tours and Travels Logo" className="h-9 w-8 sm:h-12 sm:w-12 rounded-full bg-white object-contain shadow-sm ring-1 ring-black/5" />
    <img src="/VTT.jpeg" alt="Vinayaka Tours and Travels Logo" className="h-9 w-8 sm:h-12 sm:w-12 rounded-full bg-white object-contain shadow-sm ring-1 ring-black/5" />
  </div>
);

export default Index;
