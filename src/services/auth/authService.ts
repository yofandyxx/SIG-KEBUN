import * as Crypto from 'expo-crypto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { database } from '../../database';
import { Session, UserRole } from '../../types';

const SESSION_KEY = 'sigkebun.session.v1';
export async function login(username: string, password: string): Promise<Session> {
  if (!username.trim() || !password) throw new Error('Username dan password wajib diisi.');
  const db = await database();
  const hash = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `sigkebun-demo:${password}`);
  const user = await db.getFirstAsync<{id:number;username:string;name:string;role:UserRole}>(
    'SELECT id,username,name,role FROM users WHERE username=? AND password_hash=? AND active=1',
    username.trim(), hash
  );
  if (!user) throw new Error('Username atau password salah.');
  const session: Session = user;
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}
export async function getSession(): Promise<Session | null> {
  const raw = await AsyncStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw); const s = value as Partial<Session>;
    if (!value || typeof value !== 'object' || !Number.isInteger(s.id) || typeof s.username !== 'string' || typeof s.name !== 'string' || (s.role !== 'ADMIN' && s.role !== 'PETUGAS')) throw new Error('Invalid session');
    const id = s.id as number;
    const db = await database();
    const user = await db.getFirstAsync<{id:number;username:string;name:string;role:UserRole}>('SELECT id,username,name,role FROM users WHERE id=? AND username=? AND active=1', id, s.username);
    if (!user || user.id !== id || user.username !== s.username) throw new Error('Invalid session');
    return user;
  } catch { await AsyncStorage.removeItem(SESSION_KEY); return null; }
}
export async function logout() { await AsyncStorage.removeItem(SESSION_KEY); }
