"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Users, Sparkles } from "lucide-react";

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

const chiefBridesmaids: { name: string; role: string; image?: string }[] = [
  {
    name: "Oluwadamilola Esther Olufolaju",
    role: "Chief Bridesmaid",
    image: "/images/party/oluwadamilola-olufolaju.webp",
  },
  {
    name: "Precious Oladipupo",
    role: "Chief Bridesmaid",
    image: "/images/party/precious-oladipupo.webp",
  },
];

const maidsOfHonour = [
  {
    name: "Kehinde Popoola",
    role: "Maid of Honour",
    image: "/images/party/kehinde-popoola.webp",
  },
  {
    name: "Solution Asepe",
    role: "Maid of Honour",
    image: "/images/party/solution-asepe.webp",
  },
  {
    name: "Deborah Fuoma",
    role: "Maid of Honour",
    image: "/images/party/deborah-fuoma.webp",
  },
  {
    name: "Oluwapelumi Owolabi",
    role: "Maid of Honour",
    image: "/images/party/oluwapelumi-owolabi.webp",
  },
  {
    name: "Mario Miller",
    role: "Maid of Honour",
    image: "/images/party/mario-miller.webp",
  },
  {
    name: "Eniola",
    role: "Maid of Honour",
    image: "/images/party/eniola.webp",
  },
  {
    name: "To Be Unveiled",
    role: "Maid of Honour",
    image: "/images/party/maid-of-honour-7.webp",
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
            Meet the wonderful friends and family standing beside Ololade &amp; Oluwadunsin on our special day.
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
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

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-20">
          <div className="h-px w-20 bg-primary/25" />
          <Sparkles className="w-4 h-4 text-primary/60" />
          <div className="h-px w-20 bg-primary/25" />
        </div>

        {/* Chief Bridesmaids Spotlight */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl md:text-3xl font-serif text-primary">
            The Chief Bridesmaids
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto mb-20">
          {chiefBridesmaids.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/40 mb-5 bg-gradient-to-b from-primary/10 via-background to-primary/15">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 384px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-20 h-20 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mb-4">
                      <span className="font-serif text-3xl text-primary tracking-wider">
                        {member.name
                          .split(" ")
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                    </div>
                    <p className="text-xs uppercase tracking-[0.25em] text-primary/80 font-sans font-semibold">
                      Portrait Coming Soon
                    </p>
                  </div>
                )}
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

        {/* Maids of Honour Grid */}
        <div className="mb-10 text-center">
          <h2 className="text-2xl md:text-3xl font-serif text-primary mb-8">
            The Maids of Honour
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
          {maidsOfHonour.map((member, index) => (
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

        <p className="text-center text-sm text-foreground/65 italic">
          More members of Ololade&apos;s bridal train will be unveiled soon.
        </p>
      </div>
    </div>
  );
}
