import React, { useState } from 'react';
import { refinePitchWithAI } from '../services/geminiService';
import { PitchGenerationResult, User } from '../types';

interface PitchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (result: PitchGenerationResult) => void;
  currentUser: User;
}

export const PitchModal: React.FC<PitchModalProps> = ({ isOpen, onClose, onSave, currentUser }) => {
  const [rawIdea, setRawIdea] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedPitch, setGeneratedPitch] = useState<PitchGenerationResult | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!rawIdea.trim()) return;
    setLoading(true);
    try {
      const result = await refinePitchWithAI(rawIdea);
      setGeneratedPitch(result);
    } catch (error) {
      alert("حدث خطأ أثناء معالجة الفكرة، يرجى المحاولة مرة أخرى.");
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = () => {
    if (generatedPitch) {
      onSave(generatedPitch);
      setRawIdea('');
      setGeneratedPitch(null);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">✨ صياغة مشروعك الجديد</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-6">
          {!generatedPitch ? (
            <>
              <div className="bg-primary-50 p-4 rounded-lg border border-primary-100">
                <p className="text-primary-700 text-sm">
                  لا تقلق بشأن الصياغة! فقط اكتب فكرتك بكلماتك البسيطة، وسيقوم الذكاء الاصطناعي بتحويلها إلى خطة عمل احترافية لجذب المستثمرين.
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">اشرح فكرتك ببساطة:</label>
                <textarea
                  value={rawIdea}
                  onChange={(e) => setRawIdea(e.target.value)}
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent min-h-[150px]"
                  placeholder="مثال: أريد أن أبدأ مشروع زراعة فوق الأسطح لتوفير خضروات رخيصة للحي، لكني أحتاج معدات..."
                ></textarea>
              </div>
              <button
                onClick={handleGenerate}
                disabled={loading || !rawIdea.trim()}
                className={`w-full py-3 rounded-xl text-white font-bold transition-all ${
                  loading || !rawIdea.trim()
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-primary-600 hover:bg-primary-700 shadow-lg hover:shadow-primary-500/30'
                }`}
              >
                {loading ? 'جاري التحليل والصياغة...' : '✨ تحويل الفكرة إلى مشروع'}
              </button>
            </>
          ) : (
            <div className="space-y-4 animate-fade-in">
              <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                <h3 className="text-lg font-bold text-green-800 mb-1">{generatedPitch.title}</h3>
                <span className="inline-block px-2 py-1 bg-white text-green-600 text-xs rounded-full border border-green-200 mb-2">
                  {generatedPitch.category}
                </span>
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">{generatedPitch.shortDescription}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-white p-3 rounded-lg border border-gray-100">
                    <span className="text-xs text-gray-500 block">التمويل المطلوب</span>
                    <span className="font-bold text-gray-900">${generatedPitch.suggestedFundingGoal.toLocaleString()}</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-gray-100">
                    <span className="text-xs text-gray-500 block">الأثر الاجتماعي</span>
                    <span className="font-bold text-gray-900 text-sm line-clamp-1">{generatedPitch.socialImpact}</span>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg border border-gray-100 text-sm text-gray-600 whitespace-pre-line max-h-40 overflow-y-auto">
                   {generatedPitch.fullPitch}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handlePublish}
                  className="flex-1 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold shadow-lg"
                >
                  نشر المشروع
                </button>
                <button
                  onClick={() => setGeneratedPitch(null)}
                  className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium"
                >
                  تعديل
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};