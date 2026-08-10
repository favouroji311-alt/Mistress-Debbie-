import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { 
  LockKeyhole, 
  ShieldAlert, 
  Key, 
  Mail, 
  Lock, 
  UserPlus, 
  LogIn, 
  ShieldCheck, 
  Unlock,
  AlertCircle,
  Loader2
} from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  title = "SENSITIVE MEDIA & CHAMBER ARCHIVES",
  description = "THIS PRIVATE GALLERY CONTAINS EXCLUSIVE HIGH-RESOLUTION CHAMBER VISUALS AND RESTRICTED BONDAGE SETUPS. AUTHENTICATION REQUIRED TO UNLOCK."
}) => {
  const { user, loading, signInWithEmail, signUpWithEmail, signInWithGoogle } = useAuth();
  
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (loading) {
    return (
      <div className="p-16 border border-white/10 bg-black text-center space-y-4">
        <Loader2 className="w-8 h-8 text-[#ff0000] animate-spin mx-auto" />
        <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest">[VERIFYING IDENTITY & ACCESS PERMISSIONS...]</p>
      </div>
    );
  }

  if (!user) {
    const handleAuthSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setErrorMsg(null);
      setIsSubmitting(true);

      try {
        if (mode === 'signin') {
          await signInWithEmail(email, password);
        } else {
          await signUpWithEmail(email, password);
        }
      } catch (err: any) {
        console.error("Auth error:", err);
        let msg = err.message || "Authentication failed. Please check credentials.";
        if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
          msg = "INVALID CREDENTIALS. CHECK EMAIL AND PASSWORD.";
        } else if (err.code === 'auth/email-already-in-use') {
          msg = "THIS EMAIL IS ALREADY REGISTERED. PLEASE SIGN IN INSTEAD.";
        } else if (err.code === 'auth/weak-password') {
          msg = "PASSWORD MUST BE AT LEAST 6 CHARACTERS.";
        }
        setErrorMsg(msg);
      } finally {
        setIsSubmitting(false);
      }
    };

    const handleGoogleLogin = async () => {
      setErrorMsg(null);
      setIsSubmitting(true);
      try {
        await signInWithGoogle();
      } catch (err: any) {
        console.error("Google Auth error:", err);
        setErrorMsg(err.message || "Google Sign-In failed.");
      } finally {
        setIsSubmitting(false);
      }
    };

    return (
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl mx-auto bg-[#0a0a0a] border border-white/10 rounded-none p-6 md:p-8 space-y-6 relative overflow-hidden shadow-none"
      >
        {/* Top Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#ff0000]"></div>

        {/* Lock Icon Banner */}
        <div className="flex flex-col items-center text-center space-y-3 pt-2">
          <div className="p-4 bg-[#ff0000]/10 border border-[#ff0000]/30 rounded-none text-[#ff0000]">
            <LockKeyhole size={36} />
          </div>
          <span className="text-[10px] font-mono text-[#ff0000] tracking-widest uppercase font-bold">[RESTRICTED ACCESS PORTAL]</span>
          <h3 className="text-2xl md:text-3xl font-black text-white font-sans uppercase tracking-tight">{title}</h3>
          <p className="text-xs text-zinc-400 font-mono leading-relaxed uppercase bg-black border border-white/5 p-4 rounded-none max-w-lg">
            {description}
          </p>
        </div>

        {/* Error Notification */}
        <AnimatePresence>
          {errorMsg && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="p-3 bg-[#ff0000]/10 border border-[#ff0000] text-[#ff0000] text-xs font-mono uppercase flex items-center gap-2"
            >
              <AlertCircle size={16} className="shrink-0" />
              <span>{errorMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sign In vs Sign Up Tabs */}
        <div className="flex border-b border-white/10 font-mono text-xs">
          <button
            type="button"
            onClick={() => { setMode('signin'); setErrorMsg(null); }}
            className={`flex-1 py-3 text-center uppercase font-bold transition-colors cursor-pointer border-b-2 ${
              mode === 'signin' 
                ? 'border-[#ff0000] text-white bg-white/5' 
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <LogIn size={12} className="inline mr-1.5" /> Sign In
          </button>
          <button
            type="button"
            onClick={() => { setMode('signup'); setErrorMsg(null); }}
            className={`flex-1 py-3 text-center uppercase font-bold transition-colors cursor-pointer border-b-2 ${
              mode === 'signup' 
                ? 'border-[#ff0000] text-white bg-white/5' 
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <UserPlus size={12} className="inline mr-1.5" /> Register Account
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleAuthSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1.5">
              EMAIL ADDRESS *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500">
                <Mail size={14} />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="SUBMISSIVE@EXAMPLE.COM"
                className="w-full bg-black border border-white/10 rounded-none py-3 pl-10 pr-4 text-white placeholder-zinc-700 focus:outline-none focus:border-[#ff0000] text-xs font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1.5">
              SECRET CODE / PASSWORD *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500">
                <Lock size={14} />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black border border-white/10 rounded-none py-3 pl-10 pr-4 text-white placeholder-zinc-700 focus:outline-none focus:border-[#ff0000] text-xs font-mono"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-[#ff0000] hover:bg-white hover:text-black text-white font-mono font-black uppercase tracking-widest text-xs rounded-none transition-all cursor-pointer border border-[#ff0000] flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : mode === 'signin' ? (
              <>
                <Unlock size={14} /> UNLOCK GALLERIES
              </>
            ) : (
              <>
                <UserPlus size={14} /> REGISTER & UNLOCK
              </>
            )}
          </button>
        </form>

        {/* Alternative Auth Methods */}
        <div className="space-y-3 pt-2 border-t border-white/10">
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isSubmitting}
            className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 font-mono text-xs font-bold uppercase tracking-wider rounded-none transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.2 9 5 12 5z"/>
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"/>
              <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"/>
              <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.2-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"/>
            </svg>
            Sign in with Google
          </button>
        </div>
      </motion.div>
    );
  }

  // User is authenticated! Render unlocked content with status badge
  return (
    <div className="space-y-6">
      <div className="p-3 bg-zinc-950 border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 text-emerald-400 font-bold">
          <ShieldCheck size={16} className="text-emerald-500" />
          <span className="uppercase tracking-widest">[AUTHENTICATED ACCESS UNLOCKED]</span>
        </div>
        <div className="text-zinc-400 text-[11px] truncate max-w-xs">
          LOGGED IN AS: <span className="text-white font-bold">{user.email || 'REGISTERED USER'}</span>
        </div>
      </div>
      {children}
    </div>
  );
};
