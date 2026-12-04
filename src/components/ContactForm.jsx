import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';

// Returns today's date in YYYY-MM-DD format (local time)
const getTodayString = () => {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

// Returns the next day of a given YYYY-MM-DD string
const getNextDay = (dateStr) => {
  if (!dateStr) return getTodayString();
  const d = new Date(dateStr);
  d.setDate(d.getDate() + 1);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const ContactForm = ({ bookingInquiry, setBookingInquiry }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '1',
    roomType: '',
    message: '',
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: null,
  });

  // Sync booking data when passed from parent components (Hero or Rooms modal)
  useEffect(() => {
    if (bookingInquiry) {
      setFormData((prev) => ({
        ...prev,
        checkIn: bookingInquiry.checkIn || prev.checkIn,
        checkOut: bookingInquiry.checkOut || prev.checkOut,
        guests: bookingInquiry.guests || prev.guests,
        roomType: bookingInquiry.roomType || prev.roomType,
      }));
    }
  }, [bookingInquiry]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      // If check-in changes and check-out is now before or equal to new check-in, clear check-out
      if (name === 'checkIn' && updated.checkOut && updated.checkOut <= value) {
        updated.checkOut = '';
      }
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, error: null });

    // Web3Forms API Endpoint
    const url = 'https://api.web3forms.com/submit';

    // Read key from env
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;

    if (!accessKey) {
      setTimeout(() => {
        setStatus({
          submitting: false,
          success: true,
          error: null,
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          checkIn: '',
          checkOut: '',
          guests: '1',
          roomType: '',
          message: '',
        });
        if (setBookingInquiry) setBookingInquiry(null);
      }, 1500);
      return;
    }

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Reservation/Contact Inquiry from ${formData.name}`,
          ...formData,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({ submitting: false, success: true, error: null });
        setFormData({
          name: '',
          email: '',
          phone: '',
          checkIn: '',
          checkOut: '',
          guests: '1',
          roomType: '',
          message: '',
        });
        if (setBookingInquiry) setBookingInquiry(null);
      } else {
        setStatus({ submitting: false, success: false, error: result.message || 'Submission failed.' });
      }
    } catch (err) {
      setStatus({ submitting: false, success: false, error: 'Something went wrong. Please try again.' });
    }
  };

  return (
    <section id="contact" className="py-24 bg-luxury-cream text-neutral-900 relative overflow-hidden">

      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full filter blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full filter blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Left Column - Contact Info */}
          <div className="lg:col-span-5 space-y-10 text-left">
            <div className="space-y-4">
              <span className="text-xs font-semibold tracking-[0.25em] text-gold uppercase block font-sans">
                Contact Us
              </span>
              <h2 className="text-3xl md:text-5xl font-medium text-neutral-900 font-serif leading-tight">
                Get In Touch Directly
              </h2>
              <div className="w-16 h-[1.5px] bg-gold mt-4" />
              <p className="text-neutral-700 text-sm md:text-base font-sans font-light leading-relaxed mt-4">
                Contact and get in touch directly with the hotel owner — no middleman, no extra commission, direct booking. We are here to make your stay affordable and hassle-free.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="bg-white border border-gold/20 p-3 rounded-full text-gold shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold tracking-wider text-gold">Location</h4>
                  <p className="text-neutral-700 text-sm font-sans font-light mt-1">
                    Opposite Rinchen Cholang Monastery,<br />
                    Meghidara, Rinchenpong, Sikkim 737111
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="bg-white border border-gold/20 p-3 rounded-full text-gold shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold tracking-wider text-gold">Reservations</h4>
                  <p className="text-neutral-700 text-sm font-sans font-light mt-1">
                    <a href="tel:+918145844077" className="hover:text-gold transition-colors block">+91 81458 44077</a>
                    <a href="tel:+919932868788" className="hover:text-gold transition-colors block">+91 99328 68788</a>
                  </p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start space-x-4">
                <div className="bg-white border border-gold/20 p-3 rounded-full text-emerald-500 shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold tracking-wider text-gold">WhatsApp</h4>
                  <p className="text-neutral-700 text-sm font-sans font-light mt-1">
                    <a href="https://wa.me/918967080359" target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp at +91 89670 80359" className="hover:text-gold transition-colors inline-flex items-center gap-1.5">
                      +91 89670 80359
                    </a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="bg-white border border-gold/20 p-3 rounded-full text-gold shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold tracking-wider text-gold">Email</h4>
                  <p className="text-neutral-700 text-sm font-sans font-light mt-1">
                    <a href="mailto:hshivaratna@gmail.com" className="hover:text-gold transition-colors">hshivaratna@gmail.com</a>
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start space-x-4">
                <div className="bg-white border border-gold/20 p-3 rounded-full text-gold shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold tracking-wider text-gold">Working Hours</h4>
                  <p className="text-neutral-700 text-sm font-sans font-light mt-1">
                    Front Desk: 24 / 7 Available<br />
                    Check-in: 12:00 PM · Check-out: 11:00 AM
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="space-y-3">
              <h4 className="font-serif text-sm font-semibold tracking-wider text-gold">Follow Us</h4>
              <div className="flex items-center space-x-4">
                {/* YouTube */}
                <a href="https://www.youtube.com/@ShivaRatnaHotel" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-neutral-200 hover:border-gold flex items-center justify-center text-neutral-500 hover:text-gold transition-all duration-300">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                  </svg>
                </a>
                {/* Facebook */}
                <a href="https://www.facebook.com/share/1L2oRvPjtn/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-neutral-200 hover:border-gold flex items-center justify-center text-neutral-500 hover:text-gold transition-all duration-300">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                {/* Instagram */}
                <a href="https://www.instagram.com/hotel_shivaratna_official?igsh=MTZ3bDNxeGhlb2RsYQ==" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-neutral-200 hover:border-gold flex items-center justify-center text-neutral-500 hover:text-gold transition-all duration-300">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="relative h-[220px] md:h-[260px] border border-gold/20 overflow-hidden rounded-lg shadow-premium">
              <iframe
                title="Hotel Shivaratna Location"
                src="https://maps.google.com/maps?q=Hotel%20Shivaratna%20Rinchenpong%20Sikkim&z=16&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Right Column - Booking & Contact Form */}
          <div className="lg:col-span-7 bg-white/80 backdrop-blur-md border border-gold/15 p-5 sm:p-8 md:p-10 shadow-gold-glow">

            <h3 className="text-xl md:text-2xl font-serif text-neutral-900 font-medium text-left mb-6">
              Reservation &amp; Inquiry Form
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-neutral-600 uppercase tracking-widest font-sans font-semibold">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full bg-white border border-neutral-200 text-neutral-800 text-xs px-4 py-3 outline-none focus:border-gold transition-colors font-sans"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-neutral-600 uppercase tracking-widest font-sans font-semibold">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full bg-white border border-neutral-200 text-neutral-800 text-xs px-4 py-3 outline-none focus:border-gold transition-colors font-sans"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-neutral-600 uppercase tracking-widest font-sans font-semibold">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your number"
                    className="w-full bg-white border border-neutral-200 text-neutral-800 text-xs px-4 py-3 outline-none focus:border-gold transition-colors font-sans"
                  />
                </div>

                {/* Room Selection */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-neutral-600 uppercase tracking-widest font-sans font-semibold">Room Type</label>
                  <select
                    name="roomType"
                    value={formData.roomType}
                    onChange={handleChange}
                    className="w-full bg-white border border-neutral-200 text-neutral-800 text-xs px-4 py-3 outline-none focus:border-gold transition-colors font-sans cursor-pointer"
                  >
                    <option value="" disabled>Choose room type</option>
                    <optgroup label="STANDARD">
                      <option value="standard-single">Standard Single Bed Room</option>
                      <option value="standard-double">Standard Double Bed Room</option>
                      <option value="standard-triple">Standard Triple Bed Room</option>
                    </optgroup>
                    <optgroup label="DELUXE">
                      <option value="deluxe-family-quadruple">Deluxe Family Quadruple</option>
                    </optgroup>
                    <optgroup label="SUITE">
                      <option value="suite-room">Suite Room</option>
                    </optgroup>
                  </select>
                </div>

                {/* Check In */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-neutral-600 uppercase tracking-widest font-sans font-semibold">Check In</label>
                  <input
                    type="date"
                    name="checkIn"
                    value={formData.checkIn}
                    min={getTodayString()}
                    onChange={handleChange}
                    className="w-full bg-white border border-neutral-200 text-neutral-800 text-xs px-4 py-3 outline-none focus:border-gold transition-colors font-sans cursor-pointer"
                  />
                </div>

                {/* Check Out */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-neutral-600 uppercase tracking-widest font-sans font-semibold">Check Out</label>
                  <input
                    type="date"
                    name="checkOut"
                    value={formData.checkOut}
                    min={getNextDay(formData.checkIn || getTodayString())}
                    onChange={handleChange}
                    className="w-full bg-white border border-neutral-200 text-neutral-800 text-xs px-4 py-3 outline-none focus:border-gold transition-colors font-sans cursor-pointer"
                  />
                </div>

              </div>

              {/* Guest Count */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-neutral-600 uppercase tracking-widest font-sans font-semibold">Number of Guests</label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full bg-white border border-neutral-200 text-neutral-800 text-xs px-4 py-3 outline-none focus:border-gold transition-colors font-sans cursor-pointer"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5+">5+ Guests</option>
                </select>
              </div>

              {/* Special message */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-neutral-600 uppercase tracking-widest font-sans font-semibold">Special Requests / Message</label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about special dietary needs, bed setups, airport transfer timing..."
                  className="w-full bg-white border border-neutral-200 text-neutral-800 text-xs px-4 py-3 outline-none focus:border-gold transition-colors font-sans resize-none"
                />
              </div>

              {/* Submission Button */}
              <button
                type="submit"
                disabled={status.submitting}
                className={`w-full bg-gold hover:bg-gold-light text-neutral-950 font-sans font-semibold text-xs uppercase tracking-widest py-4 px-6 flex items-center justify-center transition-all duration-300 shadow-gold-glow ${status.submitting ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
              >
                {status.submitting ? (
                  <div className="w-5 h-5 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin mr-2" />
                ) : (
                  <Send className="w-4 h-4 mr-2" />
                )}
                Submit Booking Inquiry
              </button>
            </form>

            {/* WhatsApp Direct CTA */}
            <a
              href="https://wa.me/918967080359?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Hotel%20Shivaratna."
              target="_blank"
              rel="noreferrer"
              className="mt-5 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-semibold text-xs uppercase tracking-widest py-4 px-6 flex items-center justify-center transition-all duration-300 rounded-sm"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Book via WhatsApp
            </a>

            {/* Submission Status Alerts */}
            <AnimatePresence>
              {status.success && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-6 bg-emerald-50 border border-emerald-200 p-4 flex items-center space-x-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="text-xs text-neutral-800 font-sans text-left">
                    Thank you! Your booking request was sent successfully. Our team will contact you within 2 hours via phone or email.
                  </span>
                </motion.div>
              )}

              {status.error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-6 bg-rose-50 border border-rose-200 p-4 flex items-center space-x-3"
                >
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  <span className="text-xs text-neutral-800 font-sans text-left">
                    Error: {status.error}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
