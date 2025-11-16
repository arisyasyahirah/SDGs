import { useState } from 'react';
import { MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export function FeedbackPage() {
  const [formData, setFormData] = useState({
    email: '',
    livesNearby: false,
    visitFrequency: '',
    heardOfSdgs: false,
    relatedSdgs: [] as string[],
    sdgUnderstanding: 3,
    cleanlinessRating: 3,
    issuesNoticed: [] as string[],
    improvementSuggestions: '',
    communityIdeas: '',
    additionalComments: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const { error } = await supabase.from('community_feedback').insert([
        {
          email: formData.email,
          lives_nearby: formData.livesNearby,
          visit_frequency: formData.visitFrequency,
          heard_of_sdgs: formData.heardOfSdgs,
          related_sdgs: formData.relatedSdgs,
          sdg_understanding: formData.sdgUnderstanding,
          cleanliness_rating: formData.cleanlinessRating,
          issues_noticed: formData.issuesNoticed,
          improvement_suggestions: formData.improvementSuggestions,
          community_ideas: formData.communityIdeas,
          additional_comments: formData.additionalComments,
        },
      ]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({
        email: '',
        livesNearby: false,
        visitFrequency: '',
        heardOfSdgs: false,
        relatedSdgs: [],
        sdgUnderstanding: 3,
        cleanlinessRating: 3,
        issuesNoticed: [],
        improvementSuggestions: '',
        communityIdeas: '',
        additionalComments: '',
      });
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCheckboxChange = (field: 'relatedSdgs' | 'issuesNoticed', value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value],
    }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <section className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl shadow-xl px-8 py-12 text-white text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <MessageSquare className="w-10 h-10" />
          <h1 className="text-4xl md:text-5xl font-bold">Community Feedback</h1>
        </div>
        <p className="text-xl text-emerald-50 max-w-2xl mx-auto leading-relaxed">
          Share your awareness, observations, and ideas to help improve Taman Tasik Kuala Nerus
        </p>
      </section>

      {submitStatus === 'success' && (
        <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-6 flex items-start space-x-3">
          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-green-800 mb-1">Thank you for your feedback!</h3>
            <p className="text-green-700">Your input has been recorded and will help improve our community park.</p>
          </div>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6 flex items-start space-x-3">
          <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-red-800 mb-1">Submission failed</h3>
            <p className="text-red-700">{errorMessage}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-emerald-800 mb-6">Section 1: Resident Information</h2>

          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.livesNearby}
                  onChange={(e) => setFormData({ ...formData, livesNearby: e.target.checked })}
                  className="w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                />
                <span className="text-gray-700 font-medium">I live near Taman Tasik Kuala Nerus</span>
              </label>
            </div>

            <div>
              <label htmlFor="visitFrequency" className="block text-sm font-semibold text-gray-700 mb-2">
                How often do you visit the park? <span className="text-red-500">*</span>
              </label>
              <select
                id="visitFrequency"
                required
                value={formData.visitFrequency}
                onChange={(e) => setFormData({ ...formData, visitFrequency: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
              >
                <option value="">Select frequency</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="rarely">Rarely</option>
                <option value="never">Never</option>
              </select>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-emerald-800 mb-6">Section 2: SDG Awareness</h2>

          <div className="space-y-4">
            <div>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.heardOfSdgs}
                  onChange={(e) => setFormData({ ...formData, heardOfSdgs: e.target.checked })}
                  className="w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                />
                <span className="text-gray-700 font-medium">I have heard of the Sustainable Development Goals (SDGs) before</span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Which SDGs do you think relate to keeping the park clean? (Select all that apply)
              </label>
              <div className="space-y-2">
                {[
                  { value: '3', label: 'SDG 3: Good Health & Well-Being' },
                  { value: '11', label: 'SDG 11: Sustainable Cities & Communities' },
                  { value: '12', label: 'SDG 12: Responsible Consumption & Production' },
                  { value: '13', label: 'SDG 13: Climate Action' },
                  { value: '15', label: 'SDG 15: Life on Land' },
                ].map((sdg) => (
                  <label key={sdg.value} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.relatedSdgs.includes(sdg.value)}
                      onChange={() => handleCheckboxChange('relatedSdgs', sdg.value)}
                      className="w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                    />
                    <span className="text-gray-700">{sdg.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="sdgUnderstanding" className="block text-sm font-semibold text-gray-700 mb-2">
                Rate your understanding of the SDGs (1 = Very Low, 5 = Very High)
              </label>
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  id="sdgUnderstanding"
                  min="1"
                  max="5"
                  value={formData.sdgUnderstanding}
                  onChange={(e) => setFormData({ ...formData, sdgUnderstanding: parseInt(e.target.value) })}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <span className="text-2xl font-bold text-emerald-600 w-12 text-center">
                  {formData.sdgUnderstanding}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-emerald-800 mb-6">Section 3: Park Cleanliness</h2>

          <div className="space-y-4">
            <div>
              <label htmlFor="cleanlinessRating" className="block text-sm font-semibold text-gray-700 mb-2">
                Rate the current cleanliness of the park (1 = Very Poor, 5 = Excellent)
              </label>
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  id="cleanlinessRating"
                  min="1"
                  max="5"
                  value={formData.cleanlinessRating}
                  onChange={(e) => setFormData({ ...formData, cleanlinessRating: parseInt(e.target.value) })}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <span className="text-2xl font-bold text-emerald-600 w-12 text-center">
                  {formData.cleanlinessRating}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                What issues have you noticed at the park? (Select all that apply)
              </label>
              <div className="space-y-2">
                {[
                  { value: 'litter', label: 'Litter and trash' },
                  { value: 'pests', label: 'Pests (mosquitoes, rats, etc.)' },
                  { value: 'damaged_facilities', label: 'Damaged facilities' },
                  { value: 'stagnant_water', label: 'Stagnant water' },
                  { value: 'vandalism', label: 'Vandalism' },
                  { value: 'poor_maintenance', label: 'Poor maintenance' },
                  { value: 'pollution', label: 'Water or air pollution' },
                  { value: 'none', label: 'None / Park is well-maintained' },
                ].map((issue) => (
                  <label key={issue.value} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.issuesNoticed.includes(issue.value)}
                      onChange={() => handleCheckboxChange('issuesNoticed', issue.value)}
                      className="w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                    />
                    <span className="text-gray-700">{issue.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="improvementSuggestions" className="block text-sm font-semibold text-gray-700 mb-2">
                What improvements would you like to see at the park?
              </label>
              <textarea
                id="improvementSuggestions"
                value={formData.improvementSuggestions}
                onChange={(e) => setFormData({ ...formData, improvementSuggestions: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all resize-none"
                placeholder="Share your ideas for improving the park..."
              />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-emerald-800 mb-6">Section 4: Community Ideas</h2>

          <div className="space-y-4">
            <div>
              <label htmlFor="communityIdeas" className="block text-sm font-semibold text-gray-700 mb-2">
                What can the community do to support a cleaner park?
              </label>
              <textarea
                id="communityIdeas"
                value={formData.communityIdeas}
                onChange={(e) => setFormData({ ...formData, communityIdeas: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all resize-none"
                placeholder="Share your ideas for community involvement..."
              />
            </div>

            <div>
              <label htmlFor="additionalComments" className="block text-sm font-semibold text-gray-700 mb-2">
                Any additional comments or concerns?
              </label>
              <textarea
                id="additionalComments"
                value={formData.additionalComments}
                onChange={(e) => setFormData({ ...formData, additionalComments: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all resize-none"
                placeholder="Share any other thoughts..."
              />
            </div>
          </div>
        </section>

        <div className="pt-6">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold py-4 px-8 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
          </button>
          <p className="text-sm text-gray-500 text-center mt-4">
            Your feedback will be stored securely and used to improve the park and our community initiatives
          </p>
        </div>
      </form>
    </div>
  );
}
