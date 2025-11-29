export default function Hero() {
  return (
    <section className="w-full py-28 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6">
        
        {/* Left Content */}
        <div className="md:w-1/2 space-y-6">
          
          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-gray-900">
            Supercharge Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Productivity
            </span>{" "}
            with AI
          </h1>

          <p className="text-lg text-gray-600 md:text-xl leading-relaxed">
            Automate tasks, manage workflows, and stay focused on what matters most — 
            with intelligent tools powered by next-generation AI.
          </p>

          <div className="flex gap-4 pt-4">
            <button className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold shadow hover:bg-blue-700 transition">
              Get Started
            </button>

            <button className="px-8 py-4 border rounded-xl font-semibold text-gray-700 hover:bg-gray-100 transition">
              Watch Demo
            </button>
          </div>

        </div>

        {/* Right Illustration */}
        <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
          <div className="w-full h-72 md:h-80 bg-blue-100 rounded-2xl flex items-center justify-center shadow-inner">
            <span className="text-gray-700 text-xl opacity-70">AI Illustration</span>
          </div>
        </div>

      </div>
    </section>
  );
}
