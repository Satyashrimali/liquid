import { Link } from 'react-router';
import { BASE } from '../auroraData';
import { BrandMark } from '../parts/BrandMark';
import { SignInCard } from '../parts/SignInCard';

/** Full-page sign in. */
export function LoginPage() {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center gap-8 overflow-hidden bg-[#141413] px-4 py-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_400px_at_30%_20%,rgb(124_140_255/0.18),transparent),radial-gradient(500px_400px_at_80%_90%,rgb(56_189_248/0.1),transparent)]" />
      <Link to={BASE} className="relative flex items-center gap-2.5 text-[#f5f4ef] no-underline">
        <BrandMark size={28} />
        <span className="font-serif text-[26px]">Aurora</span>
      </Link>
      <SignInCard title="Welcome back" subtitle="Sign in to continue" className="relative" />
      <Link to={BASE} className="relative text-[13px] text-white/55 underline-offset-4 hover:text-white hover:underline">
        ← Back to the home page
      </Link>
    </div>
  );
}
