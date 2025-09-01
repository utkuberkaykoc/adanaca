'use server';

import fs from 'fs';
import path from 'path';
import { SozlukItem } from '../types';

export async function getSozlukData(): Promise<SozlukItem[]> {
  try {
    const filePath = path.join(process.cwd(), 'data/sozluk.json');
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(fileContents) as SozlukItem[];
    
    return data.sort((a, b) => 
      a.kelime.localeCompare(b.kelime, 'tr', { sensitivity: 'base' })
    );
  } catch (error) {
    console.error('Sözlük verisi okunamadı:', error);
    return [];
  }
}

export async function getSozlukItemBySlug(slug: string): Promise<SozlukItem | undefined> {
  const data = await getSozlukData();
  return data.find(item => item.slug === slug);
}

export async function getAllSlugs(): Promise<string[]> {
  const data = await getSozlukData();
  return data.map(item => item.slug);
}