"use client";

import { motion } from "framer-motion";
import { MessageCircle, Users } from "lucide-react";

const faqs = [
  {
    question: "Can I bring a plus one?",
    answer: "Due to venue capacity constraints, we can only accommodate guests who are formally invited and listed on your registration form. Please check your invitation or RSVP form for details on your allowed guests."
  },
  {
    question: "What is the dress code?",
    answer: "The official color code for #Eden'27 is White and Green. Traditional attire or formal/elegant wear in White & Green is warmly encouraged."
  },
  {
    question: "Where is the venue and what time does it start?",
    answer: "All ceremonies take place on Saturday, 20th February, 2027 at Seliat Hall, Elder Olagbenjo Street, Lagelu, Ganiyu Bello Street, Felele Road, Ibadan. Traditional Wedding starts at 9:00 AM, and Church Wedding starts at 11:00 AM."
  },
  {
    question: "Who can I contact for R.S.V.P. or inquiries?",
    answer: "You can reach our R.S.V.P. coordinators anytime: Dolapo (0906 449 9767), Jeffery (0902 299 2955), or Samuel (0802 847 5535)."
  },
  {
    question: "Do I need to print my registration ticket?",
    answer: "No need to print! Once you register, you will receive an email with a QR code. Simply show that QR code on your phone at the entrance for quick check-in."
  }
];

export default function FAQ() {
  return (
    <div className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Q&A</h1>
          <p className="text-lg text-foreground/80">
            Common questions about our wedding weekend.
          </p>
        </motion.div>

        {/* WhatsApp Community Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-[#25D366]/10 border border-[#25D366]/20 rounded-2xl p-6 mb-10 shadow-sm"
        >
          <div className="flex items-start gap-4">
            <MessageCircle className="w-6 h-6 text-[#25D366] mt-0.5 shrink-0" />
            <div>
              <h3 className="font-serif text-lg text-foreground mb-1 font-semibold">
                Join Our Wedding WhatsApp Community
              </h3>
              <p className="text-sm text-foreground/70 mb-3 leading-relaxed">
                Get real-time updates, share excitement, and connect with fellow guests in our official EDEN27 WhatsApp community.
              </p>
              <a
                href="https://chat.whatsapp.com/XXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#20bd5a] transition-all shadow-md hover:scale-105"
              >
                <Users className="w-4 h-4" /> Join the Community
              </a>
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/50 dark:bg-black/20 backdrop-blur-md rounded-2xl p-6 shadow-md border border-foreground/5"
            >
              <h3 className="text-xl font-medium text-foreground mb-3">{faq.question}</h3>
              <p className="text-foreground/80 leading-relaxed">
                {faq.answer}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
