import { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, ActivityIndicator, StyleSheet } from 'react-native';

const API_ADRESI = 'https://api.turkiyeapi.dev/v1/provinces';

export default function ListeEkrani({ navigation }) {
  const [iller, setIller] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);

  // Ekran ilk açıldığında illeri API'den bir kez çek
  useEffect(() => {
    fetch(API_ADRESI)
      .then((cevap) => cevap.json())
      .then((json) => {
        // Sadece Marmara Bölgesi'ndeki illeri al
        const marmara = json.data.filter((il) => il.region.tr.startsWith('Marmara'));
        setIller(marmara);
      })
      .catch((hata) => console.log('Veri çekilemedi:', hata))
      .finally(() => setYukleniyor(false));
  }, []);

  if (yukleniyor) {
    return (
      <View style={styles.ortala}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <FlatList
      data={iller}
      keyExtractor={(il) => il.id.toString()}
      renderItem={({ item }) => (
        <Pressable style={styles.satir} onPress={() => navigation.navigate('Detay', { il: item })}>
          <Text style={styles.ad}>{item.name}</Text>
          <Text style={styles.bilgi}>
            Nüfus: {item.population.toLocaleString('tr-TR')} · {item.region.tr}
          </Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  ortala: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  satir: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  ad: { fontSize: 18, fontWeight: 'bold' },
  bilgi: { color: '#555', marginTop: 4 },
});
