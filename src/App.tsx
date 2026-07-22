import { motion } from "framer-motion";
import { Leaf, ChevronRight, Star, MapPin, Users, ShoppingCart, Award, Sprout, TreePine, Mail, Phone, MessageCircle } from "lucide-react";
import { PLATFORM_NAME, TAGLINE } from "./constants";
import { testimonials } from "./data/agriData";
import Navbar from "./components/Navbar";
import MarketplaceAndPrices from "./components/MarketplaceAndPrices";
import DiseaseDiagnosis from "./components/DiseaseDiagnosis";
import FarmTracker from "./components/FarmTracker";
import PostHarvestGuide from "./components/PostHarvestGuide";
import ExpertConsultation from "./components/ExpertConsultation";
import { Toaster } from "sonner";

const stats = [
  { icon: Users, value: "12,000+", label: "Farmers Registered" },
  { icon: ShoppingCart, value: "₦2.4B+", label: "Market Value Traded" },
  { icon: MapPin, value: "36", label: "States Covered" },
  { icon: Award, value: "98%", label: "Satisfaction Rate" },
];

const features = [
  {
    icon: TreePine,
    title: "Market Prices & Buyers",
    desc: "Real-time commodity prices and verified buyer network across all 36 states.",
    color: "from-emerald-500 to-green-600",
  },
  {
    icon: Sprout,
    title: "Disease Diagnosis",
    desc: "Identify crop diseases with our comprehensive database and expert recommendations.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: Leaf,
    title: "Farm Tracker",
    desc: "Digital farm journal to track activities, costs, and harvest profits.",
    color: "from-green-500 to-emerald-600",
  },
  {
    icon: Award,
    title: "Post-Harvest Guides",
    desc: "Reduce losses with proven storage and processing techniques for every crop.",
    color: "from-blue-500 to-cyan-600",
  },
  {
    icon: Users,
    title: "Expert Consultation",
    desc: "Connect with verified agronomists and specialists across Nigeria.",
    color: "from-purple-500 to-violet-600",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Toaster position="top-center" richColors />
      <Navbar />

      {/* ===== HERO SECTION ===== */}
      <section className="relative pt-28 md:pt-36 pb-20 md:pb-28 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-emerald-100/40 blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-green-100/30 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6">
                <Sprout className="w-4 h-4" />
                Empowering Nigerian Agriculture
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                {PLATFORM_NAME.split(" ")[0]}{" "}
                <span className="text-emerald-600">{PLATFORM_NAME.split(" ")[1]}</span>
                <br />
                <span className="text-gray-700">{TAGLINE.split("—")[0].trim()}</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg">
                Nigeria's digital platform connecting farmers to markets, expert knowledge, and modern farming tools — all in one place.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => document.getElementById("market")?.scrollIntoView({ behavior: "smooth" })}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-emerald-600 to-green-600 text-white font-semibold rounded-2xl shadow-xl shadow-emerald-200/60 hover:shadow-emerald-300/60 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Explore Markets
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => document.getElementById("disease")?.scrollIntoView({ behavior: "smooth" })}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-emerald-700 font-semibold rounded-2xl border-2 border-emerald-200 hover:bg-emerald-50 hover:border-emerald-300 transition-all"
                >
                  Diagnose Crops
                </button>
              </div>

              {/* Trust bar */}
              <div className="flex items-center gap-4 mt-10 pt-8 border-t border-gray-200">
                <div className="flex -space-x-2">
                  {["#10B981", "#34D399", "#6EE7B7", "#A7F3D0"].map((c, i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white" style={{ background: c }} />
                  ))}
                </div>
                <p className="text-sm text-gray-500">
                  Trusted by <span className="font-semibold text-gray-800">12,000+</span> farmers nationwide
                </p>
              </div>
            </motion.div>

            {/* Right: Visual */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="w-full aspect-[4/3] rounded-3xl bg-gradient-to-br from-emerald-100 via-green-50 to-emerald-50 border border-emerald-200/50 shadow-2xl shadow-emerald-100/50 flex items-center justify-center overflow-hidden">
                  <div className="text-center p-8">
                    <Leaf className="w-24 h-24 text-emerald-300 mx-auto mb-4" />
                    <p className="text-2xl font-bold text-emerald-800">AgriConnect</p>
                    <p className="text-emerald-600 mt-1">Nigeria</p>
                    <div className="mt-6 flex justify-center gap-4">
                      {[`🌾`, `🌽`, `🍠`, `🌿`, `🍅`].map((emoji, i) => (
                        <motion.span
                          key={i}
                          className="text-3xl"
                          animate={{ y: [0, -8, 0] }}
                          transition={{ delay: i * 0.15, duration: 2, repeat: Infinity }}
                        >
                          {emoji}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Floating stat card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Active Farmers</p>
                    <p className="text-xs text-emerald-600 font-semibold">↑ 23% this month</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="text-center p-5 rounded-2xl bg-white/70 backdrop-blur-sm border border-gray-100 shadow-sm"
              >
                <stat.icon className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== FEATURES GRID ===== */}
      <section className="py-20 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to <span className="text-emerald-600">Farm Smarter</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              From market intelligence to expert advice — AgriConnect Nigeria gives you the tools to grow your agribusiness.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-md`}>
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURE SECTIONS (from components) ===== */}
      <MarketplaceAndPrices />
      <DiseaseDiagnosis />
      <FarmTracker />
      <PostHarvestGuide />
      <ExpertConsultation />

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-4">
              <Star className="w-4 h-4" />
              Farmer Testimonials
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Hear from Our <span className="text-emerald-600">Farming Community</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg hover:border-emerald-200 transition-all"
              >
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">"{t.quote}"</p>
                <div className="border-t border-gray-50 pt-3">
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.crop} — {t.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-24 bg-gradient-to-br from-emerald-700 via-emerald-600 to-green-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-[-50%] left-[-20%] w-[800px] h-[800px] rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-[-30%] right-[-10%] w-[500px] h-[500px] rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Leaf className="w-12 h-12 text-emerald-200 mx-auto mb-6" />
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Ready to Transform Your Farm?
            </h2>
            <p className="text-emerald-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Join thousands of Nigerian farmers already using AgriConnect to grow their yields, reduce losses, and access premium markets.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-4 bg-white text-emerald-700 font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all">
                Create Free Account
              </button>
              <button className="px-8 py-4 bg-emerald-500/20 text-white font-semibold rounded-2xl border-2 border-emerald-400/40 hover:bg-emerald-500/30 hover:border-emerald-300/60 transition-all">
                Talk to an Expert
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
                  <Leaf className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-white">{PLATFORM_NAME}</span>
              </div>
              <p className="text-sm leading-relaxed">{TAGLINE}</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Platform</h4>
              <ul className="space-y-2 text-sm">
                {["Market Prices", "Buyer Network", "Disease Diagnosis", "Farm Tracker", "Post-Harvest Guides", "Expert Consultation"].map((l) => (
                  <li key={l}>
                    <button onClick={() => {
                      const id = l.toLowerCase().replace(/\s+/g, "");
                      const el = document.getElementById(id === "marketprices" ? "market" : id === "buyernetwork" ? "buyers" : id === "diseasediagnosis" ? "disease" : id === "farmtracker" ? "tracker" : id === "post-harvestguides" ? "postharvest" : "experts");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }} className="hover:text-emerald-400 transition-colors">{l}</button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Resources</h4>
              <ul className="space-y-2 text-sm">
                {["Farming Guide", "Weather Updates", "Funding Opportunities", "Training Programs", "Community Forum"].map((l) => (
                  <li key={l} className="hover:text-emerald-400 transition-colors cursor-pointer">{l}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-emerald-400" />
                  <a href={`mailto:hello@agriconnect.ng`} className="hover:text-emerald-400 transition-colors">hello@agriconnect.ng</a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>+234 800 AGRI-CONNECT</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>Abuja, Nigeria</span>
                </li>
              </ul>
              <div className="flex gap-3 mt-4">
                {[MessageCircle, Mail, Phone].map((Icon, i) => (
                  <button key={i} className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-emerald-600 transition-colors">
                    <Icon className="w-4 h-4 text-gray-400 hover:text-white" />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>&copy; 2025 {PLATFORM_NAME}. All rights reserved.</p>
            <div className="flex gap-4">
              <span className="hover:text-emerald-400 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-emerald-400 cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;