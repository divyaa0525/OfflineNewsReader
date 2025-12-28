import Realm from 'realm';

export class Article extends Realm.Object<Article> {
  title!: string;
  description?: string;
  url!: string;
  urlToImage?: string;
  publishedAt?: string;
  content?: string;
  isBookmarked!: boolean;
  isRead!: boolean;

  static schema: Realm.ObjectSchema = {
    name: 'Article',
    primaryKey: 'url',
    properties: {
      url: 'string',
      title: 'string',
      description: 'string?',
      urlToImage: 'string?',
      publishedAt: 'string?',
      content: 'string?',
      isBookmarked: { type: 'bool', default: false },
      isRead: { type: 'bool', default: false },
    },
  };
}
