import Link from 'next/link';
import Image from 'next/image';

const footerLinks = {
  explore: [
    { label: 'Home', href: '/' },
    { label: 'Officers', href: '/public/officers' },
    { label: 'Awardees', href: '/public/awardees' },
    { label: 'Achievements', href: '/public/achievements' },
  ],
  resources: [
    { label: 'Events & News', href: '/public/events' },
    { label: 'Budget', href: '/public/budget' },
    { label: 'Donate', href: '/public/donate' },
  ],
  portals: [
    { label: 'Student Portal', href: '/login/student' },
    { label: 'Admin Portal', href: '/login/admin' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative mt-auto">
      {/* Dot pattern divider */}
      <div className="flex justify-center py-8">
        <div className="flex items-center gap-2">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: i === 2 
                  ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)' 
                  : 'rgba(255, 255, 255, 0.2)',
                opacity: i === 2 ? 1 : 0.5 + (Math.abs(2 - i) * -0.15),
              }}
            />
          ))}
        </div>
      </div>

      <div className="border-t border-black/10 bg-white/60 dark:border-white/5 dark:bg-black/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <div 
                    className="absolute inset-0 rounded-xl opacity-50"
                    style={{
                      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.4), rgba(139, 92, 246, 0.4))',
                      filter: 'blur(10px)',
                    }}
                  />
                  <Image
                    src="/comsoclogo.png"
                    alt="ComSoc Logo"
                    width={48}
                    height={48}
                    className="relative rounded-xl"
                  />
                </div>
                <div>
                  <span className="font-bold text-white text-lg tracking-tight block">ComSoc</span>
                  <span className="text-[10px] text-gray-500 tracking-widest uppercase">Computer Society</span>
                </div>
              </Link>
              <p className="text-sm text-gray-500 leading-relaxed">
                Pamantasan ng Lungsod ng Pasig<br />
                Computer Society Organization
              </p>
              {/* Social links */}
              <div className="flex items-center gap-3 mt-4">
                <a 
                  href="#" 
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-600 hover:text-zinc-900 transition-all duration-200 hover:bg-black/5 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a 
                  href="#" 
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-600 hover:text-zinc-900 transition-all duration-200 hover:bg-black/5 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/>
                  </svg>
                </a>
                <a 
                  href="#" 
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-600 hover:text-zinc-900 transition-all duration-200 hover:bg-black/5 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5"
                  aria-label="Twitter"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Explore</h3>
              <ul className="space-y-3">
                {footerLinks.explore.map((link) => (
                  <li key={link.href}>
                    <Link 
                      href={link.href}
                      className="text-sm text-gray-600 hover:text-zinc-900 transition-colors duration-200 dark:text-gray-500 dark:hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Resources</h3>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.href}>
                    <Link 
                      href={link.href}
                      className="text-sm text-gray-600 hover:text-zinc-900 transition-colors duration-200 dark:text-gray-500 dark:hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Portals</h3>
              <ul className="space-y-3">
                {footerLinks.portals.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 hover:text-zinc-900 transition-colors duration-200 dark:text-gray-500 dark:hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-12 pt-8 border-t border-black/10 dark:border-white/5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-gray-600">
                © {new Date().getFullYear()} PLP ComSoc. All rights reserved.
              </p>
              <p className="text-xs text-gray-600">
                Crafted by CCS Elites
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

