#!/usr/bin/env node
// Пересчитывает счётчики вопросов:
//   1. таблицу тем в README.md (количество вопросов по файлам и итог);
//   2. строку «**Уровни:** …» в начале каждого questions/*.md (количество вопросов по уровням).
//
//   node scripts/update-counts.mjs           обновить README.md и questions/*.md
//   node scripts/update-counts.mjs --check   только проверить (код выхода 1, если числа устарели)
//
// Вопросом считается строка вида `- [Текст вопроса](ссылка)`.
// Уровень задаётся подзаголовком `#### 🟢 Junior` (🟡 Middle, 🟠 Senior, 🔴 Lead); вопросы
// относятся к ближайшему уровню выше. Если строки «**Уровни:**» в файле ещё нет, она вставляется
// перед первым подзаголовком уровня.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readmePath = path.join(root, 'README.md');
const questionsDir = path.join(root, 'questions');
const checkOnly = process.argv.includes('--check');

const countQuestions = (slug) => {
  const text = fs.readFileSync(path.join(questionsDir, `${slug}.md`), 'utf8');
  return (text.match(/^- \[/gm) ?? []).length;
};

const LEVELS_MARK = '**Уровни:**';
const LEVEL_HEADING = /^#### (🟢|🟡|🟠|🔴) (\S+)/;

// Приводит строку «**Уровни:** [🟢 Junior (15)](#-junior) · …» в файле вопросов к актуальному виду.
// Якорь GitHub для заголовка «#### 🟢 Junior»: эмодзи удаляется, пробел превращается в дефис.
// Возвращает текст проблемы (или null, если всё актуально); при write === true правит файл.
const syncLevels = (file, write) => {
  const full = path.join(questionsDir, file);
  const text = fs.readFileSync(full, 'utf8');
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const lines = text.split(/\r?\n/);

  const levels = [];
  let current = null;
  let firstHeading = -1;
  for (const [i, line] of lines.entries()) {
    const heading = line.match(LEVEL_HEADING);
    if (heading) {
      current = { emoji: heading[1], name: heading[2], count: 0 };
      levels.push(current);
      if (firstHeading === -1) firstHeading = i;
    } else if (line.startsWith('#')) {
      current = null;
    } else if (current && line.startsWith('- [')) {
      current.count++;
    }
  }
  if (!levels.length) return null;

  const expected = `${LEVELS_MARK} ${levels
    .map((l) => `[${l.emoji} ${l.name} (${l.count})](#-${l.name.toLowerCase()})`)
    .join(' · ')}`;

  const existing = lines.findIndex((l) => l.startsWith(LEVELS_MARK));
  if (existing !== -1) {
    if (lines[existing] === expected) return null;
    lines[existing] = expected;
  } else {
    lines.splice(firstHeading, 0, expected, '');
  }

  if (write) fs.writeFileSync(full, lines.join(eol));
  return `${file}: строка «${LEVELS_MARK}» ${existing === -1 ? 'отсутствует' : 'устарела'}`;
};

// Подставляет число в последнюю ячейку строки таблицы. Ширина берётся из строки-разделителя
// (| --- | --- | ---: |), поэтому выравнивание сохраняется даже после ручных правок.
let cellWidth = 0;
const setLastCell = (line, value) => {
  const m = line.match(/^(.*\|)[^|]*\|\s*$/);
  return `${m[1]}${String(value).padStart(cellWidth - 1)} |`;
};

const lines = fs.readFileSync(readmePath, 'utf8').split('\n');
const listed = new Set();
const problems = [];
let total = 0;
let totalLineIndex = -1;

// Заголовок таблицы тем содержит «Вопросов», следующая за ним строка — разделитель.
const headerIndex = lines.findIndex((l) => l.startsWith('|') && l.includes('Вопросов'));
if (headerIndex === -1) {
  console.error('Не найдена таблица тем (колонка «Вопросов») в README.md');
  process.exit(2);
}
cellWidth = lines[headerIndex + 1].match(/\|([^|]*)\|\s*$/)[1].length;

lines.forEach((line, i) => {
  const topic = line.match(/\(\.\/questions\/([\w-]+)\.md\)/);
  if (line.startsWith('|') && topic) {
    const slug = topic[1];
    if (!fs.existsSync(path.join(questionsDir, `${slug}.md`))) {
      problems.push(`README ссылается на несуществующий файл: questions/${slug}.md`);
      return;
    }
    const count = countQuestions(slug);
    listed.add(slug);
    total += count;
    const updated = setLastCell(line, count);
    if (updated !== line) problems.push(`${slug}: в README ${line.match(/(\d+)\s*\|\s*$/)?.[1]}, фактически ${count}`);
    lines[i] = updated;
  } else if (line.startsWith('| **Всего**')) {
    totalLineIndex = i;
  }
});

if (totalLineIndex === -1) {
  console.error('Не найдена строка «Всего» в таблице README.md');
  process.exit(2);
}

const totalCell = `**${total}**`;
const oldTotal = lines[totalLineIndex].match(/\*\*(\d+)\*\*/)?.[1];
if (String(total) !== oldTotal) problems.push(`Всего: в README ${oldTotal}, фактически ${total}`);
lines[totalLineIndex] = setLastCell(lines[totalLineIndex], totalCell);

for (const file of fs.readdirSync(questionsDir)) {
  const slug = file.replace(/\.md$/, '');
  if (file.endsWith('.md') && !listed.has(slug)) {
    problems.push(`questions/${file} отсутствует в таблице README.md (добавьте строку вручную)`);
  }
}

for (const file of fs.readdirSync(questionsDir)) {
  if (!file.endsWith('.md')) continue;
  const problem = syncLevels(file, !checkOnly);
  if (problem) problems.push(problem);
}

if (checkOnly) {
  if (problems.length) {
    console.error('Счётчики устарели:\n- ' + problems.join('\n- '));
    console.error('\nЗапустите: node scripts/update-counts.mjs');
    process.exit(1);
  }
  console.log(`OK: всего вопросов — ${total}`);
} else {
  fs.writeFileSync(readmePath, lines.join('\n'));
  console.log(problems.length ? 'Обновлено:\n- ' + problems.join('\n- ') : 'Счётчики уже актуальны.');
  console.log(`Всего вопросов: ${total}`);
}
