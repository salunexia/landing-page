export interface ChatMessage {
  id: string;
  sender: "patient" | "bot";
  text: string;
  time: string;
}

export interface ClinicRecord {
  status: string;
  queueCode: string;
  fields: Array<{ label: string; value: string }>;
  nextStep: string;
}

export interface ChatbotFeature {
  id: string;
  number: string;
  title: string;
  description: string;
  patientName: string;
  messages: ChatMessage[];
  clinicRecord: ClinicRecord;
}

export const WHATSAPP_CONTACT_HREF = "#contact";

export const HERO_CONTENT = {
  brand: "Salunexia",
  headline: "Advancing Healthcare Through Technology",
  lead: "We build practical digital tools that make healthcare easier to reach and simpler to run—for both clinics and the patients they care for.",
  focusLabel: "Our focus",
  focusText:
    "Removing day-to-day administrative friction through thoughtful automation, starting with WhatsApp-based clinic chatbots.",
  primaryCta: "Contact our team",
  secondaryCta: "See how it works",
};

export const CHATBOT_SECTION = {
  title: "WhatsApp-Based Healthcare Chatbot",
  intro:
    "Our current project is an automated WhatsApp assistant built to handle routine communication and administration between healthcare clinics and their patients.",
  disclaimer:
    "Administrative workflow only: Salunexia automates clinic scheduling, visit reminders, and pre-visit intake organization for review by licensed clinicians. It does not provide medical diagnoses, clinical advice, or sell medications or medical devices.",
  features: [
    {
      id: "registration",
      number: "01",
      title: "Registration & Appointment Booking",
      description:
        "Automates patient registration, appointment scheduling, and booking changes directly inside WhatsApp.",
      patientName: "Rina Kusuma",
      messages: [
        {
          id: "r1",
          sender: "patient",
          text: "Hi, I would like to book a general check-up for tomorrow morning.",
          time: "09:14",
        },
        {
          id: "r2",
          sender: "bot",
          text: "Good morning. We have open slots tomorrow at 09:30 and 11:00 with Dr. Hottua. Which time works best for you?",
          time: "09:14",
        },
        {
          id: "r3",
          sender: "patient",
          text: "09:30 please. Name: Rina Kusuma.",
          time: "09:15",
        },
        {
          id: "r4",
          sender: "bot",
          text: "Confirmed for Rina Kusuma tomorrow at 09:30. Your registration code is SLX-204. Reply here anytime if you need to reschedule.",
          time: "09:15",
        },
      ],
      clinicRecord: {
        status: "Booked",
        queueCode: "SLX-204",
        fields: [
          { label: "Patient", value: "Rina Kusuma" },
          { label: "Visit type", value: "General check-up" },
          { label: "Schedule", value: "Tomorrow · 09:30 WIB" },
        ],
        nextStep: "Added to clinic morning schedule automatically",
      },
    },
    {
      id: "requests",
      number: "02",
      title: "Patient Request Management",
      description:
        "Handles incoming patient questions and follow-up requests through clear, automated conversations.",
      patientName: "Budi Santoso",
      messages: [
        {
          id: "q1",
          sender: "patient",
          text: "Is my lab result from Tuesday ready to pick up, and what are the clinic hours today?",
          time: "13:40",
        },
        {
          id: "q2",
          sender: "bot",
          text: "We are open today until 18:00 WIB. Please share your booking code or date of birth so I can check your lab status.",
          time: "13:40",
        },
        {
          id: "q3",
          sender: "patient",
          text: "Booking code SLX-118.",
          time: "13:41",
        },
        {
          id: "q4",
          sender: "bot",
          text: "Your lab report is ready at the front desk. Would you like to book a quick review slot with your doctor?",
          time: "13:41",
        },
      ],
      clinicRecord: {
        status: "Resolved",
        queueCode: "SLX-118",
        fields: [
          { label: "Request", value: "Lab result & clinic hours" },
          { label: "Response time", value: "Instant automated reply" },
          { label: "Follow-up", value: "Offered doctor review slot" },
        ],
        nextStep: "Front desk notified only if patient requests review",
      },
    },
    {
      id: "medical-info",
      number: "03",
      title: "Pre-Visit Intake Organization",
      description:
        "Organizes pre-visit administrative intake notes from patient messages so licensed healthcare practitioners can review them before consultation.",
      patientName: "Dina Maharani",
      messages: [
        {
          id: "m1",
          sender: "patient",
          text: "I have had a mild fever and dry cough for 3 days, mostly at night. No drug allergies.",
          time: "10:02",
        },
        {
          id: "m2",
          sender: "bot",
          text: "Thank you for sharing. Are you currently taking any medication for the fever or cough?",
          time: "10:02",
        },
        {
          id: "m3",
          sender: "patient",
          text: "Only paracetamol yesterday evening.",
          time: "10:03",
        },
        {
          id: "m4",
          sender: "bot",
          text: "Noted. I have organized these details for the doctor to review before your consultation at 11:00.",
          time: "10:03",
        },
      ],
      clinicRecord: {
        status: "Ready for clinician",
        queueCode: "SLX-209",
        fields: [
          { label: "Symptoms", value: "Mild fever, dry cough (3 days)" },
          { label: "Medication", value: "Paracetamol (prior evening)" },
          { label: "Allergies", value: "None reported" },
        ],
        nextStep: "Structured intake summary delivered to practitioner",
      },
    },
    {
      id: "automation",
      number: "04",
      title: "Administrative Automation",
      description:
        "Cuts down repetitive manual typing and keeps clinic workflows moving smoothly without adding staff overhead.",
      patientName: "Clinic Desk Queue",
      messages: [
        {
          id: "a1",
          sender: "bot",
          text: "Reminder: Your appointment at Klinik Sehat is today at 14:00 WIB. Reply 1 to confirm or 2 to reschedule.",
          time: "08:00",
        },
        {
          id: "a2",
          sender: "patient",
          text: "1",
          time: "08:04",
        },
        {
          id: "a3",
          sender: "bot",
          text: "Thank you, your attendance is confirmed. Please arrive 10 minutes early for check-in.",
          time: "08:04",
        },
      ],
      clinicRecord: {
        status: "Workflow synced",
        queueCode: "AUTO-14",
        fields: [
          { label: "Attendance", value: "Confirmed by patient" },
          { label: "Reminder", value: "Sent 6 hours before visit" },
          { label: "Manual effort", value: "Zero front-desk calls needed" },
        ],
        nextStep: "Patient marked confirmed on daily clinic roster",
      },
    },
  ] as ChatbotFeature[],
};

