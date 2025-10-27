import React, { useState } from 'react';
import { Home, Search, MessageCircle, User, FileText, Building2, Bell, Menu, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { ProfileMenu } from './profile/ProfileMenu';
import { NotificationBell } from './notifications/NotificationBell';
import { useNotificationContext } from '../contexts/NotificationContext';

interface NavigationProps {
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPath = '/', onNavigate }) => {
  const { user, toggleProfile, toggleDeals, toggleMessages, toggleConnections, togglePostDeal } = useAuth();
  const { unreadCount } = useNotificationContext();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleNavigation = (path: string) => {
    switch (path) {
      case '/':
        // Already on home, close any open panels
        break;
      case '/discover':
        toggleDeals();
        break;
      case '/public-records':
        window.location.href = '/public-records';
        break;
      case '/messages':
        toggleMessages();
        break;
      case '/connections':
        toggleConnections();
        break;
      case '/post-deal':
        togglePostDeal();
        break;
      case '/profile':
        toggleProfile();
        break;
      default:
        if (onNavigate) {
          onNavigate(path);
        }
    }
    setShowMobileMenu(false);
  };

  const navItems = [
    { path: '/', icon: Home, label: 'Home', desktop: true },
    { path: '/discover', icon: Search, label: 'Discover', desktop: true },
    { path: '/post-deal', icon: Building2, label: 'Post Deal', desktop: true },
    { path: '/public-records', icon: FileText, label: 'Records' },
    { path: '/messages', icon: MessageCircle, label: 'Messages', desktop: true },
    { path: '/connections', icon: User, label: 'Network', desktop: false },
  ];

  return (
    <nav className="sticky top-0 bg-gradient-primary shadow-lg z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => handleNavigation('/')}
            className="flex items-center space-x-3 flex-shrink-0 hover:opacity-80 transition-opacity"
          >
            <Building2 className="h-8 w-8 text-accent-500" />
            <span className="text-xl font-bold text-white tracking-wide font-serif">
              KingdomTap
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 flex-1 justify-center max-w-2xl">
            {navItems.filter(item => item.desktop !== false && item.path !== '/').map(({ path, icon: Icon, label }) => (
              <button
                key={path}
                onClick={() => handleNavigation(path)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all transform hover:scale-105 whitespace-nowrap ${
                  currentPath === path
                    ? 'text-accent-500 bg-white/10'
                    : 'text-white hover:text-accent-500 hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-3 flex-shrink-0">
            {/* Notifications */}
            <div className="hidden md:block">
              <NotificationBell count={unreadCount} onClick={() => {}} />
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2 hover:bg-white/10 rounded-lg px-3 py-2 transition-colors"
              >
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-accent-100"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-accent-50 text-accent-500 flex items-center justify-center font-bold text-sm">
                    {user?.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                )}
                <span className="hidden lg:block text-white text-sm font-medium max-w-24 truncate">
                  {user?.name || 'User'}
                </span>
              </button>

              <ProfileMenu 
                isOpen={showProfileMenu} 
                onClose={() => setShowProfileMenu(false)} 
              />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {showMobileMenu ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden border-t border-white/10 py-3">
            <div className="flex flex-col space-y-2">
              {navItems.filter(item => item.path !== '/').map(({ path, icon: Icon, label }) => (
                <button
                  key={path}
                  onClick={() => handleNavigation(path)}
                  className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    currentPath === path
                      ? 'text-accent-500 bg-white/10'
                      : 'text-white hover:text-accent-500 hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{label}</span>
                </button>
              ))}
              
              {/* Mobile Notifications */}
              <div className="px-4 py-2">
                <NotificationBell count={unreadCount} onClick={() => {}} />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;