"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Users } from "lucide-react";

const bestMen = [
  {
    name: "Ademola Folarin",
    role: "Best Man",
    image: "/images/party/ademola-folarin.webp",
  },
  {
    name: "Julius Adekunle",
    role: "Best Man",
    image: "/images/party/julius.webp",
  },
];

const groomsmen = [
  {
    name: "Femi David Ayanlaja",
    role: "Groomsman",
    image: "/images/party/femi-david.webp",
  },
  {
    name: "Elisha Gold Adekunle",
    role: "Groomsman",
    image: "/images/party/elisha-adekunle.webp",
  },
  {
    name: "Charles Chukwudi",
    role: "Groomsman",
    image: "/images/party/groomsman-4.webp",
  },
  {
    name: "Emmanuel Samuel",
    role: "Groomsman",
    image: "/images/party/emmanuel-samuel.webp",
  },
  {
    name: "Jeffrey Oluwafemi Babatunde",
    role: "Groomsman",
    image: "/images/party/jeffrey-babatunde.webp",
  },
];

export default function WeddingParty() {
  return (
    <div className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs uppercase tracking-[0.25em] font-sans mb-4">
            <Users className="w-3.5 h-3.5" /> #Eden&apos;27 Bridal &amp; Groom Train
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-4">
            Wedding Party
          </h1>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Meet the wonderful brothers standing beside Oluwadunsin on our special day.
          </p>
        </motion.div>

        {/* Best Men Spotlight */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl md:text-3xl font-serif text-primary">
            The Best Men
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto mb-20">
          {bestMen.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/40 mb-5">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 384px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  priority
                />
              </div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-primary/15 text-primary text-xs font-sans font-semibold uppercase tracking-[0.2em] mb-2">
                {member.role}
              </span>
              <h3 className="text-2xl md:text-3xl font-serif text-foreground">
                {member.name}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* Groomsmen Grid */}
        <div className="mb-10 text-center">
          <h2 className="text-2xl md:text-3xl font-serif text-primary mb-8">
            The Groomsmen
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {groomsmen.map((member, index) => (
            <motion.div
              key={member.image}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              className="group"
            >
              <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden mb-4 shadow-lg border border-primary/15">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-serif text-foreground">
                  {member.name}
                </h3>
                <p className="text-primary text-xs font-sans font-semibold uppercase tracking-[0.2em] mt-1">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bridal Train Coming Soon Note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-8 text-center border border-primary/15 max-w-2xl mx-auto"
        >
          <h3 className="text-2xl font-serif text-foreground mb-2">
            Maid of Honor &amp; Bridesmaids
          </h3>
          <p className="text-foreground/75 text-sm">
            Portraits of the Bride&apos;s train will be unveiled here soon!
          </p>
        </motion.div>
      </div>
    </div>
  );
}
