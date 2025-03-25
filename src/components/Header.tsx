
import { useState, useEffect } from "react";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-4 py-3 ${
        scrolled ? "bg-underworld-darker/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">
          <span className="text-underworld-accent">Unveil</span> the Underworld
        </div>
        
        <nav className="hidden md:flex space-x-6">
          <a href="#" className="hover:text-underworld-accent transition-colors">Home</a>
          <a href="#" className="hover:text-underworld-accent transition-colors">Characters</a>
          <a href="#" className="hover:text-underworld-accent transition-colors">Realms</a>
          <a href="#" className="hover:text-underworld-accent transition-colors">Powers</a>
        </nav>
        
        <div className="flex space-x-4">
          <button className="px-4 py-2 border border-underworld-accent text-underworld-accent rounded-md hover:bg-underworld-accent/20 transition-all">
            Sign In
          </button>
          <button className="md:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
