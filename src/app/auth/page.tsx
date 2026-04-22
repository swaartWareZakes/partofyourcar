"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";
import Link from "next/link";
import { ArrowLeft, AlertCircle, CheckCircle2 } from "lucide-react";

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-zinc-50">Loading...</div>}>
      <AuthContent />
    </Suspense>
  );
}

function AuthContent() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get("next") || "/"; 
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: `${firstName} ${lastName}`.trim(),
            },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${nextUrl}`,
          },
        });
        
        if (error) throw error;

        // If a session is returned immediately (Email Confirmation is disabled in Supabase)
        if (data.session) {
          router.replace(nextUrl);
          router.refresh();
          return;
        }

        // If no session, email confirmation is required
        setSuccessMsg("Registration successful! Please check your email to verify your account.");
        setLoading(false);
        return;
      }

      // Sign In Flow
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (signInError) throw signInError;

      // Check if they are an admin
      const { data: role, error: roleError } = await supabase.rpc("get_my_role");
      
      // Redirect Admins to Dashboard, Customers back to where they came from
      if (!roleError && role === "admin") {
        router.replace("/dashboard");
      } else {
        router.replace(nextUrl);
      }
      router.refresh();
      
    } catch (err: any) {
      console.error(err);
      
      // Catch specific "already registered" error to be helpful
      if (err.message?.toLowerCase().includes("already registered")) {
        setErrorMsg("An account with this email already exists. Please sign in.");
        setIsSignUp(false); // Auto-switch to sign-in tab
      } else {
        setErrorMsg(err?.message || "Authentication failed. Please check your credentials.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F2F4F7] text-zinc-900 px-4 py-12 relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-96 bg-zinc-900 transform -skew-y-6 origin-top-left -z-10 shadow-2xl"></div>

      <div className="w-full max-w-md relative z-10">
        
        <Link href={nextUrl} className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors mb-8">
          <ArrowLeft size={14} /> Back to Store
        </Link>

        <div className="bg-white p-8 md:p-10 rounded-sm shadow-2xl border border-zinc-100">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black italic uppercase tracking-tighter text-zinc-900">
              PART<span className="text-red-600">OF</span>YOURCAR
            </h1>
            <p className="text-zinc-500 text-[11px] font-bold uppercase tracking-widest mt-2">
              {isSignUp ? "Create Your Garage Account" : "Access Your Garage"}
            </p>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-sm flex items-start gap-3 text-red-600">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <p className="text-xs font-medium leading-relaxed">{errorMsg}</p>
            </div>
          )}

          {successMsg && (
            <div className="mb-6 p-4 bg-green-50 border border-green-100 rounded-sm flex items-start gap-3 text-green-600">
              <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
              <p className="text-xs font-medium leading-relaxed">{successMsg}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Show Name fields ONLY if signing up */}
            {isSignUp && (
              <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">First Name</label>
                  <input
                    type="text"
                    className="w-full bg-zinc-50 border border-zinc-200 p-3.5 rounded-sm text-sm focus:border-red-600 focus:bg-white outline-none transition-all"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Last Name</label>
                  <input
                    type="text"
                    className="w-full bg-zinc-50 border border-zinc-200 p-3.5 rounded-sm text-sm focus:border-red-600 focus:bg-white outline-none transition-all"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Email Address</label>
              <input
                type="email"
                className="w-full bg-zinc-50 border border-zinc-200 p-3.5 rounded-sm text-sm focus:border-red-600 focus:bg-white outline-none transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Password</label>
              <input
                type="password"
                className="w-full bg-zinc-50 border border-zinc-200 p-3.5 rounded-sm text-sm focus:border-red-600 focus:bg-white outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-red-600 text-white mt-6 py-4 font-black uppercase italic tracking-widest hover:bg-zinc-900 transition-colors disabled:opacity-50 rounded-sm shadow-xl shadow-red-600/20"
            >
              {loading ? "Processing..." : isSignUp ? "Create Account" : "Sign In"}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-zinc-100 text-center">
            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setErrorMsg("");
                setSuccessMsg("");
              }}
              className="text-[11px] uppercase font-bold text-zinc-500 hover:text-red-600 tracking-widest transition-colors"
            >
              {isSignUp ? "Already have an account? Sign In" : "Need an account? Create one"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}