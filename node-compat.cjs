// Node.js compatibility module for Next.js
// This module provides polyfills and compatibility shims for Node.js built-ins
// when running in a browser or edge runtime environment

if (typeof globalThis !== 'undefined') {
  // Add any necessary polyfills or shims here
  if (!globalThis.process) {
    globalThis.process = {
      env: {},
      version: '20.0.0',
      versions: {},
      platform: 'darwin',
      arch: 'arm64',
      cwd: () => '/',
    };
  }
}

module.exports = {};
