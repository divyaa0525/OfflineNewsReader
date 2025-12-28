import axios from 'axios';
import Realm from 'realm';
import { realm } from '../../realm/realm';

const API_KEY = 'ebec00388d3f4eca864b559d6c92d571';
const BASE_URL = 'https://newsapi.org/v2';

export const fetchTopHeadlines = async () => {
  try {
    const response = await axios.get(
      `${BASE_URL}/top-headlines?country=us&apiKey=${API_KEY}`
    );

    const articles = response.data.articles;

    // ✅ SAVE TO REALM
    realm.write(() => {
      articles.forEach((item: any) => {
        realm.create(
          'Article',
          {
            url: item.url,
            title: item.title,
            description: item.description,
            urlToImage: item.urlToImage,
            publishedAt: item.publishedAt,
            content: item.content,
          },
          Realm.UpdateMode.Modified
        );
      });
    });

    return articles;
  } catch (error) {
    console.log('API failed, loading from Realm');

    // 🔁 LOAD FROM REALM (OFFLINE)
    const realmArticles = realm.objects<any>('Article');

    return realmArticles.map(item => ({
      url: item.url,
      title: item.title,
      description: item.description,
      urlToImage: item.urlToImage,
      publishedAt: item.publishedAt,
      content: item.content,
    }));
  }
};
