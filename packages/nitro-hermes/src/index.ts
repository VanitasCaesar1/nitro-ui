import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

export const hermesSourceDirectory = resolve(import.meta.dir, '../hermes');
export const hermesBuildDirectory = resolve(import.meta.dir, '../.build/hermes-cmake');
const host = `${process.platform}-${process.arch}`;
const manifest = import.meta.resolve(`nitro-hermes-${host}/package.json`);
const manifestPath = fileURLToPath(manifest);
const directory = dirname(manifestPath);
export const hermesBinDirectory = resolve(directory, 'bin');
/** The file extension of the host compilers: `.exe` on Windows. */
export const executableSuffix = process.platform === 'win32' ? '.exe' : '';
export const shermesPath = resolve(hermesBinDirectory, `shermes${executableSuffix}`);
export const hermescPath = resolve(hermesBinDirectory, `hermesc${executableSuffix}`);
