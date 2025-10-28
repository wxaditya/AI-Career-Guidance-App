// src/components/profile/DocumentUpload.tsx
import { useState } from 'react';
import { FileText, Upload, Download, X, CheckCircle } from 'lucide-react';
import { UPLOADCARE_PUBLIC_KEY } from '@/config/uploadcare';

interface DocumentUploadProps {
  currentDocument?: string;
  onDocumentChange: (url: string, filename: string) => void;
  label?: string;
  acceptedTypes?: string;
}

export function DocumentUpload({ 
  currentDocument, 
  onDocumentChange,
  label = "Resume/CV",
  acceptedTypes = ".pdf,.doc,.docx"
}: DocumentUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [documentUrl, setDocumentUrl] = useState(currentDocument || '');
  const [fileName, setFileName] = useState('');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (max 10MB for documents)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size should be less than 10MB');
      return;
    }

    setUploading(true);
    setFileName(file.name);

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
        const fileUrl = `https://ucarecdn.com/${data.file}/${file.name}`;
        setDocumentUrl(fileUrl);
        onDocumentChange(fileUrl, file.name);
        
        // Save to localStorage
        localStorage.setItem('userResume', JSON.stringify({ url: fileUrl, name: file.name }));
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Failed to upload document. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    setDocumentUrl('');
    setFileName('');
    onDocumentChange('', '');
    localStorage.removeItem('userResume');
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </label>

      {documentUrl ? (
        // Uploaded document display
        <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {fileName || 'Uploaded Document'}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Successfully uploaded</p>
            </div>
          </div>
          <div className="flex gap-2">
            <a
              href={documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-green-100 dark:hover:bg-green-900/40 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4 text-green-600 dark:text-green-400" />
            </a>
            <button
              onClick={handleRemove}
              className="p-2 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-red-600 dark:text-red-400" />
            </button>
          </div>
        </div>
      ) : (
        // Upload button
        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl hover:border-indigo-500 dark:hover:border-indigo-400 transition-all cursor-pointer bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            {uploading ? (
              <>
                <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-3"></div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Uploading...</p>
              </>
            ) : (
              <>
                <Upload className="w-10 h-10 text-gray-400 mb-3" />
                <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-semibold">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  PDF, DOC, DOCX (Max 10MB)
                </p>
              </>
            )}
          </div>
          <input
            type="file"
            accept={acceptedTypes}
            onChange={handleFileChange}
            className="hidden"
            disabled={uploading}
          />
        </label>
      )}
    </div>
  );
}