// 把 models/ 下的 kungfu_frog.glb.part1/2/3 按顺序拼回 kungfu_frog.glb，并校验 sha256。
// 用法：node scripts/merge-frog.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const modelsDir = join(here, '..', 'models');
const PARTS = ['kungfu_frog.glb.part1', 'kungfu_frog.glb.part2', 'kungfu_frog.glb.part3'];
const EXPECTED_SHA = 'fbd6924a0cf7d09e31ae8cd31c7c2457541c52a2e472204031a4538fac1d8ca0';

const buffers = [];
for (const name of PARTS) {
  const buf = await readFile(join(modelsDir, name));
  buffers.push(buf);
  console.log(`读取 ${name}  ${(buf.length / 1024 / 1024).toFixed(2)} MB`);
}

const merged = Buffer.concat(buffers);
const sha = createHash('sha256').update(merged).digest('hex');
const out = join(modelsDir, 'kungfu_frog.glb');
await writeFile(out, merged);

console.log(`\n合并完成 -> models/kungfu_frog.glb  ${(merged.length / 1024 / 1024).toFixed(2)} MB`);
console.log(`sha256  ${sha}`);
if (sha !== EXPECTED_SHA) {
  console.error('⚠ 校验失败：哈希与清单不一致，文件可能损坏');
  process.exit(1);
}
console.log('✓ 校验通过');
