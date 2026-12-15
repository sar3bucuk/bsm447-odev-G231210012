import { useCallback, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { kayitlariGetir } from '../depolama/kayitlar';
import { renk, yaziTipi } from '../tema';
import IlSatiri from '../bilesenler/IlSatiri';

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
      renderItem={({ item }) => (
        <IlSatiri il={item} onPress={() => navigation.navigate('Detay', { il: item })} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  zemin: { backgroundColor: renk.zemin },
  ortala: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: renk.zemin },
  bos: { fontFamily: yaziTipi, color: renk.yaziSoluk, fontSize: 16 },
});