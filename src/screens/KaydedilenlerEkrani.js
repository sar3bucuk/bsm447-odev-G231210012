import { useCallback, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { kayitlariGetir } from '../depolama/kayitlar';

export default function KaydedilenlerEkrani({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);

  // Sekmeye her geçildiğinde kayıtları yeniden oku.
  // (useEffect yalnızca ilk açılışta çalışırdı; Detay'da yapılan
  // değişiklikler bu ekrana yansımazdı.)
  useFocusEffect(
    useCallback(() => {
      kayitlariGetir().then(setKayitlar);
    }, [])
  );

  if (kayitlar.length === 0) {
    return (
      <View style={styles.ortala}>
        <Text>Henüz kaydedilen il yok</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={kayitlar}
      keyExtractor={(il) => il.id.toString()}
      renderItem={({ item }) => (
        <Pressable style={styles.satir} onPress={() => navigation.navigate('Detay', { il: item })}>
          <Text style={styles.ad}>{item.name}</Text>
          <Text style={styles.bilgi}>Nüfus: {item.population.toLocaleString('tr-TR')}</Text>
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
