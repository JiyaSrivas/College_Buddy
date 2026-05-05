import { motion } from 'framer-motion';
import { Briefcase, ChevronRight } from 'lucide-react';

export default function CareerPaths() {
  const careers = [
    { title: 'Software Engineering', demand: 'High', avgSalary: '₹8-15 LPA', topExams: ['JEE', 'BITSAT'] },
    { title: 'Data Science & AI', demand: 'Very High', avgSalary: '₹10-20 LPA', topExams: ['JEE', 'GATE'] },
    { title: 'Product Management', demand: 'High', avgSalary: '₹12-25 LPA', topExams: ['CAT', 'XAT'] },
    { title: 'Finance & Consulting', demand: 'Medium', avgSalary: '₹9-18 LPA', topExams: ['CAT', 'CA'] },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
        <Briefcase className="text-blue-400" size={32} /> Career Paths
      </h1>
      <p className="text-gray-400 max-w-2xl mb-12">
        Explore high-growth career tracks and see exactly which exams and degrees lead to them. Reverse-engineer your college decision.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {careers.map((career, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-6 hover:border-blue-500/30 transition-colors group cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-white">{career.title}</h2>
              <ChevronRight className="text-gray-500 group-hover:text-white transition-colors" />
            </div>
            
            <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
              <div>
                <div className="text-gray-500 mb-1">Demand</div>
                <div className="font-semibold text-green-400">{career.demand}</div>
              </div>
              <div>
                <div className="text-gray-500 mb-1">Avg Salary</div>
                <div className="font-semibold text-white">{career.avgSalary}</div>
              </div>
              <div>
                <div className="text-gray-500 mb-1">Key Exams</div>
                <div className="flex gap-1">
                  {career.topExams.map(ex => (
                    <span key={ex} className="bg-white/10 px-2 py-0.5 rounded text-xs">{ex}</span>
                  ))}
                </div>
              </div>
            </div>
            
            <button className="text-blue-400 text-sm font-medium hover:text-blue-300">
              View Roadmaps & Colleges
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
