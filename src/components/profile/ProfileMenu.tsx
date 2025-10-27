import React, { useRef, useEffect } from 'react';
import { Settings, LogOut, Camera } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { processImage } from '../../utils/images';
import { LocalStorageService } from '../../services/storage/localStorageService';

interface ProfileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProfileMenu({ isOpen, onClose }: ProfileMenuProps) {
  const { user, signOut, toggleProfile } = useAuth();
  const menuRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = React.useState(false);
  const [avatar, setAvatar] = React.useState<string | null>(LocalStorageService.getAvatar());

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  const handleSignOut = async () => {
    try {
      onClose(); // Close menu before signing out
      await signOut();
    } catch (error) {
      console.error('Failed to sign out:', error);
    }
  };

  const handleProfileClick = () => {
    onClose(); // Close menu before navigating
    toggleProfile();
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);

      // Process the image
      const processedImage = await processImage(file);
      
      // Save to local storage
      LocalStorageService.saveAvatar(processedImage);
      
      // Update state
      setAvatar(processedImage);

    } catch (error) {
      console.error('Failed to update profile photo:', error);
    } finally {
      setIsUploading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop for mobile */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={onClose}
      />

      {/* Menu */}
      <div
        ref={menuRef}
        className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-lg py-2 border border-neutral-100/50 z-50"
      >
        <div className="px-4 py-2 border-b border-neutral-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="relative">
              {avatar ? (
                <img
                  src={avatar}
                  alt={user?.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-primary-50 text-primary-500 flex items-center justify-center font-bold">
                  {user?.name?.[0]?.toUpperCase()}
                </div>
              )}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-1 -right-1 p-1 bg-accent-500 text-white rounded-full hover:bg-accent-600 transition-colors"
                disabled={isUploading}
              >
                <Camera className="w-3 h-3" />
              </button>
            </div>
            <div>
              <div className="font-medium text-primary-600">{user?.name}</div>
              <div className="text-sm text-primary-400">{user?.email}</div>
            </div>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePhotoUpload}
          />
        </div>
        
        <button
          onClick={handleProfileClick}
          className="w-full px-4 py-2 text-left hover:bg-neutral-50 flex items-center text-primary-600"
        >
          <Settings className="w-4 h-4 mr-2" />
          Settings
        </button>

        <button
          onClick={handleSignOut}
          className="w-full px-4 py-2 text-left hover:bg-neutral-50 flex items-center text-red-600"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </button>
      </div>
    </>
  );
}