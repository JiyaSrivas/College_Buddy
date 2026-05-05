import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, CheckCircle2, AlertTriangle, TrendingUp, DollarSign, Users, Award } from 'lucide-react';
import { colleges } from '../data/mockData';

export default function CollegeDetail() {
  const { id } = useParams();
  const college = colleges.find(c => c.id === id);

  if (!college) {
    return <div className="text-center py-20 text-white">College not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6">
        <ArrowLeft size={20} /> Back to Search
      </Link>

      {/* Header Profile */}
      <div className="glass-panel overflow-hidden mb-8">
        <div className="h-64 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-black/50 to-transparent z-10" />
          <img src={college.image} alt={college.name} className="w-full h-full object-cover" />
          
          <div className="absolute bottom-6 left-6 z-20">
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 rounded-md bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider">
                {college.type}
              </span>
              <span className="flex items-center gap-1 text-sm text-gray-300">
                <MapPin size={14} /> {college.location}
              </span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">{college.name}</h1>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Decision Summary */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              The Verdict <TrendingUp className="text-green-400" />
            </h2>
            <div className="glass-panel p-6 bg-gradient-to-br from-blue-900/10 to-violet-900/10">
              <p className="text-gray-300 leading-relaxed text-lg mb-4">
                Based on our analysis and student outcomes, <strong className="text-white">{college.name}</strong> offers a 
                <span className="text-green-400 font-semibold"> top-tier ROI ({college.roiScore}/10)</span>. 
                It is highly recommended for students prioritizing placements over relaxed campus life.
              </p>
              <div className="flex flex-wrap gap-2">
                {college.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Core Data Cards */}
          <section className="grid sm:grid-cols-2 gap-4">
            <div className="glass-panel p-6">
              <div className="flex items-center gap-2 text-gray-400 mb-2">
                <DollarSign size={20} /> <h3 className="font-medium">Total Fees (B.Tech)</h3>
              </div>
              <div className="text-3xl font-bold text-white">{college.fees.btech}</div>
              <p className="text-sm text-gray-500 mt-2">Includes hostel & tuition</p>
            </div>
            
            <div className="glass-panel p-6 border-green-500/20 bg-green-500/5">
              <div className="flex items-center gap-2 text-gray-400 mb-2">
                <TrendingUp size={20} className="text-green-400" /> <h3 className="font-medium">Average Package</h3>
              </div>
              <div className="text-3xl font-bold text-green-400">{college.placements.average}</div>
              <p className="text-sm text-gray-500 mt-2">Highest: {college.placements.highest}</p>
            </div>
          </section>

          {/* Verified Reviews Component */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                Student Reality <Users />
              </h2>
              <span className="text-sm text-blue-400">100% Verified Only</span>
            </div>
            
            <div className="space-y-4">
              {college.reviews.map(review => (
                <div key={review.id} className="glass-panel p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">{review.author}</span>
                        {review.verified && (
                          <span className="flex items-center gap-1 text-xs text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded-full border border-blue-400/20">
                            <CheckCircle2 size={12} /> Verified Alumni
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        {review.course} • Class of {review.year}
                      </div>
                    </div>
                    <div className="bg-white/10 px-3 py-1 rounded-lg font-bold text-yellow-400">
                      ★ {review.rating}
                    </div>
                  </div>
                  
                  <p className="text-gray-300 mb-6 italic">"{review.content}"</p>
                  
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <div className="font-medium text-green-400 flex items-center gap-1"><CheckCircle2 size={16}/> Pros</div>
                      <ul className="text-gray-400 space-y-1">
                        {review.pros.map((p, i) => <li key={i}>• {p}</li>)}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <div className="font-medium text-red-400 flex items-center gap-1"><AlertTriangle size={16}/> Cons</div>
                      <ul className="text-gray-400 space-y-1">
                        {review.cons.map((c, i) => <li key={i}>• {c}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="glass-panel p-6 sticky top-24">
            <h3 className="font-bold text-lg mb-4 border-b border-white/10 pb-2">Quick Stats</h3>
            
            <div className="space-y-4">
              <div>
                <div className="text-gray-500 text-sm mb-1">NIRF Ranking</div>
                <div className="text-white font-medium flex items-center gap-2">
                  <Award size={18} className="text-yellow-500"/> #{college.ranking.nirf} in India
                </div>
              </div>
              
              <div>
                <div className="text-gray-500 text-sm mb-1">Placement Rate</div>
                <div className="text-white font-medium">
                  {college.placements.placementRate}
                </div>
              </div>
              
              <div>
                <div className="text-gray-500 text-sm mb-1">Est. Year</div>
                <div className="text-white font-medium">{college.established}</div>
              </div>
            </div>

            <Link to="/compare" className="w-full mt-8 bg-white text-black font-medium py-3 rounded-xl hover:bg-gray-200 transition-colors block text-center">
              Compare with others
            </Link>
            <button 
              className="w-full mt-3 glass-button py-3 text-white"
              onClick={() => alert(`Downloading brochure for ${college.name}... (Mock)`)}
            >
              Download Brochure
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
