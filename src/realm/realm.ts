import Realm from 'realm';
import { Article } from './ArticleSchema';

export const realm = new Realm({
  schema: [Article],
  schemaVersion: 1,
});
