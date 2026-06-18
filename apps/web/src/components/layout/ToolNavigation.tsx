'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { useRouter } from 'next/router';

const toolCategories = {
  editSign: [
    { slug: 'edit-pdf', name: 'Edit PDF', icon: '✏️' },
    { slug: 'sign-pdf', name: 'Sign PDF', icon: '✍️' },
    { slug: 'annotate', name: 'Annotate', icon: '📝' },
    { slug: 'flatten', name: 'Flatten', icon: '📄' },
  ],
  split: [
    { slug: 'split-pdf', name: 'Split PDF', icon: '✂️' },
    { slug: 'extract-pages', name: 'Extract Pages', icon: '📑' },
    { slug: 'remove-pages', name: 'Remove Pages', icon: '🗑️' },
  ],
  merge: [
    { slug: 'merge-pdf', name: 'Merge PDF', icon: '🔗' },
    { slug: 'alternate-mix', name: 'Alternate & Mix', icon: '🔀' },
  ],
  convert: [
    { slug: 'pdf-to-word', name: 'PDF to Word', icon: '📝' },
    { slug: 'pdf-to-excel', name: 'PDF to Excel', icon: '📊' },
    { slug: 'pdf-to-powerpoint', name: 'PDF to PowerPoint', icon: '📊' },
    { slug: 'pdf-to-jpg', name: 'PDF to JPG', icon: '🖼️' },
    { slug: 'pdf-to-png', name: 'PDF to PNG', icon: '🖼️' },
    { slug: 'word-to-pdf', name: 'Word to PDF', icon: '📄' },
    { slug: 'excel-to-pdf', name: 'Excel to PDF', icon: '📄' },
    { slug: 'html-to-pdf', name: 'HTML to PDF', icon: '🌐' },
  ],
  security: [
    { slug: 'protect-pdf', name: 'Protect PDF', icon: '🔒' },
    { slug: 'unlock-pdf', name: 'Unlock PDF', icon: '🔓' },
    { slug: 'redact', name: 'Redact', icon: '⬛' },
  ],
  compress: [
    { slug: 'compress-pdf', name: 'Compress PDF', icon: '🗜️' },
    { slug: 'optimize-pdf', name: 'Optimize PDF', icon: '⚡' },
  ],
  utilities: [
    { slug: 'rotate-pdf', name: 'Rotate PDF', icon: '🔄' },
    { slug: 'crop-pdf', name: 'Crop PDF', icon: '✂️' },
    { slug: 'resize-pdf', name: 'Resize PDF', icon: '📏' },
    { slug: 'watermark', name: 'Watermark', icon: '©️' },
    { slug: 'page-numbers', name: 'Page Numbers', icon: '🔢' },
    { slug: 'header-footer', name: 'Header & Footer', icon: '📝' },
    { slug: 'ocr-pdf', name: 'OCR PDF', icon: '🔍' },
    { slug: 'repair-pdf', name: 'Repair PDF', icon: '🔧' },
  ],
};

export const ToolNavigation: React.FC = () => {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { locale } = router;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href={`/${locale === 'en' ? '' : `/${locale}`}`} className="text-2xl font-bold text-blue-600">
            PDF SaaS
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <a href="#edit-sign" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t('nav.editSign')}
            </a>
            <a href="#split" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t('nav.split')}
            </a>
            <a href="#merge" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t('nav.merge')}
            </a>
            <a href="#convert" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t('nav.convert')}
            </a>
            <a href="#security" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t('nav.security')}
            </a>
            <a href="#compress" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t('nav.compress')}
            </a>
            <a href="#utilities" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t('nav.utilities')}
            </a>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="text-sm text-gray-600 hover:text-gray-800">
              {t('cta.login')}
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
              {t('cta.signup')}
            </button>
          </div>
        </div>
      </div>
      
      {/* Tool Categories Dropdown */}
      <div className="border-t border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {Object.entries(toolCategories).map(([category, tools]) => (
              <div key={category} className="space-y-2">
                <h3 className="font-semibold text-gray-900 capitalize text-sm">
                  {t(`nav.${category}`)}
                </h3>
                <ul className="space-y-1">
                  {tools.map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        href={`/${locale === 'en' ? '' : `/${locale}`}/${tool.slug}`}
                        className="text-sm text-gray-600 hover:text-blue-600 flex items-center gap-2 transition-colors"
                      >
                        <span>{tool.icon}</span>
                        <span>{tool.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
