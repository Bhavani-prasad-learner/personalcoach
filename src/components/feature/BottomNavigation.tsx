
import { Link, useLocation } from 'react-router-dom';

export default function BottomNavigation() {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: 'ri-home-line' },
    { name: 'Goals', path: '/goals', icon: 'ri-flag-line' },
    { name: 'Tasks', path: '/tasks', icon: 'ri-task-line' },
    { name: 'Progress', path: '/progress', icon: 'ri-bar-chart-line' },
    { name: 'Insights', path: '/insights', icon: 'ri-brain-line' }
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="grid grid-cols-5 h-16">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex flex-col items-center justify-center space-y-1 cursor-pointer transition-colors ${
              location.pathname === item.path
                ? 'text-blue-600'
                : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            <i className={`${item.icon} text-xl`}></i>
            <span className="text-xs font-medium">{item.name}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
