// Her ilin görseli, plaka koduna (API'deki id) göre eşleştirilir.
// React Native'de require() içine değişken yazılamaz, bu yüzden
// her görsel tek tek yazılmıştır.
const ilGorselleri = {
  10: require('../assets/iller/10.jpg'), // Balıkesir
  11: require('../assets/iller/11.jpg'), // Bilecik
  16: require('../assets/iller/16.jpg'), // Bursa
  17: require('../assets/iller/17.jpg'), // Çanakkale
  18: require('../assets/iller/18.jpg'), // Çankırı (API'de Marmara olarak geçiyor)
  22: require('../assets/iller/22.jpg'), // Edirne
  34: require('../assets/iller/34.jpg'), // İstanbul
  39: require('../assets/iller/39.jpg'), // Kırklareli
  41: require('../assets/iller/41.jpg'), // Kocaeli
  54: require('../assets/iller/54.jpg'), // Sakarya
  59: require('../assets/iller/59.jpg'), // Tekirdağ
  77: require('../assets/iller/77.jpg'), // Yalova
};

export default ilGorselleri;
