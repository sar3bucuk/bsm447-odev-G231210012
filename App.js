import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import ListeEkrani from './src/screens/ListeEkrani';
import DetayEkrani from './src/screens/DetayEkrani';
import KaydedilenlerEkrani from './src/screens/KaydedilenlerEkrani';
import { renk, yaziTipi } from './src/tema';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Üst başlık: mavi zemin, beyaz yazı
const baslikStili = {
  headerStyle: { backgroundColor: renk.mavi },
  headerTintColor: 'white',
  headerTitleStyle: { fontFamily: yaziTipi, fontWeight: '700' },
};

// Alt sekmeler: Liste ve Kaydedilenler
function Sekmeler() {
  return (
    <Tab.Navigator
      screenOptions={{
        ...baslikStili,
        tabBarActiveTintColor: renk.mavi,
        tabBarInactiveTintColor: '#7A93AC',
        tabBarLabelStyle: { fontFamily: yaziTipi, fontWeight: '600', fontSize: 14 },
        // Sekmelerde simge yok; boş simge alanı gizlenir, sadece yazı görünür
        tabBarIconStyle: { display: 'none' },
        tabBarLabelPosition: 'beside-icon',
      }}
    >
      <Tab.Screen name="Liste" component={ListeEkrani} options={{ title: 'Marmara İlleri' }} />
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} />
    </Tab.Navigator>
  );
}

// Detay, sekmelerin üstünde Stack ile açılır; başlığı seçilen ilin adıdır
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={baslikStili}>
        <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
        <Stack.Screen
          name="Detay"
          component={DetayEkrani}
          options={({ route }) => ({ title: route.params.il.name })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}