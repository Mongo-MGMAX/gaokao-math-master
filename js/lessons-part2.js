(function () {
  window.MathMaster = window.MathMaster || {};

  const LESSONS_PART_2 = [
    {
      id: 7,
      code: '07',
      module: '数列不等式',
      moduleLabel: '模块三：数列与不等式',
      grade: '高一必修一 / 贯穿三年',
      weight: '高考权重 8~12 分',
      title: '基本不等式与“1的代换”最值技巧',
      goal: '吃透“一正二定三相等”的几何意义，熟练运用“1的代换”、凑配法与消元法秒杀高考最值选填题。',
      summary: '直观看到两分项交点即和函数最低点，规范检验等号成立条件，杜绝“取不到等号”失分。',
      previewFormula: '<span class="math"><i>a</i> + <i>b</i> ≥ 2<span class="sqrt"><span class="sqrt-inner"><i>ab</i></span></span> (<i>a</i>, <i>b</i> > 0)</span>',
      visualizer: {
        type: 'inequality',
        subtitle: '拖动 a、b，看橙线 a/x 与绿线 bx 相交的横坐标如何精准对应蓝线总和的最低谷！',
        defaults: { a: 4, b: 1 },
        controls: [
          { key: 'a', label: '反比例系数 a', min: 1, max: 9, step: 0.5 },
          { key: 'b', label: '一次项系数 b', min: 0.5, max: 4, step: 0.5 }
        ],
        presets: [
          { name: '标准 4/x + x (min=4)', params: { a: 4, b: 1 } },
          { name: '对称 1/x + x (min=2)', params: { a: 1, b: 1 } },
          { name: '非对称 9/x + 4x (min=12)', params: { a: 9, b: 4 } }
        ]
      },
      intuition: [
        {
          title: '“一正、二定、三相等”到底在说什么？',
          body: '<strong>一正：</strong>参与放缩的两项都必须严格大于 0（若为负，先提负号）；<strong>二定：</strong>两项相乘（求最小和）或相加（求最大积）必须把变量完全约掉变成常数；<strong>三相等：</strong>两项相等解出的 x 必须落在定义域内，否则最小值根本取不到，必须改用对勾函数单调性求端点值！'
        },
        {
          title: '为什么“1 的代换”百试百灵？',
          body: '题目给你 <span class="math"><i>x</i> + 2<i>y</i> = 1</span>，让你求 <span class="math">1/<i>x</i> + 2/<i>y</i></span> 的最小值：直接硬凑约不掉变量，但乘上 “<span class="math">1</span>”（也就是乘上 <span class="math"><i>x</i> + 2<i>y</i></span>），展开后就会自动冒出 <span class="math">2<i>y</i>/<i>x</i> + 2<i>x</i>/<i>y</i></span> 这一对互为倒数结构，乘积瞬间变成常数 4！'
        }
      ],
      formulas: [
        {
          name: '均值不等式链（四大均值全记牢）',
          expr: '<span class="math"><span class="frac"><span class="num">2</span><span class="den">1/<i>a</i>+1/<i>b</i></span></span> ≤ <span class="sqrt"><span class="sqrt-inner"><i>ab</i></span></span> ≤ <span class="frac"><span class="num"><i>a</i>+<i>b</i></span><span class="den">2</span></span> ≤ <span class="sqrt"><span class="sqrt-inner"><span class="frac"><span class="num"><i>a</i>²+<i>b</i>²</span><span class="den">2</span></span></span></span></span>',
          note: '从左到右：调和平均 ≤ 几何平均 ≤ 算术平均 ≤ 平方平均（a,b>0，a=b 取等）。'
        },
        {
          name: '1 的代换标准模型',
          expr: '<span class="math">若 <i>mx</i>+<i>ny</i>=<i>k</i>，求 <span class="frac"><span class="num"><i>p</i></span><span class="den"><i>x</i></span></span>+<span class="frac"><span class="num"><i>q</i></span><span class="den"><i>y</i></span></span> 最小：乘 <span class="frac"><span class="num"><i>mx</i>+<i>ny</i></span><span class="den"><i>k</i></span></span> 展开</span>',
          note: '切记如果右侧等于 k（不是 1），别忘了整体除以 k！'
        },
        {
          name: '柯西不等式二维速算（选填秒杀）',
          expr: '<span class="math">(<i>a</i>²+<i>b</i>²)(<i>c</i>²+<i>d</i>²) ≥ (<i>ac</i>+<i>bd</i>)²</span>',
          note: '当且仅当 ad = bc 时取等，用它做“1的代换”只需 1 行！'
        }
      ],
      examples: [
        {
          tag: '高频母题',
          score: '标准 10 分拆解',
          question: '已知正实数 <span class="math"><i>x</i>, <i>y</i></span> 满足 <span class="math"><i>x</i> + 2<i>y</i> = 1</span>，求 <span class="math"><span class="frac"><span class="num">1</span><span class="den"><i>x</i></span></span> + <span class="frac"><span class="num">2</span><span class="den"><i>y</i></span></span></span> 的最小值，并求出取到最小值时 <span class="math"><i>x</i>, <i>y</i></span> 的值。',
          decode: '<strong>【审题翻译】</strong>已知“整式和为定值 1”，求“分式和的最小值”——这是“1 的代换”标准信号！千万不能分别对 x+2y 和 1/x+2/y 用两次不等式（两次取等条件常常冲突）！',
          steps: [
            {
              title: '乘上“1”并完整展开，分离出常数项与倒数对',
              points: '踩分点 +3 分',
              why: '思路：把已知条件 x + 2y = 1 乘进目标式，数值不变但能消去变量。',
              work: '<p>因为 <span class="math"><i>x</i> > 0, <i>y</i> > 0</span> 且 <span class="math"><i>x</i> + 2<i>y</i> = 1</span>，所以：</p><div class="formula-box"><span class="frac"><span class="num">1</span><span class="den"><i>x</i></span></span> + <span class="frac"><span class="num">2</span><span class="den"><i>y</i></span></span> = (<span class="frac"><span class="num">1</span><span class="den"><i>x</i></span></span> + <span class="frac"><span class="num">2</span><span class="den"><i>y</i></span></span>)(<i>x</i> + 2<i>y</i>) = 1 + <span class="frac"><span class="num">2<i>y</i></span><span class="den"><i>x</i></span></span> + <span class="frac"><span class="num">2<i>x</i></span><span class="den"><i>y</i></span></span> + 4 = 5 + <span class="frac"><span class="num">2<i>y</i></span><span class="den"><i>x</i></span></span> + <span class="frac"><span class="num">2<i>x</i></span><span class="den"><i>y</i></span></span></div>',
              check: '检查展开 4 项：1/x·x = 1，1/x·2y = 2y/x，2/y·x = 2x/y，2/y·2y = 4，常数和 1+4=5。'
            },
            {
              title: '套用基本不等式（检验“一正、二定”）',
              points: '踩分点 +3 分',
              why: '思路：明确交代两项均为正数，且乘积把 x, y 完全约掉为常数 4。',
              work: '<p>因为 <span class="math"><i>x</i> > 0, <i>y</i> > 0</span>，故 <span class="math"><span class="frac"><span class="num">2<i>y</i></span><span class="den"><i>x</i></span></span> > 0</span> 且 <span class="math"><span class="frac"><span class="num">2<i>x</i></span><span class="den"><i>y</i></span></span> > 0</span>。</p><p>由基本不等式得：</p><div class="formula-box">5 + <span class="frac"><span class="num">2<i>y</i></span><span class="den"><i>x</i></span></span> + <span class="frac"><span class="num">2<i>x</i></span><span class="den"><i>y</i></span></span> ≥ 5 + 2<span class="sqrt"><span class="sqrt-inner"><span class="frac"><span class="num">2<i>y</i></span><span class="den"><i>x</i></span></span> · <span class="frac"><span class="num">2<i>x</i></span><span class="den"><i>y</i></span></span></span></span> = 5 + 2 × 2 = 9</div>',
              check: '注意根号里面是 2×2=4，开根号是 2，再乘外面系数 2 得 4，加上 5 得 9！'
            },
            {
              title: '严密验证“三相等”：解出具体 x, y 值',
              points: '踩分点 +4 分',
              why: '思路：不写取等条件直接扣 2~3 分！必须联立等号条件与已知条件解出正实数解。',
              work: '<p>当且仅当 <span class="math"><span class="frac"><span class="num">2<i>y</i></span><span class="den"><i>x</i></span></span> = <span class="frac"><span class="num">2<i>x</i></span><span class="den"><i>y</i></span></span></span>，即 <span class="math"><i>x</i>² = <i>y</i>²</span>，又 <span class="math"><i>x</i>, <i>y</i> > 0</span>，故 <span class="math"><i>x</i> = <i>y</i></span> 时等号成立。</p><p>联立已知条件 <span class="math"><i>x</i> + 2<i>y</i> = 1</span>，得 <span class="math">3<i>x</i> = 1 ⇒ <i>x</i> = <span class="frac"><span class="num">1</span><span class="den">3</span></span>, <i>y</i> = <span class="frac"><span class="num">1</span><span class="den">3</span></span></span>（均为正实数，满足题意）。</p>',
              check: '代入原式终验：1/(1/3) + 2/(1/3) = 3 + 6 = 9，100% 吻合！'
            }
          ],
          finalAnswer: '最小值为 9，当且仅当 x = 1/3, y = 1/3 时取得。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：忽略“等号取不到”，直接写最小值 2！',
          fix: '<strong>满分对策：</strong>经典反例：求 y = √(x²+4) + 1/√(x²+4) 的最小值！如果盲目套 2√1 = 2 就错惨了，因为等号要求 √(x²+4)=1 无解！由于 t = √(x²+4) ≥ 2，应利用对勾函数 t + 1/t 在 [2, +∞) 递增，最小值在 t=2 处取 5/2！'
        },
        {
          title: '陷阱 2：连续两次使用基本不等式，两次取等条件互相矛盾！',
          fix: '<strong>满分对策：</strong>同一道题多次放缩，必须检验所有等号能否<strong>同时</strong>成立；不能同时成立时，必须合并展开后再用一次不等式。'
        }
      ],
      quiz: [
        {
          stem: '已知 <span class="math"><i>x</i> > 1</span>，则函数 <span class="math"><i>y</i> = <i>x</i> + <span class="frac"><span class="num">4</span><span class="den"><i>x</i> − 1</span></span></span> 的最小值为（  ）',
          options: [
            '4',
            '5',
            '6',
            '3'
          ],
          correct: 1,
          explain: '<strong>凑配法：</strong>把 x 写成 (x − 1) + 1（减 1 补 1）：<br/>y = (x − 1) + 4/(x − 1) + 1。<br/>因 x > 1，故 x − 1 > 0，由基本不等式得 y ≥ 2√4 + 1 = 5。<br/>取等条件：x − 1 = 4/(x − 1) ⇒ x − 1 = 2 ⇒ x = 3（满足 x > 1），选 B。'
        },
        {
          stem: '已知正数 <span class="math"><i>a</i>, <i>b</i></span> 满足 <span class="math"><i>a</i> + <i>b</i> = 2</span>，则 <span class="math"><span class="frac"><span class="num">1</span><span class="den"><i>a</i></span></span> + <span class="frac"><span class="num">4</span><span class="den"><i>b</i></span></span></span> 的最小值为（  ）',
          options: [
            '9',
            '9/2',
            '4',
            '5/2'
          ],
          correct: 1,
          explain: '<strong>注意右端是 2 不是 1！</strong><br/>1/a + 4/b = (1/2)(1/a + 4/b)(a + b) = (1/2)(1 + b/a + 4a/b + 4) = (1/2)(5 + b/a + 4a/b) ≥ (1/2)(5 + 2√4) = 9/2。<br/>当且仅当 b/a = 4a/b 即 b = 2a（a=2/3, b=4/3）时取等，选 B。'
        }
      ]
    },

    {
      id: 8,
      code: '08',
      module: '数列不等式',
      moduleLabel: '模块三：数列与不等式',
      grade: '高二选择性必修二',
      weight: '高考权重 15~17 分',
      title: '等差等比数列、函数观与裂项/错位相减',
      goal: '站在函数高度看通项与前 n 项和，规范拿下“已知 Sₙ 求 aₙ”必检 n=1 步骤，并背熟裂项相消与错位相减零失误模板。',
      summary: '在离散点图中洞察 Sₙ 的二次函数本质，掌握数列解答题两大核心求和满分板书。',
      previewFormula: '<span class="math"><i>a<sub>n</sub></i> = <i>S<sub>n</sub></i> − <i>S</i><sub><i>n</i>−1</sub> (<i>n</i> ≥ 2)，<i>S<sub>n</sub></i> = <span class="frac"><span class="num"><i>d</i></span><span class="den">2</span></span><i>n</i>² + (<i>a</i>₁ − <span class="frac"><span class="num"><i>d</i></span><span class="den">2</span></span>)<i>n</i></span>',
      visualizer: {
        type: 'sequence',
        subtitle: '拖动首项 a₁ 与公差 d，观察蓝点 Sₙ（抛物线）的最高点正好对齐绿点 aₙ 穿过 x 轴的位置！',
        defaults: { a1: 11, d: -2 },
        controls: [
          { key: 'a1', label: '首项 a₁', min: -12, max: 15, step: 1 },
          { key: 'd', label: '公差 d', min: -4, max: 4, step: 0.5 }
        ],
        presets: [
          { name: '首正公差负 (a₁=11, d=-2)', params: { a1: 11, d: -2 } },
          { name: '首负公差正 (a₁=-9, d=2)', params: { a1: -9, d: 2 } },
          { name: '严格递增 (a₁=1, d=2)', params: { a1: 1, d: 2 } }
        ]
      },
      intuition: [
        {
          title: '数列就是定义在正整数 ℕ* 上的特殊函数',
          body: '等差数列的通项 <span class="math"><i>a<sub>n</sub></i> = <i>dn</i> + (<i>a</i>₁−<i>d</i>)</span> 是<strong>直线上的离散点</strong>；前 n 项和 <span class="math"><i>S<sub>n</sub></i> = (<i>d</i>/2)<i>n</i>² + (<i>a</i>₁−<i>d</i>/2)<i>n</i></span> 是<strong>必过原点 (0,0) 的抛物线离散点</strong>！如果题目给你 <span class="math"><i>S<sub>n</sub></i> = <i>n</i>² + 2<i>n</i> + 1</span>（多了个常数项 +1），立刻警觉：从第 2 项起是等差，但第 1 项是“离群点”，必须分段写！'
        },
        {
          title: '看到分母是两项乘积想到“裂项相消”，看到“等差×等比”想到“错位相减”',
          body: '高考数列求和两大王牌：① <span class="math">1 / [(2<i>n</i>+1)(2<i>n</i>+3)]</span> 这类分母为等差相邻两项之积，裂成两分式之差，中间项多米诺骨牌式全部抵消，只剩头尾！② <span class="math">(2<i>n</i>+1)·2<sup><i>n</i></sup></span> 这种“等差 × 等比”，整式乘公比 <span class="math"><i>q</i></span> 错开一位相减，瞬间变成等比数列求和！'
        }
      ],
      formulas: [
        {
          name: '已知 Sₙ 求 aₙ 铁律（必分两步 + 必检验）',
          expr: '<span class="math"><i>n</i>=1 时 <i>a</i>₁ = <i>S</i>₁；<i>n</i>≥2 时 <i>a<sub>n</sub></i> = <i>S<sub>n</sub></i> − <i>S</i><sub><i>n</i>−1</sub>；最后验 <i>n</i>=1 是否符合！</span>',
          note: '不写“当 n ≥ 2 时”或漏检 n=1，高考阅卷直接扣 2 分！'
        },
        {
          name: '等差/等比中项与下标和性质',
          expr: '<span class="math">若 <i>m</i>+<i>n</i>=<i>p</i>+<i>q</i>：等差 <i>a<sub>m</sub></i>+<i>a<sub>n</sub></i>=<i>a<sub>p</sub></i>+<i>a<sub>q</sub></i>；等比 <i>a<sub>m</sub></i>·<i>a<sub>n</sub></i>=<i>a<sub>p</sub></i>·<i>a<sub>q</sub></i></span>',
          note: '选填题见到 a₃+a₇=10 求 S₉，秒用 S₉ = 9·a₅ = 9×5 = 45！'
        },
        {
          name: '高频裂项公式（带系数校准）',
          expr: '<span class="math"><span class="frac"><span class="num">1</span><span class="den">(<i>an</i>+<i>b</i>)(<i>an</i>+<i>b</i>+<i>d</i>)</span></span> = <span class="frac"><span class="num">1</span><span class="den"><i>d</i></span></span>(<span class="frac"><span class="num">1</span><span class="den"><i>an</i>+<i>b</i></span></span> − <span class="frac"><span class="num">1</span><span class="den"><i>an</i>+<i>b</i>+<i>d</i></span></span>)</span>',
          note: '裂完必须通分心算分子，差几倍就在前面乘“几分之一”！'
        },
        {
          name: '等比求和公式（别忘讨论 q = 1！）',
          expr: '<span class="math"><i>S<sub>n</sub></i> = <i>na</i>₁ (<i>q</i>=1)；<i>S<sub>n</sub></i> = <span class="frac"><span class="num"><i>a</i>₁(1−<i>q<sup>n</sup></i>)</span><span class="den">1−<i>q</i></span></span> (<i>q</i>≠1)</span>',
          note: '含参公比 q 求和，第一步先讨论 q=1！'
        }
      ],
      examples: [
        {
          tag: '高考数列解答母题',
          score: '标准 12 分零失误板书',
          question: '已知数列 <span class="math">{<i>a<sub>n</sub></i>}</span> 的前 <span class="math"><i>n</i></span> 项和 <span class="math"><i>S<sub>n</sub></i> = <i>n</i>² + 2<i>n</i></span>。<br/>(1) 求数列 <span class="math">{<i>a<sub>n</sub></i>}</span> 的通项公式；<br/>(2) 设 <span class="math"><i>b<sub>n</sub></i> = <span class="frac"><span class="num">1</span><span class="den"><i>a<sub>n</sub></i> · <i>a</i><sub><i>n</i>+1</sub></span></span></span>，求数列 <span class="math">{<i>b<sub>n</sub></i>}</span> 的前 <span class="math"><i>n</i></span> 项和 <span class="math"><i>T<sub>n</sub></i></span>。',
          decode: '<strong>【审题翻译】</strong>第(1)问走“已知 Sₙ 求 aₙ”三步标准程序；第(2)问分母是相邻两项等差乘积，标准裂项相消！最后一步一定要用 <span class="math"><i>n</i>=1</span> 和 <span class="math"><i>n</i>=2</span> 验算 <span class="math"><i>T<sub>n</sub></i></span>，保证 12 分一分不丢！',
          steps: [
            {
              title: '第(1)问：先算 n=1，再算 n≥2，最后检验合并',
              points: '踩分点 +5 分',
              why: '思路：严格按“n=1 → n≥2 作差 → 验 n=1”三段式书写，滴水不漏。',
              work: '<p><strong>① 当 <span class="math"><i>n</i> = 1</span> 时：</strong><span class="math"><i>a</i>₁ = <i>S</i>₁ = 1² + 2 × 1 = 3</span>。</p><p><strong>② 当 <span class="math"><i>n</i> ≥ 2</span> 时：</strong></p><div class="formula-box"><i>a<sub>n</sub></i> = <i>S<sub>n</sub></i> − <i>S</i><sub><i>n</i>−1</sub> = (<i>n</i>² + 2<i>n</i>) − [(<i>n</i> − 1)² + 2(<i>n</i> − 1)]<br/>= (<i>n</i>² + 2<i>n</i>) − (<i>n</i>² − 2<i>n</i> + 1 + 2<i>n</i> − 2) = 2<i>n</i> + 1</div><p><strong>③ 检验 <span class="math"><i>n</i> = 1</span>：</strong>将 <span class="math"><i>n</i> = 1</span> 代入 <span class="math">2<i>n</i> + 1</span>，得 <span class="math">2×1 + 1 = 3 = <i>a</i>₁</span>，符合上式！</p><p>故通项公式为 <span class="math"><i>a<sub>n</sub></i> = 2<i>n</i> + 1 (<i>n</i> ∈ ℕ*)</span>。</p>',
              check: '去括号时极其注意负号：(n²+2n)-(n²-1) = 2n+1，千万别把 -(-1) 算成 -1！'
            },
            {
              title: '第(2)问核心：写出 bₙ 并校准裂项系数 1/2',
              points: '踩分点 +3 分',
              why: '思路：两分母相差 (2n+3) − (2n+1) = 2，所以裂开后必须乘以 1/2 才能与原式相等！',
              work: '<p>由(1)知 <span class="math"><i>a<sub>n</sub></i> = 2<i>n</i> + 1</span>，则 <span class="math"><i>a</i><sub><i>n</i>+1</sub> = 2(<i>n</i>+1) + 1 = 2<i>n</i> + 3</span>，因此：</p><div class="formula-box"><i>b<sub>n</sub></i> = <span class="frac"><span class="num">1</span><span class="den">(2<i>n</i> + 1)(2<i>n</i> + 3)</span></span> = <span class="frac"><span class="num">1</span><span class="den">2</span></span>(<span class="frac"><span class="num">1</span><span class="den">2<i>n</i> + 1</span></span> − <span class="frac"><span class="num">1</span><span class="den">2<i>n</i> + 3</span></span>)</div>',
              check: '逆向通分检验：1/(2n+1) - 1/(2n+3) = 2/[(2n+1)(2n+3)]，乘 1/2 正好还原！'
            },
            {
              title: '展开相消、化简并代入 n=1, 2 终极验算',
              points: '踩分点 +4 分',
              why: '思路：把前两项和最后一项写出来，清晰展现抵消过程，再通分成最简分式。',
              work: '<p>于是前 <span class="math"><i>n</i></span> 项和：</p><div class="formula-box"><i>T<sub>n</sub></i> = <i>b</i>₁ + <i>b</i>₂ + … + <i>b<sub>n</sub></i><br/>= <span class="frac"><span class="num">1</span><span class="den">2</span></span>[(<span class="frac"><span class="num">1</span><span class="den">3</span></span> − <span class="frac"><span class="num">1</span><span class="den">5</span></span>) + (<span class="frac"><span class="num">1</span><span class="den">5</span></span> − <span class="frac"><span class="num">1</span><span class="den">7</span></span>) + … + (<span class="frac"><span class="num">1</span><span class="den">2<i>n</i> + 1</span></span> − <span class="frac"><span class="num">1</span><span class="den">2<i>n</i> + 3</span></span>)]<br/>= <span class="frac"><span class="num">1</span><span class="den">2</span></span>(<span class="frac"><span class="num">1</span><span class="den">3</span></span> − <span class="frac"><span class="num">1</span><span class="den">2<i>n</i> + 3</span></span>) = <span class="frac"><span class="num">1</span><span class="den">2</span></span> · <span class="frac"><span class="num">2<i>n</i></span><span class="den">3(2<i>n</i> + 3)</span></span> = <span class="frac"><span class="num"><i>n</i></span><span class="den">6<i>n</i> + 9</span></span></div>',
              check: '满分必做验算：n=1 时 T₁=1/15=b₁；n=2 时 T₂=2/21，而 b₁+b₂=1/15+1/35=10/105=2/21，绝对正确！'
            }
          ],
          finalAnswer: '(1) aₙ = 2n + 1；(2) Tₙ = n / (6n + 9)。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：错位相减法最后一项漏变号，或者等比求和项数数错！',
          fix: '<strong>满分对策：</strong>所有数列求和（尤其是错位相减）算完后，<strong>花 15 秒把 n=1 和 n=2 代回最终表达式与 b₁、b₁+b₂ 核对</strong>！只要 n=1、n=2 全对，99.9% 没算错！'
        },
        {
          title: '陷阱 2：裂项遇到隔项相消（如 1/[n(n+2)]），只留头尾各 1 项！',
          fix: '<strong>满分对策：</strong>多写前 3 项和最后 2 项！对称规律：前面剩几项，后面就一定剩几项（隔一项相消会剩前 2 项和后 2 项）。'
        }
      ],
      quiz: [
        {
          stem: '若数列 <span class="math">{<i>a<sub>n</sub></i>}</span> 的前 <span class="math"><i>n</i></span> 项和 <span class="math"><i>S<sub>n</sub></i> = <i>n</i>² + 1</span>，则 <span class="math"><i>a</i>₁ + <i>a</i>₃</span> 等于（  ）',
          options: [
            '6',
            '7',
            '8',
            '11'
          ],
          correct: 1,
          explain: '<strong>警惕常数项 +1！</strong><br/>a₁ = S₁ = 1² + 1 = 2；<br/>a₃ = S₃ − S₂ = (3² + 1) − (2² + 1) = 10 − 5 = 5。<br/>所以 a₁ + a₃ = 2 + 5 = 7，选 B！（如果盲目用 2n−1 算 a₁=1 就会错选 6！）'
        },
        {
          stem: '等差数列 <span class="math">{<i>a<sub>n</sub></i>}</span> 中，<span class="math"><i>a</i>₁ = 11</span>，公差 <span class="math"><i>d</i> = −2</span>，则其前 <span class="math"><i>n</i></span> 项和 <span class="math"><i>S<sub>n</sub></i></span> 取得最大值时 <span class="math"><i>n</i></span> 为（  ）',
          options: [
            '5',
            '6',
            '7',
            '5 或 6'
          ],
          correct: 1,
          explain: '通项 aₙ = 11 + (n − 1)(−2) = 13 − 2n。令 aₙ ≥ 0 得 n ≤ 6.5。因为 a₆ = 1 > 0，a₇ = −1 < 0，加到第 6 项达到唯一峰值，故 n = 6，选 B。'
        }
      ]
    },

    {
      id: 9,
      code: '09',
      module: '解析与导数',
      moduleLabel: '模块四：解析几何与导数压轴',
      grade: '高二选择性必修一',
      weight: '高考权重 10~15 分',
      title: '直线与圆的位置关系与几何法秒杀',
      goal: '建立“遇圆必优先用几何法”的条件反射，彻底根治求切线时“漏掉斜率不存在直线 x = x₀”的顽疾。',
      summary: '用圆心距 d 与半径 r 实时判定相交/相切/相离，用垂径定理秒算弦长与双切线方程。',
      previewFormula: '<span class="math"><i>d</i> = <span class="frac"><span class="num">|<i>Ax</i>₀ + <i>By</i>₀ + <i>C</i>|</span><span class="den"><span class="sqrt"><span class="sqrt-inner"><i>A</i>² + <i>B</i>²</span></span></span></span>，|<i>AB</i>| = 2<span class="sqrt"><span class="sqrt-inner"><i>r</i>² − <i>d</i>²</span></span></span>',
      visualizer: {
        type: 'circle_line',
        subtitle: '拖动直线的斜率 k、截距 m 或圆心位置，直观查看红色圆心距 d 与半径 r、橙色弦长 AB 的变化',
        defaults: { cx: 1, cy: 2, r: 2, k: 1, m: 3 },
        controls: [
          { key: 'cx', label: '圆心横坐标 a', min: -3, max: 3, step: 0.5 },
          { key: 'cy', label: '圆心纵坐标 b', min: -2.5, max: 2.5, step: 0.5 },
          { key: 'r', label: '圆半径 r', min: 1, max: 3.5, step: 0.25 },
          { key: 'k', label: '直线斜率 k', min: -3, max: 3, step: 0.25 },
          { key: 'm', label: '直线截距 m', min: -4, max: 5, step: 0.25 }
        ],
        presets: [
          { name: '母题相交 (d=√2, |AB|=2√2)', params: { cx: 1, cy: 2, r: 2, k: 1, m: 3 } },
          { name: '恰好相切 (d = r)', params: { cx: 0, cy: 0, r: 2, k: 0, m: 2 } },
          { name: '相离状态 (d > r)', params: { cx: 1, cy: 1, r: 1.5, k: -1, m: 4.5 } }
        ]
      },
      intuition: [
        {
          title: '直线与圆，千万别傻傻联立一元二次方程！',
          body: '椭圆和双曲线没办法才联立韦达定理，但<strong>圆具有完美对称性</strong>！判断直线和圆的位置关系、求切线、求弦长，全都能浓缩成一个直角三角形：斜边是半径 <span class="math"><i>r</i></span>，一条直角边是圆心到直线距离 <span class="math"><i>d</i></span>，另一条直角边是半弦长 <span class="math">|<i>AB</i>|/2</span>！'
        },
        {
          title: '过圆外一点作切线，永远有 2 条！如果只算出 1 个 k，另一条必是竖直线！',
          body: '点斜式 <span class="math"><i>y</i> − <i>y</i>₀ = <i>k</i>(<i>x</i> − <i>x</i>₀)</span> 天生表示不了垂直于 x 轴的直线 <span class="math"><i>x</i> = <i>x</i>₀</span>。如果你算出来的一元二次方程把 <span class="math"><i>k</i>²</span> 恰好消掉了，只剩 1 个 <span class="math"><i>k</i></span>，千万别疑惑——第二条切线就是被点斜式漏掉的 <span class="math"><i>x</i> = <i>x</i>₀</span>！'
        }
      ],
      formulas: [
        {
          name: '点到直线距离公式（必须先化一般式）',
          expr: '<span class="math"><i>d</i> = <span class="frac"><span class="num">|<i>Ax</i>₀ + <i>By</i>₀ + <i>C</i>|</span><span class="den"><span class="sqrt"><span class="sqrt-inner"><i>A</i>² + <i>B</i>²</span></span></span></span></span>',
          note: '使用前一定把 y = kx + m 化成 kx − y + m = 0，避免 C 的符号弄反！'
        },
        {
          name: '垂径定理求弦长',
          expr: '<span class="math">|<i>AB</i>| = 2<span class="sqrt"><span class="sqrt-inner"><i>r</i>² − <i>d</i>²</span></span></span>',
          note: '当过圆内一定点 M 作弦时：最长弦是过 M 的直径 2r，最短弦是垂直于 CM 的弦！'
        },
        {
          name: '过圆上一点的切线秒杀公式',
          expr: '<span class="math">圆 (<i>x</i>−<i>a</i>)²+(<i>y</i>−<i>b</i>)²=<i>r</i>² 上点 (<i>x</i>₀,<i>y</i>₀) 处切线：(<i>x</i>₀−<i>a</i>)(<i>x</i>−<i>a</i>)+(<i>y</i>₀−<i>b</i>)(<i>y</i>−<i>b</i>)=<i>r</i>²</span>',
          note: '记住“留一换一”规律，前提是点必须真在圆上！'
        }
      ],
      examples: [
        {
          tag: '易错母题',
          score: '标准 12 分全步骤',
          question: '已知圆 <span class="math"><i>C</i>: (<i>x</i> − 1)² + (<i>y</i> − 2)² = 4</span> 及圆外一点 <span class="math"><i>P</i>(3, 5)</span>。<br/>(1) 求过点 <span class="math"><i>P</i></span> 且与圆 <span class="math"><i>C</i></span> 相切的直线方程；<br/>(2) 若直线 <span class="math"><i>l</i>: <i>x</i> − <i>y</i> + 3 = 0</span> 与圆 <span class="math"><i>C</i></span> 交于 <span class="math"><i>A</i>, <i>B</i></span> 两点，求弦长 <span class="math">|<i>AB</i>|</span>。',
          decode: '<strong>【审题翻译】</strong>圆心 <span class="math"><i>C</i>(1, 2)</span>，半径 <span class="math"><i>r</i> = 2</span>。第(1)问点 <span class="math"><i>P</i></span> 在圆外必有两条切线，<strong>第一步务必先讨论斜率不存在</strong>；第(2)问直接算圆心距 <span class="math"><i>d</i></span> 套垂径定理！',
          steps: [
            {
              title: '第(1)问前奏：读出圆心半径，并先讨论斜率不存在！',
              points: '踩分点 +3 分',
              why: '思路：把斜率不存在写在最前面，阅卷老师立刻知道你基本功扎实，绝不会漏解！',
              work: '<p>圆 <span class="math"><i>C</i></span> 的圆心为 <span class="math"><i>C</i>(1, 2)</span>，半径 <span class="math"><i>r</i> = 2</span>。</p><p><strong>① 当切线斜率不存在时：</strong>过点 <span class="math"><i>P</i>(3, 5)</span> 的竖直直线为 <span class="math"><i>x</i> = 3</span>。</p><p>圆心 <span class="math"><i>C</i>(1, 2)</span> 到直线 <span class="math"><i>x</i> = 3</span> 的距离 <span class="math"><i>d</i> = |3 − 1| = 2 = <i>r</i></span>，满足相切条件！故 <span class="math"><i>x</i> = 3</span> 是一条切线。</p>',
              check: '若漏掉此步，只答出下面那条斜切线，直接扣 4 分！'
            },
            {
              title: '第(1)问核心：设点斜式，用 d = r 列方程求斜率 k',
              points: '踩分点 +5 分',
              why: '思路：先化成一般式 kx − y + 5 − 3k = 0，再用 d = r 平方解出 k。',
              work: '<p><strong>② 当切线斜率存在时：</strong>设切线方程为 <span class="math"><i>y</i> − 5 = <i>k</i>(<i>x</i> − 3)</span>，整理为一般式：</p><div class="formula-box"><i>kx</i> − <i>y</i> + 5 − 3<i>k</i> = 0</div><p>由圆心 <span class="math"><i>C</i>(1, 2)</span> 到该直线的距离等于半径 2，得：</p><div class="formula-box"><i>d</i> = <span class="frac"><span class="num">|<i>k</i> · 1 − 2 + 5 − 3<i>k</i>|</span><span class="den"><span class="sqrt"><span class="sqrt-inner"><i>k</i>² + 1</span></span></span></span> = <span class="frac"><span class="num">|3 − 2<i>k</i>|</span><span class="den"><span class="sqrt"><span class="sqrt-inner"><i>k</i>² + 1</span></span></span></span> = 2</div><p>两边平方去分母与绝对值：<span class="math">(3 − 2<i>k</i>)² = 4(<i>k</i>² + 1) ⇒ 9 − 12<i>k</i> + 4<i>k</i>² = 4<i>k</i>² + 4 ⇒ 12<i>k</i> = 5 ⇒ <i>k</i> = <span class="frac"><span class="num">5</span><span class="den">12</span></span></span>。</p><p>代回整理得：<span class="math">5<i>x</i> − 12<i>y</i> + 45 = 0</span>。</p>',
              check: '双重检验：① 过 P(3,5)：5×3−12×5+45=0 ✓；② 圆心距：|5−24+45|/13 = 26/13 = 2 = r ✓！'
            },
            {
              title: '第(2)问：几何法算 d 并套用垂径定理求弦长',
              points: '踩分点 +4 分',
              why: '思路：3 行搞定弦长，无需联立方程！',
              work: '<p>圆心 <span class="math"><i>C</i>(1, 2)</span> 到直线 <span class="math"><i>l</i>: <i>x</i> − <i>y</i> + 3 = 0</span> 的距离为：</p><div class="formula-box"><i>d</i> = <span class="frac"><span class="num">|1 − 2 + 3|</span><span class="den"><span class="sqrt"><span class="sqrt-inner">1² + (−1)²</span></span></span></span> = <span class="frac"><span class="num">2</span><span class="den"><span class="sqrt"><span class="sqrt-inner">2</span></span></span></span> = <span class="sqrt"><span class="sqrt-inner">2</span></span> < 2</div><p>由垂径定理得弦长：<span class="math">|<i>AB</i>| = 2<span class="sqrt"><span class="sqrt-inner"><i>r</i>² − <i>d</i>²</span></span> = 2<span class="sqrt"><span class="sqrt-inner">4 − 2</span></span> = 2<span class="sqrt"><span class="sqrt-inner">2</span></span></span>。</p>',
              check: '注意核对上方可视化画布第一预设：d=1.414，|AB|=2.828=2√2，丝毫不差！'
            }
          ],
          finalAnswer: '(1) 切线方程为 x = 3 或 5x − 12y + 45 = 0；(2) |AB| = 2√2。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：方程 x²+y²+Dx+Ey+F=0 直接当成圆，没检验 D²+E²−4F > 0！',
          fix: '<strong>满分对策：</strong>看到一般式圆方程含参数，第一时间配成标准式，要求右边半径平方严格大于 0！'
        },
        {
          title: '陷阱 2：求圆心距忘记加绝对值，或漏乘 2 把半弦长当整弦长！',
          fix: '<strong>满分对策：</strong>弦长公式永远记住前面有个大大的 <strong>2</strong>：|AB| = <strong>2</strong>√(r²−d²)。'
        }
      ],
      quiz: [
        {
          stem: '直线 <span class="math">3<i>x</i> + 4<i>y</i> − 5 = 0</span> 被圆 <span class="math"><i>x</i>² + <i>y</i>² = 4</span> 截得的弦长为（  ）',
          options: [
            '√3',
            '2√3',
            '3',
            '2√2'
          ],
          correct: 1,
          explain: '圆心 (0, 0)，半径 r = 2。圆心到直线距离 d = |−5| / √(3²+4²) = 5/5 = 1。由垂径定理，弦长 |AB| = 2√(r² − d²) = 2√(4 − 1) = 2√3，选 B。'
        },
        {
          stem: '过点 <span class="math"><i>P</i>(2, 1)</span> 作圆 <span class="math"><i>x</i>² + <i>y</i>² = 4</span> 的切线，切线条数及其中一条竖直切线方程分别是（  ）',
          options: [
            '1 条，x = 2',
            '2 条，x = 2',
            '2 条，y = 1',
            '1 条，y = 2'
          ],
          correct: 1,
          explain: '因为 2² + 1² = 5 > 4，点 P 在圆外，必有 2 条切线。检验竖直直线 x = 2，圆心 (0,0) 到 x = 2 距离为 2 = r，恰好相切！选 B。'
        }
      ]
    },

    {
      id: 10,
      code: '10',
      module: '解析与导数',
      moduleLabel: '模块四：解析几何与导数压轴',
      grade: '高二选择性必修一',
      weight: '高考权重 17~22 分',
      title: '圆锥曲线（椭圆与双曲线）定义与离心率',
      goal: '牢牢把握椭圆与双曲线的第一定义及焦点三角形余弦定理，攻克高考必考离心率模型与联立韦达定理核心套路。',
      summary: '直观拖动曲线上动点验证 |PF₁|±|PF₂|=2a，掌握焦点三角形求离心率 e 的标准满分流。',
      previewFormula: '<span class="math"><span class="frac"><span class="num"><i>x</i>²</span><span class="den"><i>a</i>²</span></span> ± <span class="frac"><span class="num"><i>y</i>²</span><span class="den"><i>b</i>²</span></span> = 1，<i>e</i> = <span class="frac"><span class="num"><i>c</i></span><span class="den"><i>a</i></span></span></span>',
      visualizer: {
        type: 'conic',
        subtitle: '切换椭圆/双曲线并拖动动点角度，亲眼验证不管 P 点跑到哪，两条焦半径的和（或差）始终精确等于 2a！',
        defaults: { type: 0, a: 4, b: 2.6, angle: 50 },
        controls: [
          { key: 'type', label: '曲线类型（0: 椭圆，1: 双曲线）', min: 0, max: 1, step: 1 },
          { key: 'a', label: '半实轴 / 半长轴 a', min: 1.5, max: 5, step: 0.25 },
          { key: 'b', label: '半虚轴 / 半短轴 b', min: 1, max: 4, step: 0.25 },
          { key: 'angle', label: '动点 P 位置滑动', min: 10, max: 350, step: 5 }
        ],
        presets: [
          { name: '标准椭圆 (a=4, b=2.6)', params: { type: 0, a: 4, b: 2.6, angle: 55 } },
          { name: '偏扁椭圆 (e 接近 1)', params: { type: 0, a: 4.5, b: 1.5, angle: 40 } },
          { name: '标准双曲线 (a=2, b=2.24)', params: { type: 1, a: 2, b: 2.24, angle: 230 } }
        ]
      },
      intuition: [
        {
          title: '椭圆与双曲线只差一个符号，a, b, c 的勾股关系千万别背反！',
          body: '记住一个画面就永不混淆：<strong>椭圆里谁最大？长半轴 a 最大</strong>（所以 <span class="math"><i>a</i>² = <i>b</i>² + <i>c</i>²</span>，<span class="math">0 < <i>e</i> = <i>c</i>/<i>a</i> < 1</span>）；<strong>双曲线里谁最大？半焦距 c 最大</strong>（因为焦点包在两支里面，比顶点更远，所以 <span class="math"><i>c</i>² = <i>a</i>² + <i>b</i>²</span>，<span class="math"><i>e</i> = <i>c</i>/<i>a</i> > 1</span>）！'
        },
        {
          title: '求离心率 e 的万能心法：把所有几何关系翻译成 a、c 的齐次方程',
          body: '题目给焦半径比例、焦点三角形张角、或渐近线夹角时，第一步永远是<strong>回归第一定义（|PF₁|±|PF₂|=2a）</strong>，把焦半径全部用字母 <span class="math"><i>m</i></span> 或 <span class="math"><i>a</i></span> 表达，第二步在焦点三角形 <span class="math">△<i>PF</i>₁<i>F</i>₂</span> 中列<strong>余弦定理或勾股定理</strong>，消去参数即得 <span class="math"><i>e</i> = <i>c</i>/<i>a</i></span>！'
        }
      ],
      formulas: [
        {
          name: '椭圆与双曲线核心关系对比',
          expr: '<span class="math">椭圆：<i>c</i>²=<i>a</i>²−<i>b</i>²，<i>e</i>=<span class="sqrt"><span class="sqrt-inner">1−<i>b</i>²/<i>a</i>²</span></span>；双曲线：<i>c</i>²=<i>a</i>²+<i>b</i>²，<i>e</i>=<span class="sqrt"><span class="sqrt-inner">1+<i>b</i>²/<i>a</i>²</span></span></span>',
          note: '双曲线渐近线斜率 k = ±b/a（焦点在 x 轴），直接由 e = √(1+k²) 与离心率互推！'
        },
        {
          name: '焦点三角形面积公式（二级结论秒杀）',
          expr: '<span class="math">椭圆：<i>S</i> = <i>b</i>² tan(<span class="frac"><span class="num">θ</span><span class="den">2</span></span>)；双曲线：<i>S</i> = <span class="frac"><span class="num"><i>b</i>²</span><span class="den">tan(θ/2)</span></span></span>',
          note: 'θ 为 ∠F₁PF₂。当 P 在椭圆短轴顶点时，张角 θ 最大、面积最大！'
        },
        {
          name: '解析大题“设而不求”联立七步流',
          expr: '<span class="math">①设线(优先 <i>x</i>=<i>my</i>+<i>t</i> 避讨论) → ②联立消元 → ③判 Δ>0 → ④写韦达 → ⑤翻译几何条件 → ⑥代韦达化简 → ⑦验范围</span>',
          note: '横截距已知时设 x = my + t（可涵盖斜率不存在的竖直线，只需额外检水平线 y=y₀），能省一半计算量！'
        }
      ],
      examples: [
        {
          tag: '高考高频母题',
          score: '标准 10 分拆解',
          question: '已知椭圆 <span class="math"><i>C</i>: <span class="frac"><span class="num"><i>x</i>²</span><span class="den"><i>a</i>²</span></span> + <span class="frac"><span class="num"><i>y</i>²</span><span class="den"><i>b</i>²</span></span> = 1 (<i>a</i> > <i>b</i> > 0)</span> 的左、右焦点分别为 <span class="math"><i>F</i>₁, <i>F</i>₂</span>，点 <span class="math"><i>P</i></span> 在椭圆上，且满足 <span class="math">∠<i>F</i>₁<i>PF</i>₂ = 60°</span>，<span class="math">|<i>PF</i>₁| = 2|<i>PF</i>₂|</span>，求椭圆 <span class="math"><i>C</i></span> 的离心率 <span class="math"><i>e</i></span>。',
          decode: '<strong>【审题翻译】</strong>“焦点三角形 + 两焦半径比例 + 夹角”三要素齐全！立刻套用：设 <span class="math">|<i>PF</i>₂| = <i>m</i></span> → 用第一定义算 <span class="math">2<i>a</i></span> → 用余弦定理算 <span class="math">2<i>c</i></span> → 两式相除秒出 <span class="math"><i>e</i></span>！',
          steps: [
            {
              title: '设焦半径并套用椭圆第一定义，表示出 2a',
              points: '踩分点 +3 分',
              why: '思路：引入辅助元 m，把 |PF₁|、|PF₂| 和 2a 全统一到同一个字母 m 上！',
              work: '<p>设 <span class="math">|<i>PF</i>₂| = <i>m</i> (<i>m</i> > 0)</span>，由题设 <span class="math">|<i>PF</i>₁| = 2|<i>PF</i>₂|</span>，得 <span class="math">|<i>PF</i>₁| = 2<i>m</i></span>。</p><p>由椭圆第一定义 <span class="math">|<i>PF</i>₁| + |<i>PF</i>₂| = 2<i>a</i></span>，得：</p><div class="formula-box">2<i>a</i> = 2<i>m</i> + <i>m</i> = 3<i>m</i></div>',
              check: '若本题换成双曲线且 P 在右支，则改为 2a = |PF₁| − |PF₂| = m！'
            },
            {
              title: '在焦点三角形 △F₁PF₂ 中使用余弦定理，表示出 2c',
              points: '踩分点 +5 分',
              why: '思路：三角形三边分别是 2m、m 和 2c，夹角 60° 已知，余弦定理一步到位。',
              work: '<p>在 <span class="math">△<i>F</i>₁<i>PF</i>₂</span> 中，<span class="math">|<i>F</i>₁<i>F</i>₂| = 2<i>c</i></span>，<span class="math">∠<i>F</i>₁<i>PF</i>₂ = 60°</span>，由余弦定理：</p><div class="formula-box">(2<i>c</i>)² = |<i>PF</i>₁|² + |<i>PF</i>₂|² − 2|<i>PF</i>₁||<i>PF</i>₂| cos 60°<br/>= (2<i>m</i>)² + <i>m</i>² − 2(2<i>m</i>)(<i>m</i>) · <span class="frac"><span class="num">1</span><span class="den">2</span></span> = 4<i>m</i>² + <i>m</i>² − 2<i>m</i>² = 3<i>m</i>²</div><p>开方（因 <span class="math"><i>c</i> > 0, <i>m</i> > 0</span>）得：<span class="math">2<i>c</i> = <span class="sqrt"><span class="sqrt-inner">3</span></span><i>m</i></span>。</p>',
              check: '核对 cos 60° = 1/2，4 + 1 − 2 = 3，没错！'
            },
            {
              title: '比值消元求离心率 e，并检验合理区间',
              points: '踩分点 +2 分',
              why: '思路：直接用 (2c)/(2a) 求 e，省去分子分母反复除以 2。',
              work: '<p>因此椭圆的离心率为：</p><div class="formula-box"><i>e</i> = <span class="frac"><span class="num"><i>c</i></span><span class="den"><i>a</i></span></span> = <span class="frac"><span class="num">2<i>c</i></span><span class="den">2<i>a</i></span></span> = <span class="frac"><span class="num"><span class="sqrt"><span class="sqrt-inner">3</span></span><i>m</i></span><span class="den">3<i>m</i></span></span> = <span class="frac"><span class="num"><span class="sqrt"><span class="sqrt-inner">3</span></span></span><span class="den">3</span></span></div>',
              check: '范围检验：√3/3 ≈ 0.577 ∈ (0, 1)，符合椭圆离心率要求！'
            }
          ],
          finalAnswer: '椭圆 C 的离心率 e = √3 / 3。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：没看清焦点在 x 轴还是 y 轴！',
          fix: '<strong>满分对策：</strong>椭圆看“分母谁大，焦点就在谁的轴上”；双曲线看“谁的系数是正的，焦点就在谁的轴上”！焦点在 y 轴时双曲线渐近线是 y = ±(a/b)x，不是 b/a！'
        },
        {
          title: '陷阱 2：解析几何联立大题忘记写 “Δ > 0”！',
          fix: '<strong>满分对策：</strong>只要用直线与圆锥曲线联立求交点范围，<strong>Δ > 0 必占 1~2 分</strong>，哪怕后面算对了，漏写 Δ > 0 也会被扣步骤分！'
        }
      ],
      quiz: [
        {
          stem: '已知双曲线方程为 <span class="math"><span class="frac"><span class="num"><i>x</i>²</span><span class="den">4</span></span> − <span class="frac"><span class="num"><i>y</i>²</span><span class="den">5</span></span> = 1</span>，则其渐近线方程和离心率分别为（  ）',
          options: [
            'y = ±(√5/2)x，e = 3/2',
            'y = ±(2/√5)x，e = 3/2',
            'y = ±(√5/2)x，e = √5/2',
            'y = ±(5/4)x，e = 3/2'
          ],
          correct: 0,
          explain: '焦点在 x 轴，a² = 4 ⇒ a = 2，b² = 5 ⇒ b = √5，c = √(a²+b²) = √9 = 3。令右边 1 换为 0 得渐近线 y = ±(b/a)x = ±(√5/2)x；离心率 e = c/a = 3/2，选 A。'
        },
        {
          stem: '已知椭圆 <span class="math"><span class="frac"><span class="num"><i>x</i>²</span><span class="den">9</span></span> + <span class="frac"><span class="num"><i>y</i>²</span><span class="den">4</span></span> = 1</span> 上一点 <span class="math"><i>P</i></span> 到左焦点 <span class="math"><i>F</i>₁</span> 的距离为 2，则 <span class="math"><i>P</i></span> 到右焦点 <span class="math"><i>F</i>₂</span> 的距离为（  ）',
          options: [
            '2',
            '4',
            '6',
            '7'
          ],
          correct: 1,
          explain: '由 a² = 9 得 a = 3，故 2a = 6。根据椭圆第一定义 |PF₁| + |PF₂| = 2a = 6，所以 |PF₂| = 6 − 2 = 4，选 B。'
        }
      ]
    },

    {
      id: 11,
      code: '11',
      module: '解析与导数',
      moduleLabel: '模块四：解析几何与导数压轴',
      grade: '高二选择性必修二',
      weight: '高考权重 10~15 分',
      title: '导数的几何意义与切线方程（“在”与“过”之分）',
      goal: '亲眼看懂割线逼近切线的极限本质，死守“在点 P 处”与“过点 P”求切线的严格步骤差异，实现切线题 100% 满分！',
      summary: '滑动 Δx→0 观看割线变切线，对比演练“在点处”与“过点”两大高考高频切线模型。',
      previewFormula: '<span class="math"><i>y</i> − <i>f</i>(<i>x</i>₀) = <i>f</i>\'(<i>x</i>₀)(<i>x</i> − <i>x</i>₀)</span>',
      visualizer: {
        type: 'derivative_tangent',
        subtitle: '把步长 Δx 缓缓拖向 0，看橙色割线 PQ 逼近红色切线；并对照绿色虚线 f\'(x) 的正负与蓝线增减！',
        defaults: { mode: 1, x0: 1.5, dx: 1.0 },
        controls: [
          { key: 'mode', label: '函数切换（1: x³−3x，2: eˣ−1）', min: 1, max: 2, step: 1 },
          { key: 'x0', label: '切点横坐标 x₀（也可直接在图上拖）', min: -2.2, max: 2.2, step: 0.1 },
          { key: 'dx', label: '割线步长 Δx（拖向 0 趋近切线！）', min: 0.02, max: 1.8, step: 0.04 }
        ],
        presets: [
          { name: '割线演示 (Δx=1.2)', params: { mode: 1, x0: 0.8, dx: 1.2 } },
          { name: '极近切线 (Δx=0.02)', params: { mode: 1, x0: 1.5, dx: 0.02 } },
          { name: '水平切线/极值点 (x₀=1)', params: { mode: 1, x0: 1, dx: 0.02 } },
          { name: '指数切线 eˣ-1 (x₀=0)', params: { mode: 2, x0: 0, dx: 0.02 } }
        ]
      },
      intuition: [
        {
          title: '导数 f\'(x₀) 就两个身份：几何上是切线斜率，变化上是瞬时速度',
          body: '为什么“导数大于 0 原函数就递增”？因为切线斜率大于 0 说明曲线此时正往右上仰（上坡），斜率小于 0 说明正往右下俯（下坡），斜率等于 0 说明正好走到了山顶或谷底（水平切线）！'
        },
        {
          title: '“在点 P 处的切线” vs “过点 P 的切线”——一字之差，天壤之别！',
          body: '<strong>“在点 P 处”：</strong>点 P 铁定就是切点，直接算 <span class="math"><i>k</i> = <i>f</i>\'(<i>x<sub>P</sub></i>)</span>，2 行出答案！<br/><strong>“过点 P”：</strong>点 P 未必是切点（哪怕 P 在曲线上，切线也可能从 P 穿过去切在别处！），必须<strong>先设未知切点 <span class="math">(<i>x</i>₀, <i>f</i>(<i>x</i>₀))</span></strong> → 写出含 <span class="math"><i>x</i>₀</span> 的切线方程 → 把点 P 坐标代入解出所有 <span class="math"><i>x</i>₀</span>！'
        }
      ],
      formulas: [
        {
          name: '8 大基本初等函数求导公式（必须脱口而出）',
          expr: '<span class="math">(<i>x<sup>n</sup></i>)\'=<i>nx</i><sup><i>n</i>−1</sup>；(e<sup><i>x</i></sup>)\'=e<sup><i>x</i></sup>；(ln <i>x</i>)\'=<span class="frac"><span class="num">1</span><span class="den"><i>x</i></span></span>；(sin <i>x</i>)\'=cos <i>x</i>；(cos <i>x</i>)\'=−sin <i>x</i></span>',
          note: '特别注意：(cos x)\' 有负号！(aˣ)\' = aˣ ln a；(logₐx)\' = 1/(x ln a)。'
        },
        {
          name: '四则求导与复合函数链式法则',
          expr: '<span class="math">(<i>uv</i>)\'=<i>u</i>\'<i>v</i>+<i>uv</i>\'；(<span class="frac"><span class="num"><i>u</i></span><span class="den"><i>v</i></span></span>)\'=<span class="frac"><span class="num"><i>u</i>\'<i>v</i>−<i>uv</i>\'</span><span class="den"><i>v</i>²</span></span>；[<i>f</i>(<i>g</i>(<i>x</i>))]\'=<i>f</i>\'(<i>g</i>(<i>x</i>))·<i>g</i>\'(<i>x</i>)</span>',
          note: '复合求导口诀：“剥洋葱，由外向内层层求导再相乘”！如 (e^(2x))\' = 2e^(2x)，千万别漏乘内层导数 2！'
        },
        {
          name: '公切线问题的通法（设双切点）',
          expr: '<span class="math">设 <i>f</i> 切点 <i>x</i>₁、<i>g</i> 切点 <i>x</i>₂ ⇒ <i>f</i>\'(<i>x</i>₁) = <i>g</i>\'(<i>x</i>₂) = <span class="frac"><span class="num"><i>f</i>(<i>x</i>₁)−<i>g</i>(<i>x</i>₂)</span><span class="den"><i>x</i>₁−<i>x</i>₂</span></span></span>',
          note: '两条曲线公切线高考连年必考！斜率相等 + 截距相等（或两点连线斜率等于切线斜率）列两方程消元。'
        }
      ],
      examples: [
        {
          tag: '对比母题',
          score: '标准 12 分全步骤',
          question: '已知曲线 <span class="math"><i>f</i>(<i>x</i>) = <i>x</i>³ − 3<i>x</i></span>。<br/>(1) 求曲线<strong>在</strong>点 <span class="math"><i>A</i>(2, 2)</span> 处的切线方程；<br/>(2) 求<strong>过</strong>点 <span class="math"><i>P</i>(2, −6)</span> 与该曲线相切的直线方程。',
          decode: '<strong>【审题翻译】</strong>同一条曲线，第(1)问关键词是“在”，点 A(2,2) 就是切点；第(2)问关键词是“过”，且 f(2)=2≠−6，点 P 在曲线外，必须走“设切点 → 写切线 → 代点 P 解三次方程 → 回代”四步铁律！',
          steps: [
            {
              title: '求导并完成第(1)问（“在点 A 处”直接套公式）',
              points: '踩分点 +4 分',
              why: '思路：先算出导函数 f\'(x)，再代切点横坐标 x=2 得切线斜率。',
              work: '<p>对 <span class="math"><i>f</i>(<i>x</i>) = <i>x</i>³ − 3<i>x</i></span> 求导得：<span class="math"><i>f</i>\'(<i>x</i>) = 3<i>x</i>² − 3</span>。</p><p>检验 <span class="math"><i>f</i>(2) = 2³ − 3×2 = 2</span>，点 <span class="math"><i>A</i>(2, 2)</span> 为切点。切线斜率 <span class="math"><i>k</i> = <i>f</i>\'(2) = 3×2² − 3 = 9</span>。</p><p>由点斜式得切线方程：<span class="math"><i>y</i> − 2 = 9(<i>x</i> − 2)</span>，整理为：<span class="math">9<i>x</i> − <i>y</i> − 16 = 0</span>。</p>',
              check: '检验点 (2,2) 满足 9×2−2−16=0 ✓。'
            },
            {
              title: '第(2)问第 1 步：设未知切点，写出含 x₀ 的通用切线方程',
              points: '踩分点 +3 分',
              why: '思路：绝不能用 f\'(2) 当斜率！必须设切点为 (x₀, x₀³ − 3x₀)。',
              work: '<p>设切点坐标为 <span class="math">(<i>x</i>₀, <i>x</i>₀³ − 3<i>x</i>₀)</span>，则该切点处的切线斜率为 <span class="math"><i>k</i> = <i>f</i>\'(<i>x</i>₀) = 3<i>x</i>₀² − 3</span>。</p><p>因此切线方程为：</p><div class="formula-box"><i>y</i> − (<i>x</i>₀³ − 3<i>x</i>₀) = (3<i>x</i>₀² − 3)(<i>x</i> − <i>x</i>₀)</div>',
              check: '切记这里的变量 x, y 是切线上动点，而 x₀ 是待求常数！'
            },
            {
              title: '第(2)问第 2 步：代入点 P(2, −6) 求解切点横坐标 x₀',
              points: '踩分点 +3 分',
              why: '思路：切线过点 P(2, −6)，就把 x=2, y=−6 代入切线方程，整理因式分解解出全部 x₀。',
              work: '<p>将点 <span class="math"><i>P</i>(2, −6)</span> 的坐标代入切线方程：</p><div class="formula-box">−6 − <i>x</i>₀³ + 3<i>x</i>₀ = (3<i>x</i>₀² − 3)(2 − <i>x</i>₀) = 6<i>x</i>₀² − 3<i>x</i>₀³ − 6 + 3<i>x</i>₀</div><p>两边同时消去 <span class="math">−6</span> 和 <span class="math">+3<i>x</i>₀</span>，移项合并得：</p><div class="formula-box">2<i>x</i>₀³ − 6<i>x</i>₀² = 0  ⇒  2<i>x</i>₀²(<i>x</i>₀ − 3) = 0</div><p>解得 <span class="math"><i>x</i>₀ = 0</span> 或 <span class="math"><i>x</i>₀ = 3</span>（共有 2 个不同的切点，对应 2 条切线）。</p>',
              check: '三次方程一定优先提取公因式，切忌两边同时除以 x₀² 导致丢根 x₀ = 0！'
            },
            {
              title: '第(2)问收尾：把每个 x₀ 分别代回切线方程化简',
              points: '踩分点 +2 分',
              why: '思路：算完 x₀ 还没结束，必须分别算出每条切线的最终方程并验算过点 P！',
              work: '<p>• 当 <span class="math"><i>x</i>₀ = 0</span> 时：切点 <span class="math">(0, 0)</span>，斜率 <span class="math"><i>k</i> = −3</span>，切线方程为 <span class="math"><i>y</i> = −3<i>x</i></span>（即 <span class="math">3<i>x</i> + <i>y</i> = 0</span>）；</p><p>• 当 <span class="math"><i>x</i>₀ = 3</span> 时：切点 <span class="math">(3, 18)</span>，斜率 <span class="math"><i>k</i> = 3×9 − 3 = 24</span>，切线方程为 <span class="math"><i>y</i> − 18 = 24(<i>x</i> − 3)</span>，即 <span class="math">24<i>x</i> − <i>y</i> − 54 = 0</span>。</p>',
              check: '终极检验两条直线均过 P(2,-6)：3×2+(−6)=0 ✓；24×2−(−6)−54=0 ✓！'
            }
          ],
          finalAnswer: '(1) 9x − y − 16 = 0；(2) 3x + y = 0 或 24x − y − 54 = 0。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：题目说“过曲线上一点 P 的切线”，误以为只有 1 条！',
          fix: '<strong>满分对策：</strong>即使点 P 本身在曲线上，只要题目写的是“过点 P”而不是“在点 P 处”，就依然要设切点 x₀ 求解——往往除了切于 P 本身那条外，还有第二条在别处相切但穿过 P 的切线！'
        },
        {
          title: '陷阱 2：求导算错复合函数或常数求导！',
          fix: '<strong>满分对策：</strong>注意 [f(2)]\' = 0（常数的导数是 0，不是 f\'(2)！），且 [ln(2x)]\' = 2/(2x) = 1/x，(e^(−x))\' = −e^(−x)。'
        }
      ],
      quiz: [
        {
          stem: '曲线 <span class="math"><i>y</i> = e<sup><i>x</i></sup> + <i>x</i></span> 在点 <span class="math">(0, 1)</span> 处的切线方程是（  ）',
          options: [
            'y = x + 1',
            'y = 2x + 1',
            'y = 2x − 1',
            'y = e·x + 1'
          ],
          correct: 1,
          explain: '先验点：(0,1) 在曲线上且题干为“在点处”。求导 y\' = eˣ + 1，代 x = 0 得斜率 k = e⁰ + 1 = 2。切线为 y − 1 = 2(x − 0)，即 y = 2x + 1，选 B。'
        },
        {
          stem: '曲线 <span class="math"><i>y</i> = <i>x</i> ln <i>x</i></span> 在 <span class="math"><i>x</i> = 1</span> 处的切线斜率为（  ）',
          options: [
            '0',
            '1',
            '2',
            'e'
          ],
          correct: 1,
          explain: '用乘积求导法则 (uv)\' = u\'v + uv\'：y\' = 1·ln x + x·(1/x) = ln x + 1。代入 x = 1 得 k = ln 1 + 1 = 0 + 1 = 1，选 B。'
        }
      ]
    },

    {
      id: 12,
      code: '12',
      module: '解析与导数',
      moduleLabel: '模块四：解析几何与导数压轴',
      grade: '高二/高三高考压轴冲刺',
      weight: '高考权重 17~22 分（决胜 150！）',
      title: '导数压轴：含参分类讨论、恒成立与放缩证明',
      goal: '攻克中国高考数学最后一座大山！掌握“求导通分 → 抓分子零点分类 → 极值最值判恒成立 → 借上一问结论放缩证明”的满分压轴大法。',
      summary: '亲手拖动参数 a 扫过临界值 0 与 1，彻底看透含参分类讨论的底层逻辑与端点效应。',
      previewFormula: '<span class="math"><i>f</i>(<i>x</i>) = e<sup><i>x</i></sup> − <i>ax</i> − 1 ≥ 0 ⇔ <i>a</i> = 1</span>',
      visualizer: {
        type: 'calculus_final',
        subtitle: '把参数 a 从负数慢慢拖向正数，盯着绿色虚线 f\'(x) 何时与 x 轴相交，以及 a = 1 时蓝线恰好与 x 轴相切！',
        defaults: { mode: 1, a: 1.0 },
        controls: [
          { key: 'mode', label: '高考压轴母函数（1: eˣ−ax−1，2: a·ln x−x+1）', min: 1, max: 2, step: 1 },
          { key: 'a', label: '核心参数 a（重点观察 0 与 1 附近！）', min: -1.5, max: 3.5, step: 0.1 }
        ],
        presets: [
          { name: '单调无极值 (a = -0.5)', params: { mode: 1, a: -0.5 } },
          { name: '恒成立临界相切 (a = 1)', params: { mode: 1, a: 1 } },
          { name: '出现两零点 (a = 2.2)', params: { mode: 1, a: 2.2 } },
          { name: '对数压轴临界 (a = 1)', params: { mode: 2, a: 1 } }
        ]
      },
      intuition: [
        {
          title: '含参分类讨论根本不是靠蒙！永远盯着“导函数有没有零点、零点在不在定义域内”',
          body: '求完导以后，第一步先看<strong>定义域</strong>，第二步把导函数通分、因式分解。如果分母恒正，只需研究分子零点！例如 <span class="math"><i>f</i>\'(<i>x</i>) = e<sup><i>x</i></sup> − <i>a</i></span>：问自己“方程 <span class="math">e<sup><i>x</i></sup> = <i>a</i></span> 有没有解？”因为 <span class="math">e<sup><i>x</i></sup> > 0</span>，所以 <strong>a ≤ 0 无解（导数恒正，单调递增）</strong>，<strong>a > 0 有唯一解 x = ln a（先减后增）</strong>！分界点自然就长出来了！'
        },
        {
          title: '什么是“端点效应”？10 秒锁死恒成立参数的秘密武器',
          body: '如果题目要 <span class="math"><i>f</i>(<i>x</i>) ≥ 0</span> 恒成立，而你一眼发现 <span class="math"><i>f</i>(0) = 0</span>（恰好踩在 0 线上），那么为了不在 0 附近跌到 x 轴下方去，<strong>x = 0 处的切线斜率必须满足 f\'(0) = 0（或 ≥ 0）</strong>！先用这个“必要性”一秒算出 <span class="math"><i>a</i> = 1</span>，再证明充分性，高考压轴大题瞬间迎刃而解！'
        }
      ],
      formulas: [
        {
          name: '导数大题标准 6 步规范框架',
          expr: '<span class="math">①写定义域 → ②求导并通分因式分解 → ③定分类界点 → ④列导数符号与单调性 → ⑤求极值/最值 → ⑥总结作答</span>',
          note: '定义域永远写在第一行！导数题少写定义域（如 ln x 漏写 x>0），阅卷直接扣 1~2 分。'
        },
        {
          name: '六大压轴放缩核心不等式（建议滚瓜烂熟）',
          expr: '<span class="math">e<sup><i>x</i></sup> ≥ <i>x</i> + 1；e<sup><i>x</i></sup> ≥ e<i>x</i>；e<sup><i>x</i></sup> > 1 + <i>x</i> + <span class="frac"><span class="num"><i>x</i>²</span><span class="den">2</span></span> (<i>x</i>>0)；ln <i>x</i> ≤ <i>x</i> − 1；ln <i>x</i> ≤ <span class="frac"><span class="num"><i>x</i></span><span class="den">e</span></span></span>',
          note: '前两个放缩一次搞定 70% 的压轴证明题；大题使用前记得用 3 行求导先证一遍再引用！'
        },
        {
          name: '隐零点“设而不求、整体代换”套路',
          expr: '<span class="math">若 <i>f</i>\'(<i>x</i>₀)=0 解不出 <i>x</i>₀ → ①零点存在定理锁范围 → ②用 <i>f</i>\'(<i>x</i>₀)=0 消去最值式中的 e<sup><i>x</i>₀</sup> 或 ln <i>x</i>₀</span>',
          note: '例如 e^(x₀) = x₀ + 2，代入原函数最值时把 e^(x₀) 换成 x₀ + 2，超越式立刻变简单多项式！'
        }
      ],
      examples: [
        {
          tag: '新高考压轴满分示范',
          score: '标准 17 分压轴大题全详写',
          question: '已知函数 <span class="math"><i>f</i>(<i>x</i>) = e<sup><i>x</i></sup> − <i>ax</i> − 1 (<i>a</i> ∈ ℝ)</span>。<br/>(1) 讨论 <span class="math"><i>f</i>(<i>x</i>)</span> 的单调性；<br/>(2) 若对任意 <span class="math"><i>x</i> ∈ ℝ</span>，都有 <span class="math"><i>f</i>(<i>x</i>) ≥ 0</span> 恒成立，求实数 <span class="math"><i>a</i></span> 的值；<br/>(3) 证明：当 <span class="math"><i>x</i> > 0</span> 时，<span class="math">e<sup><i>x</i></sup> > 1 + <i>x</i> + <span class="frac"><span class="num"><i>x</i>²</span><span class="den">2</span></span></span>。',
          decode: '<strong>【审题翻译】</strong>这是一道贯穿整个高中导数的“黄金母题”！第(1)问看 <span class="math"><i>f</i>\'(<i>x</i>) = e<sup><i>x</i></sup> − <i>a</i></span> 零点存在性分 <span class="math"><i>a</i> ≤ 0</span> 与 <span class="math"><i>a</i> > 0</span>；第(2)问直接衔接(1)的单调性找最小值，并用二次求导锁死唯一解 <span class="math"><i>a</i> = 1</span>；第(3)问构造差函数求导，直接调用第(2)问结论秒杀！',
          steps: [
            {
              title: '第(1)问：标定义域、求导，精准分 a ≤ 0 与 a > 0 两类',
              points: '踩分点 +5 分',
              why: '思路：指数 eˣ 恒大于 0，所以导数 eˣ − a 是否变号的分水岭就是 a = 0。',
              work: '<p>函数 <span class="math"><i>f</i>(<i>x</i>)</span> 的定义域为 <span class="math">ℝ</span>，求导得：<span class="math"><i>f</i>\'(<i>x</i>) = e<sup><i>x</i></sup> − <i>a</i></span>。</p><p><strong>① 当 <span class="math"><i>a</i> ≤ 0</span> 时：</strong>因为 <span class="math">e<sup><i>x</i></sup> > 0</span>，所以 <span class="math"><i>f</i>\'(<i>x</i>) = e<sup><i>x</i></sup> − <i>a</i> > 0</span> 对一切 <span class="math"><i>x</i> ∈ ℝ</span> 恒成立，故 <span class="math"><i>f</i>(<i>x</i>)</span> 在 <span class="math">(−∞, +∞)</span> 上单调递增。</p><p><strong>② 当 <span class="math"><i>a</i> > 0</span> 时：</strong>令 <span class="math"><i>f</i>\'(<i>x</i>) = 0</span>，解得唯一驻点 <span class="math"><i>x</i> = ln <i>a</i></span>。</p><p>• 当 <span class="math"><i>x</i> ∈ (−∞, ln <i>a</i>)</span> 时，<span class="math"><i>f</i>\'(<i>x</i>) < 0</span>，<span class="math"><i>f</i>(<i>x</i>)</span> 单调递减；</p><p>• 当 <span class="math"><i>x</i> ∈ (ln <i>a</i>, +∞)</span> 时，<span class="math"><i>f</i>\'(<i>x</i>) > 0</span>，<span class="math"><i>f</i>(<i>x</i>)</span> 单调递增。</p>',
              check: '完整写出单调区间，且不要在 a=0 处遗漏！'
            },
            {
              title: '第(2)问前半段：先淘汰 a ≤ 0（必写严格反例或单调性说明）',
              points: '踩分点 +3 分',
              why: '思路：绝不能凭感觉直接说“a ≤ 0 显然不行”，必须用 f(0)=0 结合单调性严格推出矛盾！',
              work: '<p><strong>① 若 <span class="math"><i>a</i> ≤ 0</span>：</strong>由(1)知 <span class="math"><i>f</i>(<i>x</i>)</span> 在 <span class="math">ℝ</span> 上严格单调递增。</p><p>又 <span class="math"><i>f</i>(0) = e⁰ − 0 − 1 = 0</span>，所以当 <span class="math"><i>x</i> < 0</span> 时，必有 <span class="math"><i>f</i>(<i>x</i>) < <i>f</i>(0) = 0</span>，与 <span class="math"><i>f</i>(<i>x</i>) ≥ 0</span> 恒成立矛盾，故 <span class="math"><i>a</i> ≤ 0</span> 不合题意。</p>',
              check: '这一步找特值点 f(0)=0 是阅卷高分亮点，简洁且 100% 严密！'
            },
            {
              title: '第(2)问核心：对 a > 0 求最小值并构造 g(a) 二次求导',
              points: '踩分点 +5 分',
              why: '思路：最小值 f(ln a) = a − a ln a − 1 ≥ 0 依然含对数，把 a 当变量构造新函数 g(a) 求导找最大值！',
              work: '<p><strong>② 若 <span class="math"><i>a</i> > 0</span>：</strong>由(1)知 <span class="math"><i>f</i>(<i>x</i>)</span> 在 <span class="math"><i>x</i> = ln <i>a</i></span> 处取得全局最小值：</p><div class="formula-box"><i>f</i>(<i>x</i>)<sub>min</sub> = <i>f</i>(ln <i>a</i>) = e<sup>ln <i>a</i></sup> − <i>a</i> ln <i>a</i> − 1 = <i>a</i> − <i>a</i> ln <i>a</i> − 1</div><p>要使 <span class="math"><i>f</i>(<i>x</i>) ≥ 0</span> 恒成立，当且仅当 <span class="math"><i>a</i> − <i>a</i> ln <i>a</i> − 1 ≥ 0</span>。</p><p>令 <span class="math"><i>g</i>(<i>a</i>) = <i>a</i> − <i>a</i> ln <i>a</i> − 1 (<i>a</i> > 0)</span>，求导得：</p><div class="formula-box"><i>g</i>\'(<i>a</i>) = 1 − (ln <i>a</i> + <i>a</i> · <span class="frac"><span class="num">1</span><span class="den"><i>a</i></span></span>) = −ln <i>a</i></div><p>• 当 <span class="math">0 < <i>a</i> < 1</span> 时，<span class="math"><i>g</i>\'(<i>a</i>) > 0</span>，<span class="math"><i>g</i>(<i>a</i>)</span> 递增；当 <span class="math"><i>a</i> > 1</span> 时，<span class="math"><i>g</i>\'(<i>a</i>) < 0</span>，<span class="math"><i>g</i>(<i>a</i>)</span> 递减。</p><p>所以 <span class="math"><i>g</i>(<i>a</i>)<sub>max</sub> = <i>g</i>(1) = 1 − 0 − 1 = 0</span>，即对一切 <span class="math"><i>a</i> > 0</span> 恒有 <span class="math"><i>g</i>(<i>a</i>) ≤ 0</span>，且当且仅当 <span class="math"><i>a</i> = 1</span> 时取等号。因此满足 <span class="math"><i>g</i>(<i>a</i>) ≥ 0</span> 的唯一实数是 <strong><span class="math"><i>a</i> = 1</span></strong>。</p>',
              check: '这里就同时严格证明了高考第一不等式：eˣ ≥ x + 1（当且仅当 x=0 取等）！'
            },
            {
              title: '第(3)问证明：作差构造 h(x)，求导调用第(2)问结论秒证',
              points: '踩分点 +4 分',
              why: '思路：压轴题最后一问往往就是上一问结论的“升级版”，作差求导立刻回到上一问！',
              work: '<p>构造辅助函数 <span class="math"><i>h</i>(<i>x</i>) = e<sup><i>x</i></sup> − 1 − <i>x</i> − <span class="frac"><span class="num"><i>x</i>²</span><span class="den">2</span></span> (<i>x</i> ≥ 0)</span>。</p><p>对其求导得：<span class="math"><i>h</i>\'(<i>x</i>) = e<sup><i>x</i></sup> − <i>x</i> − 1</span>。</p><p>由第(2)问当 <span class="math"><i>a</i> = 1</span> 时的结论知：当 <span class="math"><i>x</i> > 0</span> 时，<span class="math"><i>f</i>(<i>x</i>) = e<sup><i>x</i></sup> − <i>x</i> − 1 > <i>f</i>(0) = 0</span>，即 <span class="math"><i>h</i>\'(<i>x</i>) > 0</span> 在 <span class="math">(0, +∞)</span> 上恒成立！</p><p>因此 <span class="math"><i>h</i>(<i>x</i>)</span> 在 <span class="math">[0, +∞)</span> 上严格单调递增，故当 <span class="math"><i>x</i> > 0</span> 时，<span class="math"><i>h</i>(<i>x</i>) > <i>h</i>(0) = e⁰ − 1 − 0 − 0 = 0</span>，即 <span class="math">e<sup><i>x</i></sup> > 1 + <i>x</i> + <span class="frac"><span class="num"><i>x</i>²</span><span class="den">2</span></span></span> 得证！</p>',
              check: '学会这招，以后遇到 eˣ > 1+x+x²/2+x³/6 照样连求一次导就证完！'
            }
          ],
          finalAnswer: '(1) a≤0 在 ℝ 增；a>0 在 (−∞,ln a) 减、(ln a,+∞) 增；(2) a = 1；(3) 见严格证明。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：把 f\'(x₀) = 0 当成“x₀ 是极值点”的充分条件！',
          fix: '<strong>满分对策：</strong>经典反例 f(x) = x³，f\'(0) = 0 但 0 不是极值点！x₀ 是极值点必须满足<strong>两侧导函数严格变号</strong>。考题说“f(x) 在 x=x₀ 处取极值”，算出参数后务必代回验证变号！'
        },
        {
          title: '陷阱 2：已知 f(x) 在区间上单调递增，列 f\'(x) > 0 而漏掉等号！',
          fix: '<strong>满分对策：</strong>可导函数在区间上单调递增 ⇒ <strong>f\'(x) ≥ 0 恒成立</strong>（且不恒为 0）！漏掉等号会直接丢失端点解！'
        }
      ],
      quiz: [
        {
          stem: '函数 <span class="math"><i>f</i>(<i>x</i>) = <i>x</i> − ln <i>x</i></span> 的极小值为（  ）',
          options: [
            '0',
            '1',
            'e − 1',
            '无极小值'
          ],
          correct: 1,
          explain: '<strong>第一步（定义域）：</strong>x > 0。<br/><strong>第二步（求导）：</strong>f\'(x) = 1 − 1/x = (x − 1)/x。在 (0, 1) 上 f\'(x) < 0 单调递减；在 (1, +∞) 上 f\'(x) > 0 单调递增。<br/><strong>第三步（算极值）：</strong>故在 x = 1 处取极小值 f(1) = 1 − ln 1 = 1，选 B。'
        },
        {
          stem: '若对任意 <span class="math"><i>x</i> > 0</span>，不等式 <span class="math"><i>a</i> ln <i>x</i> − <i>x</i> + 1 ≤ 0</span> 恒成立，则实数 <span class="math"><i>a</i></span> 的值为（  ）',
          options: [
            '0',
            '1',
            'e',
            '1/e'
          ],
          correct: 1,
          explain: '<strong>端点效应 3 秒锁定 + 严密验证：</strong><br/>令 f(x) = a ln x − x + 1，发现 f(1) = 0！要使 f(x) ≤ 0 对一切 x > 0 恒成立，x = 1 必为极大值点，故必有 f\'(1) = a/1 − 1 = 0 ⇒ a = 1。<br/>验证：当 a = 1 时，f\'(x) = (1 − x)/x，在 (0, 1) 增、在 (1, +∞) 减，最大值恰为 f(1) = 0，满足恒成立！选 B。'
        }
      ]
    }
  ];

  window.MathMaster.LessonsPart2 = LESSONS_PART_2;
})();
