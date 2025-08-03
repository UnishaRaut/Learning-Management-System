import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const searchHandler = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== "") {
      navigate(`/course/search?query=${searchQuery}`);
    }
    setSearchQuery("");
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 px-4 text-center">
      {/* Simplified animated background */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative max-w-4xl mx-auto pt-8">
        <h1 className="text-white text-3xl md:text-4xl font-bold mb-3 leading-tight">
          Unlock Your <span className="text-yellow-300">Potential</span> With Expert Courses
        </h1>
        
        <p className="text-gray-100 dark:text-gray-300 text-base mb-4 max-w-xl mx-auto">
          Learn new skills with courses tailored to your goals.
        </p>

        <form 
          onSubmit={searchHandler} 
          className="flex items-center bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden max-w-2xl mx-auto mb-4 border border-white/20"
        >
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="What do you want to learn today?"
            className="flex-grow border-none bg-transparent focus-visible:ring-0 px-4 py-2 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 text-sm h-auto"
          />
          <Button 
            type="submit" 
            className="bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-800 text-white px-4 py-2 text-sm h-auto rounded-none"
          >
            Search
          </Button>
        </form>

        <div className="flex justify-center gap-3 mb-4">
          <Button 
            onClick={() => navigate(`/course/search?query`)} 
            className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-4 py-2 text-sm backdrop-blur-sm"
          >
            Explore Courses
          </Button>
        </div>

        {/* Compact trust indicators */}
        <div className="mt-6 flex flex-col items-center">
          <div className="flex -space-x-2 mb-1">
            {[1, 2, 3].map((i) => (
              <img 
                key={i}
                src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'women' : 'men'}/${i}.jpg`}
                alt="User"
                className="w-6 h-6 rounded-full border-2 border-white"
              />
            ))}
          </div>
          <p className="text-white/80 text-xs">
            Trusted by 1000+ learners 
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;