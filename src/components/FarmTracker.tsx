import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, Calendar, DollarSign, MapPin, FileText, ClipboardList } from "lucide-react";
import { toast } from "sonner";
import type { FarmRecord } from "../data/agriData";

const emptyRecord: FarmRecord = {
  id: "",
  date: new Date().toISOString().split("T")[0],
  activity: "",
  crop: "",
  area: "",
  cost: 0,
  revenue: 0,
  notes: "",
};

export default function FarmTracker() {
  const [records, setRecords] = useState<FarmRecord[]>([
    { id: "fr1", date: "2025-01-10", activity: "Planting", crop: "Maize", area: "2.5 hectares", cost: 45000, revenue: 0, notes: "Planted drought-resistant variety" },
    { id: "fr2", date: "2025-01-12", activity: "Fertilizer Application", crop: "Cassava", area: "3 hectares", cost: 28000, revenue: 0, notes: "Applied NPK 15:15:15" },
    { id: "fr3", date: "2025-01-14", activity: "Harvesting", crop: "Tomato", area: "1 hectare", cost: 12000, revenue: 180000, notes: "Good yield this season" },
    { id: "fr4", date: "2025-01-08", activity: "Irrigation", crop: "Rice", area: "4 hectares", cost: 15000, revenue: 0, notes: "Installed drip irrigation" },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<FarmRecord>({ ...emptyRecord });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tab, setTab] = useState<"all" | "income" | "expense">("all");

  const totalCost = records.reduce((s, r) => s + r.cost, 0);
  const totalRevenue = records.reduce((s, r) => s + r.revenue, 0);
  const profit = totalRevenue - totalCost;

  const filtered = records.filter((r) => {
    if (tab === "income") return r.revenue > 0;
    if (tab === "expense") return r.cost > 0;
    return true;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.activity || !form.crop) {
      toast.error("Please fill in activity and crop fields");
      return;
    }
    if (editingId) {
      setRecords(records.map((r) => (r.id === editingId ? { ...form, id: editingId } : r)));
      toast.success("Record updated");
    } else {
      const newRecord = { ...form, id: `fr${Date.now()}` };
      setRecords([newRecord, ...records]);
      toast.success("Record added to farm journal");
    }
    setForm({ ...emptyRecord });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (r: FarmRecord) => {
    setForm({ ...r });
    setEditingId(r.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    setRecords(records.filter((r) => r.id !== id));
    toast.success("Record deleted");
  };

  return (
    <section id="tracker" className="py-20 bg-gradient-to-b from-white to-emerald-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4">
            <ClipboardList className="w-4 h-4" />
            Farm Management
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Farm Activity <span className="text-emerald-600">Tracker</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Keep a digital farm journal. Track planting, costs, harvests, and profits in one place.
          </p>
        </motion.div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { label: "Total Cost", value: `₦${totalCost.toLocaleString()}`, color: "bg-red-50 text-red-700 border-red-100", icon: DollarSign },
            { label: "Total Revenue", value: `₦${totalRevenue.toLocaleString()}`, color: "bg-green-50 text-green-700 border-green-100", icon: DollarSign },
            { label: "Profit", value: `₦${profit.toLocaleString()}`, color: profit >= 0 ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-red-50 text-red-700 border-red-100", icon: DollarSign },
          ].map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`rounded-2xl border p-4 md:p-5 ${s.color}`}
            >
              <p className="text-xs font-medium opacity-70 mb-1">{s.label}</p>
              <p className="text-lg md:text-xl font-bold">{s.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs + Add Button */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
            {(["all", "income", "expense"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                  tab === t ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <button
            onClick={() => { setShowForm(!showForm); if (!showForm) { setForm({ ...emptyRecord }); setEditingId(null); } }}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-green-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg transition-all"
          >
            <Plus className="w-4 h-4" />
            {showForm ? "Cancel" : "Add Record"}
          </button>
        </div>

        {/* Form */}
        <AnimatePresence>
          {showForm && (
            <motion.form
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onSubmit={handleSubmit}
              className="overflow-hidden mb-8"
            >
              <div className="bg-white rounded-2xl border border-emerald-200 p-6 shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-4">{editingId ? "Edit Record" : "New Farm Record"}</h4>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Date</label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Activity</label>
                    <input
                      type="text"
                      placeholder="e.g. Planting, Harvesting"
                      value={form.activity}
                      onChange={(e) => setForm({ ...form, activity: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Crop</label>
                    <input
                      type="text"
                      placeholder="e.g. Maize"
                      value={form.crop}
                      onChange={(e) => setForm({ ...form, crop: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Area</label>
                    <input
                      type="text"
                      placeholder="e.g. 2.5 hectares"
                      value={form.area}
                      onChange={(e) => setForm({ ...form, area: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Cost (₦)</label>
                    <input
                      type="number"
                      min={0}
                      value={form.cost}
                      onChange={(e) => setForm({ ...form, cost: Number(e.target.value) })}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Revenue (₦)</label>
                    <input
                      type="number"
                      min={0}
                      value={form.revenue}
                      onChange={(e) => setForm({ ...form, revenue: Number(e.target.value) })}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">Notes</label>
                  <textarea
                    rows={2}
                    placeholder="Optional notes..."
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/40 resize-none"
                  />
                </div>
                <div className="flex justify-end gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => { setShowForm(false); setEditingId(null); }}
                    className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-gradient-to-r from-emerald-600 to-green-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg transition-all"
                  >
                    {editingId ? "Update" : "Save Record"}
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Records List */}
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 text-gray-400"
            >
              <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-lg">No records yet. Start tracking your farm activities!</p>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {filtered.map((r, i) => (
                <motion.div
                  key={r.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ delay: i * 0.03 }}
                  className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-sm hover:border-emerald-200 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full">
                          {r.activity}
                        </span>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" /> {r.date}
                        </span>
                      </div>
                      <h4 className="font-semibold text-gray-900">{r.crop}</h4>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5 text-sm text-gray-500">
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {r.area}</span>
                        {r.cost > 0 && <span className="flex items-center gap-1 text-red-600"><DollarSign className="w-3.5 h-3.5" /> Cost: ₦{r.cost.toLocaleString()}</span>}
                        {r.revenue > 0 && <span className="flex items-center gap-1 text-green-600"><DollarSign className="w-3.5 h-3.5" /> Revenue: ₦{r.revenue.toLocaleString()}</span>}
                      </div>
                      {r.notes && <p className="text-xs text-gray-400 mt-1.5 italic">{r.notes}</p>}
                    </div>
                    <div className="flex items-center gap-1 ml-4">
                      <button
                        onClick={() => handleEdit(r)}
                        className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                        aria-label="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(r.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}