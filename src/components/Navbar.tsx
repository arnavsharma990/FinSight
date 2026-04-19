import React, { useState } from 'react';
import { Moon, Sun, LineChart, Search, FileText, Map as MapIcon, LogIn, LogOut, User, AlertTriangle, X } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onViewChange?: (view: 'landing' | 'analyzer' | 'gst' | 'map' | 'profile') => void;
  currentView?: 'landing' | 'analyzer' | 'gst' | 'map' | 'profile';
}

export default function Navbar({ onViewChange, currentView }: NavbarProps) {
  const { theme, setTheme } = useTheme();
  const { user, openAuthModal, signOut } = useAuth();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    setShowLogoutConfirm(false);
    onViewChange?.('landing');
  };

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => onViewChange?.('landing')}
          >
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
            <LineChart className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight font-heading">FinSight</span>
        </div>
        
        {onViewChange && currentView !== 'landing' && (
          <div className="hidden md:flex items-center gap-1 bg-muted/50 p-1 rounded-lg border">
            <button
              onClick={() => onViewChange('analyzer')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                currentView === 'analyzer' 
                  ? 'bg-background shadow-sm text-foreground' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
              }`}
            >
              <FileText className="w-4 h-4" />
              Analyzer
            </button>
            <button
              onClick={() => onViewChange('gst')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                currentView === 'gst' 
                  ? 'bg-background shadow-sm text-foreground' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
              }`}
            >
              <Search className="w-4 h-4" />
              GST Search
            </button>
            <button
              onClick={() => onViewChange('map')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                currentView === 'map' 
                  ? 'bg-background shadow-sm text-foreground' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
              }`}
            >
              <MapIcon className="w-4 h-4" />
              Map
            </button>
          </div>
        )}

        <div className="flex items-center gap-2">
          {user ? (
            <div className="flex items-center gap-3 mr-2">
              <button 
                onClick={() => onViewChange?.('profile')}
                className="hidden sm:flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt="Avatar" className="w-6 h-6 rounded-full" referrerPolicy="no-referrer" />
                ) : (
                  <User className="w-4 h-4" />
                )}
                <span className="truncate max-w-[100px]">{user.displayName?.split(' ')[0] || 'User'}</span>
              </button>
              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="p-2 rounded-md hover:bg-destructive/10 hover:text-destructive transition-colors"
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <button
              onClick={openAuthModal}
              className="flex items-center gap-2 px-4 py-2 mr-2 bg-primary/10 text-primary hover:bg-primary/20 rounded-md text-sm font-medium transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden sm:inline">Sign In</span>
            </button>
          )}
        </div>
      </div>
    </nav>

    {/* Logout Confirmation Modal */}
    <AnimatePresence>
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card border rounded-2xl shadow-xl w-full max-w-sm p-6 relative m-4"
            >
              <button 
                onClick={() => setShowLogoutConfirm(false)} 
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mb-4">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Sign Out</h3>
                <p className="text-muted-foreground mb-6">Are you sure you want to sign out of your account?</p>
                <div className="flex gap-3 w-full">
                  <button 
                    onClick={() => setShowLogoutConfirm(false)} 
                    className="flex-1 px-4 py-2.5 border rounded-xl font-medium hover:bg-muted transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleSignOut} 
                    className="flex-1 px-4 py-2.5 bg-destructive text-destructive-foreground rounded-xl font-medium hover:bg-destructive/90 transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
