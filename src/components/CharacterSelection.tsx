
import { useState } from "react";

const characters = [
  {
    id: "pyromancer",
    name: "Ember",
    title: "The Pyromancer",
    power: "Infernal Flames",
    description: "Master of fire magic who can summon devastating infernos and forge weapons from molten flame.",
    image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=335&q=80",
    color: "from-red-600 to-amber-700"
  },
  {
    id: "necromancer",
    name: "Mortis",
    title: "The Necromancer",
    power: "Soul Harvest",
    description: "Commands the dead and drains life essence to fuel powerful dark magic and resurrection abilities.",
    image: "https://images.unsplash.com/photo-1539651044670-315229da9d2f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=335&q=80",
    color: "from-purple-800 to-emerald-900"
  },
  {
    id: "frostweaver",
    name: "Glacia",
    title: "The Frost Weaver",
    power: "Blizzard Mastery",
    description: "Manipulates ice and snow to freeze enemies and create impassable barriers of crystalline frost.",
    image: "https://images.unsplash.com/photo-1559087867-ce4c91325525?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=335&q=80",
    color: "from-blue-600 to-cyan-800"
  }
];

const CharacterSelection = ({ onSelectCharacter }) => {
  const [selectedId, setSelectedId] = useState(null);

  const handleSelect = (character) => {
    setSelectedId(character.id);
    onSelectCharacter(character);
  };

  return (
    <div className="w-full max-w-4xl">
      <h2 className="text-2xl font-bold mb-6 text-center">Choose Your Champion</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {characters.map((character) => (
          <div 
            key={character.id}
            className={`relative overflow-hidden rounded-lg cursor-pointer transition-all duration-300 ${
              selectedId === character.id 
                ? "ring-4 ring-underworld-accent transform scale-105" 
                : "opacity-80 hover:opacity-100"
            }`}
            onClick={() => handleSelect(character)}
          >
            <div className="aspect-[3/4] relative">
              {/* Character image */}
              <img 
                src={character.image} 
                alt={character.name} 
                className="w-full h-full object-cover" 
              />
              
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${character.color} opacity-60`}></div>
              
              {/* Character info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-xl font-bold">{character.name}</h3>
                <p className="text-sm opacity-90">{character.title}</p>
              </div>

              {/* Selection indicator */}
              {selectedId === character.id && (
                <div className="absolute top-4 right-4 bg-underworld-accent rounded-full p-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
              )}
            </div>
            
            {/* Character details */}
            <div className="p-4 bg-underworld-light">
              <div className="flex items-center mb-2">
                <div className="h-2 w-2 rounded-full bg-underworld-accent mr-2"></div>
                <span className="text-sm font-semibold text-underworld-accent">{character.power}</span>
              </div>
              <p className="text-sm text-white/80">{character.description.substring(0, 60)}...</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CharacterSelection;
