import { Link } from 'react-router-dom';

export const LandingFooter = () => {
  return (
    <div className="flex w-full justify-center px-6">
      <div className="flex flex-col items-center justify-center text-[11px] font-medium text-white/50">
        <div className="mb-1 flex items-center gap-2">
          <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <span>&middot;</span>
          <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          <span>&middot;</span>
          <Link to="/faq" className="hover:text-white transition-colors">FAQ</Link>
        </div>
        <p>&copy; 2026 Thrift Circle. All rights reserved.</p>
      </div>
    </div>
  );
};
