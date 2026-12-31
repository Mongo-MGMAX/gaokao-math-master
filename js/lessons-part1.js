(function () {
  window.MathMaster = window.MathMaster || {};

  const LESSONS_PART_1 = [
    {
      id: 1,
      code: '01',
      module: '基础函数',
      moduleLabel: '模块一：函数根基',
      grade: '高一必修一',
      weight: '高考权重 15~20 分',
      title: '二次函数与“三个二次”的统一',
      goal: '彻底打通二次函数、二次方程与二次不等式的内在联系，满分攻克含参恒成立与“动轴定区间”最值分类讨论。',
      summary: '从图像开口、对称轴与判别式 Δ 出发，掌握闭区间最值三段分类法与不等式恒成立的充要条件。',
      previewFormula: '<span class="math"><i>f</i>(<i>x</i>) = <i>ax</i>² + <i>bx</i> + <i>c</i>，Δ = <i>b</i>² − 4<i>ac</i></span>',
      visualizer: {
        type: 'quadratic',
        subtitle: '拖动 a、b、c 改变抛物线，拖动 m、n 改变绿色闭区间，观察最值点如何切换',
        defaults: { a: 1, b: -2, c: 0, m: -1, n: 2.5 },
        controls: [
          { key: 'a', label: '二次项系数 a（开口）', min: -2.5, max: 2.5, step: 0.1 },
          { key: 'b', label: '一次项系数 b（对称轴）', min: -6, max: 6, step: 0.2 },
          { key: 'c', label: '常数项 c（上下平移）', min: -4, max: 5, step: 0.2 },
          { key: 'm', label: '区间左端点 m', min: -4, max: 3, step: 0.2 },
          { key: 'n', label: '区间右端点 n', min: -2, max: 5, step: 0.2 }
        ],
        presets: [
          { name: 'Δ>0 两实根', params: { a: 1, b: -2, c: -3, m: -2, n: 4 } },
          { name: '恒成立 (a>0, Δ<0)', params: { a: 1, b: -2, c: 2.5, m: -2, n: 3 } },
          { name: '轴在区间左侧', params: { a: 1, b: 3, c: 0, m: 0, n: 3 } },
          { name: '轴在区间内部', params: { a: 1, b: -3, c: 1, m: 0, n: 3 } }
        ]
      },
      intuition: [
        {
          title: '“三个二次”其实只是同一条抛物线的三种问法',
          body: '二次函数 <span class="math"><i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i></span> 是“整条曲线”；二次方程 <span class="math"><i>ax</i>² + <i>bx</i> + <i>c</i> = 0</span> 问的是“曲线和 <span class="math"><i>x</i></span> 轴交在哪”；二次不等式 <span class="math"><i>ax</i>² + <i>bx</i> + <i>c</i> > 0</span> 问的是“曲线哪一段浮在 <span class="math"><i>x</i></span> 轴上方”。做题时大脑里先画一条抛物线，根本不用死背“大于取两边，小于取中间”。'
        },
        {
          title: '闭区间最值只看一件事：对称轴落在了哪？',
          body: '对于开口向上的抛物线，离对称轴越近，函数值越小；离对称轴越远，函数值越大。因此求闭区间 <span class="math">[<i>m</i>, <i>n</i>]</span> 上的<strong>最小值</strong>，只需按对称轴在区间“左、中、右”分 3 类；求<strong>最大值</strong>，只需看对称轴在区间中点 <span class="math">(<i>m</i>+<i>n</i>)/2</span> 的“左”还是“右”分 2 类！'
        }
      ],
      formulas: [
        {
          name: '顶点式与对称轴',
          expr: '<span class="math"><i>f</i>(<i>x</i>) = <i>a</i>(<i>x</i> + <span class="frac"><span class="num"><i>b</i></span><span class="den">2<i>a</i></span></span>)² + <span class="frac"><span class="num">4<i>ac</i> − <i>b</i>²</span><span class="den">4<i>a</i></span></span></span>',
          note: '对称轴 x = -b/(2a)，顶点纵坐标 (4ac-b²)/(4a)。'
        },
        {
          name: '恒大于 0 的充要条件（ℝ 上）',
          expr: '<span class="math"><i>ax</i>² + <i>bx</i> + <i>c</i> > 0 恒成立 ⇔ <i>a</i> > 0 且 Δ < 0</span>',
          note: '若题目未说“二次函数”，务必额外检验 a = 0 的退化情形！'
        },
        {
          name: '根的分布（零点都在 (k, +∞)）',
          expr: '<span class="math"><i>a</i> > 0 时：Δ ≥ 0，−<span class="frac"><span class="num"><i>b</i></span><span class="den">2<i>a</i></span></span> > <i>k</i>，<i>f</i>(<i>k</i>) > 0</span>',
          note: '口诀：一看开口，二看判别式 Δ，三看对称轴位置，四看端点函数值符号。'
        },
        {
          name: '韦达定理与两根距离',
          expr: '<span class="math"><i>x</i>₁ + <i>x</i>₂ = −<span class="frac"><span class="num"><i>b</i></span><span class="den"><i>a</i></span></span>，<i>x</i>₁<i>x</i>₂ = <span class="frac"><span class="num"><i>c</i></span><span class="den"><i>a</i></span></span>，|<i>x</i>₁ − <i>x</i>₂| = <span class="frac"><span class="num"><span class="sqrt"><span class="sqrt-inner">Δ</span></span></span><span class="den">|<i>a</i>|</span></span></span>',
          note: '求两根距离直接套 √Δ/|a|，省去展开 (x₁+x₂)²-4x₁x₂ 的计算失误。'
        }
      ],
      examples: [
        {
          tag: '高频母题',
          score: '标准 12 分大题拆解',
          question: '已知函数 <span class="math"><i>f</i>(<i>x</i>) = <i>x</i>² − 2<i>ax</i> + 3</span>。<br/>(1) 若对任意 <span class="math"><i>x</i> ∈ ℝ</span>，都有 <span class="math"><i>f</i>(<i>x</i>) > 0</span> 恒成立，求实数 <span class="math"><i>a</i></span> 的取值范围；<br/>(2) 求函数 <span class="math"><i>f</i>(<i>x</i>)</span> 在闭区间 <span class="math">[0, 2]</span> 上的最小值 <span class="math"><i>g</i>(<i>a</i>)</span>。',
          decode: '<strong>【审题翻译】</strong>二次项系数已定为 1（开口向上），对称轴为 <span class="math"><i>x</i> = <i>a</i></span>（随参数移动），区间 <span class="math">[0, 2]</span> 固定。第(1)问图像完全悬在 x 轴上方；第(2)问是标准的“动轴定区间求最小值”，按对称轴 <span class="math"><i>a</i></span> 相对于 0 和 2 的位置分三段写！',
          steps: [
            {
              title: '第(1)问：用开口方向与判别式 Δ 列不等式',
              points: '踩分点 +4 分',
              why: '思路：开口已向上（二次项系数 1 > 0），只需抛物线最低点在 x 轴上方，即与 x 轴无交点（Δ < 0）。',
              work: '<p>因为函数 <span class="math"><i>f</i>(<i>x</i>) = <i>x</i>² − 2<i>ax</i> + 3</span> 的二次项系数为 <span class="math">1 > 0</span>，图像开口向上。</p><p>要使 <span class="math"><i>f</i>(<i>x</i>) > 0</span> 对任意 <span class="math"><i>x</i> ∈ ℝ</span> 恒成立，当且仅当判别式 <span class="math">Δ < 0</span>：</p><div class="formula-box">Δ = (−2<i>a</i>)² − 4 × 1 × 3 = 4<i>a</i>² − 12 < 0</div><p>两边同除以 4，得 <span class="math"><i>a</i>² < 3</span>，开方解得：<span class="math">−<span class="sqrt"><span class="sqrt-inner">3</span></span> < <i>a</i> < <span class="sqrt"><span class="sqrt-inner">3</span></span></span>。</p>',
              check: '自检：代入 a=0，f(x)=x²+3 > 0 成立；代入 a=2，f(2)=4-8+3=-1 < 0 不成立，范围正确。'
            },
            {
              title: '第(2)问准备：配方锁定对称轴与顶点',
              points: '踩分点 +2 分',
              why: '思路：先写出对称轴方程，明确分类讨论的分界点是区间两端 0 和 2。',
              work: '<p>将解析式配方：<span class="math"><i>f</i>(<i>x</i>) = (<i>x</i> − <i>a</i>)² + 3 − <i>a</i>²</span>，其图像开口向上，对称轴为直线 <span class="math"><i>x</i> = <i>a</i></span>。</p><p>下面按对称轴 <span class="math"><i>x</i> = <i>a</i></span> 与闭区间 <span class="math">[0, 2]</span> 的位置关系分三种情况讨论：</p>',
              check: '写清“对称轴为 x=a”阅卷老师立刻给步骤分。'
            },
            {
              title: '第(2)问核心：三段不重不漏分类讨论',
              points: '踩分点 +5 分',
              why: '思路：每一段先写单调性，再写出在哪个 x 处取最小值，最后代入原式化简。',
              work: '<p><strong>① 当 <span class="math"><i>a</i> ≤ 0</span> 时：</strong>对称轴在区间 <span class="math">[0, 2]</span> 左侧或左端点上，故 <span class="math"><i>f</i>(<i>x</i>)</span> 在 <span class="math">[0, 2]</span> 上单调递增。因此最小值在左端点处取得：<span class="math"><i>g</i>(<i>a</i>) = <i>f</i>(0) = 0² − 0 + 3 = 3</span>。</p><p><strong>② 当 <span class="math">0 < <i>a</i> < 2</span> 时：</strong>对称轴落在区间内部，故 <span class="math"><i>f</i>(<i>x</i>)</span> 在 <span class="math">[0, <i>a</i>]</span> 上单调递减，在 <span class="math">[<i>a</i>, 2]</span> 上单调递增。因此最小值在顶点处取得：<span class="math"><i>g</i>(<i>a</i>) = <i>f</i>(<i>a</i>) = <i>a</i>² − 2<i>a</i>² + 3 = 3 − <i>a</i>²</span>。</p><p><strong>③ 当 <span class="math"><i>a</i> ≥ 2</span> 时：</strong>对称轴在区间右侧或右端点上，故 <span class="math"><i>f</i>(<i>x</i>)</span> 在 <span class="math">[0, 2]</span> 上单调递减。因此最小值在右端点处取得：<span class="math"><i>g</i>(<i>a</i>) = <i>f</i>(2) = 2² − 4<i>a</i> + 3 = 7 − 4<i>a</i></span>。</p>',
              check: '端点无缝衔接自检：把 a=0 分别代入①和②，都得 3；把 a=2 分别代入②和③，都得 -1，说明算式完全没错！'
            },
            {
              title: '汇总写成标准分段函数形式',
              points: '踩分点 +1 分',
              why: '思路：高考大题最后必须“综上所述”汇总结果，避免扣掉 1 分规范分。',
              work: '<p>综上所述，<span class="math"><i>g</i>(<i>a</i>)</span> 的表达式为：当 <span class="math"><i>a</i> ≤ 0</span> 时 <span class="math"><i>g</i>(<i>a</i>) = 3</span>；当 <span class="math">0 < <i>a</i> < 2</span> 时 <span class="math"><i>g</i>(<i>a</i>) = 3 − <i>a</i>²</span>；当 <span class="math"><i>a</i> ≥ 2</span> 时 <span class="math"><i>g</i>(<i>a</i>) = 7 − 4<i>a</i></span>。</p>',
              check: '分段边界 0 和 2 不遗漏、不重复。'
            }
          ],
          finalAnswer: '(1) a ∈ (−√3, √3)；(2) g(a) = 3 (a≤0)，3−a² (0<a<2)，7−4a (a≥2)。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：见到 ax²+bx+c > 0 就直接写 a>0 且 Δ<0，漏掉 a=0！',
          fix: '<strong>满分对策：</strong>只要题目写的是“不等式”而不是“二次不等式”，最高次项系数含参数时，<strong>第一步永远单独验算 a = 0</strong>！例如 ax²+2ax+1>0 当 a=0 时变为 1>0 恒成立，漏掉 a=0 直接丢 5 分！'
        },
        {
          title: '陷阱 2：闭区间恒成立误用 Δ < 0！',
          fix: '<strong>满分对策：</strong>Δ < 0 只适用于 <strong>x ∈ ℝ</strong> 上的恒成立。如果题目限定在闭区间 [m, n] 上 f(x) > 0 恒成立，只需转化为“区间最小值 f_min > 0”，抛物线在区间外完全可以低于 x 轴（此时 Δ 可以大于 0）。'
        }
      ],
      quiz: [
        {
          stem: '若不等式 <span class="math"><i>ax</i>² + 2<i>ax</i> + 1 > 0</span> 对一切实数 <span class="math"><i>x</i> ∈ ℝ</span> 恒成立，则实数 <span class="math"><i>a</i></span> 的取值范围是（  ）',
          options: [
            '0 < a < 1',
            '0 ≤ a < 1',
            '0 ≤ a ≤ 1',
            'a < 1'
          ],
          correct: 1,
          explain: '<strong>第一步（必验退化）：</strong>当 a = 0 时，原不等式化为 1 > 0，对一切 x ∈ ℝ 恒成立，故 a = 0 符合题意！<br/><strong>第二步（二次情形）：</strong>当 a ≠ 0 时，需开口向上且 Δ < 0，即 a > 0 且 Δ = (2a)² − 4a = 4a(a − 1) < 0，解得 0 < a < 1。<br/><strong>第三步（取并集）：</strong>综合得 0 ≤ a < 1，选 B。'
        },
        {
          stem: '函数 <span class="math"><i>f</i>(<i>x</i>) = −<i>x</i>² + 4<i>x</i> + 1</span> 在闭区间 <span class="math">[0, 3]</span> 上的值域是（  ）',
          options: [
            '[1, 4]',
            '[4, 5]',
            '[1, 5]',
            '[0, 5]'
          ],
          correct: 2,
          explain: '<strong>第一步：</strong>配方得 f(x) = −(x − 2)² + 5，开口向下，对称轴 x = 2 落在区间 [0, 3] 内。<br/><strong>第二步：</strong>最大值在顶点处取得，f_max = f(2) = 5。<br/><strong>第三步：</strong>最小值在离对称轴更远的端点取得：|0−2|=2 > |3−2|=1，故 f_min = f(0) = 1（f(3)=4）。所以值域为 [1, 5]，选 C。'
        }
      ]
    },

    {
      id: 2,
      code: '02',
      module: '基础函数',
      moduleLabel: '模块一：函数根基',
      grade: '高一必修一',
      weight: '高考权重 10~15 分',
      title: '单调性、奇偶性、对称周期与对勾函数',
      goal: '建立抽象函数“脱 f”解不等式的铁律，掌握轴对称/中心对称推周期的秒杀模型，并吃透高中第一常考分式模型——对勾函数。',
      summary: '用对称与单调性解抽象函数不等式（严守定义域），秒杀周期推导与对勾函数最值。',
      previewFormula: '<span class="math"><i>f</i>(<i>x</i>) = <i>x</i> + <span class="frac"><span class="num"><i>k</i></span><span class="den"><i>x</i></span></span>，<i>f</i>(<i>a</i>+<i>x</i>) = <i>f</i>(<i>a</i>−<i>x</i>)</span>',
      visualizer: {
        type: 'nike_symmetry',
        subtitle: '拖动 k 观察 k>0（对勾函数）与 k<0（飘带函数）的突变，拖动手指看成对中心对称点',
        defaults: { k: 4, shift: 0 },
        controls: [
          { key: 'k', label: '分子参数 k（决定拐点 √k）', min: -4, max: 9, step: 0.5 },
          { key: 'shift', label: '上下平移量 c（对称中心纵坐标）', min: -3, max: 3, step: 0.5 }
        ],
        presets: [
          { name: '经典对勾 x + 4/x', params: { k: 4, shift: 0 } },
          { name: '标准对勾 x + 1/x', params: { k: 1, shift: 0 } },
          { name: '飘带函数 x - 2/x', params: { k: -2, shift: 0 } },
          { name: '中心平移 (0, 2)', params: { k: 4, shift: 2 } }
        ]
      },
      intuition: [
        {
          title: '如何一眼分清“对称性”还是“周期性”？看括号里 x 的符号！',
          body: '<strong>括号里 x 异号（一正一负）是对称，同号（同正或同负）是周期！</strong>例如 <span class="math"><i>f</i>(2−<i>x</i>) = <i>f</i>(2+<i>x</i>)</span> 中两个 x 符号相反，相加抵消得常数 4，说明关于直线 <span class="math"><i>x</i> = (2−<i>x</i>+2+<i>x</i>)/2 = 2</span> 轴对称；而 <span class="math"><i>f</i>(<i>x</i>+2) = <i>f</i>(<i>x</i>−2)</span> 中两个 x 同号，相减得常数 4，说明周期 <span class="math"><i>T</i> = 4</span>。'
        },
        {
          title: '对勾函数 y = x + k/x (k>0) 的单调性记忆法',
          body: '第一象限里像一个打勾“√”：在 <span class="math">(0, √<i>k</i>]</span> 上从 +∞ 一路滑落到最低点 <span class="math">(√<i>k</i>, 2√<i>k</i>)</span>，再在 <span class="math">[√<i>k</i>, +∞)</span> 上沿着斜渐近线 <span class="math"><i>y</i> = <i>x</i></span> 爬升。因为它是奇函数，第三象限完全中心对称！'
        }
      ],
      formulas: [
        {
          name: '一般轴对称与中心对称',
          expr: '<span class="math"><i>f</i>(<i>a</i>+<i>x</i>) = <i>f</i>(<i>b</i>−<i>x</i>) ⇒ 轴 <i>x</i> = <span class="frac"><span class="num"><i>a</i>+<i>b</i></span><span class="den">2</span></span>；<i>f</i>(<i>a</i>+<i>x</i>)+<i>f</i>(<i>b</i>−<i>x</i>)=2<i>c</i> ⇒ 中心(<span class="frac"><span class="num"><i>a</i>+<i>b</i></span><span class="den">2</span></span>, <i>c</i>)</span>',
          note: '函数值相等是轴对称，函数值相加为定值是中心对称。'
        },
        {
          name: '双对称必生周期（高考高频）',
          expr: '<span class="math">双轴/双心：<i>T</i> = 2|<i>a</i> − <i>b</i>|；一轴一心：<i>T</i> = 4|<i>a</i> − <i>b</i>|</span>',
          note: '考场用此公式 3 秒锁周期，解答题用换元代换 2 行写出严格证明。'
        },
        {
          name: '奇函数在原点有定义必过 (0,0)',
          expr: '<span class="math">奇函数且 0 ∈ <i>D</i> ⇒ <i>f</i>(0) = 0</span>',
          note: '已知奇函数解析式含未知常数时，直接代 x=0 秒求常数！'
        },
        {
          name: '奇偶性与单调性的对称关系',
          expr: '<span class="math">奇函数：对称区间单调性<strong>相同</strong>；偶函数：对称区间单调性<strong>相反</strong></span>',
          note: '偶函数解不等式 f(A) < f(B) 时，直接转为 f(|A|) < f(|B|)，一步去掉正负讨论！'
        }
      ],
      examples: [
        {
          tag: '高频母题',
          score: '标准 10 分拆解',
          question: '已知定义在 <span class="math">(−2, 2)</span> 上的奇函数 <span class="math"><i>f</i>(<i>x</i>)</span> 在区间 <span class="math">[0, 2)</span> 上单调递减，解关于 <span class="math"><i>m</i></span> 的不等式：<span class="math"><i>f</i>(1 − <i>m</i>) + <i>f</i>(1 − <i>m</i>²) < 0</span>。',
          decode: '<strong>【审题翻译】</strong>“奇函数 + 单调性 + 抽象不等式”三件套！核心套路：移项 → 用奇偶性把负号送进括号 → 变成 <span class="math"><i>f</i>(甲) < <i>f</i>(乙)</span> → 脱掉 <span class="math"><i>f</i></span> 并<strong>同时锁死两个括号都在定义域 (−2, 2) 内</strong>！',
          steps: [
            {
              title: '移项并利用奇函数性质把负号收入括号内',
              points: '踩分点 +2 分',
              why: '思路：脱 f 之前必须化成标准的 f(甲) < f(乙) 形式，左右两边都不能有多余系数或负号。',
              work: '<p>原不等式移项得：<span class="math"><i>f</i>(1 − <i>m</i>) < −<i>f</i>(1 − <i>m</i>²)</span>。</p><p>因为 <span class="math"><i>f</i>(<i>x</i>)</span> 是奇函数，满足 <span class="math">−<i>f</i>(<i>t</i>) = <i>f</i>(−<i>t</i>)</span>，所以：</p><div class="formula-box"><i>f</i>(1 − <i>m</i>) < <i>f</i>(<i>m</i>² − 1)</div>',
              check: '检查符号：-(1 - m²) = m² - 1，符号没变错。'
            },
            {
              title: '判断 f(x) 在整个定义域上的单调性',
              points: '踩分点 +2 分',
              why: '思路：题目只给了 [0, 2) 上递减，必须由奇函数性质补全 (−2, 0] 上的单调性，才能直接脱 f。',
              work: '<p>因为 <span class="math"><i>f</i>(<i>x</i>)</span> 是定义在 <span class="math">(−2, 2)</span> 上的奇函数，且在 <span class="math">[0, 2)</span> 上单调递减，由奇函数在关于原点对称的区间上单调性相同，且在 <span class="math"><i>x</i> = 0</span> 处衔接，可知 <span class="math"><i>f</i>(<i>x</i>)</span> 在整个区间 <span class="math">(−2, 2)</span> 上单调递减。</p>',
              check: '注意如果是偶函数，两侧单调性相反，就不能直接脱 f，要加绝对值写成 f(|甲|) < f(|乙|)。'
            },
            {
              title: '“三线并列”：脱 f + 两个定义域不等式缺一不可',
              points: '踩分点 +4 分',
              why: '思路：90% 的失分都源于忘记写定义域！只要脱掉 f，必须同时列出甲、乙均属于定义域。',
              work: '<p>由 <span class="math"><i>f</i>(<i>x</i>)</span> 在 <span class="math">(−2, 2)</span> 上单调递减，不等式等价于不等式组：</p><div class="formula-box">① −2 < 1 − <i>m</i> < 2<br/>② −2 < <i>m</i>² − 1 < 2<br/>③ 1 − <i>m</i> > <i>m</i>² − 1 （减函数脱 f 不等号反向！）</div>',
              check: '检查不等号方向：单调递减，f(甲) < f(乙) 推出 甲 > 乙！'
            },
            {
              title: '逐个求解并画数轴取交集',
              points: '踩分点 +2 分',
              why: '思路：分别解出三个范围，在草稿纸上画数轴取公共部分，避免心算错位。',
              work: '<p>解①：<span class="math">−3 < −<i>m</i> < 1 ⇒ −1 < <i>m</i> < 3</span>；</p><p>解②：<span class="math">−1 < <i>m</i>² < 3</span>，因 <span class="math"><i>m</i>² ≥ 0</span> 恒成立，故只需 <span class="math"><i>m</i>² < 3 ⇒ −<span class="sqrt"><span class="sqrt-inner">3</span></span> < <i>m</i> < <span class="sqrt"><span class="sqrt-inner">3</span></span></span>；</p><p>解③：<span class="math"><i>m</i>² + <i>m</i> − 2 < 0 ⇒ (<i>m</i> + 2)(<i>m</i> − 1) < 0 ⇒ −2 < <i>m</i> < 1</span>。</p><p>三者取交集：左端点取最大者 <span class="math">−1</span>，右端点取最小者 <span class="math">1</span>，故 <span class="math">−1 < <i>m</i> < 1</span>。</p>',
              check: '特值验证：代 m=0，f(1)+f(1)=2f(1)<2f(0)=0 成立；代 m=1，f(0)+f(0)=0 不严格小于 0，端点开区间正确！'
            }
          ],
          finalAnswer: '实数 m 的取值范围是 (−1, 1)。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：单调区间中间用并集符号 “∪” 连接！',
          fix: '<strong>满分对策：</strong>例如 y = 1/x 或对勾函数的两个递减区间，<strong>绝对不能写成 (−∞, 0) ∪ (0, +∞)</strong>！必须用逗号“，”或文字“和”隔开！因为取 x₁=-1, x₂=1 时 f(-1)=-1 < f(1)=1，合起来并不递减。'
        },
        {
          title: '陷阱 2：判断奇偶性忘记先看定义域是否关于原点对称！',
          fix: '<strong>满分对策：</strong>哪怕式子满足 f(-x)=f(x)，只要定义域是 [−1, 2] 这种不关于原点对称的区间，它就一定是“非奇非偶函数”。定义域永远是第一关。'
        }
      ],
      quiz: [
        {
          stem: '求函数 <span class="math"><i>f</i>(<i>x</i>) = <i>x</i> + <span class="frac"><span class="num">4</span><span class="den"><i>x</i></span></span></span> 在区间 <span class="math">[1, 3]</span> 上的值域为（  ）',
          options: [
            '[4, 13/3]',
            '[4, 5]',
            '[13/3, 5]',
            '[2, 5]'
          ],
          correct: 1,
          explain: '<strong>第一步：</strong>这是 k = 4 的对勾函数，正半轴拐点在 x = √4 = 2，恰好落入区间 [1, 3] 内。<br/><strong>第二步：</strong>函数在 [1, 2] 递减，在 [2, 3] 递增，故最小值为 f(2) = 2 + 4/2 = 4。<br/><strong>第三步：</strong>比较两端点：f(1) = 1 + 4 = 5，f(3) = 3 + 4/3 = 13/3 ≈ 4.33，最大值为 5。故值域为 [4, 5]，选 B。'
        },
        {
          stem: '已知定义在 <span class="math">ℝ</span> 上的奇函数 <span class="math"><i>f</i>(<i>x</i>)</span> 满足 <span class="math"><i>f</i>(2 − <i>x</i>) = <i>f</i>(2 + <i>x</i>)</span>，则 <span class="math"><i>f</i>(<i>x</i>)</span> 的一个周期为（  ）',
          options: [
            '2',
            '4',
            '6',
            '8'
          ],
          correct: 3,
          explain: '<strong>严格推演：</strong>由 f(2−x)=f(2+x) 令 x 换成 x+2，得 f(−x) = f(x+4)。又因 f(x) 是奇函数，f(−x) = −f(x)，故 f(x+4) = −f(x)。<br/>再把 x 换成 x+4：f(x+8) = −f(x+4) = −(−f(x)) = f(x)。<br/><strong>秒杀核对：</strong>对称轴 x=2，对称中心 (0,0)，一轴一心周期 T = 4|2−0| = 8，选 D。'
        }
      ]
    },

    {
      id: 3,
      code: '03',
      module: '基础函数',
      moduleLabel: '模块一：函数根基',
      grade: '高一必修一',
      weight: '高考权重 10~15 分',
      title: '指数、对数函数与“指对同构”',
      goal: '看透指对函数的反函数对称本质，熟练用“中间值法”秒杀比大小题，并提前掌握新高考最火的压轴利器——指对同构。',
      summary: '掌握底数 a 分类图像、反函数关于 y=x 对称及 eˣ、ln x 恒等变形同构思想。',
      previewFormula: '<span class="math"><i>y</i> = <i>a</i><sup><i>x</i></sup> ↔ <i>y</i> = log<sub><i>a</i></sub><i>x</i>，<i>x</i> = e<sup>ln <i>x</i></sup></span>',
      visualizer: {
        type: 'exp_log',
        subtitle: '拖动底数 a 观察增减性翻转；点击“自然底数 e 切线放缩”查看高考最常考的 eˣ ≥ x+1',
        defaults: { a: 2.72, showBound: 1 },
        controls: [
          { key: 'a', label: '底数 a（a>0 且 a≠1）', min: 0.2, max: 4.5, step: 0.05 },
          { key: 'showBound', label: '显示切线放缩参考线 y=x±1（0关 / 1开）', min: 0, max: 1, step: 1 }
        ],
        presets: [
          { name: '自然底数 e 切线放缩', params: { a: 2.72, showBound: 1 } },
          { name: '常见底数 a = 2', params: { a: 2, showBound: 0 } },
          { name: '减函数底数 a = 0.5', params: { a: 0.5, showBound: 0 } }
        ]
      },
      intuition: [
        {
          title: '对数就是把指数“反过来问”，图像就是沿 y = x 折纸',
          body: '<span class="math"><i>y</i> = <i>a</i><sup><i>x</i></sup></span> 和 <span class="math"><i>y</i> = log<sub><i>a</i></sub><i>x</i></span> 互为反函数。你在纸上画出 <span class="math"><i>y</i> = <i>a</i><sup><i>x</i></sup></span>，沿着 45° 对角线 <span class="math"><i>y</i> = <i>x</i></span> 对折，印出来的就是 <span class="math"><i>y</i> = log<sub><i>a</i></sub><i>x</i></span>！因此定点 (0,1) 折过去变成 (1,0)，水平渐近线 y=0 折过去变成竖直渐近线 x=0。'
        },
        {
          title: '什么是“指对同构”？把“指+整”和“对+整”穿成同一套衣服！',
          body: '看到 <span class="math"><i>x</i></span> 可以改写成 <span class="math">e<sup>ln <i>x</i></sup></span>，也可以把 <span class="math"><i>x</i>e<sup><i>x</i></sup></span> 写成 <span class="math">e<sup><i>x</i>+ln <i>x</i></sup></span>。当方程或不等式左右两边分别出现指数和对数时，把两边改写成同一个单调函数 <span class="math"><i>g</i>(甲) = <i>g</i>(乙)</span> 的样子，瞬间去掉指数和对数！'
        }
      ],
      formulas: [
        {
          name: '对数换底与核心运算法则',
          expr: '<span class="math">log<sub><i>a</i></sub><i>b</i> = <span class="frac"><span class="num">ln <i>b</i></span><span class="den">ln <i>a</i></span></span>，log<sub><i>a</i><sup><i>m</i></sup></sub><i>b</i><sup><i>n</i></sup> = <span class="frac"><span class="num"><i>n</i></span><span class="den"><i>m</i></span></span>log<sub><i>a</i></sub><i>b</i></span>',
          note: '特别注意：真数必须严格大于 0，底数大于 0 且不等于 1。'
        },
        {
          name: '指对互化恒等式（同构地基）',
          expr: '<span class="math"><i>x</i> = e<sup>ln <i>x</i></sup> (<i>x</i>>0)，<i>x</i>e<sup><i>x</i></sup> = e<sup><i>x</i>+ln <i>x</i></sup>，<span class="frac"><span class="num">e<sup><i>x</i></sup></span><span class="den"><i>x</i></span></span> = e<sup><i>x</i>−ln <i>x</i></sup></span>',
          note: '新高考压轴题高频变形，熟记这 3 个恒等式能省 10 分钟！'
        },
        {
          name: '两大黄金切线放缩不等式',
          expr: '<span class="math">e<sup><i>x</i></sup> ≥ <i>x</i> + 1 (<i>x</i>=0取等)，ln <i>x</i> ≤ <i>x</i> − 1 (<i>x</i>=1取等)</span>',
          note: '在上方可视化图中已直观标出：两条直线恰好分别是 eˣ 和 ln x 的切线！'
        },
        {
          name: '指对幂比大小三步走',
          expr: '<span class="math">① 找中间值 0 和 1 → ② 同底/同指构造单调函数 → ③ 放缩或作差</span>',
          note: '80% 的高考比大小题，先和 0、1 比就能淘汰两个选项。'
        }
      ],
      examples: [
        {
          tag: '一题两解母题',
          score: '高考经典巧题（反函数 + 同构）',
          question: '已知实数 <span class="math"><i>x</i>₁</span> 满足 <span class="math"><i>x</i>₁ + e<sup><i>x</i>₁</sup> = 5</span>，实数 <span class="math"><i>x</i>₂</span> 满足 <span class="math"><i>x</i>₂ + ln <i>x</i>₂ = 5</span>，求 <span class="math"><i>x</i>₁ + <i>x</i>₂</span> 的值。',
          decode: '<strong>【审题翻译】</strong>这两个超越方程根本解不出 <span class="math"><i>x</i>₁, <i>x</i>₂</span> 的精确值！高考故意这样出，就是考你整体求 <span class="math"><i>x</i>₁ + <i>x</i>₂</span>。下面展示<strong>解法一（反函数对称法）</strong>与<strong>解法二（指对同构法）</strong>，两种都是满分利器！',
          steps: [
            {
              title: '解法一（几何法）：改写为曲线与同一直线的交点',
              points: '踩分点 +3 分',
              why: '思路：把常数项和一次项移到右边，露出 y = eˣ 与 y = ln x 这对反函数。',
              work: '<p>将两个方程移项变形为：</p><div class="formula-box">e<sup><i>x</i>₁</sup> = 5 − <i>x</i>₁  ，  ln <i>x</i>₂ = 5 − <i>x</i>₂</div><p>因此，<span class="math"><i>x</i>₁</span> 是曲线 <span class="math"><i>y</i> = e<sup><i>x</i></sup></span> 与直线 <span class="math"><i>y</i> = 5 − <i>x</i></span> 交点 <span class="math"><i>A</i>(<i>x</i>₁, 5 − <i>x</i>₁)</span> 的横坐标；<span class="math"><i>x</i>₂</span> 是曲线 <span class="math"><i>y</i> = ln <i>x</i></span> 与同一直线 <span class="math"><i>y</i> = 5 − <i>x</i></span> 交点 <span class="math"><i>B</i>(<i>x</i>₂, 5 − <i>x</i>₂)</span> 的横坐标。</p>',
              check: '确认两条曲线均单调递增，直线 y=5-x 单调递减，所以交点 A、B 都是唯一的！'
            },
            {
              title: '解法一（收尾）：利用关于 y = x 对称秒出答案',
              points: '踩分点 +3 分',
              why: '思路：曲线关于 y=x 对称，斜率为 -1 的直线也关于 y=x 对称，所以它们的交点也必关于 y=x 对称！',
              work: '<p>因为 <span class="math"><i>y</i> = e<sup><i>x</i></sup></span> 与 <span class="math"><i>y</i> = ln <i>x</i></span> 互为反函数，图像关于直线 <span class="math"><i>y</i> = <i>x</i></span> 对称；且直线 <span class="math"><i>y</i> = 5 − <i>x</i></span> 的斜率为 <span class="math">−1</span>，其自身也关于直线 <span class="math"><i>y</i> = <i>x</i></span> 对称。</p><p>所以交点 <span class="math"><i>A</i>(<i>x</i>₁, 5 − <i>x</i>₁)</span> 与 <span class="math"><i>B</i>(<i>x</i>₂, 5 − <i>x</i>₂)</span> 关于 <span class="math"><i>y</i> = <i>x</i></span> 对称，横纵坐标互换：</p><div class="formula-box"><i>x</i>₂ = 5 − <i>x</i>₁  ⇒  <i>x</i>₁ + <i>x</i>₂ = 5</div>',
              check: '超级优雅：如果原方程右边改成常数 k，答案永远等于 k！'
            },
            {
              title: '解法二（代数同构法）：构造同一个单调函数 g(t)',
              points: '冲刺压轴必备',
              why: '思路：如果不画图，如何纯代数严密证明？把第二个方程改造成和第一个方程一模一样的结构！',
              work: '<p>由第二个方程知 <span class="math"><i>x</i>₂ > 0</span>，于是可以把 <span class="math"><i>x</i>₂</span> 改写为 <span class="math">e<sup>ln <i>x</i>₂</sup></span>，原方程变为：</p><div class="formula-box">e<sup>ln <i>x</i>₂</sup> + ln <i>x</i>₂ = 5</div><p>对比第一个方程 <span class="math">e<sup><i>x</i>₁</sup> + <i>x</i>₁ = 5</span>，构造辅助函数 <span class="math"><i>g</i>(<i>t</i>) = e<sup><i>t</i></sup> + <i>t</i></span>。</p><p>因为 <span class="math"><i>y</i> = e<sup><i>t</i></sup></span> 与 <span class="math"><i>y</i> = <i>t</i></span> 均在 <span class="math">ℝ</span> 上单调递增，所以 <span class="math"><i>g</i>(<i>t</i>)</span> 在 <span class="math">ℝ</span> 上严格单调递增。</p><p>由 <span class="math"><i>g</i>(<i>x</i>₁) = <i>g</i>(ln <i>x</i>₂) = 5</span>，得 <span class="math"><i>x</i>₁ = ln <i>x</i>₂</span>。代入第二式：<span class="math"><i>x</i>₁ + <i>x</i>₂ = ln <i>x</i>₂ + <i>x</i>₂ = 5</span>。</p>',
              check: '同构法不依赖几何直觉，在大题压轴中 100% 严密，满分无懈可击！'
            }
          ],
          finalAnswer: 'x₁ + x₂ = 5。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：解对数方程/不等式后，忘记检验“真数 > 0”！',
          fix: '<strong>满分对策：</strong>看到 log 就立刻在草稿纸最顶上写下“真数 > 0”。比如 log₂(x²-1) = log₂(x+1)，去对数解出 x=2 或 x=-1，但 x=-1 使真数为 0，必须舍去！'
        },
        {
          title: '陷阱 2：底数含参数 a 时，忘记分 0<a<1 和 a>1 讨论！',
          fix: '<strong>满分对策：</strong>底数决定单调性方向！只要题干没给底数与 1 的大小关系，一律拆成 0 < a < 1（减）和 a > 1（增）两段讨论。'
        }
      ],
      quiz: [
        {
          stem: '设 <span class="math"><i>a</i> = log₂ 3</span>，<span class="math"><i>b</i> = 2<sup>−0.3</sup></span>，<span class="math"><i>c</i> = log<sub>1/2</sub> 3</span>，则三者大小关系为（  ）',
          options: [
            'a > b > c',
            'b > a > c',
            'a > c > b',
            'c > a > b'
          ],
          correct: 0,
          explain: '<strong>中间值 0 和 1 一秒定胜负：</strong><br/>① a = log₂ 3 > log₂ 2 = 1；<br/>② 0 < b = 2^(−0.3) < 2⁰ = 1；<br/>③ c = log_(1/2) 3 < log_(1/2) 1 = 0。<br/>因此 a > 1 > b > 0 > c，选 A。'
        },
        {
          stem: '若实数 <span class="math"><i>x</i>₁</span> 满足 <span class="math"><i>x</i>₁ + 2<sup><i>x</i>₁</sup> = 3</span>，实数 <span class="math"><i>x</i>₂</span> 满足 <span class="math"><i>x</i>₂ + log₂ <i>x</i>₂ = 3</span>，则 <span class="math"><i>x</i>₁ + <i>x</i>₂</span> 等于（  ）',
          options: [
            '2',
            '3',
            '4',
            '6'
          ],
          correct: 1,
          explain: '由 2^(x₁) = 3 − x₁ 与 log₂ x₂ = 3 − x₂，两曲线 y = 2ˣ 与 y = log₂ x 互为反函数关于 y = x 对称，直线 y = 3 − x 也关于 y = x 对称，故两交点横纵坐标互换，x₂ = 3 − x₁，从而 x₁ + x₂ = 3，选 B。'
        }
      ]
    },

    {
      id: 4,
      code: '04',
      module: '基础函数',
      moduleLabel: '模块一：函数根基',
      grade: '高一必修一',
      weight: '高考权重 10~15 分',
      title: '函数零点、方程根与数形结合',
      goal: '彻底理解“零点是数不是点”，掌握零点存在定理与“参变分离 + 水平线扫描数交点”的核心模型，稳拿选填压轴分。',
      summary: '通过参变分离将零点个数转化为 y=f(x) 与水平线 y=k 的交点个数，精准锁定临界等号。',
      previewFormula: '<span class="math"><i>f</i>(<i>x</i>) − <i>k</i> = 0 ⇔ <i>y</i> = <i>f</i>(<i>x</i>) 与 <i>y</i> = <i>k</i> 交点</span>',
      visualizer: {
        type: 'zeros',
        subtitle: '拖动红色水平扫描线 y = k，亲眼数一数交点个数在极值/翻折顶点处的突变！',
        defaults: { mode: 1, k: 2.0 },
        controls: [
          { key: 'mode', label: '函数切换（1: |x²−2x−3|，2: x³−3x+2）', min: 1, max: 2, step: 1 },
          { key: 'k', label: '水平扫描线高度 k', min: -1, max: 5.5, step: 0.1 }
        ],
        presets: [
          { name: '绝对值 4 个零点 (k=2)', params: { mode: 1, k: 2 } },
          { name: '绝对值临界 3 个零点 (k=4)', params: { mode: 1, k: 4 } },
          { name: '三次函数 3 个零点 (k=2)', params: { mode: 2, k: 2 } },
          { name: '三次函数相切 2 个零点 (k=4)', params: { mode: 2, k: 4 } }
        ]
      },
      intuition: [
        {
          title: '方程有几个根 ⇔ 两个函数图像有几个交点',
          body: '直接解 <span class="math">|<i>x</i>² − 2<i>x</i> − 3| − <i>k</i> = 0</span> 很费劲，但把含参数的 <span class="math"><i>k</i></span> 单独挪到等号右边，左边就是一条“铁打不动”的曲线 <span class="math"><i>y</i> = |<i>x</i>² − 2<i>x</i> − 3|</span>，右边是一根可以上下平移的直尺 <span class="math"><i>y</i> = <i>k</i></span>。拿直尺从下往上扫一遍，交点个数一目了然！'
        },
        {
          title: '零点存在定理只能判“至少有 1 个”，加“单调性”才能判“唯一”',
          body: '如果连续函数在端点异号（<span class="math"><i>f</i>(<i>a</i>)·<i>f</i>(<i>b</i>) < 0</span>），就像一个人从河的南岸走到北岸，中间必然至少跨过一次河（x 轴）。如果它一直单调不回头，那就只能跨过<strong>恰好 1 次</strong>！'
        }
      ],
      formulas: [
        {
          name: '零点存在定理（三大前提）',
          expr: '<span class="math">① [<i>a</i>,<i>b</i>] 连续；② <i>f</i>(<i>a</i>)·<i>f</i>(<i>b</i>) < 0 ⇒ ∃<i>c</i> ∈ (<i>a</i>,<i>b</i>), <i>f</i>(<i>c</i>) = 0</span>',
          note: '若再满足 ③ 在 (a,b) 上严格单调，则零点唯一！'
        },
        {
          name: '绝对值翻折作图口诀',
          expr: '<span class="math"><i>y</i> = |<i>f</i>(<i>x</i>)|：保留 <i>x</i> 轴上方，把 <i>x</i> 轴下方沿 <i>x</i> 轴翻折上去</span>',
          note: '而 y = f(|x|) 是保留 y 轴右侧，再对称复制到 y 轴左侧！千万别弄混！'
        },
        {
          name: '复合函数零点 f(f(x)) = k 换元法',
          expr: '<span class="math">令 <i>t</i> = <i>f</i>(<i>x</i>) → 先求外层 <i>f</i>(<i>t</i>)=<i>k</i> 的根 <i>t</i>₁,<i>t</i>₂ → 再数 <i>f</i>(<i>x</i>)=<i>t</i>ᵢ 交点总数</span>',
          note: '高考选填压轴高频模型，一步换元把复杂嵌套变成两次水平线扫描。'
        }
      ],
      examples: [
        {
          tag: '数形结合母题',
          score: '选填压轴 / 解答标准步骤',
          question: '已知函数 <span class="math"><i>F</i>(<i>x</i>) = |<i>x</i>² − 2<i>x</i> − 3| − <i>k</i></span>，讨论实数 <span class="math"><i>k</i></span> 取不同值时，函数 <span class="math"><i>F</i>(<i>x</i>)</span> 零点的个数，并指出恰有 4 个零点时 <span class="math"><i>k</i></span> 的范围。',
          decode: '<strong>【审题翻译】</strong>先分离参数 <span class="math"><i>k</i></span>，化为 <span class="math">|<i>x</i>² − 2<i>x</i> − 3| = <i>k</i></span>。核心步骤是把左边绝对值函数的“零点、原顶点、翻折后顶点”全部算精确，再由低到高扫描 <span class="math"><i>y</i> = <i>k</i></span>。',
          steps: [
            {
              title: '参变分离，转化为两图像交点问题',
              points: '踩分点 +2 分',
              why: '思路：把动参数 k 与静函数完全剥离。',
              work: '<p>令 <span class="math"><i>F</i>(<i>x</i>) = 0</span>，得 <span class="math">|<i>x</i>² − 2<i>x</i> − 3| = <i>k</i></span>。</p><p>设 <span class="math"><i>g</i>(<i>x</i>) = |<i>x</i>² − 2<i>x</i> − 3|</span>，则原函数的零点个数等价于曲线 <span class="math"><i>y</i> = <i>g</i>(<i>x</i>)</span> 与水平直线 <span class="math"><i>y</i> = <i>k</i></span> 的交点个数。</p>',
              check: '注意定义域为 ℝ，无分母或对数限制。'
            },
            {
              title: '精准计算绝对值翻折图像的关键特征点',
              points: '踩分点 +4 分',
              why: '思路：画草图不能瞎画，必须算出与 x 轴的交点和翻折后的最高峰坐标！',
              work: '<p>先看内部二次函数 <span class="math"><i>h</i>(<i>x</i>) = <i>x</i>² − 2<i>x</i> − 3 = (<i>x</i> − 3)(<i>x</i> + 1) = (<i>x</i> − 1)² − 4</span>：</p><p>① 与 <span class="math"><i>x</i></span> 轴交点为 <span class="math">(−1, 0)</span> 和 <span class="math">(3, 0)</span>；</p><p>② 原抛物线开口向上，最低点（顶点）为 <span class="math">(1, −4)</span>；</p><p>③ 加上绝对值后，区间 <span class="math">(−1, 3)</span> 内位于 <span class="math"><i>x</i></span> 轴下方的部分翻折到上方，原来的最低点 <span class="math">(1, −4)</span> 翻折为局部极大值点 <span class="math">(1, 4)</span>，呈“W”形。</p>',
              check: '向上方可视化画布核对：W 形中间的波峰高度确实恰好是 4！'
            },
            {
              title: '由下至上扫描直线 y = k，写全临界点与区间',
              points: '踩分点 +4 分',
              why: '思路：从 k = −∞ 一路往上推，每碰到一个临界高度（0 和 4）都要单独写清楚！',
              work: '<p>结合“W”形图像与直线 <span class="math"><i>y</i> = <i>k</i></span> 的交点情况：</p><p>• 当 <span class="math"><i>k</i> < 0</span> 时：直线在 <span class="math"><i>x</i></span> 轴下方，<strong>0 个零点</strong>；</p><p>• 当 <span class="math"><i>k</i> = 0</span> 时：恰好过 <span class="math">(−1,0)</span> 与 <span class="math">(3,0)</span>，<strong>2 个零点</strong>；</p><p>• 当 <span class="math">0 < <i>k</i> < 4</span> 时：直线穿过 W 的四条臂，<strong>4 个零点</strong>；</p><p>• 当 <span class="math"><i>k</i> = 4</span> 时：直线与翻折顶点 <span class="math">(1,4)</span> 相切并交两侧臂，<strong>3 个零点</strong>；</p><p>• 当 <span class="math"><i>k</i> > 4</span> 时：直线在波峰上方，只交外侧两臂，<strong>2 个零点</strong>。</p>',
              check: '边界校验：k=0 和 k=4 均不能取等，故 4 个零点必须是开区间 (0, 4)。'
            }
          ],
          finalAnswer: '恰有 4 个零点时，k ∈ (0, 4)。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：把“零点”写成坐标 (x₀, 0)！',
          fix: '<strong>满分对策：</strong>零点是一个<strong>实数 x₀</strong>，不是点坐标！填空题问“函数的零点为___”，写 (1, 0) 直接判 0 分，必须写 1！'
        },
        {
          title: '陷阱 2：分段函数零点扫描漏看“实心点 vs 空心点”！',
          fix: '<strong>满分对策：</strong>画分段函数交界点 x = x₀ 时，必须用大圆点标清哪一侧是闭区间（实心点 ●）、哪一侧是开区间（空心圆 ○），扫描线正好穿过空心圆时不计交点！'
        }
      ],
      quiz: [
        {
          stem: '函数 <span class="math"><i>f</i>(<i>x</i>) = 2<sup><i>x</i></sup> + 3<i>x</i> − 7</span> 的零点所在的区间是（  ）',
          options: [
            '(0, 1)',
            '(1, 2)',
            '(2, 3)',
            '(3, 4)'
          ],
          correct: 1,
          explain: '<strong>第一步：</strong>函数 2ˣ 和 3x 均单调递增，故 f(x) 在 ℝ 上连续且严格单调递增。<br/><strong>第二步：</strong>代整数点计算：f(1) = 2¹ + 3 − 7 = −2 < 0；f(2) = 2² + 6 − 7 = 3 > 0。<br/><strong>第三步：</strong>f(1)·f(2) < 0，由零点存在定理知唯一零点在 (1, 2) 内，选 B。'
        },
        {
          stem: '若方程 <span class="math"><i>x</i>³ − 3<i>x</i> + 2 = <i>k</i></span> 恰有 3 个不同的实数根，则实数 <span class="math"><i>k</i></span> 的取值范围是（  ）',
          options: [
            '(0, 4)',
            '[0, 4]',
            '(−2, 2)',
            '(0, 2)'
          ],
          correct: 0,
          explain: '设 g(x) = x³ − 3x + 2，求导得 g\'(x) = 3x² − 3 = 3(x+1)(x−1)。<br/>极大值在 x = −1 处取得：g(−1) = −1 + 3 + 2 = 4；极小值在 x = 1 处取得：g(1) = 1 − 3 + 2 = 0。<br/>画草图知水平线 y = k 介于极小值 0 与极大值 4 之间（不能取等）时恰有 3 个交点，故 0 < k < 4，选 A。'
        }
      ]
    },

    {
      id: 5,
      code: '05',
      module: '三角变换',
      moduleLabel: '模块二：三角与解三角形',
      grade: '高一必修一/二',
      weight: '高考权重 12~17 分',
      title: '三角函数 y = A sin(ωx + φ) + B 图像与变换',
      goal: '一举攻破“先平移后伸缩 vs 先伸缩后平移”的千古易错坑，掌握“整体代换法”零失误求单调区间、对称轴与闭区间最值。',
      summary: '在 π 刻度坐标系中直观操控振幅 A、周期 ω 与初相 φ，规范书写整体代换满分步骤。',
      previewFormula: '<span class="math"><i>y</i> = <i>A</i> sin(ω<i>x</i> + φ) + <i>B</i>，<i>T</i> = <span class="frac"><span class="num">2π</span><span class="den">|ω|</span></span></span>',
      visualizer: {
        type: 'trig_wave',
        subtitle: '坐标系横轴已按 π/2 标定！拖动 ω 与 φ，对照灰虚线 y=sin x 观察周期压缩与左右平移',
        defaults: { A: 2, w: 2, phi: 0.17, B: 0 },
        controls: [
          { key: 'A', label: '振幅 A（纵向伸缩）', min: 0.5, max: 3.5, step: 0.5 },
          { key: 'w', label: '角频率 ω（周期 T=2π/ω）', min: 0.5, max: 4, step: 0.5 },
          { key: 'phi', label: '初相 φ（单位：π）', min: -1, max: 1, step: 0.1667 },
          { key: 'B', label: '偏置 B（上下平移）', min: -2, max: 2, step: 0.5 }
        ],
        presets: [
          { name: '母题 2sin(2x+π/6)', params: { A: 2, w: 2, phi: 0.1667, B: 0 } },
          { name: '半周期拉伸 ω=0.5', params: { A: 2, w: 0.5, phi: 0, B: 0 } },
          { name: '右移演示 2sin(2x-π/3)', params: { A: 2, w: 2, phi: -0.3333, B: 0 } }
        ]
      },
      intuition: [
        {
          title: '为什么“平移永远只针对裸露的 x”？',
          body: '不管是左加右减还是横坐标伸缩，<strong>所有的变换永远只作用在字母 x 本身！</strong>所以从 <span class="math">sin(2<i>x</i>)</span> 向左平移 <span class="math">π/6</span>，是把 <span class="math"><i>x</i></span> 整体换成 <span class="math">(<i>x</i> + π/6)</span>，得到 <span class="math">sin[2(<i>x</i> + π/6)] = sin(2<i>x</i> + π/3)</span>！记住这条铁律，平移题永不出错！'
        },
        {
          title: '求性质永远用“整体代换”：把 ωx + φ 打包成一个大盒子 t',
          body: '不要去背繁杂的新公式！把 <span class="math"><i>t</i> = ω<i>x</i> + φ</span> 当作一个整体，套用最熟悉的 <span class="math"><i>y</i> = sin <i>t</i></span> 的增区间 <span class="math">[2<i>k</i>π−π/2, 2<i>k</i>π+π/2]</span>、对称轴 <span class="math"><i>t</i> = <i>k</i>π + π/2</span>、对称中心 <span class="math"><i>t</i> = <i>k</i>π</span>，最后一步反解出 <span class="math"><i>x</i></span> 即可！'
        }
      ],
      formulas: [
        {
          name: '正弦函数三大性质（整体代换模板）',
          expr: '<span class="math">增区间：2<i>k</i>π−<span class="frac"><span class="num">π</span><span class="den">2</span></span> ≤ <i>t</i> ≤ 2<i>k</i>π+<span class="frac"><span class="num">π</span><span class="den">2</span></span>；对称轴：<i>t</i> = <i>k</i>π+<span class="frac"><span class="num">π</span><span class="den">2</span></span>；中心：<i>t</i> = <i>k</i>π</span>',
          note: '若 ω < 0，务必先用诱导公式把负号提出来使 ω > 0，再套模板！'
        },
        {
          name: '由图像求解析式（五点法顺序）',
          expr: '<span class="math">① 看最高/低点定 <i>A</i>, <i>B</i> → ② 看相邻峰谷距定 <i>T</i> 与 ω → ③ 代最高/低点定 φ</span>',
          note: '强烈建议代“最高点或最低点”求 φ，不要代零点（零点分上升和下降，极易多解错位）！'
        },
        {
          name: '对称轴与对称中心间距规律',
          expr: '<span class="math">相邻两轴 = 相邻两心 = <span class="frac"><span class="num"><i>T</i></span><span class="den">2</span></span>；相邻一轴一心 = <span class="frac"><span class="num"><i>T</i></span><span class="den">4</span></span></span>',
          note: '看到“对称轴到相邻对称中心距离为 π/4”，秒算 T = π，ω = 2！'
        }
      ],
      examples: [
        {
          tag: '高频母题',
          score: '标准 12 分全步骤',
          question: '已知函数 <span class="math"><i>f</i>(<i>x</i>) = 2 sin(2<i>x</i> + <span class="frac"><span class="num">π</span><span class="den">6</span></span>)</span>。<br/>(1) 求 <span class="math"><i>f</i>(<i>x</i>)</span> 的最小正周期与单调递增区间；<br/>(2) 说明如何由 <span class="math"><i>y</i> = sin <i>x</i></span> 变换得到 <span class="math"><i>f</i>(<i>x</i>)</span>（写出两种路径）；<br/>(3) 求 <span class="math"><i>f</i>(<i>x</i>)</span> 在区间 <span class="math">[0, <span class="frac"><span class="num">π</span><span class="den">2</span></span>]</span> 上的最大值和最小值。',
          decode: '<strong>【审题翻译】</strong>这是高一到高三考频最高的三角大题模板。第(1)问整体代换别漏写 <span class="math"><i>k</i> ∈ ℤ</span>；第(3)问必须先算整体角 <span class="math"><i>t</i> = 2<i>x</i> + π/6</span> 的范围，千万不能直接代区间端点！',
          steps: [
            {
              title: '第(1)问：求周期并用整体代换求增区间',
              points: '踩分点 +4 分',
              why: '思路：把 2x + π/6 整体塞进 sin t 的标准增区间，解出 x，并标注 k ∈ ℤ。',
              work: '<p>最小正周期：<span class="math"><i>T</i> = <span class="frac"><span class="num">2π</span><span class="den">2</span></span> = π</span>。</p><p>令 <span class="math">2<i>k</i>π − <span class="frac"><span class="num">π</span><span class="den">2</span></span> ≤ 2<i>x</i> + <span class="frac"><span class="num">π</span><span class="den">6</span></span> ≤ 2<i>k</i>π + <span class="frac"><span class="num">π</span><span class="den">2</span></span> (<i>k</i> ∈ ℤ)</span>：</p><p>三边同减 <span class="math"><span class="frac"><span class="num">π</span><span class="den">6</span></span></span>：<span class="math">2<i>k</i>π − <span class="frac"><span class="num">2π</span><span class="den">3</span></span> ≤ 2<i>x</i> ≤ 2<i>k</i>π + <span class="frac"><span class="num">π</span><span class="den">3</span></span></span>；</p><p>三边同除以 2：<span class="math"><i>k</i>π − <span class="frac"><span class="num">π</span><span class="den">3</span></span> ≤ <i>x</i> ≤ <i>k</i>π + <span class="frac"><span class="num">π</span><span class="den">6</span></span> (<i>k</i> ∈ ℤ)</span>。</p><p>故单调递增区间为 <span class="math">[<i>k</i>π − <span class="frac"><span class="num">π</span><span class="den">3</span></span>, <i>k</i>π + <span class="frac"><span class="num">π</span><span class="den">6</span></span>] (<i>k</i> ∈ ℤ)</span>。</p>',
              check: '注意核对区间长度：(kπ+π/6)-(kπ-π/3) = π/2，恰好等于半周期 T/2！'
            },
            {
              title: '第(2)问：对比两种图像变换路径',
              points: '踩分点 +3 分',
              why: '思路：对比两种顺序的平移量差异，彻底免疫高考最爱考的“先伸缩后平移”坑。',
              work: '<p><strong>路径一（先平移，后伸缩）：</strong>将 <span class="math"><i>y</i> = sin <i>x</i></span> 向左平移 <span class="math"><span class="frac"><span class="num">π</span><span class="den">6</span></span></span> 个单位得 <span class="math"><i>y</i> = sin(<i>x</i> + <span class="frac"><span class="num">π</span><span class="den">6</span></span>)</span> → 横坐标缩短为原来的 <span class="math"><span class="frac"><span class="num">1</span><span class="den">2</span></span></span>（纵坐标不变）得 <span class="math"><i>y</i> = sin(2<i>x</i> + <span class="frac"><span class="num">π</span><span class="den">6</span></span>)</span> → 纵坐标伸长为原来的 2 倍得 <span class="math"><i>f</i>(<i>x</i>)</span>。</p><p><strong>路径二（先伸缩，后平移）：</strong>将 <span class="math"><i>y</i> = sin <i>x</i></span> 横坐标缩短为原来的 <span class="math"><span class="frac"><span class="num">1</span><span class="den">2</span></span></span> 得 <span class="math"><i>y</i> = sin 2<i>x</i></span> → 向左平移 <strong><span class="math"><span class="frac"><span class="num">π</span><span class="den">12</span></span></span></strong> 个单位得 <span class="math"><i>y</i> = sin[2(<i>x</i> + <span class="frac"><span class="num">π</span><span class="den">12</span></span>)] = sin(2<i>x</i> + <span class="frac"><span class="num">π</span><span class="den">6</span></span>)</span> → 纵坐标伸长为原来的 2 倍得 <span class="math"><i>f</i>(<i>x</i>)</span>。</p>',
              check: '口诀核对：先伸缩后平移，平移量必须除以 ω！'
            },
            {
              title: '第(3)问：由 x 范围推相位 t 范围，画出正弦值域',
              points: '踩分点 +5 分',
              why: '思路：绝不可只算 f(0) 和 f(π/2)！因为区间内部可能跨过波峰 π/2 或波谷 3π/2。',
              work: '<p>当 <span class="math"><i>x</i> ∈ [0, <span class="frac"><span class="num">π</span><span class="den">2</span></span>]</span> 时，先乘 2 再加 <span class="math"><span class="frac"><span class="num">π</span><span class="den">6</span></span></span>，得整体相位：</p><div class="formula-box"><i>t</i> = 2<i>x</i> + <span class="frac"><span class="num">π</span><span class="den">6</span></span> ∈ [<span class="frac"><span class="num">π</span><span class="den">6</span></span>, <span class="frac"><span class="num">7π</span><span class="den">6</span></span>]</div><p>在区间 <span class="math">[<span class="frac"><span class="num">π</span><span class="den">6</span></span>, <span class="frac"><span class="num">7π</span><span class="den">6</span></span>]</span> 上观察 <span class="math">sin <i>t</i></span> 图像：</p><p>• 当 <span class="math"><i>t</i> = <span class="frac"><span class="num">π</span><span class="den">2</span></span></span>（即 <span class="math"><i>x</i> = <span class="frac"><span class="num">π</span><span class="den">6</span></span></span>）时，<span class="math">sin <i>t</i></span> 取最大值 <span class="math">1</span>，故 <span class="math"><i>f</i>(<i>x</i>)<sub>max</sub> = 2 × 1 = 2</span>；</p><p>• 比较两端点 <span class="math">sin(<span class="frac"><span class="num">π</span><span class="den">6</span></span>) = <span class="frac"><span class="num">1</span><span class="den">2</span></span></span> 与 <span class="math">sin(<span class="frac"><span class="num">7π</span><span class="den">6</span></span>) = −<span class="frac"><span class="num">1</span><span class="den">2</span></span></span>，知当 <span class="math"><i>t</i> = <span class="frac"><span class="num">7π</span><span class="den">6</span></span></span>（即 <span class="math"><i>x</i> = <span class="frac"><span class="num">π</span><span class="den">2</span></span></span>）时，<span class="math"><i>f</i>(<i>x</i>)<sub>min</sub> = 2 × (−<span class="frac"><span class="num">1</span><span class="den">2</span></span>) = −1</span>。</p>',
              check: '完整写出最大值、最小值以及“取到最值时对应的 x 值”，阅卷给满分！'
            }
          ],
          finalAnswer: '(1) T=π，增区间 [kπ−π/3, kπ+π/6] (k∈ℤ)；(3) 最大值 2 (x=π/6)，最小值 −1 (x=π/2)。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：x 系数为负时（如 y = sin(π/3 − 2x)）直接套增区间！',
          fix: '<strong>满分对策：</strong>第一步必须用奇函数性质提出负号：y = −sin(2x − π/3)！此时求原函数的<strong>增区间</strong>，就等价于求 sin(2x − π/3) 的<strong>减区间</strong>！'
        },
        {
          title: '陷阱 2：求单调区间、对称轴忘写 “k ∈ ℤ”！',
          fix: '<strong>满分对策：</strong>在高考大题中，只要出现 kπ 或 2kπ，漏写 “(k ∈ ℤ)” 直接扣 1~2 分，养成写完公式手顺带补上 (k ∈ ℤ) 的肌肉记忆。'
        }
      ],
      quiz: [
        {
          stem: '将函数 <span class="math"><i>y</i> = sin 2<i>x</i></span> 的图像向左平移 <span class="math"><span class="frac"><span class="num">π</span><span class="den">6</span></span></span> 个单位长度，所得图像对应的函数解析式为（  ）',
          options: [
            'y = sin(2x + π/6)',
            'y = sin(2x + π/3)',
            'y = sin(2x − π/3)',
            'y = sin(2x + π/12)'
          ],
          correct: 1,
          explain: '平移永远只针对单独的 x！把 x 整体替换为 (x + π/6)，得 y = sin[2(x + π/6)] = sin(2x + π/3)，选 B。'
        },
        {
          stem: '函数 <span class="math"><i>f</i>(<i>x</i>) = 2 sin(2<i>x</i> − <span class="frac"><span class="num">π</span><span class="den">3</span></span>)</span> 在区间 <span class="math">[0, <span class="frac"><span class="num">π</span><span class="den">2</span></span>]</span> 上的最小值是（  ）',
          options: [
            '−2',
            '−√3',
            '−1',
            '0'
          ],
          correct: 1,
          explain: '当 x ∈ [0, π/2] 时，2x − π/3 ∈ [−π/3, 2π/3]。正弦函数在该区间上的最小值在左端点 t = −π/3 处取得：sin(−π/3) = −√3/2。乘以 2 得最小值 −√3，选 B。'
        }
      ]
    },

    {
      id: 6,
      code: '06',
      module: '三角变换',
      moduleLabel: '模块二：三角与解三角形',
      grade: '高一必修二',
      weight: '高考权重 15~20 分',
      title: '三角恒等变换、辅助角公式与解三角形',
      goal: '打通“降幂扩角 → 辅助角合一 → 正余弦定理 + 基本不等式求周长/面积最值”的高考第一解答题满分通法！',
      summary: '直观理解 a sin x + b cos x 的正弦波叠加原理，零失误解高考第一大题。',
      previewFormula: '<span class="math"><i>a</i> sin <i>x</i> + <i>b</i> cos <i>x</i> = <span class="sqrt"><span class="sqrt-inner"><i>a</i>² + <i>b</i>²</span></span> sin(<i>x</i> + φ)</span>',
      visualizer: {
        type: 'aux_angle',
        subtitle: '绿线 a·sin x 与橙线 b·cos x 叠加成蓝色正弦波，观察振幅如何精准等于 √(a²+b²)',
        defaults: { a: 1.73, b: -1 },
        controls: [
          { key: 'a', label: 'sin x 系数 a', min: -4, max: 4, step: 0.25 },
          { key: 'b', label: 'cos x 系数 b', min: -4, max: 4, step: 0.25 }
        ],
        presets: [
          { name: '√3 sin x − cos x (振幅2)', params: { a: 1.732, b: -1 } },
          { name: 'sin x + cos x (振幅√2)', params: { a: 1, b: 1 } },
          { name: '3 sin x + 4 cos x (振幅5)', params: { a: 3, b: 4 } }
        ]
      },
      intuition: [
        {
          title: '三角化简的唯一终极目标：“一角一名一次”',
          body: '高考给你的三角式子通常又长又乱（有平方、有乘积、有 sin 也有 cos）。化简的口诀只有 6 个字：<strong>降幂（去平方）→ 扩角（变 2x）→ 辅助角合一（变单一 sin）</strong>。只要化成了 <span class="math"><i>A</i> sin(ω<i>x</i> + φ) + <i>B</i></span>，后面所有问题立刻变成第 5 讲的送分题！'
        },
        {
          title: '解三角形求“周长/面积最值”的黄金搭档',
          body: '已知角 <span class="math"><i>A</i></span> 和对边 <span class="math"><i>a</i></span>（定角对定边）时：<strong>法一（代数法）</strong>用余弦定理 <span class="math"><i>a</i>² = <i>b</i>² + <i>c</i>² − 2<i>bc</i> cos <i>A</i></span> 搭配基本不等式 <span class="math"><i>b</i>² + <i>c</i>² ≥ 2<i>bc</i></span> 秒求最值；<strong>法二（三角法）</strong>当限制“锐角三角形”时，用正弦定理把边全换成角 <span class="math"><i>B</i></span> 的三角函数求范围！'
        }
      ],
      formulas: [
        {
          name: '升幂降幂三剑客（必背）',
          expr: '<span class="math">sin 2<i>x</i> = 2 sin <i>x</i> cos <i>x</i>；cos²<i>x</i> = <span class="frac"><span class="num">1+cos 2<i>x</i></span><span class="den">2</span></span>；sin²<i>x</i> = <span class="frac"><span class="num">1−cos 2<i>x</i></span><span class="den">2</span></span></span>',
          note: '看到 sin²x、cos²x、sin x cos x，第一步一律降幂变成 2x！'
        },
        {
          name: '辅助角公式（常见三组秒杀）',
          expr: '<span class="math">sin <i>x</i> ± cos <i>x</i> = <span class="sqrt"><span class="sqrt-inner">2</span></span> sin(<i>x</i> ± <span class="frac"><span class="num">π</span><span class="den">4</span></span>)；<span class="sqrt"><span class="sqrt-inner">3</span></span> sin <i>x</i> ± cos <i>x</i> = 2 sin(<i>x</i> ± <span class="frac"><span class="num">π</span><span class="den">6</span></span>)</span>',
          note: '还有 sin x ± √3 cos x = 2 sin(x ± π/3)，考场上不用再推导。'
        },
        {
          name: '正余弦定理与面积公式',
          expr: '<span class="math"><span class="frac"><span class="num"><i>a</i></span><span class="den">sin <i>A</i></span></span> = 2<i>R</i>；<i>a</i>² = <i>b</i>²+<i>c</i>²−2<i>bc</i> cos <i>A</i>；<i>S</i> = <span class="frac"><span class="num">1</span><span class="den">2</span></span><i>bc</i> sin <i>A</i></span>',
          note: '边角混合等式若齐次（每项边都是一次），优先用正弦定理“边化角”！'
        }
      ],
      examples: [
        {
          tag: '高考解答第1题母题',
          score: '标准 12 分压轴级规范',
          question: '已知函数 <span class="math"><i>f</i>(<i>x</i>) = 2<span class="sqrt"><span class="sqrt-inner">3</span></span> sin <i>x</i> cos <i>x</i> − 2 cos² <i>x</i> + 1</span>。<br/>(1) 将 <span class="math"><i>f</i>(<i>x</i>)</span> 化简为 <span class="math"><i>A</i> sin(ω<i>x</i> + φ)</span> 的形式；<br/>(2) 在 <span class="math">△<i>ABC</i></span> 中，内角 <span class="math"><i>A, B, C</i></span> 的对边分别为 <span class="math"><i>a, b, c</i></span>，若 <span class="math"><i>f</i>(<i>A</i>) = 2</span> 且 <span class="math"><i>a</i> = 2</span>，求 <span class="math">△<i>ABC</i></span> 周长的最大值。',
          decode: '<strong>【审题翻译】</strong>第(1)问“降幂扩角 + 辅助角”；第(2)问先由 <span class="math"><i>f</i>(<i>A</i>) = 2</span> 定出角 <span class="math"><i>A</i></span>，变成典型的“定角对定边”模型，用余弦定理凑 <span class="math">(<i>b</i> + <i>c</i>)²</span> 与 <span class="math"><i>bc</i></span> 的基本不等式！',
          steps: [
            {
              title: '第(1)问：二倍角公式降幂扩角，再用辅助角合一',
              points: '踩分点 +4 分',
              why: '思路：把 2 sin x cos x 合成 sin 2x，把 2 cos² x - 1 合成 cos 2x。',
              work: '<p>利用二倍角公式 <span class="math">sin 2<i>x</i> = 2 sin <i>x</i> cos <i>x</i></span> 与 <span class="math">cos 2<i>x</i> = 2 cos² <i>x</i> − 1</span>：</p><div class="formula-box"><i>f</i>(<i>x</i>) = <span class="sqrt"><span class="sqrt-inner">3</span></span> sin 2<i>x</i> − (2 cos² <i>x</i> − 1) = <span class="sqrt"><span class="sqrt-inner">3</span></span> sin 2<i>x</i> − cos 2<i>x</i></div><p>提取振幅 <span class="math"><span class="sqrt"><span class="sqrt-inner">(<span class="sqrt"><span class="sqrt-inner">3</span></span>)² + (−1)²</span></span> = 2</span>：</p><div class="formula-box"><i>f</i>(<i>x</i>) = 2(<span class="frac"><span class="num"><span class="sqrt"><span class="sqrt-inner">3</span></span></span><span class="den">2</span></span> sin 2<i>x</i> − <span class="frac"><span class="num">1</span><span class="den">2</span></span> cos 2<i>x</i>) = 2 sin(2<i>x</i> − <span class="frac"><span class="num">π</span><span class="den">6</span></span>)</div>',
              check: '展开逆检验：2(sin 2x cos π/6 − cos 2x sin π/6) = √3 sin 2x − cos 2x，完全吻合！'
            },
            {
              title: '第(2)问前半段：严格写出角 A 的范围，精确解出 A',
              points: '踩分点 +3 分',
              why: '思路：由 sin(2A - π/6) = 1 解角 A 时，必须先交代 0 < A < π，再推导 2A - π/6 的范围，这是必给的踩分点！',
              work: '<p>由 <span class="math"><i>f</i>(<i>A</i>) = 2</span>，得 <span class="math">2 sin(2<i>A</i> − <span class="frac"><span class="num">π</span><span class="den">6</span></span>) = 2</span>，即 <span class="math">sin(2<i>A</i> − <span class="frac"><span class="num">π</span><span class="den">6</span></span>) = 1</span>。</p><p>因为 <span class="math"><i>A</i></span> 是三角形内角，所以 <span class="math">0 < <i>A</i> < π</span>，从而 <span class="math">−<span class="frac"><span class="num">π</span><span class="den">6</span></span> < 2<i>A</i> − <span class="frac"><span class="num">π</span><span class="den">6</span></span> < <span class="frac"><span class="num">11π</span><span class="den">6</span></span></span>。</p><p>在此范围内正弦值为 1 的唯一角为 <span class="math"><span class="frac"><span class="num">π</span><span class="den">2</span></span></span>，故 <span class="math">2<i>A</i> − <span class="frac"><span class="num">π</span><span class="den">6</span></span> = <span class="frac"><span class="num">π</span><span class="den">2</span></span> ⇒ <i>A</i> = <span class="frac"><span class="num">π</span><span class="den">3</span></span></span>。</p>',
              check: '代入检查：2×(π/3) - π/6 = π/2，sin(π/2)=1。'
            },
            {
              title: '第(2)问核心：余弦定理配成 (b+c)²，结合基本不等式放缩',
              points: '踩分点 +5 分',
              why: '思路：目标求周长 a+b+c 最大值，即求 b+c 最大值。把余弦定理里的 b²+c² 写成 (b+c)²−2bc，再用 bc ≤ (b+c)²/4 消去 bc！',
              work: '<p>在 <span class="math">△<i>ABC</i></span> 中，由余弦定理及 <span class="math"><i>a</i> = 2, <i>A</i> = <span class="frac"><span class="num">π</span><span class="den">3</span></span></span> 得：</p><div class="formula-box">2² = <i>b</i>² + <i>c</i>² − 2<i>bc</i> cos <span class="frac"><span class="num">π</span><span class="den">3</span></span> = <i>b</i>² + <i>c</i>² − <i>bc</i> = (<i>b</i> + <i>c</i>)² − 3<i>bc</i></div><p>由基本不等式 <span class="math"><i>bc</i> ≤ (<span class="frac"><span class="num"><i>b</i> + <i>c</i></span><span class="den">2</span></span>)² = <span class="frac"><span class="num">(<i>b</i> + <i>c</i>)²</span><span class="den">4</span></span></span>（当且仅当 <span class="math"><i>b</i> = <i>c</i></span> 时取等），得：</p><div class="formula-box">4 = (<i>b</i> + <i>c</i>)² − 3<i>bc</i> ≥ (<i>b</i> + <i>c</i>)² − <span class="frac"><span class="num">3</span><span class="den">4</span></span>(<i>b</i> + <i>c</i>)² = <span class="frac"><span class="num">1</span><span class="den">4</span></span>(<i>b</i> + <i>c</i>)²</div><p>解得 <span class="math">(<i>b</i> + <i>c</i>)² ≤ 16</span>，又 <span class="math"><i>b</i> + <i>c</i> > 0</span>，故 <span class="math"><i>b</i> + <i>c</i> ≤ 4</span>（当且仅当 <span class="math"><i>b</i> = <i>c</i> = 2</span>，即等边三角形时取等）。</p><p>因此周长 <span class="math"><i>a</i> + <i>b</i> + <i>c</i> ≤ 2 + 4 = 6</span>。</p>',
              check: '取等条件验证：b=c=2 时满足两边之和大于第三边，构成等边三角形，等号有效！'
            }
          ],
          finalAnswer: '(1) f(x) = 2 sin(2x − π/6)；(2) △ABC 周长的最大值为 6。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：题目限定“锐角三角形”还用基本不等式求周长范围！',
          fix: '<strong>满分对策：</strong>“锐角三角形”必须保证三个角 B、C 都小于 π/2！此时不能直接说 b+c > a，必须用正弦定理化为关于角 B 的三角函数，列出 0 < B < π/2 且 0 < π−A−B < π/2 严格锁定角 B 区间！'
        },
        {
          title: '陷阱 2：给值求角时忘记缩小角的范围，导致多出增根！',
          fix: '<strong>满分对策：</strong>解 sin C = 1/2 一定要检查大边对大角（若 c < a 且 A 为锐角，则 C 必为锐角 π/6，不能取 5π/6）。'
        }
      ],
      quiz: [
        {
          stem: '函数 <span class="math"><i>y</i> = 3 sin <i>x</i> + 4 cos <i>x</i></span> 的最大值为（  ）',
          options: [
            '4',
            '5',
            '7',
            '√7'
          ],
          correct: 1,
          explain: '由辅助角公式，a sin x + b cos x 的最大值为 √(a² + b²) = √(3² + 4²) = 5，选 B。'
        },
        {
          stem: '已知 <span class="math">sin α + cos α = <span class="frac"><span class="num">1</span><span class="den">3</span></span></span>，则 <span class="math">sin 2α</span> 的值为（  ）',
          options: [
            '8/9',
            '−8/9',
            '−4/9',
            '4/9'
          ],
          correct: 1,
          explain: '<strong>知一求二秒杀技巧：</strong>对 sin α + cos α = 1/3 两边平方：<br/>(sin α + cos α)² = sin²α + cos²α + 2 sin α cos α = 1 + sin 2α = 1/9。<br/>解得 sin 2α = 1/9 − 1 = −8/9，选 B。'
        }
      ]
    }
  ];

  window.MathMaster.LessonsPart1 = LESSONS_PART_1;
})();
