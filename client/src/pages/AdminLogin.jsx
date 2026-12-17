import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, Lock, Mail, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import BrandLogo from '../components/BrandLogo';

export const AdminLogin = () => {
  const { admin, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@gulshantailor.in');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (admin) {
      navigate('/admin', { replace: true });
    }
  }, [admin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password);
      toast.success('Welcome back to Gulshan Tailor Admin!');
      navigate('/admin', { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid login credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#F8F7F2] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174B35] transition-colors hover:text-[#E87932]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Website
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#087A45] shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-[#E87932]" />
            Admin Portal
          </span>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#F1F1ED] bg-white shadow-[0_20px_50px_rgba(23,75,53,0.10)]">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#087A45] via-[#174B35] to-[#E87932]" />

          <div className="p-6 sm:p-10">
            <div className="flex justify-center">
              <BrandLogo variant="light" showMultilingual />
            </div>

            <div className="mt-6 text-center">
              <h1 className="text-2xl font-extrabold text-[#174B35]">
                Admin Dashboard Sign In
              </h1>
              <p className="mt-1.5 text-sm text-[#252525]/70">
                Manage Cloudinary gallery photos, categories, and customer enquiries.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#087A45]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@gulshantailor.in"
                    className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] py-3 pl-10 pr-4 text-base text-[#252525] outline-none transition-colors focus:border-[#087A45] focus:bg-white sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E87932]" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] py-3 pl-10 pr-4 text-base text-[#252525] outline-none transition-colors focus:border-[#087A45] focus:bg-white sm:text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-brand-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold shadow-md disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Signing In...
                  </>
                ) : (
                  'Sign In to Dashboard'
                )}
              </button>
            </form>

            <div className="mt-6 rounded-2xl border border-[#F1F1ED] bg-[#F8F7F2] p-3.5 text-center text-xs text-[#252525]/75">
              Default seeded login: <strong className="text-[#174B35]">admin@gulshantailor.in</strong> /{' '}
              <strong className="text-[#E87932]">Gulshan@2026</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
