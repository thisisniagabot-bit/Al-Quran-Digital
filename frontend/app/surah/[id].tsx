import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Audio } from 'expo-av';

interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  audio: string;
}

interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
}

export default function SurahDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [surah, setSurah] = useState<Surah | null>(null);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(true);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  useEffect(() => {
    fetchSurahDetails();
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [id]);

  const fetchSurahDetails = async () => {
    try {
      setLoading(true);

      // Fetch Surah info
      const surahResponse = await fetch(`https://api.alquran.cloud/v1/surah/${id}`);
      const surahData = await surahResponse.json();

      if (surahData.code === 200) {
        setSurah(surahData.data);

        // Fetch Surah with audio
        const audioResponse = await fetch(
          `https://api.alquran.cloud/v1/surah/${id}/ar.alafasy`
        );
        const audioData = await audioResponse.json();

        if (audioData.code === 200) {
          const ayahsWithAudio = surahData.data.ayahs.map(
            (ayah: any, index: number) => ({
              ...ayah,
              audio: audioData.data.ayahs[index]?.audio || '',
            })
          );
          setAyahs(ayahsWithAudio);
        }
      }
    } catch (error) {
      console.error('Error fetching surah details:', error);
    } finally {
      setLoading(false);
    }
  };

  const playAyah = async (ayah: Ayah) => {
    try {
      // Stop current playing audio
      if (sound) {
        await sound.unloadAsync();
        setSound(null);
        if (playingAyah === ayah.numberInSurah) {
          setPlayingAyah(null);
          return;
        }
      }

      // Play new audio
      if (ayah.audio) {
        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: ayah.audio },
          { shouldPlay: true }
        );
        setSound(newSound);
        setPlayingAyah(ayah.numberInSurah);

        // Handle playback status
        newSound.setOnPlaybackStatusUpdate((status) => {
          if (status.isLoaded && status.didJustFinish) {
            setPlayingAyah(null);
            setSound(null);
          }
        });
      }
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  };

  const renderAyahItem = (ayah: Ayah) => (
    <View key={ayah.numberInSurah} style={styles.ayahCard}>
      <View style={styles.ayahHeader}>
        <View style={styles.ayahNumber}>
          <Text style={styles.ayahNumberText}>{ayah.numberInSurah}</Text>
        </View>
        <TouchableOpacity
          style={styles.playButton}
          onPress={() => playAyah(ayah)}
        >
          <Ionicons
            name={playingAyah === ayah.numberInSurah ? 'pause' : 'play'}
            size={20}
            color="#10B981"
          />
        </TouchableOpacity>
      </View>
      <Text style={styles.ayahText}>{ayah.text}</Text>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar barStyle="light-content" backgroundColor="#111827" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#10B981" />
          <Text style={styles.loadingText}>Loading Surah...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#111827" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>{surah?.englishName}</Text>
          <Text style={styles.headerSubtitle}>{surah?.englishNameTranslation}</Text>
        </View>
        <View style={styles.placeholder} />
      </View>

      {/* Surah Info Card */}
      {surah && (
        <View style={styles.infoCard}>
          <Text style={styles.surahNameArabic}>{surah.name}</Text>
          <View style={styles.infoMeta}>
            <Text style={styles.infoMetaText}>{surah.revelationType}</Text>
            <Text style={styles.infoMetaText}> • </Text>
            <Text style={styles.infoMetaText}>{surah.numberOfAyahs} Ayahs</Text>
          </View>
        </View>
      )}

      {/* Bismillah */}
      {surah && surah.number !== 1 && surah.number !== 9 && (
        <View style={styles.bismillahCard}>
          <Text style={styles.bismillahText}>
            بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </Text>
        </View>
      )}

      {/* Ayahs List */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {ayahs.map((ayah) => renderAyahItem(ayah))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#9CA3AF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1F2937',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 2,
  },
  placeholder: {
    width: 40,
  },
  infoCard: {
    backgroundColor: '#1F2937',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  surahNameArabic: {
    fontSize: 32,
    color: '#10B981',
    marginBottom: 8,
  },
  infoMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoMetaText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  bismillahCard: {
    backgroundColor: '#1F2937',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  bismillahText: {
    fontSize: 24,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  scrollContent: {
    padding: 20,
    paddingTop: 0,
  },
  ayahCard: {
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  ayahHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  ayahNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ayahNumberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#111827',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ayahText: {
    fontSize: 22,
    color: '#FFFFFF',
    textAlign: 'right',
    lineHeight: 40,
  },
});
