# Marmara İlleri

BSM447 Mobil Uygulama Geliştirme dersi dönem ödevi.

| | |
|---|---|
| **Öğrenci No** | G231210012 |
| **Konu** | K14 · Türkiye İlleri (TürkiyeAPI) |
| **Varyant** | a · Marmara Bölgesi |
| **Ek kural** | 8 · Son 5 arama |
| **Kalıcı veri yöntemi** | AsyncStorage |

## Uygulama

React Native + Expo ile geliştirilmiş, üç ekranlı bir uygulama. Liste ve Kaydedilenler alt sekmelerde (Bottom Tab Navigator), Detay ekranı Stack Navigator ile bunların üstünde açılır.

- **Liste:** İller uygulama açılınca `https://api.turkiyeapi.dev/v1/provinces` adresinden çekilir ve `region.tr` alanı "Marmara" olanlar listelenir. Arama kutusu büyük/küçük harfe duyarsızdır. Veri yüklenirken gösterge döner, yüklenemezse hata mesajı ve "Tekrar dene" düğmesi çıkar.
- **Detay:** İlin nüfusu, yüzölçümü, nüfus yoğunluğu (nüfus ÷ yüzölçümü), rakımı, kıyı ve büyükşehir bilgisi ile nüfusa göre sıralı ilçeleri. Sayılar `toLocaleString("tr-TR")` ile biçimlendirilir. "Kaydet / Kaydedilenlerden çıkar" düğmesi bu ekrandadır.
- **Kaydedilenler:** Kaydedilen iller AsyncStorage'da saklanır; uygulama kapatılıp açılınca yerinde durur.
- **Son 5 arama (ek kural):** Arama kutusunun altında son 5 arama çip olarak görünür, dokununca o arama yapılır. Aramalar da AsyncStorage'da saklanır.

> Not: TürkiyeAPI'nin verisinde Çankırı'nın `region.tr` alanı "Marmara" olarak geçtiği için listede 12 il görünür. Kartta istendiği gibi süzme bu alana göre yapılmış, veri elle düzeltilmemiştir.

## Ekran Görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](screenshots/liste.png) | ![Detay](screenshots/detay.png) | ![Kaydedilenler](screenshots/kaydedilenler.png) |

## Bağlantılar

- **APK:** https://github.com/sar3bucuk/bsm447-odev-G231210012/releases/tag/v1.0
- **Ekran kaydı (en fazla 1 dk):** https://youtube.com/playlist?list=PLZBtnQnyW2rU&si=g8X4zBHHugTyvzuN

## Proje yapısı

```
App.js                      Navigasyon (Bottom Tab + Stack)
src/tema.js                 Renkler ve yazı tipi
src/ilGorselleri.js         İl görselleri (plaka koduna göre)
src/bilesenler/IlSatiri.js  Liste ve Kaydedilenler'deki il satırı
src/screens/                Liste, Detay ve Kaydedilenler ekranları
src/depolama/               AsyncStorage: kaydedilen iller ve son aramalar
```

## Çalıştırma

```bash
npm install
npx expo start
```
