export const agents = [
  {
    id: 1,
    name: "Digital Adoption Agent",
    codename: "PATHFINDER",
    color: "#00D4AA",
    icon: "🧭",
    mission: "Ensure every customer completes their digital banking journey.",
    capabilities: [
      "Detects journey abandonment in real-time",
      "Sends contextual help nudges",
      "Guides first-time users step by step",
      "Reduces drop-off by up to 67%",
      "Supports 22 Indian languages"
    ],
    aiModel: "Behavioral Pattern Recognition + NLP",
    impact: "67% reduction in drop-offs"
  },
  {
    id: 2,
    name: "Financial Literacy Agent",
    codename: "GURU",
    color: "#7C3AED",
    icon: "📚",
    mission: "Make every banking concept understandable for every Indian.",
    capabilities: [
      "Adapts explanation complexity to user level",
      "Explains EMI, SIP, insurance in simple terms",
      "Uses analogies from local life",
      "Delivers micro-lessons at the right moment",
      "Voice-first support for low-literacy users"
    ],
    aiModel: "Adaptive Learning + Knowledge Graph",
    impact: "3.2x increase in product understanding"
  },
  {
    id: 3,
    name: "Fraud Guardian Agent",
    codename: "KAVACH",
    color: "#EF4444",
    icon: "🛡️",
    mission: "Protect every customer from fraud before it happens.",
    capabilities: [
      "Real-time transaction anomaly detection",
      "Phishing link scanner for messages",
      "Suspicious call pattern recognition",
      "Instant freeze + alert for seniors",
      "Behavioral biometrics verification"
    ],
    aiModel: "Anomaly Detection + Graph Neural Network",
    impact: "89% fraud prevention rate"
  },
  {
    id: 4,
    name: "Opportunity Discovery Agent",
    codename: "PRAGATI",
    color: "#F59E0B",
    icon: "💡",
    mission: "Ensure no customer misses a benefit they deserve.",
    capabilities: [
      "Matches customers to government schemes",
      "Discovers PM Kisan, PMJDY eligibility",
      "Scholarship and subsidy alerts",
      "SBI product opportunity matching",
      "Proactive benefit expiry reminders"
    ],
    aiModel: "Recommendation Engine + Knowledge Graph",
    impact: "₹2,400 avg annual benefit unlocked per user"
  },
  {
    id: 5,
    name: "Life Event Prediction Agent",
    codename: "JEEVAN",
    color: "#10B981",
    icon: "🌱",
    mission: "Anticipate financial needs before the customer realizes them.",
    capabilities: [
      "Student → education loan + internship banking",
      "Marriage → joint account + home loan planning",
      "Parenthood → child savings + insurance",
      "Retirement → pension + healthcare planning",
      "Career change → income smoothing support"
    ],
    aiModel: "Life Stage Prediction + Temporal Modeling",
    impact: "4.1x increase in product discovery"
  },
  {
    id: 6,
    name: "Inclusion Agent",
    codename: "SAHYOG",
    color: "#F4C400",
    icon: "🤝",
    mission: "Remove every barrier between rural India and digital banking.",
    capabilities: [
      "22 regional language support",
      "Voice-first interface for low-literacy",
      "Offline-first rural architecture",
      "BC (Banking Correspondent) coordination",
      "Feature phone compatible interface"
    ],
    aiModel: "Multilingual NLP + Voice AI",
    impact: "Reaches 650M unbanked/underbanked Indians"
  },
  {
    id: 7,
    name: "Financial Wellness Agent",
    codename: "SAMRIDHI",
    color: "#EC4899",
    icon: "❤️",
    mission: "Build lifelong financial health for every SBI customer.",
    capabilities: [
      "Personalized savings recommendations",
      "Spending pattern analysis",
      "Emergency fund adequacy tracking",
      "Goal-based investment nudges",
      "Debt health monitoring"
    ],
    aiModel: "Time Series Analysis + Behavioral Finance AI",
    impact: "28% improvement in savings rate"
  },
  {
    id: 8,
    name: "Orchestrator Agent",
    codename: "BRAHMA",
    color: "#6366F1",
    icon: "⚡",
    mission: "Coordinate all agents with perfect timing and priority.",
    capabilities: [
      "Multi-agent conflict resolution",
      "Priority queue management",
      "Customer context aggregation",
      "Intervention timing optimization",
      "Cross-agent learning sync"
    ],
    aiModel: "Meta-Learning + Multi-Agent Reinforcement Learning",
    impact: "Central brain of the entire ecosystem"
  }
]

