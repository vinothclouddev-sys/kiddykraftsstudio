import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shirt, Camera, LayoutGrid, Home, User } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path 
    ? "text-brand-600 border-b-2 border-brand-600" 
    : "text-gray-500 hover:text-brand-500";

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-brand-500 p-1.5 rounded-lg">
                 <Shirt className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">Kiddy<span className="text-brand-500">Krafts</span></span>
            </div>
            <div className="hidden sm:ml-10 sm:flex sm:space-x-8">
              <Link to="/" className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${isActive('/')}`}>
                <Home className="w-4 h-4 mr-2" />
                Dashboard
              </Link>
              <Link to="/models" className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${isActive('/models')}`}>
                <User className="w-4 h-4 mr-2" />
                Models
              </Link>
              <Link to="/wardrobe" className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${isActive('/wardrobe')}`}>
                <LayoutGrid className="w-4 h-4 mr-2" />
                Wardrobe
              </Link>
              <Link to="/studio" className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${isActive('/studio')}`}>
                <Camera className="w-4 h-4 mr-2" />
                Try-On Studio
              </Link>
            </div>
          </div>
          <div className="flex items-center">
             <button className="bg-accent hover:bg-accent-hover text-white text-sm font-medium px-4 py-2 rounded-full shadow-md transition-colors">
                Free Quote
             </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu placeholder */}
    </nav>
  );
};

export default Navbar;