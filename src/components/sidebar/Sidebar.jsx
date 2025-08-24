import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { 
  Home, 
  Users, 
  Calendar, 
  TrendingUp, 
  MessageCircle, 
  Settings, 
  Bell,
  Search,
  Plus,
  Menu,
  X,
  ChevronRight,
  Star,
  Hash
} from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();
  const { user } = useAuth();
  const [expandedSections, setExpandedSections] = useState({});

  const navigationItems = [
    {
      title: 'Main',
      items: [
        { name: 'Dashboard', icon: Home, path: '/', badge: null },
        { name: 'Communities', icon: Users, path: '/communities', badge: '3' },
        { name: 'Events', icon: Calendar, path: '/events', badge: null },
        { name: 'Messages', icon: MessageCircle, path: '/messages', badge: '12' },
      ]
    },
    {
      title: 'Discover',
      items: [
        { name: 'Trending', icon: TrendingUp, path: '/trending', badge: null },
        { name: 'Popular', icon: Star, path: '/popular', badge: null },
        { name: 'Categories', icon: Hash, path: '/categories', badge: null },
      ]
    },
    {
      title: 'Personal',
      items: [
        { name: 'Notifications', icon: Bell, path: '/notifications', badge: '5' },
        { name: 'Settings', icon: Settings, path: '/settings', badge: null },
      ]
    }
  ];

  const toggleSection = (title) => {
    setExpandedSections(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}
      
      
      {/* Sidebar */}
      <div className={`
        fixed top-0 lg:top-16 left-0 h-[100vh] bg-white border-r border-gray-200 shadow-lg z-50 transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:shadow-none lg:h-[calc(100vh-65px)]
        w-80 lg:w-64
      `}>
        
        
        {/* User Profile - Fixed */}
        <div className="p-4 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-10 h-10 rounded-full border-2 border-primary-100"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
              <p className="text-xs text-gray-500 truncate">{user?.email}</p>
            </div>
            <ChevronRight className="h-4 w-4 text-gray-400" />
          </div>
        </div>

        {/* Quick Actions - Fixed */}
        <div className="p-4 border-b border-gray-200 flex-shrink-0">
          <div className="grid grid-cols-2 gap-2">
            <button className="flex items-center justify-center space-x-2 px-3 py-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors">
              <Plus className="h-4 w-4" />
              <span className="text-sm font-medium">Create</span>
            </button>
            <button className="flex items-center justify-center space-x-2 px-3 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
              <Search className="h-4 w-4" />
              <span className="text-sm font-medium">Search</span>
            </button>
          </div>
        </div>

        {/* Navigation - Scrollable */}
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
          <nav className="p-4 space-y-6">
            {navigationItems.map((section) => (
              <div key={section.title}>
                <button
                  onClick={() => toggleSection(section.title)}
                  className="flex items-center justify-between w-full text-left mb-3 group"
                >
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider group-hover:text-gray-600 transition-colors">
                    {section.title}
                  </h3>
                  <ChevronRight 
                    className={`h-4 w-4 text-gray-400 transition-transform ${
                      expandedSections[section.title] ? 'rotate-90' : ''
                    }`} 
                  />
                </button>
                
                <div className={`space-y-1 ${expandedSections[section.title] === false ? 'hidden' : ''}`}>
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => {
                          // Only close sidebar on mobile
                          if (window.innerWidth < 1024) {
                            toggleSidebar();
                          }
                        }}
                        className={`
                          flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group
                          ${isActive(item.path) 
                            ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-500' 
                            : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                          }
                        `}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className={`h-5 w-5 ${
                            isActive(item.path) ? 'text-primary-600' : 'text-gray-400 group-hover:text-gray-600'
                          }`} />
                          <span>{item.name}</span>
                        </div>
                        {item.badge && (
                          <span className={`
                            inline-flex items-center justify-center px-2 py-1 text-xs font-bold rounded-full
                            ${isActive(item.path) 
                              ? 'bg-primary-100 text-primary-800' 
                              : 'bg-gray-100 text-gray-600'
                            }
                          `}>
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Footer - Fixed */}
        <div className="p-4 border-t border-gray-200 flex-shrink-0">
          <div className="text-center">
            <p className="text-xs text-gray-500">CommunityHub v2.0</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
