import { Button } from './ui/button';
import { ArrowRight, Shield, Zap, TrendingUp } from 'lucide-react';
import heroBackground from '../src/imgs/heroBackground.png';

export function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-gray-50"
      style={{
        backgroundImage: `url(${heroBackground})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        minHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Sketchy background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-yellow-50 opacity-40 pointer-events-none"></div>
      <div className="absolute top-20 right-10 opacity-20 pointer-events-none">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <path
            d="M20 60 Q60 20, 100 60 Q60 100, 20 60"
            stroke="#87CEEB"
            strokeWidth="3"
            fill="none"
            strokeDasharray="5,3"
          />
          <circle
            cx="60"
            cy="60"
            r="30"
            stroke="#FFD700"
            strokeWidth="2"
            fill="none"
            strokeDasharray="4,2"
          />
        </svg>
      </div>
      <div className="absolute bottom-20 left-10 opacity-15 pointer-events-none">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
          <rect
            x="20"
            y="20"
            width="60"
            height="60"
            rx="5"
            stroke="#87CEEB"
            strokeWidth="2"
            fill="none"
            strokeDasharray="3,2"
            transform="rotate(15 50 50)"
          />
          <path
            d="M30 30 L70 70 M70 30 L30 70"
            stroke="#FFD700"
            strokeWidth="2"
            strokeDasharray="2,2"
          />
        </svg>
      </div>

      {/* Top content */}
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-16">
        <h1 className="text-center mx-auto max-w-4xl text-gray-900">
          Connecting{' '}
          <span className="relative">
            <span className="bg-gradient-to-r from-[#FFD700] to-[#FFC107] bg-clip-text text-transparent">
              Hearts
            </span>
            <svg
              className="absolute -bottom-2 left-0 w-full h-3"
              viewBox="0 0 100 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M0 8c20-4 40 0 60-2s40-2 40 2-20 4-40 2S20 12 0 8z"
                fill="#FFD700"
                opacity="0.4"
              />
            </svg>
          </span>{' '}
          with{' '}
          <span className="relative">
            <span className="bg-gradient-to-r from-[#87CEEB] to-[#4FC3F7] bg-clip-text text-transparent">
              Hope
            </span>
            <svg
              className="absolute -bottom-2 left-0 w-full h-3"
              viewBox="0 0 100 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M0 8c20-4 40 0 60-2s40-2 40 2-20 4-40 2S20 12 0 8z"
                fill="#87CEEB"
                opacity="0.4"
              />
            </svg>
          </span>
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg text-gray-600 text-center">
          A platform where homeless individuals worldwide can request help, and
          compassionate professionals can volunteer their time and expertise.
          Together, we're building a world where no one faces their challenges
          alone.
        </p>
      </div>

      {/* Bottom content */}
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button
            size="lg"
            className="bg-gradient-to-r from-[#FFD700] to-[#FFC107] hover:from-[#FFC107] hover:to-[#FFD700] text-gray-900 border-0 px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Request Help
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className=" bg-gradient-to-r from-[#87CEEB] to-[#4fb2da] hover:from-[#5cc5ef] hover:to-[#40bbec] hover:text-white  text-gray-900 border-0 px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Volunteer Now
          </Button>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="relative p-6 bg-white/80 backdrop-blur-sm rounded-lg border-2 border-dashed border-gray-300 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-rotate-1">
            <div className="absolute top-2 right-2 w-4 h-4 bg-[#FFD700] rounded-full opacity-60"></div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-[#87CEEB] to-[#4FC3F7] text-white mb-4 transform -rotate-3">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="text-gray-900 mb-2">Safe & Trusted</h3>
            <p className="text-sm text-gray-600 text-center">
              Verified professionals and secure communication to ensure safe
              interactions for everyone
            </p>
          </div>
          <div className="relative p-6 bg-white/80 backdrop-blur-sm rounded-lg border-2 border-dashed border-gray-300 shadow-sm hover:shadow-md transition-all duration-300 transform hover:rotate-1">
            <div className="absolute top-2 right-2 w-4 h-4 bg-[#87CEEB] rounded-full opacity-60"></div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#FFD700] text-gray-900 mb-4 transform rotate-2">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-gray-900 mb-2">Quick Response</h3>
            <p className="text-sm text-gray-600 text-center">
              Fast matching between those in need and caring professionals ready
              to help
            </p>
          </div>
          <div className="relative p-6 bg-white/80 backdrop-blur-sm rounded-lg border-2 border-dashed border-gray-300 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-rotate-1">
            <div className="absolute top-2 right-2 w-4 h-4 bg-[#FFD700] rounded-full opacity-60"></div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-[#FFD700] to-[#FFC107] text-gray-900 mb-4 transform rotate-1">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="text-gray-900 mb-2">Growing Impact</h3>
            <p className="text-sm text-gray-600 text-center">
              Building stronger communities one connection at a time, worldwide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
