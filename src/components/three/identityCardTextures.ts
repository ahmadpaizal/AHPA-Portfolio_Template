import * as THREE from "three";
import { type PersonalData } from "../../data/personal";

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function paintBrushedMetalBase(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
) {
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, "#1C1B19");
  bgGrad.addColorStop(0.45, "#11100F");
  bgGrad.addColorStop(1, "#0B0A09");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle warm studio highlight sweep
  const sheen = ctx.createRadialGradient(
    w * 0.24,
    h * 0.18,
    20,
    w * 0.28,
    h * 0.25,
    w * 0.72,
  );
  sheen.addColorStop(0, "rgba(214, 193, 163, 0.16)");
  sheen.addColorStop(0.45, "rgba(213, 139, 69, 0.05)");
  sheen.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  // Fine horizontal brushed grain
  ctx.save();
  for (let i = 0; i < h; i += 2) {
    const alpha = ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 0.025;
    if (Math.abs(alpha) < 0.008) continue;
    ctx.fillStyle =
      alpha > 0
        ? `rgba(245, 243, 239, ${alpha.toFixed(3)})`
        : `rgba(0, 0, 0, ${Math.abs(alpha).toFixed(3)})`;
    ctx.fillRect(0, i, w, 1);
  }
  ctx.restore();
}

