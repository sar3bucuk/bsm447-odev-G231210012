import { View, Text, StyleSheet } from 'react-native';

export default function DetayEkrani({ route }) {
  // Seçilen il navigasyon parametresiyle gelir
  const { il } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.baslik}>{il.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  baslik: { fontSize: 24, fontWeight: 'bold' },
});
