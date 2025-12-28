import Realm from 'realm';

export class News extends Realm.Object {
  _id!: string;
  title!: string;
  description?: string;
  url?: string;
  publishedAt?: string;

  static schema = {
    name: 'News',
    primaryKey: '_id',
    properties: {
      _id: 'string',
      title: 'string',
      description: 'string?',
      url: 'string?',
      publishedAt: 'string?',
    },
  };
}

export const realm = new Realm({
  schema: [News],
});
