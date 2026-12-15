# Marmara İlleri

BSM447 Mobil Uygulama Geliştirme dersi için hazırladığım dönem ödevi.

- **Öğrenci No:** G231210012
- **Konu:** K14 · Türkiye İlleri (TürkiyeAPI)
- **Varyant:** a · Marmara Bölgesi
- **Ek kural:** 8 · Son 5 arama
- **Kalıcı veri:** AsyncStorage

## Uygulama hakkında

Uygulamayı React Native ve Expo ile yaptım. Üç ekranı var: Liste, Detay ve Kaydedilenler. Liste ile Kaydedilenler alt sekmelerde duruyor, Detay ekranı da bunların üstünde açılıyor.

İlleri uygulama açılırken `https://api.turkiyeapi.dev/v1/provinces` adresinden çekiyorum ve `region.tr` alanı Marmara olanları listeliyorum. Listenin üstündeki kutuyla il adına göre arama yapılabiliyor. Büyük/küçük harf fark etmiyor. Veri gelene kadar bir yükleniyor göstergesi dönüyor, internet yoksa hata mesajı ve "Tekrar dene" düğmesi çıkıyor.

Bir ile dokununca Detay ekranı açılıyor. Burada nüfus, yüzölçümü, rakım, kıyı ili ve büyükşehir olup olmadığı yazıyor. Nüfus yoğunluğunu nüfusu yüzölçümüne bölerek kendim hesaplıyorum. İlçeleri de nüfusu en kalabalık olandan başlayarak sıraladım. Sayıların hepsi Türkçe biçimde (15.701.602 gibi) yazılıyor.

Detay ekranındaki "Kaydet" düğmesiyle ili kaydedebiliyorsunuz. Kaydedilen iller AsyncStorage'da tutulduğu için uygulamayı kapatıp açınca da Kaydedilenler sekmesinde duruyor.

Ek kuralım son 5 aramaydı. Arama kutusunun altında yaptığım son 5 arama çip olarak görünüyor, birine dokununca o arama tekrar yapılıyor. Bu aramalar da AsyncStorage'da saklanıyor.

**Not:** API'de Çankırı'nın bölgesi "Marmara" olarak geçiyor. Kartta süzmenin `region.tr` alanına göre yapılması istendiği için veriye dokunmadım, bu yüzden listede 12 il görünüyor.

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](screenshots/liste.png) | ![Detay](screenshots/detay.png) | ![Kaydedilenler](screenshots/kaydedilenler.png) |

## Bağlantılar

- **APK:** https://github.com/sar3bucuk/bsm447-odev-G231210012/releases/tag/v1.0
- **Ekran kaydı:** https://youtube.com/shorts/38UGbbqNjmk

## Klasörler

- `App.js`: navigasyon (alt sekmeler ve Detay)
- `src/screens/`: Liste, Detay ve Kaydedilenler ekranları
- `src/bilesenler/IlSatiri.js`: listedeki il satırı
- `src/depolama/`: kaydedilen iller ve son aramalar
- `src/tema.js`: renkler ve yazı tipi
- `src/ilGorselleri.js`: il görselleri

## Çalıştırmak için

```bash
npm install
npx expo start
```