export const demoScenarios = [
  {
    id: 1,
    title: "First-time UPI setup abandonment",
    persona: "Ramu, 58, retired farmer, Rajasthan",
    trigger: "UPI registration abandoned at step 3 of 5",
    agentsActivated: ["PATHFINDER", "GURU", "SAHYOG"],
    outcome: "Voice guidance in Rajasthani dialect. Journey completion: 94%.",
    intervention: "Namaste Ramji 🙏 Aapka UPI registration adhura hai. Kya main aapki madad kar sakta hoon? ▶ Play voice guide",
    category: "Digital Adoption"
  },
  {
    id: 2,
    title: "Suspicious OTP call to senior citizen",
    persona: "Meenakshi, 71, retired teacher, Chennai",
    trigger: "Unusual OTP request + incoming call from unknown number",
    agentsActivated: ["KAVACH"],
    outcome: "Call blocked, family member notified, police report filed.",
    intervention: "⚠️ KAVACH ALERT: This looks like a fraud call. We've blocked the OTP and alerted your daughter Priya.",
    category: "Fraud Prevention"
  },
  {
    id: 3,
    title: "Loan eligibility discovery",
    persona: "Deepak, 26, software engineer, Hyderabad",
    trigger: "Recent salary jump detected + no investment products",
    agentsActivated: ["JEEVAN", "PRAGATI", "SAMRIDHI"],
    outcome: "Personalized SBI home loan pre-approval offer + SIP recommendation.",
    intervention: "Hi Deepak! Your salary grew 45% this year 🎉 You now qualify for a ₹35L home loan. Also, ₹5,000/month SIP could build ₹1.2Cr by age 45.",
    category: "Opportunity Discovery"
  },
  {
    id: 4,
    title: "Government scheme match for farmer",
    persona: "Kalpana, 44, farmer, Maharashtra",
    trigger: "Agricultural land records + account pattern shows farming income",
    agentsActivated: ["PRAGATI", "SAHYOG"],
    outcome: "PM Kisan Samman Nidhi enrollment. ₹6,000/year direct benefit.",
    intervention: "Kalpanaji, tumhara PM Kisan Yojana ka labh nahi mila. Abhi enroll karo — ₹6,000 seedha account mein aayega. 🌾",
    category: "Financial Inclusion"
  },
  {
    id: 5,
    title: "Post-marriage financial planning",
    persona: "Arjun & Sneha, both 28, recently married",
    trigger: "Joint account opened + change in address + salary transfers",
    agentsActivated: ["JEEVAN", "SAMRIDHI", "GURU"],
    outcome: "Home loan readiness plan. Joint SIP recommendation. Insurance gap identified.",
    intervention: "Congratulations on your marriage! 🎉 JanMitra has created a joint financial plan. Ready to explore your home-buying journey together?",
    category: "Life Event"
  },
  {
    id: 6,
    title: "Student education loan guidance",
    persona: "Priya, 18, Class 12 student, Bihar",
    trigger: "NEET exam registration detected + no education loan inquiry",
    agentsActivated: ["PATHFINDER", "PRAGATI", "GURU"],
    outcome: "SBI Scholar Loan pre-qualification. Step-by-step application guide.",
    intervention: "Hi Priya! 📚 Preparing for NEET? You may qualify for SBI Scholar Loan up to ₹20L at 8.15%. Let me guide you through the application.",
    category: "Digital Adoption"
  },
  {
    id: 7,
    title: "Retirement pension optimization",
    persona: "Suresh, 62, retiring government employee, Delhi",
    trigger: "Retirement date approaching + pension account setup incomplete",
    agentsActivated: ["JEEVAN", "SAMRIDHI", "PATHFINDER"],
    outcome: "Pension digitization completed. Healthcare insurance recommendation. FD ladder strategy.",
    intervention: "Sureshji, your retirement is in 3 months. Let's ensure your pension is set up digitally. I've also found a healthcare plan that covers 90% of your needs.",
    category: "Life Event"
  },
  {
    id: 8,
    title: "Small business digital payments",
    persona: "Lakshmi, 35, kirana store owner, Karnataka",
    trigger: "Multiple cash deposits + no QR/UPI merchant setup",
    agentsActivated: ["PATHFINDER", "SAHYOG", "PRAGATI"],
    outcome: "SBI merchant QR setup. MUDRA loan eligibility discovered. ₹10L business loan pre-approved.",
    intervention: "Lakshmi, switch to digital payments and save 2 hours daily! I can set up your SBI QR code in 5 minutes. Also, you qualify for a MUDRA loan. 💼",
    category: "Digital Adoption"
  },
  {
    id: 9,
    title: "Insurance gap for young family",
    persona: "Vikram, 32, new father, Mumbai",
    trigger: "Child's birth detected via account pattern + no life insurance",
    agentsActivated: ["JEEVAN", "SAMRIDHI", "GURU"],
    outcome: "SBI Life Insurance recommendation. Child education SIP started. Emergency fund assessment.",
    intervention: "Congratulations on becoming a father! 👶 Your family now needs ₹1Cr life cover. SBI Life Smart Shield costs just ₹450/month. Shall I explain?",
    category: "Life Event"
  },
  {
    id: 10,
    title: "Phishing SMS detection",
    persona: "Anita, 45, homemaker, Gujarat",
    trigger: "Suspicious SMS with fake SBI link received",
    agentsActivated: ["KAVACH", "GURU"],
    outcome: "Phishing link blocked. Educational alert sent. SMS reported to CERT-In.",
    intervention: "🛡️ KAVACH blocked a dangerous link! This SMS is NOT from SBI. Never click links asking for OTP. Real SBI will never ask for your password.",
    category: "Fraud Prevention"
  },
  {
    id: 11,
    title: "Crop insurance claim assistance",
    persona: "Bharat, 55, farmer, UP",
    trigger: "Severe weather alert in region + active crop insurance policy",
    agentsActivated: ["PRAGATI", "PATHFINDER", "SAHYOG"],
    outcome: "Proactive crop insurance claim initiated. Documentation guide in Hindi.",
    intervention: "Bharatji 🌧️ Heavy rains detected in your area. Your crop insurance claim can be filed now. I'll guide you step by step in Hindi.",
    category: "Opportunity Discovery"
  },
  {
    id: 12,
    title: "Overdraft facility awareness",
    persona: "Geeta, 40, daily wage worker, Jharkhand",
    trigger: "Jan Dhan account with low balance + recurring small withdrawals",
    agentsActivated: ["PRAGATI", "GURU", "SAHYOG"],
    outcome: "PM Jan Dhan overdraft facility activated. Financial literacy on emergency funds.",
    intervention: "Geetaji, aapke Jan Dhan account mein ₹10,000 emergency overdraft milta hai! Koi guarantee nahi chahiye. Abhi activate karein? 🤝",
    category: "Financial Inclusion"
  }
]

