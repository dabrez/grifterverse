import Logo from './Logo';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Search */}
          <div className="flex items-center gap-4 flex-1">
            <Logo />
            <div className="flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search for grifts..."
                className="w-full px-4 py-2 bg-gray-100 rounded-md text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-6 ml-8">
            <NavItem icon="🏠" label="Feed" active />
            <NavItem icon="👥" label="My Network" badge="0" />
            <NavItem icon="💼" label="Side Hustles" />
            <NavItem icon="📧" label="Cold DMs" />
          </nav>

          {/* Premium Button */}
          <button className="ml-8 px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-semibold rounded-md hover:from-yellow-500 hover:to-yellow-600 transition-all">
            Try Grift Premium for $0
          </button>
        </div>
      </div>
    </header>
  );
};

const NavItem = ({
  icon,
  label,
  active = false,
  badge
}: {
  icon: string;
  label: string;
  active?: boolean;
  badge?: string;
}) => {
  return (
    <button
      className={`flex flex-col items-center gap-1 px-3 py-2 transition-colors relative ${
        active ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span className="text-xs font-medium">{label}</span>
      {badge && (
        <span className="absolute top-1 right-1 bg-blue-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
          {badge}
        </span>
      )}
    </button>
  );
};

export default Header;
