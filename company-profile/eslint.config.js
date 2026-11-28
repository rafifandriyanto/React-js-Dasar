import js from '@eslint/js' // ngambil aturan dasar pengecekan JavaScript dari ESLint
import globals from 'globals' // ngambil daftar variabel global (kayak window, document) biar gak dikira error
import reactHooks from 'eslint-plugin-react-hooks' // ngambil aturan buat ngecek pemakaian React Hooks (kayak useState)
import reactRefresh from 'eslint-plugin-react-refresh' // ngambil aturan biar fitur fast refresh Vite jalan bener
import { defineConfig, globalIgnores } from 'eslint/config' // ngambil helper buat bikin konfigurasi ESLint sama daftar folder yang di-skip

export default defineConfig([ // nge-export settingan ESLint buat dipake di project ini
  globalIgnores(['dist']), // nyuruh ESLint gak usah ngecek folder dist hasil build
  { // objek konfigurasi aturan buat file JS dan JSX
    files: ['**/*.{js,jsx}'], // berlaku buat semua file yang akhirannya .js atau .jsx
    extends: [ // make kumpulan aturan standar yang udah disiapin plugin
      js.configs.recommended, // aturan wajib/rekomendasi JavaScript umum
      reactHooks.configs.flat.recommended, // aturan rekomendasi buat React Hooks
      reactRefresh.configs.vite, // aturan rekomendasi buat React Refresh di Vite
    ], // penutup extends
    languageOptions: { // settingan bahasa yang dipake pas ESLint baca kode
      globals: globals.browser, // ngenalin variabel bawaan browser (kayak alert, document)
      parserOptions: { ecmaFeatures: { jsx: true } }, // ngasih tau parser kalo kodenya pake sintaks JSX
    }, // penutup languageOptions
  }, // penutup objek konfigurasi
]) // penutup defineConfig
