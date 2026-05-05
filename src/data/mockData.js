export const colleges = [
  {
    id: 'c1',
    name: 'Indian Institute of Technology (IIT) Bombay',
    location: 'Mumbai, Maharashtra',
    type: 'Public',
    established: 1958,
    ranking: { nirf: 3, world: 149 },
    fees: { btech: '₹8.5 Lakhs', mtech: '₹1.2 Lakhs' },
    placements: { average: '₹21.8 LPA', highest: '₹3.67 CPA', placementRate: '95%' },
    roiScore: 9.8,
    tags: ['Top Tier', 'High ROI', 'Excellent Campus Life'],
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2086&auto=format&fit=crop',
    reviews: [
      {
        id: 'r1', author: 'Rahul Sharma', course: 'B.Tech Computer Science', year: '2025',
        verified: true, rating: 4.8,
        pros: ['World-class faculty', 'Insane placement opportunities', 'Vibrant campus life and fests (Mood Indigo)'],
        cons: ['Highly competitive environment', 'Academic pressure can be overwhelming'],
        content: "Getting in is the hardest part, but once you're here, the exposure is unmatched."
      }
    ]
  },
  {
    id: 'c2',
    name: 'Vellore Institute of Technology (VIT)',
    location: 'Vellore, Tamil Nadu',
    type: 'Private',
    established: 1984,
    ranking: { nirf: 11, world: 801 },
    fees: { btech: '₹14-20 Lakhs', mtech: '₹3 Lakhs' },
    placements: { average: '₹9.2 LPA', highest: '₹1.02 CPA', placementRate: '88%' },
    roiScore: 7.5,
    tags: ['Mass Placements', 'Strict Rules', 'Great Infrastructure'],
    image: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?q=80&w=1974&auto=format&fit=crop',
    reviews: [
      {
        id: 'r2', author: 'Sneha Reddy', course: 'B.Tech IT', year: '2024',
        verified: true, rating: 3.9,
        pros: ['Great infrastructure and labs', 'Massive placement drives (everyone gets a job)'],
        cons: ['Very strict hostel rules (especially for girls)', 'Huge student intake leads to crowding'],
        content: "VIT is great if you want a guaranteed job at the end. The FFCS is a blessing."
      }
    ]
  },
  {
    id: 'c3',
    name: 'Birla Institute of Technology and Science (BITS)',
    location: 'Pilani, Rajasthan',
    type: 'Private',
    established: 1964,
    ranking: { nirf: 20, world: null },
    fees: { btech: '₹22-25 Lakhs', mtech: '₹15 Lakhs' },
    placements: { average: '₹30.3 LPA', highest: '₹60.7 LPA', placementRate: '98%' },
    roiScore: 9.0,
    tags: ['No Attendance Policy', 'Entrepreneurial Culture', 'Expensive'],
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop',
    reviews: [
      {
        id: 'r3', author: 'Arjun Desai', course: 'B.E. Electronics', year: '2023',
        verified: true, rating: 4.9,
        pros: ['0% attendance rule is real', 'Amazing startup culture', 'Peer quality is equivalent to old IITs'],
        cons: ['Fees are increasing exponentially', 'Remote location'],
        content: "The freedom BITS gives you shapes your personality."
      }
    ]
  },
  {
    id: 'c4',
    name: 'Indian Institute of Technology (IIT) Delhi',
    location: 'New Delhi, Delhi NCR',
    type: 'Public',
    established: 1961,
    ranking: { nirf: 2, world: 197 },
    fees: { btech: '₹8.5 Lakhs', mtech: '₹1.5 Lakhs' },
    placements: { average: '₹22.5 LPA', highest: '₹2.5 CPA', placementRate: '96%' },
    roiScore: 9.9,
    tags: ['Top Tier', 'High ROI', 'Startup Hub'],
    image: 'https://images.unsplash.com/photo-1598605272254-16f0c0ecdfa5?q=80&w=2071&auto=format&fit=crop',
    reviews: [
      {
        id: 'r4', author: 'Vikram Singh', course: 'B.Tech CSE', year: '2024',
        verified: true, rating: 4.7,
        pros: ['Unmatched startup culture', 'Located in the heart of Delhi', 'Top tier placements'],
        cons: ['Campus is relatively small', 'Intense competition'],
        content: "Delhi location gives a massive advantage for networking and internships."
      }
    ]
  },
  {
    id: 'c5',
    name: 'SRM Institute of Science and Technology',
    location: 'Chennai, Tamil Nadu',
    type: 'Private',
    established: 1985,
    ranking: { nirf: 18, world: 1201 },
    fees: { btech: '₹12-18 Lakhs', mtech: '₹3.5 Lakhs' },
    placements: { average: '₹8.5 LPA', highest: '₹1.1 CPA', placementRate: '85%' },
    roiScore: 7.0,
    tags: ['Mass Placements', 'Diverse Crowd', 'Modern Campus'],
    image: 'https://images.unsplash.com/photo-1544252890-8e10d293d0bb?q=80&w=2070&auto=format&fit=crop',
    reviews: [
      {
        id: 'r5', author: 'Neha Gupta', course: 'B.Tech ECE', year: '2023',
        verified: true, rating: 3.8,
        pros: ['Diverse student body from all over India', 'Good facilities', 'Decent placements for IT/CS'],
        cons: ['High fees for management quota', 'Crowded campus'],
        content: "Good backup option if you miss out on tier 1. Placements are mostly service-based companies."
      }
    ]
  },
  {
    id: 'c6',
    name: 'National Institute of Technology (NIT) Trichy',
    location: 'Tiruchirappalli, Tamil Nadu',
    type: 'Public',
    established: 1964,
    ranking: { nirf: 9, world: null },
    fees: { btech: '₹6.2 Lakhs', mtech: '₹2 Lakhs' },
    placements: { average: '₹15.5 LPA', highest: '₹55 LPA', placementRate: '92%' },
    roiScore: 9.5,
    tags: ['High ROI', 'Top NIT', 'Strict Academics'],
    image: 'https://images.unsplash.com/photo-1592504825972-ea8207127e26?q=80&w=2070&auto=format&fit=crop',
    reviews: [
      {
        id: 'r6', author: 'Karthik R', course: 'B.Tech Mechanical', year: '2025',
        verified: true, rating: 4.6,
        pros: ['Best NIT in India', 'Incredible ROI', 'Strong alumni network'],
        cons: ['Weather is very hot', 'Hostels are quite old'],
        content: "Academics are tough but the brand name carries a lot of weight in the industry."
      }
    ]
  },
  {
    id: 'c7',
    name: 'College of Engineering Pune (COEP)',
    location: 'Pune, Maharashtra',
    type: 'Public',
    established: 1854,
    ranking: { nirf: 73, world: null },
    fees: { btech: '₹3.6 Lakhs', mtech: '₹2.2 Lakhs' },
    placements: { average: '₹11.2 LPA', highest: '₹50.5 LPA', placementRate: '89%' },
    roiScore: 9.7,
    tags: ['Top in Maharashtra', 'Heritage Campus', 'Low Fees'],
    image: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?q=80&w=1974&auto=format&fit=crop',
    reviews: [
      {
        id: 'r7', author: 'Aditya Patil', course: 'B.Tech Civil', year: '2024',
        verified: true, rating: 4.5,
        pros: ['Extremely low fees', 'Rich history and heritage campus', 'Excellent clubs (MindSpark)'],
        cons: ['Administration is slow', 'Infrastructure needs upgrading'],
        content: "One of the best ROI colleges in Maharashtra if you get through MHT-CET."
      }
    ]
  },
  {
    id: 'c8',
    name: 'Manipal Institute of Technology (MIT)',
    location: 'Manipal, Karnataka',
    type: 'Private',
    established: 1957,
    ranking: { nirf: 61, world: null },
    fees: { btech: '₹18-22 Lakhs', mtech: '₹4 Lakhs' },
    placements: { average: '₹12.5 LPA', highest: '₹54 LPA', placementRate: '90%' },
    roiScore: 8.0,
    tags: ['Excellent Campus Life', 'High Fees', 'No Attendance Strictness'],
    image: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=2069&auto=format&fit=crop',
    reviews: [
      {
        id: 'r8', author: 'Riya Shenoy', course: 'B.Tech IT', year: '2023',
        verified: true, rating: 4.4,
        pros: ['Best college town in India', 'Great student projects (Formula Manipal)', 'No strict dress codes/attendance'],
        cons: ['Expensive', 'Easy to get distracted'],
        content: "Campus life is unmatched. If you can maintain focus, the opportunities are endless."
      }
    ]
  },
  {
    id: 'c9',
    name: 'Amity University',
    location: 'Noida, Delhi NCR',
    type: 'Private',
    established: 2005,
    ranking: { nirf: 31, world: 1001 },
    fees: { btech: '₹15-20 Lakhs', mtech: '₹5 Lakhs' },
    placements: { average: '₹6.5 LPA', highest: '₹30 LPA', placementRate: '80%' },
    roiScore: 6.5,
    tags: ['Modern Campus', 'High Fees', 'Strict Rules'],
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop',
    reviews: [
      {
        id: 'r9', author: 'Kunal Verma', course: 'B.Tech CSE', year: '2024',
        verified: true, rating: 3.5,
        pros: ['Air-conditioned campus', 'Good international exposure programs'],
        cons: ['Very strict attendance (75% mandatory)', 'Average placements compared to fees'],
        content: "Infrastructure is 10/10, but you have to work very hard off-campus to get top tier packages."
      }
    ]
  }
];

export const filters = {
  degrees: ['B.Tech', 'MBA', 'MBBS', 'B.Sc', 'B.Com'],
  exams: ['JEE Main', 'JEE Advanced', 'BITSAT', 'VITEEE', 'CAT', 'NEET', 'MHT-CET', 'MET'],
  locations: ['Maharashtra', 'Delhi NCR', 'Karnataka', 'Tamil Nadu', 'Rajasthan', 'Telangana'],
  fees: ['< 5 Lakhs', '5 - 10 Lakhs', '10 - 20 Lakhs', '> 20 Lakhs']
};
