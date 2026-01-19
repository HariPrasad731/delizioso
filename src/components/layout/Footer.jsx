import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#2B1A0E] text-[#EDE6DF] pt-24 pb-10">
      <div className="max-w-[1240px] mx-auto px-6">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
                D
              </div>
              <span className="text-xl font-semibold">Delizioso</span>
            </div>

            <p className="text-sm text-[#CFC3B8] leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Facilisis ultricies at eleifend proin.
            </p>

            <div className="flex gap-4">
              <span className="w-9 h-9 rounded-full bg-[#3A2617] flex items-center justify-center hover:bg-orange-500 cursor-pointer transition">
                <FaFacebookF size={14} />
              </span>
              <span className="w-9 h-9 rounded-full bg-[#3A2617] flex items-center justify-center hover:bg-orange-500 cursor-pointer transition">
                <FaTwitter size={14} />
              </span>
              <span className="w-9 h-9 rounded-full bg-[#3A2617] flex items-center justify-center hover:bg-orange-500 cursor-pointer transition">
                <FaInstagram size={14} />
              </span>
            </div>
          </div>

          {/* Page */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Page</h4>
            <ul className="space-y-4 text-sm text-[#CFC3B8]">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">Menu</li>
              <li className="hover:text-white cursor-pointer">Order online</li>
              <li className="hover:text-white cursor-pointer">Catering</li>
              <li className="hover:text-white cursor-pointer">Reservation</li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Information</h4>
            <ul className="space-y-4 text-sm text-[#CFC3B8]">
              <li className="hover:text-white cursor-pointer">About us</li>
              <li className="hover:text-white cursor-pointer">Testimonial</li>
              <li className="hover:text-white cursor-pointer">Event</li>
            </ul>
          </div>

          {/* Get in touch */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Get in touch</h4>
            <ul className="space-y-4 text-sm text-[#CFC3B8]">
              <li>📍 3247 Johnson Ave, Bronx, NY 10463</li>
              <li>📞 +1 234 567 890</li>
              <li>✉️ info@delizioso.com</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#3A2617] mt-20 pt-6 text-center text-xs text-[#CFC3B8]">
          © 2024 Delizioso. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
