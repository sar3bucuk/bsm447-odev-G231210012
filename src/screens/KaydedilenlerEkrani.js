import { useCallback, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { kayitlariGetir } from '../depolama/kayitlar';
import { renk, yaziTipi } from '../tema';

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
        <Text style={styles.bos}>Henüz kaydedilen il yok</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.zemin}
      data={kayitlar}
      keyExtractor={(il) => il.id.toString()}
      renderItem={({ item, index }) => (
        <Pressable
          style={[
            styles.satir,
            { backgroundColor: index % 2 === 0 ? renk.zebraAcik : renk.zebraKoyu },
          ]}
          onPress={() => navigation.navigate('Detay', { il: item })}
        >
          <Text style={styles.ad}>{item.name}</Text>
          <Text style={styles.bilgi}>Nüfus: {item.population.toLocaleString('tr-TR')}</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  zemin: { backgroundColor: renk.zemin },
  ortala: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: renk.zemin },
  bos: { fontFamily: yaziTipi, color: renk.yaziSoluk, fontSize: 16 },
  satir: { padding: 16, borderBottomWidth: 1, borderBottomColor: renk.cizgi },
  ad: { fontSize: 18, fontFamily: yaziTipi, fontWeight: '700', color: renk.koyuMavi },
  bilgi: { fontFamily: yaziTipi, color: renk.yaziSoluk, marginTop: 4 },
});