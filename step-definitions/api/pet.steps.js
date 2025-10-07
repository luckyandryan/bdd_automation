const { When, Then } = require('@wdio/cucumber-framework');
const { expect } = require('chai');
const api = require('../../helpers/apiClient');

let response;

When('I send POST request to {string} with body:', async (endpoint, body) => {
  response = await api.post(endpoint, JSON.parse(body));
});

When('I send PUT request to {string} with body:', async (endpoint, body) => {
  response = await api.put(endpoint, JSON.parse(body));
});

When('I send GET request to {string}', async (endpoint) => {
  response = await api.get(endpoint);
});

When('I send DELETE request to {string}', async (endpoint) => {
  response = await api.delete(endpoint);
});

Then('response status should be {int}', (status) => {
  expect(response.status).to.equal(status);
});

Then('response body should contain {string}', (text) => {
  expect(JSON.stringify(response.data)).to.include(text);
});

Then('response body should be empty', () => {
  expect(response.data).to.satisfy(
    (data) => (Array.isArray(data) && data.length === 0) || JSON.stringify(data) === '{}'
  );
});
