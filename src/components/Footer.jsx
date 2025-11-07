import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-10 pb-6 mt-10">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 border-b border-gray-700 pb-8">
        {/* Get to Know Us */}
        <div>
          <h2 className="text-white font-bold mb-4">Get to Know Us</h2>
          <ul className="space-y-2 text-sm">

            <Link to={`/about`}><a href="#" className="hover:underline">About v mart</a></Link>
            <Link to={`/career`}><a href="#" className="hover:underline">Careerst</a></Link>
            <Link to={`/press-release`}><a href="#" className="hover:underline">Press Releases</a></Link>
            <Link to={`/about`}><a href="#" className="hover:underline">v mart Science</a></Link>
   
          </ul>
        </div>

        {/* Connect with Us */}
        <div>
          <h2 className="text-white font-bold mb-4">Connect with Us</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2 hover:text-white cursor-pointer"><FaFacebookF /> Facebook</li>
            <li className="flex items-center gap-2 hover:text-white cursor-pointer"><FaTwitter /> Twitter</li>
            <li className="flex items-center gap-2 hover:text-white cursor-pointer"><FaInstagram /> Instagram</li>
          </ul>
        </div>

        {/* Make Money with Us */}
        {/* <div>
          <h2 className="text-white font-bold mb-4">Make Money with Us</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Sell on v mart</a></li>
            <li><a href="#" className="hover:underline">Sell under v mart  Accelerator</a></li>
            <li><a href="#" className="hover:underline">Protect and Build Your Brand</a></li>
            <li><a href="#" className="hover:underline">v mart Global Selling</a></li>
            <li><a href="#" className="hover:underline">Supply to v mart</a></li>
            <li><a href="#" className="hover:underline">Become an Affiliate</a></li>
            <li><a href="#" className="hover:underline">Fulfilment by v mart</a></li>
            <li><a href="#" className="hover:underline">Advertise Your Products</a></li>
            <li><a href="#" className="hover:underline">v mart Pay on Merchants</a></li>
          </ul>
        </div> */}

        {/* Let Us Help You */}
        <div>
          <h2 className="text-white font-bold mb-4">Let Us Help You</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Your Account</a></li>
            <li><a href="#" className="hover:underline">Returns Centre</a></li>
            <li><a href="#" className="hover:underline">Recalls and Product Safety Alerts</a></li>
            <li><a href="#" className="hover:underline">100% Purchase Protection</a></li>
            <li><a href="#" className="hover:underline">v mart App Download</a></li>
            <li><a href="#" className="hover:underline">Help</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400 mt-6 px-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <select className="bg-gray-800 border border-gray-700 text-gray-300 px-2 py-1 rounded text-sm">
            <option>English</option>
          </select>
          <span>India</span>
        </div>
        <p className="mt-3 sm:mt-0">© {new Date().getFullYear()} v mart — All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
