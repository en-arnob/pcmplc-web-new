import { NavLink, Link } from "react-router";
import { useState } from "react";
import Logo from "../assets/logo.png";

interface SubMenuItem {
  name: string;
  path: string;
}

interface NavItem {
  name: string;
  path?: string;
  submenu?: SubMenuItem[];
}

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(
    null
  );

  const navItems: NavItem[] = [
    { name: "Home", path: "/" },
    {
      name: "About Us",
      submenu: [
        { name: "History", path: "/about/history" },
        { name: "Vision & Mission", path: "/about/vision-mission" },
        { name: "Awards", path: "/about/awards" },
        { name: "Logistics", path: "/about/logistics" },
        { name: "Board of Directors", path: "/about/board-of-directors" },
        { name: "Committees", path: "/about/committees" },
        { name: "Production Process", path: "/about/production-process" },
      ],
    },
    {
      name: "Products",
      submenu: [
        { name: "PCC BM", path: "/products/pcc-bm" },
        { name: "PCC AM", path: "/products/pcc-am" },
        { name: "OPC", path: "/products/opc" },
        { name: "PPC", path: "/products/ppc" },
      ],
    },
    { name: "Quality", path: "/quality" },
    { name: "Investor", path: "/investor" },
    { name: "News", path: "/news" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            <img src={Logo} alt="Logo" className="w-32 h-10" />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.submenu && setOpenDropdown(item.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {item.path ? (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `text-md font-medium px-3 py-1 rounded-md transition ${
                        isActive
                          ? "bg-red-600 text-white"
                          : "text-gray-800 hover:bg-red-100 hover:text-red-700"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                ) : (
                  <button
                    className={`text-md font-medium px-3 py-2 rounded-md transition flex items-center gap-1 ${
                      openDropdown === item.name
                        ? "bg-red-100 text-red-700"
                        : "text-gray-800 hover:bg-red-100 hover:text-red-700"
                    }`}
                  >
                    {item.name}
                    <svg
                      className={`w-4 h-4 transition-transform ${
                        openDropdown === item.name ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                )}

                {/* Desktop Dropdown */}
                {item.submenu && openDropdown === item.name && (
                  <div className="absolute left-0 top-full pt-2 w-56 z-50">
                    <div className="bg-white rounded-md shadow-lg py-2 border border-gray-100">
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.path}
                          className="block px-4 py-2 text-md text-gray-700 hover:bg-red-50 hover:text-red-700 transition"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-red-600 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <div key={item.name}>
                {item.path ? (
                  <NavLink
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-2 rounded-md text-base font-medium ${
                        isActive
                          ? "bg-red-600 text-white"
                          : "text-gray-700 hover:bg-red-100 hover:text-red-600"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                ) : (
                  <>
                    <button
                      onClick={() =>
                        setMobileOpenDropdown(
                          mobileOpenDropdown === item.name ? null : item.name
                        )
                      }
                      className="w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-red-100 hover:text-red-600"
                    >
                      {item.name}
                      <svg
                        className={`w-5 h-5 transition-transform ${
                          mobileOpenDropdown === item.name ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    {/* Mobile Submenu */}
                    {item.submenu && mobileOpenDropdown === item.name && (
                      <div className="ml-4 mt-1 space-y-1">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.name}
                            to={subItem.path}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block px-3 py-2 rounded-md text-md text-gray-600 hover:bg-red-50 hover:text-red-700"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
