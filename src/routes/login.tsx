import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, PageShell } from "@/components/page-shell";
import { useAuth } from "@/contexts/auth-context";
import { X } from "lucide-react";

export const Route = createFileRoute("/login")({
  component: Login,
});

function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [googleStep, setGoogleStep] = useState<'chooser' | 'email' | 'password'>('chooser');
  const [googleEmail, setGoogleEmail] = useState("");
  const [googlePassword, setGooglePassword] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login, loginWithGoogle, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // If already authenticated, redirect to home
  if (isAuthenticated) {
    navigate({ to: "/" });
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp) {
      if (email && password && name) {
        loginWithGoogle(); 
        navigate({ to: "/" });
      } else {
        setError("Please fill in all fields");
      }
    } else {
      if (login(password)) {
        navigate({ to: "/" });
      } else {
        setError("Incorrect email or password");
      }
    }
  };

  const handleGoogleLogin = () => {
    setIsGoogleLoading(true);
    setGoogleStep('chooser');
    setGoogleEmail("");
    setGooglePassword("");
  };

  const handleAccountSelect = () => {
    loginWithGoogle();
    navigate({ to: "/" });
  };

  const handleNextEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (googleEmail) setGoogleStep('password');
  };

  const handleNextPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (googlePassword) {
      loginWithGoogle();
      navigate({ to: "/" });
    }
  };

  return (
    <PageShell>
      {/* Simulated Google Login Popup */}
      {isGoogleLoading && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="flex w-[400px] max-w-[90vw] flex-col items-center rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in duration-200 overflow-hidden pb-8 relative">
            
            <button 
              onClick={() => setIsGoogleLoading(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 transition-colors p-1"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-col items-center w-full px-8 pt-10 pb-6 text-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-4">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              
              {googleStep === 'chooser' && (
                <>
                  <h3 className="text-2xl font-medium text-slate-900">Sign in</h3>
                  <p className="mt-2 text-base text-slate-600">to continue to Shree Mahadev Mandir</p>
                </>
              )}
              {googleStep === 'email' && (
                <>
                  <h3 className="text-2xl font-medium text-slate-900">Sign in</h3>
                  <p className="mt-2 text-base text-slate-900 font-medium">Use your Google Account</p>
                </>
              )}
              {googleStep === 'password' && (
                <>
                  <h3 className="text-2xl font-medium text-slate-900">Welcome</h3>
                  <button 
                    type="button" 
                    onClick={() => setGoogleStep('email')}
                    className="mt-2 flex items-center gap-2 rounded-full border border-slate-300 py-1 pl-1 pr-3 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-medium text-white">
                      {googleEmail.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <span className="text-sm font-medium text-slate-700">{googleEmail}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><path d="m6 9 6 6 6-6"/></svg>
                  </button>
                </>
              )}
            </div>
            
            <div className="w-full px-8">
              {googleStep === 'chooser' && (
                <div className="flex flex-col border-t border-slate-200 -mx-8">
                  <button 
                    type="button"
                    onClick={handleAccountSelect}
                    className="flex w-full items-center gap-4 border-b border-slate-100 px-8 py-4 hover:bg-slate-50 transition-colors text-left"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg font-medium text-white">
                      K
                    </div>
                    <div className="flex flex-col overflow-hidden">
                      <span className="truncate text-sm font-medium text-slate-900">Karan Bhoir</span>
                      <span className="truncate text-xs text-slate-500">karan.bhoir@gmail.com</span>
                    </div>
                  </button>

                  <button 
                    type="button"
                    onClick={handleAccountSelect}
                    className="flex w-full items-center gap-4 border-b border-slate-100 px-8 py-4 hover:bg-slate-50 transition-colors text-left"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-lg font-medium text-white">
                      R
                    </div>
                    <div className="flex flex-col overflow-hidden">
                      <span className="truncate text-sm font-medium text-slate-900">Rampur Villager</span>
                      <span className="truncate text-xs text-slate-500">rampur.demo@gmail.com</span>
                    </div>
                  </button>

                  <button 
                    type="button"
                    onClick={() => setGoogleStep('email')}
                    className="flex w-full items-center gap-4 px-8 py-4 hover:bg-slate-50 transition-colors text-left"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center text-slate-600">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg>
                    </div>
                    <span className="text-sm font-medium text-slate-700">Use another account</span>
                  </button>
                </div>
              )}

              {googleStep === 'email' && (
                <form onSubmit={handleNextEmail} className="flex flex-col w-full">
                  <div className="relative">
                    <input 
                      type="email" 
                      required
                      autoFocus
                      value={googleEmail}
                      onChange={e => setGoogleEmail(e.target.value)}
                      className="peer w-full rounded-md border border-slate-300 px-4 pb-2 pt-6 text-base text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-transparent"
                      placeholder="Email or phone"
                    />
                    <label className="absolute left-4 top-2 text-xs font-medium text-blue-600 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600">
                      Email or phone
                    </label>
                  </div>
                  <button type="button" className="mt-2 text-left text-sm font-medium text-blue-700 hover:text-blue-800">
                    Forgot email?
                  </button>
                  <p className="mt-10 text-sm text-slate-600 leading-relaxed">
                    Not your computer? Use Guest mode to sign in privately. <br/>
                    <button type="button" className="font-medium text-blue-700 hover:text-blue-800">Learn more</button>
                  </p>
                  <div className="mt-12 flex items-center justify-between">
                    <button type="button" onClick={() => setGoogleStep('chooser')} className="text-sm font-medium text-blue-700 hover:text-blue-800 hover:bg-blue-50 px-4 py-2 rounded-md -ml-4 transition-colors">
                      Back
                    </button>
                    <button type="submit" className="rounded-md bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transition-colors">
                      Next
                    </button>
                  </div>
                </form>
              )}

              {googleStep === 'password' && (
                <form onSubmit={handleNextPassword} className="flex flex-col w-full">
                  <div className="relative">
                    <input 
                      type="password" 
                      required
                      autoFocus
                      value={googlePassword}
                      onChange={e => setGooglePassword(e.target.value)}
                      className="peer w-full rounded-md border border-slate-300 px-4 pb-2 pt-6 text-base text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-transparent"
                      placeholder="Enter your password"
                    />
                    <label className="absolute left-4 top-2 text-xs font-medium text-blue-600 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600">
                      Enter your password
                    </label>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <input type="checkbox" id="show-pwd" className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600" />
                    <label htmlFor="show-pwd" className="text-sm text-slate-700 cursor-pointer">Show password</label>
                  </div>
                  <div className="mt-14 flex items-center justify-between">
                    <button type="button" className="text-sm font-medium text-blue-700 hover:text-blue-800 hover:bg-blue-50 px-4 py-2 rounded-md -ml-4 transition-colors">
                      Forgot password?
                    </button>
                    <button type="submit" className="rounded-md bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transition-colors">
                      Next
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold tracking-tight text-deep-red font-display">
              {isSignUp ? "Create Account" : "Village Access"}
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              {isSignUp ? "Sign up to join the temple community." : "Please log in to view the temple website."}
            </p>
          </div>
          
          <div className="card-elevated w-full p-8 bg-white/50 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {isSignUp && (
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs font-bold tracking-wide text-foreground uppercase"
                  >
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your full name..."
                    className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              )}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-bold tracking-wide text-foreground uppercase"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your email..."
                  className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-xs font-bold tracking-wide text-foreground uppercase"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder={isSignUp ? "Create a password..." : "Enter password..."}
                  className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                {error && <p className="mt-2 text-sm text-deep-red">{error}</p>}
              </div>
              <button
                type="submit"
                className="mt-2 rounded-full bg-gold px-6 py-3 font-bold text-deep-red transition-transform hover:scale-105 hover:bg-gold-soft shadow-sm"
              >
                {isSignUp ? "Sign Up" : "Login"}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-center gap-2">
              <div className="h-px flex-1 bg-border/60"></div>
              <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">or</span>
              <div className="h-px flex-1 bg-border/60"></div>
            </div>
            
            <div className="mt-6">
              <button
                type="button"
                onClick={handleGoogleLogin}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 font-semibold text-foreground transition-transform hover:scale-105 hover:bg-muted shadow-sm"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Connect with Google
              </button>
            </div>

            <div className="mt-8 border-t border-border/60 pt-5 text-center">
              <button
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError("");
                }}
                className="text-sm font-semibold text-deep-red hover:underline"
              >
                {isSignUp ? "Already have an account? Login" : "Don't have an account? Sign up"}
              </button>
            </div>
            
            {!isSignUp && (
              <div className="mt-4 text-center text-xs text-muted-foreground/70">
                For demo purposes, the password is <strong>admin123</strong>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
