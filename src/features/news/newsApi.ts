import axios from 'axios';

const API_KEY = 'ebec00388d3f4eca864b559d6c92d571';

export const newsApi = axios.create({
  baseURL: 'https://newsapi.org/v2',
  timeout: 5000,
  headers: {
    'X-Api-Key': API_KEY,
  },
});
