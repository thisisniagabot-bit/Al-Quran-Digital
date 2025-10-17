import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

interface HadithBook {
  id: string;
  name: string;
  nameArabic: string;
  total: number;
}

interface Hadith {
  number: string;
  arab: string;
  malay: string;
}

export default function HadithScreen() {
  const [books, setBooks] = useState<HadithBook[]>([]);
  const [selectedBook, setSelectedBook] = useState<HadithBook | null>(null);
  const [hadiths, setHadiths] = useState<Hadith[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingHadiths, setLoadingHadiths] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      // Fallback data - API Hadis Malaysia mungkin perlu authentication
      setBooks([
        { id: '1', name: 'Sahih Bukhari', nameArabic: 'صحيح البخاري', total: 7563 },
        { id: '2', name: 'Sahih Muslim', nameArabic: 'صحيح مسلم', total: 7563 },
        { id: '3', name: 'Sunan Abu Daud', nameArabic: 'سنن أبي داود', total: 5274 },
        { id: '4', name: 'Jami At-Tirmizi', nameArabic: 'جامع الترمذي', total: 3956 },
        { id: '5', name: 'Sunan An-Nasai', nameArabic: 'سنن النسائي', total: 5758 },
        { id: '6', name: 'Sunan Ibn Majah', nameArabic: 'سنن ابن ماجه', total: 4341 },
      ]);
    } catch (error) {
      console.error('Error fetching hadith books:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchHadiths = async (bookId: string) => {
    try {
      setLoadingHadiths(true);
      // Sample hadiths
      const sampleHadiths = [
        {
          number: '1',
          arab: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
          malay: 'Sesungguhnya setiap amalan itu bergantung kepada niat, dan sesungguhnya setiap orang akan mendapat apa yang dia niatkan.',
        },
        {
          number: '2',
          arab: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
          malay: 'Barangsiapa yang beriman kepada Allah dan Hari Akhirat, maka hendaklah dia berkata yang baik atau diam.',
        },
        {
          number: '3',
          arab: 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',
          malay: 'Muslim yang sejati ialah orang yang selamat kaum muslimin lain dari ganggguan lidah dan tangannya.',
        },
      ];
      setHadiths(sampleHadiths);
    } catch (error) {
      console.error('Error fetching hadiths:', error);
    } finally {
      setLoadingHadiths(false);
    }
  };

  const handleBookSelect = (book: HadithBook) => {
    setSelectedBook(book);
    fetchHadiths(book.id);
  };

  const renderBookItem = ({ item }: { item: HadithBook }) => (
    <TouchableOpacity
      style={styles.bookCard}
      onPress={() => handleBookSelect(item)}
      activeOpacity={0.7}
    >
      <View style={styles.bookIcon}>
        <Ionicons name="book" size={32} color="#10B981" />
      </View>
      <View style={styles.bookInfo}>
        <Text style={styles.bookName}>{item.name}</Text>
        <Text style={styles.bookNameArabic}>{item.nameArabic}</Text>
        <Text style={styles.bookTotal}>{item.total} Hadis</Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color="#9CA3AF" />
    </TouchableOpacity>
  );

  const renderHadithItem = ({ item, index }: { item: Hadith; index: number }) => (
    <View style={styles.hadithCard}>
      <View style={styles.hadithHeader}>
        <View style={styles.hadithNumber}>
          <Text style={styles.hadithNumberText}>{item.number}</Text>
        </View>
        <Text style={styles.hadithLabel}>Hadis #{item.number}</Text>
      </View>
      <Text style={styles.hadithArabic}>{item.arab}</Text>
      <View style={styles.divider} />
      <Text style={styles.hadithMalay}>{item.malay}</Text>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar barStyle="light-content" backgroundColor="#111827" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#10B981" />
          <Text style={styles.loadingText}>Memuatkan koleksi hadis...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (selectedBook) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar barStyle="light-content" backgroundColor="#111827" />
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setSelectedBook(null)}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>{selectedBook.name}</Text>
            <Text style={styles.headerSubtitle}>{selectedBook.nameArabic}</Text>
          </View>
          <View style={styles.placeholder} />
        </View>

        {loadingHadiths ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#10B981" />
            <Text style={styles.loadingText}>Memuatkan hadis...</Text>
          </View>
        ) : (
          <FlatList
            data={hadiths}
            renderItem={renderHadithItem}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#111827" />
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Hadis</Text>
          <Text style={styles.headerSubtitle}>Koleksi Hadis Sahih</Text>
        </View>
        <View style={styles.jakimBadge}>
          <Ionicons name="shield-checkmark" size={16} color="#10B981" />
          <Text style={styles.jakimText}>JAKIM</Text>
        </View>
      </View>

      <FlatList
        data={books}
        renderItem={renderBookItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1F2937',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholder: {
    width: 40,
  },
  jakimBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#10B981',
  },
  jakimText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#10B981',
    marginLeft: 4,
  },
  listContent: {
    padding: 20,
    paddingTop: 0,
  },
  bookCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  bookIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#10B98120',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  bookInfo: {
    flex: 1,
  },
  bookName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  bookNameArabic: {
    fontSize: 16,
    color: '#10B981',
    marginBottom: 4,
  },
  bookTotal: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  hadithCard: {
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  hadithHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  hadithNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  hadithNumberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  hadithLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  hadithArabic: {
    fontSize: 20,
    color: '#FFFFFF',
    textAlign: 'right',
    lineHeight: 36,
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#374151',
    marginBottom: 16,
  },
  hadithMalay: {
    fontSize: 16,
    color: '#E5E7EB',
    lineHeight: 24,
  },
});
