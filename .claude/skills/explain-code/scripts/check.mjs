// 주석만 추가되었고 기존 코드는 그대로인지 검사합니다.
// 사용법: node check.mjs save <파일>  →  주석 추가  →  node check.mjs check <파일>
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";

const [mode, input] = process.argv.slice(2);

function fail(message) {
  console.error(`실패: ${message}`);
  process.exit(1);
}

if (!["save", "check"].includes(mode) || !input) {
  fail("사용법: node check.mjs <save|check> <파일 경로>");
}
const file = resolve(input);
if (!existsSync(file)) fail(`파일을 찾을 수 없습니다: ${file}`);

const id = createHash("sha256").update(file).digest("hex").slice(0, 16);
const backup = join(tmpdir(), `explain-code-${id}${extname(file)}`);

if (mode === "save") {
  copyFileSync(file, backup);
  console.log(`원본 사본을 저장했습니다: ${backup}`);
  process.exit(0);
}

if (!existsSync(backup)) fail("원본 사본이 없습니다. save를 먼저 실행하세요.");
const before = readFileSync(backup, "utf8");
const after = readFileSync(file, "utf8");
const oldLines = before.split("\n");
const newLines = after.split("\n");

// 1. 기존 줄이 순서대로 모두 남아 있는지 확인하고, 추가된 줄을 모읍니다.
const added = [];
let next = 0;
newLines.forEach((line, index) => {
  if (next < oldLines.length && line === oldLines[next]) next += 1;
  else added.push({ line, number: index + 1 });
});
if (next < oldLines.length) {
  fail(`기존 ${next + 1}번째 줄이 바뀌거나 사라졌습니다: ${oldLines[next].trim()}`);
}

// 2. 다음 줄에 적용되는 특수 주석 바로 뒤에 끼어든 줄이 없는지 확인합니다.
for (const { number } of added) {
  if (/disable-next-line|@ts-ignore|@ts-expect-error|prettier-ignore/.test(newLines[number - 2] ?? "")) {
    fail(`${number}번째 줄이 특수 주석과 대상 코드 사이에 있습니다.`);
  }
}

// 3. JS/TS는 주석을 뺀 변환 결과가 같은지 비교합니다.
if (/^\.[cm]?[jt]sx?$/.test(extname(file))) {
  const { default: ts } = await import("typescript");
  const compile = (source) => {
    const result = ts.transpileModule(source, {
      fileName: file,
      reportDiagnostics: true,
      compilerOptions: {
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        jsx: ts.JsxEmit.ReactJSX,
        removeComments: true,
        verbatimModuleSyntax: true,
      },
    });
    if (result.diagnostics?.length) {
      fail(`문법 오류: ${ts.flattenDiagnosticMessageText(result.diagnostics[0].messageText, "\n")}`);
    }
    return result.outputText;
  };
  if (compile(before) !== compile(after)) fail("주석 외에 코드 동작이 달라졌습니다.");
  console.log(`통과: 기존 코드는 그대로이고 ${added.length}줄이 추가되었습니다.`);
} else {
  console.log(`기존 줄은 그대로입니다. 직접 확인: 추가된 ${added.length}줄이 모두 주석인지 살펴보세요.`);
  for (const { line, number } of added) console.log(`${number}: ${line}`);
}
