// // src/pages/Resources/Resources.tsx
// import { BookOpen, ExternalLink, Star, Clock } from "lucide-react";
// import { Navbar } from "@/components/layout/Navbar";
// import { ArrowLeft } from "lucide-react";
// import { Link } from "react-router-dom";
// import { Footer } from "@components/layout/Footer";

// const resources = [
//   {
//     id: 1,
//     title: "Introduction to Web Development",
//     category: "Web Development",
//     platform: "Coursera",
//     duration: "6 weeks",
//     rating: 4.8,
//     link: "#",
//     description: "Learn the fundamentals of web development including HTML, CSS, and JavaScript.",
//   },
//   {
//     id: 2,
//     title: "Python for Data Science",
//     category: "Data Science",
//     platform: "edX",
//     duration: "8 weeks",
//     rating: 4.7,
//     link: "#",
//     description: "Master Python programming for data analysis and visualization.",
//   },
//   {
//     id: 3,
//     title: "UI/UX Design Bootcamp",
//     category: "Design",
//     platform: "Udemy",
//     duration: "4 weeks",
//     rating: 4.9,
//     link: "#",
//     description: "Learn user interface and user experience design principles.",
//   },
//   {
//     id: 4,
//     title: "Machine Learning Fundamentals",
//     category: "AI/ML",
//     platform: "Coursera",
//     duration: "10 weeks",
//     rating: 4.6,
//     link: "#",
//     description: "Introduction to machine learning algorithms and applications.",
//   },
//   {
//     id: 5,
//     title: "Digital Marketing Essentials",
//     category: "Marketing",
//     platform: "LinkedIn Learning",
//     duration: "5 weeks",
//     rating: 4.5,
//     link: "#",
//     description: "Master digital marketing strategies and tools.",
//   },
//   {
//     id: 6,
//     title: "Cloud Computing with AWS",
//     category: "Cloud",
//     platform: "AWS Training",
//     duration: "12 weeks",
//     rating: 4.8,
//     link: "#",
//     description: "Learn cloud computing concepts and AWS services.",
//   },
// ];

// export default function Resources() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
//       <Navbar />
//       <div className="max-w-7xl mx-auto px-4 py-8">
//         {/* Back Buttons */}
//         <div className="mb-6 flex gap-3">
//           <Link
//             to="/"
//             className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-800 rounded-xl font-medium transition-all shadow-sm border border-gray-200 dark:border-gray-700"
//           >
//             <ArrowLeft className="w-4 h-4" />
//             Back to Home
//           </Link>

//           <Link
//             to="/dashboard"
//             className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-all shadow-sm"
//           >
//             <ArrowLeft className="w-4 h-4" />
//             Back to Dashboard
//           </Link>
//         </div>
//         {/* Header */}
//         <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white mb-8 shadow-xl">
//           <div className="flex items-center gap-4">
//             <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
//               <BookOpen className="w-8 h-8" />
//             </div>
//             <div>
//               <h1 className="text-3xl font-bold">Learning Resources</h1>
//               <p className="text-indigo-100">Curated courses and materials for your career growth</p>
//             </div>
//           </div>
//         </div>

//         {/* Filter Tabs */}
//         <div className="mb-8 flex flex-wrap gap-3">
//           {["All", "Web Development", "Data Science", "Design", "AI/ML", "Marketing", "Cloud"].map(
//             (category) => (
//               <button
//                 key={category}
//                 className="px-6 py-2 bg-white/80 backdrop-blur-xl rounded-xl border border-white/20 text-gray-700 font-medium hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
//               >
//                 {category}
//               </button>
//             )
//           )}
//         </div>

//         {/* Resources Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {resources.map((resource) => (
//             <div
//               key={resource.id}
//               className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden hover:shadow-2xl hover:scale-[1.02] transition-all group"
//             >
//               <div className="p-6">
//                 <div className="flex items-start justify-between mb-4">
//                   <span className="px-3 py-1 bg-indigo-100 text-indigo-600 text-sm font-semibold rounded-lg">
//                     {resource.category}
//                   </span>
//                   <div className="flex items-center gap-1 text-yellow-500">
//                     <Star className="w-4 h-4 fill-current" />
//                     <span className="text-sm font-semibold text-gray-700">{resource.rating}</span>
//                   </div>
//                 </div>

