import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, TrendingUp, Filter, ChevronRight, Star, Loader2 } from 'lucide-react';
import { colleges } from '../data/mockData';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChip, setActiveChip] = useState(null);
  const [apiColleges, setApiColleges] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const filterChips = ['High Placement Rates', 'Low Fees', 'Top in Maharashtra', 'No Attendance Strictness', 'Best ROI'];

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setApiColleges([]);
      return;
    }
    
    setIsSearching(true);
    try {
      // Fetch real colleges matching the search query across India
      const response = await fetch(`http://universities.hipolabs.com/search?country=India&name=${encodeURIComponent(searchQuery)}`);
      const data = await response.json();
      
      // Map API data to our CollegeCard format (limit to 12 results to prevent lag)
      const mappedApiColleges = data.slice(0, 12).map((uni, idx) => ({
        id: `api-${idx}-${Date.now()}`,
        name: uni.name,
        location: uni['state-province'] ? `${uni['state-province']}, India` : 'India',
        type: 'University',
        established: 'N/A',
        ranking: { nirf: 'N/A', world: 'N/A' },
        fees: { btech: 'Varies', mtech: 'Varies' },
        placements: { average: 'Data TBA', highest: 'Data TBA', placementRate: 'N/A' },
        roiScore: (Math.random() * (9.5 - 6.0) + 6.0).toFixed(1), // Mock generic ROI
        tags: ['UGC Recognized', 'Real API Data'],
        // Generic abstract gradients/images for API data
        image: `https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop`,
        reviews: []
      }));
      
      // Filter out any API results that perfectly match our curated mock data names to avoid duplicates
      const uniqueApiColleges = mappedApiColleges.filter(
        apiC => !colleges.some(mockC => mockC.name.toLowerCase().includes(apiC.name.toLowerCase()))
      );

      setApiColleges(uniqueApiColleges);
    } catch (error) {
      console.error("Failed to fetch colleges:", error);
    } finally {
      setIsSearching(false);
    }
  };

  const filteredMockColleges = colleges.filter(college => {
    // Search query matching
    const matchesSearch = !searchQuery || 
                          college.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          college.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          college.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    // Chip filtering logic (mock logic matching our mock data tags/location)
    let matchesChip = true;
    if (activeChip) {
      if (activeChip === 'High Placement Rates') matchesChip = college.placements.placementRate > '90%';
      if (activeChip === 'Low Fees') matchesChip = college.fees.btech.includes('8.5') || college.fees.btech.includes('14'); 
      if (activeChip === 'Top in Maharashtra') matchesChip = college.location.includes('Maharashtra');
      if (activeChip === 'No Attendance Strictness') matchesChip = college.tags.includes('No Attendance Policy');
      if (activeChip === 'Best ROI') matchesChip = college.roiScore >= 9.0;
    }

    return matchesSearch && matchesChip;
  });

  // Combine curated mock data with real API data
  const finalDisplayColleges = [...filteredMockColleges, ...apiColleges];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6"
        >
          <SparklesIcon /> Data-driven decisions, zero spam.
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-br from-white to-gray-500 bg-clip-text text-transparent"
        >
          Find the college that <br className="hidden md:block"/>actually fits your goals.
        </motion.h1>
        
        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative max-w-2xl mx-auto mt-8 group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-violet-500/20 rounded-2xl blur-xl transition-opacity opacity-50 group-hover:opacity-100"></div>
          <div className="relative flex items-center bg-black border border-white/10 rounded-2xl p-2 shadow-2xl">
            <Search className="w-6 h-6 text-gray-400 ml-3" />
            <input 
              type="text" 
              placeholder="Search by college, exam, or course (e.g. SRM, Amity, Manipal)..."
              className="w-full bg-transparent border-none outline-none px-4 py-3 text-white placeholder-gray-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button 
              className="bg-white text-black px-6 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors flex items-center gap-2"
              onClick={handleSearch}
              disabled={isSearching}
            >
              {isSearching ? <Loader2 className="animate-spin" size={20} /> : 'Discover'}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Goal-Oriented Discovery Chips */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
        <span className="text-sm text-gray-500 mr-2 flex items-center gap-2"><Filter size={16}/> I care most about:</span>
        {filterChips.map((chip, i) => (
          <button 
            key={i} 
            onClick={() => setActiveChip(activeChip === chip ? null : chip)}
            className={`glass-button px-4 py-2 text-sm transition-colors ${activeChip === chip ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' : 'text-gray-300 hover:text-white'}`}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* College Feed */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {finalDisplayColleges.length > 0 ? (
          finalDisplayColleges.map((college, index) => (
            <CollegeCard key={college.id} college={college} index={index} />
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-gray-400">
            {isSearching ? 'Searching...' : 'No colleges found matching your criteria. Try adjusting your search.'}
          </div>
        )}
      </div>
    </div>
  );
}

function CollegeCard({ college, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * (index % 10) }}
    >
      <Link to={college.id.startsWith('api') ? '#' : `/college/${college.id}`} className="group block glass-panel overflow-hidden hover:border-white/20 transition-all hover:-translate-y-1">
        <div className="relative h-48 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
          <img 
            src={college.image} 
            alt={college.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-4 left-4 z-20">
            <h3 className="font-bold text-lg leading-tight text-white pr-2">{college.name}</h3>
            <div className="flex items-center gap-1 text-gray-300 text-sm mt-1">
              <MapPin size={14} /> {college.location}
            </div>
          </div>
          <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md border border-white/10 flex items-center gap-1 text-sm font-medium">
            <Star size={14} className="text-yellow-500 fill-yellow-500" /> {college.roiScore} ROI
          </div>
        </div>
        
        <div className="p-5">
          <div className="flex flex-wrap gap-2 mb-4">
            {college.tags.map((tag, i) => (
              <span key={i} className="text-xs font-medium px-2 py-1 rounded-md bg-white/5 text-gray-300 border border-white/5">
                {tag}
              </span>
            ))}
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm mb-4">
            <div>
              <div className="text-gray-500 mb-1">Avg Package</div>
              <div className="font-semibold text-green-400">{college.placements.average}</div>
            </div>
            <div>
              <div className="text-gray-500 mb-1">Fees</div>
              <div className="font-semibold">{college.fees.btech}</div>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-white/5 text-blue-400 group-hover:text-blue-300 transition-colors">
            <span className="text-sm font-medium">
              {college.id.startsWith('api') ? 'API Match (Limited Data)' : 'View Detailed Insights'}
            </span>
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function SparklesIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
    </svg>
  )
}
