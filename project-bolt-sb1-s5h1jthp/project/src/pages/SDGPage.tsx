import { Heart, Building2, Recycle, CloudSun, Trees } from 'lucide-react';

export function SDGPage() {
  return (
    <div className="space-y-12">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-4">Understanding the SDGs</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Learn how the Clean & Green initiative connects to five United Nations Sustainable Development Goals
        </p>
      </section>

      <div className="space-y-8">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-green-600 px-8 py-6 flex items-center space-x-4">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center text-green-600 font-bold text-2xl shadow-lg">
              3
            </div>
            <div className="text-white">
              <h2 className="text-3xl font-bold flex items-center space-x-3">
                <Heart className="w-8 h-8" />
                <span>Good Health & Well-Being</span>
              </h2>
              <p className="text-green-100 mt-1">Ensure healthy lives and promote well-being for all</p>
            </div>
          </div>
          <div className="p-8">
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-emerald-800 mb-3">How It Connects to Our Park</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                A clean, well-maintained park is essential for community health. Litter accumulation, stagnant water, and pollution create environments where pests breed and diseases spread. These conditions pose serious risks to both physical and mental well-being.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                When Taman Tasik Kuala Nerus is properly maintained, it becomes a safe space where families can exercise, children can play freely, and residents can enjoy nature without health concerns. Clean air, safe walking paths, and well-maintained facilities encourage active lifestyles.
              </p>
              <div className="bg-white rounded-lg p-6 border-l-4 border-green-600">
                <h4 className="font-semibold text-green-800 mb-2">Key Benefits</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Reduced mosquito breeding sites and disease transmission</li>
                  <li>✓ Safe, clean spaces for physical activity and exercise</li>
                  <li>✓ Improved mental health through access to nature</li>
                  <li>✓ Lower risks of injuries from broken facilities or hazards</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-orange-500 px-8 py-6 flex items-center space-x-4">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center text-orange-500 font-bold text-2xl shadow-lg">
              11
            </div>
            <div className="text-white">
              <h2 className="text-3xl font-bold flex items-center space-x-3">
                <Building2 className="w-8 h-8" />
                <span>Sustainable Cities & Communities</span>
              </h2>
              <p className="text-orange-100 mt-1">Make cities inclusive, safe, resilient and sustainable</p>
            </div>
          </div>
          <div className="p-8">
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-emerald-800 mb-3">Building Liveable Communities</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Clean, safe public spaces are the foundation of sustainable cities. Taman Tasik Kuala Nerus serves as a gathering place where neighbors connect, children learn about nature, and community identity strengthens.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                When residents take collective responsibility for maintaining shared spaces, it demonstrates civic pride and environmental stewardship. Simple actions like proper waste disposal, reporting damaged facilities, and respecting public property contribute to a more resilient and sustainable urban environment.
              </p>
              <div className="bg-white rounded-lg p-6 border-l-4 border-orange-500">
                <h4 className="font-semibold text-orange-700 mb-2">Community Impact</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Enhanced quality of life for all residents</li>
                  <li>✓ Stronger sense of neighborhood identity</li>
                  <li>✓ Increased property values and area attractiveness</li>
                  <li>✓ Model for other communities to follow</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-amber-600 px-8 py-6 flex items-center space-x-4">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center text-amber-600 font-bold text-2xl shadow-lg">
              12
            </div>
            <div className="text-white">
              <h2 className="text-3xl font-bold flex items-center space-x-3">
                <Recycle className="w-8 h-8" />
                <span>Responsible Consumption & Production</span>
              </h2>
              <p className="text-amber-100 mt-1">Ensure sustainable consumption and production patterns</p>
            </div>
          </div>
          <div className="p-8">
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-emerald-800 mb-3">Changing Daily Habits</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                The clean-up initiative promotes responsible waste habits by educating residents about how individual choices impact the environment. Every plastic bottle, food wrapper, or cigarette butt discarded improperly contributes to pollution that affects everyone.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                By understanding proper waste management, residents learn to reduce single-use items, recycle whenever possible, and dispose of trash responsibly. These seemingly small actions create significant cumulative benefits for the park ecosystem and surrounding community.
              </p>
              <div className="bg-white rounded-lg p-6 border-l-4 border-amber-600">
                <h4 className="font-semibold text-amber-700 mb-2">What You Can Do</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Bring reusable water bottles and containers to the park</li>
                  <li>✓ Sort waste into recyclables and general trash</li>
                  <li>✓ Take your litter home if bins are full</li>
                  <li>✓ Choose products with minimal packaging</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-teal-600 px-8 py-6 flex items-center space-x-4">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center text-teal-600 font-bold text-2xl shadow-lg">
              13
            </div>
            <div className="text-white">
              <h2 className="text-3xl font-bold flex items-center space-x-3">
                <CloudSun className="w-8 h-8" />
                <span>Climate Action</span>
              </h2>
              <p className="text-teal-100 mt-1">Take urgent action to combat climate change</p>
            </div>
          </div>
          <div className="p-8">
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-emerald-800 mb-3">Green Spaces and Climate Resilience</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Healthy green spaces play a crucial role in climate action. Trees and plants absorb carbon dioxide, reduce urban heat, improve air quality, and help manage stormwater runoff. When parks are polluted or poorly maintained, these environmental benefits diminish.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Taman Tasik Kuala Nerus serves as a natural climate regulator for the surrounding area. By keeping it clean and healthy, we ensure it continues providing cooling effects, supporting biodiversity, and helping our community adapt to changing climate conditions.
              </p>
              <div className="bg-white rounded-lg p-6 border-l-4 border-teal-600">
                <h4 className="font-semibold text-teal-700 mb-2">Climate Benefits</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Trees absorb CO₂ and release oxygen</li>
                  <li>✓ Green cover reduces urban heat island effects</li>
                  <li>✓ Vegetation filters air pollutants</li>
                  <li>✓ Wetland areas help manage flood risks</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-lime-50 to-green-50 rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-lime-600 px-8 py-6 flex items-center space-x-4">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center text-lime-600 font-bold text-2xl shadow-lg">
              15
            </div>
            <div className="text-white">
              <h2 className="text-3xl font-bold flex items-center space-x-3">
                <Trees className="w-8 h-8" />
                <span>Life on Land</span>
              </h2>
              <p className="text-lime-100 mt-1">Protect, restore and promote sustainable use of terrestrial ecosystems</p>
            </div>
          </div>
          <div className="p-8">
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-emerald-800 mb-3">Protecting Local Biodiversity</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Taman Tasik Kuala Nerus provides vital habitat for numerous plant species, birds, insects, butterflies, and small wildlife. This biodiversity creates a balanced ecosystem where different species support each other's survival.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Pollution severely threatens these species. Wildlife can mistake plastic for food, become entangled in discarded items, or lose habitat when vegetation is damaged. Chemical contamination affects soil health and water quality, harming plants and animals alike.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                By maintaining a clean environment, we protect these species and preserve the natural heritage for future generations. Every bird nest, flowering plant, and butterfly you see represents a thriving ecosystem.
              </p>
              <div className="bg-white rounded-lg p-6 border-l-4 border-lime-600">
                <h4 className="font-semibold text-lime-700 mb-2">Biodiversity Protection</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Clean habitats support diverse wildlife populations</li>
                  <li>✓ Native plants provide food and shelter for local species</li>
                  <li>✓ Reduced pollution means healthier soil and water</li>
                  <li>✓ Balanced ecosystems are more resilient to environmental stress</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-emerald-600 rounded-2xl shadow-xl p-8 md:p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Local Action, Global Impact</h2>
        <p className="text-emerald-50 text-lg max-w-3xl mx-auto leading-relaxed">
          Every action we take to maintain our park contributes to these five global goals. By understanding these connections, we recognize that our local efforts are part of a worldwide movement toward sustainability.
        </p>
      </section>
    </div>
  );
}
