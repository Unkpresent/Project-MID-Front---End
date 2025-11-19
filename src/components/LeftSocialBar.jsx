import { useEffect, useState } from "react";
import { FaGithub, FaInstagram, FaTwitter } from "react-icons/fa";

const LeftSocialBar = () => {
  const [socials, setSocials] = useState([]);

  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
      .then((data) => setSocials(data.socials))
      .catch((err) => console.log(err));
  }, []);

  const getIcon = (name) => {
    switch (name) {
      case "GitHub":
        return <FaGithub size={22} />;
      case "Instagram":
        return <FaInstagram size={22} />;
      case "Twitter":
        return <FaTwitter size={22} />;
      default:
        return null;
    }
  };

  return (
    <div className="hidden md:flex flex-col fixed left-10 bottom-0 items-center gap-6 z-50">
      
      {socials.map((social) => (
        <a
          key={social.id}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#8892b0] hover:text-[#64ffda] transition"
        >
          {getIcon(social.name)}
        </a>
      ))}

      <div className="w-[1px] h-28 bg-[#8892b0] mt-4"></div>
    </div>
  );
};

export default LeftSocialBar;