export const feedItems = [
  { agent: "KAVACH", color: "#EF4444", icon: "🛡️", action: "Blocked suspicious OTP request from unknown number", time: "2m ago" },
  { agent: "PRAGATI", color: "#F59E0B", icon: "💡", action: "New PM Surya Ghar Yojana match found — ₹78,000 subsidy", time: "15m ago" },
  { agent: "GURU", color: "#7C3AED", icon: "📚", action: "Explained fixed vs floating interest rate in Hindi", time: "1h ago" },
  { agent: "PATHFINDER", color: "#00D4AA", icon: "🧭", action: "Resumed your KCC loan application — step 4 of 6", time: "2h ago" },
  { agent: "SAMRIDHI", color: "#EC4899", icon: "❤️", action: "Savings goal 'Emergency Fund' reached 72% — ₹36,000", time: "3h ago" },
  { agent: "JEEVAN", color: "#10B981", icon: "🌱", action: "Detected career milestone — exploring investment options", time: "5h ago" },
  { agent: "SAHYOG", color: "#F4C400", icon: "🤝", action: "Voice interface activated for Marathi banking session", time: "6h ago" },
  { agent: "BRAHMA", color: "#6366F1", icon: "⚡", action: "Coordinated 3 agents for your home loan journey", time: "8h ago" },
  { agent: "KAVACH", color: "#EF4444", icon: "🛡️", action: "Weekly security scan complete — all clear ✓", time: "12h ago" },
  { agent: "PRAGATI", color: "#F59E0B", icon: "💡", action: "Found Atal Pension Yojana eligibility — ₹5,000/month pension", time: "1d ago" },
  { agent: "GURU", color: "#7C3AED", icon: "📚", action: "Micro-lesson delivered: 'What is compound interest?'", time: "1d ago" },
  { agent: "PATHFINDER", color: "#00D4AA", icon: "🧭", action: "Guided first-time NEFT transfer — completed successfully", time: "2d ago" },
]

