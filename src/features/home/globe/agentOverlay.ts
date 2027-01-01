/** AI theme for the globe: six services orbit it and exchange data with the core. */
const services = ["Search", "RAG", "MCP", "Agents", "LLMs", "Workflows"] as const;
const fullTurn = Math.PI * 2;

export const drawAgents = (
  context: CanvasRenderingContext2D,
  time: number,
  radius: number,
): void => {
  const fontSize = Math.max(10, radius * 0.095);
  context.save();
  context.globalCompositeOperation = "source-over";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = `700 ${fontSize}px "DM Sans Variable", sans-serif`;

  services.forEach((service, position) => {
    const angle = time * 0.22 + (position / services.length) * fullTurn + 0.6;
    const width = context.measureText(service).width + fontSize * (radius < 100 ? 1.2 : 1.8);
    // Reserve space for the widest label when the globe tilts near the edge.
    const orbit =
      radius < 100 ? radius * 1.16 : Math.min(radius * 1.16, radius * 1.38 - width / 2 - 4);
    const x = Math.cos(angle) * orbit;
    const y = Math.sin(angle) * radius * 0.94;

    context.globalAlpha = 0.45;
    context.strokeStyle = "#67e8f9";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(x, y);
    context.stroke();

    const travel = (time * 0.55 + position / services.length) % 1;
    context.globalAlpha = 1;
    context.fillStyle = "#cffafe";
    context.beginPath();
    context.arc(x * travel, y * travel, 2.6, 0, fullTurn);
    context.fill();

    const neon = context.createLinearGradient(x - width / 2, y, x + width / 2, y);
    neon.addColorStop(0, "#22d3ee");
    neon.addColorStop(0.5, "#8b5cf6");
    neon.addColorStop(1, "#ec4899");
    const pulse = 0.5 + 0.5 * Math.sin(time * 2.4 + position * 1.5);
    context.save();
    context.shadowColor = "#c026d3";
    context.shadowBlur = 4 + pulse * 16;
    context.lineWidth = 2;
    context.fillStyle = "#0d0f33f2";
    context.strokeStyle = neon;
    context.beginPath();
    context.roundRect(x - width / 2, y - fontSize, width, fontSize * 2, fontSize);
    context.fill();
    context.stroke();
    context.restore();
    context.fillStyle = "#fff";
    context.fillText(service, x, y + 0.5);
  });

  context.globalAlpha = 1;
  const pulse = (1 - Math.cos(time * 3.6)) / 2;
  const scale = 1 + pulse * 0.38;
  context.scale(scale, scale);
  const glow = context.createRadialGradient(0, 0, 0, 0, 0, radius * 0.36);
  glow.addColorStop(0, "#170e50");
  glow.addColorStop(0.5, "#281466ec");
  glow.addColorStop(1, "#28146600");
  context.fillStyle = glow;
  context.fillRect(-radius, -radius, radius * 2, radius * 2);
  context.strokeStyle = `rgba(126, 229, 255, ${0.22 + pulse * 0.55})`;
  context.lineWidth = 1 + pulse;
  context.beginPath();
  context.arc(0, 0, radius * 0.24, 0, fullTurn);
  context.stroke();
  context.shadowColor = "#6d4aff";
  context.shadowBlur = 8 + 28 * pulse;
  context.fillStyle = "#fff";
  context.font = `800 ${fontSize * 2.4}px "DM Sans Variable", sans-serif`;
  context.fillText("AI", 0, 0);
  context.restore();
};
