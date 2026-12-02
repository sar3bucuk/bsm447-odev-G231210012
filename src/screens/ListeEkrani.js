import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListeEkrani({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>İl listesi burada olacak</Text>
      <Button
        title="Örnek detayı aç"
        onPress={() => navigation.navigate('Detay', { il: { id: 34, name: 'İstanbul' } })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});
