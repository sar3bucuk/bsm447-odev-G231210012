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

React Native + Expo ile geliştirilmiş, üç ekranlı bir uygulama:

- **Liste:** Marmara Bölgesi'ndeki illeri `https://api.turkiyeapi.dev/v1/provinces` adresinden çeker, `region.tr` alanına göre süzer ve listeler. Üstteki arama kutusu listeyi süzer.
- **Detay:** Seçilen ilin yüzölçümü, rakımı, kıyı ili ve büyükşehir olup olmadığı, nüfus yoğunluğu ve nüfusa göre sıralı ilçe listesi. "Kaydet / Kaydedilenlerden çıkar" düğmesi bu ekranda.
- **Kaydedilenler:** Kaydedilen iller. Uygulama kapatılıp açılınca kayıtlar korunur.

Ek kural: arama kutusunun altında son 5 arama çip olarak görünür, çipe dokununca o arama tekrar yapılır.

## Ekran Görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| _eklenecek_ | _eklenecek_ | _eklenecek_ |

## Bağlantılar

- **APK:** _eklenecek_
- **Ekran kaydı:** _eklenecek_

## Çalıştırma

```bash
npm install
npx expo start
```
