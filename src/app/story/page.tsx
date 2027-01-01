"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site-config";
import Image from "next/image";
import Link from "next/link";
import { Play, X, Heart, BookOpen } from "lucide-react";

const timelineEvents = [
  {
    year: "The Beginning",
    tag: "Chapter I",
    title: "Church Choir & The Alto/Tenor Debate",
    description:
      "We first crossed paths at church, where Oluwadunsin played the drums and keyboard and coordinated the choir. Our very first memorable interaction was a playful disagreement over vocal parts—Ololade insisted she was a tenor, while Oluwadunsin placed her in the alto section. Neither of us knew that small encounter was the opening line of a lifelong story.",
    image: "/images/prewedding/forest-teal-smile.webp",
    caption: "From a choir rehearsal to walking into forever",
  },
  {
    year: "Discipleship",
    tag: "Chapter II",
    title: "Search the Scriptures & Growing Together in Service",
    description:
      "A Bible assignment on the difference between wisdom, knowledge, and understanding sparked a deeper bond through mentorship and Search the Scriptures. Later, through The Youth Prays—where Ololade served as General Secretary and contributed to the media team—we built side by side in purpose, family devotions, and service.",
    image: "/images/prewedding/ankara-couple-pampas.webp",
    caption: "Rooted in faith, purpose, and shared service",
  },
  {
    year: "2022 – 2023",
    tag: "Chapter III",
    title: "A Prayer Nudge & The Red Gown",
    description:
      "During fasting and prayer in 2022, Oluwadunsin sensed a quiet nudge: “Have you considered Sarah?” By 2023, our friendship deepened through honest conversations and support. Then at the October 2023 annual youth dinner, Ololade arrived in a stunning red gown—and for the first time, Oluwadunsin saw her not just as a sister in ministry, but as the woman who had captured his heart.",
    image: "/images/prewedding/studio-crimson-mood.webp",
    caption: "When friendship quietly blossomed into love",
  },
  {
    year: "2024 & The Proposal",
    tag: "Chapter IV",
    title: "The Beginning of Us & She Said 'Yes!'",
    description:
      "In 2024, Oluwadunsin finally asked her out, and after a week of prayerful reflection, she said yes. Later, surrounded by golden 'WILL YOU MARRY ME' balloons and red roses, Oluwadunsin dropped to one knee—and with joyful tears, Ololade said a resounding 'YES!'",
    image: "/images/proposal/she-said-yes-ring.webp",
    caption: "The ring & the radiant 'Yes!'",
  },
  {
    year: "Feb 20, 2027",
    tag: "Chapter V",
    title: "The Road to #Eden'27 in Ibadan",
    description:
      "Before we became lovers, we became part of each other's becoming. On Saturday, February 20, 2027 at Seliat Hall, Felele Road, Ibadan, we step joyfully into covenant as husband and wife—celebrating a story written by God.",
    image: "/images/prewedding/fineart-amber-silhouette.webp",
    caption: "Ololade & Oluwadunsin · #Eden'27",
  },
];

