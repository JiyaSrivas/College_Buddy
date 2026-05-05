import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, CheckCircle2, TrendingUp, AlertTriangle } from 'lucide-react';
import { colleges } from '../data/mockData';

export default function Compare() {
  // Select first two colleges for demo
  const [selected, setSelected] = useState([colleges[0], colleges[1]]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-4">Eliminate & Decide</h1>
        <p className="text-gray-400 max-w-2xl">
          Side-by-side comparison focuses on the deltas (differences) rather than overwhelming you with the same data. Focus on ROI, Fees, and Student Reality.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
        {/* VS Divider */}
        <div className="hidden md:flex absolute inset-y-0 left-1/2 -ml-6 items-center justify-center z-10">
          <div className="w-12 h-12 bg-black border border-white/20 rounded-full flex items-center justify-center font-bold text-gray-500 shadow-xl">
            VS
          </div>
        </div>

        {selected.map((college, idx) => (
          <div key={idx} className="glass-panel p-6 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">{college.name}</h2>
                <div className="text-gray-400 text-sm">{college.location} • {college.type}</div>
              </div>
              <button className="p-2 text-gray-500 hover:text-white transition-colors bg-white/5 rounded-full">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 space-y-6">
              {/* ROI Section */}
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <div className="text-sm text-gray-500 mb-1">ROI Score</div>
                <div className="text-2xl font-bold text-white flex items-center gap-2">
                  {college.roiScore} / 10
                  {college.roiScore >= 9 && <TrendingUp size={20} className="text-green-400" />}
                </div>
              </div>

              {/* Placements vs Fees */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-500 mb-1">Avg Package</div>
                  <div className="text-lg font-semibold text-green-400">{college.placements.average}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">B.Tech Fees</div>
                  <div className="text-lg font-semibold text-white">{college.fees.btech}</div>
                </div>
              </div>

              {/* Vibe Check / Review Summary */}
              <div>
                <div className="text-sm text-gray-500 mb-3 border-b border-white/10 pb-2">Top Pros</div>
                <ul className="space-y-2">
                  {college.reviews[0]?.pros.slice(0, 2).map((p, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle2 size={16} className="text-green-400 shrink-0 mt-0.5" /> {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-sm text-gray-500 mb-3 border-b border-white/10 pb-2">Main Concerns</div>
                <ul className="space-y-2">
                  {college.reviews[0]?.cons.slice(0, 2).map((c, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <AlertTriangle size={16} className="text-red-400 shrink-0 mt-0.5" /> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <Link to={`/college/${college.id}`} className="block w-full py-3 text-center bg-white/10 hover:bg-white/20 transition-colors rounded-xl font-medium text-white">
                View Full Profile
              </Link>
            </div>
          </div>
        ))}
      </div>
      
      {/* Action to Add more */}
      <div className="mt-12 text-center">
        <button className="glass-button px-6 py-3 text-white flex items-center gap-2 mx-auto">
          <Search size={20} /> Add another college to compare
        </button>
      </div>
    </div>
  );
}
