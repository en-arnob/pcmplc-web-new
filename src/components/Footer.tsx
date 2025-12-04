import { Link } from "react-router";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">
              Premier Cemenr Mills PLC
            </h3>
            <p className="text-sm leading-relaxed">
              Excellence in Manufacturing.
            </p>
          </div>

          <div>
            <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-lg font-bold mb-4">Contact</h3>
            <div className="space-y-2 text-sm">
              <p>TK BHABAN (12TH FLOOR) 13 KARWAN BAZAR, DHAKA-1207</p>
              <p>info@premiercement.com</p>
              <p> +880 2 55012191~8</p>
              <p> +880 2 55012088~9</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm">
          <p>
            &copy; {currentYear} Premier Cement Mills PLC. All rights reserved.
            Developed and maintained by Premier Cement IT Dept.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