const hisPerspective = [
  {
    heading: "The Beginning",
    paragraphs: [
      "I met Sarah at church, one of the churches my dad was privileged to pastor. She had recently given her life to Christ and lived close to the church. I occasionally visited to help my dad and was involved in the music ministry, playing the drums and keyboard and singing in the choir. Our first interaction was a playful disagreement about her vocal part: she insisted she was a tenor, while I believed she was an alto. I eventually placed her in the alto section. Neither of us knew then that this small encounter was the beginning of a much longer story.",
      "When my dad later started his own church, Sarah moved along with the congregation and joined the choir. We were not particularly close, and I understand that she initially thought I was proud because of my strictness and approach to discipline.",
    ],
  },
  {
    heading: "Growing Together in Service",
    paragraphs: [
      "As I became more involved in the music ministry, I began teaching, asking questions and challenging members to grow. I later started Search the Scriptures, a Bible-study group that gave us room to study God's Word, ask questions and learn together. Sarah became an important part of the work. She was organised, dependable and willing to take responsibility, often helping me keep track of schedules and tasks.",
      "After my national service, I sensed God leading me to start The Youth Prays, a prayer platform focused on strengthening and edifying young people. Sarah served as the youth General Secretary and also contributed her design skills to the media team. We worked closely, building the ministry and serving the church. I admired her sincerity, eagerness to learn and commitment. I also noticed her generosity. She gave freely, even when she did not have much, and those seemingly small acts gradually made an impression on me.",
    ],
  },
  {
    heading: "A Friendship Takes Shape",
    paragraphs: [
      "At first, I did not see Sarah romantically. I had experienced a relationship that did not work out, and I had become fearful of relationships and marriage. During a period of fasting and prayer in 2022, however, I sensed a nudge to pay attention to her. The thought that came to me was, “Have you considered Sarah?” I did not act on it then; we were not yet close enough for me to understand what it might mean.",
      "In 2023, our friendship deepened. We had conversations about relationships, marriage and our fears, and we began sharing more of our personal lives. I also became increasingly interested in her academic progress and wanted to support her as she approached the end of her undergraduate studies. Helping her through that season gave us more opportunities to talk, spend time together and understand each other. Somewhere along the way, my feelings began to change.",
    ],
  },
  {
    heading: "The Red Gown & The Beginning of Us",
    paragraphs: [
      "One moment remains especially vivid. During our annual youth programme in October 2023, the second day included a dinner. Sarah arrived wearing a beautiful red gown. I had known her for years, but that evening I saw her differently. I was captivated by her beauty, and it was the first time I told her she looked beautiful. I realised that what I felt had moved beyond friendship. I also remembered the impression I had received during prayer the previous year.",
      "By 2024, Sarah and I had grown very close. We had built a friendship through ministry, conversations, shared responsibilities and the ordinary experiences of life. I eventually asked her out, and after a week, she said yes. Looking back, I find it remarkable that our story did not begin with romantic attraction—before I recognised my feelings, I had already seen her character: her sincerity, generosity, willingness to grow and commitment to God.",
    ],
  },
];

const herPerspective = [
  {
    heading: "A Story Written by God",
    paragraphs: [
      "Our story began in church, long before either of us imagined that we would one day become life partners. We first crossed paths through church activities, especially the choir, where he coordinated rehearsals. One of our earliest memorable encounters was a playful disagreement about whether I was an alto or a tenor singer. He insisted I was an alto; I was convinced otherwise! It was a small moment, but one of many ordinary encounters that would later become precious memories.",
      "At first, we were hardly close. I knew him as the pastor’s son, a brother in church who seemed rather distant and, if I am honest, a little too proud for my liking. My friendship with his sister, Dami, gradually brought us into closer circles. We sang together, shared music, attended church activities and built the kind of familiarity that takes time.",
    ],
  },
  {
    heading: "Mentorship, Discipleship & Purpose",
    paragraphs: [
      "A turning point came when he gave me a Bible assignment: to study the difference between wisdom, knowledge and understanding. I took it seriously, searched the Scriptures and returned with my findings. His encouragement made me feel seen as a learner and stirred an even deeper desire to grow in God’s Word. Over time, the person I had once viewed from a distance became someone I respected as a mentor and, eventually, a big brother.",
      "That relationship grew through discipleship and service in Search the Scriptures and later in The Youth Prays, where I served as his personal assistant and General Secretary of the youth executive. During the COVID period, I also spent time with his family—the morning devotion and long teaching sessions became treasured memories, and the warmth of that home meant a great deal to me.",
    ],
  },
  {
    heading: "From Purpose to Affection",
    paragraphs: [
      "For a long time, I understood my place in his life through the language of purpose, discipleship and service. I simply wanted to become someone dependable—one of the strong pillars God could raise to support the vision. Along the way, his counsel also shaped how I saw myself and the woman I was becoming, speaking to me about carrying myself with dignity, growing in maturity and recognising my worth.",
      "Our friendship deepened through conversations, laughter, shared responsibilities, disagreements and difficult seasons. Somewhere along the way, admiration grew into affection. I was careful with those feelings because I valued our friendship and the work we shared.",
    ],
  },
  {
    heading: "In God's Time",
    paragraphs: [
      "By 2023 and into 2024, the nature of our friendship was beginning to change. Our conversations became more personal, and moments that might once have seemed ordinary began to carry a different meaning. Eventually came the moment when a yes opened the door to a new chapter—one neither of us could have fully planned at the beginning.",
      "Before we became lovers, we became part of each other’s becoming. And in His own time, God turned a story that began with purpose into a beautiful story of love.",
    ],
  },
];

