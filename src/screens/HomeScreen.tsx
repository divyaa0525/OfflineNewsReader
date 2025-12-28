import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import NetInfo from '@react-native-community/netinfo';
import { loadNews, toggleBookmark } from '../features/news/newsSlice';
import { RootState, AppDispatch } from '../store/store';

const HomeScreen = () => {
  /* -------------------- */
  /* Hooks (TOP ONLY) */
  /* -------------------- */
  const dispatch = useDispatch<AppDispatch>();

  const { articles, loading, bookmarks } = useSelector(
    (state: RootState) => state.news
  );

  const [searchText, setSearchText] = useState('');
  const [isOnline, setIsOnline] = useState(true);

  /* -------------------- */
  /* Effects */
  /* -------------------- */
  useEffect(() => {
    dispatch(loadNews());
  }, [dispatch]);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsOnline(!!state.isConnected);
    });

    return () => unsubscribe();
  }, []);

  /* -------------------- */
  /* Filter Logic */
  /* -------------------- */
  const filteredArticles = articles.filter(article =>
    article.title?.toLowerCase().includes(searchText.toLowerCase()) ||
    article.description?.toLowerCase().includes(searchText.toLowerCase())
  );

  /* -------------------- */
  /* Loading State */
  /* -------------------- */
  if (loading) {
    return (
      <ActivityIndicator
        size="large"
        style={{ marginTop: 60 }}
      />
    );
  }

  /* -------------------- */
  /* UI */
  /* -------------------- */
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Top Headlines</Text>

      {/* 🌐 Online / Offline Indicator */}
      <View
        style={[
          styles.statusBadge,
          { backgroundColor: isOnline ? '#2ecc71' : '#e74c3c' },
        ]}
      >
        <Text style={styles.statusText}>
          {isOnline ? 'Online' : 'Offline'}
        </Text>
      </View>

      {/* 🔍 Search Bar */}
      <TextInput
        placeholder="Search news..."
        value={searchText}
        onChangeText={setSearchText}
        style={styles.searchInput}
      />

      <FlatList
        data={filteredArticles}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No news found</Text>
        }
        renderItem={({ item }) => {
          const isBookmarked = bookmarks.find(
            b => b.title === item.title
          );

          return (
            <View style={styles.card}>
              {item.urlToImage && (
                <Image
                  source={{ uri: item.urlToImage }}
                  style={styles.image}
                />
              )}

              <View style={styles.content}>
                <Text style={styles.title}>{item.title}</Text>

                {item.description && (
                  <Text style={styles.description}>
                    {item.description}
                  </Text>
                )}

                <View style={styles.footer}>
                  <Text style={styles.date}>
                    {item.publishedAt?.slice(0, 10)}
                  </Text>

                  <TouchableOpacity
                    onPress={() => dispatch(toggleBookmark(item))}
                  >
                    <Text style={styles.bookmark}>
                      {isBookmarked ? '♥ Bookmarked' : '♡ Bookmark'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
};

export default HomeScreen;

/* -------------------- */
/* Styles */
 /* -------------------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    paddingHorizontal: 12,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
    color: '#222',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 14,
    elevation: 2,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 190,
  },
  content: {
    padding: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: '#555',
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: 12,
    color: '#888',
  },
  bookmark: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#666',
  },
});
