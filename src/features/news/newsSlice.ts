import {
  createSlice,
  createAsyncThunk,
  PayloadAction,
} from '@reduxjs/toolkit';
import { fetchTopHeadlines } from './newsService';
import { realm } from '../../realm/realm';

/* -------------------- */
/* Types */
/* -------------------- */

export interface NewsArticle {
  url: string;
  title: string;
  description?: string;
  urlToImage?: string;
  publishedAt?: string;
  content?: string;
}

interface NewsState {
  articles: NewsArticle[];
  bookmarks: NewsArticle[];
  readArticles: string[];
  loading: boolean;
}

/* -------------------- */
/* Initial State */
/* -------------------- */
const initialState: NewsState = {
  articles: [],
  bookmarks: [],
  readArticles: [],
  loading: false,
};

/* -------------------- */
/* Async Thunk */
/* -------------------- */
export const loadNews = createAsyncThunk<
  NewsArticle[]
>('news/loadNews', async () => {
  const articles = await fetchTopHeadlines();
  return articles;
});

/* -------------------- */
/* Slice */
/* -------------------- */
const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    toggleBookmark: (
      state,
      action: PayloadAction<NewsArticle>
    ) => {
      const article = action.payload;

      // 🔄 Update Realm
      realm.write(() => {
        const stored = realm.objectForPrimaryKey(
          'Article',
          article.url
        );
        if (stored) {
          stored.isBookmarked = !stored.isBookmarked;
        }
      });

      const exists = state.bookmarks.find(
        a => a.url === article.url
      );

      if (exists) {
        state.bookmarks = state.bookmarks.filter(
          a => a.url !== article.url
        );
      } else {
        state.bookmarks.push(article);
      }
    },

    markAsRead: (
      state,
      action: PayloadAction<string>
    ) => {
      const url = action.payload;

      realm.write(() => {
        const stored = realm.objectForPrimaryKey(
          'Article',
          url
        );
        if (stored) {
          stored.isRead = true;
        }
      });

      if (!state.readArticles.includes(url)) {
        state.readArticles.push(url);
      }
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadNews.pending, state => {
        state.loading = true;
      })
      .addCase(
        loadNews.fulfilled,
        (
          state,
          action: PayloadAction<NewsArticle[]>
        ) => {
          state.articles = action.payload;
          state.loading = false;
        }
      )
      .addCase(loadNews.rejected, state => {
        state.loading = false;
      });
  },
});

/* -------------------- */
/* Exports */
/* -------------------- */
export const {
  toggleBookmark,
  markAsRead,
} = newsSlice.actions;

export default newsSlice.reducer;
