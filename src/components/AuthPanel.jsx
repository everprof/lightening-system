import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  UserRound,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";

import everprofLogo from "../assets/everprofLogo.png";
import "./AuthPanel.css";

const itemVariants = {
  hidden: { opacity: 0, y: 11 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
};

function getPasswordStrength(password) {
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];

  return checks.filter(Boolean).length;
}

function AuthPanel() {
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isLogin = mode === "login";
  const isRegister = mode === "register";
  const isForgot = mode === "forgot";
  const passwordStrength = useMemo(
    () => getPasswordStrength(password),
    [password],
  );

  const clearFeedback = () => {
    setErrors({});
    setNotice(null);
  };

  const changeMode = (nextMode) => {
    setIsSubmitting(false);
    setMode(nextMode);
    setShowPassword(false);
    setShowConfirmPassword(false);
    clearFeedback();
  };

  const validate = () => {
    const nextErrors = {};
    const cleanEmail = email.trim();

    if (!cleanEmail) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (isRegister && !fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }

    if (!isForgot && !password) {
      nextErrors.password = "Please enter your password.";
    } else if (isRegister && password.length < 8) {
      nextErrors.password = "Use at least 8 characters for your password.";
    }

    if (isRegister && password && password !== confirmPassword) {
      nextErrors.confirmPassword = "Your passwords do not match.";
    } else if (isRegister && !confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setNotice(null);
    if (!validate()) return;

    setIsSubmitting(true);

    // This short client-side state demonstrates the submission experience.
    // It does not pretend to authenticate or send a real recovery email.
    setTimeout(() => {
      setIsSubmitting(false);

      if (isForgot) {
        setNotice({
          type: "info",
          message:
            "Your email address passed validation. Password reset emails will be available after the backend and email service are connected.",
        });
        return;
      }

      setNotice({
        type: "info",
        message:
          "Your details passed validation. Account sign in and registration will be available after backend integration.",
      });
    }, 650);
  };

  const handleFieldChange = (setter, field) => (event) => {
    setter(event.target.value);
    setErrors((current) => ({ ...current, [field]: undefined }));
    setNotice(null);
  };

  const strengthLabel = ["", "Very weak", "Weak", "Fair", "Good", "Strong"];

  return (
    <section className="authPanel">
      <motion.div
        className="authBrand"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <motion.div
          className="brandSymbol"
          whileHover={{ scale: 1.055, rotate: 3 }}
          transition={{ type: "spring", stiffness: 360, damping: 18 }}
        >
          <img
            src={everprofLogo}
            alt="Everprof Computer World logo"
            className="brandLogo"
          />
        </motion.div>
        <div>
          <strong>EVERPROF</strong>
          <span>COMPUTER WORLD</span>
        </div>
      </motion.div>

      {!isForgot && (
        <div className="authTabs">
          <motion.button
            type="button"
            className={isLogin ? "authTab active" : "authTab"}
            onClick={() => changeMode("login")}
            disabled={isSubmitting}
            whileTap={{ scale: 0.975 }}
          >
            {isLogin && (
              <motion.span
                className="authTabIndicator"
                layoutId="everprofAuthTabIndicator"
                transition={{ type: "spring", stiffness: 360, damping: 34, mass: 0.9 }}
              />
            )}
            <span className="authTabLabel">Sign In</span>
          </motion.button>
          <motion.button
            type="button"
            className={!isLogin ? "authTab active" : "authTab"}
            onClick={() => changeMode("register")}
            disabled={isSubmitting}
            whileTap={{ scale: 0.975 }}
          >
            {!isLogin && (
              <motion.span
                className="authTabIndicator"
                layoutId="everprofAuthTabIndicator"
                transition={{ type: "spring", stiffness: 360, damping: 34, mass: 0.9 }}
              />
            )}
            <span className="authTabLabel">Create Account</span>
          </motion.button>
        </div>
      )}

      <div className="authContentStack">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={mode}
            className="authModeContent"
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            variants={{
              visible: {
                opacity: 1,
                y: 0,
                transition: { staggerChildren: 0.055, delayChildren: 0.025, duration: 0.34 },
              },
              hidden: {
                opacity: 0,
                y: -6,
                transition: { staggerChildren: 0.025, staggerDirection: -1, duration: 0.22 },
              },
            }}
          >
            <div className="authHeading">
              <span className="authEyebrow">
                {isForgot ? "ACCOUNT RECOVERY" : isLogin ? "WELCOME BACK" : "GET STARTED"}
              </span>
              <h2>
                {isForgot
                  ? "Reset your password"
                  : isLogin
                    ? "Sign in to your account"
                    : "Create your account"}
              </h2>
              <p>
                {isForgot
                  ? "Enter the email address associated with your account."
                  : isLogin
                    ? "Enter your details to continue your journey with us."
                    : "Join us and discover new possibilities with Everprof."}
              </p>
            </div>

            <form className="authForm" onSubmit={handleSubmit} noValidate>
              {isRegister && (
                <motion.div className="formGroup" variants={itemVariants}>
                  <label htmlFor="fullName">Full Name</label>
                  <div className={`inputWrapper ${errors.fullName ? "hasError" : ""}`}>
                    <UserRound size={18} />
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      value={fullName}
                      onChange={handleFieldChange(setFullName, "fullName")}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? "fullNameError" : undefined}
                    />
                  </div>
                  {errors.fullName && <p className="fieldError" id="fullNameError">{errors.fullName}</p>}
                </motion.div>
              )}

              <motion.div className="formGroup" variants={itemVariants}>
                <label htmlFor="email">Email Address</label>
                <div className={`inputWrapper ${errors.email ? "hasError" : ""}`}>
                  <Mail size={18} />
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    value={email}
                    onChange={handleFieldChange(setEmail, "email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "emailError" : undefined}
                  />
                </div>
                {errors.email && <p className="fieldError" id="emailError">{errors.email}</p>}
              </motion.div>

              {!isForgot && (
                <motion.div className="formGroup" variants={itemVariants}>
                  <label htmlFor="password">Password</label>
                  <div className={`inputWrapper ${errors.password ? "hasError" : ""}`}>
                    <LockKeyhole size={18} />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      autoComplete={isLogin ? "current-password" : "new-password"}
                      value={password}
                      onChange={handleFieldChange(setPassword, "password")}
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={errors.password ? "passwordError" : undefined}
                    />
                    <button
                      type="button"
                      className="passwordToggle"
                      onClick={() => setShowPassword((value) => !value)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.password && <p className="fieldError" id="passwordError">{errors.password}</p>}

                  {isRegister && password.length > 0 && (
                    <div className="passwordStrength" aria-live="polite">
                      <div className="strengthBars">
                        {[1, 2, 3, 4, 5].map((level) => (
                          <span key={level} className={passwordStrength >= level ? `strengthFill strengthLevel${passwordStrength}` : ""} />
                        ))}
                      </div>
                      <span>{strengthLabel[passwordStrength]}</span>
                    </div>
                  )}
                </motion.div>
              )}

              {isRegister && (
                <motion.div className="formGroup" variants={itemVariants}>
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <div className={`inputWrapper ${errors.confirmPassword ? "hasError" : ""}`}>
                    <ShieldCheck size={18} />
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Re enter your password"
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={handleFieldChange(setConfirmPassword, "confirmPassword")}
                      aria-invalid={Boolean(errors.confirmPassword)}
                      aria-describedby={errors.confirmPassword ? "confirmPasswordError" : undefined}
                    />
                    <button
                      type="button"
                      className="passwordToggle"
                      onClick={() => setShowConfirmPassword((value) => !value)}
                      aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="fieldError" id="confirmPasswordError">{errors.confirmPassword}</p>}
                </motion.div>
              )}

              {isLogin && (
                <div className="formOptions">
                  <label className="rememberOption">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(event) => setRememberMe(event.target.checked)}
                    />
                    <span>Remember me</span>
                  </label>
                  <button
                    type="button"
                    className="forgotButton"
                    onClick={() => changeMode("forgot")}
                    disabled={isSubmitting}
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {notice && (
                <div className={`formNotice ${notice.type}`} role="status">
                  {notice.type === "success" ? <CheckCircle2 size={17} /> : <AlertCircle size={17} />}
                  <span>{notice.message}</span>
                </div>
              )}

              <motion.button
                type="submit"
                className="authSubmit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                whileHover={!isSubmitting ? { y: -2, scale: 1.008 } : undefined}
                whileTap={!isSubmitting ? { scale: 0.98 } : undefined}
              >
                <span>
                  {isSubmitting
                    ? "Checking details..."
                    : isForgot
                      ? "Continue"
                      : isLogin
                        ? "Sign In"
                        : "Create Account"}
                </span>
                {isSubmitting ? (
                  <LoaderCircle size={18} className="submitSpinner" />
                ) : (
                  <ArrowRight size={19} />
                )}
              </motion.button>
            </form>

            {isForgot && (
              <button type="button" className="backToLogin" onClick={() => changeMode("login")}>
                <ArrowLeft size={15} /> Back to sign in
              </button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="authCopyright">
        © {new Date().getFullYear()} Everprof Computer World
      </div>
    </section>
  );
}

export default AuthPanel;
