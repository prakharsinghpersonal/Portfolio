import { useEffect, useRef } from 'react';

function strokePath(ctx, points, color, width = 1) {
  ctx.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.stroke();
}

function glow(ctx, x, y, radius, color) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, 'transparent');
  ctx.fillStyle = gradient;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function drawGrid(ctx, width, height, color) {
  ctx.fillStyle = color;
  const spacing = 15;
  for (let x = (width % spacing) / 2; x < width; x += spacing) {
    for (let y = (height % spacing) / 2; y < height; y += spacing) {
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

function drawVoice(ctx, width, height) {
  ctx.fillStyle = '#071612';
  ctx.fillRect(0, 0, width, height);
  drawGrid(ctx, width, height, 'rgba(131, 234, 201, .13)');

  const centerX = width / 2;
  const centerY = height / 2;
  const scale = Math.min(width / 350, height / 192);
  glow(ctx, centerX, centerY, 148 * scale, 'rgba(23, 121, 92, .39)');

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.scale(scale, scale);

  [29, 42, 61, 82].forEach((radius, index) => {
    ctx.setLineDash(index < 2 ? [] : [2, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(97, 247, 193, ${.26 - index * .05})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  });
  ctx.setLineDash([]);
  strokePath(ctx, [[0, -93], [0, 93]], 'rgba(113, 250, 203, .18)');
  strokePath(ctx, [[-172, 0], [172, 0]], 'rgba(113, 250, 203, .19)');

  for (let x = -156; x <= 156; x += 3.4) {
    const distance = Math.abs(x) / 156;
    const pulse = Math.abs(Math.sin(x * .24) * Math.cos(x * .061));
    const amplitude = 2 + (1 - distance) ** 1.35 * (7 + 48 * pulse);
    ctx.shadowColor = '#39f5bb';
    ctx.shadowBlur = distance < .65 ? 7 : 0;
    strokePath(
      ctx,
      [[x, -amplitude], [x, amplitude]],
      `rgba(99, 255, 203, ${.18 + (1 - distance) * .67})`,
      1.25
    );
  }

  ctx.shadowBlur = 0;
  [[-63, -40], [63, 40], [-105, 30], [105, -30]].forEach(([x, y]) => {
    ctx.fillStyle = '#85ffe0';
    ctx.fillRect(x, y, 2, 2);
  });
  ctx.restore();
}

function drawDocument(ctx, offsetX, offsetY, angle, primary) {
  ctx.save();
  ctx.translate(offsetX, offsetY);
  ctx.rotate(angle);

  const color = ctx.createLinearGradient(-50, -66, 50, 66);
  color.addColorStop(0, primary ? '#302534' : '#281f2c');
  color.addColorStop(1, primary ? '#18151f' : '#17141c');
  ctx.beginPath();
  ctx.roundRect(-50, -65, 100, 130, 8);
  ctx.fillStyle = color;
  ctx.shadowColor = 'rgba(7, 4, 12, .5)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 9;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.strokeStyle = primary ? 'rgba(219, 184, 227, .66)' : 'rgba(197, 152, 209, .4)';
  ctx.lineWidth = 1;
  ctx.stroke();

  if (primary) {
    const left = -35;
    const symbol = ctx.createLinearGradient(left, -46, -17, -28);
    symbol.addColorStop(0, '#dfb9ed');
    symbol.addColorStop(1, '#9d72bc');
    ctx.beginPath();
    ctx.roundRect(left, -47, 17, 17, 4);
    ctx.fillStyle = symbol;
    ctx.fill();
    strokePath(ctx, [[-30, -39], [-22, -39]], '#35263e');
    strokePath(ctx, [[-26, -43], [-26, -35]], '#35263e');
    [46, 29].forEach((length, index) => {
      ctx.fillStyle = index === 0 ? '#b998c4' : '#785d87';
      ctx.fillRect(-11, -44 + index * 7, length, 2);
    });

    [68, 46, 61, 37, 63].forEach((length, index) => {
      ctx.fillStyle = index === 2 ? '#b58ac6' : '#604c68';
      ctx.fillRect(left, -17 + index * 9, length, 2);
    });
    strokePath(ctx, [[-35, 33], [35, 33]], 'rgba(202, 160, 217, .32)');
    strokePath(ctx, [[-14, 48], [-7, 52], [1, 42], [7, 49], [14, 45], [28, 46]], '#81d2bb', 1.1);
  }

  ctx.restore();
}

function drawAfterword(ctx, width, height) {
  ctx.fillStyle = '#19151f';
  ctx.fillRect(0, 0, width, height);
  drawGrid(ctx, width, height, 'rgba(220, 186, 231, .12)');

  const centerX = width / 2;
  const centerY = height / 2;
  const scale = Math.min(width / 345, height / 190);
  glow(ctx, centerX, centerY, 160 * scale, 'rgba(112, 66, 119, .39)');

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.scale(scale, scale);
  ctx.setLineDash([2, 5]);
  strokePath(ctx, [[-124, 43], [-124, -43], [123, -43], [123, 43]], 'rgba(213, 173, 222, .27)');
  ctx.setLineDash([]);
  drawDocument(ctx, 38, -4, .24, false);
  drawDocument(ctx, -35, 7, -.29, false);
  drawDocument(ctx, 0, 1, -.07, true);

  [[-124, -43], [123, -43], [-124, 43], [123, 43]].forEach(([x, y]) => {
    strokePath(ctx, [[x - 3, y], [x + 3, y]], '#b898c2');
    strokePath(ctx, [[x, y - 3], [x, y + 3]], '#b898c2');
  });
  ctx.restore();
}

function projectPoint(x, y, z) {
  return [x * .88 + z * .46, x * -.19 + z * .38 - y * .9];
}

function plotBodyPoint(ctx, x, y, z, intensity, size = 1.35) {
  const [screenX, screenY] = projectPoint(x, y, z);
  ctx.fillStyle = `rgba(133, 255, 207, ${intensity})`;
  ctx.fillRect(screenX, screenY, size, size);
}

function drawPointCloud(ctx, width, height) {
  ctx.fillStyle = '#081612';
  ctx.fillRect(0, 0, width, height);
  const scale = Math.min(width / 330, height / 180);
  glow(ctx, width / 2, height * .54, 152 * scale, 'rgba(36, 116, 82, .31)');

  ctx.save();
  ctx.translate(width / 2, height * .65);
  ctx.scale(scale, scale);

  for (let line = -140; line <= 140; line += 14) {
    strokePath(ctx, [projectPoint(line, 0, -131), projectPoint(line, 0, 131)], 'rgba(91, 194, 149, .15)');
    strokePath(ctx, [projectPoint(-151, 0, line), projectPoint(151, 0, line)], 'rgba(91, 194, 149, .15)');
  }

  for (let step = 0; step < 140; step += 1) {
    const x = Math.sin((step + 1) * 83.17) * 136;
    const z = Math.sin((step + 1) * 37.21) * 88;
    const y = Math.abs(Math.sin(step * 71.31)) ** 4 * 34;
    plotBodyPoint(ctx, x, y, z, y > 22 ? .31 : .15, y > 22 ? 1.5 : 1);
  }

  for (let x = -80; x <= 80; x += 3) {
    const length = Math.abs(x);
    const halfWidth = length > 70 ? 23 - (length - 70) * .8 : 23;
    const roof = 26 + 24 * Math.max(0, 1 - Math.max(0, length - 32) / 28);

    for (let z = -halfWidth; z <= halfWidth; z += 3) {
      const height = roof - 7 * (Math.abs(z) / halfWidth) ** 5;
      const texture = (Math.sin(x * 43 + z * 12) + 1) / 2;
      const isWindow = roof > 34 && Math.abs(z) > 13;
      plotBodyPoint(ctx, x, height, z, isWindow ? .17 + texture * .27 : .34 + texture * .53);
    }

    for (let y = 9; y < roof - 6; y += 3) {
      const wheelDistance = Math.abs(length - 50);
      if (wheelDistance ** 2 + (y - 10) ** 2 < 145) continue;
      const isWindow = y > 31;
      const texture = (Math.cos(x * 81 + y * 15) + 1) / 2;
      plotBodyPoint(ctx, x, y, halfWidth, isWindow ? .24 + texture * .18 : .29 + texture * .49);
    }
  }

  [-50, 50].forEach(wheelX => {
    for (let angle = 0; angle < 6.3; angle += .14) {
      [6, 10].forEach(radius => {
        plotBodyPoint(ctx, wheelX + Math.cos(angle) * radius, 10 + Math.sin(angle) * radius, 25, radius === 10 ? .75 : .4);
      });
    }
  });

  for (let z = -16; z <= 16; z += 2) {
    plotBodyPoint(ctx, 79, 20, z, .85, 1.7);
  }
  ctx.restore();
}

const illustrations = {
  claracare: drawVoice,
  afterword: drawAfterword,
  afterward: drawAfterword,
  lidar: drawPointCloud,
};

export default function ProjectVisual({ projectId }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return undefined;

    const draw = illustrations[projectId] || drawVoice;
    const paint = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(context, width, height);
    };

    paint();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', paint);
      return () => window.removeEventListener('resize', paint);
    }

    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [projectId]);

  return (
    <canvas
      aria-hidden="true"
      ref={canvasRef}
      style={{ display: 'block', width: '100%', height: '100%', backgroundColor: '#091611' }}
    />
  );
}
