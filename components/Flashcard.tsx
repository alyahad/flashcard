import React, { useState } from 'react';
import type { FlashcardData } from '../types';

interface FlashcardProps {
  data: FlashcardData;
}

const FlipIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transition-transform group-hover:rotate-180" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
    </svg>
);


const Flashcard: React.FC<FlashcardProps> = ({ data }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const renderDescription = () => {
    const sections = data.description.split(/(How it works:|Real-world example:|Why this matters:)/g);
    const elements = [];
    
    // The first element is the main description before any subheading
    if (sections[0] && sections[0].trim()) {
        elements.push(...sections[0].trim().split('\n').map((p, i) => <p key={`main-${i}`}>{p}</p>));
    }

    // Process the rest of the sections, which come in pairs of (subheading, content)
    for (let i = 1; i < sections.length; i += 2) {
        const heading = sections[i];
        const content = sections[i+1];
        if (heading && content) {
            elements.push(
                <div key={`section-${i}`} className="mt-4">
                    <h4 className="font-bold text-[#c87848] text-xl mb-2">{heading}</h4>
                    {content.trim().split('\n').map((paragraph, pIndex) => (
                         <p key={pIndex} className="mb-1">{paragraph}</p>
                    ))}
                </div>
            );
        }
    }
    return elements;
  };


  return (
    <div
      className="group w-full max-w-3xl h-[34rem] [perspective:1200px] cursor-pointer"
      onClick={handleFlip}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleFlip()}
      aria-label={`Flashcard: ${data.title}. Click to flip.`}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 ease-in-out [transform-style:preserve-3d] ${
          isFlipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        {/* Front of the card */}
        <div className="absolute w-full h-full [backface-visibility:hidden] bg-gradient-to-br from-[#19323f] to-[#0d1a26] rounded-2xl shadow-2xl border border-[#19323f] group-hover:border-[#c87848] transition-all duration-300 flex flex-col items-center justify-center p-8 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#f5eee2] drop-shadow-md">{data.title}</h2>
          <div className="absolute bottom-8 flex items-center gap-2 text-[#f5d5b2] group-hover:text-[#c87848] transition-colors">
            <FlipIcon />
            <span>Click to Flip</span>
          </div>
        </div>

        {/* Back of the card */}
        <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-br from-[#0d1a26] to-[#19323f] rounded-2xl shadow-2xl border border-[#c87848]/50 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="p-8 pb-4 bg-[#0d1a26] border-b border-[#19323f] shadow-lg">
                <h3 className="text-3xl font-bold text-[#f5d5b2]">
                    {data.title}
                </h3>
            </div>
            
            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-8 pt-6">
                <div className="text-[#f5eee2] text-lg leading-relaxed space-y-4">
                  {renderDescription()}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;