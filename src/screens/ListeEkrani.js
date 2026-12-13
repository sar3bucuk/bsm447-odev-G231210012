import { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { aramalariGetir, aramaEkle } from '../depolama/aramalar';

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
        <ActivityIndicator size="large" />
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
              <Text>{metin}</Text>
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
            <Text style={styles.ad}>{item.name}</Text>
            <Text style={styles.bilgi}>
              Nüfus: {item.population.toLocaleString('tr-TR')} · {item.region.tr}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { flex: 1 },
  aramaKutusu: {
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    fontSize: 16,
  },
  cipSatiri: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  cip: {
    backgroundColor: '#e3f2fd',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  ortala: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  hataYazi: { fontSize: 16, textAlign: 'center', marginHorizontal: 24, marginBottom: 16 },
  tekrarDugme: {
    backgroundColor: '#1e88e5',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  tekrarYazi: { color: 'white', fontWeight: 'bold' },
  bos: { textAlign: 'center', marginTop: 24, color: '#777' },
  satir: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  ad: { fontSize: 18, fontWeight: 'bold' },
  bilgi: { color: '#555', marginTop: 4 },
});