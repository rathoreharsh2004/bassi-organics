import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FAQS,
  FOUNDER_PROFILE,
  GALLERY,
  GALLERY_NOTE,
  IMAGES,
  waLink,
} from "../lib/content";
import { Btn, Photo, Reveal, SectionHead, WaIcon } from "./ui";
import { Section } from "./Sections1";

/* ============================ FOUNDER ============================ */
export function Founder() {
  const f = FOUNDER_PROFILE;
  return (
    <Section id="founder" tone="forest" className="border-cream/15">
      <SectionHead
        spec="Section 06 — Vision & Craft"
        tone="light"
        title={
          <>
            Shiv Pratap,
            <span className="italic text-beige"> founder of Bassi Organics.</span>
          </>
        }
        intro="The philosophy behind Bassi Organics — handcrafted organic hair care rooted in pure coconut oil and organic botanicals, formulated with full ingredient transparency."
      />

      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <Reveal delay={0.08}>
            <p className="font-display text-[clamp(1.4rem,2.2vw,2rem)] italic leading-[1.5] text-beige">
              “{f.quote}”
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8 grid gap-5 text-[1rem] leading-[1.85] text-cream/80 sm:grid-cols-2">
              {f.bio.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-9 border-t border-cream/25">
              {f.details.map((d) => (
                <div
                  key={d.k}
                  className="flex flex-wrap items-baseline justify-between gap-3 border-b border-cream/15 py-3.5"
                >
                  <dt className="u-label-sm text-beige-deep">{d.k}</dt>
                  <dd className="text-[0.95rem] text-cream/90">{d.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="mt-7 border border-cream/25 bg-cream/5 px-5 py-4">
              <p className="u-label-sm text-beige">The Bassi Commitment</p>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-cream/80">
                {f.placeholderNote}
              </p>
            </div>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Btn
                href={waLink(
                  "Hello Bassi Organics, I would like to know more about the founder and the brand story.",
                )}
                variant="light"
              >
                <WaIcon /> Ask us directly
              </Btn>
              <Btn
                href="#contact"
                variant="outline"
                className="border-cream/40! text-cream! hover:bg-cream! hover:text-forest!"
              >
                Contact the brand
              </Btn>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ============================ GALLERY + LIGHTBOX ============================ */
const SPANS = [
  "col-span-2 lg:col-span-7 aspect-[16/10]",
  "col-span-1 lg:col-span-5 aspect-[4/5]",
  "col-span-1 lg:col-span-4 aspect-[3/4]",
  "col-span-1 lg:col-span-4 aspect-[3/4]",
  "col-span-1 lg:col-span-4 aspect-[3/4]",
  "col-span-1 lg:col-span-6 aspect-[4/3]",
  "col-span-1 lg:col-span-6 aspect-[4/3]",
  "col-span-2 lg:col-span-12 aspect-[16/7]",
];

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i === null ? i : (i + 1) % GALLERY.length));
      if (e.key === "ArrowLeft")
        setIndex((i) => (i === null ? i : (i - 1 + GALLERY.length) % GALLERY.length));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index]);

  return (
    <Section id="gallery" tone="cream">
      <SectionHead
        spec="Section 07 — Product Gallery"
        title={
          <>
            Plates I–VIII,
            <span className="italic text-amber"> the photographic record.</span>
          </>
        }
        intro="Bottle studies, packaging and the raw botanicals behind them. Select any plate to open it full-screen — arrow keys move through the set."
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
        {GALLERY.map((g, i) => (
          <Reveal key={g.spec} delay={(i % 4) * 0.05} className={SPANS[i]}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Open ${g.caption} in full screen`}
              className="group relative block h-full w-full overflow-hidden border border-forest/25 bg-beige text-left"
            >
              <img
                src={g.src}
                alt={g.caption}
                loading="lazy"
                decoding="async"
                className="plate-img h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
              />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-cream/50 text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <svg viewBox="0 0 24 24" className="h-4 w-4" stroke="currentColor" strokeWidth={1.6} fill="none">
                  <path d="M4 9V4h5M20 15v5h-5M15 4h5v5M9 20H4v-5" />
                </svg>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-6 max-w-[70ch] text-[0.88rem] leading-relaxed text-taupe">{GALLERY_NOTE}</p>
      </Reveal>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[80] flex flex-col bg-forest-deep/97 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={GALLERY[index].caption}
            onClick={() => setIndex(null)}
          >
            <div className="flex items-center justify-between gap-4 border-b border-cream/20 pb-4">
              <div className="flex items-baseline gap-4">
                <span className="u-label-sm text-cream/90">{GALLERY[index].caption}</span>
              </div>
              <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => setIndex((i) => (i! - 1 + GALLERY.length) % GALLERY.length)}
                  className="flex h-10 w-10 items-center justify-center border border-cream/35 text-cream transition-colors hover:bg-cream hover:text-forest"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" stroke="currentColor" strokeWidth={1.6} fill="none">
                    <path d="M15 5l-7 7 7 7" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setIndex((i) => (i! + 1) % GALLERY.length)}
                  className="flex h-10 w-10 items-center justify-center border border-cream/35 text-cream transition-colors hover:bg-cream hover:text-forest"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" stroke="currentColor" strokeWidth={1.6} fill="none">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Close gallery"
                  onClick={() => setIndex(null)}
                  className="flex h-10 w-10 items-center justify-center border border-cream/35 text-cream transition-colors hover:bg-cream hover:text-forest"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" stroke="currentColor" strokeWidth={1.6} fill="none">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
            </div>
            <motion.img
              key={GALLERY[index].src}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              src={GALLERY[index].src}
              alt={GALLERY[index].caption}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto min-h-0 flex-1 object-contain py-4"
            />
            <p className="u-label-sm text-center text-cream/55">
              {index + 1} / {GALLERY.length} — press esc to close
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

/* ============================ REVIEWS ============================ */
const suppliedReviews = [
  [
    "Aarav Sharma",
    "I’ve been using the Coconut Hair Oil for the past month, and the difference in my hair texture is remarkable. It feels genuinely pure, lightweight, and non-sticky. My scalp feels much healthier, and hair fall has noticeably reduced. Truly one of the best organic products I’ve tried!"
  ],
  [
    "Priya Nair",
    "Finding a good chemical-free shampoo is tough, but the Flaxseed Shampoo exceeded all my expectations. It cleanses gently without stripping away natural moisture, leaving my curls soft, bouncy, and frizz-free. Knowing it’s 100% natural gives me complete peace of mind."
  ],
  [
    "Rohan Malhotra",
    "As someone with a thick beard, keeping it soft and itch-free was always a struggle. Their Beard Oil and Beard Shampoo combo is an absolute game-changer. The shampoo washes away buildup effortlessly, and the oil keeps my beard nourished with a subtle, earthy scent all day."
  ],
  [
    "Ananya Verma",
    "I paired the Flaxseed Shampoo with their Hair Conditioner, and my hair has never felt silkier. The conditioner detangles instantly without weighing my hair down. You can really tell they use high-quality, authentic natural ingredients instead of harsh synthetics."
  ],
  [
    "Vikramaditya Joshi",
    "Switched to this brand for my daily grooming routine, and I’m thoroughly impressed. The Coconut Hair Oil absorbs quickly and works wonders for overnight nourishment. If you’re looking for clean, reliable, and effective organic hair care, this is the brand to trust."
  ],
  [
    "Sneha Kapoor",
    "My hair was severely damaged from heat styling, so I decided to go completely natural with my routine. Using their Hair Conditioner alongside the Coconut Hair Oil has brought back so much shine and softness. Highly recommend it to anyone looking for genuine herbal care."
  ],
  [
    "Kabir Mehta",
    "The Beard Shampoo is hands down the best grooming product I’ve bought this year. Unlike regular shampoos that dry out the skin underneath, this one feels super soothing and hydrating. Followed up with a few drops of their Beard Oil, my beard looks neat and healthy."
  ],
  [
    "Meera Krishnan",
    "I love how clean and transparent this brand is. The Flaxseed Shampoo lathers nicely despite being sulfate-free and leaves my hair feeling fresh and voluminous. It’s rare to find organic products that actually deliver salon-like results at home."
  ],
  [
    "Siddharth Rao",
    "Bought the Beard Oil on a friend's recommendation, and now I'm hooked. A couple of drops go a long way in taming stray hairs and adding a natural, healthy shine without feeling greasy. Definitely sticking with this brand for all my hair and beard needs."
  ],
  [
    "Divya Deshmukh",
    "From packaging to performance, everything about this brand screams quality. I’ve been using the Coconut Hair Oil, Flaxseed Shampoo, and Hair Conditioner as a complete routine, and my hair feels stronger, thicker, and naturally lustrous. Worth every penny!"
  ]
];
export function Reviews() {
  const [index,setIndex]=useState(0);
  const [paused,setPaused]=useState(false);
  useEffect(()=>{
    if(paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const timer=window.setInterval(()=>setIndex(i=>(i+1)%suppliedReviews.length),2500);
    return ()=>window.clearInterval(timer);
  },[paused]);
  return <Section id="reviews" tone="beige">
    <SectionHead spec="Reviews" title="Customer experiences" intro="Feedback supplied by Bassi Organics."/>
    <div onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocus={()=>setPaused(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setPaused(false)}} tabIndex={0} aria-label="Review carousel; focus or hover to pause" className="overflow-hidden">
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({length:3},(_,i)=>{const [name,review]=suppliedReviews[(index+i)%suppliedReviews.length];return <motion.article key={name} initial={{opacity:0,x:18}} animate={{opacity:1,x:0}} transition={{duration:.35}} className={(i>0?"hidden md:flex ":"flex ")+"min-h-52 flex-col justify-center rounded-2xl bg-cream p-6 text-center shadow-sm"}>
          <span className="text-amber text-xl tracking-wider" aria-label="5 out of 5 stars">★★★★★</span><p className="leading-relaxed text-taupe">{review}</p><h3 className="mt-4 text-lg text-forest">{name}</h3>
        </motion.article>})}
      </div>
    </div>
  </Section>;
}

/* ============================ FAQ ============================ */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq" tone="paper">
      <SectionHead
        spec="Section 09 — Frequently Asked"
        title={
          <>
            Everything, before
            <span className="italic text-amber"> you have to ask.</span>
          </>
        }
        intro="Ingredients, usage, prices, ordering and delivery — answered plainly. Anything still unclear, the WhatsApp line at the bottom of every page is open."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="plate h-full bg-cream p-6">
            <Photo
              src={IMAGES.coconutMarket}
              alt="Fresh coconuts split open, showing their white flesh"
              className="mb-6 aspect-[4/3] -mx-1"
              spec="Plate G"
              caption="Before the bottle"
            />
            <span className="u-label-sm text-amber">Still unsure?</span>
            <p className="mt-4 text-[1rem] leading-[1.8] text-taupe">
              Questions about a specific batch, a delivery pin code or a wholesale quantity are
              best answered by a person. We reply on WhatsApp ourselves.
            </p>
            <Btn
              href={waLink("Hello Bassi Organics, I have a question about your products.")}
              variant="solid"
              className="mt-6 w-full"
            >
              <WaIcon /> Ask on WhatsApp
            </Btn>
            <p className="u-label-sm mt-5 text-taupe">Mon–Sat · replies by the founder's team</p>
          </div>
        </Reveal>

        <div className="lg:col-span-8">
          <ul className="border-t border-forest/25">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} className="border-b border-forest/20">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-button-${i}`}
                      className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-amber"
                    >
                      <span className="flex gap-4">
                        <span className="u-label-sm mt-1.5 text-amber">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-[1.15rem] leading-snug text-forest sm:text-[1.3rem]">
                          {f.q}
                        </span>
                      </span>
                      <span
                        className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center border border-forest/35 transition-transform duration-500 ${
                          isOpen ? "rotate-45 bg-forest text-cream" : ""
                        }`}
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" stroke="currentColor" strokeWidth={1.8} fill="none">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-button-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[70ch] pb-6 pl-0 text-[0.98rem] leading-[1.85] text-taupe sm:pl-11">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
