// src/pages/Home/Home.tsx - Simplified Version
import { useAuth } from "@/context/AuthContext";
import { Link } from "react-router-dom";
import { User, BarChart3, BookOpen } from 'lucide-react';
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  const { currentUser } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome, {currentUser?.name || 'Student'}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Get personalized career recommendations based on your skills
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-5">
            <div className="text-3xl font-bold text-blue-600 mb-1">12</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Career Matches</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-5">
            <div className="text-3xl font-bold text-green-600 mb-1">8</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Skills Acquired</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-5">
            <div className="text-3xl font-bold text-purple-600 mb-1">24</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Resources Saved</div>
          </div>
        </div>

        {/* Main Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <Link to="/profile" className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition p-6">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
              <User className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Profile Setup</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Complete your profile to get accurate career recommendations.
            </p>
            <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
              Go to Profile →
            </span>
          </Link>

          <Link to="/dashboard" className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition p-6">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Dashboard</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              View your personalized career insights and skill analysis.
            </p>
            <span className="text-sm text-purple-600 dark:text-purple-400 font-medium">
              Open Dashboard →
            </span>
          </Link>

          <Link to="/resources" className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition p-6">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Resources</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Access curated learning materials and recommended courses.
            </p>
            <span className="text-sm text-green-600 dark:text-green-400 font-medium">
              Explore Resources →
            </span>
          </Link>
        </div>

        {/* Tips Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mt-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Tips</h3>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li>• Complete your profile with all your skills</li>
            <li>• Check dashboard for personalized recommendations</li>
            <li>• Explore resources to fill skill gaps</li>
            <li>• Track your progress regularly</li>
          </ul>
        </div>
      </main>
    </div>
  );
}