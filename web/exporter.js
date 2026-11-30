/**
 * AliTravel Brand Kit — Client-Side Vector-to-PNG & Social Asset Exporter
 * Renders pure SVG assets and exact-pixel social banners directly via HTML5 Canvas.
 */

const ALI_COLORS = {
  indigo: '#1E467F',
  indigoDeep: '#15325B',
  coral: '#F5623D',
  cream: '#FBF4E9',
  teal: '#2FB6C3',
  white: '#FFFFFF',
};

function showToast(msg) {
  const el = document.getElementById('ali-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__aliToastTimer);
  window.__aliToastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function copyText(text, label) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`Đã copy ${label || text}`);
  });
}

function triggerDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

async function fetchSvgText(relativePath) {
  const res = await fetch(relativePath);
  if (!res.ok) throw new Error(`Cannot load ${relativePath}`);
  return await res.text();
}

async function downloadSvg(relativePath, filename) {
  try {
    const svgText = await fetchSvgText(relativePath);
    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    triggerDownload(url, filename);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Đã tải vector: ${filename}`);
  } catch (err) {
    triggerDownload(relativePath, filename);
    showToast(`Đang tải ${filename}...`);
  }
}

async function exportSvgToPng(relativePath, targetWidth, filename, bgColor = null) {
  try {
    await document.fonts.ready;
    const svgText = await fetchSvgText(relativePath);
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgText, 'image/svg+xml');
    const svgEl = doc.documentElement;
    const vb = (svgEl.getAttribute('viewBox') || '0 0 512 512').split(/\s+/).map(Number);
    const ratio = vb[3] / vb[2];
    const width = targetWidth;
    const height = Math.round(targetWidth * ratio);

    svgEl.setAttribute('width', width);
    svgEl.setAttribute('height', height);
    const serialized = new XMLSerializer().serializeToString(svgEl);
    const svgBlob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (bgColor) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, width, height);
      }
      ctx.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(url);
      canvas.toBlob((pngBlob) => {
        const pngUrl = URL.createObjectURL(pngBlob);
        triggerDownload(pngUrl, filename);
        setTimeout(() => URL.revokeObjectURL(pngUrl), 1500);
        showToast(`Đã xuất PNG (${width}×${height}px): ${filename}`);
      }, 'image/png');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      showToast('Hãy mở qua local server hoặc tải trực tiếp file SVG.');
    };
    img.src = url;
  } catch (err) {
    showToast('Lưu ý: Trình duyệt chặn fetch file:// cục bộ — dùng nút Tải SVG hoặc mở qua Live Server.');
  }
}

async function exportSocialCanvas({ width, height, bg, theme, title, filename, layout = 'horizontal' }) {
  await document.fonts.ready;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Background fill
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle geometric compass arcs (brand signature)
  ctx.save();
  ctx.strokeStyle = theme === 'dark' ? 'rgba(251,244,233,0.08)' : 'rgba(30,70,127,0.06)';
  ctx.lineWidth = Math.max(2, width * 0.002);
  const cx = layout === 'avatar' ? width / 2 : width * 0.85;
  const cy = height / 2;
  [0.25, 0.42, 0.6].forEach((f) => {
    ctx.beginPath();
    ctx.arc(cx, cy, Math.min(width, height) * f, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.restore();

  // Accent bar
  ctx.fillStyle = ALI_COLORS.coral;
  ctx.fillRect(0, height - Math.max(6, Math.round(height * 0.015)), width, Math.max(6, Math.round(height * 0.015)));

  const logoPath =
    layout === 'avatar'
      ? 'logos/alitravel-icon-color.svg'
      : theme === 'dark'
        ? 'logos/alitravel-lockup-horizontal-dark.svg'
        : 'logos/alitravel-lockup-horizontal-full.svg';

  try {
    const svgText = await fetchSvgText(logoPath);
    const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      if (layout === 'avatar') {
        const size = Math.round(Math.min(width, height) * 0.76);
        ctx.drawImage(img, (width - size) / 2, (height - size) / 2, size, size);
      } else {
        const maxH = Math.round(height * 0.54);
        const maxW = Math.round(width * 0.68);
        const aspect = 880 / 280;
        let drawW = maxH * aspect;
        let drawH = maxH;
        if (drawW > maxW) {
          drawW = maxW;
          drawH = drawW / aspect;
        }
        ctx.drawImage(img, (width - drawW) / 2, (height - drawH) / 2, drawW, drawH);
      }
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => {
        const outUrl = URL.createObjectURL(blob);
        triggerDownload(outUrl, filename);
        setTimeout(() => URL.revokeObjectURL(outUrl), 1500);
        showToast(`Đã xuất ${title} (${width}×${height}px)`);
      }, 'image/png');
    };
    img.src = url;
  } catch (err) {
    showToast('Mở index.html qua local HTTP server để xuất Canvas PNG tự động.');
  }
}

function setLogoSurface(surface) {
  document.querySelectorAll('.surface-btn').forEach((b) => b.classList.toggle('active', b.dataset.surface === surface));
  document.querySelectorAll('.logo-stage').forEach((stage) => {
    if (stage.dataset.lockSurface) return;
    stage.classList.remove('bg-white', 'bg-cream', 'bg-indigo', 'bg-check');
    stage.classList.add(`bg-${surface}`);
  });
}

function openLightbox(src, caption) {
  const lb = document.getElementById('ali-lightbox');
  document.getElementById('lb-img').src = src;
  document.getElementById('lb-cap').textContent = caption;
  lb.classList.add('open');
}

function closeLightbox() {
  document.getElementById('ali-lightbox').classList.remove('open');
}
