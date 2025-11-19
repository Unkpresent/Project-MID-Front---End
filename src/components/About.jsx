import { useEffect, useRef, useState } from "react";

const About = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Intersection Observer untuk animasi saat scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`
        w-full bg-[#0a192f] text-gray-300 max-w-4xl mx-auto px-6 py-32
        transition-all duration-[900ms] ease-out
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
      `}
    >
      {/* Title */}
      <h2 className="text-3xl font-bold flex items-center gap-3">
        <span className="text-[#64ffda] text-xl"></span> About Me
        <span className="flex-grow h-[1px] bg-gray-700"></span>
      </h2>

      {/* Description */}
      <div className="mt-8 space-y-6 leading-relaxed text-gray-400">
        <p>
          Hello! I'm Otniel, a Front-End Development student who enjoys building
          digital experiences for the web. I love developing intuitive,
          responsive, and clean user interfaces using modern technologies.
        </p>

        <p>
          I’m currently studying under <span className="text-[#64ffda]">Sir Stenly Adam</span>,
          focusing on expanding my front-end skills and learning how to create
          meaningful and functional web applications.
        </p>

        <p>Here are a few technologies I've been working with recently:</p>
      </div>

      {/* Tech List */}
      <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
        <li className="flex items-center gap-2">
          <span className="text-[#64ffda]">▹</span> JavaScript (ES6+)
        </li>
        <li className="flex items-center gap-2">
          <span className="text-[#64ffda]">▹</span> HTML & CSS
        </li>
        <li className="flex items-center gap-2">
          <span className="text-[#64ffda]">▹</span> React
        </li>
        <li className="flex items-center gap-2">
          <span className="text-[#64ffda]">▹</span> Tailwind CSS
        </li>
        <li className="flex items-center gap-2">
          <span className="text-[#64ffda]">▹</span> Node.js (basic)
        </li>
        <li className="flex items-center gap-2">
          <span className="text-[#64ffda]">▹</span> Git & GitHub
        </li>
      </ul>
    </section>
  );
};

export default About;
