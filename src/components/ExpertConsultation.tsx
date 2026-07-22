import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, BadgeCheck, MapPin, Phone, PhoneCall, MessageSquare, Award, Target, Search, Mail, ExternalLink, Users } from "lucide-react";
import { experts } from "../data/agriData";
import { toast } from "sonner";

export default function ExpertConsultation() {
  const [search, setSearch] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("All");
  const [availableOnly, setAvailableOnly] = useState(false);

  const specialties = useMemo(() => {
    const s = new Set(experts.map((e) => e.specialty));
    return ["All", ...Array.from(s)];
  }, []);

  const filtered = useMemo(
    () =>
      experts.filter(
        (e) =>
          (specialtyFilter === "All" || e.specialty === specialtyFilter) &&
          (!availableOnly || e.available) &&
          (e.name.toLowerCase().includes(search.toLowerCase()) ||
            e.specialty.toLowerCase().includes(search.toLowerCase()) ||
            e.location.toLowerCase().includes(search.toLowerCase()))
      ),
    [search, specialtyFilter, availableOnly]
  );

  return (
    <section id="experts" className="py-20 bg-gradient-to-b from-white to-emerald-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4">
            <Users className="w-4 h-4" />
            Expert Network
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Consult an <span className="text-emerald-600">Agricultural Expert</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Connect with verified agronomists, veterinarians, and agribusiness specialists across Nigeria.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 items-center mb-10">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search experts by name, specialty, or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
            />
          </div>
          <select
            value={specialtyFilter}
            onChange={(e) => setSpecialtyFilter(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
          >
            {specialties.map((s) => (
              <option key={s} value={s}>{s === "All" ? "All Specialties" : s}</option>
            ))}
          </select>
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(e) => setAvailableOnly(e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            Available now
          </label>
        </div>

        {/* Expert Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-16 text-gray-400"
              >
                <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p className="text-lg">No experts match your filters.</p>
              </motion.div>
            ) : (
              filtered.map((expert, i) => (
                <motion.div
                  key={expert.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.04 }}
                  className="rounded-2xl border border-gray-100 bg-white p-5 hover:shadow-lg hover:border-emerald-200 transition-all duration-300"
                >
                  {/* Avatar */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                      {expert.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 text-sm truncate">{expert.name}</h3>
                      <p className="text-xs text-gray-500 truncate">{expert.specialty}</p>
                    </div>
                    {expert.verified && <BadgeCheck className="w-5 h-5 text-emerald-500 shrink-0" />}
                  </div>

                  {/* Details */}
                  <div className="space-y-2 text-xs text-gray-500 mb-4">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" /> {expert.location}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" /> {expert.experience} years experience
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5" /> {expert.specialty}
                    </p>
                  </div>

                  {/* Rating & Availability */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex items-center gap-1 text-sm text-amber-500">
                      <Star className="w-4 h-4 fill-amber-400" /> {expert.rating}
                    </span>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      expert.available
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-500"
                    }`}>
                      {expert.available ? "Available" : "Unavailable"}
                    </span>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-gray-500 mb-4 line-clamp-2">{expert.bio}</p>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        if (expert.available) {
                          toast.success(`Calling ${expert.name}...`);
                        } else {
                          toast.error("Expert is currently unavailable");
                        }
                      }}
                      disabled={!expert.available}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold rounded-xl transition-all ${
                        expert.available
                          ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
                          : "bg-gray-100 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      Call
                    </button>
                    <button
                      onClick={() => toast.success(`Message sent to ${expert.name}`)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-all"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Message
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