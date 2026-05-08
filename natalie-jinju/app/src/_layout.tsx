import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function Layout() {
    return (
        <Tabs>
            <Tabs.Screen name="index" options={{title: "Home", tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),}}>
            </Tabs.Screen>
            <Tabs.Screen name='albuns' options={{title: "Álbuns e Singles", tabBarIcon: ({ color, size }) => (
            <Ionicons name="disc" size={size} color={color} />
          ),}}></Tabs.Screen>
            <Tabs.Screen name='redes' options={{title: "Redes Sociais", tabBarIcon: ({ color, size }) => (
            <Ionicons name="share-social-sharp" size={size} color={color} />
          ),}}></Tabs.Screen>
        </Tabs>
    )
}