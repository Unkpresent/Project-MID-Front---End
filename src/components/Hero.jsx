import { useEffect, useState } from "react";

const Hero = () => {
  const [heroData, setHeroData] = useState(null);

  useEffect(() => {
    fetch("/db.json")
      .then((response) => response.json())
      .then((data) => {
        setHeroData(data.hero); // ambil bagian hero dari db.json
      })
      .catch((error) => console.log("Error loading data:", error));
  }, []);

  if (!heroData) return <p className="text-white">Loading...</p>;

  return (
    <section className="w-full min-h-screen bg-[#0a192f] flex items-center px-10 md:px-32 py-20">
      <div className="flex flex-col md:flex-row items-center md:items-start justify-between w-full gap-16">

        {/* TEXT CONTENT */}
        <div className="max-w-xl">
          <p className="text-[#64ffda] text-lg mb-3">Hi, my name is</p>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-200 mb-3">
            {heroData.name}
          </h1>

          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-500 mb-6">
            {heroData.title}
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed">
            {heroData.description}
          </p>
        </div>

        {/* IMAGE */}
        <img
          src={heroData.photo}
          alt="Profile"
          className="w-52 h-52 md:w-64 md:h-64 rounded-full object-cover border-4 border-[#64ffda] shadow-lg"
        />

      </div>
    </section>
  );
};

export default Hero;
