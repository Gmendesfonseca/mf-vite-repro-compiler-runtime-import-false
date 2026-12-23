import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { createRoot } from 'react-dom/client';
import { createInstance } from '@module-federation/runtime';

const provide = lib => ({
  version: React.version,
  lib: () => lib,
  shareConfig: { singleton: true, eager: true, requiredVersion: '^19.2.0' },
});

const host = createInstance({
  name: 'host',
  remotes: [{ name: 'remote', entry: '/remote/remoteEntry.js', type: 'module' }],
  shared: { react: provide(React), 'react-dom': provide(ReactDOM) },
});

const root = document.getElementById('root');
window.addEventListener('error', event => (root.textContent = event.message));
const { default: Remote } = await host.loadRemote('remote/Remote');
createRoot(root).render(React.createElement(Remote));
