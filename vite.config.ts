import { fileURLToPath, URL } from "node:url";
import { defineConfig } from 'vite'
import { version } from './package.json'
import vue from '@vitejs/plugin-vue'


// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: '/hris',
  // server: {
  //   host: '192.163.10.240', // Allows access from other devices
  //   port: 80, // Or your preferred port
  // },
  define: {
    __APP_VERSION__: JSON.stringify(version),
  },
  esbuild: {
    supported: {
      'top-level-await': true //browsers can handle top-level-await features
    },
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "~": fileURLToPath(new URL("./node_modules", import.meta.url)),
    },
  },
})
