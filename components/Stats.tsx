import { Heart, Users, Globe, Clock } from "lucide-react";

export function Stats() {
  const stats = [
    {
      icon: Users,
      number: "2,847",
      label: "People Helped",
      description: "Homeless individuals who received assistance",
      color: "text-[#FFD700]"
    },
    {
      icon: Heart,
      number: "1,234",
      label: "Volunteers",
      description: "Verified professionals ready to help",
      color: "text-[#87CEEB]"
    },
    {
      icon: Globe,
      number: "67",
      label: "Countries",
      description: "Global reach across continents",
      color: "text-[#FFD700]"
    },
    {
      icon: Clock,
      number: "15,432",
      label: "Hours Donated",
      description: "Professional time volunteered",
      color: "text-[#87CEEB]"
    }
  ];

  const serviceTypes = [
    {
      category: "Medical Care",
      count: "523",
      description: "Health consultations and basic medical assistance",
      color: "bg-red-100 text-red-600"
    },
    {
      category: "Psychological Support",
      count: "412",
      description: "Mental health counseling and emotional support",
      color: "bg-blue-100 text-blue-600"
    },
    {
      category: "Legal Advice",
      count: "289",
      description: "Legal guidance and document assistance",
      color: "bg-green-100 text-green-600"
    },
    {
      category: "Job Training",
      count: "367",
      description: "Skills development and career guidance",
      color: "bg-purple-100 text-purple-600"
    },
    {
      category: "Social Services",
      count: "456",
      description: "Housing, benefits, and social support navigation",
      color: "bg-yellow-100 text-yellow-600"
    },
    {
      category: "Other Services",
      count: "234",
      description: "Educational support, translation, and more",
      color: "bg-gray-100 text-gray-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 right-10 opacity-10">
        <svg width="150" height="150" viewBox="0 0 150 150" fill="none">
          <path d="M75 25 C50 25, 25 50, 25 75 C25 100, 50 125, 75 125 C100 125, 125 100, 125 75 C125 50, 100 25, 75 25 Z" stroke="#FFD700" strokeWidth="3" fill="none" strokeDasharray="5,3"/>
          <path d="M60 60 L90 90 M90 60 L60 90" stroke="#87CEEB" strokeWidth="3" strokeDasharray="4,2"/>
        </svg>
      </div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl text-gray-900 mb-4">
            Making a{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-[#87CEEB] to-[#4FC3F7] bg-clip-text text-transparent">
                Real Impact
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
            Every connection we facilitate creates ripples of positive change. Here's the impact we're making together.
          </p>
        </div>

        {/* Main Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-lg border-2 border-dashed border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-rotate-1"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${
                stat.color === 'text-[#FFD700]' ? 'from-[#FFD700] to-[#FFC107]' : 'from-[#87CEEB] to-[#4FC3F7]'
              } text-white mb-4`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div className={`text-3xl ${stat.color} mb-2`}>{stat.number}</div>
              <div className="text-gray-900 mb-1">{stat.label}</div>
              <div className="text-sm text-gray-600">{stat.description}</div>
            </div>
          ))}
        </div>

        {/* Service Types */}
        <div>
          <h3 className="text-2xl text-gray-900 text-center mb-12">Services We Provide</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceTypes.map((service, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-sm ${service.color}`}>
                    {service.category}
                  </span>
                  <span className="text-2xl text-gray-900">{service.count}</span>
                </div>
                <p className="text-gray-600 text-sm">{service.description}</p>
                
                {/* Progress bar */}
                <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      index % 2 === 0 ? 'bg-gradient-to-r from-[#FFD700] to-[#FFC107]' : 'bg-gradient-to-r from-[#87CEEB] to-[#4FC3F7]'
                    }`}
                    style={{ width: `${Math.min(100, (parseInt(service.count) / 600) * 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action for Volunteers */}
        <div className="mt-16 text-center">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg border-2 border-dashed border-[#87CEEB] p-8 shadow-lg">
            <h3 className="text-2xl text-gray-900 mb-4">
              Join Our Community of{" "}
              <span className="text-[#FFD700]">Caring Professionals</span>
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Whether you're a doctor, psychologist, lawyer, social worker, or any other professional, 
              your expertise can make a life-changing difference. Join thousands of volunteers worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center text-sm text-gray-600">
                <Heart className="h-4 w-4 text-[#FFD700] mr-2" />
                No experience required
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Users className="h-4 w-4 text-[#87CEEB] mr-2" />
                Flexible commitment
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Globe className="h-4 w-4 text-[#FFD700] mr-2" />
                Work remotely
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}