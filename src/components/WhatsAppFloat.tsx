'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Users } from 'lucide-react';
import { siteConfig } from '@/config/site-config';

interface RsvpContact {
  name: string;
  phone: string;
  wa: string;
}

interface WhatsAppFloatProps {
  contacts?: RsvpContact[];
  groupInviteLink?: string;
  coupleNames?: string;
}

export default function WhatsAppFloat({
  contacts = siteConfig.rsvpContacts,
  groupInviteLink = 'https://chat.whatsapp.com/XXXXX',
  coupleNames = siteConfig.coupleNames,
}: WhatsAppFloatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Delay appearance so it doesn't compete with the splash screen
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  const prefillMessage = encodeURIComponent(
    `Hello! I'm a guest for ${coupleNames}'s wedding (#Eden'27). I have a question:`
  );

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
          {/* Expanded Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-2 mb-1 items-end"
              >
                <span className="text-[11px] uppercase tracking-widest font-sans font-semibold text-foreground/60 bg-white/90 px-3 py-1 rounded-full shadow-sm">
                  RSVP WhatsApp Contacts
                </span>

                {contacts.map((contact) => (
                  <a
                    key={contact.wa}
                    href={`https://wa.me/${contact.wa}?text=${prefillMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-white text-[#2c241b]
                               px-4 py-2.5 rounded-xl shadow-lg hover:shadow-xl
                               hover:bg-[#f9f6f0] transition-all whitespace-nowrap text-sm
                               border border-primary/15 min-w-[210px]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                    <div className="text-left leading-tight">
                      <p className="font-semibold text-[#2c241b]">{contact.name}</p>
                      <p className="text-[11px] text-[#2c241b]/60">{contact.phone}</p>
                    </div>
                  </a>
                ))}

                {/* Join WhatsApp Group */}
                <a
                  href={groupInviteLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-[#25D366] text-white
                             px-4 py-2.5 rounded-xl shadow-lg hover:shadow-xl
                             hover:bg-[#20bd5a] transition-all whitespace-nowrap text-sm
                             min-w-[210px]"
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span className="font-medium">Join Wedding Group</span>
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main FAB */}
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={() => setIsOpen(!isOpen)}
            className="relative flex items-center justify-center w-14 h-14
                       bg-[#25D366] text-white rounded-full shadow-lg
                       hover:shadow-xl hover:scale-105 transition-all cursor-pointer"
            aria-label={isOpen ? 'Close WhatsApp menu' : 'Open WhatsApp menu'}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <MessageCircle className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Pulse ring */}
            {!isOpen && (
              <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-ping" />
            )}
          </motion.button>
        </div>
      )}
    </AnimatePresence>
  );
}
