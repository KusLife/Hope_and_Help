import { Logo } from "./Logo";

export function LogoShowcase() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl text-gray-900 mb-4">Our Logo</h2>
          <p className="text-lg text-gray-600">
            The "Open World" symbol represents opening up to endless DeFi possibilities
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-center">
          <div className="text-center">
            <div className="bg-white p-8 rounded-lg shadow-sm mb-4 flex justify-center">
              <Logo size="sm" />
            </div>
            <p className="text-sm text-gray-600">Small (32px)</p>
          </div>
          
          <div className="text-center">
            <div className="bg-white p-8 rounded-lg shadow-sm mb-4 flex justify-center">
              <Logo size="md" />
            </div>
            <p className="text-sm text-gray-600">Medium (48px)</p>
          </div>
          
          <div className="text-center">
            <div className="bg-white p-8 rounded-lg shadow-sm mb-4 flex justify-center">
              <Logo size="lg" />
            </div>
            <p className="text-sm text-gray-600">Large (64px)</p>
          </div>
          
          <div className="text-center">
            <div className="bg-white p-8 rounded-lg shadow-sm mb-4 flex justify-center">
              <Logo size="xl" />
            </div>
            <p className="text-sm text-gray-600">Extra Large (80px)</p>
          </div>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-sm">
            <h3 className="text-lg mb-4 text-gray-900">Light Background</h3>
            <div className="flex items-center justify-center">
              <Logo size="lg" />
            </div>
          </div>
          
          <div className="bg-gray-900 p-8 rounded-lg shadow-sm">
            <h3 className="text-lg mb-4 text-white">Dark Background</h3>
            <div className="flex items-center justify-center">
              <Logo size="lg" />
            </div>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-[#87CEEB] to-[#4FC3F7] p-8 rounded-lg">
            <h3 className="text-lg mb-4 text-white">Brand Colors</h3>
            <div className="flex items-center justify-center mb-6">
              <Logo size="lg" />
            </div>
            <div className="flex justify-center space-x-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#FFD700] rounded-lg mx-auto mb-2"></div>
                <p className="text-sm text-white">Yellow #FFD700</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#87CEEB] rounded-lg mx-auto mb-2"></div>
                <p className="text-sm text-white">Blue #87CEEB</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}