import AsyncStorage from '@react-native-async-storage/async-storage';

// Son aramalar telefonda bu anahtarla saklanır
const ANAHTAR = 'son_aramalar';
const EN_FAZLA = 5;

// Kayıtlı son aramaları döndürür (en yeni başta, hiç yoksa boş dizi)
export async function aramalariGetir() {
  const metin = await AsyncStorage.getItem(ANAHTAR);
  return metin ? JSON.parse(metin) : [];
}

// Yeni aramayı listenin başına ekler, en fazla 5 arama tutar
export async function aramaEkle(yeni) {
  const temiz = yeni.trim();
  const eskiler = await aramalariGetir();

  // Boş arama kaydedilmez
  if (temiz === '') return eskiler;

  // Aynı arama zaten varsa (büyük/küçük harf fark etmez) eskisini çıkar,
  // böylece çiplerde aynı kelime iki kez görünmez
  const kucuk = (m) => m.toLocaleLowerCase('tr-TR');
  const digerleri = eskiler.filter((m) => kucuk(m) !== kucuk(temiz));

  const liste = [temiz, ...digerleri].slice(0, EN_FAZLA);
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste));
  return liste;
}