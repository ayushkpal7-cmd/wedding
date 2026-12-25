import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { OrnateDivider } from './HeroSection';
import { submitRSVPToSupabase } from '../lib/rsvpApi';

const LOCAL_STORAGE_KEY = "wedding_rsvps_data";

const defaultBlessings = [
  {
    id: "blessing-1",
    guestName: "Sundaresan & Alamelu",
    guestCount: 2,
    isAttending: "yes",
    side: "bride",
    events: "both",
    message: "Wishing the divine couple Swagatika and Albert a lifetime of abundance, sound health, and pure joy!",
    createdAt: "2026-12-20T10:00:00Z"
  },
  {
    id: "blessing-2",
    guestName: "Karthik & Janani",
    guestCount: 3,
    isAttending: "yes",
    side: "bride",
    events: "both",
    message: "So incredibly happy to see Swagatika marrying her prince! Can't wait to witness the magnificent wedding in Bangalore!",
    createdAt: "2026-12-21T12:30:00Z"
  },
  {
    id: "blessing-3",
    guestName: "Dr. R. Venkatraman",
    guestCount: 2,
    isAttending: "yes",
    side: "general",
    events: "both",
    message: "May Ganesha clear all obstacles from your path as you begin this beautiful new chapter of family life together.",
    createdAt: "2026-12-22T14:15:00Z"
  }
];

// Helper to load blessings from local storage
function getStoredRSVPs() {
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    } else {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultBlessings));
      return defaultBlessings;
    }
  } catch (err) {
    console.error("Failed to access localStorage:", err);
    return defaultBlessings;
  }
}

// Helper to save RSVP
function addRSVP(item) {
  const current = getStoredRSVPs();
  const newItem = {
    ...item,
    id: "rsvp-" + Math.random().toString(36).substring(2, 11),
    createdAt: new Date().toISOString()
  };
  const updated = [newItem, ...current];
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error("Failed to save to localStorage:", err);
  }
  return newItem;
}

