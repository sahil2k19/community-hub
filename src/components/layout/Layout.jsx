import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Header from '../common/Header';
import Sidebar from '../sidebar/Sidebar';
import Footer from '../common/Footer';

const Layout = ({ children }) => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header toggleSidebar={toggleSidebar} showSidebar={!!user} />
      
      <div className="flex flex-1">
        {/* Sidebar - Only show when user is logged in */}
        {user && (
          <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
        )}
        
        {/* Main Content */}
        <main className={` h-[calc(100vh-65px)]
          flex-1 overflow-y-auto  overflow-y-scroll
          scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-300
          ${user ? '' : ''}
        `}>
          {children}
        </main>
      </div>
      
      {!user && <Footer />}
    </div>
  );
};

export default Layout;

