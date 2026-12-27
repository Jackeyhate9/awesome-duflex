import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const ALLOWED_CATEGORIES = new Set(['内容创作', '效率办公', '游戏娱乐', '生活陪伴']);
const ALLOWED_EVENT_STATUS_TYPES = new Set(['recruiting', 'archived']);
const ALLOWED_CONFIG_FORMATS = new Set(['yaml', 'json']);
const DANGEROUS_PROTOCOL_RE = /^\s*(javascript|vbscript|data:text\/html):/i;
const ID_SLUG_RE = /^[a-z0-9][a-z0-9-_]{1,63}$/;

const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB
const MAX_VIDEO_BYTES = 15 * 1024 * 1024; // 15 MB

const errors = [];

function fail(msg) {
  errors.push(msg);
}

function readJsonFile(relPath) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    fail(`[缺失文件] 找不到 ${relPath}`);
    return null;
  }
  const raw = fs.readFileSync(fullPath, 'utf8');
  if (raw.charCodeAt(0) === 0xfeff) {
    fail(`[编码错误] ${relPath} 包含 UTF-8 BOM，请使用 UTF-8 无 BOM 编码保存`);
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    fail(`[JSON 语法错误] ${relPath} 解析失败（请检查英文引号和末尾多余逗号）：${err.message}`);
    return null;
  }
}

function validateMediaPath(fieldValue, fieldLabel, expectedDir, maxBytes, allowedExts) {
  if (fieldValue === undefined || fieldValue === '') return;
  if (typeof fieldValue !== 'string') {
    fail(`[类型错误] ${fieldLabel} 必须是字符串`);
    return;
  }
  const trimmed = fieldValue.trim();
  if (!trimmed) return;

  if (DANGEROUS_PROTOCOL_RE.test(trimmed)) {
    fail(`[安全拦截] ${fieldLabel} 包含高危协议：${trimmed}`);
    return;
  }

  // Allow https:// URLs or relative ./images/... ./videos/... paths under public/
  if (/^https?:\/\//i.test(trimmed)) {
    if (!/^https:\/\//i.test(trimmed)) {
      fail(`[安全要求] ${fieldLabel} 外链必须使用 https:// 协议：${trimmed}`);
    }
    return;
  }

  const normalizedRel = trimmed.replace(/^\.\//, '').replace(/^\//, '');
  if (!normalizedRel.startsWith(`${expectedDir}/`) || normalizedRel.includes('..')) {
    fail(
      `[路径规范] ${fieldLabel} 本地文件必须放在 public/${expectedDir}/ 下并以 "./${expectedDir}/文件名" 引用（当前值：${trimmed}）`
    );
    return;
  }

  const ext = path.extname(normalizedRel).toLowerCase();
  if (!allowedExts.includes(ext)) {
    fail(
      `[格式限制] ${fieldLabel} 不支持的文件后缀 "${ext}"，仅允许：${allowedExts.join(', ')}`
    );
    return;
  }

  const assetDiskPath = path.join(ROOT, 'public', normalizedRel);
  if (!fs.existsSync(assetDiskPath)) {
    fail(`[文件不存在] ${fieldLabel} 指向的本地素材未找到：public/${normalizedRel}`);
    return;
  }

  const stat = fs.statSync(assetDiskPath);
  if (stat.size > maxBytes) {
    const sizeMb = (stat.size / (1024 * 1024)).toFixed(2);
    const limitMb = (maxBytes / (1024 * 1024)).toFixed(0);
    fail(`[体积超限] public/${normalizedRel} 大小为 ${sizeMb}MB，超过上限 ${limitMb}MB`);
  }
}

function validateRecipes() {
  const recipes = readJsonFile('src/data/recipes.json');
  if (!Array.isArray(recipes)) {
    if (recipes !== null) fail('[结构错误] src/data/recipes.json 最外层必须是数组 [...]');
    return;
  }

  if (recipes.length === 0) {
    fail('[数据为空] src/data/recipes.json 至少需要保留 1 条配方记录');
    return;
  }

  const seenIds = new Set();

  recipes.forEach((item, idx) => {
    const prefix = `recipes.json 第 ${idx + 1} 条 (${item?.id || '未知ID'})`;
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      fail(`[结构错误] ${prefix} 必须是 JSON 对象 {...}`);
      return;
    }

    if (typeof item.id !== 'string' || !ID_SLUG_RE.test(item.id)) {
      fail(
        `[ID 规范] ${prefix} 的 "id" 必须为 2~64 位小写字母、数字或连字符（如 "my-recipe-01"）`
      );
    } else if (seenIds.has(item.id)) {
      fail(`[ID 重复] ${prefix} 的 "id" (${item.id}) 与已有配方冲突`);
    } else {
      seenIds.add(item.id);
    }

    for (const reqField of ['title', 'author', 'model', 'ruleSummary', 'configCode', 'tokenSaving']) {
      if (typeof item[reqField] !== 'string' || item[reqField].trim().length === 0) {
        fail(`[必填缺失] ${prefix} 缺少非空字符串字段 "${reqField}"`);
      }
    }

    if (typeof item.title === 'string' && item.title.length > 40) {
      fail(`[字数超限] ${prefix} 的 "title" 请控制在 40 字以内`);
    }

    if (!ALLOWED_CATEGORIES.has(item.category)) {
      fail(
        `[分类错误] ${prefix} 的 "category" ("${item.category}") 必须是以下之一：${[
          ...ALLOWED_CATEGORIES,
        ].join(' / ')}`
      );
    }

    if (!ALLOWED_CONFIG_FORMATS.has(item.configFormat)) {
      fail(`[配置格式错误] ${prefix} 的 "configFormat" 必须是 "yaml" 或 "json"`);
    }

    if (!item.states || typeof item.states !== 'object') {
      fail(`[三态缺失] ${prefix} 必须包含 "states" 对象`);
    } else {
      for (const stateKey of ['silent', 'trigger', 'background']) {
        if (
          typeof item.states[stateKey] !== 'string' ||
          item.states[stateKey].trim().length === 0
        ) {
          fail(`[三态缺失] ${prefix} 的 "states.${stateKey}" 不能为空`);
        }
      }
    }

    validateMediaPath(item.coverImage, `${prefix}.coverImage`, 'images', MAX_IMAGE_BYTES, [
      '.png',
      '.jpg',
      '.jpeg',
      '.webp',
      '.svg',
    ]);
    validateMediaPath(item.videoUrl, `${prefix}.videoUrl`, 'videos', MAX_VIDEO_BYTES, [
      '.mp4',
      '.webm',
      '.gif',
    ]);
  });
}