export const WHY_WHATSAPP = {
  title: "Why WhatsApp?",
  statement: "Technology should adapt to people, not the other way around.",
  intro:
    "Instead of asking patients and clinic staff to learn another app, we build on WhatsApp—the messaging tool they already open every day.",
  advantages: [
    {
      title: "Familiarity",
      description:
        "Patients interact inside a platform they already know and trust.",
    },
    {
      title: "Accessibility",
      description: "No extra app downloads, accounts, or passwords required.",
    },
    {
      title: "Convenience",
      description:
        "Patients ask questions and manage appointments through simple messages.",
    },
    {
      title: "Simplicity",
      description:
        "Minimal learning curve for both patients and front-desk clinic teams.",
    },
    {
      title: "Integration",
      description:
        "Fits naturally into existing communication habits between clinics and patients.",
    },
  ],
};

export const STORY_CONTENT = {
  title: "Our Story",
  founded: "Founded in 2024",
  founders: [
    { name: "dr. Hottua", role: "Medical Doctor & Co-Founder" },
    { name: "Abi", role: "Software Engineer & Co-Founder" },
  ],
  paragraphs: [
    "Salunexia began in 2024 when Hottua and Abi met through mutual acquaintances and realized they shared the same conviction: healthcare technology should solve real daily problems.",
    "The idea started with Hottua, a medical doctor who saw firsthand how much time administrative work pulls away from clinical care. As AI and automation matured, he pictured a healthcare system where routine coordination runs quietly in the background—freeing doctors and staff to focus on patients.",
    "Partnering with Abi, who brings experience in software engineering, AI development, and leading digitalization projects across multiple industries, that clinical insight took shape as working software.",
    "Today, we focus on practical technology that bridges everyday clinic operations and modern digital care.",
  ],
  visionTitle: "Our Vision",
  visionText:
    "To make healthcare services more accessible, efficient, and patient-centered through technological innovation.",
  missionTitle: "Our Mission",
  missions: [
    "Simplify healthcare administration through automation",
    "Improve communication between patients and healthcare providers using artificial intelligence",
    "Make digital health accessible and available for all healthcare providers",
    "Build practical, user-friendly digital healthcare solutions",
  ],
};

export const CONTACT_CONTENT = {
  title: "Contact Us",
  lead: "Running a clinic or exploring WhatsApp automation for your healthcare team? Reach out directly.",
  whatsappDisplay: "+6281808123424",
  whatsappHref: "tel:+6281808123424",
  phoneDisplay: "02139525970",
  phoneHref: "tel:+622139525970",
  email: "admin@salunexia.id",
  emailHref: "mailto:admin@salunexia.id",
  company: "PT Aman Medika Jaya",
  address: "Revenue Tower Lt. 19 SCBD, Jl. Jend. Sudirman No. 52-53, Jakarta Selatan 12190, Indonesia",
};
