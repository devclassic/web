import { defineConfig } from 'rolldown'

export default defineConfig({
  input: 'src/index.js',
  output: {
    file: 'dist-src/index.js',
    minify: true,
    comments: false,
    format: 'es',
  },
  platform: 'node',
  external: [
    'sqlite3',
    'better-sqlite3',
    'pg',
    'oracledb',
    'tedious',
    'mariadb/callback',
    'mysql',
    'mysql2',
  ],
})
