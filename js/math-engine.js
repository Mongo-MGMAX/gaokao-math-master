(function () {
  window.MathMaster = window.MathMaster || {};

  function fmt(n, digits = 2) {
    if (!Number.isFinite(n)) return '无定义';
    if (Math.abs(n) < 1e-9) n = 0;
    const s = n.toFixed(digits);
    return s.replace(/\.0+$/, '').replace(/(\.\d*?[1-9])0+$/, '$1');
  }

  function fmtSigned(n, digits = 2) {
    const v = Math.abs(n) < 1e-9 ? 0 : n;
    return (v >= 0 ? '+ ' : '− ') + fmt(Math.abs(v), digits);
  }

  const FUNCTIONS = {
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    asin: Math.asin,
    acos: Math.acos,
    atan: Math.atan,
    ln: Math.log,
    lg: Math.log10,
    log: Math.log10,
    log2: Math.log2,
    sqrt: Math.sqrt,
    abs: Math.abs,
    exp: Math.exp,
    floor: Math.floor,
    ceil: Math.ceil
  };

  function tokenize(expr) {
    const raw = String(expr || '')
      .replace(/（/g, '(')
      .replace(/）/g, ')')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/π/g, 'pi')
      .replace(/\s+/g, '');

    if (!raw) throw new Error('表达式不能为空');

    const tokens = [];
    let i = 0;
    while (i < raw.length) {
      const ch = raw[i];
      if (/[0-9.]/.test(ch)) {
        let j = i;
        let dotCount = 0;
        while (j < raw.length && /[0-9.]/.test(raw[j])) {
          if (raw[j] === '.') dotCount++;
          if (dotCount > 1) throw new Error('数字格式错误');
          j++;
        }
        tokens.push({ type: 'num', value: parseFloat(raw.slice(i, j)) });
        i = j;
        continue;
      }

      if (/[a-zA-Z]/.test(ch)) {
        const rest = raw.slice(i).toLowerCase();
        const fnNames = Object.keys(FUNCTIONS).sort((a, b) => b.length - a.length);
        let matchedFn = null;
        for (const name of fnNames) {
          if (rest.startsWith(name)) {
            matchedFn = name;
            break;
          }
        }
        if (matchedFn) {
          tokens.push({ type: 'fn', value: matchedFn });
          i += matchedFn.length;
          continue;
        }
        if (rest.startsWith('pi')) {
          tokens.push({ type: 'num', value: Math.PI });
          i += 2;
          continue;
        }
        const letter = ch.toLowerCase();
        if (letter === 'e') {
          tokens.push({ type: 'num', value: Math.E });
          i += 1;
          continue;
        }
        if (['x', 'a', 'b', 'c'].includes(letter)) {
          tokens.push({ type: 'var', value: letter });
          i += 1;
          continue;
        }
        throw new Error(`未识别的符号 "${ch}"，可使用 x、a、b、c、pi、e 及 sin/cos/ln/sqrt/abs/exp`);
      }

      if ('+-*/^()|'.includes(ch)) {
        tokens.push({ type: 'op', value: ch });
        i++;
        continue;
      }
      throw new Error(`无法解析字符 "${ch}"`);
    }

    // 处理 |...| 绝对值写法（简单非嵌套）
    const normalized = [];
    let absOpen = false;
    for (const t of tokens) {
      if (t.type === 'op' && t.value === '|') {
        if (!absOpen) {
          normalized.push({ type: 'fn', value: 'abs' });
          normalized.push({ type: 'op', value: '(' });
          absOpen = true;
        } else {
          normalized.push({ type: 'op', value: ')' });
          absOpen = false;
        }
      } else {
        normalized.push(t);
      }
    }
    if (absOpen) throw new Error('绝对值符号 "|" 未成对闭合');

    // 插入隐式乘号：如 2x、3(x+1)、xsin(x)、2pi
    const withMul = [];
    for (let k = 0; k < normalized.length; k++) {
      const cur = normalized[k];
      withMul.push(cur);
      const next = normalized[k + 1];
      if (!next) continue;
      const curEnd =
        cur.type === 'num' ||
        cur.type === 'var' ||
        (cur.type === 'op' && cur.value === ')');
      const nextStart =
        next.type === 'var' ||
        next.type === 'fn' ||
        next.type === 'num' ||
        (next.type === 'op' && next.value === '(');
      if (curEnd && nextStart) {
        withMul.push({ type: 'op', value: '*' });
      }
    }
    return withMul;
  }

  function compileExpression(exprStr) {
    const tokens = tokenize(exprStr);
    let pos = 0;

    function peek() {
      return tokens[pos];
    }
    function consume() {
      return tokens[pos++];
    }

    function parseExpr() {
      let node = parseTerm();
      while (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        const right = parseTerm();
        const left = node;
        node = op === '+' ? (env) => left(env) + right(env) : (env) => left(env) - right(env);
      }
      return node;
    }

    function parseTerm() {
      let node = parseUnary();
      while (peek() && peek().type === 'op' && (peek().value === '*' || peek().value === '/')) {
        const op = consume().value;
        const right = parseUnary();
        const left = node;
        node = op === '*' ? (env) => left(env) * right(env) : (env) => left(env) / right(env);
      }
      return node;
    }

    function parseUnary() {
      if (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        const inner = parseUnary();
        return op === '-' ? (env) => -inner(env) : inner;
      }
      return parsePower();
    }

    function parsePower() {
      let base = parsePrimary();
      if (peek() && peek().type === 'op' && peek().value === '^') {
        consume();
        const exp = parseUnary();
        const left = base;
        return (env) => Math.pow(left(env), exp(env));
      }
      return base;
    }

    function parsePrimary() {
      const t = peek();
      if (!t) throw new Error('表达式不完整，请检查括号或运算符');
      if (t.type === 'num') {
        consume();
        const val = t.value;
        return () => val;
      }
      if (t.type === 'var') {
        consume();
        const key = t.value;
        return (env) => env[key];
      }
      if (t.type === 'fn') {
        consume();
        const fn = FUNCTIONS[t.value];
        if (peek() && peek().type === 'op' && peek().value === '(') {
          consume();
          const arg = parseExpr();
          if (!peek() || peek().value !== ')') throw new Error(`函数 ${t.value} 缺少右括号 ")"`);
          consume();
          return (env) => fn(arg(env));
        }
        const arg = parseUnary();
        return (env) => fn(arg(env));
      }
      if (t.type === 'op' && t.value === '(') {
        consume();
        const inner = parseExpr();
        if (!peek() || peek().value !== ')') throw new Error('缺少右括号 ")"');
        consume();
        return inner;
      }
      throw new Error(`语法错误：意外的 "${t.value}"`);
    }

    const evaluator = parseExpr();
    if (pos < tokens.length) {
      throw new Error(`存在多余的符号 "${tokens[pos].value}"`);
    }
    return (x, params = {}) => evaluator({ x, a: params.a ?? 1, b: params.b ?? 0, c: params.c ?? 0 });
  }

  function derivative(fn, x) {
    const h = 1e-5;
    const y1 = fn(x + h);
    const y2 = fn(x - h);
    if (!Number.isFinite(y1) || !Number.isFinite(y2)) return NaN;
    return (y1 - y2) / (2 * h);
  }

  function findZeros(fn, xMin, xMax, steps = 360) {
    const roots = [];
    const dx = (xMax - xMin) / steps;
    let prevX = xMin;
    let prevY = fn(prevX);

    for (let i = 1; i <= steps; i++) {
      const x = xMin + i * dx;
      const y = fn(x);
      if (Number.isFinite(prevY) && Number.isFinite(y)) {
        if (Math.abs(y) < 1e-5) {
          roots.push(x);
        } else if (prevY * y < 0 && Math.abs(y - prevY) < 40) {
          let lo = prevX;
          let hi = x;
          let yLo = prevY;
          for (let k = 0; k < 22; k++) {
            const mid = (lo + hi) / 2;
            const yMid = fn(mid);
            if (!Number.isFinite(yMid)) break;
            if (yLo * yMid <= 0) {
              hi = mid;
            } else {
              lo = mid;
              yLo = yMid;
            }
          }
          const r = (lo + hi) / 2;
          if (Math.abs(fn(r)) < 0.25) roots.push(r);
        }
      }
      prevX = x;
      prevY = y;
    }

    const dedup = [];
    for (const r of roots) {
      if (!dedup.some((d) => Math.abs(d - r) < 0.04)) dedup.push(r);
    }
    return dedup;
  }

  function findExtrema(fn, xMin, xMax, steps = 320) {
    const res = [];
    const dx = (xMax - xMin) / steps;
    let prevX = xMin;
    let prevD = derivative(fn, prevX);

    for (let i = 1; i <= steps; i++) {
      const x = xMin + i * dx;
      const d = derivative(fn, x);
      if (Number.isFinite(prevD) && Number.isFinite(d) && prevD * d < 0 && Math.abs(d - prevD) < 80) {
        let lo = prevX;
        let hi = x;
        let dLo = prevD;
        for (let k = 0; k < 18; k++) {
          const mid = (lo + hi) / 2;
          const dMid = derivative(fn, mid);
          if (!Number.isFinite(dMid)) break;
          if (dLo * dMid <= 0) hi = mid;
          else {
            lo = mid;
            dLo = dMid;
          }
        }
        const ex = (lo + hi) / 2;
        const ey = fn(ex);
        if (Number.isFinite(ey) && Math.abs(ey) < 1e4) {
          const type = prevD > 0 ? '极大值' : '极小值';
          if (!res.some((item) => Math.abs(item.x - ex) < 0.06)) {
            res.push({ x: ex, y: ey, type });
          }
        }
      }
      prevX = x;
      prevD = d;
    }
    return res;
  }

  function niceStep(range, maxTicks) {
    const rough = range / maxTicks;
    const pow = Math.pow(10, Math.floor(Math.log10(rough)));
    const frac = rough / pow;
    let nice;
    if (frac <= 1.2) nice = 1;
    else if (frac <= 2.5) nice = 2;
    else if (frac <= 5.5) nice = 5;
    else nice = 10;
    return nice * pow;
  }

  function formatPiTick(val) {
    const k = Math.round((val / Math.PI) * 2);
    if (k === 0) return '';
    if (k === 1) return 'π/2';
    if (k === -1) return '-π/2';
    if (k % 2 === 0) {
      const m = k / 2;
      if (m === 1) return 'π';
      if (m === -1) return '-π';
      return `${m}π`;
    }
    return `${k}π/2`;
  }

  class GraphBoard {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.width = 600;
      this.height = 320;
      this.view = { xMin: -6, xMax: 6, yMin: -5, yMax: 5, piAxis: false, equalAspect: false };
      this.eff = { ...this.view };
      this.resize();
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const w = Math.max(260, Math.floor(rect.width || 600));
      const h = Math.max(220, Math.floor(rect.height || 320));
      this.width = w;
      this.height = h;
      if (this.canvas.width !== Math.floor(w * dpr) || this.canvas.height !== Math.floor(h * dpr)) {
        this.canvas.width = Math.floor(w * dpr);
        this.canvas.height = Math.floor(h * dpr);
      }
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this._computeEffectiveBounds();
    }

    setView(view) {
      this.view = { piAxis: false, equalAspect: false, ...view };
      this._computeEffectiveBounds();
    }

    _computeEffectiveBounds() {
      const { xMin, xMax, yMin, yMax, equalAspect } = this.view;
      if (!equalAspect) {
        this.eff = { xMin, xMax, yMin, yMax };
        return;
      }
      const cx = (xMin + xMax) / 2;
      const cy = (yMin + yMax) / 2;
      const reqW = xMax - xMin;
      const reqH = yMax - yMin;
      const canvasAspect = this.width / this.height;
      const reqAspect = reqW / reqH;
      if (canvasAspect > reqAspect) {
        const newW = reqH * canvasAspect;
        this.eff = { xMin: cx - newW / 2, xMax: cx + newW / 2, yMin, yMax };
      } else {
        const newH = reqW / canvasAspect;
        this.eff = { xMin, xMax, yMin: cy - newH / 2, yMax: cy + newH / 2 };
      }
    }

    toPxX(x) {
      return ((x - this.eff.xMin) / (this.eff.xMax - this.eff.xMin)) * this.width;
    }

    toPxY(y) {
      return ((this.eff.yMax - y) / (this.eff.yMax - this.eff.yMin)) * this.height;
    }

    toWorldX(px) {
      return this.eff.xMin + (px / this.width) * (this.eff.xMax - this.eff.xMin);
    }

    toWorldY(py) {
      return this.eff.yMax - (py / this.height) * (this.eff.yMax - this.eff.yMin);
    }

    clearAndGrid() {
      const ctx = this.ctx;
      const { width, height, eff } = this;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);

      const xStep = this.view.piAxis ? Math.PI / 2 : niceStep(eff.xMax - eff.xMin, width < 420 ? 7 : 11);
      const yStep = niceStep(eff.yMax - eff.yMin, height < 280 ? 5 : 7);

      // 网格线
      ctx.lineWidth = 1;
      ctx.strokeStyle = '#EEF2F6';
      ctx.beginPath();
      const xStart = Math.ceil(eff.xMin / xStep) * xStep;
      for (let x = xStart; x <= eff.xMax + 1e-9; x += xStep) {
        const px = Math.round(this.toPxX(x)) + 0.5;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, height);
      }
      const yStart = Math.ceil(eff.yMin / yStep) * yStep;
      for (let y = yStart; y <= eff.yMax + 1e-9; y += yStep) {
        const py = Math.round(this.toPxY(y)) + 0.5;
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
      }
      ctx.stroke();

      // 坐标轴
      const ox = this.toPxX(0);
      const oy = this.toPxY(0);
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      if (oy >= 0 && oy <= height) {
        ctx.moveTo(0, oy);
        ctx.lineTo(width - 4, oy);
      }
      if (ox >= 0 && ox <= width) {
        ctx.moveTo(ox, height);
        ctx.lineTo(ox, 4);
      }
      ctx.stroke();

      // 轴箭头与 x, y 标号
      ctx.fillStyle = '#475569';
      if (oy >= 10 && oy <= height - 10) {
        ctx.beginPath();
        ctx.moveTo(width - 2, oy);
        ctx.lineTo(width - 10, oy - 4);
        ctx.lineTo(width - 10, oy + 4);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'italic 600 13px "Times New Roman", Georgia, serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';
        ctx.fillText('x', width - 6, oy - 6);
      }
      if (ox >= 10 && ox <= width - 10) {
        ctx.beginPath();
        ctx.moveTo(ox, 2);
        ctx.lineTo(ox - 4, 10);
        ctx.lineTo(ox + 4, 10);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'italic 600 13px "Times New Roman", Georgia, serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('y', ox + 7, 5);
      }

      // 刻度文字
      ctx.fillStyle = '#64748B';
      ctx.font = '11px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      const labelY = Math.min(Math.max(oy + 13, 14), height - 6);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let x = xStart; x <= eff.xMax + 1e-9; x += xStep) {
        if (Math.abs(x) < xStep * 0.15) continue;
        const px = this.toPxX(x);
        if (px < 18 || px > width - 18) continue;
        const label = this.view.piAxis ? formatPiTick(x) : fmt(x, 1);
        ctx.fillText(label, px, labelY);
      }

      const labelX = Math.min(Math.max(ox - 6, 26), width - 10);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      for (let y = yStart; y <= eff.yMax + 1e-9; y += yStep) {
        if (Math.abs(y) < yStep * 0.15) continue;
        const py = this.toPxY(y);
        if (py < 14 || py > height - 14) continue;
        ctx.fillText(fmt(y, 1), labelX, py);
      }

      if (ox >= 12 && ox <= width - 12 && oy >= 12 && oy <= height - 12) {
        ctx.font = 'italic 12px "Times New Roman", serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'top';
        ctx.fillText('O', ox - 5, oy + 4);
      }
    }

    plotFunction(fn, opts = {}) {
      const ctx = this.ctx;
      const color = opts.color || '#1D4ED8';
      const width = opts.width || 2.5;
      const dash = opts.dash || [];
      const xStart = Math.max(this.eff.xMin, opts.xMin ?? this.eff.xMin);
      const xEnd = Math.min(this.eff.xMax, opts.xMax ?? this.eff.xMax);
      const samples = opts.samples || Math.max(360, Math.floor(this.width * 1.1));
      const ySpan = this.eff.yMax - this.eff.yMin;

      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      let drawing = false;
      let prevY = NaN;
      ctx.beginPath();

      for (let i = 0; i <= samples; i++) {
        const x = xStart + (i / samples) * (xEnd - xStart);
        const y = fn(x);
        const valid = Number.isFinite(y) && Math.abs(y) < ySpan * 6 + 50;
        if (!valid) {
          drawing = false;
          prevY = NaN;
          continue;
        }
        if (drawing && Math.abs(y - prevY) > ySpan * 1.4) {
          drawing = false;
        }
        const px = this.toPxX(x);
        const py = this.toPxY(y);
        if (!drawing) {
          ctx.moveTo(px, py);
          drawing = true;
        } else {
          ctx.lineTo(px, py);
        }
        prevY = y;
      }
      ctx.stroke();
      ctx.restore();
    }

    shadeBetween(fnTop, fnBottom, x1, x2, fillStyle = 'rgba(29, 78, 216, 0.12)') {
      const ctx = this.ctx;
      const a = Math.max(Math.min(x1, x2), this.eff.xMin);
      const b = Math.min(Math.max(x1, x2), this.eff.xMax);
      if (b <= a) return;
      const steps = 120;
      ctx.save();
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const x = a + (i / steps) * (b - a);
        const y = fnTop(x);
        if (!Number.isFinite(y)) continue;
        const px = this.toPxX(x);
        const py = this.toPxY(y);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      for (let i = steps; i >= 0; i--) {
        const x = a + (i / steps) * (b - a);
        const y = fnBottom(x);
        if (!Number.isFinite(y)) continue;
        ctx.lineTo(this.toPxX(x), this.toPxY(y));
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    drawSegment(x1, y1, x2, y2, opts = {}) {
      const ctx = this.ctx;
      ctx.save();
      ctx.strokeStyle = opts.color || '#64748B';
      ctx.lineWidth = opts.width || 1.6;
      ctx.setLineDash(opts.dash || []);
      ctx.beginPath();
      ctx.moveTo(this.toPxX(x1), this.toPxY(y1));
      ctx.lineTo(this.toPxX(x2), this.toPxY(y2));
      ctx.stroke();
      ctx.restore();
    }

    drawInfiniteLine(k, b, opts = {}) {
      const x1 = this.eff.xMin - 2;
      const x2 = this.eff.xMax + 2;
      this.drawSegment(x1, k * x1 + b, x2, k * x2 + b, opts);
    }

    drawVerticalLine(x, opts = {}) {
      this.drawSegment(x, this.eff.yMin, x, this.eff.yMax, opts);
      if (opts.label) {
        this.drawTag(x, this.eff.yMax - (this.eff.yMax - this.eff.yMin) * 0.08, opts.label, {
          color: opts.color || '#475569',
          align: 'left',
          dx: 6
        });
      }
    }

    drawHorizontalLine(y, opts = {}) {
      this.drawSegment(this.eff.xMin, y, this.eff.xMax, y, opts);
      if (opts.label) {
        this.drawTag(this.eff.xMax - (this.eff.xMax - this.eff.xMin) * 0.03, y, opts.label, {
          color: opts.color || '#475569',
          align: 'right',
          dy: -10
        });
      }
    }

    drawCircle(cx, cy, r, opts = {}) {
      const ctx = this.ctx;
      const px = this.toPxX(cx);
      const py = this.toPxY(cy);
      const rx = Math.abs(this.toPxX(cx + r) - px);
      const ry = Math.abs(this.toPxY(cy + r) - py);
      ctx.save();
      ctx.strokeStyle = opts.color || '#1D4ED8';
      ctx.lineWidth = opts.width || 2.4;
      ctx.fillStyle = opts.fill || 'rgba(29, 78, 216, 0.06)';
      ctx.beginPath();
      ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
      if (opts.fill !== false) ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    drawEllipse(cx, cy, a, b, opts = {}) {
      const ctx = this.ctx;
      const px = this.toPxX(cx);
      const py = this.toPxY(cy);
      const rx = Math.abs(this.toPxX(cx + a) - px);
      const ry = Math.abs(this.toPxY(cy + b) - py);
      ctx.save();
      ctx.strokeStyle = opts.color || '#1D4ED8';
      ctx.lineWidth = opts.width || 2.5;
      ctx.fillStyle = opts.fill || 'rgba(29, 78, 216, 0.05)';
      ctx.beginPath();
      ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    drawHyperbola(a, b, opts = {}) {
      const ctx = this.ctx;
      ctx.save();
      ctx.strokeStyle = opts.color || '#1D4ED8';
      ctx.lineWidth = opts.width || 2.5;
      const tMax = 2.6;
      const steps = 140;
      for (const sign of [-1, 1]) {
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const t = -tMax + (i / steps) * 2 * tMax;
          const x = sign * a * Math.cosh(t);
          const y = b * Math.sinh(t);
          const px = this.toPxX(x);
          const py = this.toPxY(y);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    drawPoint(x, y, opts = {}) {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      const px = this.toPxX(x);
      const py = this.toPxY(y);
      if (px < -15 || px > this.width + 15 || py < -15 || py > this.height + 15) return;
      const ctx = this.ctx;
      const r = opts.radius || 5;
      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(px, py, r + 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = opts.color || '#C83E37';
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();

      if (opts.label) {
        this.drawTag(x, y, opts.label, {
          color: opts.color || '#14213D',
          dx: opts.dx ?? 8,
          dy: opts.dy ?? -10,
          align: opts.align || 'left'
        });
      }
      ctx.restore();
    }

    drawTag(x, y, text, opts = {}) {
      const ctx = this.ctx;
      let px = this.toPxX(x) + (opts.dx || 0);
      let py = this.toPxY(y) + (opts.dy || 0);
      ctx.save();
      ctx.font = '600 12px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      const tw = ctx.measureText(text).width;
      const padX = 5;
      const boxW = tw + padX * 2;
      const boxH = 20;

      if (opts.align === 'right') px -= boxW;
      else if (opts.align === 'center') px -= boxW / 2;

      px = Math.max(4, Math.min(this.width - boxW - 4, px));
      py = Math.max(4, Math.min(this.height - boxH - 4, py - boxH / 2));

      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.9)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(px, py, boxW, boxH, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = opts.color || '#14213D';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, px + padX, py + boxH / 2);
      ctx.restore();
    }

    bindPointer(onDrag) {
      let active = false;
      const emit = (clientX, clientY) => {
        const rect = this.canvas.getBoundingClientRect();
        const px = clientX - rect.left;
        const py = clientY - rect.top;
        onDrag(this.toWorldX(px), this.toWorldY(py));
      };

      this.canvas.addEventListener('pointerdown', (e) => {
        active = true;
        this.canvas.setPointerCapture?.(e.pointerId);
        emit(e.clientX, e.clientY);
      });

      this.canvas.addEventListener('pointermove', (e) => {
        if (!active && e.pointerType !== 'mouse') return;
        if (!active && e.buttons === 0) return;
        emit(e.clientX, e.clientY);
      });

      const stop = () => {
        active = false;
      };
      this.canvas.addEventListener('pointerup', stop);
      this.canvas.addEventListener('pointercancel', stop);
    }
  }

  window.MathMaster.Engine = {
    fmt,
    fmtSigned,
    compileExpression,
    derivative,
    findZeros,
    findExtrema,
    GraphBoard
  };
})();
