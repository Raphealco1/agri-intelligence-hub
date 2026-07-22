import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronRight, Calendar, Clock, MapPin, Sun, Download, Check } from "lucide-react";
import { postHarvestTips } from "../data/agriData";

export default function PostHarvestGuide() {
  const [activeCrop, setActiveCrop] = useState<string>("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const crops = useMemo(() => {
    const c = new Set(postHarvestTips.map((t) => t.crop));
    return ["All", ...Array.from(c)];
  }, []);

  const filtered = activeCrop === "All"
    ? postHarvestTips
    : postHarvestTips.filter((t) => t.crop === activeCrop);

  return (
    <section id="postharvest" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4">
            <BookOpen className="w-4 h-4" />
            Post-Harvest Knowledge
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Post-Harvest <span className="text-emerald-600">Handling Guide</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Reduce post-harvest losses with proven techniques for storage, processing, and preservation.
          </p>
        </motion.div>

        {/* Crop Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {crops.map((crop) => (
            <button
              key={crop}
              onClick={() => { setActiveCrop(crop); setExpanded(null); }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCrop === crop
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-200"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {crop}
            </button>
          ))}
        </div>

        {/* Guide Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-16 text-gray-400"
              >
                <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p className="text-lg">No guides available for this crop.</p>
              </motion.div>
            ) : (
              filtered.map((tip, i) => (
                <motion.div
                  key={tip.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-2xl border border-gray-100 bg-white overflow-hidden hover:shadow-lg hover:border-emerald-200 transition-all duration-300"
                >
                  {/* Card Header */}
                  <div className="p-5 pb-3">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full">
                        {tip.crop}
                      </span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Sun className="w-3.5 h-3.5" /> {tip.season}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 text-lg">{tip.title}</h3>
                  </div>

                  {/* Quick Info */}
                  <div className="px-5 pb-4 flex flex-wrap gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Shelf: {tip.shelfLife}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {tip.region}</span>
                  </div>

                  {/* Steps Preview */}
                  <div className="px-5 pb-4">
                    <p className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Key Steps</p>
                    <ul className="space-y-1.5">
                      {tip.steps.slice(0, expanded === tip.id ? tip.steps.length : 2).map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <Check className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                    {tip.steps.length > 2 && (
                      <button
                        onClick={() => setExpanded(expanded === tip.id ? null : tip.id)}
                        className="mt-2 text-xs font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                      >
                        {expanded === tip.id ? "Show less" : `+${tip.steps.length - 2} more steps`}
                        <ChevronRight className={`w-3 h-3 transition-transform ${expanded === tip.id ? "rotate-90" : ""}`} />
                      </button>
                    )}
                  </div>

                  {/* Storage Info */}
                  <div className="px-5 pb-5">
                    <div className="bg-amber-50 rounded-xl p-3 border border-amber-100">
                      <p className="text-xs font-semibold text-amber-800 mb-1">Storage</p>
                      <p className="text-xs text-amber-700">{tip.storage}</p>
                    </div>
                  </div>

                  {/* Pro Tips */}
                  {expanded === tip.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="border-t border-gray-100 px-5 py-4 bg-gray-50/50"
                    >
                      <p className="text-xs font-semibold text-gray-700 mb-2">Pro Tips</p>
                      <ul className="space-y-1.5">
                        {tip.tips.map((t, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}

                  {/* Footer */}
                  <div className="border-t border-gray-100 px-5 py-3 flex items-center justify-between">
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {tip.season}
                    </span>
                    <button
                      onClick={() => toast.success(`Downloading ${tip.crop} guide...`)}
                      className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Guide
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// Need this import for the guide download button
import { toast } from "sonner";