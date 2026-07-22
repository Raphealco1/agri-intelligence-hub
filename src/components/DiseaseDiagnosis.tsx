import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, TriangleAlert, Shield, ChevronRight, Camera, Bug, Thermometer, Droplets } from "lucide-react";
import { diseases } from "../data/agriData";
import { toast } from "sonner";

export default function DiseaseDiagnosis() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"symptoms" | "treatment" | "prevention">("symptoms");

  const filtered = diseases.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.crop.toLowerCase().includes(search.toLowerCase())
  );

  const severityColor = (s: string) => {
    switch (s) {
      case "high": return "bg-red-100 text-red-700 border-red-200";
      case "medium": return "bg-amber-100 text-amber-700 border-amber-200";
      default: return "bg-green-100 text-green-700 border-green-200";
    }
  };

  const tabs = [
    { key: "symptoms" as const, label: "Symptoms", icon: Bug },
    { key: "treatment" as const, label: "Treatment", icon: Thermometer },
    { key: "prevention" as const, label: "Prevention", icon: Shield },
  ];

  return (
    <section id="disease" className="py-20 bg-gradient-to-b from-white to-emerald-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4">
            <Bug className="w-4 h-4" />
            Crop Health Tool
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Disease & Pest <span className="text-emerald-600">Diagnosis</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Identify crop diseases early and get treatment recommendations from our comprehensive database.
          </p>
        </motion.div>

        {/* Search */}
        <div className="relative max-w-md mx-auto mb-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by disease or crop name..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setSelected(null); }}
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/40 focus:border-emerald-400 transition-all text-sm"
          />
        </div>

        {/* Disease Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-16"
              >
                <TriangleAlert className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No diseases found. Try a different search term.</p>
              </motion.div>
            ) : (
              filtered.map((disease, i) => (
                <motion.div
                  key={disease.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  onClick={() => {
                    setSelected(selected === disease.id ? null : disease.id);
                    setActiveTab("symptoms");
                  }}
                  className={`group cursor-pointer rounded-2xl border-2 p-6 transition-all duration-300 ${
                    selected === disease.id
                      ? "border-emerald-400 bg-emerald-50/70 shadow-lg shadow-emerald-100/50"
                      : "border-gray-100 bg-white hover:border-emerald-200 hover:shadow-md hover:shadow-emerald-50"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">{disease.name}</h3>
                      <p className="text-sm text-gray-500">on {disease.crop}</p>
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${severityColor(disease.severity)}`}>
                      {disease.severity}
                    </span>
                  </div>

                  {/* Quick symptoms preview */}
                  <ul className="space-y-1 mb-4">
                    {disease.symptoms.slice(0, 2).map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <Droplets className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                    {disease.symptoms.length > 2 && (
                      <li className="text-sm text-emerald-600 font-medium mt-1 flex items-center gap-1">
                        +{disease.symptoms.length - 2} more <ChevronRight className="w-3 h-3" />
                      </li>
                    )}
                  </ul>

                  {/* Expandable detail */}
                  <AnimatePresence>
                    {selected === disease.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-emerald-200 pt-4 mt-2">
                          {/* Tab bar */}
                          <div className="flex gap-1 mb-4 bg-emerald-100/60 rounded-xl p-1">
                            {tabs.map((tab) => (
                              <button
                                key={tab.key}
                                onClick={(e) => { e.stopPropagation(); setActiveTab(tab.key); }}
                                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                                  activeTab === tab.key
                                    ? "bg-white text-emerald-700 shadow-sm"
                                    : "text-gray-500 hover:text-emerald-600"
                                }`}
                              >
                                <tab.icon className="w-3.5 h-3.5" />
                                {tab.label}
                              </button>
                            ))}
                          </div>

                          <ul className="space-y-2">
                            {disease[activeTab].map((item, idx) => (
                              <motion.li
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="flex items-start gap-2.5 text-sm text-gray-700"
                              >
                                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                  {idx + 1}
                                </span>
                                {item}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Camera icon */}
                  {selected !== disease.id && (
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-2">
                      <Camera className="w-3.5 h-3.5" />
                      <span>Tap to view full details</span>
                    </div>
                  )}
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}