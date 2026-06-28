import { StyleSheet } from 'react-native';


import { HomeScreenContent } from '@/scripts/homeScreenContent';
import { Image } from 'expo-image';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View, ScrollView } from 'react-native';



export default function HomeScreen() {
  interface Manga {
  title: string;
  coverUri: string;
  link: string;
}
  const [mangas, setMangas] = useState<any[]>([]); 
  const [carregando, setLoading] = useState<boolean>(true);
  useEffect(() => {
    async function load() {
      try {
        const data = await HomeScreenContent();
        setMangas(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <ScrollView style={styles.mainScroll} contentContainerStyle={styles.scrollContent}>
      
      <View style={styles.gridContainer}>
        {mangas.map((manga, index) => (
          <View key={index} style={styles.mangaBox}>
            
            <Image
              source={{ 
                uri: manga?.coverUri, 
                headers: { 
                  'Referer': 'https://www.manganato.gg/',
                  'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36'
                }
              }}
              style={styles.capa}
              contentFit="cover"
            />
            
            <Text style={styles.titulo} numberOfLines={2}>
              {manga?.title || 'Não encontrado'}
            </Text>
            
          </View>
        ))}
      </View>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  mainScroll: {
    flex: 1,
    backgroundColor: '#121212',
  },
  scrollContent: {
    paddingTop: 50,
    paddingBottom: 24,
    marginHorizontal: 12,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  mangaBox: {
    width: '31%', 
    marginBottom: 16,
    marginHorizontal: 4,
    alignItems: 'center',
    backgroundColor: '#1f1f1f', 
    borderRadius: 8,
    overflow: 'hidden',
    paddingBottom: 6,
  },
  capa: {
    width: '100%',
    aspectRatio: 0.7, 
    borderRadius: 8,
  },
  titulo: { 
    fontSize: 12, 
    fontWeight: 'bold', 
    color: '#ffffff', 
    marginTop: 6,
    textAlign: 'center',
    paddingHorizontal: 4,
  },
});