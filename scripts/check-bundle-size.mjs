import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const DIST_DIR = path.resolve('dist', 'assets');
const SIZE_LIMIT_KB = 250;

async function getChunkFiles(dir) {
  const entries = await readdir(dir);
  return entries.filter((name) => name.endsWith('.js')).map((name) => path.join(dir, name));
}

async function run() {
  const files = await getChunkFiles(DIST_DIR);

  if (files.length === 0) {
    throw new Error('No JS bundle files found. Run npm run build first.');
  }

  const sizes = await Promise.all(
    files.map(async (file) => ({
      file,
      sizeKb: (await stat(file)).size / 1024
    }))
  );

  const totalSize = sizes.reduce((sum, entry) => sum + entry.sizeKb, 0);

  console.log('Bundle size report:');
  sizes.forEach((entry) => {
    console.log(` - ${path.basename(entry.file)}: ${entry.sizeKb.toFixed(2)} KB`);
  });
  console.log(`Total size: ${totalSize.toFixed(2)} KB (limit: ${SIZE_LIMIT_KB} KB)`);

  if (totalSize > SIZE_LIMIT_KB) {
    throw new Error(`Bundle size limit exceeded: ${totalSize.toFixed(2)} KB`);
  }
}

run().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
