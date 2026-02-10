import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Mail, KeyRound, Shield, AlertCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { loginApi } from '@/api/auth/auth';

export default function Home() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const res = await loginApi({
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('loginUser', JSON.stringify(res.data.user));

      navigate('/dashboard');
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Something went wrong');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
    // Clear error when user starts typing
    if (error) setError('');
  };

  return (
    <div className="fixed flex min-h-screen w-full items-center justify-center overflow-hidden bg-black">
      {/* Background Gradient - Matching UserForm theme */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-teal-800/15 to-cyan-900/20 backdrop-blur-3xl" />

      {/* Animated floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute h-[1px] w-[1px] rounded-full bg-emerald-500/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float 15s infinite linear ${Math.random() * 5}s`,
              boxShadow: '0 0 20px 2px rgba(16, 185, 129, 0.3)',
            }}
          />
        ))}
      </div>

      {/* Glass card - Matching UserForm design */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 mx-4 w-full max-w-md"
      >
        <div className="relative overflow-hidden rounded-2xl border border-emerald-400/30 bg-black/80 p-8 shadow-2xl shadow-emerald-900/30 backdrop-blur-3xl">
          {/* Inner Gradient Background */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-cyan-500/10" />

          {/* Form Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="relative mb-8 text-center"
          >
            <h1 className="mb-2 text-2xl font-bold text-white">ဝင်ရန်</h1>
            <p className="text-sm text-emerald-300/80">ကျေးဇူးပြု၍ သင်၏အကောင့်သို့ ဝင်ရောက်ပါ</p>
          </motion.div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="relative space-y-6">
            {/* Error message - Matching UserForm error style */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
              >
                <AlertCircle className="h-4 w-4" />
                <span>{error}</span>
              </motion.div>
            )}

            {/* Email field - Matching UserForm styling */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="space-y-2"
            >
              <div className="mb-2 flex items-center gap-2">
                <div className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-500/20">
                  <Mail className="h-3.5 w-3.5 text-emerald-400" />
                </div>
                <Label className="text-sm font-medium text-white/90">အီးမေးလ်</Label>
              </div>
              <div className="group relative">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 opacity-0 blur-sm transition-opacity duration-300 group-focus-within:opacity-100" />
                <div className="relative">
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    className="w-full rounded-xl border-white/20 bg-white/5 px-4 py-3.5 text-white transition-all duration-300 placeholder:text-white/40 focus:border-emerald-500 focus:bg-white/10 focus:ring-2 focus:ring-emerald-500/30"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
            </motion.div>

            {/* Password field - Matching UserForm styling */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="space-y-2"
            >
              <div className="mb-2 flex items-center gap-2">
                <div className="flex h-5 w-5 items-center justify-center rounded-md bg-teal-500/20">
                  <KeyRound className="h-3.5 w-3.5 text-teal-400" />
                </div>
                <Label className="text-sm font-medium text-white/90">စကားဝှက်</Label>
              </div>
              <div className="group relative">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 opacity-0 blur-sm transition-opacity duration-300 group-focus-within:opacity-100" />
                <div className="relative">
                  <Input
                    type="password"
                    value={formData.password}
                    onChange={handleChange('password')}
                    className="w-full rounded-xl border-white/20 bg-white/5 px-4 py-3.5 text-white transition-all duration-300 placeholder:text-white/40 focus:border-emerald-500 focus:bg-white/10 focus:ring-2 focus:ring-emerald-500/30"
                    placeholder="••••••••"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1 text-xs text-emerald-400/70">
                <Shield className="h-3 w-3" />
                <span>စကားဝှက်ကို လုံခြုံစွာ သိမ်းဆည်းထားပါ</span>
              </div>
            </motion.div>

            {/* Login button - Matching UserForm button styling */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <Button
                type="submit"
                disabled={isLoading}
                className="group relative w-full overflow-hidden rounded-xl border-0 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 py-3.5 font-medium text-white shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:scale-[1.02] hover:from-emerald-600 hover:via-teal-600 hover:to-cyan-600 active:scale-[0.98]"
              >
                <span className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-white/0 via-white/20 to-white/0 transition-transform duration-700 group-hover:translate-x-[100%]" />
                <span className="relative flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      ဆောင်ရွက်နေသည်...
                    </>
                  ) : (
                    <>
                      အကောင့်ဝင်ရန်
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </span>
              </Button>
            </motion.div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