export default function OurStory() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [activePerspective, setActivePerspective] = useState<"her" | "his">("her");

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("eden27:video-modal", { detail: { open: isVideoOpen } })
    );
  }, [isVideoOpen]);

  const activeSections = activePerspective === "his" ? hisPerspective : herPerspective;

  return (
    <div className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs uppercase tracking-[0.25em] font-sans mb-4">
            <Heart className="w-3.5 h-3.5" /> A Story Written by God
          </div>
          <h1 className="text-4xl md:text-6xl font-serif text-foreground mb-4">
            {siteConfig.coupleNames}
          </h1>
          <p className="text-lg md:text-xl text-foreground/75 max-w-2xl mx-auto text-balance">
            From a playful choir debate to years of discipleship, service, and grace—read how God wove our story toward{" "}
            <span className="text-primary font-semibold">#Eden&apos;27</span>.
          </p>
        </motion.div>

        {/* Editorial Portrait Trio + Proposal Film Showcase */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mb-24"
        >
          <div className="glass-card rounded-[2.5rem] p-6 md:p-12 shadow-2xl border border-primary/15 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Editorial Portraits */}
              <div className="lg:col-span-4 space-y-6">
                <div className="relative aspect-[4/5] w-full rounded-t-full rounded-b-3xl overflow-hidden shadow-xl border-4 border-white/80">
                  <Image
                    src="/images/prewedding/forest-forehead-embrace.webp"
                    alt="Ololade and Oluwadunsin portrait"
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-top"
                    priority
                  />
                </div>
                <div className="bg-background/80 rounded-2xl p-5 border border-primary/15 text-center">
                  <p className="font-serif italic text-lg text-foreground/90">
                    “Before we became lovers, we became part of each other’s becoming.”
                  </p>
                </div>
              </div>

              {/* Center Column: Vertical 9:16 Proposal Film Reel */}
              <div className="lg:col-span-4 flex flex-col items-center">
                <div
                  onClick={() => setIsVideoOpen(true)}
                  className="relative w-full max-w-[340px] aspect-[9/16] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-primary/40 group cursor-pointer bg-[#1a1510]"
                >
                  <video
                    src="/videos/proposal-teaser.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 flex flex-col justify-between p-6">
                    <div className="flex justify-between items-center">
                      <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs tracking-[0.2em] uppercase font-sans border border-white/20">
                        The Proposal Film
                      </span>
                      <Heart className="w-4 h-4 text-primary fill-primary" />
                    </div>

                    <div className="flex flex-col items-center text-center my-auto">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-16 h-16 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-[0_0_30px_rgba(196,139,113,0.7)] border-2 border-white/80 mb-3"
                      >
                        <Play className="w-7 h-7 fill-white ml-1" />
                      </motion.div>
                      <span className="text-white font-serif text-xl tracking-wide drop-shadow">
                        Watch Full Proposal
                      </span>
                      <span className="text-white/75 text-xs font-sans uppercase tracking-widest mt-1">
                        Tap to play with sound · 1:19
                      </span>
                    </div>

                    <div className="text-center">
                      <p className="text-white/90 font-serif italic text-sm">
                        “Will you marry me?” — The moment she said Yes
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Ring & Fine Art Portraits */}
              <div className="lg:col-span-4 space-y-6">
                <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden shadow-xl border-4 border-white/80">
                  <Image
                    src="/images/prewedding/fineart-bw-handkiss.webp"
                    alt="Oluwadunsin kissing Ololade's hand"
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden shadow-xl border-4 border-white/80">
                  <Image
                    src="/images/prewedding/studio-golden-ring.webp"
                    alt="Ololade and Oluwadunsin showing the engagement ring"
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Dual-Perspective Full Story Reader */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-28"
        >
          <div className="glass-card rounded-[2.5rem] p-6 md:p-12 shadow-xl border border-primary/15">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 text-primary text-xs uppercase tracking-[0.25em] font-sans mb-3">
                <BookOpen className="w-4 h-4" /> In Our Own Words
              </div>
              <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-6">
                How We Met — Two Perspectives
              </h2>

              <div className="inline-flex p-1.5 rounded-full bg-background border border-primary/20 shadow-inner">
                <button
                  type="button"
                  onClick={() => setActivePerspective("her")}
                  className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    activePerspective === "her"
                      ? "bg-primary text-white shadow-md"
                      : "text-foreground/75 hover:text-foreground"
                  }`}
                >
                  Ololade&apos;s Perspective (Sarah)
                </button>
                <button
                  type="button"
                  onClick={() => setActivePerspective("his")}
                  className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    activePerspective === "his"
                      ? "bg-primary text-white shadow-md"
                      : "text-foreground/75 hover:text-foreground"
                  }`}
                >
                  Oluwadunsin&apos;s Perspective
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePerspective}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 gap-8"
              >
                {activeSections.map((section) => (
                  <div
                    key={section.heading}
                    className="bg-background/70 rounded-2xl p-6 md:p-8 border border-foreground/10 space-y-4"
                  >
                    <h3 className="text-2xl font-serif text-primary">
                      {section.heading}
                    </h3>
                    {section.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-foreground/85 leading-relaxed text-base"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.section>

        {/* Story Timeline with Alternating Couple Portraits */}
        <div className="space-y-24">
          {timelineEvents.map((event, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
              >
                <div
                  className={`md:col-span-6 ${
                    isEven ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-xl border border-primary/20 group">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-5">
                      <p className="text-white/90 font-serif italic text-sm">
                        {event.caption}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className={`md:col-span-6 space-y-4 ${
                    isEven ? "md:order-2 md:pl-6" : "md:order-1 md:pr-6"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-sans uppercase tracking-[0.25em] text-primary font-semibold px-3 py-1 rounded-full bg-primary/10">
                      {event.tag}
                    </span>
                    <span className="text-2xl font-serif text-primary/80 italic">
                      {event.year}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif text-foreground">
                    {event.title}
                  </h2>
                  <p className="text-foreground/80 leading-relaxed text-lg text-balance">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA to Gallery & RSVP */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 text-center glass-card rounded-3xl p-10 border border-primary/15"
        >
          <h3 className="text-3xl font-serif text-foreground mb-3">
            Explore All Our Proposal Moments
          </h3>
          <p className="text-foreground/75 mb-6 max-w-xl mx-auto">
            View our curated collection of portraits from the proposal or reserve your seat for February 20, 2027 in Ibadan.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/gallery"
              className="px-8 py-3.5 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors font-medium"
            >
              View Photo Gallery
            </Link>
            <Link
              href="/register"
              className="px-8 py-3.5 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors font-medium shadow-lg"
            >
              RSVP Now
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Full Proposal Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsVideoOpen(false)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="The Proposal Film"
          >
            <button
              type="button"
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-6 right-6 z-10 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Close video"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[420px] max-h-[88vh] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border-2 border-primary/40 bg-black flex items-center justify-center"
            >
              <video
                src="/videos/proposal-film.mp4"
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
