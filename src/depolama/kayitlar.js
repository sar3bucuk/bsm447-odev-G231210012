import AsyncStorage from '@react-native-async-storage/async-storage';

// Kaydedilen iller telefonda bu anahtarla saklanır
const ANAHTAR = 'kaydedilen_iller';

// Kaydedilen illerin dizisini döndürür (hiç kayıt yoksa boş dizi)
export async function kayitlariGetir() {
  const metin = await AsyncStorage.getItem(ANAHTAR);
  return metin ? JSON.parse(metin) : [];
}

// Verilen diziyi kalıcı olarak kaydeder
async function kayitlariYaz(kayitlar) {
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(kayitlar));
}

export async function kaydet(il) {
  const kayitlar = await kayitlariGetir();
  await kayitlariYaz([...kayitlar, il]);
}

export async function kayittanCikar(id) {
  const kayitlar = await kayitlariGetir();
  await kayitlariYaz(kayitlar.filter((il) => il.id !== id));
}
