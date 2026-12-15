import { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, Image, StyleSheet } from 'react-native';
import { kayitlariGetir, kaydet, kayittanCikar } from '../depolama/kayitlar';
import { renk, yaziTipi } from '../tema';
import ilGorselleri from '../ilGorselleri';

// Sayıları Türkçe biçimde yazar: 15701602 → "15.701.602"
const bicimle = (sayi) => sayi.toLocaleString('tr-TR');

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

  // İlin bilgileri listenin başında, beyaz bir kartta gösterilir
  const ustKisim = (
    <View style={styles.ust}>
      {/* İlin görseli varsa kartın en üstünde geniş olarak gösterilir */}
      {ilGorselleri[il.id] && (
        <Image source={ilGorselleri[il.id]} style={styles.gorsel} />
      )}
      <Text style={styles.baslik}>{il.name}</Text>
      <Pressable
        style={[styles.dugme, kayitli && styles.dugmeKayitli]}
        onPress={dugmeyeBasildi}
      >
        <Text style={styles.dugmeYazi}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
      <Text style={styles.bilgi}>Nüfus: {bicimle(il.population)}</Text>
      <Text style={styles.bilgi}>Yüzölçümü: {bicimle(il.area)} km²</Text>
      <Text style={styles.bilgi}>Nüfus yoğunluğu: {bicimle(yogunluk)} kişi/km²</Text>
      <Text style={styles.bilgi}>Rakım: {bicimle(il.altitude)} m</Text>
      <Text style={styles.bilgi}>Kıyı ili: {il.isCoastal ? 'Evet' : 'Hayır'}</Text>
      <Text style={styles.bilgi}>Büyükşehir: {il.isMetropolitan ? 'Evet' : 'Hayır'}</Text>
      <Text style={styles.altBaslik}>İlçeler ({ilceler.length})</Text>
    </View>
  );

  return (
    <FlatList
      style={styles.zemin}
      data={ilceler}
      keyExtractor={(ilce) => ilce.id.toString()}
      ListHeaderComponent={ustKisim}
      renderItem={({ item, index }) => (
        <View style={styles.ilce}>
          <Text style={styles.ilceAd}>{index + 1}. {item.name}</Text>
          <Text style={styles.ilceNufus}>{bicimle(item.population)}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  zemin: { backgroundColor: renk.zemin },
  ust: {
    backgroundColor: 'white',
    margin: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: renk.cizgi,
  },
  gorsel: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 12,
  },
  baslik: {
    fontSize: 26,
    fontFamily: yaziTipi,
    fontWeight: '700',
    color: renk.koyuMavi,
    marginBottom: 12,
  },
  bilgi: { fontSize: 16, fontFamily: yaziTipi, color: renk.yazi, marginBottom: 6 },
  altBaslik: {
    fontSize: 20,
    fontFamily: yaziTipi,
    fontWeight: '700',
    color: renk.mavi,
    marginTop: 16,
  },
  dugme: {
    backgroundColor: renk.mavi,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  dugmeKayitli: { backgroundColor: renk.sil },
  dugmeYazi: { color: 'white', fontSize: 16, fontFamily: yaziTipi, fontWeight: '700' },
  ilce: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: renk.cizgi,
  },
  ilceAd: { fontFamily: yaziTipi, color: renk.yazi },
  ilceNufus: { fontFamily: yaziTipi, color: renk.yaziSoluk },
});