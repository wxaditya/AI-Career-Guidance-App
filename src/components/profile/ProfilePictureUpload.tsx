// src/components/profile/ProfilePictureUpload.tsx
import { useState } from 'react';
import { Camera, Upload, X } from 'lucide-react';
import { UPLOADCARE_PUBLIC_KEY } from '@/config/uploadcare';

interface ProfilePictureUploadProps {
  currentImage?: string;
  onImageChange: (url: string) => void;
}

export function ProfilePictureUpload({ currentImage, onImageChange }: ProfilePictureUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(currentImage || '');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size should be less than 5MB');
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('UPLOADCARE_PUB_KEY', UPLOADCARE_PUBLIC_KEY);
      formData.append('UPLOADCARE_STORE', '1');

      const response = await fetch('https://upload.uploadcare.com/base/', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      if (data.file) {
        const imageUrl = `https://ucarecdn.com/${data.file}/`;
        setPreviewUrl(imageUrl);
        onImageChange(imageUrl);
        
        // Save to localStorage
        localStorage.setItem('userProfilePicture', imageUrl);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Failed to upload image. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    setPreviewUrl('');
    onImageChange('');
    localStorage.removeItem('userProfilePicture');
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Preview */}
      <div className="relative group">
        <div className="w-32 h-32 rounded-full overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center border-4 border-white dark:border-gray-800 shadow-xl">
          {previewUrl ? (
            <img 
              src={previewUrl} 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          ) : (
            <Camera className="w-12 h-12 text-white" />
          )}
        </div>

        {/* Remove button */}
        {previewUrl && !uploading && (
          <button
            onClick={handleRemove}
            className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-lg"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Upload overlay */}
        <label 
          htmlFor="profile-picture-upload"
          className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
        >
          {uploading ? (
            <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <Upload className="w-8 h-8 text-white" />
          )}
        </label>
        
        <input
          id="profile-picture-upload"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          disabled={uploading}
        />
      </div>

      {/* Instructions */}
      <div className="text-center">
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Profile Picture</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Click to upload (Max 5MB)
        </p>
      </div>
    </div>
  );
}