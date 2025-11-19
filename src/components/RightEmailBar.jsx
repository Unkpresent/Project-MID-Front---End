import { useEffect, useState } from "react";

const RightEmailBar = () => {
  const [email, setEmail] = useState("");

  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
      .then((data) => {
        setEmail(data.contact.email); // Ambil email dari db.json
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="hidden md:flex flex-col fixed right-10 bottom-0 items-center gap-6 z-50">
      <a
        href={`mailto:${email}`}
        className="text-[#8892b0] hover:text-[#64ffda] transition vertical-email"
        style={{ writingMode: "vertical-rl", letterSpacing: "0.1em" }}
      >
        {email}
      </a>

      {/* Garis */}
      <div className="w-[1px] h-28 bg-[#8892b0] mt-4"></div>
    </div>
  );
};

export default RightEmailBar;
