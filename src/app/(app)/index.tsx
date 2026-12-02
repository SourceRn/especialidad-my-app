import { deleteToken } from '@/utils/tokenStorage';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  FlatList, Pressable, StyleSheet, Text
} from 'react-native';
import Card from '../../components/ui/card';
import { CardItem } from '../../types/CardItem';

const API_URL = 'https://dummyjson.com/products?limit=10';

interface DummyProduct {
  id: number;
  title: string;
  image: string;
  description: string;
  thumbnail: string;
}

interface DummyResponse {
    products: DummyProduct[];
    total: number;
    skip: number;
    limit: number;
}

const adaptProductToCardItem = (p: DummyProduct): CardItem => ({
  id: String(p.id),
  title: p.title,
  image: p.thumbnail,
  description: p.description,
});

export default function HomeScreen() {
  const router = useRouter();
  const [cards, setCards] = useState<CardItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<String | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const handleLogout = async () => {
    await deleteToken();
    router.replace('/(auth)/login');
  };

  const fetchCards = useCallback(async () => {
    try {
      setError(null);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
      const data: DummyResponse = await response.json();
      const adapted = data.products.map(adaptProductToCardItem);
      setCards(adapted);
    } catch (err){
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchCards();
  }, [fetchCards]);

  return (
      <>
        <Pressable onPress={handleLogout} style={styles.logoutButton}>
            <Text style={styles.logoutText}>Cerrar Sesion</Text>
        </Pressable>
        <FlatList
          data={cards}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card 
              title={item.title}
              image={item.image}
              description={item.description}
              onPress={() => router.push({ pathname: '/details', 
                params: { item: JSON.stringify(item) }
              })}
            />
          )}
          contentContainerStyle={styles.mainContainer}
          showsVerticalScrollIndicator={false}
        />
      </>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60, // Espacio para la barra de estado del celular
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
    width: '100%',
    maxWidth: 600, // Para que en Web no se estire de forma exagerada
    marginHorizontal: 'auto',
  },
  logoutButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#FF3B30',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  logoutText: {
    color: '#FF3B30',
    fontSize: 14,
    fontWeight: '600',
  },
});