function validateEvents() {
  const events = readJsonFile('src/data/events.json');
  if (!Array.isArray(events)) {
    if (events !== null) fail('[结构错误] src/data/events.json 最外层必须是数组 [...]');
    return;
  }

  const seenIds = new Set();

  events.forEach((ev, idx) => {
    const prefix = `events.json 第 ${idx + 1} 条 (${ev?.id || '未知ID'})`;
    if (!ev || typeof ev !== 'object' || Array.isArray(ev)) {
      fail(`[结构错误] ${prefix} 必须是 JSON 对象 {...}`);
      return;
    }

    if (typeof ev.id !== 'string' || !ID_SLUG_RE.test(ev.id)) {
      fail(`[ID 规范] ${prefix} 的 "id" 必须为小写字母、数字或连字符`);
    } else if (seenIds.has(ev.id)) {
      fail(`[ID 重复] ${prefix} 的 "id" (${ev.id}) 重复`);
    } else {
      seenIds.add(ev.id);
    }

    for (const reqField of ['issue', 'city', 'date', 'title', 'status', 'highlight']) {
      if (typeof ev[reqField] !== 'string' || ev[reqField].trim().length === 0) {
        fail(`[必填缺失] ${prefix} 缺少非空字符串字段 "${reqField}"`);
      }
    }

    if (!ALLOWED_EVENT_STATUS_TYPES.has(ev.statusType)) {
      fail(`[状态类型错误] ${prefix} 的 "statusType" 必须是 "recruiting" 或 "archived"`);
    }

    if (typeof ev.ctaLink === 'string' && DANGEROUS_PROTOCOL_RE.test(ev.ctaLink)) {
      fail(`[安全拦截] ${prefix}.ctaLink 包含高危协议`);
    }

    validateMediaPath(ev.coverImage, `${prefix}.coverImage`, 'images', MAX_IMAGE_BYTES, [
      '.png',
      '.jpg',
      '.jpeg',
      '.webp',
      '.svg',
    ]);
    validateMediaPath(ev.videoUrl, `${prefix}.videoUrl`, 'videos', MAX_VIDEO_BYTES, [
      '.mp4',
      '.webm',
      '.gif',
    ]);
  });
}

function scanPublicMediaSizes() {
  const checks = [
    { dir: 'images', max: MAX_IMAGE_BYTES, exts: new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg', '.gitkeep']) },
    { dir: 'videos', max: MAX_VIDEO_BYTES, exts: new Set(['.mp4', '.webm', '.gif', '.gitkeep']) },
  ];

  for (const { dir, max, exts } of checks) {
    const targetDir = path.join(ROOT, 'public', dir);
    if (!fs.existsSync(targetDir)) continue;
    for (const entry of fs.readdirSync(targetDir, { withFileTypes: true })) {
      if (!entry.isFile()) continue;
      if (entry.name === '.gitkeep') continue;
      const ext = path.extname(entry.name).toLowerCase();
      if (!exts.has(ext)) {
        fail(`[非法素材类型] public/${dir}/${entry.name} 后缀不允许入库`);
      }
      const stat = fs.statSync(path.join(targetDir, entry.name));
      if (stat.size > max) {
        fail(
          `[素材体积超标] public/${dir}/${entry.name} 超过 ${(max / (1024 * 1024)).toFixed(0)}MB 限制`
        );
      }
    }
  }
}

function validateSiteCopy() {
  const site = readJsonFile('src/data/site.json');
  if (!site || typeof site !== 'object' || Array.isArray(site)) {
    if (site !== null) fail('[结构错误] src/data/site.json 必须是 JSON 对象 {...}');
    return;
  }
  for (const section of ['navbar', 'hero', 'homeSections', 'tracks', 'hubPages', 'submitModal', 'footer']) {
    if (!(section in site)) {
      fail(`[字段缺失] src/data/site.json 缺少顶层模块 "${section}"`);
    }
  }
  if (!Array.isArray(site.tracks) || site.tracks.length === 0) {
    fail('[字段缺失] src/data/site.json 的 "tracks" 必须是非空数组');
  }
}

validateSiteCopy();
validateRecipes();
validateEvents();
scanPublicMediaSizes();

if (errors.length > 0) {
  console.error('\n❌ Awesome-DuFlex 数据与安全门禁校验未通过：');
  for (const e of errors) {
    console.error(`  - ${e}`);
  }
  process.exit(1);
} else {
  console.log('✅ Awesome-DuFlex 数据语法、必填字段、安全链接与媒体体积校验全部通过！');
}
