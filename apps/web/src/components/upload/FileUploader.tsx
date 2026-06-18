'use client';

import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useTranslation } from 'react-i18next';
import { useFileUpload } from '@/lib/hooks/useFileUpload';

interface FileUploaderProps {
  onFilesUploaded: (files: { name: string; url: string; key: string }[]) => void;
  userPlan?: 'free' | 'week' | 'monthly' | 'annual';
  multiple?: boolean;
  accept?: Record<string, string[]>;
}

export const FileUploader: React.FC<FileUploaderProps> = ({
  onFilesUploaded,
  userPlan = 'free',
  multiple = true,
  accept = {
    'application/pdf': ['.pdf'],
    'image/*': ['.jpg', '.jpeg', '.png', '.tiff'],
    'application/msword': ['.doc'],
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    'application/vnd.ms-excel': ['.xls'],
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    'application/vnd.ms-powerpoint': ['.ppt'],
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
  },
}) => {
  const { t } = useTranslation();
  const { uploading, progress, error, uploadFile, clearError } = useFileUpload(userPlan);
  const [dragActive, setDragActive] = useState(false);

  const processFiles = async (files: File[]) => {
    const uploadedFiles = [];
    
    for (const file of files) {
      try {
        const result = await uploadFile(file, '/api/upload');
        if (result) {
          uploadedFiles.push({
            name: file.name,
            url: result.url,
            key: result.key,
          });
        }
      } catch (err) {
        console.error('Failed to upload file:', err);
      }
    }
    
    if (uploadedFiles.length > 0) {
      onFilesUploaded(uploadedFiles);
    }
  };

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    clearError();
    await processFiles(acceptedFiles);
  }, [uploadFile, onFilesUploaded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple,
    disabled: uploading,
  });

  const handleGoogleDrive = () => {
    // TODO: Implement Google Drive integration
    console.log('Google Drive integration');
  };

  const handleDropbox = () => {
    // TODO: Implement Dropbox integration
    console.log('Dropbox integration');
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-xl p-12 text-center cursor-pointer
          transition-all duration-300 ease-in-out
          ${isDragActive || dragActive
            ? 'border-blue-500 bg-blue-50 scale-105'
            : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
          }
          ${uploading ? 'opacity-50 pointer-events-none' : ''}
        `}
      >
        <input {...getInputProps()} />
        
        <div className="space-y-4">
          <svg
            className="mx-auto h-16 w-16 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          
          <div className="text-lg font-medium text-gray-700">
            {t('upload.dragDrop')}
          </div>
          
          <div className="text-sm text-gray-500">
            {t('upload.or')}{' '}
            <button
              type="button"
              className="text-blue-600 hover:text-blue-700 font-medium"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('input[type="file"]')?.click();
              }}
            >
              {t('upload.selectFiles')}
            </button>
          </div>
          
          {userPlan === 'free' && (
            <div className="text-xs text-gray-400">
              {t('limits.free.maxSize')}
            </div>
          )}
          
          {userPlan !== 'free' && (
            <div className="text-xs text-gray-400">
              {t('limits.paid.maxSize')}
            </div>
          )}
        </div>
      </div>

      {uploading && (
        <div className="mt-6">
          <div className="bg-gray-100 rounded-full h-3 overflow-hidden">
            <div
              className="bg-blue-500 h-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-center text-sm text-gray-600 mt-2">
            {t('upload.processing')} {progress}%
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="mt-6 flex justify-center gap-4">
        <button
          type="button"
          onClick={handleGoogleDrive}
          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M12 24a12 12 0 1 1 12-12 12 12 0 0 1-12 12Zm-1.17-5.285-2.15-3.613H3.515a.857.857 0 0 1-.735-1.294l5.343-9.086a.857.857 0 0 1 1.47 0l2.15 3.613h5.163a.857.857 0 0 1 .735 1.294l-5.343 9.086a.857.857 0 0 1-1.47 0Z"
            />
          </svg>
          {t('upload.fromGoogleDrive')}
        </button>
        
        <button
          type="button"
          onClick={handleDropbox}
          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M6 2L0 6l6 4 6-4L6 2zm12 0l-6 4 6 4 6-4-6-4zM0 14l6 4 6-4-6-4-6 4zm12 0l6 4 6-4-6-4-6 4z"
            />
          </svg>
          {t('upload.fromDropbox')}
        </button>
      </div>
    </div>
  );
};
