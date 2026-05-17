import fs from 'fs/promises';

export const makeFile = async (file: string, initMessageFile: string) => {
    await fs.writeFile(file, initMessageFile)
}

export const readFile = async (file: string) => {
    return await fs.readFile(file, { encoding: 'utf-8' });
}