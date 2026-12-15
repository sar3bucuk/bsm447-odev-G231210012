import { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, Pressable, ActivityIndicator, Image, StyleSheet } from 'react-native';
import { aramalariGetir, aramaEkle } from '../depolama/aramalar';
import { renk, yaziTipi } from '../tema';
import ilGorselleri from '../ilGorselleri';

const API_ADRESI = 'https://api.turkiyeapi.dev/v1/provinces';

export default function ListeEkrani({ navigation }) {
  const [iller, setIller] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(false);
  const [arama, setArama] = useState('');
  const [sonAramalar, setSonAramalar] = useState([]);

  // İlleri API'den çeker. Hata olursa hata ekranı gösterilir,
  // "Tekrar dene" düğmesi bu fonksiyonu yeniden çağırır.
  async function illeriGetir() {
    setYukleniyor(true);
    setHata(false);
    try {
      const cevap = await fetch(API_ADRESI);
      const json = await cevap.json();
      // Sadece Marmara Bölgesi'ndeki illeri al
      const marmara = json.data.filter((il) => il.region.tr.startsWith('Marmara'));
      setIller(marmara);
    } catch (e) {
      setHata(true);
    } finally {
      setYukleniyor(false);
    }
  }

  // Ekran ilk açıldığında illeri bir kez çek
  useEffect(() => {
    illeriGetir();
  }, []);

  // Telefonda saklanan son aramaları oku
  useEffect(() => {
    aramalariGetir().then(setSonAramalar);
  }, []);

  // Kutudaki aramayı son aramalara ekle ve çipleri güncelle
  async function aramayiKaydet() {
    const liste = await aramaEkle(arama);
    setSonAramalar(liste);
  }

  if (yukleniyor) {
    return (
      <View style={styles.ortala}>
        <ActivityIndicator size="large" color={renk.mavi} />
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.ortala}>
        <Text style={styles.hataYazi}>
          Veriler yüklenemedi. İnternet bağlantınızı kontrol edin.
        </Text>
        <Pressable style={styles.tekrarDugme} onPress={illeriGetir}>
          <Text style={styles.tekrarYazi}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  // Aramaya göre süz: iki taraf da Türkçe kurala göre küçük harfe çevrilir,
  // böylece arama büyük/küçük harfe duyarsız olur ("istanbul" → İstanbul)
  const aranan = arama.trim().toLocaleLowerCase('tr-TR');
  const gosterilenler = iller.filter((il) =>
    il.name.toLocaleLowerCase('tr-TR').includes(aranan)
  );

  return (
    <View style={styles.kapsayici}>
      <TextInput
        style={styles.aramaKutusu}
        placeholder="İl ara..."
        placeholderTextColor={renk.yaziSoluk}
        value={arama}
        onChangeText={setArama}
        returnKeyType="search"
        onSubmitEditing={aramayiKaydet}
      />

      {/* Son 5 arama: dokununca o arama kutuya yazılır ve liste süzülür */}
      {sonAramalar.length > 0 && (
        <View style={styles.cipSatiri}>
          {sonAramalar.map((metin) => (
            <Pressable key={metin} style={styles.cip} onPress={() => setArama(metin)}>
              <Text style={styles.cipYazi}>{metin}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <FlatList
        data={gosterilenler}
        keyExtractor={(il) => il.id.toString()}
        ListEmptyComponent={<Text style={styles.bos}>Sonuç bulunamadı</Text>}
        renderItem={({ item }) => (
          <Pressable
            style={styles.satir}
            onPress={() => {
              // Bir sonuca gidiliyorsa o anki arama da son aramalara eklenir
              aramayiKaydet();
              navigation.navigate('Detay', { il: item });
            }}
          >
            {/* Sol tarafta yazılar, sağda ilin görseli */}
            <View style={styles.yazilar}>
              <Text style={styles.ad}>{item.name}</Text>
              <Text style={styles.bilgi}>
                Nüfus: {item.population.toLocaleString('tr-TR')} · {item.region.tr}
              </Text>
            </View>
            {ilGorselleri[item.id] && (
              <Image source={ilGorselleri[item.id]} style={styles.gorsel} />
            )}
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { flex: 1, backgroundColor: renk.zemin },
  aramaKutusu: {
    margin: 12,
    padding: 12,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: renk.cizgi,
    borderRadius: 10,
    fontSize: 16,
    fontFamily: yaziTipi,
    color: renk.yazi,
  },
  cipSatiri: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  cip: {
    backgroundColor: renk.acikMavi,
    borderWidth: 1,
    borderColor: renk.cizgi,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  cipYazi: { color: renk.mavi, fontFamily: yaziTipi, fontWeight: '600' },
  ortala: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: renk.zemin },
  hataYazi: {
    fontSize: 16,
    textAlign: 'center',
    marginHorizontal: 24,
    marginBottom: 16,
    fontFamily: yaziTipi,
    color: renk.yazi,
  },
  tekrarDugme: {
    backgroundColor: renk.mavi,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  tekrarYazi: { color: 'white', fontFamily: yaziTipi, fontWeight: '700' },
  bos: { textAlign: 'center', marginTop: 24, color: renk.yaziSoluk, fontFamily: yaziTipi },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: renk.cizgi,
  },
  yazilar: { flex: 1 },
  gorsel: { width: 56, height: 56, borderRadius: 10, marginLeft: 12 },
  ad: { fontSize: 18, fontFamily: yaziTipi, fontWeight: '700', color: renk.koyuMavi },
  bilgi: { fontFamily: yaziTipi, color: renk.yaziSoluk, marginTop: 4 },
});