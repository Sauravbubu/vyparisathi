export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  city: string;
  state: string;
  service: string;
  quote: string;
  rating: number;
}

export interface GeneralFaq {
  question: string;
  answer: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Debashish Mohanty",
    role: "Founder",
    company: "Utkal Fresh Foods Pvt Ltd",
    city: "Bhubaneswar",
    state: "Odisha",
    service: "Pvt Ltd + FSSAI + GST",
    quote:
      "We checked our company name right on the site and connected with the Laxmisagar center on WhatsApp within minutes. Having a real local office gave our family investors total confidence.",
    rating: 5,
  },
  {
    id: "t-2",
    name: "Priya Deshmukh",
    role: "Co-founder",
    company: "KalaCraft Studio",
    city: "Pune",
    state: "Maharashtra",
    service: "Trademark & GST Filing",
    quote:
      "Unlike call-center platforms where nobody follows up, our Pune relationship manager actually explained the trademark class objection over WhatsApp and handled the reply smoothly.",
    rating: 5,
  },
  {
    id: "t-3",
    name: "Karthik Subramanian",
    role: "Director",
    company: "HexaGrid Systems",
    city: "Bengaluru",
    state: "Karnataka",
    service: "Virtual Accountant & TDS",
    quote:
      "Everything moves fast digitally, zero chasing receipts in confusing dashboards. Monthly bookkeeping, GST returns, and TDS 24Q happen on autopilot with transparent pricing.",
    rating: 5,
  },
  {
    id: "t-4",
    name: "Ananya Chatterjee",
    role: "Managing Partner",
    company: "Bengal Loom Exports",
    city: "Kolkata",
    state: "West Bengal",
    service: "IEC & GST LUT Filing",
    quote:
      "Our export code and zero-rated LUT filing were completed ahead of schedule. Being able to message our Kolkata desk in Bengali made the paperwork completely stress-free.",
    rating: 5,
  },
  {
    id: "t-5",
    name: "Raghavendra Singh",
    role: "Proprietor",
    company: "PinkCity Hardware",
    city: "Jaipur",
    state: "Rajasthan",
    service: "CMA Data & Bank Loan Report",
    quote:
      "Our bank needed a properly formatted CMA report for working capital enhancement. The Jaipur center prepared the financials in 4 days and our loan was sanctioned.",
    rating: 5,
  },
  {
    id: "t-6",
    name: "Neha Patel",
    role: "Founder",
    company: "Aarogya Organics",
    city: "Ahmedabad",
    state: "Gujarat",
    service: "ISO 9001 & MSME",
    quote:
      "No forced payment page before talking to a human. I entered my pincode, verified my number, and got clear answers and a document checklist straight on WhatsApp.",
    rating: 5,
  },
];

export const GENERAL_FAQS: GeneralFaq[] = [
  {
    question: "Why is there no online checkout or payment gateway?",
    answer:
      "Business compliance fees depend on exact state stamp duties, business turnover, entity structure, and government fees. Instead of charging blindly upfront, we connect you directly with your nearest local service point on WhatsApp so you get a transparent, exact quote and document checklist first.",
  },
  {
    question: "What does 'Phygital' with 20+ states physical presence mean?",
    answer:
      "You enjoy fast online discovery, MCA name checking, and instant WhatsApp onboarding — backed by real physical service points across 20+ Indian states. If you ever prefer a phone call or in-person document review, you have a local office in your state.",
  },
  {
    question: "Is my Aadhaar number safe and kept private?",
    answer:
      "Yes. Your Aadhaar number is used strictly to confirm KYC readiness for registrations like GST, Company Incorporation, and DSC. It is automatically masked on screen (XXXX XXXX 1234) and only the last 4 digits are included in the WhatsApp handoff message, aligned with India's DPDP Act principles.",
  },
  {
    question: "How quickly will a local expert respond on WhatsApp?",
    answer:
      "During working hours (Mon–Sat, 9:30 AM – 7:00 PM IST), our assigned regional center responds within 5–10 minutes on WhatsApp with the complete checklist, timeline, and fee breakdown.",
  },
  {
    question: "Can I get services in my regional language?",
    answer:
      "Yes! Our local desks support regional languages including Odia, Hindi, Marathi, Bengali, Kannada, Tamil, Gujarati, Telugu, Malayalam, Punjabi, and Assamese alongside English.",
  },
  {
    question: "Are government fees included in the starting prices shown?",
    answer:
      "Prices displayed on service cards represent our transparent starting professional fee. Applicable government fees, state stamp duties, or DSC charges (if required) are clearly itemized by your local expert before you approve proceeding.",
  },
  {
    question: "What is the official website of Vyapari Sathi?",
    answer:
      "The official website of Vyapari Sathi (also searched as VyapariSathi or Vyapar Sathi) is https://vyaparisathi.com. Our corporate headquarters is at Plot 1024, Ganesh Mandap Chak, Laxmisagar, Bhubaneswar, Odisha 751007, with 35+ local service points across 20+ Indian states.",
  },
];
