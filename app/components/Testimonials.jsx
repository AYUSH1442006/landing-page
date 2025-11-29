export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">Loved by Users</h2>
          <p className="text-gray-600 mt-3 text-lg">
            Thousands of professionals trust our AI to boost their productivity.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          
          {/* Testimonial Card */}
          {[
            { name: "Alex Carter", role: "Product Manager" },
            { name: "Riya Sharma", role: "UX Designer" },
            { name: "John Miller", role: "Software Engineer" }
          ].map((user, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-2xl border shadow-sm hover:shadow-xl transition-all duration-300"
            >
              
              {/* Avatar */}
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold text-xl">
                  {user.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">{user.name}</h4>
                  <p className="text-sm text-gray-600">{user.role}</p>
                </div>
              </div>

              {/* Review */}
              <p className="text-gray-700 leading-relaxed">
                “This AI tool has transformed the way I work. The automation and insights 
                helped me save hours every single week!”
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
