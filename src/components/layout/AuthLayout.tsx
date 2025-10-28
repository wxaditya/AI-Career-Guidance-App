// src/components/layout/AuthLayout.tsx
import { ReactNode } from 'react';
import { Sparkles, TrendingUp, Target, Zap } from 'lucide-react';

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
      </div>

      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left side - Branding */}
        <div className="hidden lg:block space-y-8 p-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <span className="font-semibold text-gray-800">AI-Powered Career Guidance</span>
            </div>
            
            <h1 className="text-5xl font-bold text-gray-900 leading-tight">
              Your Future
              <br />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Starts Here
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 max-w-md">
              Discover personalized career paths powered by cutting-edge AI technology. 
              Transform your potential into success.
            </p>
          </div>

          <div className="space-y-4 pt-8">
            <div className="flex items-start gap-4 bg-white/60 backdrop-blur-sm p-4 rounded-2xl">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Personalized Recommendations</h3>
                <p className="text-sm text-gray-600">AI-driven insights tailored to your unique skills and goals</p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white/60 backdrop-blur-sm p-4 rounded-2xl">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Career Growth Tracking</h3>
                <p className="text-sm text-gray-600">Monitor your progress and achievements in real-time</p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white/60 backdrop-blur-sm p-4 rounded-2xl">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Instant Analysis</h3>
                <p className="text-sm text-gray-600">Get immediate feedback and actionable career advice</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Auth form (children) */}
        <div className="w-full">
          {children}
        </div>
      </div>
    </div>
  );
}