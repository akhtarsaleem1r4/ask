import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      'nav.editSign': 'Edit & Sign',
      'nav.split': 'Split',
      'nav.merge': 'Merge',
      'nav.convert': 'Convert',
      'nav.security': 'Security',
      'nav.compress': 'Compress',
      'nav.utilities': 'Utilities',
      
      // Tools
      'tool.merge.title': 'Merge PDF files',
      'tool.merge.description': 'Combine PDFs in the order you want with the easiest PDF merger available.',
      'tool.split.title': 'Split PDF',
      'tool.split.description': 'Separate one page or a whole set for easy conversion into independent PDF files.',
      'tool.compress.title': 'Compress PDF',
      'tool.compress.description': 'Reduce file size while optimizing for maximal PDF quality.',
      
      // Upload
      'upload.dragDrop': 'Drag and drop your PDF here',
      'upload.or': 'or',
      'upload.selectFiles': 'select files',
      'upload.fromGoogleDrive': 'from Google Drive',
      'upload.fromDropbox': 'from Dropbox',
      'upload.processing': 'Processing...',
      'upload.complete': 'Complete',
      
      // Freemium limits
      'limits.free.maxSize': 'Max file size: 10 MB',
      'limits.paid.maxSize': 'Max file size: 500 MB',
      'limits.hourlyTasks': 'Tasks per hour',
      
      // Privacy
      'privacy.deleted': 'Files permanently deleted after processing',
      'privacy.secure': '256-bit SSL encryption',
      
      // CTA
      'cta.signup': 'Sign up free',
      'cta.login': 'Log in',
      'cta.upgrade': 'Upgrade to Pro',
      'cta.download': 'Download',
      
      // Payment plans
      'plan.free.name': 'Free',
      'plan.free.price': '$0',
      'plan.week.name': 'Web Week Pass',
      'plan.week.price': '$5',
      'plan.week.period': '7 days',
      'plan.monthly.name': 'Web Monthly',
      'plan.monthly.price': '$7.50',
      'plan.monthly.period': 'per month',
      'plan.annual.name': 'Desktop+Web Annual',
      'plan.annual.price': '$63',
      'plan.annual.period': 'per year',
      
      // Footer
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms of Service',
      'footer.security': 'Security',
      'footer.contact': 'Contact',
      
      // Errors
      'error.fileTooLarge': 'File is too large for free users',
      'error.invalidFileType': 'Invalid file type',
      'error.uploadFailed': 'Upload failed, please try again',
      'error.rateLimitExceeded': 'Rate limit exceeded. Please try again later.',
    },
  },
  de: {
    translation: {
      'nav.editSign': 'Bearbeiten & Signieren',
      'nav.split': 'Teilen',
      'nav.merge': 'Zusammenführen',
      'nav.convert': 'Konvertieren',
      'nav.security': 'Sicherheit',
      'nav.compress': 'Komprimieren',
      'nav.utilities': 'Werkzeuge',
      'upload.dragDrop': 'PDF hierher ziehen',
      'upload.or': 'oder',
      'upload.selectFiles': 'Dateien auswählen',
      'privacy.deleted': 'Dateien werden nach der Verarbeitung endgültig gelöscht',
    },
  },
  ja: {
    translation: {
      'nav.editSign': '編集と署名',
      'nav.split': '分割',
      'nav.merge': '結合',
      'nav.convert': '変換',
      'nav.security': 'セキュリティ',
      'nav.compress': '圧縮',
      'nav.utilities': 'ユーティリティ',
      'upload.dragDrop': 'PDF をここにドラッグ',
      'upload.or': 'または',
      'upload.selectFiles': 'ファイルを選択',
      'privacy.deleted': '処理後、ファイルは完全に削除されます',
    },
  },
  ar: {
    translation: {
      'nav.editSign': 'تحرير وتوقيع',
      'nav.split': 'تقسيم',
      'nav.merge': 'دمج',
      'nav.convert': 'تحويل',
      'nav.security': 'الأمان',
      'nav.compress': 'ضغط',
      'nav.utilities': 'أدوات',
      'upload.dragDrop': 'اسحب ملف PDF وأفلته هنا',
      'privacy.deleted': 'يتم حذف الملفات نهائيًا بعد المعالجة',
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['path', 'navigator'],
      caches: ['cookie'],
    },
  });

export default i18n;
