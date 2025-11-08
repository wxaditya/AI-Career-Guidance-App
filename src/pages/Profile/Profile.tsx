// // src/pages/Profile/Profile.tsx
// import { useState, useEffect } from "react";
// import { useAuth } from "@/context/AuthContext";
// import { User, Mail, Briefcase, GraduationCap, Target, Save, ArrowLeft, Edit, X } from "lucide-react";
// import { Link } from "react-router-dom";
// import { Footer } from "@components/layout/Footer";
// import { ProfilePictureUpload } from '@/components/profile/ProfilePictureUpload';
// import { DocumentUpload } from '@/components/profile/DocumentUpload';


// export default function Profile() {
//   const { currentUser } = useAuth();
//   const [isEditing, setIsEditing] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);
//   const [formData, setFormData] = useState({
//     name: currentUser?.name || "",
//     email: currentUser?.email || "",
//     skills: "React, TypeScript, Python",
//     education: "Bachelor of Computer Science",
//     experience: "2 years of software development",
//     interests: "Web Development, AI/ML, Cloud Computing",
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleEditClick = (e: React.MouseEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsEditing(true);
//   };

//   const handleSaveClick = async (e: React.MouseEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsSaving(true);
  

//     // Simulate API call
//     await new Promise((resolve) => setTimeout(resolve, 1000));

//     console.log("Profile updated:", formData);
//     setIsSaving(false);
//     setIsEditing(false);

//     alert("Profile updated successfully!");
//   };

//   const handleCancelClick = (e: React.MouseEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsEditing(false);
//   };
//   const [profilePicture, setProfilePicture] = useState('');
//   const [resumeUrl, setResumeUrl] = useState('');
//   useEffect(() => {
//   const savedPicture = localStorage.getItem('userProfilePicture');
//   const savedResume = localStorage.getItem('userResume');
  
//   if (savedPicture) setProfilePicture(savedPicture);
//   if (savedResume) {
//     const resume = JSON.parse(savedResume);
//     setResumeUrl(resume.url);
//   }
// }, []);


//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
//       <div className="max-w-4xl mx-auto px-4">
//         <Link
//           to="/"
//           className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
//         >
//           <ArrowLeft className="w-5 h-5" />
//           Back to Home
//         </Link>

//         <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
//           {/* Header */}
//           <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-4">
//                 <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
//                   <User className="w-10 h-10" />
//                 </div>
//                 <div>
//                   <h1 className="text-3xl font-bold">Your Profile</h1>
//                   <p className="text-indigo-100">
//                     {isEditing ? "Edit your personal information" : "View your personal information"}
//                   </p>
//                 </div>
//               </div>

//               {isEditing && (
//                 <div className="bg-yellow-400/20 backdrop-blur-sm px-4 py-2 rounded-xl border border-yellow-300/30">
//                   <span className="text-sm font-semibold">✏️ Editing Mode</span>
//                 </div>
//               )}
//             </div>
//           </div>
//           <div className="p-8">
//   {/* Profile Picture Section */}
//   <div className="mb-8 flex justify-center">
//     <ProfilePictureUpload
//       currentImage={profilePicture}
//       onImageChange={setProfilePicture}
//     />
//   </div>

//   </div>
//           {/* Content */}
//           <div className="p-8">
//             <div className="space-y-6">
//               {/* Basic Info */}
//               <div className="space-y-4">
//                 <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
//                   <User className="w-5 h-5 text-indigo-600" />
//                   Basic Information
//                 </h2>

//                 <div className="grid md:grid-cols-2 gap-4">
//                   <div>
//                     <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
//                       Full Name
//                     </label>
//                     <input
//                       id="name"
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       readOnly={!isEditing}
//                       className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all ${
//                         isEditing
//                           ? "border-indigo-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 bg-white cursor-text"
//                           : "border-gray-200 bg-gray-50 text-gray-600 cursor-default"
//                       }`}
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
//                       <Mail className="w-4 h-4 inline mr-1" />
//                       Email Address
//                     </label>
//                     <input
//                       id="email"
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       readOnly={!isEditing}
//                       className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all ${
//                         isEditing
//                           ? "border-indigo-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 bg-white cursor-text"
//                           : "border-gray-200 bg-gray-50 text-gray-600 cursor-default"
//                       }`}
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Skills */}
//               <div className="space-y-4">
//                 <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
//                   <Target className="w-5 h-5 text-indigo-600" />
//                   Skills & Expertise
//                 </h2>

