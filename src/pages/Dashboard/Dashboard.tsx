// // src/pages/Dashboard/Dashboard.tsx
// import { useAuth } from "@/context/AuthContext";
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { 
//   Target, TrendingUp, BookOpen, Award, ArrowRight, 
//   Briefcase, Star, Clock, ExternalLink,
//   BarChart3, Activity, CheckCircle, AlertCircle, Download,
//   LogOut, Moon, Sun
// } from "lucide-react";
// import { SkillGapChart } from "@/components/charts/SkillGapChart";
// import { ProgressTracker } from "@/components/progress/ProgressTracker";
// import { generateCareerReport } from "@/utils/generateReport";
// import { useTheme } from "@/context/ThemeContext";
// import { Navbar } from "@components/layout/Navbar";
// import { Footer } from "@components/layout/Footer";

// // Mock career data based on PDF requirements
// const careerDatabase = [
//   {
//     id: 1,
//     careerName: "Full Stack Developer",
//     description: "Build complete web applications from frontend to backend",
//     requiredSkills: ["React", "Node.js", "MongoDB", "TypeScript", "REST APIs"],
//     averageSalary: "$85,000 - $120,000",
//     growthRate: "22%",
//     resources: [
//       { title: "Complete React Course", platform: "Udemy", link: "https://www.udemy.com/course/react-the-complete-guide-incl-redux/", duration: "40 hours" },
//       { title: "Node.js Backend Development", platform: "Coursera", link: "https://www.coursera.org/learn/server-side-nodejs", duration: "30 hours" }
//     ]
//   },
//   {
//     id: 2,
//     careerName: "Data Scientist",
//     description: "Analyze complex data to help companies make decisions",
//     requiredSkills: ["Python", "Machine Learning", "SQL", "Statistics", "Data Visualization"],
//     averageSalary: "$95,000 - $140,000",
//     growthRate: "31%",
//     resources: [
//       { title: "Python for Data Science", platform: "Coursera", link: "https://www.coursera.org/learn/python-for-applied-data-science-ai", duration: "50 hours" },
//       { title: "Machine Learning A-Z", platform: "Udemy", link: "https://www.udemy.com/course/machinelearning/", duration: "44 hours" }
//     ]
//   },
//   {
//     id: 3,
//     careerName: "UI/UX Designer",
//     description: "Design beautiful and user-friendly interfaces",
//     requiredSkills: ["Figma", "User Research", "Prototyping", "Visual Design", "Interaction Design"],
//     averageSalary: "$70,000 - $105,000",
//     growthRate: "13%",
//     resources: [
//       { title: "UI/UX Design Bootcamp", platform: "Udemy", link: "https://www.udemy.com/course/ui-ux-web-design-using-adobe-xd/", duration: "25 hours" },
//       { title: "Figma Master Course", platform: "YouTube", link: "https://www.youtube.com/watch?v=FTFaQWZBqQ8", duration: "15 hours" }
//     ]
//   },
//   {
//     id: 4,
//     careerName: "DevOps Engineer",
//     description: "Automate and optimize software development workflows",
//     requiredSkills: ["Docker", "Kubernetes", "CI/CD", "AWS", "Linux"],
//     averageSalary: "$100,000 - $150,000",
//     growthRate: "25%",
//     resources: [
//       { title: "Docker Mastery", platform: "Udemy", link: "https://www.udemy.com/course/docker-mastery/", duration: "35 hours" },
//       { title: "AWS Certified Solutions Architect", platform: "Coursera", link: "https://www.coursera.org/learn/aws-cloud-technical-essentials", duration: "45 hours" }
//     ]
//   }
// ];

// export default function Dashboard() {
//   const { currentUser, logout } = useAuth();
//   const { theme, toggleTheme } = useTheme();
//   const [userSkills, setUserSkills] = useState<string[]>([]);
//   const [recommendations, setRecommendations] = useState<any[]>([]);
//   const [skillGaps, setSkillGaps] = useState<string[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [showChart, setShowChart] = useState(false);

//   useEffect(() => {
//     // Load user profile from localStorage
//     const savedProfile = localStorage.getItem('userProfile');
//     if (savedProfile) {
//       const profile = JSON.parse(savedProfile);
//       const skills = profile.skills || [];
//       setUserSkills(typeof skills === 'string' ? skills.split(',').map((s: string) => s.trim()) : skills);
//     } else {
//       // Default skills for demo
//       setUserSkills(["React", "Python", "JavaScript", "CSS"]);
//     }
//   }, []);

//   useEffect(() => {
//     if (userSkills.length > 0) {
//       calculateRecommendations();
//     }
//   }, [userSkills]);

//   const calculateRecommendations = () => {
//     const scoredCareers = careerDatabase.map(career => {
//       const matchingSkills = career.requiredSkills.filter(skill => 
//         userSkills.some(userSkill => 
//           userSkill.toLowerCase().includes(skill.toLowerCase()) ||
//           skill.toLowerCase().includes(userSkill.toLowerCase())
//         )
//       );
      
//       const missingSkills = career.requiredSkills.filter(skill => 
//         !userSkills.some(userSkill => 
//           userSkill.toLowerCase().includes(skill.toLowerCase()) ||
//           skill.toLowerCase().includes(userSkill.toLowerCase())
//         )
//       );

//       const matchScore = Math.round((matchingSkills.length / career.requiredSkills.length) * 100);

//       return {
//         ...career,
//         matchScore,
//         matchingSkills,
//         missingSkills
//       };
//     });

//     // Sort by match score
//     const topRecommendations = scoredCareers
//       .sort((a, b) => b.matchScore - a.matchScore)
//       .slice(0, 3);

//     setRecommendations(topRecommendations);

//     // Calculate overall skill gaps
//     const allMissingSkills = new Set<string>();
//     topRecommendations.forEach(rec => {
//       rec.missingSkills.forEach((skill: string) => allMissingSkills.add(skill));
//     });

//     setSkillGaps(Array.from(allMissingSkills));
//     setLoading(false);
//   };

//   const handleDownloadReport = () => {
//     const reportData = {
//       userName: currentUser?.name || 'Student',
//       userEmail: currentUser?.email || '',
//       skills: userSkills,
//       recommendations: recommendations,
//       skillGaps: skillGaps,
//       timestamp: new Date().toLocaleDateString('en-US', { 
//         year: 'numeric', 
//         month: 'long', 
//         day: 'numeric',
//         hour: '2-digit',
//         minute: '2-digit'
//       })
//     };
    
//     generateCareerReport(reportData);
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-gray-600 dark:text-gray-300">Analyzing your profile...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//   <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors">
//     <Navbar />
//       {/* <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8"> */}
//       {/* {/* <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
//           <div className="flex justify-between items-center">
//             <div className="flex items-center gap-2">
//               <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
//                 <Target className="w-6 h-6 text-white" />
//               </div>
//               <div>
//                 <h1 className="text-xl font-bold text-gray-900 dark:text-white">AI Career Guidance</h1>
//                 <p className="text-xs text-gray-500 dark:text-gray-400">Your personalized dashboard</p>
//               </div>
//             </div>
            
//             <div className="flex items-center gap-4">
//               <nav className="hidden md:flex items-center gap-4">
//                 <Link to="/" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">Home</Link>
//                 <Link to="/profile" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">Profile</Link>
//                 <Link to="/resources" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">Resources</Link>
//               </nav>
//                */}
//               {/* Theme Toggle */}
//               {/* <button
//                 onClick={toggleTheme}
//                 className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
//                 aria-label="Toggle theme"
//               >
//                 {theme === 'light' ? (
//                   <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
//                 ) : (
//                   <Sun className="w-5 h-5 text-gray-300" />
//                 )}
//               </button>

//               <button
//                 onClick={logout}
//                 className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
//               >
//                 <LogOut className="w-4 h-4" />
//                 <span className="hidden sm:inline">Logout</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       </header> */} */

//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
//         {/* Welcome Banner */}
//         <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl">
//           <div className="flex items-center justify-between">
//             <div>
//               <h2 className="text-3xl font-bold mb-2">
//                 Welcome back, {currentUser?.name || 'Student'}! 👋
//               </h2>
//               <p className="text-indigo-100">
//                 Here's your personalized career guidance based on your skills and interests
//               </p>
              
//               {/* Download Report Button */}
//               <button
//                 onClick={handleDownloadReport}
//                 className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-xl font-semibold transition-all"
//               >
//                 <Download className="w-5 h-5" />
//                 Download Career Report (PDF)
//               </button>
//             </div>
//             <div className="hidden lg:block">
//               <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
//                 <BarChart3 className="w-12 h-12" />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Quick Stats */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 dark:border-gray-700 shadow-lg">
//             <div className="flex items-center justify-between mb-2">
//               <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
//                 <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
//               </div>
//               <span className="text-2xl font-bold text-gray-900 dark:text-white">{userSkills.length}</span>
//             </div>
//             <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Current Skills</p>
//           </div>

//           <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 dark:border-gray-700 shadow-lg">
//             <div className="flex items-center justify-between mb-2">
//               <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
//                 <Briefcase className="w-6 h-6 text-purple-600 dark:text-purple-400" />
//               </div>
//               <span className="text-2xl font-bold text-gray-900 dark:text-white">{recommendations.length}</span>
//             </div>
//             <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Career Matches</p>
//           </div>

//           <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 dark:border-gray-700 shadow-lg">
//             <div className="flex items-center justify-between mb-2">
//               <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center">
//                 <AlertCircle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
//               </div>
//               <span className="text-2xl font-bold text-gray-900 dark:text-white">{skillGaps.length}</span>
//             </div>
//             <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Skills to Learn</p>
//           </div>

//           <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 dark:border-gray-700 shadow-lg">
//             <div className="flex items-center justify-between mb-2">
//               <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
//                 <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
//               </div>
//               <span className="text-2xl font-bold text-gray-900 dark:text-white">
//                 {recommendations[0]?.matchScore || 0}%
//               </span>
//             </div>
//             <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Best Match</p>
//           </div>
//         </div>

//         {/* Current Skills Section */}
//         <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 border border-white/20 dark:border-gray-700 shadow-lg">
//           <div className="flex items-center justify-between mb-6">
//             <div>
//               <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
//                 <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
//                 Your Current Skills
//               </h3>
//               <p className="text-gray-600 dark:text-gray-400 mt-1">Skills you've added to your profile</p>
//             </div>
//             <Link 
//               to="/profile"
//               className="px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl font-semibold hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition-all"
//             >
//               Update Skills
//             </Link>
//           </div>
//           <div className="flex flex-wrap gap-3">
//             {userSkills.map((skill, index) => (
//               <div
//                 key={index}
//                 className="px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 text-indigo-700 dark:text-indigo-300 rounded-xl font-medium border border-indigo-200 dark:border-indigo-800"
//               >
//                 {skill}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Skill Gap Chart */}
//         {recommendations.length > 0 && (
//           <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 border border-white/20 dark:border-gray-700 shadow-lg">
//             <div className="flex items-center justify-between mb-6">
//               <div>
//                 <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
//                   <BarChart3 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
//                   Skill Gap Visualization
//                 </h3>
//                 <p className="text-gray-600 dark:text-gray-400 mt-1">
//                   Visual analysis of your skills for {recommendations[0]?.careerName}
//                 </p>
//               </div>
//               <button
//                 onClick={() => setShowChart(!showChart)}
//                 className="px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl font-semibold hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition-all"
//               >
//                 {showChart ? 'Hide Chart' : 'Show Chart'}
//               </button>
//             </div>
            
//             {showChart && (
//               <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl">
//                 <SkillGapChart
//                   userSkills={userSkills}
//                   requiredSkills={recommendations[0]?.requiredSkills || []}
//                 />
//               </div>
//             )}
//           </div>
//         )}

//         {/* Skill Gap Analysis */}
//         {skillGaps.length > 0 && (
//           <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 border border-white/20 dark:border-gray-700 shadow-lg">
//             <div className="mb-6">
//               <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
//                 <Activity className="w-6 h-6 text-orange-600 dark:text-orange-400" />
//                 Skill Gap Analysis
//               </h3>
//               <p className="text-gray-600 dark:text-gray-400 mt-1">Skills you should learn to match your top career recommendations</p>
//             </div>
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
//               {skillGaps.map((skill, index) => (
//                 <div
//                   key={index}
//                   className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-xl flex items-center gap-3"
//                 >
//                   <AlertCircle className="w-5 h-5 text-orange-600 dark:text-orange-400 flex-shrink-0" />
//                   <span className="font-medium text-gray-900 dark:text-white">{skill}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Career Recommendations */}
//         <div>
//           <div className="mb-6">
//             <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
//               <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
//               Top Career Recommendations
//             </h3>
//             <p className="text-gray-600 dark:text-gray-400 mt-1">Based on your current skills and interests</p>
//           </div>

//           <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6">
//             {recommendations.map((career, index) => (
//               <div
//                 key={career.id}
//                 className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-gray-700 overflow-hidden hover:shadow-2xl transition-all group"
//               >
//                 {/* Match Score Badge */}
//                 <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white relative">
//                   <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
//                     <span className="text-sm font-bold">#{index + 1}</span>
//                   </div>
//                   <div className="mb-2">
//                     <div className="text-5xl font-bold mb-1">{career.matchScore}%</div>
//                     <div className="text-indigo-100">Match Score</div>
//                   </div>
//                 </div>

//                 <div className="p-6">
//                   <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{career.careerName}</h4>
//                   <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{career.description}</p>

//                   {/* Stats */}
//                   <div className="grid grid-cols-2 gap-4 mb-4">
//                     <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-xl">
//                       <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Avg. Salary</div>
//                       <div className="font-bold text-green-700 dark:text-green-400 text-sm">{career.averageSalary}</div>
//                     </div>
//                     <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
//                       <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Growth Rate</div>
//                       <div className="font-bold text-blue-700 dark:text-blue-400 text-sm">{career.growthRate}</div>
//                     </div>
//                   </div>

//                   {/* Matching Skills */}
//                   <div className="mb-4">
//                     <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-1">
//                       <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
//                       Matching Skills ({career.matchingSkills.length})
//                     </div>
//                     <div className="flex flex-wrap gap-2">
//                       {career.matchingSkills.slice(0, 3).map((skill: string, idx: number) => (
//                         <span key={idx} className="text-xs px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg">
//                           {skill}
//                         </span>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Missing Skills */}
//                   {career.missingSkills.length > 0 && (
//                     <div className="mb-4">
//                       <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-1">
//                         <AlertCircle className="w-4 h-4 text-orange-600 dark:text-orange-400" />
//                         Skills to Learn ({career.missingSkills.length})
//                       </div>
//                       <div className="flex flex-wrap gap-2">
//                         {career.missingSkills.slice(0, 3).map((skill: string, idx: number) => (
//                           <span key={idx} className="text-xs px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded-lg">
//                             {skill}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                   {/* Resources */}
//                   <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
//                     <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Recommended Courses</div>
//                     <div className="space-y-2">
//                       {career.resources.slice(0, 2).map((resource: any, idx: number) => (
//                         <a
//                           key={idx}
//                           href={resource.link}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-900 transition-all group/resource"
//                         >
//                           <div className="flex items-center gap-2">
//                             <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
//                             <div>
//                               <div className="text-sm font-medium text-gray-900 dark:text-white">{resource.title}</div>
//                               <div className="text-xs text-gray-500 dark:text-gray-400">{resource.platform} • {resource.duration}</div>
//                             </div>
//                           </div>
//                           <ExternalLink className="w-4 h-4 text-gray-400 group-hover/resource:text-indigo-600 dark:group-hover/resource:text-indigo-400" />
//                         </a>
//                       ))}
//                     </div>
//                   </div>

//                   <Link
//                     to="/resources"
//                     className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all"
//                   >
//                     View All Resources
//                     <ArrowRight className="w-4 h-4" />
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Progress Tracker */}
//         <ProgressTracker />