export interface IdentityCardTextureSet {
  frontMap: THREE.CanvasTexture;
  backMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

export function createIdentityCardTextures(
  maxAnisotropy: number,
  profile: PersonalData,
): IdentityCardTextureSet {
  const W = 1280;
  const H = 800;

  const brandUpper = profile.brandName.toUpperCase();
  const disciplinesLine = profile.disciplines.join("  ·  ");
  const educationLine = `${profile.education.program}  ·  ${profile.education.institution}  ·  ${profile.education.country}`;

  // --- FRONT ---
  const frontCanvas = document.createElement("canvas");
  frontCanvas.width = W;
  frontCanvas.height = H;
  const f = frontCanvas.getContext("2d")!;

  paintBrushedMetalBase(f, W, H);

  // Hairline engraved inner frame
  drawRoundedRectPath(f, 44, 44, W - 88, H - 88, 36);
  const borderGrad = f.createLinearGradient(0, 0, W, H);
  borderGrad.addColorStop(0, "rgba(214, 193, 163, 0.52)");
  borderGrad.addColorStop(0.5, "rgba(213, 139, 69, 0.25)");
  borderGrad.addColorStop(1, "rgba(214, 193, 163, 0.42)");
  f.strokeStyle = borderGrad;
  f.lineWidth = 2;
  f.stroke();

  // Subtle corner architectural marks
  f.strokeStyle = "rgba(213, 139, 69, 0.72)";
  f.lineWidth = 2.5;
  const m = 82;
  const len = 26;
  f.beginPath();
  f.moveTo(m, m + len);
  f.lineTo(m, m);
  f.lineTo(m + len, m);
  f.stroke();
  f.beginPath();
  f.moveTo(W - m, H - m - len);
  f.lineTo(W - m, H - m);
  f.lineTo(W - m - len, H - m);
  f.stroke();

  // Minimal metallic smart chip emblem on upper-right
  const chipX = W - 210;
  const chipY = 120;
  drawRoundedRectPath(f, chipX, chipY, 110, 82, 14);
  const chipGrad = f.createLinearGradient(chipX, chipY, chipX + 110, chipY + 82);
  chipGrad.addColorStop(0, "#E3CFAF");
  chipGrad.addColorStop(0.5, "#C7823F");
  chipGrad.addColorStop(1, "#8A5627");
  f.fillStyle = chipGrad;
  f.fill();
  f.strokeStyle = "rgba(18, 16, 14, 0.65)";
  f.lineWidth = 2;
  f.beginPath();
  f.moveTo(chipX, chipY + 28);
  f.lineTo(chipX + 110, chipY + 28);
  f.moveTo(chipX, chipY + 54);
  f.lineTo(chipX + 110, chipY + 54);
  f.moveTo(chipX + 38, chipY);
  f.lineTo(chipX + 38, chipY + 82);
  f.moveTo(chipX + 72, chipY);
  f.lineTo(chipX + 72, chipY + 82);
  f.stroke();

  // Minimal geometric brand emblem (top-left)
  f.save();
  f.translate(120, 155);
  f.strokeStyle = "#D58B45";
  f.lineWidth = 3.5;
  f.beginPath();
  f.moveTo(0, 36);
  f.lineTo(24, -18);
  f.lineTo(48, 36);
  f.stroke();
  f.strokeStyle = "#D6C1A3";
  f.lineWidth = 2;
  f.beginPath();
  f.arc(24, 10, 36, 0, Math.PI * 2);
  f.stroke();
  f.restore();

  // Brand wordmark
  f.fillStyle = "#D6C1A3";
  f.font = '600 28px "Outfit", sans-serif';
  f.letterSpacing = "6px";
  f.fillText(brandUpper, 184, 174);

  // Subtle horizontal divider rule
  f.strokeStyle = "rgba(255, 255, 255, 0.14)";
  f.lineWidth = 1.5;
  f.beginPath();
  f.moveTo(96, 392);
  f.lineTo(W - 96, 392);
  f.stroke();

  // Owner Name (primary identity)
  f.fillStyle = "#F5F3EF";
  f.font = '600 92px "Outfit", sans-serif';
  f.letterSpacing = "-1px";
  f.fillText(profile.fullName, 96, 512, W - 192);

  // Tagline
  f.fillStyle = "#D58B45";
  f.font = '500 32px "Manrope", sans-serif';
  f.letterSpacing = "0.5px";
  f.fillText(profile.tagline, 96, 574, W - 192);

  // Disciplines footer line
  f.fillStyle = "#9A968F";
  f.font = '400 21px "Manrope", sans-serif';
  f.letterSpacing = "0.3px";
  f.fillText(disciplinesLine, 96, 678, W - 320);

  // Edition line bottom-right
  f.fillStyle = "#D6C1A3";
  f.font = '500 20px "JetBrains Mono", monospace';
  f.textAlign = "right";
  f.fillText(`ID  ${profile.copyrightYear}`, W - 96, 678);
  f.textAlign = "left";

  // --- BACK ---
  const backCanvas = document.createElement("canvas");
  backCanvas.width = W;
  backCanvas.height = H;
  const b = backCanvas.getContext("2d")!;

  paintBrushedMetalBase(b, W, H);

  // Magnetic satin band
  const bandGrad = b.createLinearGradient(0, 120, W, 240);
  bandGrad.addColorStop(0, "#050505");
  bandGrad.addColorStop(0.5, "#151412");
  bandGrad.addColorStop(1, "#050505");
  b.fillStyle = bandGrad;
  b.fillRect(0, 118, W, 118);

  // Subtle concentric geometric engraving
  b.save();
  b.translate(W / 2, H * 0.56);
  for (let r = 90; r <= 230; r += 46) {
    b.strokeStyle =
      r === 136 ? "rgba(213, 139, 69, 0.36)" : "rgba(255, 255, 255, 0.08)";
    b.lineWidth = r === 136 ? 2 : 1.2;
    b.beginPath();
    b.arc(0, 0, r, 0, Math.PI * 2);
    b.stroke();
  }
  b.restore();

  // Back frame
  drawRoundedRectPath(b, 44, 44, W - 88, H - 88, 36);
  b.strokeStyle = "rgba(214, 193, 163, 0.28)";
  b.lineWidth = 1.5;
  b.stroke();

  b.textAlign = "center";
  b.fillStyle = "#F5F3EF";
  b.font = '600 54px "Outfit", sans-serif';
  b.letterSpacing = "10px";
  b.fillText(brandUpper, W / 2, 438, W - 220);

  b.fillStyle = "#D6C1A3";
  b.font = '400 26px "Manrope", sans-serif';
  b.letterSpacing = "1px";
  b.fillText(profile.supportingStatement, W / 2, 492, W - 220);

  b.fillStyle = "#8B8780";
  b.font = '400 22px "Manrope", sans-serif';
  b.fillText(educationLine, W / 2, 678, W - 180);
  b.textAlign = "left";

  // --- ROUGHNESS MAP (linear space) ---
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = 512;
  roughCanvas.height = 320;
  const rctx = roughCanvas.getContext("2d")!;
  rctx.fillStyle = "rgb(88,88,88)";
  rctx.fillRect(0, 0, 512, 320);
  for (let y = 0; y < 320; y += 2) {
    const shade = 74 + Math.floor(Math.abs(Math.sin(y * 7.13)) * 34);
    rctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    rctx.fillRect(0, y, 512, 1);
  }

  const frontMap = new THREE.CanvasTexture(frontCanvas);
  frontMap.colorSpace = THREE.SRGBColorSpace;
  frontMap.anisotropy = maxAnisotropy;
  frontMap.needsUpdate = true;

  const backMap = new THREE.CanvasTexture(backCanvas);
  backMap.colorSpace = THREE.SRGBColorSpace;
  backMap.anisotropy = maxAnisotropy;
  backMap.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.needsUpdate = true;

  return { frontMap, backMap, roughnessMap };
}
