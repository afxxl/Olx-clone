import { useState } from "react";
import SearchSection from "./SearchSection";
import AuthModal from "./AuthModal";
import { useAuth } from "../contexts/AuthContext";
import { Logo_Url } from "../utils/constants";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <>
      <header className="bg-slate-100 border-b-2 border-teal-800 px-4 py-2">
        <div className="max-w-full mx-auto flex items-center justify-between">
          <div className="flex-shrink-0">
            <img src={Logo_Url} alt="OLX" className="h-9 w-auto" />
          </div>

          <SearchSection />

          <div className="flex items-center gap-4 flex-shrink-0">
            <div className="hidden lg:flex items-center gap-1 cursor-pointer">
              <span className="text-sm font-semibold text-gray-800">
                ENGLISH
              </span>
              <svg
                className="w-4 h-4 text-gray-600"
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
            </div>

            {/* Auth Section */}
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate("/my-ads")}
                  className="text-gray-800 font-bold text-base lg:text-lg hover:text-gray-600 underline"
                >
                  My Ads
                </button>
                <span className="text-sm text-gray-700">
                  Hi, {user?.displayName || user?.email}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-gray-800 font-bold text-base lg:text-lg hover:text-gray-600 underline"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="text-gray-800 font-bold text-base lg:text-lg hover:text-gray-600 underline"
              >
                Login
              </button>
            )}

            <button
              className="bg-white border-4 border-yellow-400 text-gray-800 px-3 lg:px-6 py-2 rounded-full font-bold text-sm lg:text-lg shadow-md hover:shadow-lg transition-shadow flex items-center gap-1 lg:gap-2"
              onClick={() => navigate("/post-ad")}
            >
              <span className="text-sm lg:text-lg font-bold">+</span>
              <span>SELL</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg
                className="w-6 h-6 text-gray-800"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Search */}
      <div className="md:hidden bg-slate-50 border-b border-gray-300 px-4 py-3">
        <SearchSection isMobile={true} />
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-300 px-4 py-3">
          <div className="flex flex-col gap-3">
            <button className="text-left text-gray-800 font-semibold">
              ENGLISH
            </button>
            <button className="text-left text-gray-800 font-semibold">
              Help & Support
            </button>
          </div>
        </div>
      )}

      <AuthModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </>
  );
};

export default Header;