//                 <div>
//                   <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-2">
//                     Your Skills (comma-separated)
//                   </label>
//                   <input
//                     id="skills"
//                     type="text"
//                     name="skills"
//                     value={formData.skills}
//                     onChange={handleChange}
//                     readOnly={!isEditing}
//                     placeholder="e.g., React, Python, Machine Learning"
//                     className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all ${
//                       isEditing
//                         ? "border-indigo-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 bg-white cursor-text"
//                         : "border-gray-200 bg-gray-50 text-gray-600 cursor-default"
//                     }`}
//                   />
//                 </div>
//               </div>

//               {/* Education */}
//               <div className="space-y-4">
//                 <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
//                   <GraduationCap className="w-5 h-5 text-indigo-600" />
//                   Education
//                 </h2>

//                 <div>
//                   <label htmlFor="education" className="block text-sm font-medium text-gray-700 mb-2">
//                     Educational Background
//                   </label>
//                   <textarea
//                     id="education"
//                     name="education"
//                     value={formData.education}
//                     onChange={handleChange}
//                     readOnly={!isEditing}
//                     rows={3}
//                     placeholder="Describe your education..."
//                     className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all resize-none ${
//                       isEditing
//                         ? "border-indigo-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 bg-white cursor-text"
//                         : "border-gray-200 bg-gray-50 text-gray-600 cursor-default"
//                     }`}
//                   />
//                 </div>
//               </div>

//               {/* Experience */}
//               <div className="space-y-4">
//                 <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
//                   <Briefcase className="w-5 h-5 text-indigo-600" />
//                   Experience
//                 </h2>

//                 <div>
//                   <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
//                     Work Experience
//                   </label>
//                   <textarea
//                     id="experience"
//                     name="experience"
//                     value={formData.experience}
//                     onChange={handleChange}
//                     readOnly={!isEditing}
//                     rows={3}
//                     placeholder="Describe your work experience..."
//                     className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all resize-none ${
//                       isEditing
//                         ? "border-indigo-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 bg-white cursor-text"
//                         : "border-gray-200 bg-gray-50 text-gray-600 cursor-default"
//                     }`}
//                   />
//                 </div>
//               </div>

//               {/* Interests */}
//               <div className="space-y-4">
//                 <h2 className="text-xl font-bold text-gray-900">Career Interests</h2>

//                 <div>
//                   <label htmlFor="interests" className="block text-sm font-medium text-gray-700 mb-2">
//                     What are you interested in?
//                   </label>
//                   <textarea
//                     id="interests"
//                     name="interests"
//                     value={formData.interests}
//                     onChange={handleChange}
//                     readOnly={!isEditing}
//                     rows={3}
//                     placeholder="Describe your career interests..."
//                     className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-all resize-none ${
//                       isEditing
//                         ? "border-indigo-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 bg-white cursor-text"
//                         : "border-gray-200 bg-gray-50 text-gray-600 cursor-default"
//                     }`}
//                   />
//                 </div>
//               </div>
//               {/* Resume Upload */}
// <div className="space-y-4">
//   <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
//     Documents
//   </h2>

//   <DocumentUpload
//     currentDocument={resumeUrl}
//     onDocumentChange={(url, name) => {
//       setResumeUrl(url);
//       console.log("Resume uploaded:", { url, name });
//     }}
//     label="Upload Resume / CV"
//   />
// </div>
//               {/* Actions - NOT inside a form */}
//               <div className="flex gap-4 pt-4 border-t border-gray-200">
//                 {!isEditing ? (
//                   <button
//                     onClick={handleEditClick}
//                     className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transform hover:scale-[1.02] transition-all shadow-lg flex items-center gap-2"
//                   >
//                     <Edit className="w-5 h-5" />
//                     Edit Profile
//                   </button>
//                 ) : (
//                   <>
//                     <button
//                       onClick={handleSaveClick}
//                       disabled={isSaving}
//                       className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transform hover:scale-[1.02] transition-all shadow-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//                     >
//                       <Save className="w-5 h-5" />
//                       {isSaving ? "Saving..." : "Save Changes"}
//                     </button>
//                     <button
//                       onClick={handleCancelClick}
//                       disabled={isSaving}
//                       className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
//                     >
//                       <X className="w-5 h-5" />
//                       Cancel
//                     </button>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <Footer/>
//     </div>
//   );
// }


// src/pages/Profile/Profile.tsx
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { User, Mail, Briefcase, GraduationCap, Target, Save, ArrowLeft, Edit, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Footer } from "@components/layout/Footer";
import { ProfilePictureUpload } from "@/components/profile/ProfilePictureUpload";
import { DocumentUpload } from "@/components/profile/DocumentUpload";

export default function Profile() {
  const { currentUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [profilePicture, setProfilePicture] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [formData, setFormData] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    skills: "React, Python",
    education: "B.Sc. Computer Science",
    experience: "Intern at ABC Tech",
    interests: "Web Development, AI",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleEditClick = () => setIsEditing(true);

  const handleSaveClick = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSaving(false);
    setIsEditing(false);
    alert("Profile updated.");
  };

  const handleCancelClick = () => setIsEditing(false);

  useEffect(() => {
    const savedPicture = localStorage.getItem("userProfilePicture");
    const savedResume = localStorage.getItem("userResume");
    if (savedPicture) setProfilePicture(savedPicture);
    if (savedResume) {
      const resume = JSON.parse(savedResume);
      setResumeUrl(resume.url);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-3xl mx-auto px-4">
        <Link to="/" className="inline-flex items-center text-gray-600 mb-4">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back
        </Link>

        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <h1 className="text-2xl font-semibold mb-2 flex items-center gap-2">
            <User className="w-5 h-5 text-indigo-600" /> Profile
          </h1>
          <p className="text-gray-600 mb-6">
            {isEditing ? "Edit your details below." : "View your profile information."}
          </p>

          <div className="flex justify-center mb-6">
            <ProfilePictureUpload currentImage={profilePicture} onImageChange={setProfilePicture} />
          </div>

          {/* Basic Info */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              readOnly={!isEditing}
              className={`w-full p-2 mt-1 border rounded ${
                isEditing ? "border-indigo-400" : "border-gray-300 bg-gray-100"
              }`}
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              readOnly={!isEditing}
              className={`w-full p-2 mt-1 border rounded ${
                isEditing ? "border-indigo-400" : "border-gray-300 bg-gray-100"
              }`}
            />
          </div>

          {/* Skills */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700">Skills</label>
            <input
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              readOnly={!isEditing}
              className={`w-full p-2 mt-1 border rounded ${
                isEditing ? "border-indigo-400" : "border-gray-300 bg-gray-100"
              }`}
            />
          </div>

          {/* Education */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700">Education</label>
            <textarea
              name="education"
              value={formData.education}
              onChange={handleChange}
              readOnly={!isEditing}
              rows={2}
              className={`w-full p-2 mt-1 border rounded ${
                isEditing ? "border-indigo-400" : "border-gray-300 bg-gray-100"
              }`}
            />
          </div>

          {/* Experience */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700">Experience</label>
            <textarea
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              readOnly={!isEditing}
              rows={2}
              className={`w-full p-2 mt-1 border rounded ${
                isEditing ? "border-indigo-400" : "border-gray-300 bg-gray-100"
              }`}
            />
          </div>

          {/* Interests */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700">Interests</label>
            <textarea
              name="interests"
              value={formData.interests}
              onChange={handleChange}
              readOnly={!isEditing}
              rows={2}
              className={`w-full p-2 mt-1 border rounded ${
                isEditing ? "border-indigo-400" : "border-gray-300 bg-gray-100"
              }`}
            />
          </div>

          {/* Resume */}
          <div className="mb-8">
            <h2 className="text-lg font-medium mb-2">Documents</h2>
            <DocumentUpload
              currentDocument={resumeUrl}
              onDocumentChange={(url) => setResumeUrl(url)}
              label="Upload Resume"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            {!isEditing ? (
              <button
                onClick={handleEditClick}
                className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
              >
                <Edit className="w-4 h-4 inline mr-1" /> Edit
              </button>
            ) : (
              <>
                <button
                  onClick={handleSaveClick}
                  disabled={isSaving}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
                >
                  {isSaving ? "Saving..." : "Save"}
                </button>
                <button
                  onClick={handleCancelClick}
                  className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
                >
                  <X className="w-4 h-4 inline mr-1" /> Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
