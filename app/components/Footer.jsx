export default function Footer() {
  return (
    <footer className="py-12 mt-20 border-t bg-white">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start">
          
          {/* Brand */}
          <div>
            <h3 className="font-bold text-2xl text-gray-900">AI Suite</h3>
            <p className="text-gray-600 mt-2 max-w-xs">
              Intelligent tools to help you automate tasks and boost productivity.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex gap-10 text-gray-700 mt-8 md:mt-0">
            <a className="hover:text-blue-600 transition" href="#">Home</a>
            <a className="hover:text-blue-600 transition" href="#">Features</a>
            <a className="hover:text-blue-600 transition" href="#">Pricing</a>
            <a className="hover:text-blue-600 transition" href="#">Contact</a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 mt-8 md:mt-0">
            <a href="#" className="text-gray-600 hover:text-blue-600 transition text-xl">🌐</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition text-xl">🐦</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition text-xl">📘</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition text-xl">📸</a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t mt-10 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} AI Suite — All rights reserved.
        </div>
      </div>
    </footer>
  );
}