export const opportunities = [
  {
    scheme: "PM Surya Ghar Muft Bijli Yojana",
    ministry: "Ministry of New & Renewable Energy",
    benefit: "₹78,000 subsidy for solar panels",
    eligibility: "Matches your profile",
    deadline: "March 2026",
    color: "#F59E0B",
    icon: "☀️",
    status: "eligible"
  },
  {
    scheme: "SBI Education Loan — Shaurya",
    ministry: "SBI Product",
    benefit: "Up to ₹20L at 8.15% p.a.",
    eligibility: "Your sibling may qualify",
    deadline: "Ongoing",
    color: "#7C3AED",
    icon: "🎓",
    status: "family"
  },
  {
    scheme: "PM Jan Dhan Overdraft",
    ministry: "Ministry of Finance",
    benefit: "₹10,000 emergency overdraft",
    eligibility: "You qualify now",
    deadline: "Ongoing",
    color: "#10B981",
    icon: "🏦",
    status: "eligible"
  },
  {
    scheme: "Atal Pension Yojana",
    ministry: "Ministry of Finance",
    benefit: "₹5,000/month guaranteed pension",
    eligibility: "Age-eligible",
    deadline: "Ongoing",
    color: "#00D4AA",
    icon: "🧓",
    status: "eligible"
  },
  {
    scheme: "SBI Home Loan — Pre-approved",
    ministry: "SBI Product",
    benefit: "Up to ₹35L at 8.50% p.a.",
    eligibility: "Based on salary growth",
    deadline: "Valid 90 days",
    color: "#EC4899",
    icon: "🏠",
    status: "pre-approved"
  },
  {
    scheme: "PM Kisan Samman Nidhi",
    ministry: "Ministry of Agriculture",
    benefit: "₹6,000/year direct benefit",
    eligibility: "Land records match",
    deadline: "Ongoing",
    color: "#F4C400",
    icon: "🌾",
    status: "eligible"
  }
]

export const techStack = [
  {
    category: "AI / ML Foundation",
    color: "#7C3AED",
    items: [
      "Large Language Models (Multilingual)",
      "Multi-Agent Reinforcement Learning",
      "Behavioral Pattern Recognition",
      "Anomaly Detection Neural Networks",
      "Life Stage Prediction Models",
      "Federated Learning (Privacy-preserving)"
    ]
  },
  {
    category: "Data Infrastructure",
    color: "#00D4AA",
    items: [
      "Real-time Event Streaming (Apache Kafka)",
      "Digital Twin State Management",
      "Graph Database (customer relationships)",
      "Time-series transaction database",
      "Secure encrypted data vaults"
    ]
  },
  {
    category: "Banking Integration",
    color: "#F4C400",
    items: [
      "YONO SDK Integration",
      "UPI Transaction Hooks",
      "Internet Banking Session Monitor",
      "Core Banking System API",
      "NPCI Data Feeds",
      "DigiLocker KYC Integration"
    ]
  },
  {
    category: "Inclusive Access",
    color: "#10B981",
    items: [
      "22-language NLP Pipeline",
      "Voice-first Interface Engine",
      "Offline-capable PWA architecture",
      "Feature phone USSD interface",
      "Banking Correspondent mobile tools"
    ]
  },
  {
    category: "Security & Compliance",
    color: "#EF4444",
    items: [
      "RBI Digital Banking Guidelines compliant",
      "End-to-end encryption (AES-256)",
      "Differential privacy for AI models",
      "CERT-In security framework",
      "Real-time fraud detection layer"
    ]
  }
]
