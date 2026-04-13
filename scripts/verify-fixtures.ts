import {markdownToBlocks} from '../src';
import {readdirSync, readFileSync} from 'fs';
import {join} from 'path';

async function main() {
  const fixtureDir = './fixtures';
  const files = readdirSync(fixtureDir)
    .filter(f => f.endsWith('.md'))
    .sort();

  for (const file of files) {
    const content = readFileSync(join(fixtureDir, file), 'utf-8').trim();
    if (!content) continue;
    try {
      const blocks = await markdownToBlocks(content);
      console.log(
        `${file}: ${blocks.length} blocks → ${blocks
          .map(b => b.type)
          .join(', ')}`
      );
    } catch (e: unknown) {
      console.log(`${file}: ERROR - ${(e as Error).message}`);
    }
  }
}

void main();
