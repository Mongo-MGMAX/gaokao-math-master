(function () {
  window.MathMaster = window.MathMaster || {};
  const { fmt, fmtSigned, derivative, findZeros } = window.MathMaster.Engine;

  // 为 12 讲每一讲定制专属可视化渲染逻辑与实时数据面板
  const VISUALIZERS = {
    quadratic: {
      view: { xMin: -6, xMax: 6, yMin: -6, yMax: 8 },
      render(board, p, traceX) {
        const a = Math.abs(p.a) < 0.05 ? (p.a >= 0 ? 0.1 : -0.1) : p.a;
        const b = p.b;
        const c = p.c;
        const m = Math.min(p.m, p.n);
        const n = Math.max(p.m, p.n);
        const f = (x) => a * x * x + b * x + c;
        const axis = -b / (2 * a);
        const vertexY = f(axis);
        const delta = b * b - 4 * a * c;

        board.setView(this.view);
        board.clearAndGrid();

        // 闭区间 [m, n] 阴影背景
        board.shadeBetween(() => 10, () => -10, m, n, 'rgba(15, 118, 110, 0.08)');
        board.drawVerticalLine(m, { color: '#0F766E', dash: [4, 4], width: 1.4 });
        board.drawVerticalLine(n, { color: '#0F766E', dash: [4, 4], width: 1.4 });

        // 对称轴
        board.drawVerticalLine(axis, {
          color: '#B45309',
          dash: [6, 4],
          width: 1.6,
          label: `对称轴 x=${fmt(axis)}`
        });

        // 完整抛物线（淡色）与闭区间加粗段
        board.plotFunction(f, { color: 'rgba(29, 78, 216, 0.35)', width: 2 });
        board.plotFunction(f, { color: '#1D4ED8', width: 3.4, xMin: m, xMax: n });

        // 顶点
        board.drawPoint(axis, vertexY, {
          color: '#B45309',
          label: `顶点(${fmt(axis)}, ${fmt(vertexY)})`,
          dy: a > 0 ? 14 : -14
        });

        // 实根
        if (delta >= 0) {
          const sq = Math.sqrt(delta);
          const x1 = (-b - sq) / (2 * a);
          const x2 = (-b + sq) / (2 * a);
          board.drawPoint(x1, 0, { color: '#C83E37', label: `x₁=${fmt(x1)}`, dy: -14 });
          if (delta > 1e-4) {
            board.drawPoint(x2, 0, { color: '#C83E37', label: `x₂=${fmt(x2)}`, dy: -14 });
          }
        }

        // 闭区间最值点
        const candidates = [m, n];
        if (axis >= m && axis <= n) candidates.push(axis);
        let maxX = candidates[0], minX = candidates[0];
        candidates.forEach((cx) => {
          if (f(cx) > f(maxX)) maxX = cx;
          if (f(cx) < f(minX)) minX = cx;
        });
        board.drawPoint(maxX, f(maxX), { color: '#0F766E', radius: 5.5 });
        board.drawPoint(minX, f(minX), { color: '#0F766E', radius: 5.5 });

        if (traceX !== null) {
          board.drawPoint(traceX, f(traceX), {
            color: '#14213D',
            label: `P(${fmt(traceX)}, ${fmt(f(traceX))})`
          });
        }

        const posText =
          axis < m ? '对称轴在区间左侧' : axis > n ? '对称轴在区间右侧' : '对称轴落入区间内（顶点必取一端最值）';

        return {
          formulaHtml: `<span class="math"><i>f</i>(<i>x</i>) = ${fmt(a)}<i>x</i>² ${fmtSigned(b)}<i>x</i> ${fmtSigned(c)}</span>，闭区间 <span class="math">[${fmt(m)}, ${fmt(n)}]</span>`,
          hud: `区间 [${fmt(m)}, ${fmt(n)}]：最大值 ${fmt(f(maxX))}，最小值 ${fmt(f(minX))}`,
          readouts: [
            { label: '对称轴 x = -b/(2a)', value: `x = ${fmt(axis)}`, tone: 'cobalt' },
            { label: '判别式 Δ = b²-4ac', value: `${fmt(delta)} (${delta > 0 ? '2实根' : delta === 0 ? '1重根' : '无实根'})`, tone: delta < 0 ? 'teal' : 'red' },
            { label: '区间最大值', value: `${fmt(f(maxX))} (x=${fmt(maxX)})`, tone: 'teal' },
            { label: '区间最小值', value: `${fmt(f(minX))} (x=${fmt(minX)})`, tone: 'teal' }
          ],
          insight: `<strong>实时观察：</strong>当前开口${a > 0 ? '向上' : '向下'}，${posText}。${a > 0 && delta < 0 ? '此时 Δ<0 且 a>0，满足 f(x)>0 在 ℝ 上恒成立！' : '拖动 m、n 或 b 观察对称轴穿过区间边界时，最值点是如何从端点跳到顶点的。'}`
        };
      }
    },

    nike_symmetry: {
      view: { xMin: -6, xMax: 6, yMin: -8, yMax: 8 },
      render(board, p, traceX) {
        const k = p.k;
        const shift = p.shift;
        const f = (x) => x + k / x + shift;
        board.setView(this.view);
        board.clearAndGrid();

        // 渐近线 y = x + shift 和 x = 0
        board.drawInfiniteLine(1, shift, { color: '#94A3B8', dash: [6, 5], width: 1.5 });
        board.drawVerticalLine(0, { color: '#94A3B8', dash: [4, 4], width: 1.2 });

        // 对勾函数曲线
        board.plotFunction(f, { color: '#1D4ED8', width: 2.8 });

        // 对称中心 (0, shift)
        board.drawPoint(0, shift, { color: '#B45309', label: `对称中心(0, ${fmt(shift)})`, dx: 8, dy: 12 });

        let extText = '单调递增（无极值）';
        if (k > 0) {
          const x0 = Math.sqrt(k);
          const yMinPos = 2 * x0 + shift;
          const yMaxNeg = -2 * x0 + shift;
          board.drawPoint(x0, yMinPos, { color: '#0F766E', label: `极小值(${fmt(x0)}, ${fmt(yMinPos)})`, dy: 15 });
          board.drawPoint(-x0, yMaxNeg, { color: '#C83E37', label: `极大值(${fmt(-x0)}, ${fmt(yMaxNeg)})`, dy: -15 });
          extText = `x>0 最小值为 ${fmt(yMinPos)} (x=√${fmt(k)}≈${fmt(x0)})`;
        }

        if (traceX !== null && Math.abs(traceX) > 0.15) {
          const y = f(traceX);
          const oppY = f(-traceX);
          board.drawSegment(traceX, y, -traceX, oppY, { color: '#B45309', dash: [3, 3], width: 1.3 });
          board.drawPoint(traceX, y, { color: '#14213D', label: `P(${fmt(traceX)}, ${fmt(y)})` });
          board.drawPoint(-traceX, oppY, { color: '#0F766E', label: `P'(${fmt(-traceX)}, ${fmt(oppY)})` });
        }

        return {
          formulaHtml: `<span class="math"><i>f</i>(<i>x</i>) = <i>x</i> ${k >= 0 ? '+ ' : '− '}<span class="frac"><span class="num">${fmt(Math.abs(k))}</span><span class="den"><i>x</i></span></span> ${shift !== 0 ? fmtSigned(shift) : ''}</span>`,
          hud: `奇偶/对称性：f(x) + f(-x) = ${fmt(2 * shift)}`,
          readouts: [
            { label: '拐点横坐标 √k', value: k > 0 ? `±${fmt(Math.sqrt(k))}` : '无（飘带函数）', tone: 'cobalt' },
            { label: 'x>0 单调区间', value: k > 0 ? `(0, ${fmt(Math.sqrt(k))}] 减，[${fmt(Math.sqrt(k))}, +∞) 增` : '(0, +∞) 严格递增', tone: 'teal' },
            { label: '对称中心', value: `(0, ${fmt(shift)})`, tone: 'cobalt' },
            { label: 'x>0 最值', value: k > 0 ? `min = ${fmt(2 * Math.sqrt(k) + shift)}` : '无最值', tone: 'red' }
          ],
          insight: `<strong>实时观察：</strong>${k > 0 ? `当 k=${fmt(k)}>0 时形成经典“对勾函数”，图像呈中心对称，在 x=√k≈${fmt(Math.sqrt(k))} 处触底（与基本不等式 x+k/x≥2√k 完全一致）。` : `当 k≤0 时变成“飘带函数”，在 (-∞,0) 和 (0,+∞) 上分别单调递增（切记：不能写并集 ∪）！`} ${extText}。`
        };
      }
    },

    exp_log: {
      view: { xMin: -4.5, xMax: 5.5, yMin: -4.5, yMax: 5.5, equalAspect: true },
      render(board, p, traceX) {
        let a = p.a;
        if (Math.abs(a - 1) < 0.08) a = a >= 1 ? 1.15 : 0.85;
        const expFn = (x) => Math.pow(a, x);
        const logFn = (x) => (x > 1e-4 ? Math.log(x) / Math.log(a) : NaN);

        board.setView(this.view);
        board.clearAndGrid();

        // 对称轴 y = x
        board.drawInfiniteLine(1, 0, { color: '#94A3B8', dash: [6, 5], width: 1.5 });
        board.drawTag(3.6, 3.6, 'y = x（反函数对称轴）', { color: '#64748B', dy: -12 });

        // 切线放缩参考线（当 a≈e 时特别清晰）
        if (p.showBound > 0.5) {
          board.drawInfiniteLine(1, 1, { color: '#B45309', dash: [4, 4], width: 1.5 });
          board.drawInfiniteLine(1, -1, { color: '#B45309', dash: [4, 4], width: 1.5 });
          board.drawTag(1.8, 3.0, 'y = x + 1', { color: '#B45309' });
          board.drawTag(3.2, 2.0, 'y = x - 1', { color: '#B45309' });
        }

        board.plotFunction(expFn, { color: '#1D4ED8', width: 2.8 });
        board.plotFunction(logFn, { color: '#0F766E', width: 2.8, xMin: 0.002 });

        // 恒过定点
        board.drawPoint(0, 1, { color: '#1D4ED8', label: '(0, 1)', dx: -44, dy: -6 });
        board.drawPoint(1, 0, { color: '#0F766E', label: '(1, 0)', dx: 6, dy: 14 });

        if (traceX !== null) {
          const yExp = expFn(traceX);
          if (Math.abs(yExp) < 12) {
            board.drawSegment(traceX, yExp, yExp, traceX, { color: '#C83E37', dash: [3, 3], width: 1.3 });
            board.drawPoint(traceX, yExp, { color: '#1D4ED8', label: `A(${fmt(traceX)}, ${fmt(yExp)})` });
            board.drawPoint(yExp, traceX, { color: '#0F766E', label: `A'(${fmt(yExp)}, ${fmt(traceX)})`, dy: 14 });
          }
        }

        const isNatural = Math.abs(a - Math.E) < 0.12;
        return {
          formulaHtml: `<span class="math" style="color:#1D4ED8"><i>y</i> = ${isNatural ? 'e' : fmt(a)}<sup><i>x</i></sup></span> 与反函数 <span class="math" style="color:#0F766E"><i>y</i> = ${isNatural ? 'ln <i>x</i>' : `log<sub>${fmt(a)}</sub><i>x</i>`}</span>`,
          hud: `底数 a = ${fmt(a)}（${a > 1 ? 'a>1 均单调递增' : '0<a<1 均单调递减'}）`,
          readouts: [
            { label: '底数状态', value: a > 1 ? 'a > 1（增函数）' : '0 < a < 1（减函数）', tone: 'cobalt' },
            { label: '指数恒过定点', value: '(0, 1)，值域 (0, +∞)', tone: 'cobalt' },
            { label: '对数恒过定点', value: '(1, 0)，定义域 (0, +∞)', tone: 'teal' },
            { label: '互为反函数性质', value: '关于直线 y = x 严格对称', tone: 'red' }
          ],
          insight: `<strong>实时观察：</strong>拖动画布可见任意一点 A(t, aᵗ) 与 A'(aᵗ, t) 严格关于 y=x 对称。${isNatural ? '当前 a≈e≈2.72，开启参考切线可清晰看到高考必背放缩：eˣ ≥ x+1 与 ln x ≤ x-1！' : '试试点上方“自然底数 e 切线放缩”预设，观察 eˣ 与 y=x+1 相切于 (0,1)！'}`
        };
      }
    },

    zeros: {
      view: { xMin: -3.5, xMax: 5.5, yMin: -2.5, yMax: 6.5 },
      render(board, p, traceX) {
        const mode = Math.round(p.mode);
        const k = p.k;
        const f =
          mode === 1
            ? (x) => Math.abs(x * x - 2 * x - 3)
            : (x) => x * x * x - 3 * x + 2;

        board.setView(mode === 1 ? { xMin: -3, xMax: 5, yMin: -1.5, yMax: 6.5 } : { xMin: -3, xMax: 3, yMin: -3.5, yMax: 6.5 });
        board.clearAndGrid();

        board.plotFunction(f, { color: '#1D4ED8', width: 2.8 });
        board.drawHorizontalLine(k, { color: '#C83E37', width: 2, dash: [6, 4], label: `y = ${fmt(k)}` });

        const roots = findZeros((x) => f(x) - k, board.eff.xMin + 0.05, board.eff.xMax - 0.05, 500);
        roots.forEach((rx, idx) => {
          board.drawPoint(rx, k, { color: '#C83E37', radius: 5.5, label: `x${idx + 1}=${fmt(rx)}`, dy: -14 });
        });

        if (traceX !== null) {
          board.drawPoint(traceX, f(traceX), { color: '#14213D', label: `(${fmt(traceX)}, ${fmt(f(traceX))})`, dy: 14 });
        }

        const exprHtml =
          mode === 1
            ? `<span class="math">|<i>x</i>² − 2<i>x</i> − 3| = ${fmt(k)}</span>`
            : `<span class="math"><i>x</i>³ − 3<i>x</i> + 2 = ${fmt(k)}</span>`;

        const criticalTip =
          mode === 1
            ? '临界值：k<0 无解；k=0 时 2 个根；0<k<4 时 4 个根；k=4 时 3 个根；k>4 时 2 个根。'
            : '临界值：极小值 0，极大值 4。k<0 或 k>4 有 1 个根；k=0 或 k=4 有 2 个根；0<k<4 有 3 个根。';

        return {
          formulaHtml: `方程 ${exprHtml} ⇔ 两图像交点个数`,
          hud: `水平线 y = ${fmt(k)} 与曲线当前共有 ${roots.length} 个交点`,
          readouts: [
            { label: '当前零点（实根）个数', value: `${roots.length} 个`, tone: 'red' },
            { label: '扫描线高度 k', value: `y = ${fmt(k)}`, tone: 'cobalt' },
            { label: '核心转化方法', value: '参变分离 f(x) = k', tone: 'teal' },
            { label: '临界高度', value: mode === 1 ? 'k = 0 与 k = 4' : '极大 4、极小 0', tone: 'cobalt' }
          ],
          insight: `<strong>数形结合要点：</strong>把“求函数 F(x)=f(x)-k 零点个数”转化为“移动水平直线 y=k 数交点”。${criticalTip}`
        };
      }
    },

    trig_wave: {
      view: { xMin: -Math.PI, xMax: 2 * Math.PI, yMin: -4, yMax: 4, piAxis: true },
      render(board, p, traceX) {
        const A = p.A;
        const w = p.w;
        const phi = p.phi; // 以 π 为单位传入
        const B = p.B;
        const phiRad = phi * Math.PI;
        const f = (x) => A * Math.sin(w * x + phiRad) + B;
        const base = (x) => Math.sin(x);

        board.setView(this.view);
        board.clearAndGrid();

        // 原函数 y = sin x 虚线对照
        board.plotFunction(base, { color: 'rgba(148, 163, 184, 0.7)', width: 1.6, dash: [5, 4] });
        board.drawHorizontalLine(B, { color: '#94A3B8', dash: [3, 4], width: 1.2 });

        // 目标正弦波
        board.plotFunction(f, { color: '#1D4ED8', width: 2.9 });

        // 标出最靠近原点的“第一零点”（平衡位置上升点）与最高点
        const x0 = -phiRad / w;
        const T = (2 * Math.PI) / w;
        const xPeak = x0 + T / 4;
        board.drawPoint(x0, B, { color: '#0F766E', label: `起始平衡点(${fmt(x0 / Math.PI)}π, ${fmt(B)})`, dy: 16 });
        board.drawPoint(xPeak, B + A, { color: '#C83E37', label: `最高点 y=${fmt(B + A)}`, dy: -14 });

        if (traceX !== null) {
          board.drawPoint(traceX, f(traceX), {
            color: '#14213D',
            label: `(${fmt(traceX / Math.PI)}π, ${fmt(f(traceX))})`
          });
        }

        const phiLabel = phi === 0 ? '' : `${phi > 0 ? '+ ' : '− '}${fmt(Math.abs(phi))}π`;
        const shiftDir = phi > 0 ? `左移 ${fmt(Math.abs(phi / w))}π` : phi < 0 ? `右移 ${fmt(Math.abs(phi / w))}π` : '无左右平移';

        return {
          formulaHtml: `<span class="math"><i>y</i> = ${fmt(A)} sin(${fmt(w)}<i>x</i> ${phiLabel}) ${B !== 0 ? fmtSigned(B) : ''}</span>`,
          hud: `灰虚线为 y=sin x；当前周期 T = ${fmt(2 / w)}π，值域 [${fmt(B - Math.abs(A))}, ${fmt(B + Math.abs(A))}]`,
          readouts: [
            { label: '最小正周期 T = 2π/ω', value: `${fmt(2 / w)}π`, tone: 'cobalt' },
            { label: '值域 [B-|A|, B+|A|]', value: `[${fmt(B - Math.abs(A))}, ${fmt(B + Math.abs(A))}]`, tone: 'teal' },
            { label: '先伸缩后平移量 -φ/ω', value: shiftDir, tone: 'red' },
            { label: '相邻对称轴间距 T/2', value: `${fmt(1 / w)}π`, tone: 'cobalt' }
          ],
          insight: `<strong>必考陷阱提醒：</strong>从 y=sin(${fmt(w)}x) 变到 y=sin(${fmt(w)}x ${phiLabel}) 时，必须先提取 ω 写成 sin[${fmt(w)}(x ${phi >= 0 ? '+' : '−'} ${fmt(Math.abs(phi / w))}π)]，因此平移量是 <strong>|φ|/ω = ${fmt(Math.abs(phi / w))}π</strong>，绝不是 |φ|！`
        };
      }
    },

    aux_angle: {
      view: { xMin: -Math.PI, xMax: 2 * Math.PI, yMin: -5.5, yMax: 5.5, piAxis: true },
      render(board, p, traceX) {
        const a = p.a;
        const b = p.b;
        const R = Math.hypot(a, b);
        const phi = Math.atan2(b, a);
        const f1 = (x) => a * Math.sin(x);
        const f2 = (x) => b * Math.cos(x);
        const fSum = (x) => a * Math.sin(x) + b * Math.cos(x);

        board.setView(this.view);
        board.clearAndGrid();

        board.plotFunction(f1, { color: 'rgba(15, 118, 110, 0.55)', width: 1.6, dash: [5, 4] });
        board.plotFunction(f2, { color: 'rgba(180, 83, 9, 0.55)', width: 1.6, dash: [3, 4] });
        board.plotFunction(fSum, { color: '#1D4ED8', width: 3 });

        board.drawHorizontalLine(R, { color: '#C83E37', dash: [4, 4], width: 1.2, label: `最大值 √(a²+b²)=${fmt(R)}` });
        board.drawHorizontalLine(-R, { color: '#C83E37', dash: [4, 4], width: 1.2 });

        const xMaxPos = Math.PI / 2 - phi;
        board.drawPoint(xMaxPos, R, { color: '#C83E37', label: `峰值(${fmt(xMaxPos / Math.PI)}π, ${fmt(R)})`, dy: -14 });

        if (traceX !== null) {
          board.drawPoint(traceX, fSum(traceX), {
            color: '#14213D',
            label: `合波(${fmt(traceX / Math.PI)}π, ${fmt(fSum(traceX))})`
          });
        }

        const phiDeg = (phi * 180) / Math.PI;
        return {
          formulaHtml: `<span class="math">${fmt(a)}sin<i>x</i> ${fmtSigned(b)}cos<i>x</i> = ${fmt(R)}sin(<i>x</i> ${phi >= 0 ? '+ ' : '− '}${fmt(Math.abs(phiDeg), 1)}°)</span>`,
          hud: `绿虚线 a·sin x，橙虚线 b·cos x，蓝实线为合成后的单一正弦波`,
          readouts: [
            { label: '合成振幅 R = √(a²+b²)', value: fmt(R, 3), tone: 'red' },
            { label: '辅助角 φ (度)', value: `${fmt(phiDeg, 1)}° (${fmt(phi / Math.PI, 2)}π)`, tone: 'cobalt' },
            { label: 'cos φ = a/R', value: R > 1e-4 ? fmt(a / R, 3) : '0', tone: 'teal' },
            { label: 'sin φ = b/R', value: R > 1e-4 ? fmt(b / R, 3) : '0', tone: 'teal' }
          ],
          insight: `<strong>为什么一定能合成一条正弦曲线？</strong>因为同频率的 sin x 与 cos x 线性叠加后周期不变，振幅恰好等于直角边为 |a|、|b| 的斜边长 √(a²+b²)=${fmt(R)}。遇到 a sin x + b cos x 求最值，直接提取 √(a²+b²)！`
        };
      }
    },

    inequality: {
      view: { xMin: -0.5, xMax: 8, yMin: -0.5, yMax: 12 },
      render(board, p, traceX) {
        const a = p.a;
        const b = p.b;
        const f = (x) => (x > 0.02 ? a / x + b * x : NaN);
        const xOpt = Math.sqrt(a / b);
        const yMin = 2 * Math.sqrt(a * b);

        board.setView(this.view);
        board.clearAndGrid();

        // 两个分项：y = bx 与 y = a/x
        board.plotFunction((x) => b * x, { color: 'rgba(15, 118, 110, 0.5)', width: 1.6, dash: [5, 4], xMin: 0 });
        board.plotFunction((x) => (x > 0.05 ? a / x : NaN), { color: 'rgba(180, 83, 9, 0.5)', width: 1.6, dash: [4, 4], xMin: 0.05 });

        // 和函数
        board.plotFunction(f, { color: '#1D4ED8', width: 3, xMin: 0.05 });
        board.drawHorizontalLine(yMin, { color: '#C83E37', dash: [5, 4], width: 1.5, label: `2√(ab) = ${fmt(yMin)}` });

        // 两分项交点（相等处）与总和最低点
        board.drawVerticalLine(xOpt, { color: '#0F766E', dash: [3, 3], width: 1.2 });
        board.drawPoint(xOpt, yMin / 2, { color: '#B45309', label: `a/x = bx = ${fmt(yMin / 2)}`, dy: 14 });
        board.drawPoint(xOpt, yMin, { color: '#C83E37', label: `最低点(${fmt(xOpt)}, ${fmt(yMin)})`, dy: -15 });

        if (traceX !== null && traceX > 0.1) {
          const v1 = a / traceX;
          const v2 = b * traceX;
          board.drawPoint(traceX, v1 + v2, {
            color: '#14213D',
            label: `和=${fmt(v1 + v2)} (${fmt(v1)}+${fmt(v2)})`
          });
        }

        return {
          formulaHtml: `<span class="math"><i>y</i> = <span class="frac"><span class="num">${fmt(a)}</span><span class="den"><i>x</i></span></span> + ${fmt(b)}<i>x</i> ≥ 2<span class="sqrt"><span class="sqrt-inner">${fmt(a)}·${fmt(b)}</span></span> = ${fmt(yMin)}</span>（<span class="math"><i>x</i> > 0</span>）`,
          hud: `橙线 a/x 与绿线 bx 相交的横坐标，恰好就是蓝线总和取最小值的点！`,
          readouts: [
            { label: '一正（定义域）', value: 'x > 0, a/x > 0, bx > 0', tone: 'teal' },
            { label: '二定（积为定值）', value: `(a/x)·(bx) = ${fmt(a * b)}`, tone: 'cobalt' },
            { label: '三相等（取等条件）', value: `x = √(a/b) = ${fmt(xOpt)}`, tone: 'red' },
            { label: '最小值 2√(ab)', value: fmt(yMin), tone: 'red' }
          ],
          insight: `<strong>图像瞬间看懂“三相等”：</strong>两正数积为定值时，和在“两项相等”时最小。看图就能发现：橙色反比例曲线 y=a/x 与绿色直线 y=bx 的交点正上方，就是蓝色和函数的最低谷！`
        };
      }
    },

    sequence: {
      view: { xMin: 0, xMax: 13, yMin: -25, yMax: 55 },
      render(board, p, traceX) {
        const a1 = p.a1;
        const d = p.d;
        const an = (n) => a1 + (n - 1) * d;
        const Sn = (n) => n * a1 + (n * (n - 1) * d) / 2;

        // 动态适配 y 轴视野
        let minY = -8;
        let maxY = 12;
        for (let n = 1; n <= 12; n++) {
          minY = Math.min(minY, an(n), Sn(n));
          maxY = Math.max(maxY, an(n), Sn(n));
        }
        const pad = Math.max(5, (maxY - minY) * 0.18);
        board.setView({ xMin: 0, xMax: 13, yMin: minY - pad, yMax: maxY + pad });
        board.clearAndGrid();

        // 连续母函数（淡虚线）
        board.plotFunction(Sn, { color: 'rgba(29, 78, 216, 0.3)', width: 1.8, dash: [5, 4], xMin: 0, xMax: 12.5 });
        board.plotFunction(an, { color: 'rgba(15, 118, 110, 0.35)', width: 1.5, dash: [4, 4], xMin: 0, xMax: 12.5 });

        // 找 S_n 极值项
        let bestN = 1;
        for (let n = 1; n <= 12; n++) {
          if (d < 0 ? Sn(n) >= Sn(bestN) : Sn(n) <= Sn(bestN)) bestN = n;
        }

        // 离散数列点
        for (let n = 1; n <= 12; n++) {
          board.drawPoint(n, an(n), { color: '#0F766E', radius: 3.8 });
          board.drawPoint(n, Sn(n), {
            color: n === bestN && d !== 0 ? '#C83E37' : '#1D4ED8',
            radius: n === bestN && d !== 0 ? 6 : 4.5,
            label: n === bestN && d !== 0 ? `S${n}=${fmt(Sn(n))}` : ''
          });
        }

        if (traceX !== null) {
          const k = Math.max(1, Math.min(12, Math.round(traceX)));
          board.drawVerticalLine(k, { color: '#B45309', dash: [3, 3], width: 1.3 });
          board.drawTag(k, Sn(k), `n=${k}: aₙ=${fmt(an(k))}, Sₙ=${fmt(Sn(k))}`, { color: '#14213D', dy: -16 });
        }

        const A = d / 2;
        const B = a1 - d / 2;
        return {
          formulaHtml: `<span class="math" style="color:#0F766E"><i>a<sub>n</sub></i> = ${fmt(a1)} + (<i>n</i>−1)(${fmt(d)})</span>；<span class="math" style="color:#1D4ED8"><i>S<sub>n</sub></i> = ${fmt(A)}<i>n</i>² ${fmtSigned(B)}<i>n</i></span>`,
          hud: `蓝点为前 n 项和 Sₙ（过原点的二次函数离散点），绿点为通项 aₙ（直线离散点）`,
          readouts: [
            { label: '通项公式 aₙ', value: `${fmt(d)}n ${fmtSigned(a1 - d)}`, tone: 'teal' },
            { label: '前 n 项和 Sₙ', value: `${fmt(A)}n² ${fmtSigned(B)}n`, tone: 'cobalt' },
            { label: 'Sₙ 极值出现在', value: d === 0 ? '单调无极值' : `n = ${bestN} (S=${fmt(Sn(bestN))})`, tone: 'red' },
            { label: '核心规律', value: 'aₙ 变号处即 Sₙ 最值处', tone: 'cobalt' }
          ],
          insight: `<strong>函数观秒懂数列：</strong>等差数列前 n 项和 Sₙ 是“没有常数项的二次函数”。当 a₁>0, d<0 时，只要 aₙ ≥ 0 就继续加正数使 Sₙ 变大，一旦 aₙ < 0 就开始往下掉——所以看绿点穿过 x 轴的位置，就能一眼锁定红点 Sₙ 的最大值！`
        };
      }
    },

    circle_line: {
      view: { xMin: -6, xMax: 6, yMin: -5, yMax: 5, equalAspect: true },
      render(board, p) {
        const cx = p.cx;
        const cy = p.cy;
        const r = p.r;
        const k = p.k;
        const m = p.m;

        board.setView(this.view);
        board.clearAndGrid();

        // 圆与直线
        board.drawCircle(cx, cy, r, { color: '#1D4ED8', width: 2.6 });
        board.drawInfiniteLine(k, m, { color: '#0F766E', width: 2.4 });

        // 圆心到直线距离 d 与垂足 H
        const denom = Math.hypot(k, -1);
        const signedNum = k * cx - cy + m;
        const d = Math.abs(signedNum) / denom;
        const t = signedNum / (k * k + 1);
        const hx = cx - k * t;
        const hy = cy + t;

        board.drawSegment(cx, cy, hx, hy, { color: '#C83E37', width: 2, dash: [4, 3] });
        board.drawPoint(cx, cy, { color: '#1D4ED8', label: `C(${fmt(cx)}, ${fmt(cy)})`, dy: 14 });
        board.drawPoint(hx, hy, { color: '#C83E37', radius: 4, label: `d=${fmt(d)}`, dy: -12 });

        let relation = '相离（无交点）';
        let chord = 0;
        if (Math.abs(d - r) < 0.06) {
          relation = '相切（恰有 1 个切点）';
          board.drawPoint(hx, hy, { color: '#C83E37', radius: 6, label: '切点' });
        } else if (d < r) {
          relation = '相交（有 2 个交点）';
          const halfL = Math.sqrt(Math.max(0, r * r - d * d));
          chord = 2 * halfL;
          const ux = 1 / Math.hypot(1, k);
          const uy = k / Math.hypot(1, k);
          const ax = hx - ux * halfL;
          const ay = hy - uy * halfL;
          const bx = hx + ux * halfL;
          const by = hy + uy * halfL;
          board.drawSegment(ax, ay, bx, by, { color: '#B45309', width: 3.4 });
          board.drawPoint(ax, ay, { color: '#B45309', label: 'A' });
          board.drawPoint(bx, by, { color: '#B45309', label: 'B' });
        }

        return {
          formulaHtml: `圆 <span class="math">(<i>x</i> ${fmtSigned(-cx)})² + (<i>y</i> ${fmtSigned(-cy)})² = ${fmt(r * r)}</span>，直线 <span class="math"><i>y</i> = ${fmt(k)}<i>x</i> ${fmtSigned(m)}</span>`,
          hud: `几何判定：圆心距 d = ${fmt(d)}，半径 r = ${fmt(r)} → ${relation}`,
          readouts: [
            { label: '圆心到直线距离 d', value: fmt(d, 3), tone: 'red' },
            { label: '圆半径 r', value: fmt(r, 2), tone: 'cobalt' },
            { label: '位置关系', value: relation, tone: d <= r ? 'teal' : 'red' },
            { label: '弦长 |AB| = 2√(r²-d²)', value: chord > 0 ? fmt(chord, 3) : '无弦', tone: 'cobalt' }
          ],
          insight: `<strong>高考黄金法则：</strong>直线与圆的问题，<strong>95% 优先用几何法（算圆心距 d 与半径 r 比较、用勾股定理 L=2√(r²-d²) 算弦长）</strong>，比硬联立韦达定理快 3 倍且几乎零计算错误！`
        };
      }
    },

    conic: {
      view: { xMin: -7, xMax: 7, yMin: -5.5, yMax: 5.5, equalAspect: true },
      render(board, p, traceX) {
        const isHyperbola = p.type > 0.5;
        let a = p.a;
        let b = p.b;
        if (!isHyperbola && b >= a) b = Math.max(0.8, a - 0.5);

        board.setView(this.view);
        board.clearAndGrid();

        const c = isHyperbola ? Math.hypot(a, b) : Math.sqrt(Math.max(0.01, a * a - b * b));
        const e = c / a;

        let px, py;
        const theta = (p.angle * Math.PI) / 180;
        if (!isHyperbola) {
          board.drawEllipse(0, 0, a, b, { color: '#1D4ED8', width: 2.8 });
          px = a * Math.cos(theta);
          py = b * Math.sin(theta);
        } else {
          // 渐近线 y = ±(b/a)x
          board.drawInfiniteLine(b / a, 0, { color: '#94A3B8', dash: [6, 4], width: 1.5 });
          board.drawInfiniteLine(-b / a, 0, { color: '#94A3B8', dash: [6, 4], width: 1.5 });
          board.drawHyperbola(a, b, { color: '#1D4ED8', width: 2.8 });
          const t = ((p.angle - 180) / 180) * 1.4;
          px = a * Math.cosh(t);
          py = b * Math.sinh(t);
        }

        // 焦点 F1, F2 及焦半径 PF1, PF2
        board.drawSegment(px, py, -c, 0, { color: '#0F766E', width: 2 });
        board.drawSegment(px, py, c, 0, { color: '#C83E37', width: 2 });
        board.drawPoint(-c, 0, { color: '#0F766E', label: `F₁(-${fmt(c)}, 0)`, dy: 16 });
        board.drawPoint(c, 0, { color: '#C83E37', label: `F₂(${fmt(c)}, 0)`, dy: 16 });
        board.drawPoint(px, py, { color: '#14213D', radius: 6, label: `P(${fmt(px)}, ${fmt(py)})`, dy: -14 });

        const pf1 = Math.hypot(px + c, py);
        const pf2 = Math.hypot(px - c, py);
        const defVal = isHyperbola ? Math.abs(pf1 - pf2) : pf1 + pf2;

        return {
          formulaHtml: isHyperbola
            ? `<span class="math"><span class="frac"><span class="num"><i>x</i>²</span><span class="den">${fmt(a * a)}</span></span> − <span class="frac"><span class="num"><i>y</i>²</span><span class="den">${fmt(b * b)}</span></span> = 1</span>（渐近线 <span class="math"><i>y</i> = ±${fmt(b / a)}<i>x</i></span>）`
            : `<span class="math"><span class="frac"><span class="num"><i>x</i>²</span><span class="den">${fmt(a * a)}</span></span> + <span class="frac"><span class="num"><i>y</i>²</span><span class="den">${fmt(b * b)}</span></span> = 1</span>`,
          hud: isHyperbola
            ? `||PF₁| - |PF₂|| = |${fmt(pf1)} - ${fmt(pf2)}| = ${fmt(defVal)} = 2a`
            : `|PF₁| + |PF₂| = ${fmt(pf1)} + ${fmt(pf2)} = ${fmt(defVal)} = 2a`,
          readouts: [
            { label: '半焦距 c', value: `${fmt(c)} (${isHyperbola ? 'c²=a²+b²' : 'c²=a²-b²'})`, tone: 'cobalt' },
            { label: '离心率 e = c/a', value: `${fmt(e, 3)} (${isHyperbola ? 'e>1' : '0<e<1'})`, tone: 'red' },
            { label: '第一定义验证 2a', value: `${fmt(defVal)} (= 2×${fmt(a)})`, tone: 'teal' },
            { label: '焦半径 |PF₁|, |PF₂|', value: `${fmt(pf1)}, ${fmt(pf2)}`, tone: 'cobalt' }
          ],
          insight: `<strong>第一定义肉眼可见：</strong>无论怎么拖动动点角度滑块，${isHyperbola ? '两条焦半径之差 ||PF₁|-|PF₂|| 始终恒等于实轴长 2a' : '两条焦半径之和 |PF₁|+|PF₂| 始终恒等于长轴长 2a'}！离心率 e 越接近 ${isHyperbola ? '越大（开口越宽）' : '1（椭圆越扁）'}。`
        };
      }
    },

    derivative_tangent: {
      view: { xMin: -3.5, xMax: 3.5, yMin: -4.5, yMax: 5.5 },
      render(board, p, traceX) {
        const mode = Math.round(p.mode);
        const x0 = traceX !== null ? Math.max(-2.8, Math.min(2.8, traceX)) : p.x0;
        const dx = p.dx;
        const f =
          mode === 1
            ? (x) => x * x * x - 3 * x
            : (x) => Math.exp(x) - 1;
        const df =
          mode === 1
            ? (x) => 3 * x * x - 3
            : (x) => Math.exp(x);

        board.setView(this.view);
        board.clearAndGrid();

        // 导函数 f'(x)（绿色虚线）
        board.plotFunction(df, { color: 'rgba(15, 118, 110, 0.7)', width: 2, dash: [5, 4] });
        // 原函数 f(x)（蓝色实线）
        board.plotFunction(f, { color: '#1D4ED8', width: 2.9 });

        const y0 = f(x0);
        const kTan = df(x0);
        const bTan = y0 - kTan * x0;

        // 真实切线（红实线）
        board.drawInfiniteLine(kTan, bTan, { color: '#C83E37', width: 2.2 });

        // 割线 PQ（橙虚线）
        const x1 = x0 + dx;
        const y1 = f(x1);
        const kSec = Math.abs(dx) > 1e-4 ? (y1 - y0) / dx : kTan;
        if (Math.abs(dx) > 0.04) {
          board.drawInfiniteLine(kSec, y0 - kSec * x0, { color: '#B45309', width: 1.8, dash: [5, 4] });
          board.drawPoint(x1, y1, { color: '#B45309', label: `Q(x₀+Δx)`, dy: -14 });
        }

        board.drawPoint(x0, y0, { color: '#C83E37', radius: 6, label: `切点 P(${fmt(x0)}, ${fmt(y0)})`, dy: 16 });
        board.drawPoint(x0, kTan, { color: '#0F766E', radius: 4.5 });
        board.drawSegment(x0, y0, x0, kTan, { color: '#94A3B8', dash: [2, 3], width: 1.1 });

        return {
          formulaHtml: mode === 1
            ? `<span class="math"><i>f</i>(<i>x</i>) = <i>x</i>³ − 3<i>x</i></span>，<span class="math" style="color:#0F766E"><i>f</i>'(<i>x</i>) = 3<i>x</i>² − 3</span>`
            : `<span class="math"><i>f</i>(<i>x</i>) = e<sup><i>x</i></sup> − 1</span>，<span class="math" style="color:#0F766E"><i>f</i>'(<i>x</i>) = e<sup><i>x</i></sup></span>`,
          hud: `切线方程：y = ${fmt(kTan)}x ${fmtSigned(bTan)}`,
          readouts: [
            { label: '切点横坐标 x₀', value: fmt(x0), tone: 'cobalt' },
            { label: '切线斜率 f\'(x₀)', value: `${fmt(kTan, 3)} (${kTan > 0 ? '原函数递增' : kTan < 0 ? '原函数递减' : '驻点！'})`, tone: 'red' },
            { label: '割线 PQ 斜率 Δy/Δx', value: fmt(kSec, 3), tone: 'teal' },
            { label: '导函数符号与单调性', value: kTan > 0 ? "f'(x₀)>0 → 上坡" : kTan < 0 ? "f'(x₀)<0 → 下坡" : "f'(x₀)=0 → 水平切线", tone: 'teal' }
          ],
          insight: `<strong>亲手看懂导数定义：</strong>把步长 Δx 滑块一路拖向 0，橙色割线 PQ 会平滑旋转并最终与红色切线完全重合！同时看绿色虚线 f'(x)：只要绿线在 x 轴上方，蓝线 f(x) 就在爬坡；绿线穿过 x 轴的地方，正是蓝线的波峰和波谷！`
        };
      }
    },

    calculus_final: {
      view: { xMin: -2.2, xMax: 3.8, yMin: -4, yMax: 6 },
      render(board, p, traceX) {
        const a = p.a;
        const mode = Math.round(p.mode);
        // 模式 1：f(x) = e^x - a*x - 1（高考第一压轴母函数）
        // 模式 2：f(x) = a*ln(x) - x + 1（对数含参压轴母函数）
        const f =
          mode === 1
            ? (x) => Math.exp(x) - a * x - 1
            : (x) => (x > 1e-4 ? a * Math.log(x) - x + 1 : NaN);
        const df =
          mode === 1
            ? (x) => Math.exp(x) - a
            : (x) => (x > 1e-4 ? a / x - 1 : NaN);

        board.setView(mode === 1 ? { xMin: -2.2, xMax: 3.2, yMin: -3.5, yMax: 5.5 } : { xMin: -0.4, xMax: 5.5, yMin: -4.5, yMax: 3.5 });
        board.clearAndGrid();

        board.plotFunction(df, { color: 'rgba(15, 118, 110, 0.7)', width: 1.9, dash: [5, 4], xMin: mode === 1 ? -3 : 0.02 });
        board.plotFunction(f, { color: '#1D4ED8', width: 3, xMin: mode === 1 ? -3 : 0.02 });

        let extDesc = '无极值（在定义域上单调）';
        let boundDesc = '';
        if (mode === 1) {
          if (a > 0) {
            const xMinPt = Math.log(a);
            const yMinPt = a - a * Math.log(a) - 1;
            board.drawPoint(xMinPt, yMinPt, { color: '#C83E37', radius: 6, label: `极小值(${fmt(xMinPt)}, ${fmt(yMinPt)})`, dy: 16 });
            extDesc = `x = ln(${fmt(a)}) ≈ ${fmt(xMinPt)} 处取最小值 ${fmt(yMinPt)}`;
            boundDesc = yMinPt >= -1e-3 ? 'f(x) ≥ 0 在 ℝ 上恒成立！(a = 1 临界)' : '最小值 < 0，存在 2 个零点';
          } else {
            boundDesc = 'f\'(x) = eˣ - a > 0 恒成立，严格递增，恰有 1 个零点 x=0';
          }
        } else {
          if (a > 0) {
            const xMaxPt = a;
            const yMaxPt = a * Math.log(a) - a + 1;
            board.drawPoint(xMaxPt, yMaxPt, { color: '#C83E37', radius: 6, label: `极大值(${fmt(xMaxPt)}, ${fmt(yMaxPt)})`, dy: -16 });
            extDesc = `x = ${fmt(a)} 处取最大值 ${fmt(yMaxPt)}`;
            boundDesc = yMaxPt <= 1e-3 ? 'f(x) ≤ 0 在 (0,+∞) 恒成立！(a = 1 临界)' : '最大值 > 0，有 2 个零点';
          } else {
            boundDesc = 'f\'(x) = (a-x)/x < 0 恒成立，在 (0,+∞) 严格递减';
          }
        }

        if (traceX !== null && (mode === 1 || traceX > 0.05)) {
          board.drawPoint(traceX, f(traceX), {
            color: '#14213D',
            label: `P(${fmt(traceX)}, ${fmt(f(traceX))})`
          });
        }

        return {
          formulaHtml: mode === 1
            ? `<span class="math"><i>f</i>(<i>x</i>) = e<sup><i>x</i></sup> − ${fmt(a)}<i>x</i> − 1</span>，<span class="math" style="color:#0F766E"><i>f</i>'(<i>x</i>) = e<sup><i>x</i></sup> − ${fmt(a)}</span>`
            : `<span class="math"><i>f</i>(<i>x</i>) = ${fmt(a)}ln <i>x</i> − <i>x</i> + 1</span>，<span class="math" style="color:#0F766E"><i>f</i>'(<i>x</i>) = <span class="frac"><span class="num">${fmt(a)} − <i>x</i></span><span class="den"><i>x</i></span></span></span>`,
          hud: boundDesc,
          readouts: [
            { label: '当前参数 a', value: fmt(a), tone: 'cobalt' },
            { label: '极值点情况', value: extDesc, tone: 'red' },
            { label: '恒成立临界值', value: 'a = 1（端点效应秒算！）', tone: 'teal' },
            { label: '导数分类讨论分界', value: 'a ≤ 0 与 a > 0', tone: 'cobalt' }
          ],
          insight: `<strong>压轴题顿悟时刻：</strong>为什么含参导数题总要先分 <strong>a ≤ 0</strong> 和 <strong>a > 0</strong>？看绿虚线 f'(x) 就明白了：当 a ≤ 0 时导函数根本不穿 x 轴（单调无极值）；一旦 a > 0，导函数就有唯一零点，图像立刻拐弯出现极值！把 a 调到 <strong>1.0</strong>，你就亲眼看到了恒成立的临界相切态！`
        };
      }
    },

    vector_ops: {
      view: { xMin: -5.5, xMax: 6.5, yMin: -4.5, yMax: 5.5, equalAspect: true },
      render(board, p) {
        const { ax, ay, bx, by } = p;
        const sx = ax + bx, sy = ay + by;
        const dot = ax * bx + ay * by;
        const cross = ax * by - ay * bx;
        const lenA = Math.hypot(ax, ay);
        const lenB = Math.hypot(bx, by);
        const cosT = lenA > 1e-4 && lenB > 1e-4 ? Math.max(-1, Math.min(1, dot / (lenA * lenB))) : 0;
        const deg = (Math.acos(cosT) * 180) / Math.PI;

        board.setView(this.view);
        board.clearAndGrid();

        const drawArrow = (x1, y1, x2, y2, color, width, dash = []) => {
          board.drawSegment(x1, y1, x2, y2, { color, width, dash });
          const px1 = board.toPxX(x1), py1 = board.toPxY(y1);
          const px2 = board.toPxX(x2), py2 = board.toPxY(y2);
          const ang = Math.atan2(py2 - py1, px2 - px1);
          const ctx = board.ctx;
          ctx.save();
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.moveTo(px2, py2);
          ctx.lineTo(px2 - 10 * Math.cos(ang - 0.35), py2 - 10 * Math.sin(ang - 0.35));
          ctx.lineTo(px2 - 10 * Math.cos(ang + 0.35), py2 - 10 * Math.sin(ang + 0.35));
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        };

        // 平行四边形辅助虚线
        board.drawSegment(ax, ay, sx, sy, { color: '#CBD5E1', dash: [4, 4], width: 1.4 });
        board.drawSegment(bx, by, sx, sy, { color: '#CBD5E1', dash: [4, 4], width: 1.4 });

        // b 在 a 上的投影垂线
        if (lenA > 1e-4) {
          const projScale = dot / (lenA * lenA);
          const px = projScale * ax, py = projScale * ay;
          board.drawSegment(bx, by, px, py, { color: '#B45309', dash: [3, 3], width: 1.4 });
          board.drawSegment(0, 0, px, py, { color: '#B45309', width: 3.4 });
          board.drawPoint(px, py, { color: '#B45309', radius: 4 });
        }

        drawArrow(0, 0, sx, sy, '#0F766E', 2.2, [6, 4]);
        drawArrow(0, 0, ax, ay, '#1D4ED8', 3);
        drawArrow(0, 0, bx, by, '#C83E37', 3);

        board.drawTag(ax, ay, `a(${fmt(ax)}, ${fmt(ay)})`, { color: '#1D4ED8', dy: -12 });
        board.drawTag(bx, by, `b(${fmt(bx)}, ${fmt(by)})`, { color: '#C83E37', dy: -12 });
        board.drawTag(sx, sy, `a+b(${fmt(sx)}, ${fmt(sy)})`, { color: '#0F766E', dy: -12 });

        const stateStr =
          Math.abs(dot) < 0.08 ? 'a ⊥ b（垂直！）' : Math.abs(cross) < 0.08 ? 'a ∥ b（共线！）' : dot > 0 ? '锐角（数量积为正）' : '钝角（数量积为负）';

        return {
          formulaHtml: `<span class="math" style="color:#1D4ED8"><b>a</b>=(${fmt(ax)},${fmt(ay)})</span>，<span class="math" style="color:#C83E37"><b>b</b>=(${fmt(bx)},${fmt(by)})</span> ⇒ <span class="math"><b>a</b>·<b>b</b> = ${fmt(dot)}</span>`,
          hud: `夹角 θ ≈ ${fmt(deg, 1)}° · ${stateStr}（橙粗段为 b 在 a 上的投影向量）`,
          readouts: [
            { label: '数量积 a·b = x₁x₂+y₁y₂', value: fmt(dot), tone: dot >= 0 ? 'teal' : 'red' },
            { label: '夹角 θ', value: `${fmt(deg, 1)}° (cosθ=${fmt(cosT, 3)})`, tone: 'cobalt' },
            { label: '模长 |a|, |b|, |a+b|', value: `${fmt(lenA)}, ${fmt(lenB)}, ${fmt(Math.hypot(sx, sy))}`, tone: 'cobalt' },
            { label: '位置关系', value: stateStr, tone: 'red' }
          ],
          insight: `<strong>图形秒懂点乘：</strong>橙色粗段是 <b>b</b> 在 <b>a</b> 方向的投影，长度带符号为 |<b>b</b>|cosθ = ${lenA > 1e-4 ? fmt(dot / lenA) : '0'}。只要它与 <b>a</b> 垂直，影子缩成一点，数量积立刻归零！`
        };
      }
    },

    solid_3d: {
      view: { xMin: -2.2, xMax: 2.2, yMin: -2.2, yMax: 2.2, equalAspect: true },
      render(board, p, traceX) {
        const yawDeg = traceX !== null ? traceX * 60 : p.yaw;
        const yaw = (yawDeg * Math.PI) / 180;
        const pitch = (p.pitch * Math.PI) / 180;

        board.setView(this.view);
        const ctx = board.ctx;
        ctx.clearRect(0, 0, board.width, board.height);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, board.width, board.height);

        // 将棱长 2 的正方体中心平移到原点投影到 2D
        const proj = (x, y, z) => {
          const cx = x - 1, cy = y - 1, cz = z - 1;
          // 绕 z 轴旋转 yaw，再绕屏幕 x 轴俯仰 pitch
          const rx = cx * Math.cos(yaw) - cy * Math.sin(yaw);
          const ry = cx * Math.sin(yaw) + cy * Math.cos(yaw);
          const sx = ry;
          const sy = cz * Math.cos(pitch) - rx * Math.sin(pitch);
          return [board.toPxX(sx * 0.95), board.toPxY(sy * 0.95)];
        };

        const pts = {
          D: [0, 0, 0], A: [2, 0, 0], B: [2, 2, 0], C: [0, 2, 0],
          D1: [0, 0, 2], A1: [2, 0, 2], B1: [2, 2, 2], C1: [0, 2, 2],
          E: [0, 2, 1], O: [1, 1, 0],
          X: [2.75, 0, 0], Y: [0, 2.75, 0], Z: [0, 0, 2.75]
        };
        const P = {};
        Object.keys(pts).forEach((k) => { P[k] = proj(...pts[k]); });

        const line2D = (a, b, color, width = 1.6, dash = []) => {
          ctx.save();
          ctx.strokeStyle = color;
          ctx.lineWidth = width;
          ctx.setLineDash(dash);
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
          ctx.restore();
        };

        // 坐标轴 D-xyz
        line2D(P.D, P.X, '#64748B', 1.5, [4, 3]);
        line2D(P.D, P.Y, '#64748B', 1.5, [4, 3]);
        line2D(P.D, P.Z, '#64748B', 1.5, [4, 3]);

        // 平面 A1BD 半透明填充
        ctx.save();
        ctx.fillStyle = 'rgba(29, 78, 216, 0.14)';
        ctx.strokeStyle = '#1D4ED8';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(...P.A1);
        ctx.lineTo(...P.B);
        ctx.lineTo(...P.D);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // 正方体 12 条棱
        const edges = [
          ['D', 'A'], ['A', 'B'], ['B', 'C'], ['C', 'D'],
          ['D1', 'A1'], ['A1', 'B1'], ['B1', 'C1'], ['C1', 'D1'],
          ['D', 'D1'], ['A', 'A1'], ['B', 'B1'], ['C', 'C1']
        ];
        edges.forEach(([u, v]) => line2D(P[u], P[v], '#334155', 1.4));

        // 空间斜线 AE（红色加粗）与二面角平面角连线 A1O、AO（绿色虚线）
        line2D(P.A, P.E, '#C83E37', 3);
        line2D(P.A1, P.O, '#0F766E', 1.8, [4, 3]);
        line2D(P.A, P.O, '#0F766E', 1.8, [4, 3]);

        // 法向量 n = (1, -1, -1) 从截面重心 G(4/3, 2/3, 2/3) 画出
        if (p.showNormal > 0.5) {
          const G = proj(4 / 3, 2 / 3, 2 / 3);
          const NEnd = proj(4 / 3 + 0.85, 2 / 3 - 0.85, 2 / 3 - 0.85);
          line2D(G, NEnd, '#B45309', 2.8);
          ctx.fillStyle = '#B45309';
          ctx.beginPath();
          ctx.arc(NEnd[0], NEnd[1], 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = '700 12px -apple-system, "PingFang SC", sans-serif';
          ctx.fillText('法向量 n=(1,-1,-1)', NEnd[0] + 6, NEnd[1]);
        }

        // 顶点标记
        const drawVertex = (key, label, color = '#14213D') => {
          const [vx, vy] = P[key];
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(vx, vy, 3.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = '600 12px -apple-system, "PingFang SC", sans-serif';
          ctx.fillText(label, vx + 6, vy - 4);
        };
        drawVertex('D', 'D(0,0,0)');
        drawVertex('A', 'A(2,0,0)');
        drawVertex('B', 'B(2,2,0)');
        drawVertex('C', 'C');
        drawVertex('A1', 'A₁(2,0,2)', '#1D4ED8');
        drawVertex('E', 'E(0,2,1)', '#C83E37');
        ctx.fillStyle = '#64748B';
        ctx.font = 'italic 700 13px Georgia, serif';
        ctx.fillText('x', P.X[0] + 4, P.X[1]);
        ctx.fillText('y', P.Y[0] + 4, P.Y[1]);
        ctx.fillText('z', P.Z[0] + 4, P.Z[1]);

        return {
          formulaHtml: `正方体建系 <span class="math"><i>D</i>−<i>xyz</i></span>：平面 <span class="math" style="color:#1D4ED8"><i>A</i>₁<i>BD</i></span> 法向量 <span class="math" style="color:#B45309"><b>n</b>=(1,−1,−1)</span>，斜线 <span class="math" style="color:#C83E37"><i>AE</i>⃗=(−2,2,1)</span>`,
          hud: `3D 实时旋转视角（水平 ${fmt(yawDeg, 0)}°，俯仰 ${fmt(p.pitch, 0)}°）`,
          readouts: [
            { label: '平面 A₁BD 法向量 n', value: '(1, −1, −1), |n|=√3', tone: 'cobalt' },
            { label: '直线 AE 方向向量', value: '(−2, 2, 1), |AE|=3', tone: 'red' },
            { label: '线面角 sin θ', value: '5√3 / 9 ≈ 0.962 (θ≈74.2°)', tone: 'teal' },
            { label: '二面角 A₁-BD-A 余弦', value: '√3 / 3 ≈ 0.577 (锐角)', tone: 'teal' }
          ],
          insight: `<strong>空间感瞬间打通：</strong>左右旋转正方体可以看到蓝色三角形截面 A₁BD，橙色法向量 n 垂直戳出平面，红色斜线 AE 几乎贴着法向量方向穿过平面，所以线面角 θ 高达 74.2°（sinθ = 5√3/9）！`
        };
      }
    },

    binomial_pascal: {
      view: { xMin: -0.8, xMax: 10.8, yMin: 0, yMax: 280 },
      render(board, p, traceX) {
        const n = Math.round(p.n);
        const kSel = Math.min(n, Math.max(0, traceX !== null ? Math.round(traceX) : Math.round(p.k)));

        const comb = (nn, kk) => {
          let r = 1;
          for (let i = 1; i <= kk; i++) r = (r * (nn - i + 1)) / i;
          return Math.round(r);
        };
        const vals = [];
        let maxC = 1;
        for (let i = 0; i <= n; i++) {
          const c = comb(n, i);
          vals.push(c);
          if (c > maxC) maxC = c;
        }

        board.setView({ xMin: -0.8, xMax: n + 0.8, yMin: -maxC * 0.08, yMax: maxC * 1.25 });
        board.clearAndGrid();

        const ctx = board.ctx;
        const barW = Math.max(14, Math.min(44, (board.width / (n + 2)) * 0.65));

        vals.forEach((c, i) => {
          const px = board.toPxX(i);
          const pyTop = board.toPxY(c);
          const pyZero = board.toPxY(0);
          const isSel = i === kSel;
          ctx.save();
          ctx.fillStyle = isSel ? '#C83E37' : 'rgba(29, 78, 216, 0.72)';
          ctx.beginPath();
          ctx.roundRect(px - barW / 2, pyTop, barW, Math.max(2, pyZero - pyTop), [4, 4, 0, 0]);
          ctx.fill();

          ctx.fillStyle = isSel ? '#C83E37' : '#14213D';
          ctx.font = `${isSel ? '700' : '600'} 11.5px -apple-system, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(String(c), px, pyTop - 4);
          ctx.restore();
        });

        const total = Math.pow(2, n);
        const midInfo = n % 2 === 0 ? `唯一峰值 k=${n / 2} (C=${maxC})` : `双峰值 k=${(n - 1) / 2}, ${(n + 1) / 2} (C=${maxC})`;
        return {
          formulaHtml: `<span class="math">(<i>a</i> + <i>b</i>)<sup>${n}</sup></span> 展开第 <strong>${kSel + 1}</strong> 项：<span class="math" style="color:#C83E37"><i>T</i><sub>${kSel + 1}</sub> = C<sub>${n}</sub><sup>${kSel}</sup> <i>a</i><sup>${n - kSel}</sup><i>b</i><sup>${kSel}</sup> = ${vals[kSel]}<i>a</i><sup>${n - kSel}</sup><i>b</i><sup>${kSel}</sup></span>`,
          hud: `共 ${n + 1} 项，左右严格对称：C(${n}, ${kSel}) = C(${n}, ${n - kSel}) = ${vals[kSel]}`,
          readouts: [
            { label: `当前选中项 T_{k+1} (k=${kSel})`, value: `C(${n},${kSel}) = ${vals[kSel]}`, tone: 'red' },
            { label: '二项式系数之和 2ⁿ', value: String(total), tone: 'cobalt' },
            { label: '奇/偶项二项式系数和', value: `各为 2ⁿ⁻¹ = ${total / 2}`, tone: 'teal' },
            { label: '二项式系数最大值', value: midInfo, tone: 'cobalt' }
          ],
          insight: `<strong>看图记住对称与峰值：</strong>(a+b)ⁿ 展开共有 n+1=${n + 1} 项，第 k+1 项与倒数第 k+1 项的二项式系数完全相等；偶数次有 1 个最高峰，奇数次中间有 2 个并列最高峰！`
        };
      }
    },

    binomial_dist: {
      view: { xMin: -0.8, xMax: 11, yMin: 0, yMax: 0.45 },
      render(board, p, traceX) {
        const n = Math.round(p.n);
        const prob = p.p;
        const comb = (nn, kk) => {
          let r = 1;
          for (let i = 1; i <= kk; i++) r = (r * (nn - i + 1)) / i;
          return r;
        };
        const probs = [];
        let maxP = 0.05;
        let modeK = 0;
        for (let k = 0; k <= n; k++) {
          const pk = comb(n, k) * Math.pow(prob, k) * Math.pow(1 - prob, n - k);
          probs.push(pk);
          if (pk > maxP) {
            maxP = pk;
            modeK = k;
          }
        }
        const mu = n * prob;
        const variance = n * prob * (1 - prob);
        const kSel = traceX !== null ? Math.min(n, Math.max(0, Math.round(traceX))) : modeK;
        const cdf = probs.slice(0, kSel + 1).reduce((a, b) => a + b, 0);

        board.setView({ xMin: -0.8, xMax: n + 0.8, yMin: -maxP * 0.08, yMax: maxP * 1.28 });
        board.clearAndGrid();

        const ctx = board.ctx;
        const barW = Math.max(8, Math.min(36, (board.width / (n + 2)) * 0.65));
        probs.forEach((pk, k) => {
          const px = board.toPxX(k);
          const pyTop = board.toPxY(pk);
          const pyZero = board.toPxY(0);
          const isSel = k === kSel;
          ctx.save();
          ctx.fillStyle = isSel ? '#C83E37' : k <= kSel ? 'rgba(15, 118, 110, 0.72)' : 'rgba(29, 78, 216, 0.52)';
          ctx.beginPath();
          ctx.roundRect(px - barW / 2, pyTop, barW, Math.max(1.5, pyZero - pyTop), [3, 3, 0, 0]);
          ctx.fill();
          ctx.restore();
        });

        // 期望竖线 E(X) = np
        board.drawVerticalLine(mu, { color: '#B45309', dash: [5, 4], width: 2, label: `E(X)=${fmt(mu)}` });

        return {
          formulaHtml: `<span class="math"><i>X</i> ~ <i>B</i>(${n}, ${fmt(prob)})</span>，选中 <span class="math" style="color:#C83E37"><i>P</i>(<i>X</i> = ${kSel}) = ${fmt(probs[kSel], 4)}</span>`,
          hud: `绿+红柱累计 P(X ≤ ${kSel}) = ${fmt(cdf, 4)}；最可能出现次数 k = ${modeK}`,
          readouts: [
            { label: '数学期望 E(X) = np', value: fmt(mu, 2), tone: 'cobalt' },
            { label: '方差 D(X) = np(1-p)', value: fmt(variance, 3), tone: 'teal' },
            { label: `选中 P(X = ${kSel})`, value: `${fmt(probs[kSel] * 100, 2)}%`, tone: 'red' },
            { label: `累计 P(X ≤ ${kSel})`, value: `${fmt(cdf * 100, 2)}%`, tone: 'teal' }
          ],
          insight: `<strong>概率直觉升级：</strong>橙色虚线是期望 E(X)=np=${fmt(mu)}。手指划动不同柱子可查看每项精确概率与累计概率；当 n 较大时，二项分布柱形图会自动长成下一讲的“正态钟形曲线”！`
        };
      }
    },

    normal_curve: {
      view: { xMin: -5.5, xMax: 5.5, yMin: -0.06, yMax: 0.72 },
      render(board, p, traceX) {
        const { mu, sigma, k } = p;
        const pdf = (x) => (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
        const peak = pdf(mu);

        // 辛普森数值积分计算精确阴影概率 P(mu - k*sigma <= X <= mu + k*sigma)
        const a = mu - k * sigma;
        const b = mu + k * sigma;
        const N = 120;
        const h = (b - a) / N;
        let sum = pdf(a) + pdf(b);
        for (let i = 1; i < N; i++) {
          sum += (i % 2 === 0 ? 2 : 4) * pdf(a + i * h);
        }
        const area = Math.min(1, (h / 3) * sum);

        board.setView({ xMin: -5.5, xMax: 5.5, yMin: -peak * 0.1, yMax: Math.max(0.55, peak * 1.22) });
        board.clearAndGrid();

        // 阴影区间
        board.shadeBetween(pdf, () => 0, a, b, 'rgba(29, 78, 216, 0.22)');
        board.drawVerticalLine(mu, { color: '#C83E37', dash: [5, 4], width: 1.8, label: `μ=${fmt(mu)}` });
        board.drawVerticalLine(a, { color: '#0F766E', dash: [3, 3], width: 1.4 });
        board.drawVerticalLine(b, { color: '#0F766E', dash: [3, 3], width: 1.4 });

        board.plotFunction(pdf, { color: '#1D4ED8', width: 3 });

        // 拐点 μ ± σ
        board.drawPoint(mu - sigma, pdf(mu - sigma), { color: '#B45309', radius: 4 });
        board.drawPoint(mu + sigma, pdf(mu + sigma), { color: '#B45309', radius: 4 });

        if (traceX !== null) {
          board.drawPoint(traceX, pdf(traceX), { color: '#14213D', label: `x=${fmt(traceX)}` });
        }

        return {
          formulaHtml: `<span class="math"><i>X</i> ~ <i>N</i>(${fmt(mu)}, ${fmt(sigma)}²)</span>，区间 <span class="math">[μ−${fmt(k)}σ, μ+${fmt(k)}σ] = [${fmt(a)}, ${fmt(b)}]</span>`,
          hud: `阴影总概率 ≈ ${fmt(area * 100, 2)}%（左半段与右半段各占 ${fmt(area * 50, 2)}%）`,
          readouts: [
            { label: '阴影概率 P(μ−kσ≤X≤μ+kσ)', value: `${fmt(area, 4)} (${fmt(area * 100, 2)}%)`, tone: 'cobalt' },
            { label: '单侧尾巴 P(X > μ+kσ)', value: `${fmt((1 - area) / 2, 4)}`, tone: 'red' },
            { label: '峰值高度 f(μ)', value: fmt(peak, 3), tone: 'teal' },
            { label: '方差 σ²（记号第二项！）', value: fmt(sigma * sigma, 2), tone: 'cobalt' }
          ],
          insight: `<strong>看清 μ 与 σ 的分工：</strong>拖动 μ，整座山丘刚性平移；调小 σ，山峰立刻拔高变瘦（数据更集中）。无论山丘怎么变，对称轴 μ 左右面积永远各是 <strong>0.5</strong>！`
        };
      }
    },

    complex_plane: {
      view: { xMin: -5.5, xMax: 8.5, yMin: -5.5, yMax: 7.5, equalAspect: true },
      render(board, p, traceX) {
        const { a, b, r } = p;
        const oc = Math.hypot(a, b);
        const maxDist = oc + r;
        const minDist = Math.abs(oc - r);

        board.setView(this.view);
        board.clearAndGrid();

        // 复平面轨迹圆 |w - (a+bi)| = r
        board.drawCircle(a, b, r, { color: '#1D4ED8', width: 2.6, fill: 'rgba(29, 78, 216, 0.08)' });

        // 共轭复数 z̄ = (a, -b) 对称参考
        board.drawSegment(0, 0, a, -b, { color: '#94A3B8', dash: [4, 4], width: 1.4 });
        board.drawPoint(a, -b, { color: '#64748B', radius: 4, label: `z̄₀(${fmt(a)}, ${fmt(-b)})`, dy: 14 });

        // 原点到圆心的连线延伸至最近点与最远点
        if (oc > 1e-4) {
          const ux = a / oc, uy = b / oc;
          const farX = a + ux * r, farY = b + uy * r;
          const nearX = a - ux * r, nearY = b - uy * r;
          board.drawSegment(0, 0, farX, farY, { color: '#C83E37', width: 2.2 });
          board.drawPoint(farX, farY, { color: '#C83E37', radius: 5.5, label: `最远 |w|=${fmt(maxDist)}`, dy: -14 });
          board.drawPoint(nearX, nearY, { color: '#0F766E', radius: 5.5, label: `最近 |w|=${fmt(minDist)}`, dy: 15 });
        }

        board.drawPoint(a, b, { color: '#1D4ED8', radius: 5, label: `圆心 z₀(${fmt(a)}, ${fmt(b)})`, dy: -12 });
        board.drawTag(board.eff.xMax - 1.2, -0.5, '实轴 Re', { color: '#64748B' });
        board.drawTag(0.6, board.eff.yMax - 0.6, '虚轴 Im', { color: '#64748B' });

        return {
          formulaHtml: `轨迹圆 <span class="math">|<i>w</i> − (${fmt(a)} ${fmtSigned(b)}<i>i</i>)| = ${fmt(r)}</span>`,
          hud: `圆心距 |OC| = ${fmt(oc)}，半径 r = ${fmt(r)} ⇒ |w| ∈ [${fmt(minDist)}, ${fmt(maxDist)}]`,
          readouts: [
            { label: '圆心模长 |z₀| = |OC|', value: fmt(oc, 3), tone: 'cobalt' },
            { label: '|w| 最大值 = |OC| + r', value: fmt(maxDist, 3), tone: 'red' },
            { label: '|w| 最小值 = ||OC| − r|', value: fmt(minDist, 3), tone: 'teal' },
            { label: '圆心共轭复数 z̄₀', value: `${fmt(a)} ${fmtSigned(-b)}i`, tone: 'cobalt' }
          ],
          insight: `<strong>复数几何最值一步通关：</strong>在复平面上，|w − z₀| = r 就是圆心 z₀、半径 r 的圆！红线穿过原点与圆心，一头扎到最远点 |OC|+r=${fmt(maxDist)}，另一头扎到最近点 ||OC|−r|=${fmt(minDist)}！`
        };
      }
    }
  };

  window.MathMaster.Visualizers = VISUALIZERS;
})();
