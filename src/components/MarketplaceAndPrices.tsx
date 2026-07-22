import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, TrendingDown, Minus, MapPin, DollarSign, BadgeCheck, Search, ShoppingCart, Store, Filter, Star, ShoppingBag } from "lucide-react";
import { marketPrices, buyers } from "../data/agriData";
import { toast } from "sonner";

export default function MarketplaceAndPrices() {
  const [priceSearch, setPriceSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState("All");
  const [buyerSearch, setBuyerSearch] = useState("");

  const regions = useMemo(() => {
    const r = new Set(marketPrices.map((p) => p.region));
    return ["All", ...Array.from(r)];
  }, []);

  const filteredPrices = useMemo(
    () =>
      marketPrices.filter(
        (p) =>
          (regionFilter === "All" || p.region === regionFilter) &&
          (p.crop.toLowerCase().includes(priceSearch.toLowerCase()) ||
            p.market.toLowerCase().includes(priceSearch.toLowerCase()))
      ),
    [priceSearch, regionFilter]
  );

  const filteredBuyers = useMemo(
    () =>
      buyers.filter(
        (b) =>
          b.cropNeeded.toLowerCase().includes(buyerSearch.toLowerCase()) ||
          b.name.toLowerCase().includes(buyerSearch.toLowerCase()) ||
          b.location.toLowerCase().includes(buyerSearch.toLowerCase())
      ),
    [buyerSearch]
  );

  const TrendIcon = ({ trend }: { trend: string }) => {
    if (trend === "up") return <TrendingUp className="w-4 h-4 text-green-500" />;
    if (trend === "down") return <TrendingDown className="w-4 h-4 text-red-500" />;
    return <Minus className="w-4 h-4 text-gray-400" />;
  };

  const trendColor = (trend: string) => {
    if (trend === "up") return "text-green-600";
    if (trend === "down") return "text-red-600";
    return "text-gray-500";
  };

  return (
    <section id="market" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-4">
            <DollarSign className="w-4 h-4" />
            Market Intelligence
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Market Prices & <span className="text-emerald-600">Buyer Network</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Real-time market prices across Nigeria and verified buyers ready to purchase your produce.
          </p>
        </motion.div>

        {/* Market Prices */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <h3 className="text-xl font-semibold text-gray-900">Current Market Prices</h3>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
              <input
                type="text"
                placeholder="Search crop or market..."
                value={priceSearch}
                onChange={(e) => setPriceSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
              >
                {regions.map((r) => (
                  <option key={r} value={r}>{r === "All" ? "All Regions" : r}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Price Table */}
          <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {["Crop", "Price/Tonne", "Market", "Region", "Trend", "Change"].map((h) => (
                    <th key={h} className="text-left px-4 py-3.5 font-semibold text-gray-600 text-xs uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="popLayout">
                  {filteredPrices.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-12 text-gray-400">No prices match your filters.</td>
                    </tr>
                  ) : (
                    filteredPrices.map((p, i) => (
                      <motion.tr
                        key={p.id}
                        layout
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ delay: i * 0.03 }}
                        className="border-b border-gray-50 hover:bg-emerald-50/40 transition-colors"
                      >
                        <td className="px-4 py-3.5 font-medium text-gray-900">{p.crop}</td>
                        <td className="px-4 py-3.5 font-semibold text-emerald-700">₦{p.price.toLocaleString()}</td>
                        <td className="px-4 py-3.5 text-gray-600">
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-gray-400" />
                            {p.market}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-gray-500">{p.region}</td>
                        <td className="px-4 py-3.5">
                          <TrendIcon trend={p.trend} />
                        </td>
                        <td className={`px-4 py-3.5 font-medium ${trendColor(p.trend)}`}>
                          {p.change > 0 ? "+" : ""}{p.change}%
                        </td>
                      </motion.tr>
                    ))
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>

        {/* Buyers Section */}
        <div className="mt-16">
          <div className="flex items-center gap-2 mb-6">
            <ShoppingCart className="w-5 h-5 text-emerald-600" />
            <h3 className="text-xl font-semibold text-gray-900">Verified Buyers</h3>
          </div>

          <div className="relative mb-6 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search buyers by crop, name, or location..."
              value={buyerSearch}
              onChange={(e) => setBuyerSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredBuyers.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full text-center py-12 text-gray-400"
                >
                  <Store className="w-10 h-10 mx-auto mb-2 text-gray-300" />
                  No buyers match your search.
                </motion.div>
              ) : (
                filteredBuyers.map((b, i) => (
                  <motion.div
                    key={b.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.04 }}
                    className="rounded-2xl border border-gray-100 p-5 bg-white hover:shadow-md hover:border-emerald-200 transition-all duration-200"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold text-gray-900 text-sm">{b.name}</h4>
                      {b.verified ? (
                        <BadgeCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                      ) : (
                        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Unverified</span>
                      )}
                    </div>
                    <div className="space-y-1.5 text-xs text-gray-500 mb-3">
                      <p className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" /> {b.location}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <ShoppingBag className="w-3.5 h-3.5" /> Needs: {b.cropNeeded}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Store className="w-3.5 h-3.5" /> Qty: {b.quantity}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                      <span className="font-bold text-emerald-700 text-sm">₦{b.priceOffer.toLocaleString()}/tonne</span>
                      <span className="flex items-center gap-1 text-xs text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-amber-400" /> {b.rating}
                      </span>
                    </div>
                    <button
                      onClick={() => toast.success(`Connect request sent to ${b.name}`)}
                      className="mt-3 w-full py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors"
                    >
                      Connect
                    </button>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}