'use client';

import React, { FC, useEffect, useState } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';

interface Props {
  isFree: boolean;
  title: string;
  description: string;
  author: string;
  downloads: number;
  pdf: string;             
}

const PdfCard: FC<Props> = ({
  isFree,
  title,
  description,
  author,
  downloads,
  pdf,
}) => {
  const [size, setSize] = useState<string>('…');
  const [showPdf, setShowPdf] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch(pdf, { method: 'HEAD', signal: controller.signal })
      .then((res) => {
        const bytes = Number(res.headers.get('content-length') ?? '0');
        setSize(formatBytes(bytes));
      })
      .catch(() => setSize('—'));

    return () => controller.abort();
  }, [pdf]);

  const formatBytes = (bytes: number): string => {
    if (!bytes) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
  };

  return (
    <>
      <div className="max-w-sm bg-white rounded-xl shadow-sm border border-gray-100 p-4 space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <Download className="w-5 h-5 text-gray-800" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">PDF</p>
              <p className="text-xs text-gray-500">{size}</p>   
            </div>
          </div>

          {isFree && (
            <span className="px-3 py-1 text-md font-bold text-green-700 bg-green-100 border rounded-full">
              Free
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 line-clamp-2">{title}</h3>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-3">{description}</p>

        <hr className="border-gray-200" />

        {/* Footer */}
        <div className="flex items-center justify-between text-sm">
          <div>
            <p className="text-gray-500">By {author}</p>
            <p className="text-gray-400">
              {downloads.toLocaleString('en-BD')} downloads
            </p>
          </div>

          <button
            onClick={() => setShowPdf(true)}
            className="cursor-pointer flex items-center gap-1.5 px-3 py-1.5 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View</span>
          </button>
        </div>
      </div>

      {/* MODAL */}
      {showPdf && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4">
          <div className="relative w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden">
            <button
              onClick={() => setShowPdf(false)}
              className="cursor-pointer absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-md hover:bg-gray-100"
            >
              <X className="w-5 h-5 text-gray-700" />
            </button>
            <iframe src={pdf} className="w-full h-[80vh]" title={title} allowFullScreen />
          </div>
        </div>
      )}
    </>
  );
};

export default PdfCard;