'use client';

import React, { FC } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

const LoadingPage: FC = () => {
  const router = useRouter();

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-orange-50 flex flex-col items-center justify-center p-6 overflow-hidden">

      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="cursor-pointer absolute top-8 left-8 z-20 flex items-center gap-2 text-gray-600 hover:text-indigo-700 transition-all duration-300"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm font-medium">Back</span>
      </button>

      {/* Floating Orbs Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-[float_6s_ease-in-out_infinite]" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-[float_6s_ease-in-out_infinite] animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      </div>

      {/* Main Loader */}
      <div className="relative z-10 text-center space-y-10">
        <div className="relative w-32 h-32 mx-auto">
          <div className="absolute inset-0 rounded-full border-8 border-transparent border-t-indigo-500 border-r-purple-500 border-b-orange-500 border-l-pink-500 animate-[spin_3s_linear_infinite]" />
          <div className="absolute inset-2 rounded-full border-4 border-transparent border-t-orange-400 animate-[spin_2s_linear_infinite_reverse]" />
          <div className="absolute inset-4 rounded-full bg-gradient-to-r from-indigo-500 to-orange-500 animate-ping" />
          <div className="absolute inset-6 rounded-full bg-white shadow-lg" />
        </div>

        <div className="space-y-3">
          <p className="text-md text-gray-600 opacity-0 animate-[fadeIn_1s_ease-out_0.5s_forwards]">
            Please wait while we prepare your course
          </p>
        </div>
      </div>

      {/* Inline Animations (No Tailwind config needed) */}
      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes fadeIn {
          to { opacity: 1; transform: translateY(0); }
        }
        .bg-size-200 { background-size: 200% 200%; }
        .animation-delay-2000 { animation-delay: 2s; }
      `}</style>
    </div>
  );
};

export default LoadingPage;