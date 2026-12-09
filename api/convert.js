/**
 * 字体格式转换 Serverless API (修复原仓库重复 export default 的 ESM 语法错误)
 * 支持 WOFF2 / WOFF / TTF / OTF 转换与压缩率统计
 */
import { execFile } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import fs from 'fs/promises';
import os from 'os';

const execFileAsync = promisify(execFile);
const SUPPORTED_FORMATS = ['woff2', 'woff', 'ttf', 'otf'];

export function detectFontFormat(buffer) {
  const magic = buffer.subarray(0, 4).toString('hex');
  if (magic === '774f4632') return 'woff2';
  if (magic === '774f4646') return 'woff';
  if (magic === '4f54544f') return 'otf';
  if (magic === '00010000') return 'ttf';
  return 'ttf';
}

export async function convertFont(fontData, sourceFormat, targetFormat) {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'font-convert-'));
  try {
    const fontBuffer = Buffer.from(fontData, 'base64');
    const sourceExt = SUPPORTED_FORMATS.includes(sourceFormat) ? sourceFormat : detectFontFormat(fontBuffer);
    const inputPath = path.join(tmpDir, `input.${sourceExt}`);
    const outputPath = path.join(tmpDir, `output.${targetFormat}`);

    await fs.writeFile(inputPath, fontBuffer);

    if (targetFormat === 'woff2') {
      try {
        await execFileAsync('woff2_compress', [inputPath]);
        const defaultOut = inputPath.replace(/\.[^.]+$/, '.woff2');
        await fs.rename(defaultOut, outputPath);
      } catch {
        await execFileAsync('fonttools', ['ttLib.woff2', 'compress', '-o', outputPath, inputPath]);
      }
    } else if (targetFormat === 'woff') {
      await execFileAsync('fonttools', ['ttLib.woff', 'compress', '-o', outputPath, inputPath]);
    } else {
      await execFileAsync('fonttools', ['ttLib', inputPath, '-o', outputPath]);
    }

    const convertedBuffer = await fs.readFile(outputPath);
    const originalSize = fontBuffer.length;
    const convertedSize = convertedBuffer.length;
    const compressionRatio = Number((((originalSize - convertedSize) / Math.max(1, originalSize)) * 100).toFixed(2));

    return {
      data: convertedBuffer.toString('base64'),
      originalSize,
      convertedSize,
      compressionRatio
    };
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ success: false, error: '仅支持 POST 请求' });

  try {
    const { fontData, sourceFormat, targetFormat } = req.body || {};
    if (!fontData || !targetFormat) {
      return res.status(400).json({ success: false, error: '缺少必要参数: fontData 或 targetFormat' });
    }
    const fmt = String(targetFormat).toLowerCase();
    if (!SUPPORTED_FORMATS.includes(fmt)) {
      return res.status(400).json({ success: false, error: `不支持的目标格式: ${fmt}` });
    }
    const result = await convertFont(fontData, sourceFormat, fmt);
    return res.status(200).json({
      success: true,
      data: { ...result, format: fmt },
      meta: { timestamp: new Date().toISOString(), sourceFormat, targetFormat: fmt }
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message || '字体转换失败' });
  }
}