//         {/* Next Steps */}
//         <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-8 text-white shadow-xl">
//           <h3 className="text-2xl font-bold mb-4">🎯 Your Next Steps</h3>
//           <div className="grid md:grid-cols-3 gap-6">
//             <div className="flex gap-4">
//               <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0">
//                 <span className="font-bold">1</span>
//               </div>
//               <div>
//                 <h4 className="font-semibold mb-1">Complete Your Profile</h4>
//                 <p className="text-sm text-green-100">Add more skills and update your experience</p>
//               </div>
//             </div>
//             <div className="flex gap-4">
//               <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0">
//                 <span className="font-bold">2</span>
//               </div>
//               <div>
//                 <h4 className="font-semibold mb-1">Start Learning</h4>
//                 <p className="text-sm text-green-100">Enroll in recommended courses to fill skill gaps</p>
//               </div>
//             </div>
//             <div className="flex gap-4">
//               <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0">
//                 <span className="font-bold">3</span>
//               </div>
//               <div>
//                 <h4 className="font-semibold mb-1">Track Progress</h4>
//                 <p className="text-sm text-green-100">Monitor your skill development journey</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//       <Footer />
//     </div>
//   );
// }


// src/pages/Dashboard/Dashboard.tsx
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Target, Briefcase, AlertCircle, TrendingUp, CheckCircle, Star, Download } from "lucide-react";
import { generateCareerReport } from "@/utils/generateReport";

