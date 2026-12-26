export type StackToolId =
  | "google-calendar"
  | "outlook"
  | "gmail"
  | "twilio"
  | "stripe"
  | "zapier"
  | "hubspot"
  | "slack";

export type StackTool = {
  id: StackToolId;
  name: string;
  glow: string;
};

export const STACK_TOOLS: StackTool[] = [
  { id: "google-calendar", name: "Google Calendar", glow: "rgba(66, 133, 244, 0.30)" },
  { id: "outlook", name: "Outlook", glow: "rgba(40, 168, 234, 0.30)" },
  { id: "gmail", name: "Gmail", glow: "rgba(234, 67, 53, 0.28)" },
  { id: "twilio", name: "Twilio SMS", glow: "rgba(242, 47, 70, 0.28)" },
  { id: "stripe", name: "Stripe", glow: "rgba(99, 91, 255, 0.32)" },
  { id: "zapier", name: "Zapier", glow: "rgba(255, 74, 0, 0.28)" },
  { id: "hubspot", name: "HubSpot CRM", glow: "rgba(255, 122, 89, 0.30)" },
  { id: "slack", name: "Slack", glow: "rgba(54, 197, 240, 0.28)" },
];

type Palette = {
  deep: string;
  accent: string;
  ink: string;
};

const drawRoundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) => {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
};

/**
 * Draws each tool's geometric brand mark centered at (cx, cy) inside a `size × size` box.
 */
