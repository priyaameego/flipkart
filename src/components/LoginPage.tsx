import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  ShoppingBag, 
  Search, 
  ArrowLeft, 
  ShieldCheck, 
  Check, 
  Clock
} from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (userData: { name: string; phone: string }) => void;
  onContinueAsGuest: () => void;
  cartCount: number;
  wishlistCount: number;
  hideHeader?: boolean;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  onContinueAsGuest,
  cartCount,
  wishlistCount,
  hideHeader = false
}) => {
  // Mode: 'mobile' | 'otp'
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
  const [mobileNumber, setMobileNumber] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [resendTimer, setResendTimer] = useState(28);
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const otpInputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  // Countdown timer for OTP
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (step === 'otp' && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, resendTimer]);

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 10);
    setMobileNumber(val);
    setErrorMessage('');
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobileNumber.length !== 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number');
      return;
    }
    if (!agreed) {
      setErrorMessage('Please accept the Terms of Use & Privacy Policy');
      return;
    }
    setStep('otp');
    setResendTimer(28);
    // Autofill demo code for seamless immediate testing
    setTimeout(() => {
      setOtpDigits(['1', '2', '3', '4']);
    }, 500);
  };

  const handleOtpChange = (index: number, val: string) => {
    const digit = val.replace(/\D/g, '').slice(-1);
    const newOtp = [...otpDigits];
    newOtp[index] = digit;
    setOtpDigits(newOtp);

    // Auto-advance
    if (digit && index < 3) {
      otpInputRefs[index + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputRefs[index - 1].current?.focus();
    }
  };

  const handleVerifyOtp = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onLoginSuccess({
        name: 'Priya Sharma',
        phone: mobileNumber || '9876543210'
      });
    }, 600);
  };

  const isMobileValid = mobileNumber.length === 10 && agreed;

  return (
    <div className="min-h-screen bg-[#fdf0f2] flex flex-col font-sans select-none text-gray-800">
      
      {/* 1. Top Navbar Matching Main Marketplace Navbar Exactly */}
      {!hideHeader && (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-2xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
            
            {/* Logo & Category Links */}
            <div className="flex items-center gap-6 lg:gap-8">
              {/* Brand Logo - EXACT SAME AS MAIN NAVBAR */}
              <div 
                onClick={onContinueAsGuest}
                className="flex items-center gap-2 cursor-pointer group"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded bg-[#2874f0] flex items-center justify-center text-white font-black italic text-base sm:text-lg shadow-sm">
                  T
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-lg sm:text-xl font-black italic tracking-tight font-sans text-[#2874f0]">
                    TrendKart
                  </span>
                  <div className="flex items-center gap-1 text-[10px] italic font-semibold text-gray-500">
                    <span>Explore</span>
                    <span className="text-amber-500 font-bold">Plus</span>
                  </div>
                </div>
              </div>

              {/* Department Links - EXACT SAME AS MAIN NAVBAR */}
              <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-xs font-bold tracking-wider text-gray-700">
                <span onClick={onContinueAsGuest} className="hover:text-[#2874f0] cursor-pointer transition-colors">MOBILES</span>
                <span onClick={onContinueAsGuest} className="hover:text-[#2874f0] cursor-pointer transition-colors">FASHION</span>
                <span onClick={onContinueAsGuest} className="hover:text-[#2874f0] cursor-pointer transition-colors">ELECTRONICS</span>
                <span onClick={onContinueAsGuest} className="hover:text-[#2874f0] cursor-pointer transition-colors">APPLIANCES</span>
                <span onClick={onContinueAsGuest} className="hover:text-[#2874f0] cursor-pointer transition-colors">HOME</span>
                <span onClick={onContinueAsGuest} className="hover:text-[#2874f0] cursor-pointer transition-colors">BEAUTY</span>
                <span onClick={onContinueAsGuest} className="hover:text-[#2874f0] cursor-pointer transition-colors">GROCERY</span>
              </nav>
            </div>

            {/* Search Bar in Middle */}
            <div className="flex-1 max-w-md hidden sm:block">
              <div className="relative flex items-center bg-gray-100 hover:bg-gray-150 rounded border border-transparent focus-within:border-[#2874f0] focus-within:bg-white transition-all px-3 py-2">
                <Search className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search for products, brands and more"
                  onClick={onContinueAsGuest}
                  className="w-full bg-transparent text-xs text-gray-800 placeholder-gray-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Right Actions: Wishlist & Bag */}
            <div className="flex items-center gap-5 sm:gap-6 flex-shrink-0">
              <button
                onClick={onContinueAsGuest}
                className="flex items-center gap-1 text-gray-700 hover:text-[#2874f0] transition-colors relative cursor-pointer"
              >
                <Heart className="w-5 h-5 text-gray-700" />
                <span className="text-xs font-semibold hidden sm:inline">Wishlist</span>
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-2 bg-[#ff6161] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                onClick={onContinueAsGuest}
                className="flex items-center gap-1 text-gray-700 hover:text-[#2874f0] transition-colors relative cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5 text-gray-700" />
                <span className="text-xs font-semibold hidden sm:inline">Bag</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-2 bg-[#ff6161] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

          </div>
        </header>
      )}

      {/* 2. Main Centered Login Section */}
      <main className="flex-1 flex items-center justify-center py-8 sm:py-12 px-4">
        
        {/* Card Container (420px Width Matching Screenshot) */}
        <div className="w-full max-w-[420px] bg-white rounded shadow-xl border border-rose-100 overflow-hidden transition-all duration-300">
          
          {/* Top Promotional Welcome Banner (Matching Reference Image Layout) */}
          <div className="relative h-44 sm:h-48 bg-gradient-to-r from-amber-100/70 via-rose-100/80 to-pink-100/70 p-4 sm:p-5 flex items-center justify-between border-b border-rose-100 overflow-hidden">
            
            {/* Left Promotional Coupon Ticket */}
            <div className="relative z-10 max-w-[62%]">
              <div className="inline-flex items-center gap-1 bg-amber-400 text-gray-900 text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-xs mb-1">
                FESTIVE SPECIAL
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight leading-none">
                FLAT <span className="text-[#e11d48]">₹500 OFF</span>
              </h2>
              <p className="text-[10px] sm:text-[11px] text-gray-700 font-bold mt-1 leading-tight">
                ON YOUR 1<sup className="text-[8px]">st</sup> ORDER + FREE DELIVERY*
              </p>
              <div className="mt-2.5 inline-flex items-center gap-1 bg-white/90 border border-dashed border-rose-400 text-[#e11d48] font-mono text-[10px] font-extrabold px-2 py-0.5 rounded shadow-2xs">
                CODE: <span className="tracking-wider">FIRST500</span>
              </div>
            </div>

            {/* Right Lifestyle Photography Visual */}
            <div className="relative z-10 w-32 h-36 flex-shrink-0 flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&q=80"
                alt="Festive Fashion"
                className="w-28 h-32 object-cover rounded shadow-md border-2 border-white rotate-1"
              />
              <span className="absolute -top-1 -right-1 bg-[#e11d48] text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-xs uppercase">
                ₹500 OFF
              </span>
            </div>

            {/* Subtle background glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent pointer-events-none" />
          </div>

          {/* Form Content Area */}
          <div className="p-7 sm:p-8">
            
            {step === 'mobile' ? (
              /* STEP A: MOBILE NUMBER ENTRY */
              <div>
                <h1 className="text-base sm:text-lg font-black text-gray-900 tracking-tight flex items-baseline gap-1.5">
                  <span>Login</span>
                  <span className="text-gray-400 text-sm font-normal">or</span>
                  <span>Signup</span>
                </h1>

                <form onSubmit={handleSendOtp} className="mt-5 space-y-4">
                  {/* Outlined Mobile Number Input with +91 Prefix */}
                  <div className="relative flex items-center border border-gray-300 focus-within:border-gray-900 rounded transition-colors px-3 py-2.5 bg-white">
                    <span className="text-xs sm:text-sm font-bold text-gray-600 pr-2.5 border-r border-gray-300">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="Mobile Number*"
                      value={mobileNumber}
                      onChange={handleMobileChange}
                      className="w-full pl-3 text-xs sm:text-sm font-bold text-gray-900 placeholder-gray-400 focus:outline-none tracking-wider"
                    />
                  </div>

                  {errorMessage && (
                    <p className="text-[11px] font-bold text-rose-600 animate-fadeIn">
                      {errorMessage}
                    </p>
                  )}

                  {/* Consent Terms Checkbox */}
                  <div className="flex items-start gap-2.5 pt-1">
                    <input
                      type="checkbox"
                      id="terms-check"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-0.5 w-3.5 h-3.5 text-[#e11d48] rounded border-gray-300 focus:ring-rose-500 cursor-pointer"
                    />
                    <label htmlFor="terms-check" className="text-[11px] text-gray-600 leading-snug cursor-pointer select-none">
                      By continuing, I agree to the{' '}
                      <span className="text-[#e11d48] font-bold hover:underline">Terms of Use</span> &amp;{' '}
                      <span className="text-[#e11d48] font-bold hover:underline">Privacy Policy</span> and I am above 18 years old.
                    </label>
                  </div>

                  {/* Continue Button (Disabled gray or active brand crimson) */}
                  <button
                    type="submit"
                    disabled={!isMobileValid}
                    className={`w-full py-3 rounded text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-200 mt-2 ${
                      isMobileValid
                        ? 'bg-[#e11d48] hover:bg-[#be123c] text-white shadow-md hover:shadow-lg active:scale-98 cursor-pointer'
                        : 'bg-[#94a3b8] text-white cursor-not-allowed opacity-90'
                    }`}
                  >
                    CONTINUE
                  </button>
                </form>

                {/* Help Link & Guest Option */}
                <div className="mt-5 text-center space-y-3">
                  <div className="text-xs text-gray-600">
                    Have trouble logging in?{' '}
                    <span 
                      onClick={() => alert('Support Helpdesk: Enter any 10-digit mobile number and click CONTINUE to log in with instant test verification!')}
                      className="text-[#e11d48] font-bold hover:underline cursor-pointer"
                    >
                      Get help
                    </span>
                  </div>

                  <div className="pt-2 border-t border-gray-150">
                    <button
                      type="button"
                      onClick={onContinueAsGuest}
                      className="text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors inline-flex items-center gap-1 group cursor-pointer"
                    >
                      <span>Explore marketplace as Guest</span>
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* STEP B: OTP VERIFICATION */
              <div className="animate-fadeIn">
                <button
                  type="button"
                  onClick={() => setStep('mobile')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-gray-900 mb-3 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Change Mobile Number
                </button>

                <h1 className="text-base sm:text-lg font-black text-gray-900 tracking-tight">
                  Verify with OTP
                </h1>
                <p className="text-xs text-gray-600 mt-1">
                  Sent to <strong className="text-gray-900">+91 {mobileNumber}</strong>
                </p>

                {/* 4-Box OTP Inputs */}
                <div className="flex items-center justify-center gap-3 my-5">
                  {otpDigits.map((digit, index) => (
                    <input
                      key={index}
                      ref={otpInputRefs[index]}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      className="w-12 h-12 text-center text-lg font-mono font-black border border-gray-300 focus:border-[#e11d48] rounded bg-gray-50 focus:bg-white focus:outline-none transition-colors shadow-2xs"
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500 mb-5">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    <span>
                      {resendTimer > 0 ? (
                        <>Resend in <strong className="text-gray-800">{resendTimer}s</strong></>
                      ) : (
                        <button 
                          onClick={() => setResendTimer(28)} 
                          className="text-[#e11d48] font-bold hover:underline"
                        >
                          Resend OTP
                        </button>
                      )}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOtpDigits(['1', '2', '3', '4'])}
                    className="text-xs font-bold text-[#e11d48] hover:underline"
                  >
                    Auto-Fill Demo
                  </button>
                </div>

                {/* Verify Button */}
                <button
                  type="button"
                  onClick={() => handleVerifyOtp()}
                  disabled={isVerifying}
                  className="w-full py-3 bg-[#e11d48] hover:bg-[#be123c] text-white text-xs sm:text-sm font-black uppercase tracking-wider rounded shadow-md transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isVerifying ? (
                    <span>Verifying Code...</span>
                  ) : (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>CONFIRM &amp; ENTER STORE</span>
                    </>
                  )}
                </button>
              </div>
            )}

          </div>

          {/* Bottom Security Footer */}
          <div className="bg-gray-50 px-6 py-3 border-t border-gray-150 flex items-center justify-center gap-2 text-[11px] text-gray-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>100% Secure Verification with 256-Bit SSL Encryption</span>
          </div>

        </div>

      </main>

    </div>
  );
};
