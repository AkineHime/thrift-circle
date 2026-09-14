import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { GraduationCap } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { LandingFooter } from '../components/LandingFooter';
import { CategoryIcon } from '../utils/categoryIcons';

const HOW_IT_WORKS = [
  { title: 'Sign in with your VIT email', body: 'Google sign-in, checked against the vitstudent.ac.in domain. No forms, no passwords.' },
  { title: 'Post it, or go find it', body: 'List an item in a minute with photos and a price, or browse what other verified students are selling.' },
  { title: 'Meet up on campus', body: 'Message the seller, agree a spot on campus, and hand it over. Nothing routes through the app.' },
];

const CATEGORIES = [
  { slug: 'books', name: 'Books & Notes' },
  { slug: 'electronics', name: 'Electronics' },
  { slug: 'video-games', name: 'Video Games' },
  { slug: 'clothes', name: 'Clothes' },
  { slug: 'household', name: 'Household' },
  { slug: 'kitchen', name: 'Kitchen' },
  { slug: 'tools', name: 'Tools' },
  { slug: 'vehicles', name: 'Cycles' },
];

export const LandingPage = () => {
  const navigate = useNavigate();
  const { user, loginWithGoogle, logout } = useAuth();
  const [error, setError] = useState('');
  const reduceMotion = useReducedMotion();

  const handleGoogleSuccess = async (response: { credential?: string }) => {
    if (response.credential) {
      try {
        await loginWithGoogle(response.credential);
        navigate('/listings');
      } catch (err: unknown) {
        const message = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
        setError(message || 'Google sign-in failed');
      }
    }
  };

  // Hero entrance — the one rehearsed focal sequence: nav, badge, headline, subhead
  // and CTA settle in turn, on load only, never repeated on scroll.
  const heroContainer: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.14, delayChildren: reduceMotion ? 0 : 0.05 } },
  };
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
    visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0.3 : 0.65, ease: [0.16, 1, 0.3, 1] } },
  };
  // The accent line shares the loading screen's "neon sign flickering on" motif —
  // the one material idea carried from the load sequence into the hero itself.
  const glowReveal: Variants = {
    hidden: { opacity: 0, filter: reduceMotion ? 'blur(0px)' : 'blur(14px)', letterSpacing: reduceMotion ? '0em' : '0.18em' },
    visible: { opacity: 1, filter: 'blur(0px)', letterSpacing: '0em', transition: { duration: reduceMotion ? 0.3 : 0.9, ease: [0.16, 1, 0.3, 1] } },
  };

  // Supporting motion: a real list revealing as a list, once, on scroll-in.
  const listContainer: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.1 } },
  };
  const listItem: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0.25 : 0.5, ease: [0.16, 1, 0.3, 1] } },
  };

  const blobMotion = (dx: number, dy: number, duration: number) => (reduceMotion ? {} : {
    animate: { x: [0, dx, 0], y: [0, dy, 0] },
    transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
  });

  return (
    <div className="font-sans">
      {/* ---------- Hero ---------- */}
      <div className="relative min-h-screen w-full overflow-hidden bg-[#150430]">
        {/* Atmospheric backdrop */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(120% 90% at 50% 0%, #4d0f96 0%, #26074a 45%, #150430 80%)',
        }} />
        <motion.div
          className="absolute left-1/2 top-[8%] h-[420px] w-[420px] -translate-x-1/2 rounded-full opacity-70 blur-[100px]"
          style={{ background: 'radial-gradient(circle, #aef01f 0%, transparent 70%)' }}
          {...blobMotion(30, 20, 11)}
        />
        <motion.div
          className="absolute -bottom-[10%] -right-[10%] h-[70vw] w-[70vw] max-h-[800px] max-w-[800px] rounded-full opacity-60 blur-[110px]"
          style={{ background: 'radial-gradient(circle, #7f22e6 0%, transparent 70%)' }}
          {...blobMotion(-25, -30, 14)}
        />
        <motion.div
          className="absolute -bottom-[15%] -left-[10%] h-[50vw] w-[50vw] max-h-[600px] max-w-[600px] rounded-full opacity-50 blur-[100px]"
          style={{ background: 'radial-gradient(circle, #380b6e 0%, transparent 70%)' }}
          {...blobMotion(20, -15, 12.5)}
        />
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(#f4ffdb 1px, transparent 1px)', backgroundSize: '36px 36px' }} />

        {/* Floating pill nav */}
        <motion.nav
          className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-6 pt-6 sm:px-10"
          initial={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0.3 : 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-accent-300" />
            <span className="text-sm font-bold tracking-tight text-white">Thrift Circle</span>
          </div>
          <div className="hidden items-center gap-6 rounded-full border border-white/10 bg-white/5 px-6 py-2.5 backdrop-blur-md sm:flex">
            <Link to="/listings" className="text-sm font-medium text-white/80 hover:text-white transition">Browse</Link>
            <a href="#how-it-works" className="text-sm font-medium text-white/80 hover:text-white transition">How it works</a>
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
            onClick={() => (user ? navigate('/listings') : document.getElementById('sign-in-cta')?.scrollIntoView({ behavior: 'smooth' }))}
            className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#26074a] shadow-lg"
          >
            {user ? 'Dashboard' : 'Sign in'}
          </motion.button>
        </motion.nav>

        {/* Hero content */}
        <motion.div
          className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pb-24 pt-20 text-center sm:pt-28"
          variants={heroContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-widest text-accent-300 backdrop-blur-md"
          >
            <GraduationCap className="h-3.5 w-3.5" strokeWidth={2} /> VIT VELLORE STUDENTS ONLY
          </motion.span>

          <h1 className="mb-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <motion.span variants={fadeUp} className="block">Clear your room.</motion.span>
            <motion.span variants={glowReveal} className="block text-accent-300">Crowd your circle.</motion.span>
          </h1>

          <motion.p variants={fadeUp} className="mb-10 max-w-xl text-lg font-medium text-white/70 sm:text-xl">
            Buy and sell with verified VIT-Velu students only — no strangers, no shipping, no app payments. Just campus, sorted.
          </motion.p>

          <motion.div id="sign-in-cta" variants={fadeUp} className="flex w-full max-w-sm flex-col items-center gap-4">
            {user ? (
              <div className="flex w-full flex-col items-center gap-4">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-md">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-300 text-sm font-bold text-primary-950">
                    {user.name.charAt(0)}
                  </div>
                  <span className="text-sm font-semibold text-white">Welcome back, {user.name}</span>
                </div>
                <div className="flex w-full gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    onClick={() => navigate('/listings')}
                    className="flex-1 rounded-full bg-accent-300 px-6 py-3.5 text-sm font-bold text-[#150430] shadow-lg"
                  >
                    Go to Browse
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    onClick={() => logout()}
                    className="rounded-full border border-white/15 px-6 py-3.5 text-sm font-bold text-white/80 hover:text-white"
                  >
                    Log Out
                  </motion.button>
                </div>
              </div>
            ) : (
              <>
                <div className="overflow-hidden rounded-full bg-white/95 p-1 shadow-xl">
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={() => setError('Google sign-in failed')}
                    useOneTap
                    shape="pill"
                    size="large"
                    text="signin_with"
                    theme="filled_black"
                    hosted_domain="vitstudent.ac.in"
                  />
                </div>
                {error && <p className="text-sm font-semibold text-red-300">{error}</p>}
                <button
                  onClick={() => navigate('/listings')}
                  className="text-sm font-semibold text-white/70 hover:text-white transition"
                >
                  or <span className="underline underline-offset-4 font-bold text-accent-300">browse listings as a guest</span> →
                </button>
              </>
            )}
          </motion.div>
        </motion.div>

        <a href="#how-it-works" className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-bold tracking-widest text-white/60 backdrop-blur-md hover:text-white transition">
          SCROLL <span className="inline-block animate-scroll-hint">↓</span>
        </a>
      </div>

      {/* ---------- How it works ---------- */}
      <section id="how-it-works" className="bg-[#f5ebff] px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-3xl font-extrabold text-[#26074a] sm:text-4xl">How it works</h2>
          <motion.div
            className="grid gap-6 sm:grid-cols-3"
            variants={listContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div key={step.title} variants={listItem} className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
                <div className="mb-3 text-xs font-bold tracking-widest text-primary-500">STEP {i + 1}</div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">{step.title}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{step.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------- Categories teaser ---------- */}
      <section className="bg-white px-6 py-16 sm:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-center text-2xl font-extrabold text-[#26074a]">What's usually up for grabs</h2>
          <motion.div
            className="flex flex-wrap justify-center gap-3"
            variants={listContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            {CATEGORIES.map((c) => (
              <motion.span
                key={c.name}
                variants={listItem}
                className="flex items-center gap-2 rounded-full bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-800"
              >
                <CategoryIcon slug={c.slug} className="h-4 w-4" /> {c.name}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="relative bg-[#150430] pb-6 pt-10">
        <LandingFooter />
      </div>
    </div>
  );
};
