// src/components/progress/ProgressTracker.tsx
import { useState, useEffect } from 'react';
import { TrendingUp, Award, Target, BookOpen } from 'lucide-react';

interface CourseProgress {
  courseId: string;
  courseName: string;
  platform: string;
  progress: number;
  startedAt: string;
  completedAt?: string;
}

export function ProgressTracker() {
  const [courses, setCourses] = useState<CourseProgress[]>([]);
  const [overallProgress, setOverallProgress] = useState(0);

  useEffect(() => {
    // Load from localStorage
    const savedCourses = localStorage.getItem('courseProgress');
    if (savedCourses) {
      const parsedCourses = JSON.parse(savedCourses);
      setCourses(parsedCourses);
      
      // Calculate overall progress
      if (parsedCourses.length > 0) {
        const total = parsedCourses.reduce((sum: number, course: CourseProgress) => sum + course.progress, 0);
        setOverallProgress(Math.round(total / parsedCourses.length));
      }
    }
  }, []);

  const addCourse = (courseName: string, platform: string) => {
    const newCourse: CourseProgress = {
      courseId: Date.now().toString(),
      courseName,
      platform,
      progress: 0,
      startedAt: new Date().toISOString()
    };
    
    const updated = [...courses, newCourse];
    setCourses(updated);
    localStorage.setItem('courseProgress', JSON.stringify(updated));
  };

  const updateProgress = (courseId: string, progress: number) => {
    const updated = courses.map(course => 
      course.courseId === courseId 
        ? { 
            ...course, 
            progress,
            completedAt: progress === 100 ? new Date().toISOString() : undefined
          }
        : course
    );
    
    setCourses(updated);
    localStorage.setItem('courseProgress', JSON.stringify(updated));
    
    // Recalculate overall progress
    const total = updated.reduce((sum, course) => sum + course.progress, 0);
    setOverallProgress(Math.round(total / updated.length));
  };

  const completedCourses = courses.filter(c => c.progress === 100).length;
  const inProgressCourses = courses.filter(c => c.progress > 0 && c.progress < 100).length;

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-lg">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <TrendingUp className="w-6 h-6 text-indigo-600" />
        Your Learning Progress
      </h3>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="p-4 bg-indigo-50 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <Target className="w-8 h-8 text-indigo-600" />
            <span className="text-2xl font-bold text-indigo-600">{overallProgress}%</span>
          </div>
          <p className="text-sm font-medium text-gray-700">Overall Progress</p>
        </div>

        <div className="p-4 bg-green-50 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <Award className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-green-600">{completedCourses}</span>
          </div>
          <p className="text-sm font-medium text-gray-700">Completed</p>
        </div>

        <div className="p-4 bg-blue-50 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-blue-600">{inProgressCourses}</span>
          </div>
          <p className="text-sm font-medium text-gray-700">In Progress</p>
        </div>

        <div className="p-4 bg-purple-50 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold text-purple-600">{courses.length}</span>
          </div>
          <p className="text-sm font-medium text-gray-700">Total Courses</p>
        </div>
      </div>

      {/* Course List */}
      {courses.length > 0 ? (
        <div className="space-y-4">
          {courses.map((course) => (
            <div key={course.courseId} className="p-4 bg-gray-50 rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-gray-900">{course.courseName}</h4>
                  <p className="text-sm text-gray-600">{course.platform}</p>
                </div>
                <span className="text-lg font-bold text-indigo-600">{course.progress}%</span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>

              {/* Update Progress Buttons */}
              <div className="flex gap-2 mt-3">
                {[25, 50, 75, 100].map((value) => (
                  <button
                    key={value}
                    onClick={() => updateProgress(course.courseId, value)}
                    disabled={course.progress >= value}
                    className="text-xs px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {value}%
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">No courses in progress yet</p>
          <p className="text-sm text-gray-400">Start learning from the Resources page to track your progress here!</p>
        </div>
      )}
    </div>
  );
}