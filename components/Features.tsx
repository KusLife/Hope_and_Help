import { Heart, Users, MessageCircle, Calendar, Shield, Globe } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Heart,
      title: "Request Help",
      description: "Homeless individuals can submit requests for various services including medical care, psychological support, legal advice, job training, and more.",
      color: "from-[#FFD700] to-[#FFC107]"
    },
    {
      icon: Users,
      title: "Professional Volunteers",
      description: "Licensed professionals from around the world can browse requests and offer their expertise voluntarily to those in need.",
      color: "from-[#87CEEB] to-[#4FC3F7]"
    },
    {
      icon: MessageCircle,
      title: "Secure Messaging",
      description: "Safe and private communication platform for arranging appointments and providing initial guidance before meetings.",
      color: "from-[#FFD700] to-[#FFC107]"
    },
    {
      icon: Calendar,
      title: "Easy Scheduling",
      description: "Simple appointment booking system that works across time zones to connect helpers with those seeking assistance.",
      color: "from-[#87CEEB] to-[#4FC3F7]"
    },
    {
      icon: Shield,
      title: "Verified Professionals",
      description: "All volunteers go through a verification process to ensure they are qualified professionals committed to helping.",
      color: "from-[#FFD700] to-[#FFC107]"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Connecting people worldwide, breaking down geographical barriers to provide help where it's needed most.",
      color: "from-[#87CEEB] to-[#4FC3F7]"
    }
  ];

  return (
    <section className="py-20 bg-white relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-gray-50 to-transparent"></div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl text-gray-900 mb-4">
            How{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-[#FFD700] to-[#FFC107] bg-clip-text text-transparent">
                Hope & Help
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
            </span>
            {" "}Works
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our platform bridges the gap between those in need and those who can help, 
            creating meaningful connections that change lives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="relative p-6 bg-white rounded-lg border-2 border-dashed border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 group transform hover:-rotate-1"
            >
              {/* Small decorative dots */}
              <div className="absolute top-3 right-3 w-3 h-3 bg-gray-200 rounded-full opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="absolute top-6 right-6 w-2 h-2 bg-gray-300 rounded-full opacity-30 group-hover:opacity-50 transition-opacity"></div>
              
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 transform group-hover:scale-110 transition-transform duration-200`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              
              <h3 className="text-xl text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              
              {/* Hand-drawn underline */}
              <div className="mt-4">
                <svg
                  width="60"
                  height="8"
                  viewBox="0 0 60 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="opacity-30 group-hover:opacity-60 transition-opacity"
                >
                  <path
                    d="M2 6c8-2 16 0 24-1s16-1 16 1-8 2-16 1S10 7 2 6z"
                    stroke={index % 2 === 0 ? "#FFD700" : "#87CEEB"}
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="2,1"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Process Flow */}
        <div className="mt-20">
          <h3 className="text-2xl text-gray-900 text-center mb-12">Simple 3-Step Process</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connection lines */}
            <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-px bg-gradient-to-r from-[#FFD700] to-[#87CEEB] opacity-30"></div>
            
            <div className="text-center relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#FFD700] to-[#FFC107] flex items-center justify-center text-white text-xl mx-auto mb-4 shadow-lg">
                1
              </div>
              <h4 className="text-lg text-gray-900 mb-2">Submit Request</h4>
              <p className="text-gray-600 text-sm">Describe what kind of help you need and provide basic information</p>
            </div>
            
            <div className="text-center relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#87CEEB] to-[#4FC3F7] flex items-center justify-center text-white text-xl mx-auto mb-4 shadow-lg">
                2
              </div>
              <h4 className="text-lg text-gray-900 mb-2">Get Matched</h4>
              <p className="text-gray-600 text-sm">Our platform connects you with qualified volunteers in your area</p>
            </div>
            
            <div className="text-center relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#FFD700] to-[#FFC107] flex items-center justify-center text-white text-xl mx-auto mb-4 shadow-lg">
                3
              </div>
              <h4 className="text-lg text-gray-900 mb-2">Receive Help</h4>
              <p className="text-gray-600 text-sm">Schedule appointments and get the professional support you need</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}