import { useState, useRef } from "react";
import Modal from "react-modal";
import { useAuth } from "../contexts/AuthContext";
import { validateLoginForm, validateRegisterForm } from "../utils/validate";

Modal.setAppElement("#root");

const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [validationErrors, setValidationErrors] = useState({});

  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();

  const { login, register, loading, error, clearError } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = emailRef.current.value.trim();
    const password = passwordRef.current.value;

    if (isLogin) {
      const validation = validateLoginForm(email, password);

      if (!validation.isValid) {
        setValidationErrors(validation.errors);
        return;
      }

      setValidationErrors({});

      const result = await login(email, password);
      if (result.success) {
        onClose();
        resetForm();
      }
    } else {
      const name = nameRef.current.value.trim();
      const confirmPassword = confirmPasswordRef.current.value;

      const validation = validateRegisterForm(
        name,
        email,
        password,
        confirmPassword,
      );

      if (!validation.isValid) {
        setValidationErrors(validation.errors);
        return;
      }

      setValidationErrors({});

      const result = await register(email, password, name);
      if (result.success) {
        onClose();
        resetForm();
      }
    }
  };

  const resetForm = () => {
    if (nameRef.current) nameRef.current.value = "";
    if (emailRef.current) emailRef.current.value = "";
    if (passwordRef.current) passwordRef.current.value = "";
    if (confirmPasswordRef.current) confirmPasswordRef.current.value = "";

    setValidationErrors({});
    clearError();
  };

  const handleClose = () => {
    if (loading) return;
    onClose();
    resetForm();
    setIsLogin(true);
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    resetForm();
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={loading ? undefined : handleClose}
      className="w-full max-w-md bg-white rounded-2xl shadow-2xl outline-none p-6 sm:p-8 relative animate-fadeIn"
      overlayClassName="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center px-4"
    >
      <button
        onClick={handleClose}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors"
      >
        ✕
      </button>

      <div className="mb-6 flex justify-center">
        <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center overflow-hidden shadow-md">
          <img
            src="https://statics.olx.in/external/base/img/loginEntryPointPost.webp"
            alt="OLX Guitar"
            className="w-10 h-10 object-contain"
          />
        </div>
      </div>

      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 text-center">
        {isLogin ? "Welcome back!" : "Join OLX"}
      </h2>
      <p className="text-gray-500 text-center mb-6">
        {isLogin ? "Sign in to your account" : "Create your account"}
      </p>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div>
            <input
              ref={nameRef}
              type="text"
              placeholder="Full Name"
              required
              className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none ${
                validationErrors.name
                  ? "border-red-500 focus:border-red-600"
                  : "border-gray-300 focus:border-blue-600"
              }`}
            />
            {validationErrors.name && (
              <p className="text-red-500 text-xs mt-1">
                {validationErrors.name}
              </p>
            )}
          </div>
        )}

        <div>
          <input
            ref={emailRef}
            type="email"
            placeholder="Email Address"
            required
            className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none ${
              validationErrors.email
                ? "border-red-500 focus:border-red-600"
                : "border-gray-300 focus:border-blue-600"
            }`}
          />
          {validationErrors.email && (
            <p className="text-red-500 text-xs mt-1">
              {validationErrors.email}
            </p>
          )}
        </div>

        <div>
          <input
            ref={passwordRef}
            type="password"
            placeholder="Password"
            required
            minLength="6"
            className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none ${
              validationErrors.password
                ? "border-red-500 focus:border-red-600"
                : "border-gray-300 focus:border-blue-600"
            }`}
          />
          {validationErrors.password && (
            <p className="text-red-500 text-xs mt-1">
              {validationErrors.password}
            </p>
          )}
        </div>

        {!isLogin && (
          <div>
            <input
              ref={confirmPasswordRef}
              type="password"
              placeholder="Confirm Password"
              required
              minLength="6"
              className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none ${
                validationErrors.confirmPassword
                  ? "border-red-500 focus:border-red-600"
                  : "border-gray-300 focus:border-blue-600"
              }`}
            />
            {validationErrors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">
                {validationErrors.confirmPassword}
              </p>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
        >
          {loading ? (
            <>
              <svg
                className="animate-spin w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              {isLogin ? "Signing in..." : "Creating account..."}
            </>
          ) : (
            <>{isLogin ? "Sign In" : "Create Account"}</>
          )}
        </button>
      </form>

      <p className="text-sm text-gray-600 text-center mt-6">
        {isLogin ? "Don't have an account? " : "Already have an account? "}
        <button
          type="button"
          onClick={toggleMode}
          className="text-blue-600 hover:text-blue-800 font-semibold"
        >
          {isLogin ? "Sign up" : "Sign in"}
        </button>
      </p>

      <p className="text-xs text-gray-500 text-center mt-4">
        All your personal details are safe with us.
        <br />
        <span className="text-blue-600">OLX Terms and Conditions</span> &{" "}
        <span className="text-blue-600">Privacy Policy</span>
      </p>
    </Modal>
  );
};

export default AuthModal;
