import React, { useState, useEffect, useRef } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink, 
  Building2, 
  ShieldCheck, 
  Search, 
  Compass, 
  Filter, 
  AlertTriangle,
  Layers,
  Map as MapIcon,
  List
} from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet icon paths in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export function PartnerLocator({ partners, schemes, userProfile, globalState = "All India" }) {
  const [selectedState, setSelectedState] = useState(
    globalState && globalState !== "All India" ? globalState : (userProfile?.state || "All")
  );
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedScheme, setSelectedScheme] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [searchPincode, setSearchPincode] = useState("");
  const [viewMode, setViewMode] = useState("list"); // "list" | "map"

  useEffect(() => {
    if (globalState === "All India") {
      setSelectedState("All");
      setSelectedDistrict("");
    } else if (globalState) {
      setSelectedState(globalState);
      setSelectedDistrict("");
    }
  }, [globalState]);

  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  // Extract unique filter options
  const states = ["All", ...Array.from(new Set(partners.map(p => p.state)))];
  const types = ["All", ...Array.from(new Set(partners.map(p => p.type)))];

  // Filter partners
  const filteredPartners = partners.filter(p => {
    if (selectedState !== "All" && p.state !== selectedState) return false;
    if (selectedDistrict && !p.district.toLowerCase().includes(selectedDistrict.toLowerCase())) return false;
    if (searchPincode && !p.pincode.includes(searchPincode)) return false;
    if (selectedType !== "All" && p.type !== selectedType) return false;
    if (selectedScheme !== "All" && !p.schemes_handled.includes(selectedScheme)) return false;
    return true;
  });

  // Initialize and update Leaflet Map
  useEffect(() => {
    if (viewMode === "map" && mapContainerRef.current) {
      if (!mapInstanceRef.current) {
        // Initialize map centered on India
        mapInstanceRef.current = L.map(mapContainerRef.current).setView([22.5937, 78.9629], 5);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(mapInstanceRef.current);
      }

      // Clear existing markers
      markersRef.current.forEach(m => m.remove());
      markersRef.current = [];

      // Add markers for filtered partners
      const bounds = [];
      filteredPartners.forEach(p => {
        if (p.lat && p.lng) {
          const marker = L.marker([p.lat, p.lng]).addTo(mapInstanceRef.current);
          marker.bindPopup(`
            <div style="font-family: inherit; font-size: 12px; line-height: 1.4;">
              <strong style="font-size: 13px; color: #0f172a;">${p.name}</strong><br/>
              <span style="color: #64748b;">${p.type}</span><br/>
              <p style="margin: 4px 0;">${p.address}</p>
              <div style="margin-top: 4px;">
                <strong>Phone:</strong> <a href="tel:${p.phone}">${p.phone}</a><br/>
                <a href="${p.website}" target="_blank" style="color: #ea580c; text-decoration: underline;">Official Website</a>
              </div>
            </div>
          `);
          markersRef.current.push(marker);
          bounds.push([p.lat, p.lng]);
        }
      });

      // Fit bounds if markers exist
      if (bounds.length > 0 && mapInstanceRef.current) {
        mapInstanceRef.current.fitBounds(bounds, { padding: [30, 30], maxZoom: 14 });
      }
    }
  }, [viewMode, filteredPartners]);

  return (
    <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 mb-1">
            <Building2 className="w-4 h-4 shrink-0" />
            <span>Channel Partner Directory</span>
          </div>
          <h2 className="text-lg sm:text-2xl font-black text-slate-900 leading-snug">
            Verified Partner Bank & Agency Locator
          </h2>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-1">
            Find verified public branches, District Industries Centres (DIC), MSME-DFOs, and CSCs.
          </p>
        </div>

        {/* View Toggle (List vs Map) */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 self-start md:self-center shrink-0">
          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === "list" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>List</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("map")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              viewMode === "map" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>OpenStreetMap</span>
          </button>
        </div>
      </div>

      {/* Mandatory Official Limitation Notice */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 sm:p-4 text-xs text-amber-950 flex items-start gap-2.5 sm:gap-3">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-[11px] sm:text-xs leading-relaxed">
          <strong className="font-bold">Public Data Scope Notice:</strong> As specified in Section 10 of project report SIH26092, this platform indexes verified public contact details of partner institutions. Live financial status filtering (e.g. branch NPA ratios or real-time fund quotas) requires internal banking access.
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 text-xs">
        {/* State Filter */}
        <div>
          <label className="block font-semibold text-slate-700 mb-1">State</label>
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
          >
            {states.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {/* District Filter */}
        <div>
          <label className="block font-semibold text-slate-700 mb-1">District / City</label>
          <input
            type="text"
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            placeholder="e.g. Lucknow, Patna, Pune"
            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
          />
        </div>

        {/* Agency / Bank Type Filter */}
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Partner Type</label>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
          >
            {types.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* Target Scheme Filter */}
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Target Scheme</label>
          <select
            value={selectedScheme}
            onChange={(e) => setSelectedScheme(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
          >
            <option value="All">All Schemes Handled</option>
            {schemes.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>
      </div>

      {/* Map View Display */}
      {viewMode === "map" && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-3 bg-slate-50 border-b border-slate-200 text-xs text-slate-600 flex items-center justify-between">
            <span className="font-semibold text-slate-800">
              Showing {filteredPartners.length} partner locations
            </span>
            <span className="text-[11px] text-slate-500">Click marker for details</span>
          </div>
          <div ref={mapContainerRef} className="w-full h-[280px] sm:h-[400px] md:h-[450px] z-10" />
        </div>
      )}

      {/* List View Display */}
      {viewMode === "list" && (
        <div>
          <div className="flex items-center justify-between mb-2.5 text-xs text-slate-500">
            <span>Found <strong>{filteredPartners.length}</strong> verified partner offices</span>
            <span className="hidden sm:inline">Sorted by relevance</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {filteredPartners.map(partner => (
              <div 
                key={partner.id}
                className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 hover:shadow-sm transition flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-orange-100 text-orange-900 border border-orange-200">
                      {partner.type}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      PIN: {partner.pincode}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm sm:text-base text-slate-900 mt-1.5">
                    {partner.name}
                  </h3>

                  <div className="flex items-start gap-1.5 text-xs text-slate-600 mt-1.5">
                    <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                    <span>{partner.address}</span>
                  </div>

                  {/* Schemes Handled Tags */}
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {partner.schemes_handled.map(schId => {
                      const matched = schemes.find(s => s.id === schId);
                      return (
                        <span 
                          key={schId} 
                          className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium"
                        >
                          {matched?.name || schId}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Contact and Verification Info Footer */}
                <div className="pt-2.5 border-t border-slate-100 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <a
                      href={`tel:${partner.phone}`}
                      className="flex items-center gap-1.5 font-bold text-slate-800 hover:text-orange-600 transition"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{partner.phone}</span>
                    </a>

                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-orange-600 hover:text-orange-700 font-bold"
                    >
                      <span>Branch Website</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
                    <span className="flex items-center gap-1 truncate max-w-[200px]">
                      <ShieldCheck className="w-3 h-3 text-emerald-500 shrink-0" />
                      <span className="truncate">{partner.source}</span>
                    </span>
                    <span className="shrink-0">{partner.verified_date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredPartners.length === 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center text-slate-500">
              <Building2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <h3 className="text-sm sm:text-base font-bold text-slate-800">No partner branches found for this filter</h3>
              <p className="text-xs text-slate-500 mt-1">
                Try selecting "All States" or clearing the district filter to view broader nodal offices.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
