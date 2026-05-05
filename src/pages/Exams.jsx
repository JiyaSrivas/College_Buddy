import { motion } from 'framer-motion';
import { Calendar, FileText, ChevronRight } from 'lucide-react';

export default function Exams() {
  const exams = [
    { name: 'JEE Main 2026', date: 'April 2026', status: 'Upcoming', type: 'Engineering' },
    { name: 'BITSAT 2026', date: 'May 2026', status: 'Upcoming', type: 'Engineering' },
    { name: 'CAT 2025', date: 'Nov 2025', status: 'Registrations Open', type: 'Management' },
    { name: 'NEET UG 2026', date: 'May 2026', status: 'Upcoming', type: 'Medical' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
        <FileText className="text-violet-400" size={32} /> Entrance Exams
      </h1>
      <p className="text-gray-400 max-w-2xl mb-12">
        Keep track of crucial deadlines, syllabus changes, and cut-off trends for all major entrance exams.
      </p>

      <div className="space-y-4">
        {exams.map((exam, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-6 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-6">
              <div className="bg-white/10 p-4 rounded-xl text-center min-w-24">
                <Calendar className="mx-auto mb-1 text-gray-400" size={20} />
                <div className="text-xs font-semibold">{exam.date}</div>
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/20">
                    {exam.type}
                  </span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded border ${
                    exam.status === 'Upcoming' ? 'border-blue-500/50 text-blue-400' : 'border-green-500/50 text-green-400 bg-green-500/10'
                  }`}>
                    {exam.status}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-white">{exam.name}</h2>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-4">
              <button className="glass-button px-4 py-2 text-sm text-white">View Syllabus</button>
              <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200">
                Set Reminder
              </button>
            </div>
            
            <ChevronRight className="md:hidden text-gray-500" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
