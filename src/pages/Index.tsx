
import Header from "@/components/Header";
import GameCanvas from "@/components/GameCanvas";
import CharacterSelection from "@/components/CharacterSelection";
import GameControls from "@/components/GameControls";
import { useState } from "react";

const Index = () => {
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);

  return (
    <div className="min-h-screen bg-underworld-dark text-white">
      <Header />
      
      <main className="container mx-auto px-4 pt-20 pb-10">
        {!gameStarted ? (
          <div className="flex flex-col items-center">
            <h1 className="text-4xl md:text-6xl font-bold text-center mb-6 text-underworld-accent">
              Unveil the Underworld
            </h1>
            <p className="text-xl text-center mb-10 max-w-2xl">
              Harness supernatural powers and journey through the darkest realms. Choose your character and begin your epic adventure.
            </p>
            
            <CharacterSelection onSelectCharacter={setSelectedCharacter} />
            
            <button 
              onClick={() => setGameStarted(true)}
              disabled={!selectedCharacter}
              className={`mt-8 px-8 py-4 rounded-md text-xl font-bold transition-all duration-300 ${
                selectedCharacter 
                  ? "bg-underworld-accent hover:bg-underworld-accent/80 cursor-pointer" 
                  : "bg-underworld-accent/30 cursor-not-allowed"
              }`}
            >
              Begin Journey
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <GameCanvas selectedCharacter={selectedCharacter} />
            <GameControls />
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
