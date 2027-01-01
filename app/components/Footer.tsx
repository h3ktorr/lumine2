
import {
  FaXTwitter,
  FaFacebook,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="mx-auto mt-12 grid w-[90vw] grid-cols-2 gap-x-4 gap-y-6 bg-[#221C1C] p-4 font-Itim text-white sm:p-6 md:grid-cols-3 md:gap-4 lg:p-10 xl:gap-16">

      {/* Shop links */}
      <div className="flex w-full flex-col items-center">
        <h2 className="font-Irish text-xl md:text-2xl">Shop</h2>

        <ul className="mt-3 space-y-1 text-center text-base sm:text-lg lg:text-xl">
          <li>Outerwears</li>
          <li>Tops</li>
          <li>Bottom</li>
          <li>Footwears</li>
          <li>Accessories</li>
        </ul>
      </div>

      {/* Lumine links */}
      <div className="flex w-full flex-col items-center">
        <h2 className="font-Irish text-xl md:text-2xl">Lumine</h2>

        <ul className="mt-3 space-y-1 text-center text-base sm:text-lg lg:text-xl">
          <li>About Us</li>
          <li>Become a Retailer</li>
          <li>Contact Us</li>
          <li>Blog</li>
          <li>Terms & Conditions</li>
        </ul>
      </div>

      {/* Social links */}
      <div className="col-span-2 flex w-full flex-col items-center md:col-span-1">
        <h2 className="font-Irish text-xl md:text-2xl">
          Follow us At
        </h2>

        <div className="mt-4 flex items-center justify-center gap-5 sm:gap-6">
          <FaXTwitter className="h-5 w-5 transition-transform duration-300 hover:scale-110 md:h-6 md:w-6" />
          <FaFacebook className="h-5 w-5 transition-transform duration-300 hover:scale-110 md:h-6 md:w-6" />
          <FaInstagram className="h-5 w-5 transition-transform duration-300 hover:scale-110 md:h-6 md:w-6" />
          <FaTiktok className="h-5 w-5 transition-transform duration-300 hover:scale-110 md:h-6 md:w-6" />
        </div>
      </div>

    </footer>
  );
};

export default Footer;