export default function RSVPSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [attendees, setAttendees] = useState(1);
  const [attending, setAttending] = useState("yes");
  const [events, setEvents] = useState("both");
  const [side, setSide] = useState("general");
  const [wishes, setWishes] = useState("");
  const [blessings, setBlessings] = useState(getStoredRSVPs);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedAttending, setSubmittedAttending] = useState("yes");
  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    setSubmitError("");

    const payload = {
      guestName: name.trim(),
      phone: phone.trim(),
      guestCount: attending === "yes" ? attendees : 0,
      isAttending: attending,
      events: attending === "yes" ? events : "none",
      side,
      message: wishes.trim() || "Wishing you infinite love and blessings!"
    };

    try {
      await submitRSVPToSupabase(payload);
    } catch (err) {
      console.error("RSVP submission error:", err);
      setIsSubmitting(false);
      setSubmitError("Couldn't save your response right now. Please check your connection and try again.");
      return;
    }

    const newRsvp = addRSVP({
      guestName: payload.guestName,
      guestCount: payload.guestCount,
      isAttending: payload.isAttending,
      events: payload.events,
      side: payload.side,
      message: payload.message
    });

    // Update locally displayed blessings
    setSubmittedAttending(attending);
    setBlessings((prev) => [newRsvp, ...prev]);
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Clear form
    setName("");
    setPhone("");
    setAttendees(1);
    setAttending("yes");
    setEvents("both");
    setSide("general");
    setWishes("");

    // Reset success banner after 5.5 seconds
    setTimeout(() => {
      setIsSuccess(false);
    }, 5500);
  };

  return (
    <section
      id="rsvp_section"
      className="relative min-h-[100dvh] w-full flex flex-col justify-center items-center bg-[#01140e] text-white py-24 px-4 sm:px-6 md:px-12 overflow-hidden select-none"
    >
      {/* Background and Ornate items */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#023321] via-[#011810] to-[#01140d]" />
        <div className="absolute top-0 bottom-0 left-0 right-0 opacity-[0.015] bg-[radial-gradient(#dfb15b_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-[40vh] bg-gradient-to-t from-[#dfb15b]/10 to-transparent pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-[60vw] h-[60vw] bg-radial from-[#dfb15b]/4 to-transparent pointer-events-none filter blur-3xl animate-pulse" />
      </div>

      <div className="relative w-full max-w-5xl z-10 flex flex-col lg:flex-row items-stretch gap-12 lg:gap-16">
        {/* Form Column */}
        <div className="w-full lg:w-[55%] flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            style={{ willChange: 'transform, opacity' }}
            className="flex flex-col mb-10 text-left"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[1.5px] w-6 bg-gradient-to-r from-transparent to-[#dfb15b]" />
              <span className="text-xs uppercase font-sans-luxury tracking-[0.25em] text-[#dfb15b]">
                R.S.V.P
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-calligraphy text-[#dfb15b] drop-shadow-[0_2px_12px_rgba(223,177,91,0.4)] pt-4">
              Join Us In Celebration
            </h2>
            <OrnateDivider className="opacity-80 !my-4 text-left justify-start" />
            <p className="text-base md:text-lg text-[#faf6f0]/75 italic font-quote mt-4 max-w-md leading-relaxed">
              “We would be honored to celebrate this beautiful journey with your presence. Confirm your attendance and shower the couple with your blessings.”
            </p>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.1 }}
            style={{ willChange: 'transform, opacity' }}
            className="relative p-5 sm:p-6 md:p-8 rounded-2xl border border-white/10 bg-white/5 hover:border-[#dfb15b]/30 backdrop-blur-lg shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)] transition-all duration-500 overflow-hidden"
          >
            {/* Ornate corner borders */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#dfb15b]/30 rounded-tl-xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#dfb15b]/30 rounded-br-xl pointer-events-none" />

            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    transition={{ type: "spring", damping: 10, stiffness: 100 }}
                    className="mb-6 p-4 rounded-full bg-[#dfb15b]/10 text-[#dfb15b]"
                  >
                    {/* Circle Check Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                  </motion.div>
                  <h3 className="text-xl md:text-3xl font-serif-royal font-bold tracking-widest text-[#fbf5df] uppercase">
                    Dhanyavadham!
                  </h3>
                  <p className="text-[#dfb15b] font-quote italic text-base md:text-xl mt-2">
                    {submittedAttending === "yes" ? "Response Received Joyfully" : "Warm Wishes Received"}
                  </p>
                  <div className="h-[1px] w-16 bg-[#dfb15b]/30 my-6" />
                  <p className="text-sm md:text-base text-[#faf6f0]/75 font-body italic max-w-sm leading-relaxed tracking-wide">
                    {submittedAttending === "yes"
                      ? "Your presence and blessings are inscribed into the sacred scrolls of our celebrations. We look forward to welcoming you!"
                      : "We will miss your presence at the celebrations, and we deeply cherish your heartfelt wishes and blessings."}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Guest Full Name */}
                  <div className="space-y-1.5 relative text-left">
                    <label htmlFor="rsvp-guest-name" className="text-[10px] md:text-xs font-sans-luxury uppercase tracking-[0.2em] text-[#dfb15b]/80 font-semibold block">
                      Guest Full Name
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#dfb15b]/50">
                        {/* User Icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      </span>
                      <input
                        id="rsvp-guest-name"
                        type="text"
                        required
                        placeholder="e.g. Anandha Krishnan"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full bg-white/5 border pl-11 pr-4 py-3 text-base sm:text-sm rounded-xl focus:outline-none placeholder-stone-500 text-white font-sans-luxury tracking-wide select-text transition-all duration-300
                          ${focusedField === "name" ? "border-[#dfb15b] ring-1 ring-[#dfb15b]/30 bg-white/10" : "border-white/10 hover:border-white/20"}`}
                      />
                    </div>
                  </div>

                  {/* Phone Number (Optional) */}
                  <div className="space-y-1.5 relative text-left">
                    <label htmlFor="rsvp-phone" className="text-[10px] md:text-xs font-sans-luxury uppercase tracking-[0.2em] text-[#dfb15b]/80 font-semibold block">
                      Phone Number <span className="opacity-50 font-normal normal-case tracking-normal">(Optional)</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#dfb15b]/50">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                      </span>
                      <input
                        id="rsvp-phone"
                        type="tel"
                        placeholder="e.g. +91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        onFocus={() => setFocusedField("phone")}
                        onBlur={() => setFocusedField(null)}
                        maxLength={30}
                        className={`w-full bg-white/5 border pl-11 pr-4 py-3 text-base sm:text-sm rounded-xl focus:outline-none placeholder-stone-500 text-white font-sans-luxury tracking-wide select-text transition-all duration-300
                          ${focusedField === "phone" ? "border-[#dfb15b] ring-1 ring-[#dfb15b]/30 bg-white/10" : "border-white/10 hover:border-white/20"}`}
                      />
                    </div>
                  </div>

                  {/* Attendees Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                    {/* Number of Attendees */}
                    <div className="space-y-1.5">
                      <label htmlFor="rsvp-attendees" className="text-[10px] md:text-xs font-sans-luxury uppercase tracking-[0.2em] text-[#dfb15b]/80 font-semibold block">
                        Number of Attendees
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#dfb15b]/50">
                          {/* Users Icon */}
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                        </span>
                        <select
                          id="rsvp-attendees"
                          value={attendees}
                          disabled={attending === "no"}
                          onChange={(e) => setAttendees(Number(e.target.value))}
                          onFocus={() => setFocusedField("count")}
                          onBlur={() => setFocusedField(null)}
                          className={`w-full bg-white/5 border pl-11 pr-4 py-3 text-base sm:text-sm rounded-xl focus:outline-none text-white font-sans-luxury appearance-none transition-all duration-300
                            ${attending === "no" ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
                            ${focusedField === "count" ? "border-[#dfb15b] ring-1 ring-[#dfb15b]/30 bg-white/10" : "border-white/10 hover:border-white/20"}`}
                        >
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <option key={num} value={num} className="bg-[#01140d] font-sans-luxury">
                              {num} {num === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Attending Status */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] md:text-xs font-sans-luxury uppercase tracking-[0.2em] text-[#dfb15b]/80 font-semibold block">
                        Are you attending?
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setAttending("yes")}
                          className={`py-3 px-2 text-[11px] sm:text-xs tracking-wider leading-tight rounded-xl font-sans-luxury uppercase font-semibold cursor-pointer border transition-all duration-300
                            ${attending === "yes" ? "bg-[#dfb15b]/20 border-[#dfb15b] text-[#dfb15b] shadow-[0_0_15px_rgba(223,177,91,0.15)]" : "bg-white/5 border-white/10 text-stone-400 hover:border-[#dfb15b]/30 hover:bg-[#dfb15b]/5"}`}
                        >
                          YES, JOYFULLY
                        </button>
                        <button
                          type="button"
                          onClick={() => setAttending("no")}
                          className={`py-3 px-2 text-[11px] sm:text-xs tracking-wider leading-tight rounded-xl font-sans-luxury uppercase font-semibold cursor-pointer border transition-all duration-300
                            ${attending === "no" ? "bg-[#ef4444]/15 border-[#ef4444]/60 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.15)]" : "bg-white/5 border-white/10 text-stone-400 hover:border-[#dfb15b]/30 hover:bg-[#dfb15b]/5"}`}
                        >
                          SADLY, NO
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Events Selection */}
                  {attending === "yes" && (
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] md:text-xs font-sans-luxury uppercase tracking-[0.2em] text-[#dfb15b]/80 font-semibold block">
                        Which events will you join?
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { value: "muhurtham", label: "Muhurtham" },
                          { value: "reception", label: "Reception" },
                          { value: "both", label: "Both" }
                        ].map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setEvents(opt.value)}
                            className={`py-2 px-1.5 min-h-[42px] flex items-center justify-center text-center text-[10px] sm:text-xs tracking-wide sm:tracking-wider leading-tight rounded-lg font-sans-luxury uppercase font-medium cursor-pointer border transition-all duration-300
                              ${events === opt.value ? "bg-[#dfb15b]/15 border-[#dfb15b] text-[#dfb15b] shadow-[0_0_10px_rgba(223,177,91,0.1)]" : "bg-white/5 border-white/10 text-[#faf6f0]/50 hover:border-[#dfb15b]/30"}`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Side Selection */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] md:text-xs font-sans-luxury uppercase tracking-[0.2em] text-[#dfb15b]/80 font-semibold block">
                      Whose side do you represent?
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["bride", "groom", "general"].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSide(opt)}
                          className={`py-2 px-1.5 min-h-[42px] flex items-center justify-center text-center text-[10px] sm:text-xs tracking-wide sm:tracking-wider leading-tight rounded-lg font-sans-luxury uppercase font-medium cursor-pointer border transition-all duration-300
                            ${side === opt ? "bg-[#dfb15b]/15 border-[#dfb15b] text-[#dfb15b] shadow-[0_0_10px_rgba(223,177,91,0.1)]" : "bg-white/5 border-white/10 text-[#faf6f0]/50 hover:border-[#dfb15b]/30"}`}
                        >
                          {opt === "general" ? "Mutual Friend" : `${opt}'s family`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message of Blessing */}
                  <div className="space-y-1.5 relative text-left">
                    <label htmlFor="rsvp-message" className="text-[10px] md:text-xs font-sans-luxury uppercase tracking-[0.2em] text-[#dfb15b]/80 font-semibold block">
                      Message of Blessing
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-4 text-[#dfb15b]/50">
                        {/* Heart Icon / Speech bubble */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                      </span>
                      <textarea
                        id="rsvp-message"
                        rows={3}
                        placeholder="Write your loving blessings and wishes to Swagatika & Albert..."
                        value={wishes}
                        onChange={(e) => setWishes(e.target.value)}
                        onFocus={() => setFocusedField("message")}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full bg-white/5 border pl-11 pr-4 py-3 text-base sm:text-sm rounded-xl focus:outline-none placeholder-stone-500 text-white font-sans-luxury tracking-wide select-text transition-all duration-300 resize-none
                          ${focusedField === "message" ? "border-[#dfb15b] ring-1 ring-[#dfb15b]/30 bg-white/10" : "border-white/10 hover:border-white/20"}`}
                      />
                    </div>
                  </div>

                  {submitError && (
                    <p role="alert" className="text-xs text-red-300 bg-red-950/40 border border-red-400/30 rounded-xl px-4 py-2.5 text-left font-sans-luxury">
                      {submitError}
                    </p>
                  )}

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full relative py-3.5 px-4 rounded-xl cursor-pointer select-none border border-[#dfb15b]/20 bg-gradient-to-r from-[#b38428] via-[#dfb15b] to-[#b38428] shadow-[0_4px_15px_rgba(223,177,91,0.3)] font-sans-luxury uppercase font-bold tracking-[0.2em] text-[#021f14] text-xs transition-transform flex items-center justify-center gap-2 overflow-hidden"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-[#021f14]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Seeking blessings...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Response</span>
                        {/* Send icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#021f14]"><line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                      </>
                    )}
                    {/* Shimmer light bar effect */}
                    <div className="absolute top-0 bottom-0 left-[-100px] w-12 bg-white/20 skew-x-12 animate-[shimmer_3s_infinite_linear]" />
                  </motion.button>
                </form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Blessings Wall Column */}
        <div className="w-full lg:w-[45%] flex flex-col justify-between text-left">
          <div className="mb-6">
            <div className="flex items-center gap-1.5 mb-1">
              {/* Handshake/Heart Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#dfb15b]"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
              <span className="text-[10px] uppercase font-sans-luxury tracking-[0.3em] text-[#dfb15b] font-semibold">
                Temple Golden Scroll
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-serif-elegant font-medium tracking-wider text-[#fbf5df]">
              Blessings Wall
            </h3>
            <p className="text-[11px] text-[#faf6f0]/50 font-sans-luxury mt-1 uppercase tracking-wider">
              Traditional plaques from friends and family
            </p>
          </div>

          {/* Scrolling Blessings Wall (natural page flow on mobile, scrollable panel on desktop) */}
          <div className="flex-grow max-h-none lg:max-h-[500px] lg:overflow-y-auto lg:pr-2 space-y-4">
            <AnimatePresence>
              {blessings.map((b) => (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.6 }}
                  className="p-4 rounded-xl border border-white/10 bg-white/5 hover:border-[#dfb15b]/30 backdrop-blur-md shadow-[0_10px_25px_-5px_rgba(0,0,0,0.6)] transition-all duration-300 relative"
                >
                  {/* Family representation tag */}
                  <span className="absolute top-4 right-4 text-[10px] uppercase font-sans-luxury tracking-wider px-2 py-0.5 rounded border border-[#dfb15b]/25 bg-[#320308] text-[#dfb15b]">
                    {b.side === "groom" ? "Groom Side" : b.side === "bride" ? "Bride Side" : "Well Wisher"}
                  </span>
                  
                  <h4 className="text-xs font-sans-luxury font-bold tracking-wider text-[#dfb15b] max-w-[65%]">
                    {b.guestName}
                  </h4>
                  <p className="text-[11px] text-[#faf6f0]/50 font-sans-luxury uppercase mt-0.5">
                    {b.isAttending === "yes"
                      ? `${b.guestCount} ${b.guestCount === 1 ? "Guest" : "Guests"} • Attending`
                      : "Not Attending"}
                  </p>
                  <p className="text-sm text-[#faf6f0]/85 font-quote italic mt-3 leading-relaxed tracking-wide border-l-2 border-[#dfb15b]/30 pl-3">
                    “{b.message}”
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Footer traditional divider */}
          <div className="mt-8 flex justify-center text-[#dfb15b] opacity-35">
            <svg viewBox="0 0 100 20" className="w-24 h-5 fill-current">
              <path d="M10 5 Q30-5 50 5 T90 5" stroke="#dfb15b" strokeWidth="1" fill="none" />
              <circle cx="50" cy="5" r="2" />
              <circle cx="30" cy="5" r="1.5" />
              <circle cx="70" cy="5" r="1.5" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
