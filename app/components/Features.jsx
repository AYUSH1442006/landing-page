export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            Why Choose Our AI?
          </h2>
          <p className="text-gray-600 mt-3 text-lg">
            Powerful tools designed to help you work smarter — not harder.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          
          {/* Card 1 */}
          <div className="p-8 bg-white rounded-2xl border hover:shadow-xl transition-all duration-300">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-2xl font-bold mb-6">
              ⚡
            </div>
            <h3 className="text-2xl font-semibold text-gray-900">Fast Automation</h3>
            <p className="text-gray-700 mt-3 leading-relaxed">
              Automate repetitive workflows instantly so you can stay focused on meaningful work.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 bg-white rounded-2xl border hover:shadow-xl transition-all duration-300">
            <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center text-2xl font-bold mb-6">
              🔍
            </div>
            <h3 className="text-2xl font-semibold text-gray-900">Smart Insights</h3>
            <p className="text-gray-700 mt-3 leading-relaxed">
              Our AI learns from your patterns and provides intelligent suggestions to boost productivity.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 bg-white rounded-2xl border hover:shadow-xl transition-all duration-300">
            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center text-2xl font-bold mb-6">
              🔒
            </div>
            <h3 className="text-2xl font-semibold text-gray-900">Secure By Design</h3>
            <p className="text-gray-700 mt-3 leading-relaxed">
              Enterprise-grade security protects your data with encrypted, safe, and reliable systems.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
