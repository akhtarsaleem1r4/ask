import { useCallback, useState } from 'react';

const MAX_FILE_SIZE_FREE = 10 * 1024 * 1024; // 10MB
const MAX_FILE_SIZE_PAID = 500 * 1024 * 1024; // 500MB

export function useFileUpload(userPlan: 'free' | 'week' | 'monthly' | 'annual') {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const validateFile = useCallback((file: File): boolean => {
    const maxSize = userPlan === 'free' ? MAX_FILE_SIZE_FREE : MAX_FILE_SIZE_PAID;
    
    if (file.size > maxSize) {
      setError('File exceeds maximum size limit');
      return false;
    }
    
    const allowedTypes = [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'image/tiff',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    ];
    
    if (!allowedTypes.includes(file.type)) {
      setError('Invalid file type. Only PDF, images, and Office documents are allowed.');
      return false;
    }
    
    return true;
  }, [userPlan]);

  const uploadFile = useCallback(async (file: File, endpoint: string) => {
    if (!validateFile(file)) {
      return null;
    }

    setUploading(true);
    setError(null);
    setProgress(0);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const xhr = new XMLHttpRequest();
      
      return new Promise<{ url: string; key: string }>((resolve, reject) => {
        xhr.upload.addEventListener('progress', (e) => {
          if (e.lengthComputable) {
            setProgress(Math.round((e.loaded / e.total) * 100));
          }
        });

        xhr.addEventListener('load', () => {
          if (xhr.status === 200) {
            resolve(JSON.parse(xhr.responseText));
          } else {
            reject(new Error(xhr.statusText));
          }
        });

        xhr.addEventListener('error', () => {
          setError('Upload failed');
          reject(new Error('Upload failed'));
        });

        xhr.open('POST', endpoint);
        xhr.send(formData);
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
      return null;
    } finally {
      setUploading(false);
    }
  }, [validateFile]);

  return {
    uploading,
    progress,
    error,
    uploadFile,
    validateFile,
    clearError: () => setError(null),
  };
}
