import fs from 'node:fs';
import path from 'node:path';
import { visit } from 'unist-util-visit';
import { imageSize } from 'image-size';

/**
 * Rehype plugin that enhances local markdown images with explicit dimensions
 * (preventing CLS), lazy loading, async decoding, and clean fallback alt attributes.
 */
export default function rehypeEnhanceImages(options = {}) {
  const publicDir = options.publicDir || path.resolve(process.cwd(), 'public');
  const sizeCache = new Map();

  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'img' || !node.properties) return;

      const src = typeof node.properties.src === 'string' ? node.properties.src.trim() : '';
      if (!src) return;
      node.properties.src = src;

      if (node.properties.alt === undefined || node.properties.alt === null) {
        node.properties.alt = '';
      }

      if (node.properties.loading === undefined) {
        node.properties.loading = 'lazy';
      }
      if (node.properties.decoding === undefined) {
        node.properties.decoding = 'async';
      }

      if (src.startsWith('/images/')) {
        let dims = sizeCache.get(src);
        if (dims === undefined) {
          let decodedSrc = src;
          try {
            decodedSrc = decodeURIComponent(src);
          } catch {
            decodedSrc = src;
          }
          const filePath = path.join(publicDir, decodedSrc.replace(/^\/+/, ''));
          if (fs.existsSync(filePath)) {
            try {
              const buffer = fs.readFileSync(filePath);
              const parsed = imageSize(buffer);
              if (parsed?.width && parsed?.height) {
                dims = { width: parsed.width, height: parsed.height };
              } else {
                dims = null;
              }
            } catch {
              dims = null;
            }
          } else {
            dims = null;
          }
          sizeCache.set(src, dims);
        }

        if (dims) {
          if (!node.properties.width) node.properties.width = dims.width;
          if (!node.properties.height) node.properties.height = dims.height;
        }
      }
    });
  };
}
