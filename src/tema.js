import { Platform } from 'react-native';

// Uygulamanın mavi renk paleti
export const renk = {
  koyuMavi: '#0D47A1',
  mavi: '#1565C0',
  acikMavi: '#E3F2FD',
  zemin: '#F4F9FF',
  zebraAcik: '#FFFFFF',
  zebraKoyu: '#E3F0FC',
  yazi: '#0B2545',
  yaziSoluk: '#4A6785',
  cizgi: '#BBD6F2',
  sil: '#C62828',
};

// Yazı tipi: iPhone'da Avenir Next, Android'de sistemin sans-serif yazı tipi
export const yaziTipi = Platform.select({
  ios: 'Avenir Next',
  android: 'sans-serif',
  default: 'System',
});