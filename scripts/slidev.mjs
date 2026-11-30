import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function printUsage(stream = process.stdout) {
  stream.write(
    `사용법:
  node scripts/slidev.mjs <명령> <주차 또는 파일 경로> [추가 Slidev 옵션...]

명령:
  dev       Slidev 개발 서버 실행 (미리보기)
  build     정적 웹 빌드 (출력: dist/<주차>)
  export    수강생 배포용 PDF 내보내기 (출력: exports/<주차>.pdf)

주차 / 경로 예시:
  npm run dev -- 1
  npm run dev -- week01
  npm run build -- week01
  npm run export -- slides/week01/slides.md
`
  );
}

const args = process.argv.slice(2);

if (args.length === 0 || args[0] === '--help' || args[0] === '-h' || args[0] === 'help') {
  printUsage(process.stdout);
  process.exit(0);
}

const [command, target, ...extraArgs] = args;
const validCommands = new Set(['dev', 'build', 'export']);

if (!validCommands.has(command) || !target) {
  console.error(`오류: 올바르지 않은 명령 또는 인자입니다. ("${args.join(' ')}")\n`);
  printUsage(process.stderr);
  process.exit(1);
}

let weekName;
let entryRelPath;

if (/^\d{1,2}$/.test(target)) {
  weekName = `week${target.padStart(2, '0')}`;
  entryRelPath = path.join('slides', weekName, 'slides.md');
} else if (/^week\d{1,2}$/i.test(target)) {
  const num = target.slice(4).padStart(2, '0');
  weekName = `week${num}`;
  entryRelPath = path.join('slides', weekName, 'slides.md');
} else {
  entryRelPath = target;
  const resolved = path.resolve(rootDir, entryRelPath);
  const parentName = path.basename(path.dirname(resolved));
  weekName = parentName && parentName !== '.' ? parentName : 'slides';
}

const entryAbsPath = path.resolve(rootDir, entryRelPath);
if (!existsSync(entryAbsPath)) {
  console.error(`오류: 강의안 파일을 찾을 수 없습니다: ${entryRelPath}`);
  console.error(`확인된 경로: ${entryAbsPath}`);
  process.exit(1);
}

let slidevArgs;
if (command === 'dev') {
  slidevArgs = [entryRelPath, ...extraArgs];
} else if (command === 'build') {
  const outDir = path.resolve(rootDir, 'dist', weekName);
  rmSync(outDir, { recursive: true, force: true });
  slidevArgs = ['build', entryRelPath, '--out', outDir, ...extraArgs];
} else {
  const exportsDir = path.resolve(rootDir, 'exports');
  mkdirSync(exportsDir, { recursive: true });
  const outPdf = path.resolve(exportsDir, `${weekName}.pdf`);
  slidevArgs = ['export', entryRelPath, '--output', outPdf, ...extraArgs];
}

const binName = process.platform === 'win32' ? 'slidev.cmd' : 'slidev';
const localSlidevBin = path.join(rootDir, 'node_modules', '.bin', binName);

const result = existsSync(localSlidevBin)
  ? spawnSync(localSlidevBin, slidevArgs, { cwd: rootDir, stdio: 'inherit' })
  : spawnSync('npx', ['slidev', ...slidevArgs], { cwd: rootDir, stdio: 'inherit' });

if (result.error) {
  console.error(`실행 오류: ${result.error.message}`);
  process.exit(1);
}

process.exit(result.status ?? 1);