const drawToolMark = (
  ctx: CanvasRenderingContext2D,
  id: StackToolId,
  cx: number,
  cy: number,
  size: number,
) => {
  ctx.save();
  ctx.translate(cx, cy);
  const s = size / 48;
  ctx.scale(s, s);
  ctx.translate(-24, -24);

  switch (id) {
    case "google-calendar": {
      ctx.fillStyle = "#ffffff";
      drawRoundedRect(ctx, 5, 5, 38, 38, 7);
      ctx.fill();

      ctx.save();
      drawRoundedRect(ctx, 5, 5, 38, 38, 7);
      ctx.clip();
      ctx.fillStyle = "#4285F4";
      ctx.fillRect(5, 5, 29, 9);
      ctx.fillRect(5, 14, 9, 20);
      ctx.fillStyle = "#1967D2";
      ctx.fillRect(34, 5, 9, 9);
      ctx.fillStyle = "#FBBC04";
      ctx.fillRect(34, 14, 9, 20);
      ctx.fillStyle = "#34A853";
      ctx.fillRect(5, 34, 9, 9);
      ctx.fillRect(14, 34, 20, 9);
      ctx.fillStyle = "#EA4335";
      ctx.beginPath();
      ctx.moveTo(34, 34);
      ctx.lineTo(43, 34);
      ctx.lineTo(34, 43);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = "#ffffff";
      drawRoundedRect(ctx, 13, 13, 22, 22, 3);
      ctx.fill();

      ctx.fillStyle = "#1a73e8";
      ctx.font = '700 15px "Inter", "Helvetica Neue", Arial, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("31", 24, 24.5);
      break;
    }

    case "outlook": {
      ctx.fillStyle = "#28a8ea";
      drawRoundedRect(ctx, 16, 12, 27, 26, 4);
      ctx.fill();

      ctx.fillStyle = "#0a2767";
      ctx.beginPath();
      ctx.moveTo(16, 12);
      ctx.lineTo(43, 12);
      ctx.lineTo(43, 18);
      ctx.lineTo(29.5, 27);
      ctx.lineTo(16, 18);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#50d9ff";
      ctx.beginPath();
      ctx.moveTo(16, 18);
      ctx.lineTo(29.5, 27);
      ctx.lineTo(16, 38);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#1490df";
      ctx.beginPath();
      ctx.moveTo(43, 18);
      ctx.lineTo(29.5, 27);
      ctx.lineTo(43, 38);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#0f6cbd";
      drawRoundedRect(ctx, 5, 11, 22, 26, 4.5);
      ctx.fill();

      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.ellipse(16, 24, 5.2, 6.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case "gmail": {
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.fillStyle = "#4285F4";
      drawRoundedRect(ctx, 5, 15, 8.5, 23, 2.5);
      ctx.fill();
      ctx.fillStyle = "#34A853";
      drawRoundedRect(ctx, 34.5, 15, 8.5, 23, 2.5);
      ctx.fill();

      ctx.fillStyle = "#EA4335";
      ctx.beginPath();
      ctx.moveTo(5, 15.5);
      ctx.quadraticCurveTo(5, 10, 10.5, 11.2);
      ctx.lineTo(24, 21.5);
      ctx.lineTo(37.5, 11.2);
      ctx.quadraticCurveTo(43, 10, 43, 15.5);
      ctx.lineTo(43, 19);
      ctx.lineTo(24, 32.5);
      ctx.lineTo(5, 19);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#FBBC04";
      ctx.beginPath();
      ctx.moveTo(34.5, 16);
      ctx.lineTo(43, 10.8);
      ctx.quadraticCurveTo(43, 15.5, 43, 18.5);
      ctx.lineTo(34.5, 24.8);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#C5221F";
      ctx.beginPath();
      ctx.moveTo(13.5, 16);
      ctx.lineTo(5, 10.8);
      ctx.quadraticCurveTo(5, 15.5, 5, 18.5);
      ctx.lineTo(13.5, 24.8);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case "twilio": {
      ctx.strokeStyle = "#F22F46";
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(24, 24, 16.5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#F22F46";
      const d = 5.4;
      for (const [dx, dy] of [
        [-d, -d],
        [d, -d],
        [-d, d],
        [d, d],
      ]) {
        ctx.beginPath();
        ctx.arc(24 + dx, 24 + dy, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case "stripe": {
      ctx.fillStyle = "#635BFF";
      drawRoundedRect(ctx, 5, 5, 38, 38, 9);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = '800 28px "Inter Tight", "Inter", Arial, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("S", 24, 25);
      break;
    }

    case "zapier": {
      ctx.strokeStyle = "#FF4A00";
      ctx.lineWidth = 5.2;
      ctx.lineCap = "round";
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        const r1 = 6.2;
        const r2 = 17.5;
        ctx.beginPath();
        ctx.moveTo(24 + Math.cos(angle) * r1, 24 + Math.sin(angle) * r1);
        ctx.lineTo(24 + Math.cos(angle) * r2, 24 + Math.sin(angle) * r2);
        ctx.stroke();
      }
      ctx.fillStyle = "#161614";
      ctx.beginPath();
      ctx.arc(24, 24, 4.4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case "hubspot": {
      ctx.strokeStyle = "#FF7A59";
      ctx.fillStyle = "#FF7A59";
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";

      const spokes: [number, number, number][] = [
        [24, 9.5, 3.5],
        [37.5, 29, 4.6],
        [10.5, 36.5, 3.2],
      ];
      for (const [x, y, r] of spokes) {
        ctx.beginPath();
        ctx.moveTo(24, 24);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#161614";
      ctx.beginPath();
      ctx.arc(24, 24, 8.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#FF7A59";
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.arc(24, 24, 7.6, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case "slack": {
      const pill = (x: number, y: number, w: number, h: number, color: string) => {
        ctx.fillStyle = color;
        drawRoundedRect(ctx, x, y, w, h, Math.min(w, h) / 2);
        ctx.fill();
      };
      const dot = (x: number, y: number, r: number, color: string) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      };
      pill(6.5, 16, 15, 6.2, "#36C5F0");
      dot(18.5, 10, 3.1, "#36C5F0");
      pill(26, 6.5, 6.2, 15, "#2EB67D");
      dot(38.2, 18.5, 3.1, "#2EB67D");
      pill(26.5, 26, 15, 6.2, "#ECB22E");
      dot(29.5, 38.2, 3.1, "#ECB22E");
      pill(16, 26.5, 6.2, 15, "#E01E5A");
      dot(10, 29.5, 3.1, "#E01E5A");
      break;
    }
  }

  ctx.restore();
};

export const createToolTileCanvas = (tool: StackTool, palette: Palette): HTMLCanvasElement => {
  const w = 640;
  const h = 400;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const r = 28;

  ctx.save();
  drawRoundedRect(ctx, 2, 2, w - 4, h - 4, r);
  ctx.clip();

  const baseGrad = ctx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, "#1d1c19");
  baseGrad.addColorStop(0.55, "#121210");
  baseGrad.addColorStop(1, palette.deep);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  const brandGlow = ctx.createRadialGradient(w * 0.5, h * 0.39, 10, w * 0.5, h * 0.39, 230);
  brandGlow.addColorStop(0, tool.glow);
  brandGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = brandGlow;
  ctx.fillRect(0, 0, w, h);

  const sheen = ctx.createLinearGradient(0, 0, w * 0.65, h * 0.5);
  sheen.addColorStop(0, "rgba(255, 255, 255, 0.10)");
  sheen.addColorStop(0.45, "rgba(255, 255, 255, 0.02)");
  sheen.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = palette.accent;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.arc(w - 42, 42, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  const badgeSize = 138;
  const badgeX = (w - badgeSize) / 2;
  const badgeY = 82;
  drawRoundedRect(ctx, badgeX, badgeY, badgeSize, badgeSize, 34);
  ctx.fillStyle = "rgba(255, 255, 255, 0.065)";
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
  ctx.stroke();

  drawToolMark(ctx, tool.id, w / 2, badgeY + badgeSize / 2, 92);

  ctx.fillStyle = palette.ink;
  ctx.font = '500 34px "Inter Tight", "Inter", "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(tool.name, w / 2, 292);

  ctx.fillStyle = palette.accent;
  ctx.globalAlpha = 0.55;
  drawRoundedRect(ctx, w / 2 - 22, 328, 44, 2.5, 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.restore();

  drawRoundedRect(ctx, 3, 3, w - 6, h - 6, r);
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.stroke();

  return canvas;
};
