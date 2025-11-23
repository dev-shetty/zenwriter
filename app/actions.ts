'use server';

import fs from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';

const DRAFTS_DIR = path.join(process.cwd(), 'drafts');

export async function getFiles() {
  try {
    const files = await fs.readdir(DRAFTS_DIR);
    return files.filter(file => file.endsWith('.md')).sort();
  } catch (error) {
    console.error('Error reading drafts directory:', error);
    return [];
  }
}

export async function getFileContent(filename: string) {
  try {
    const filePath = path.join(DRAFTS_DIR, filename);
    const content = await fs.readFile(filePath, 'utf-8');
    return content;
  } catch (error) {
    console.error(`Error reading file ${filename}:`, error);
    return '';
  }
}

export async function createFile(filename: string) {
  try {
    if (!filename.endsWith('.md')) {
      filename += '.md';
    }
    const filePath = path.join(DRAFTS_DIR, filename);
    // Check if file exists
    try {
      await fs.access(filePath);
      throw new Error('File already exists');
    } catch (e: any) {
        if (e.code !== 'ENOENT') throw e;
    }

    await fs.writeFile(filePath, '', 'utf-8');
    revalidatePath('/');
    return { success: true, filename };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function saveFile(filename: string, content: string) {
  try {
    const filePath = path.join(DRAFTS_DIR, filename);
    await fs.writeFile(filePath, content, 'utf-8');
    revalidatePath('/');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteFile(filename: string) {
  try {
    const filePath = path.join(DRAFTS_DIR, filename);
    await fs.unlink(filePath);
    revalidatePath('/');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function renameFile(oldName: string, newName: string) {
  try {
    if (!newName.endsWith('.md')) {
      newName += '.md';
    }
    const oldPath = path.join(DRAFTS_DIR, oldName);
    const newPath = path.join(DRAFTS_DIR, newName);

    // Check if new name exists
    try {
      await fs.access(newPath);
      throw new Error('File with new name already exists');
    } catch (e: any) {
        if (e.code !== 'ENOENT') throw e;
    }

    await fs.rename(oldPath, newPath);
    revalidatePath('/');
    return { success: true, newName };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
