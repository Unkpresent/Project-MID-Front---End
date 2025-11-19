const Header = () => {
  return (
    <header className="w-full bg-[#0a192f] fixed top-0 left-0 z-50">
      <nav className="max-w-6xl mx-auto flex justify-between items-center py-6 px-6">
        
        {/* LOGO */}
        <div className="flex items-center">
          <div >
            
          </div>
        </div>

        {/* MENU */}
        <ul className="hidden md:flex items-center space-x-10 text-sm">
          <li>
            <button
                onClick={() => {
                const el = document.getElementById("about");
                if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-[#ccd6f6] hover:text-[#64ffda] transition"
            >
                About
            </button>
            </li>



          {/* RESUME BUTTON */}
          <li>
            <a
              href="#"
              className="border border-[#64ffda] text-[#64ffda] px-4 py-2 rounded-md hover:bg-[#133040] transition"
            >
              Resume
            </a>
          </li>
        </ul>

      </nav>
    </header>
  );
};

export default Header;

