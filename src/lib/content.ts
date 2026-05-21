export const SERVICES = [
  {
    slug: "commercial-cleaning",
    title: "Commercial Cleaning",
    blurb:
      "Tailored cleaning programmes for retail, hospitality, gyms, clinics, and commercial premises across Yorkshire.",
    icon: "Building2",
    long:
      "From boutique retail units to multi-tenant commercial buildings, our commercial cleaning service is built around your hours, your standards, and your footfall. Every contract is supervised, every visit is reported, and every cleaner is uniformed, vetted, and trained.",
    deliverables: [
      "Daily, weekly, or contract-based programmes",
      "Reception, breakout, kitchen, and washroom care",
      "Hard-floor maintenance and periodic deep cleans",
      "Consumables management (soap, paper, bin liners)",
    ],
  },
  {
    slug: "window-cleaning",
    title: "Window Cleaning",
    blurb:
      "Streak-free interior and exterior window cleaning using pure-water reach-and-wash systems — up to 4 storeys.",
    icon: "Square",
    long:
      "Crystal-clear windows transform any premises. Our window cleaning teams use pure-water reach-and-wash poles for safe, ladderless cleaning up to four storeys, plus traditional methods for internal glazing, partitions, and atriums.",
    deliverables: [
      "Pure-water exterior cleaning (no chemicals, no streaks)",
      "Interior glazing, partitions, and mirrors",
      "Frame, sill, and cladding wipe-downs",
      "Scheduled monthly, quarterly, or one-off",
    ],
  },
  {
    slug: "pest-control",
    title: "Pest Control",
    blurb:
      "Discreet commercial pest control and prevention — rodents, insects, and bird deterrents — fully BPCA-aligned.",
    icon: "Bug",
    long:
      "We protect your premises, your staff, and your reputation from pests. Our partnered BPCA-aligned technicians handle reactive call-outs and preventative monitoring contracts with discretion, detailed reporting, and audit-ready documentation.",
    deliverables: [
      "Rodent, insect, and bird control",
      "Preventative monitoring and bait stations",
      "Emergency call-outs",
      "Full audit-ready reporting for EHO and BRC",
    ],
  },
  {
    slug: "washroom-hygiene",
    title: "Washroom & Hygiene Services",
    blurb:
      "Sanitary bins, air care, soap and paper consumables, and deep washroom hygiene to keep facilities compliant.",
    icon: "Droplets",
    long:
      "Washrooms make or break the impression of any premises. We supply, install, and service the full washroom — sanitary disposal, air fresheners, hand dryers, soap and paper consumables — with scheduled servicing that keeps you compliant and your visitors happy.",
    deliverables: [
      "Sanitary and nappy disposal services",
      "Air fresheners and odour control",
      "Soap, paper, and consumables management",
      "Periodic deep washroom sanitisation",
    ],
  },
  {
    slug: "janitorial-supplies",
    title: "Janitorial Supplies",
    blurb:
      "One trusted supplier for soap, paper, chemicals, equipment, and PPE — delivered to your door across Yorkshire.",
    icon: "Package",
    long:
      "Stop juggling five suppliers. GenX Group delivers everything your facilities team needs — eco-conscious chemicals, paper and dispensers, mops, machines, PPE — on flexible rolling orders or one-offs, anywhere in Yorkshire.",
    deliverables: [
      "Eco-conscious cleaning chemicals",
      "Paper, soap, and dispenser systems",
      "Equipment, machines, and spares",
      "Workwear and PPE",
    ],
  },
  {
    slug: "commercial-carpet-cleaning",
    title: "Commercial Carpet Cleaning",
    blurb:
      "Hot-water extraction and encapsulation carpet cleaning that lifts traffic stains and extends carpet life.",
    icon: "SprayCan",
    long:
      "Carpets carry the look — and the bacteria — of your premises. We use hot-water extraction and low-moisture encapsulation systems to lift heavy traffic stains, sanitise fibres, and dramatically extend the life of your flooring investment.",
    deliverables: [
      "Hot-water extraction deep clean",
      "Low-moisture encapsulation for fast dry",
      "Spot and stain treatment",
      "Scheduled maintenance programmes",
    ],
  },
] as const;

export const SECTORS = [
  { slug: "office-cleaning", title: "Office Cleaning", icon: "Briefcase", blurb: "Spotless workspaces that boost productivity — daily, weekly, or contract-based cleans for offices of every size." },
  { slug: "industrial-cleaning", title: "Industrial Cleaning", icon: "Factory", blurb: "Heavy-duty cleaning for warehouses, factories, and logistics hubs — machinery, mezzanines, racking, and floors." },
  { slug: "school-university-cleaning", title: "School & University Cleaning", icon: "GraduationCap", blurb: "Safe, DBS-checked, term-time and holiday cleaning for schools, colleges, and student accommodation." },
  { slug: "healthcare-cleaning", title: "Healthcare Cleaning", icon: "HeartPulse", blurb: "Infection-control-led cleaning for GP surgeries, dental practices, clinics, and care homes." },
  { slug: "airbnb-cleaning", title: "Airbnb Cleaning", icon: "BedDouble", blurb: "Hotel-standard turnovers with linen handling, restock, and damage reporting between every guest." },
  { slug: "hostel-cleaning", title: "Hostel Cleaning", icon: "Hotel", blurb: "Reliable communal-area, dorm, and bathroom cleaning that keeps hostels safe, fresh, and compliant." },
] as const;

export const LOCATIONS = [
  { slug: "sheffield", name: "Sheffield", blurb: "Our home city — same-day site visits and rapid emergency response across S1–S36." },
  { slug: "leeds", name: "Leeds", blurb: "Trusted cleaning partner for Leeds offices, hospitality, and short-stay portfolios across LS postcodes." },
  { slug: "york", name: "York", blurb: "Heritage-aware commercial cleaning across York city centre and the wider YO region." },
  { slug: "bradford", name: "Bradford", blurb: "Reliable industrial, office, and education cleaning programmes across Bradford and BD postcodes." },
  { slug: "huddersfield", name: "Huddersfield", blurb: "Flexible commercial cleaning for Huddersfield offices, warehouses, and Airbnb hosts." },
  { slug: "wakefield", name: "Wakefield", blurb: "Contract and one-off cleaning across Wakefield — from city centre offices to industrial estates." },
  { slug: "doncaster", name: "Doncaster", blurb: "Warehouse, office, and hospitality cleaning across Doncaster and the surrounding DN region." },
] as const;

export const USPS = [
  { title: "100% Transparency", desc: "Clear scopes, clear pricing, clear communication — no surprises.", icon: "Eye" },
  { title: "Digital Cleaning Reports", desc: "Photo-backed reports delivered after every session, straight to your inbox.", icon: "FileCheck2" },
  { title: "Flexible Schedules", desc: "Daily, weekly, monthly, or ad-hoc — we work around your operation.", icon: "CalendarClock" },
  { title: "Evening Cleaning Slots", desc: "Twilight cleans so your team and guests are never disrupted.", icon: "Moon" },
  { title: "Emergency Cleaning Cover", desc: "Rapid-response cleans for spills, incidents, and last-minute needs.", icon: "Siren" },
  { title: "Professional & Reliable", desc: "DBS-checked, fully insured, uniformed cleaners you can trust.", icon: "ShieldCheck" },
  { title: "Quality Inspections", desc: "Independent supervisor audits ensure standards never slip.", icon: "ClipboardCheck" },
] as const;