const careerDatabase = [
  {
    id: 1,
    careerName: "Full Stack Developer",
    requiredSkills: ["React", "Node.js", "MongoDB", "TypeScript", "REST APIs"],
  },
  {
    id: 2,
    careerName: "Data Scientist",
    requiredSkills: ["Python", "Machine Learning", "SQL", "Statistics", "Data Visualization"],
  },
  {
    id: 3,
    careerName: "UI/UX Designer",
    requiredSkills: ["Figma", "User Research", "Prototyping", "Visual Design", "Interaction Design"],
  },
];

export default function Dashboard() {
  const { currentUser, logout } = useAuth();
  const [userSkills, setUserSkills] = useState<string[]>([]);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [skillGaps, setSkillGaps] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setUserSkills(profile.skills || []);
    } else {
      setUserSkills(["React", "Python", "CSS"]);
    }
  }, []);

  useEffect(() => {
    if (userSkills.length > 0) calculateRecommendations();
  }, [userSkills]);

  const calculateRecommendations = () => {
    const scored = careerDatabase.map(career => {
      const matched = career.requiredSkills.filter(s =>
        userSkills.some(u => u.toLowerCase().includes(s.toLowerCase()))
      );
      const missing = career.requiredSkills.filter(s => !matched.includes(s));
      const score = Math.round((matched.length / career.requiredSkills.length) * 100);
      return { ...career, matchScore: score, matchingSkills: matched, missingSkills: missing };
    });

    const top = scored.sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
    const allMissing = new Set<string>();
    top.forEach(r => r.missingSkills.forEach((s: string) => allMissing.add(s)));

    setRecommendations(top);
    setSkillGaps(Array.from(allMissing));
    setLoading(false);
  };

  const handleDownloadReport = () => {
    const data = {
      userName: currentUser?.name || "Student",
      skills: userSkills,
      recommendations,
      skillGaps,
      timestamp: new Date().toLocaleString(),
    };
    generateCareerReport(data);
  };

  if (loading) return <div className="p-10 text-center text-gray-600">Loading dashboard...</div>;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <div className="flex justify-between items-center p-4 border-b bg-white">
        <h2 className="text-lg font-semibold">Dashboard</h2>
        <button
          onClick={logout}
          className="text-sm text-gray-600 hover:text-red-600 border px-2 py-1 rounded"
        >
          Logout
        </button>
      </div>

      <main className="max-w-4xl mx-auto p-6 space-y-6">
        <section className="bg-white p-6 rounded border">
          <h3 className="text-xl font-semibold mb-2">
            Welcome, {currentUser?.name || "Student"}
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Your personalized recommendations based on your current skills.
          </p>
          <button
            onClick={handleDownloadReport}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded text-sm"
          >
            <Download className="w-4 h-4" /> Download Report
          </button>
        </section>

        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <InfoCard icon={<Target />} label="Skills" value={userSkills.length} />
          <InfoCard icon={<Briefcase />} label="Matches" value={recommendations.length} />
          <InfoCard icon={<AlertCircle />} label="Gaps" value={skillGaps.length} />
          <InfoCard icon={<TrendingUp />} label="Best Match" value={`${recommendations[0]?.matchScore || 0}%`} />
        </section>

        <section className="bg-white p-6 rounded border">
          <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" /> Your Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {userSkills.map((s, i) => (
              <span key={i} className="px-3 py-1 text-sm bg-blue-100 rounded">
                {s}
              </span>
            ))}
          </div>
        </section>

        {recommendations.length > 0 && (
          <section className="bg-white p-6 rounded border">
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" /> Top Recommendations
            </h3>
            <div className="space-y-4">
              {recommendations.map((r, i) => (
                <div key={i} className="p-4 border rounded">
                  <h4 className="font-semibold">{r.careerName}</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    Match: {r.matchScore}% | Missing: {r.missingSkills.length}
                  </p>
                  <div className="flex flex-wrap gap-2 text-sm">
                    {r.missingSkills.map((s, idx) => (
                      <span key={idx} className="px-2 py-1 bg-gray-100 rounded">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function InfoCard({ icon, label, value }: { icon: any; label: string; value: any }) {
  return (
    <div className="bg-white border rounded p-4 text-center">
      <div className="flex justify-center mb-2">{icon}</div>
      <div className="text-lg font-semibold">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}
