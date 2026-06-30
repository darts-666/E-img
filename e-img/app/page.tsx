'use client';
import { useState } from 'react';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const generateImage = () => {
    if (!prompt) return;
    setLoading(true);
    
    // API Key ആവശ്യമില്ലാത്ത pollinations.ai ഉപയോഗിച്ച് ചിത്രം നിർമ്മിക്കുന്നു
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&nologo=true`;
    
    setImageUrl(url);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-10 bg-gray-50 text-gray-900">
      <h1 className="text-3xl font-bold mb-8">എന്റെ സ്വന്തം AI ഇമേജ് എഡിറ്റർ</h1>
      
      <div className="w-full max-w-lg flex flex-col gap-4">
        <input 
          type="text" 
          placeholder="എന്താണ് വരയ്ക്കേണ്ടത്? (ഉദാ: A futuristic city in Kerala)" 
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="p-4 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button 
          onClick={generateImage}
          className="bg-blue-600 text-white p-4 rounded-xl font-bold hover:bg-blue-700 transition-colors"
        >
          {loading ? "ചിത്രം തയ്യാറാക്കുന്നു..." : "ചിത്രം നിർമ്മിക്കുക (Generate)"}
        </button>
      </div>

      {imageUrl && (
        <div className="mt-10">
          <img 
            src={imageUrl} 
            alt="AI Generated" 
            className="rounded-2xl shadow-2xl max-w-full h-auto border-4 border-white" 
          />
        </div>
      )}
    </div>
  );
}
