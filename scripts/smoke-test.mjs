import assert from 'node:assert/strict';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const vite = await createServer({
  logLevel: 'error',
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const markup = renderToString(React.createElement(App));

  assert.ok(markup.includes('Start small.'), 'The hero should render.');
  assert.ok(markup.includes('INTERACTUP'), 'The navigation and brand should render.');
  assert.ok(markup.includes('InteractUp Nexus National Hackathon'), 'The competitions section should render.');

  console.log('Application render smoke test passed.');
} finally {
  await vite.close();
}
