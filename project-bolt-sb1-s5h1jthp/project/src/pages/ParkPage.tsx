import { AlertTriangle, Sparkles, Target, Users } from 'lucide-react';

export function ParkPage() {
  return (
    <div className="space-y-12">
      <section className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl shadow-xl px-8 py-12 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Taman Tasik Kuala Nerus</h1>
        <p className="text-xl text-emerald-50 max-w-3xl mx-auto leading-relaxed">
          Understanding the challenges and opportunities for creating a cleaner, healthier community space
        </p>
      </section>

      <section>
        <div className="flex items-center space-x-3 mb-6">
          <Target className="w-8 h-8 text-emerald-600" />
          <h2 className="text-3xl font-bold text-emerald-800">Why We're Taking Action</h2>
        </div>
        <div className="bg-white rounded-xl shadow-md p-8">
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Taman Tasik Kuala Nerus is a valuable community asset that serves as a gathering place, recreation area, and natural habitat. However, like many public spaces, it faces environmental challenges that require community attention and action.
          </p>
          <p className="text-gray-700 leading-relaxed">
            The Clean & Green initiative addresses these challenges through education, awareness, and community engagement. By understanding the problems and working together, we can restore and maintain this important space for current and future generations.
          </p>
        </div>
      </section>

      <section>
        <div className="flex items-center space-x-3 mb-6">
          <AlertTriangle className="w-8 h-8 text-orange-600" />
          <h2 className="text-3xl font-bold text-emerald-800">Current Challenges</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-500">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Litter Accumulation</h3>
            <p className="text-gray-600 leading-relaxed mb-3">
              Plastic bottles, food wrappers, cigarette butts, and other waste accumulate in various areas of the park, creating an unsightly environment and posing health risks.
            </p>
            <p className="text-sm text-gray-500 italic">
              Impact: Visual pollution, wildlife hazards, blocked drainage systems
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Pest Breeding Sites</h3>
            <p className="text-gray-600 leading-relaxed mb-3">
              Stagnant water in discarded containers and poorly maintained areas create ideal breeding grounds for mosquitoes and other pests.
            </p>
            <p className="text-sm text-gray-500 italic">
              Impact: Disease transmission risks, discomfort for visitors, public health concerns
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Damaged Facilities</h3>
            <p className="text-gray-600 leading-relaxed mb-3">
              Some benches, paths, and recreational facilities show signs of wear, vandalism, or lack of maintenance, reducing usability and safety.
            </p>
            <p className="text-sm text-gray-500 italic">
              Impact: Safety hazards, reduced accessibility, diminished visitor experience
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Environmental Degradation</h3>
            <p className="text-gray-600 leading-relaxed mb-3">
              Pollution affects soil quality, water cleanliness, and plant health, threatening the park's natural ecosystem and biodiversity.
            </p>
            <p className="text-sm text-gray-500 italic">
              Impact: Loss of native species, reduced air quality, ecosystem imbalance
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center space-x-3 mb-6">
          <Sparkles className="w-8 h-8 text-emerald-600" />
          <h2 className="text-3xl font-bold text-emerald-800">Benefits of a Clean Park</h2>
        </div>
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl shadow-md p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-emerald-800 mb-4">For Individuals & Families</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span className="text-gray-700">Safe spaces for children to play and explore nature</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span className="text-gray-700">Clean walking and jogging paths for exercise</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span className="text-gray-700">Peaceful environment for relaxation and mental well-being</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span className="text-gray-700">Reduced health risks from pests and pollution</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span className="text-gray-700">Beautiful scenery for photography and recreation</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-emerald-800 mb-4">For the Community</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span className="text-gray-700">Enhanced neighborhood pride and identity</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span className="text-gray-700">Increased property values in surrounding areas</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span className="text-gray-700">Venue for community events and gatherings</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span className="text-gray-700">Preserved natural habitat for local wildlife</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span className="text-gray-700">Model of sustainability for other communities</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center space-x-3 mb-6">
          <Users className="w-8 h-8 text-emerald-600" />
          <h2 className="text-3xl font-bold text-emerald-800">How You Can Help</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-4">
              1
            </div>
            <h3 className="text-lg font-semibold text-emerald-800 mb-3">Take Responsibility</h3>
            <p className="text-gray-600 leading-relaxed">
              Always dispose of your waste properly. If bins are full, take your trash home. Lead by example for others.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="bg-teal-100 w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-4">
              2
            </div>
            <h3 className="text-lg font-semibold text-emerald-800 mb-3">Report Issues</h3>
            <p className="text-gray-600 leading-relaxed">
              Notice damaged facilities or excessive litter? Use our feedback form to report concerns to local authorities.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-4">
              3
            </div>
            <h3 className="text-lg font-semibold text-emerald-800 mb-3">Spread Awareness</h3>
            <p className="text-gray-600 leading-relaxed">
              Share what you've learned about the SDGs and environmental care with family, friends, and neighbors.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-emerald-600 rounded-2xl shadow-xl p-8 md:p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Together We Can Make a Difference</h2>
        <p className="text-emerald-50 text-lg max-w-3xl mx-auto leading-relaxed mb-6">
          Transforming Taman Tasik Kuala Nerus requires collective effort. Every individual action contributes to the larger goal of creating a sustainable, healthy environment for our community.
        </p>
        <p className="text-emerald-100 font-semibold">
          Share your ideas and observations through our Community Feedback form
        </p>
      </section>
    </div>
  );
}
