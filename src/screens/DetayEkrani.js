import { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { kayitlariGetir, kaydet, kayittanCikar } from '../depolama/kayitlar';
import { renk, yaziTipi } from '../tema';

// Sayıları Türkçe biçimde yazar: 15701602 → "15.701.602"
const bicimle = (sayi) => sayi.toLocaleString('tr-TR');

// Küçük bilgi kutusu: üstte etiket, altta değer
function BilgiKutusu({ etiket, deger }) {
  return (
    <View style={styles.kutu}>
      <Text style={styles.kutuEtiket}>{etiket}</Text>
      <Text style={styles.kutuDeger}>{deger}</Text>
    </View>
  );
}

export default function DetayEkrani({ route }) {
  // Seçilen il navigasyon parametresiyle gelir
  const { il } = route.params;
  const [kayitli, setKayitli] = useState(false);

  // Ekran açılınca bu il daha önce kaydedilmiş mi diye bak
  useEffect(() => {
    kayitlariGetir().then((kayitlar) => {
      setKayitli(kayitlar.some((k) => k.id === il.id));
    });
  }, [il.id]);

  // Düğmeye basınca kayıtlıysa çıkar, değilse kaydet
  async function dugmeyeBasildi() {
    if (kayitli) {
      await kayittanCikar(il.id);
    } else {
      await kaydet(il);
    }
    setKayitli(!kayitli);
  }

  // Nüfus yoğunluğu = nüfus ÷ yüzölçümü (kişi/km²)
  const yogunluk = Math.round(il.population / il.area);

  // İlçeleri nüfusa göre büyükten küçüğe sırala.
  // [...] ile kopya alınır, böylece gelen veri değiştirilmez.
  const ilceler = [...il.districts].sort((a, b) => b.population - a.population);

  // Listenin başında gösterilen kısım: mavi kart, bilgi kutuları, ilçe başlığı
  const ustKisim = (
    <View>
      {/* Mavi kart: ilin adı, bölgesi, etiketleri ve Kaydet düğmesi */}
      <View style={styles.kart}>
        <Text style={styles.baslik}>{il.name}</Text>
        <Text style={styles.altYazi}>{il.region.tr} Bölgesi · Plaka {il.id}</Text>

        <View style={styles.etiketler}>
          <Text style={styles.etiket}>{il.isCoastal ? 'Kıyı ili' : 'Kıyısı yok'}</Text>
          <Text style={styles.etiket}>{il.isMetropolitan ? 'Büyükşehir' : 'Büyükşehir değil'}</Text>
        </View>

        <Pressable
          style={[styles.dugme, kayitli && styles.dugmeKayitli]}
          onPress={dugmeyeBasildi}
        >
          <Text style={[styles.dugmeYazi, kayitli && styles.dugmeYaziKayitli]}>
            {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
          </Text>
        </Pressable>
      </View>

      {/* Bilgi kutuları: iki sütun halinde */}
      <View style={styles.izgara}>
        <BilgiKutusu etiket="Nüfus" deger={bicimle(il.population)} />
        <BilgiKutusu etiket="Yüzölçümü" deger={`${bicimle(il.area)} km²`} />
        <BilgiKutusu etiket="Nüfus yoğunluğu" deger={`${bicimle(yogunluk)} kişi/km²`} />
        <BilgiKutusu etiket="Rakım" deger={`${bicimle(il.altitude)} m`} />
      </View>

      <Text style={styles.bolumBaslik}>İlçeler ({ilceler.length})</Text>
    </View>
  );

  return (
    <FlatList
      style={styles.zemin}
      contentContainerStyle={styles.icerik}
      data={ilceler}
      keyExtractor={(ilce) => ilce.id.toString()}
      ListHeaderComponent={ustKisim}
      renderItem={({ item, index }) => (
        <View style={styles.ilce}>
          {/* Sıra numarası yuvarlak rozet içinde */}
          <View style={styles.rozet}>
            <Text style={styles.rozetYazi}>{index + 1}</Text>
          </View>
          <Text style={styles.ilceAd}>{item.name}</Text>
          <Text style={styles.ilceNufus}>{bicimle(item.population)}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  zemin: { backgroundColor: renk.zemin },
  icerik: { padding: 16, paddingBottom: 32 },

  // Mavi kart
  kart: {
    backgroundColor: renk.mavi,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  baslik: { fontSize: 30, fontFamily: yaziTipi, fontWeight: '700', color: 'white' },
  altYazi: { fontSize: 15, fontFamily: yaziTipi, color: '#D6E6FA', marginTop: 4 },
  etiketler: { flexDirection: 'row', gap: 8, marginTop: 14 },
  etiket: {
    fontFamily: yaziTipi,
    fontSize: 13,
    color: 'white',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    overflow: 'hidden',
  },
  dugme: {
    backgroundColor: 'white',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 18,
  },
  dugmeKayitli: { backgroundColor: renk.sil },
  dugmeYazi: { color: renk.mavi, fontSize: 16, fontFamily: yaziTipi, fontWeight: '700' },
  dugmeYaziKayitli: { color: 'white' },

  // Bilgi kutuları
  izgara: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  kutu: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: renk.cizgi,
  },
  kutuEtiket: { fontFamily: yaziTipi, fontSize: 13, color: renk.yaziSoluk },
  kutuDeger: {
    fontFamily: yaziTipi,
    fontSize: 18,
    fontWeight: '700',
    color: renk.koyuMavi,
    marginTop: 4,
  },

  // İlçe listesi
  bolumBaslik: {
    fontSize: 20,
    fontFamily: yaziTipi,
    fontWeight: '700',
    color: renk.yazi,
    marginTop: 8,
    marginBottom: 10,
  },
  ilce: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  rozet: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: renk.acikMavi,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rozetYazi: { fontFamily: yaziTipi, fontSize: 13, fontWeight: '700', color: renk.mavi },
  ilceAd: { flex: 1, fontFamily: yaziTipi, fontSize: 16, color: renk.yazi },
  ilceNufus: { fontFamily: yaziTipi, color: renk.yaziSoluk },
});
