import { View, Text, Pressable, Image, StyleSheet } from 'react-native';
import { renk, yaziTipi } from '../tema';
import ilGorselleri from '../ilGorselleri';

// Bir ilin listede görünen satırı.
// Hem Liste hem Kaydedilenler ekranı bu bileşeni kullanır;
// satırın görünümü yalnızca bu dosyadan değiştirilir.
export default function IlSatiri({ il, onPress }) {
  return (
    <Pressable style={styles.satir} onPress={onPress}>
      {/* Sol tarafta yazılar */}
      <View style={styles.yazilar}>
        <Text style={styles.ad}>{il.name}</Text>
        <Text style={styles.bilgi}>
          Nüfus: {il.population.toLocaleString('tr-TR')} · {il.region.tr}
        </Text>
      </View>

      {/* Sağ tarafta ilin görseli (görseli olmayan ilde hiçbir şey çizilmez) */}
      {ilGorselleri[il.id] && (
        <Image source={ilGorselleri[il.id]} style={styles.gorsel} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: renk.cizgi,
  },
  yazilar: { flex: 1 },
  ad: { fontSize: 18, fontFamily: yaziTipi, fontWeight: '700', color: renk.koyuMavi },
  bilgi: { fontFamily: yaziTipi, color: renk.yaziSoluk, marginTop: 4 },
  gorsel: { width: 56, height: 56, borderRadius: 10, marginLeft: 12 },
});
