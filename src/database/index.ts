import * as SQLite from 'expo-sqlite';
import * as Crypto from 'expo-crypto';
import { schema } from './schema';

let db: SQLite.SQLiteDatabase | null = null;
export async function database() {
  if (!db) db = await SQLite.openDatabaseAsync('sigkebun.db');
  return db;
}
export async function initDatabase() {
  const conn = await database();
  await conn.execAsync(schema);
  const count = await conn.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM users');
  if ((count?.count ?? 0) === 0) {
    const now = new Date().toISOString();
    const hash = async (password: string) => Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `sigkebun-demo:${password}`);
    await conn.withTransactionAsync(async () => {
      await conn.runAsync('INSERT INTO users(username,password_hash,name,role,active,created_at,updated_at) VALUES(?,?,?,?,1,?,?)', 'admin', await hash('admin123'), 'Administrator', 'ADMIN', now, now);
      await conn.runAsync('INSERT INTO users(username,password_hash,name,role,active,created_at,updated_at) VALUES(?,?,?,?,1,?,?)', 'petugas', await hash('petugas123'), 'Petugas Lapangan', 'PETUGAS', now, now);
      const crops = [
        ['Kelapa Sawit', 'Perkebunan kelapa sawit', '#16845D'],
        ['Karet', 'Perkebunan karet', '#B7791F'],
        ['Kakao', 'Perkebunan kakao', '#805AD5'],
        ['Kopi', 'Perkebunan kopi', '#9C5635']
      ];
      for (const crop of crops) await conn.runAsync('INSERT INTO crop_types(name,description,color,created_at) VALUES(?,?,?,?)', ...crop, now);
    });
  }
  const version = await conn.getFirstAsync<{ version: number }>('SELECT version FROM schema_version LIMIT 1');
  if (!version) { await conn.runAsync('INSERT INTO schema_version(version) VALUES(1)'); }
}
