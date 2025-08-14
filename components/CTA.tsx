import { Button } from "./ui/button";
import { ArrowRight, Heart, Users, MessageCircle } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-[#87CEEB] to-[#4FC3F7] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <svg width="100%" height="100%" viewBox="0 0 400 200" fill="none">
          <path d="M50 100 Q200 50, 350 100 Q200 150, 50 100" stroke="white" strokeWidth="2" fill="none" strokeDasharray="5,3"/>
          <circle cx="100" cy="50" r="20" stroke="white" strokeWidth="2" fill="none" strokeDasharray="3,2"/>
          <circle cx="300" cy="150" r="15" stroke="white" strokeWidth="2" fill="none" strokeDasharray="4,2"/>
          <path d="M150 75 L250 125 M250 75 L150 125" stroke="white" strokeWidth="2" strokeDasharray="2,2"/>
        </svg>
      </div>
      
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center text-white">
          <h2 className="text-3xl sm:text-4xl mb-6">
            Ready to Make a{" "}
            <span className="relative">
              <span className="text-[#FFD700]">Difference</span>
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
                  opacity="0.6"
                />
              </svg>
            </span>
            ?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto">
            Join our global community where compassion meets action. Whether you need help or want to help others, 
            every connection creates hope.
          </p>
          
          {/* Two-column layout for different user types */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            {/* For those seeking help */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 p-8 text-left">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-lg bg-[#FFD700] flex items-center justify-center mr-4">
                  <Heart className="h-6 w-6 text-gray-900" />
                </div>
                <h3 className="text-xl text-white">Need Help?</h3>
              </div>
              <p className="text-blue-100 mb-6">
                Don't face your challenges alone. Our community of verified professionals is here to support you with free services.
              </p>
              <ul className="space-y-2 mb-6 text-blue-100">
                <li className="flex items-center">
                  <MessageCircle className="h-4 w-4 mr-2 text-[#FFD700]" />
                  Submit your request in minutes
                </li>
                <li className="flex items-center">
                  <Users className="h-4 w-4 mr-2 text-[#FFD700]" />
                  Get matched with qualified professionals
                </li>
                <li className="flex items-center">
                  <Heart className="h-4 w-4 mr-2 text-[#FFD700]" />
                  Receive compassionate, free support
                </li>
              </ul>
              <Button 
                size="lg" 
                className="w-full bg-[#FFD700] hover:bg-[#FFC107] text-gray-900 border-0 transform hover:scale-105 transition-all duration-200"
              >
                Request Help Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            
            {/* For volunteers */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 p-8 text-left">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center mr-4">
                  <Users className="h-6 w-6 text-[#4FC3F7]" />
                </div>
                <h3 className="text-xl text-white">Want to Help?</h3>
              </div>
              <p className="text-blue-100 mb-6">
                Share your professional expertise and make a meaningful impact in someone's life. Join our volunteer community today.
              </p>
              <ul className="space-y-2 mb-6 text-blue-100">
                <li className="flex items-center">
                  <Heart className="h-4 w-4 mr-2 text-white" />
                  Use your skills for good
                </li>
                <li className="flex items-center">
                  <MessageCircle className="h-4 w-4 mr-2 text-white" />
                  Flexible volunteering schedule
                </li>
                <li className="flex items-center">
                  <Users className="h-4 w-4 mr-2 text-white" />
                  Join a global community of helpers
                </li>
              </ul>
              <Button 
                size="lg" 
                variant="outline"
                className="w-full border-white text-white hover:bg-white hover:text-[#4FC3F7] border-2 transform hover:scale-105 transition-all duration-200"
              >
                Become a Volunteer
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
          
          {/* Trust indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-[#FFD700] flex items-center justify-center mb-2">
                <Heart className="h-4 w-4 text-gray-900" />
              </div>
              <span className="text-blue-100 text-sm">100% Free Services</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center mb-2">
                <Users className="h-4 w-4 text-[#4FC3F7]" />
              </div>
              <span className="text-blue-100 text-sm">Verified Professionals</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-[#FFD700] flex items-center justify-center mb-2">
                <MessageCircle className="h-4 w-4 text-gray-900" />
              </div>
              <span className="text-blue-100 text-sm">Secure Communication</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}