
import { useState } from "react";

const GameControls = () => {
  const [activeAbility, setActiveAbility] = useState(0);
  
  const abilities = [
    { name: "Primary Attack", key: "LMB", cooldown: 0 },
    { name: "Special Ability", key: "RMB", cooldown: 8 },
    { name: "Movement Skill", key: "SHIFT", cooldown: 12 },
    { name: "Ultimate Power", key: "Q", cooldown: 30 },
  ];
  
  return (
    <div className="fixed left-0 right-0 bottom-0 p-4 z-40">
      <div className="max-w-3xl mx-auto bg-underworld-darker/80 backdrop-blur-sm rounded-lg p-4 shadow-lg border border-white/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Health and power bars */}
          <div className="flex-1 w-full">
            <div className="mb-2">
              <div className="flex justify-between text-xs mb-1">
                <span>Health</span>
                <span>85/100</span>
              </div>
              <div className="h-3 w-full bg-underworld-light rounded-full">
                <div className="h-full w-[85%] bg-gradient-to-r from-red-600 to-red-400 rounded-full"></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>Power</span>
                <span>60/100</span>
              </div>
              <div className="h-3 w-full bg-underworld-light rounded-full">
                <div className="h-full w-[60%] bg-gradient-to-r from-blue-600 to-purple-400 rounded-full"></div>
              </div>
            </div>
          </div>
          
          {/* Ability buttons */}
          <div className="flex space-x-3">
            {abilities.map((ability, index) => (
              <button
                key={index}
                className={`relative w-14 h-14 rounded-lg overflow-hidden ${
                  activeAbility === index 
                    ? "border-2 border-underworld-accent" 
                    : "border border-white/20"
                }`}
                onClick={() => setActiveAbility(index)}
              >
                <div className="absolute inset-0 bg-underworld-light"></div>
                
                {/* Key binding */}
                <div className="absolute top-0 right-0 text-[10px] bg-black/60 px-1 rounded-bl">
                  {ability.key}
                </div>
                
                {/* Cooldown overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-underworld-accent"></div>
                
                <div className="absolute inset-0 flex items-center justify-center text-[10px] text-center">
                  {ability.name}
                </div>
              </button>
            ))}
          </div>
          
          {/* Map and menu */}
          <div className="flex items-center space-x-4">
            <button className="p-2 bg-underworld-light rounded-full hover:bg-underworld-accent/80 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>
                <line x1="8" y1="2" x2="8" y2="18"></line>
                <line x1="16" y1="6" x2="16" y2="22"></line>
              </svg>
            </button>
            <button className="p-2 bg-underworld-light rounded-full hover:bg-underworld-accent/80 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile controls (shown only on small screens) */}
        <div className="mt-4 md:hidden grid grid-cols-3 gap-4">
          <div className="col-span-1">
            <div className="w-20 h-20 rounded-full bg-underworld-light/50 mx-auto relative">
              {/* D-pad for movement */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19V5M5 12h14"></path>
                </svg>
              </div>
            </div>
          </div>
          
          <div className="col-span-1 flex items-center justify-center">
            <button className="w-16 h-16 rounded-full bg-underworld-accent/80 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"></path>
              </svg>
            </button>
          </div>
          
          <div className="col-span-1 flex justify-end">
            <div className="w-20 h-20 rounded-full bg-underworld-light/50 flex items-center justify-center relative">
              {/* Action buttons */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 w-8 h-8 rounded-full bg-underworld-accent/80"></div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 w-8 h-8 rounded-full bg-underworld-accent/60"></div>
              <div className="absolute left-0 top-1/2 -translate-x-1/3 -translate-y-1/2 w-8 h-8 rounded-full bg-underworld-accent/60"></div>
              <div className="absolute right-0 top-1/2 translate-x-1/3 -translate-y-1/2 w-8 h-8 rounded-full bg-underworld-accent/60"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameControls;
