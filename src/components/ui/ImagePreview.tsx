
'use client';

import { useState } from 'react';

interface ImagePreviewProps {
  url: string;
}

export function ImagePreview({ url }: ImagePreviewProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getFileId = (url: string) => {
    const match = url.match(/id=([a-zA-Z0-9_-]+)/);
    return match ? match[1] : null;
  };

  const fileId = getFileId(url);

  if (!fileId) {
    return <p className="text-red-500">Invalid URL</p>;
  }

  const previewUrl = `https://drive.google.com/uc?id=${fileId}`;

  return (
    <>
      <img
        src={previewUrl}
        alt="Preview"
        className="w-16 h-16 object-cover cursor-pointer"
        onClick={() => setIsModalOpen(true)}
      />
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          onClick={() => setIsModalOpen(false)}
        >
          <img src={previewUrl} alt="Full size" className="max-w-full max-h-full" />
        </div>
      )}
    </>
  );
}
