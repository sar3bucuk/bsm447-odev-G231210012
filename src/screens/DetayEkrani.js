import { View, Text, FlatList, StyleSheet } from 'react-native';

// Sayıları Türkçe biçimde yazar: 15701602 → "15.701.602"
const bicimle = (sayi) => sayi.toLocaleString('tr-TR');

export default function DetayEkrani({ route }) {
  // Seçilen il navigasyon parametresiyle gelir
  const { il } = route.params;

  // Nüfus yoğunluğu = nüfus ÷ yüzölçümü (kişi/km²)
  const yogunluk = Math.round(il.population / il.area);

  // İlçeleri nüfusa göre büyükten küçüğe sırala.
  // [...] ile kopya alınır, böylece gelen veri değiştirilmez.
  const ilceler = [...il.districts].sort((a, b) => b.population - a.population);

  // İlin bilgileri listenin başında gösterilir
  const ustKisim = (
    <View style={styles.ust}>
      <Text style={styles.baslik}>{il.name}</Text>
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
      data={ilceler}
      keyExtractor={(ilce) => ilce.id.toString()}
      ListHeaderComponent={ustKisim}
      renderItem={({ item, index }) => (
        <View style={styles.ilce}>
          <Text>{index + 1}. {item.name}</Text>
          <Text style={styles.ilceNufus}>{bicimle(item.population)}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  ust: { padding: 16 },
  baslik: { fontSize: 26, fontWeight: 'bold', marginBottom: 12 },
  bilgi: { fontSize: 16, marginBottom: 6 },
  altBaslik: { fontSize: 20, fontWeight: 'bold', marginTop: 16 },
  ilce: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  ilceNufus: { color: '#555' },
});
