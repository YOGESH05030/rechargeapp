import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import ImageIcon from './ImageIcon'

// Import custom icon images
import mobileRechargeIcon from '../assets/images/recharge-icon.svg'

const Footer = () => {
  const { theme } = useTheme()

  return (
    <footer className={`bg-gradient-to-r ${theme.card} backdrop-blur-2xl border-t ${theme.border} mt-auto`}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative">
                <div className={`p-3 bg-gradient-to-r ${theme.accent} rounded-2xl shadow-lg`}>
                  <ImageIcon src={mobileRechargeIcon} alt="QuickTopUp" className="h-8 w-8" />
                </div>
                <div className={`absolute -inset-1 bg-gradient-to-r ${theme.accent} rounded-2xl blur opacity-30`}></div>
              </div>
              <div>
                <span className={`text-2xl font-black bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent`}>
                  QuickTopUp
                </span>
                <p className={`${theme.text} text-sm font-bold -mt-1`}>Lightning Fast Recharge</p>
              </div>
            </div>
            <p className={`${theme.text} mb-6 max-w-md`}>
              India's fastest mobile recharge platform. Instant recharges, best plans, and unbeatable convenience for all major network providers.
            </p>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className={`${theme.text} hover:text-white transition-colors`}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/plans" className={`${theme.text} hover:text-white transition-colors`}>
                  All Plans
                </Link>
              </li>
              <li>
                <Link to="/about" className={`${theme.text} hover:text-white transition-colors`}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/login" className={`${theme.text} hover:text-white transition-colors`}>
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className={`${theme.text} hover:text-white transition-colors`}>
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className={`${theme.text}`}>
                📧 support@quicktopup.com
              </li>
              <li className={`${theme.text}`}>
                📞 +91 98765 43210
              </li>
              <li className={`${theme.text}`}>
                📍 Mumbai, Maharashtra, India
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className={`border-t ${theme.border} mt-8 pt-8 flex flex-col md:flex-row justify-between items-center`}>
          <p className={`${theme.text} text-sm`}>
            © 2024 QuickTopUp. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className={`${theme.text} hover:text-white text-sm transition-colors`}>
              Privacy Policy
            </a>
            <a href="#" className={`${theme.text} hover:text-white text-sm transition-colors`}>
              Terms of Service
            </a>
            <a href="#" className={`${theme.text} hover:text-white text-sm transition-colors`}>
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer