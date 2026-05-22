export interface BusinessInfo { name: string; tagline: string; phone: string; email: string; address: string; mapUrl: string; }
export interface HeroSection { headline: string; subheadline: string; ctaText: string; ctaSecondaryText: string; image: string; }
export interface AboutSection { badge: string; title: string; body: string; stats: Array<{ value: string; label: string }>; image: string; }
export interface Service { name: string; description: string; icon: string; image: string; }
export interface Testimonial { name: string; text: string; role: string; rating: number; }
export interface ContactSection { title: string; subtitle: string; }
export interface FooterSection { tagline: string; links: Array<{ label: string; href: string }>; }
export interface Theme { primary: string; primaryDark: string; secondary: string; accent: string; background: string; surface: string; textPrimary: string; textSecondary: string; headingFont: string; bodyFont: string; }
export interface SiteContent { business: BusinessInfo; hero: HeroSection; about: AboutSection; services: Service[]; testimonials: Testimonial[]; contact: ContactSection; footer: FooterSection; theme: Theme; }

export const content: SiteContent = {
  business: {
    name: "Flexicity Gym",
    tagline: "Professional Fitness & Gym Services",
    phone: "+91 98765 43210",
    email: "info@flexicitygym.com",
    address: "150ft Ring Road, Near Big Bazaar, Rajkot, India",
    mapUrl: "https://maps.google.com/?q=Flexicity+Gym+Rajkot",
  },
  hero: {
    headline: "Transform Your Body, Transform Your Life at Flexicity Gym",
    subheadline: "Access state-of-the-art equipment, expert training, and a supportive community dedicated to your fitness success. Start your transformation today.",
    ctaText: "Start Your Fitness Journey Today",
    ctaSecondaryText: "Explore Memberships",
    image: "/images/hero.jpg",
  },
  about: {
    badge: "Our Story",
    title: "Premium Fitness, Accessible to Everyone",
    body: "Flexicity Gym was founded on the belief that world-class fitness facilities should be accessible to everyone, regardless of their starting point. We combined state-of-the-art equipment, certified professional trainers, and a genuinely supportive community to remove barriers to fitness success. From day one, we've been committed to helping members of all ages, body types, and fitness levels achieve their personal health and wellness goals.",
    stats: [
      { value: "2,000+", label: "Active Members" },
      { value: "95%", label: "Member Retention" },
      { value: "500+", label: "Success Transformations" },
      { value: "Best Fitness Center 2023", label: "Award Winner" },
    ],
    image: "/images/about.jpg",
  },
  services: [
    {
    name: "Strength & Bodybuilding",
    description: "Comprehensive strength training programs using premium equipment to build muscle, increase power, and achieve your bodybuilding goals with expert guidance.",
    icon: "💪",
    image: "/images/service-1.jpg",
  },
    {
    name: "Personalized Coaching",
    description: "One-on-one sessions with certified trainers who create customized workout plans tailored to your fitness level, goals, and lifestyle.",
    icon: "👨‍🏫",
    image: "/images/service-2.jpg",
  },
    {
    name: "Functional Training",
    description: "Dynamic workouts that improve everyday movement, balance, and coordination using functional fitness techniques and equipment.",
    icon: "🏃",
    image: "/images/service-3.jpg",
  },
    {
    name: "Group Fitness Classes",
    description: "High-energy group classes including cardio, flexibility, and strength sessions designed for all fitness levels with motivating instructors.",
    icon: "👥",
    image: "/images/service-4.jpg",
  },
    {
    name: "HIIT & Boot Camp",
    description: "Intense, time-efficient workouts combining high-intensity intervals and functional movements to maximize calorie burn and results.",
    icon: "⚡",
    image: "/images/service-5.jpg",
  },
    {
    name: "Body Composition Analysis",
    description: "Free professional analysis to track muscle, fat, and overall body composition, helping you measure real progress beyond the scale.",
    icon: "📊",
    image: "/images/service-6.jpg",
  },
  ],
  testimonials: [
    { name: "Priya M.", text: "I lost 15kg in 3 months! The trainers are incredibly supportive and the community at Flexicity keeps me motivated every single day.", role: "Member", rating: 5 },
    { name: "Rajesh Patel", text: "Best gym experience in Rajkot. The equipment is world-class and the personalized coaching helped me achieve my bodybuilding goals faster than expected.", role: "Member", rating: 5 },
    { name: "Neha Sharma", text: "Finally found a gym that combines premium facilities with real human connection. The group classes are fun, challenging, and inclusive for all levels.", role: "Member", rating: 5 },
  ],
  contact: {
    title: "Ready to Start Your Fitness Journey?",
    subtitle: "Get in touch with our team to discuss membership options, schedule a trial session, or learn more about how Flexicity Gym can help you achieve your health goals.",
  },
  footer: {
    tagline: "Your premier fitness destination for transformation and community",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Classes & Programs", href: "/services" },
      { label: "Memberships", href: "/memberships" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
  theme: {
    primary: "#D4886A",
    primaryDark: "#1d4ed8",
    secondary: "#B86045",
    accent: "#F5C9A0",
    background: "#ffffff",
    surface: "#f1f5f9",
    textPrimary: "#0f172a",
    textSecondary: "#64748b",
    headingFont: "Cormorant Garamond",
    bodyFont: "Montserrat"
  },
};