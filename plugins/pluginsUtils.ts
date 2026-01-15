import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { SSLPinningExpoPluginConfig } from './types';

function generateKeyBase64(bytes = 32) {
  return crypto.randomBytes(bytes).toString('base64');
}

function escapeXml(str = '') {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildNetworkSecurityConfigXml(pinsConfig: SSLPinningExpoPluginConfig) {
  let xml = `<?xml version="1.0" encoding="utf-8"?>\n<network-security-config>\n`;

  // Default policy: if user provided no domains, add empty base-policy that trusts system CAs
  const domains = Object.keys(pinsConfig || {});
  if (domains.length === 0) {
    // no domain-config entries — keep default (no pinning)
    xml += `    <!-- No domain pinning configured -->\n`;
  } else {
    for (const domain of domains) {
      const entry = pinsConfig[domain] || {};
      const pins = Array.isArray(entry.pins) ? entry.pins : [];
      const includeSubdomains = entry.includeSubdomains || 'false';
      const cleartextTrafficPermitted = entry.cleartextTrafficPermitted || 'false'
      const expiration = entry.expiration ? String(entry.expiration) : null;

      xml += `    <domain-config cleartextTrafficPermitted="${cleartextTrafficPermitted}">\n`;
      xml += `        <domain includeSubdomains="${includeSubdomains}">${escapeXml(domain)}</domain>\n`;
      const expAttr = expiration ? ` expiration="${escapeXml(expiration)}"` : '';

      if (pins.length) {
        xml += `        <pin-set${expAttr}>\n`;
        for (const pin of pins) {
          // pin should be base64 SHA-256 string, but we escape anyway
          xml += `            <pin digest="SHA-256">${escapeXml(pin)}</pin>\n`;
        }
        xml += `        </pin-set>\n`;
      }

      xml += `    </domain-config>\n`;
    }
  }

  xml += `</network-security-config>\n`;
  return xml;
}

async function copyDirFiles(srcDir: string, destDir: string): Promise<void> {
  await fs.promises.mkdir(destDir, { recursive: true });
  const files = await fs.promises.readdir(srcDir);

  const operations = files.map(async (filename) => {
    const srcPath = path.join(srcDir, filename);
    const destPath = path.join(destDir, filename);
    const stat = await fs.promises.stat(srcPath);
    if (stat.isFile()) { // only files (avoiding directories)
      await fs.promises.copyFile(srcPath, destPath);
    }
  });

  await Promise.all(operations);
}

function toCppXorHexStrArray(value: string, key: number): string {
  const bytes = Buffer.from(value, "utf8");

  const hexItems = [...bytes]
    .map(b => {
      const xorByte = b ^ key;
      return `0x${xorByte.toString(16).padStart(2, "0").toUpperCase()}`;
    })
    .join(", ");

  return `{ ${hexItems} }`;
}

export default {
  generateKeyBase64,
  escapeXml,
  buildNetworkSecurityConfigXml,
  copyDirFiles,
  toCppXorHexStrArray,
}