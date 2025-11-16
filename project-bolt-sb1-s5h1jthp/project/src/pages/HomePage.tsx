import { Leaf, Heart, Building2, Recycle, CloudSun, Trees } from 'lucide-react';

export function HomePage() {
  const sdgs = [
    { number: 3, icon: Heart, title: 'Good Health & Well-Being', color: 'bg-green-600' },
    { number: 11, icon: Building2, title: 'Sustainable Cities', color: 'bg-orange-500' },
    { number: 12, icon: Recycle, title: 'Responsible Consumption', color: 'bg-amber-600' },
    { number: 13, icon: CloudSun, title: 'Climate Action', color: 'bg-teal-600' },
    { number: 15, icon: Trees, title: 'Life on Land', color: 'bg-lime-600' },
  ];

  return (
    <div className="space-y-12">
      <section className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl shadow-xl overflow-hidden">
        <div className="px-8 py-12 md:px-12 md:py-16 text-white">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
              <Leaf className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">Clean & Green Initiative</h1>
          </div>
          <p className="text-xl md:text-2xl text-emerald-50 font-light mb-8 max-w-3xl">
            Building a sustainable future for Taman Tasik Kuala Nerus through community awareness and environmental action
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="text-lg font-semibold">Community-Driven</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="text-lg font-semibold">Education Focused</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="text-lg font-semibold">Sustainable Impact</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-emerald-800 mb-6">Why This Matters</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-semibold text-emerald-800 mb-3">Community Health</h3>
            <p className="text-gray-600 leading-relaxed">
              A clean park creates safer spaces for families, reduces health hazards, and promotes active, healthy lifestyles for all residents.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="bg-teal-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Trees className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold text-emerald-800 mb-3">Ecosystem Protection</h3>
            <p className="text-gray-600 leading-relaxed">
              Our park supports local wildlife and plants. Clean environments ensure these species thrive and maintain ecological balance.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-emerald-800 mb-3">Sustainable Living</h3>
            <p className="text-gray-600 leading-relaxed">
              By caring for shared spaces, we build stronger communities and create a sustainable model for future generations.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-emerald-800 mb-4 text-center">Supporting the UN Sustainable Development Goals</h2>
        <p className="text-gray-600 text-center mb-8 max-w-3xl mx-auto leading-relaxed">
          This initiative directly contributes to five global sustainability goals, connecting local action to worldwide impact
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {sdgs.map((sdg) => {
            const Icon = sdg.icon;
            return (
              <div
                key={sdg.number}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
              >
                <div className={`${sdg.color} w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl mb-3 mx-auto`}>
                  {sdg.number}
                </div>
                <Icon className="w-8 h-8 mx-auto mb-3 text-emerald-600" />
                <h3 className="font-semibold text-sm text-center text-gray-800 leading-tight">
                  {sdg.title}
                </h3>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
        <h2 className="text-3xl font-bold text-emerald-800 mb-6 text-center">Our Mission</h2>
        <div className="max-w-3xl mx-auto space-y-4 text-gray-600 leading-relaxed">
          <p className="text-lg">
            The Clean & Green initiative aims to transform Taman Tasik Kuala Nerus into a model of environmental sustainability and community engagement.
          </p>
          <p>
            Through education, awareness, and collective action, we empower residents to understand the connection between local environmental care and global sustainability challenges.
          </p>
          <p>
            This website serves as an information hub where community members can learn about the five Sustainable Development Goals related to our park clean-up project, understand environmental issues, and share their perspectives and ideas.
          </p>
          <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 mt-6 rounded-r-lg">
            <p className="font-semibold text-emerald-800 mb-2">Get Involved</p>
            <p className="text-emerald-700">
              Visit our Community Feedback page to share your observations, ideas, and suggestions for keeping our park clean and sustainable.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