//                 <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
//                   {resource.title}
//                 </h3>

//                 <p className="text-gray-600 text-sm mb-4 line-clamp-2">{resource.description}</p>

//                 <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
//                   <div className="flex items-center gap-1">
//                     <Clock className="w-4 h-4" />
//                     {resource.duration}
//                   </div>
//                   <div className="flex items-center gap-1">
//                     <BookOpen className="w-4 h-4" />
//                     {resource.platform}
//                   </div>
//                 </div>

//                 <a
//                   href={resource.link}
//                   className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all"
//                 >
//                   View Course
//                   <ExternalLink className="w-4 h-4" />
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// }


// src/pages/Resources/Resources.tsx
import { BookOpen, ExternalLink, Star, Clock, ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Link } from "react-router-dom";
import { Footer } from "@components/layout/Footer";

const resources = [
  {
    id: 1,
    title: "Introduction to Web Development",
    category: "Web Development",
    platform: "Coursera",
    duration: "6 weeks",
    rating: 4.8,
    link: "#",
    description: "Learn the basics of HTML, CSS, and JavaScript for building websites.",
  },
  {
    id: 2,
    title: "Python for Data Science",
    category: "Data Science",
    platform: "edX",
    duration: "8 weeks",
    rating: 4.7,
    link: "#",
    description: "Master Python programming for data analysis and visualization.",
  },
  {
    id: 3,
    title: "UI/UX Design Bootcamp",
    category: "Design",
    platform: "Udemy",
    duration: "4 weeks",
    rating: 4.9,
    link: "#",
    description: "Learn user interface and user experience design principles.",
  },
  {
    id: 4,
    title: "Machine Learning Fundamentals",
    category: "AI/ML",
    platform: "Coursera",
    duration: "10 weeks",
    rating: 4.6,
    link: "#",
    description: "Introduction to machine learning algorithms and applications.",
  },
  {
    id: 5,
    title: "Digital Marketing Essentials",
    category: "Marketing",
    platform: "LinkedIn Learning",
    duration: "5 weeks",
    rating: 4.5,
    link: "#",
    description: "Understand key digital marketing concepts and tools.",
  },
  {
    id: 6,
    title: "Cloud Computing with AWS",
    category: "Cloud",
    platform: "AWS Training",
    duration: "12 weeks",
    rating: 4.8,
    link: "#",
    description: "Learn the fundamentals of cloud computing and AWS services.",
  },
];

export default function Resources() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Back Buttons */}
        <div className="mb-6 flex gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 bg-white border rounded text-gray-700 hover:bg-gray-100"
          >
            <ArrowLeft className="w-4 h-4" />
            Home
          </Link>
          <Link
            to="/dashboard"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            <ArrowLeft className="w-4 h-4" />
            Dashboard
          </Link>
        </div>

        {/* Header */}
        <div className="bg-white border rounded p-6 mb-8">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-semibold">Learning Resources</h1>
              <p className="text-sm text-gray-600">
                Curated free and paid courses to help you improve your skills.
              </p>
            </div>
          </div>
        </div>

        {/* Category Filter (static for now) */}
        <div className="mb-6 flex flex-wrap gap-2">
          {["All", "Web Development", "Data Science", "Design", "AI/ML", "Marketing", "Cloud"].map(
            (category) => (
              <button
                key={category}
                className="px-4 py-2 bg-white border rounded text-sm hover:bg-blue-50"
              >
                {category}
              </button>
            )
          )}
        </div>

        {/* Resource Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {resources.map((r) => (
            <div key={r.id} className="bg-white border rounded p-5 hover:shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs px-2 py-1 bg-blue-100 text-blue-600 rounded">
                  {r.category}
                </span>
                <div className="flex items-center text-yellow-500 text-sm">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="ml-1">{r.rating}</span>
                </div>
              </div>

              <h3 className="font-semibold text-lg mb-1">{r.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{r.description}</p>

              <div className="text-xs text-gray-500 mb-3 flex gap-3">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {r.duration}
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3 h-3" /> {r.platform}
                </span>
              </div>

              <a
                href={r.link}
                className="block w-full text-center px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
              >
                View Course <ExternalLink className="inline w-4 h-4 ml-1" />
              </a>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
