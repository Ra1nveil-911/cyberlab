import {defineConfig} from 'vite';

// Production is served at https://ra1nveil-911.github.io/cyberlab/.
// The dev server stays at / so existing local checks can keep using
// http://127.0.0.1:5173/.
export default defineConfig(({command, isPreview}) => ({
 base: command === 'build' || isPreview ? '/cyberlab/' : '/',
}));
