"use client";
import React, { useState, useRef } from 'react';

// ខ្ញុំបានដក import lucide-react ចេញ ដើម្បីកុំឱ្យ Error

export default function Home() {
  const [videoUrl, setVideoUrl] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const videoRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setVideoUrl(URL.createObjectURL(file));
    }
  };

  const handleTranslate = () => {
    if (!videoUrl) return;
    setIsProcessing(true);

    // Demo process
    setTimeout(() => {
      setIsProcessing(false);
      alert("AI បានបង្កើតសម្លេងជាភាសាខ្មែររួចរាល់! (Demo Mode)");
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-black text-white p-4 font-sans">
      <header className="mb-6 border-b border-gray-800 pb-4">
        <h1 className="text-2xl font-bold text-blue-500">
          AI Video Translator
        </h1>
      </header>

      <div className="grid gap-6">
        {/* Upload Section */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <h2 className="text-lg font-semibold mb-3 flex items-center gap-2 text-blue-400">
            {/* ដាក់អក្សរជំនួសរូប Icon */}
            [Upload] ដាក់វីដេអូត្រង់នេះ
          </h2>
          
          <div className="border-2 border-dashed border-gray-700 rounded-lg h-48 flex flex-col items-center justify-center bg-gray-800 relative">
             {!videoUrl ? (
               <div className="text-center">
                 <div className="text-4xl mb-2">📂</div>
                 <p className="text-gray-400 text-sm">ចុចដើម្បីដាក់វីដេអូ</p>
               </div>
             ) : (
                <video src={videoUrl} className="w-full h-full object-contain" controls />
             )}
             <input type="file" accept="video/mp4" onChange={handleFileChange} className="absolute inset-0 opacity-0" />
          </div>

          <button 
            onClick={handleTranslate}
            disabled={isProcessing || !videoUrl}
            className="w-full mt-4 bg-blue-600 py-3 rounded-lg font-bold flex justify-center items-center gap-2"
          >
            {isProcessing ? '⏳' : 'A I'} 
            {isProcessing ? ' កំពុងដំណើរការ...' : ' ចាប់ផ្តើមបកប្រែ'}
          </button>
        </div>

        {/* Result Section */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
           <h2 className="text-lg font-semibold mb-3 text-green-400">
             [Result] លទ្ធផល
           </h2>
           <div className="h-24 bg-gray-800 rounded flex items-center justify-center text-gray-500">
              លទ្ធផលនឹងបង្ហាញនៅទីនេះ...
           </div>
        </div>
      </div>
    </main>
  );
}