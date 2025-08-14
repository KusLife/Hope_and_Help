import { Button } from "./ui/button";
import { Heart, UserPlus, MessageSquare, Calendar, CheckCircle, Users } from "lucide-react";

export function HowItWorks() {
  return (
    <section className="py-20 bg-white relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl text-gray-900 mb-4">
            How It{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-[#87CEEB] to-[#4FC3F7] bg-clip-text text-transparent">
                Works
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
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our platform makes it simple for people in need to connect with caring professionals. 
            Here's how both sides of our community work together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* For Those Seeking Help */}
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-8 border-2 border-dashed border-[#FFD700] relative">
            <div className="absolute top-4 right-4 w-6 h-6 bg-[#FFD700] rounded-full opacity-60"></div>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[#FFD700] to-[#FFC107] flex items-center justify-center mr-4">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900">For Those Seeking Help</h3>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-[#FFD700] flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-gray-900 text-sm">1</span>
                </div>
                <div>
                  <h4 className="text-lg text-gray-900 mb-2">Submit Your Request</h4>
                  <p className="text-gray-600">Tell us what kind of help you need - medical care, counseling, legal advice, job training, or other professional services.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-[#FFD700] flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-gray-900 text-sm">2</span>
                </div>
                <div>
                  <h4 className="text-lg text-gray-900 mb-2">Get Matched</h4>
                  <p className="text-gray-600">Our system connects you with qualified volunteers in your area or available for remote consultation.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-[#FFD700] flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-gray-900 text-sm">3</span>
                </div>
                <div>
                  <h4 className="text-lg text-gray-900 mb-2">Connect & Schedule</h4>
                  <p className="text-gray-600">Communicate safely through our platform and schedule your appointment at a convenient time.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-[#FFD700] flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-gray-900 text-sm">4</span>
                </div>
                <div>
                  <h4 className="text-lg text-gray-900 mb-2">Receive Help</h4>
                  <p className="text-gray-600">Meet with your volunteer professional and get the support you need, completely free of charge.</p>
                </div>
              </div>
            </div>
            
            <Button className="w-full mt-6 bg-gradient-to-r from-[#FFD700] to-[#FFC107] hover:from-[#FFC107] hover:to-[#FFD700] text-gray-900">
              Request Help Now
            </Button>
          </div>

          {/* For Volunteers */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 border-2 border-dashed border-[#87CEEB] relative">
            <div className="absolute top-4 right-4 w-6 h-6 bg-[#87CEEB] rounded-full opacity-60"></div>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[#87CEEB] to-[#4FC3F7] flex items-center justify-center mr-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900">For Volunteers</h3>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-[#87CEEB] flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-white text-sm">1</span>
                </div>
                <div>
                  <h4 className="text-lg text-gray-900 mb-2">Sign Up & Verify</h4>
                  <p className="text-gray-600">Create your profile and verify your professional credentials to ensure trust and safety.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-[#87CEEB] flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-white text-sm">2</span>
                </div>
                <div>
                  <h4 className="text-lg text-gray-900 mb-2">Browse Requests</h4>
                  <p className="text-gray-600">View requests that match your expertise and choose the ones you'd like to help with.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-[#87CEEB] flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-white text-sm">3</span>
                </div>
                <div>
                  <h4 className="text-lg text-gray-900 mb-2">Respond & Connect</h4>
                  <p className="text-gray-600">Send a message to someone who needs your help and arrange a convenient meeting time.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-[#87CEEB] flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                  <span className="text-white text-sm">4</span>
                </div>
                <div>
                  <h4 className="text-lg text-gray-900 mb-2">Make a Difference</h4>
                  <p className="text-gray-600">Use your professional skills to help someone in need and create a positive impact in their life.</p>
                </div>
              </div>
            </div>
            
            <Button 
              variant="outline" 
              className="w-full mt-6 border-[#87CEEB] text-[#87CEEB] hover:bg-[#87CEEB] hover:text-white border-2"
            >
              Start Volunteering
            </Button>
          </div>
        </div>

        {/* Example Services */}
        <div className="mt-20">
          <h3 className="text-2xl text-gray-900 text-center mb-12">
            Examples of Services We Connect
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gray-50 rounded-lg border border-gray-200">
              <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mx-auto mb-4">
                <Heart className="h-6 w-6 text-red-600" />
              </div>
              <h4 className="text-lg text-gray-900 mb-2">Medical Care</h4>
              <p className="text-sm text-gray-600">Basic health consultations, medication guidance, and health assessments</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-lg border border-gray-200">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="text-lg text-gray-900 mb-2">Mental Health</h4>
              <p className="text-sm text-gray-600">Counseling, emotional support, and psychological guidance</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-lg border border-gray-200">
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="text-lg text-gray-900 mb-2">Legal Aid</h4>
              <p className="text-sm text-gray-600">Legal advice, document assistance, and rights information</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-lg border border-gray-200">
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mx-auto mb-4">
                <UserPlus className="h-6 w-6 text-purple-600" />
              </div>
              <h4 className="text-lg text-gray-900 mb-2">Job Training</h4>
              <p className="text-sm text-gray-600">Skills development, resume help, and career guidance</p>
            </div>
          </div>
        </div>

        {/* Safety Notice */}
        <div className="mt-16 bg-yellow-50 border-l-4 border-[#FFD700] p-6 rounded-r-lg">
          <div className="flex items-start">
            <div className="w-8 h-8 rounded-full bg-[#FFD700] flex items-center justify-center mr-4 flex-shrink-0">
              <CheckCircle className="h-5 w-5 text-gray-900" />
            </div>
            <div>
              <h4 className="text-lg text-gray-900 mb-2">Safety & Trust</h4>
              <p className="text-gray-600">
                All volunteers are verified professionals. We provide secure communication channels and safety guidelines. 
                For emergency situations, please contact local emergency services immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}