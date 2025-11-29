export default function Pricing() {
  return (
    <section className="py-28 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">Pricing Plans</h2>
          <p className="text-gray-600 mt-3 text-lg">
            Choose a plan that fits your needs. Upgrade anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          
          {/* Basic Plan */}
          <div className="p-10 bg-white rounded-2xl border shadow-sm hover:shadow-xl transition-all duration-300">
            <h3 className="text-2xl font-semibold text-gray-900">Basic</h3>
            <p className="text-gray-600 mt-2 text-lg">Free</p>

            <ul className="mt-6 text-gray-700 space-y-3">
              <li>✔ Limited automation</li>
              <li>✔ Basic insights</li>
              <li>✔ Community support</li>
            </ul>

            <button className="mt-8 px-6 py-3 border rounded-xl w-full font-medium hover:bg-gray-100 transition">
              Start Free
            </button>
          </div>

          {/* Pro Plan (Highlighted) */}
          <div className="relative p-10 bg-blue-600 text-white rounded-2xl shadow-xl scale-105 border border-blue-500">
            
            {/* Most Popular Badge */}
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-blue-600 text-sm font-semibold px-4 py-1 rounded-full shadow">
              Most Popular
            </span>

            <h3 className="text-2xl font-semibold">Pro</h3>
            <p className="text-blue-100 mt-2 text-lg">$19/month</p>

            <ul className="mt-6 space-y-3 text-blue-50">
              <li>✔ Unlimited automation</li>
              <li>✔ Smart workflow insights</li>
              <li>✔ Priority support</li>
              <li>✔ Team sharing</li>
            </ul>

            <button className="mt-8 px-6 py-3 bg-white text-blue-700 rounded-xl w-full font-semibold shadow hover:bg-gray-100 transition">
              Choose Pro
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="p-10 bg-white rounded-2xl border shadow-sm hover:shadow-xl transition-all duration-300">
            <h3 className="text-2xl font-semibold text-gray-900">Enterprise</h3>
            <p className="text-gray-700 mt-2 text-lg">$99/month</p>

            <ul className="mt-6 text-gray-700 space-y-3">
              <li>✔ Full AI automation suite</li>
              <li>✔ Team analytics dashboard</li>
              <li>✔ Dedicated account manager</li>
              <li>✔ Custom integrations</li>
            </ul>

            <button className="mt-8 px-6 py-3 border rounded-xl w-full font-medium hover:bg-gray-100 transition">
              Contact Sales
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
