const axios = require('axios');

const client = axios.create({
  baseURL: 'https://petstore.swagger.io/v2',
  validateStatus: () => true // don’t throw on non-200
});

module.exports = {
  get: (url) => client.get(url),
  post: (url, data) => client.post(url, data),
  put: (url, data) => client.put(url, data),
  delete: (url) => client.delete(url),
};
