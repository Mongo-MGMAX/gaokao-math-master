(function () {
  window.MathMaster = window.MathMaster || {};

  const LESSONS_PART_3 = [
    {
      id: 13,
      code: '13',
      module: '立体与概率',
      moduleLabel: '模块五：向量、立体与概率统计',
      grade: '高一必修二',
      weight: '高考权重 5~10 分',
      title: '平面向量、数量积与极化恒等式秒杀',
      goal: '打通平面向量“几何基底法 + 建系坐标法 + 极化恒等式”三大通法，遇到三角形内动点数量积最值题 15 秒锁死答案！',
      summary: '可视化矢量合成、投影向量与夹角余弦，掌握极化恒等式把双动向量化单线段长度。',
      previewFormula: '<span class="math"><b>a</b>·<b>b</b> = |<b>a</b>||<b>b</b>|cos θ；<i>PA</i>⃗·<i>PB</i>⃗ = |<i>PM</i>|² − <span class="frac"><span class="num">1</span><span class="den">4</span></span>|<i>AB</i>|²</span>',
      visualizer: {
        type: 'vector_ops',
        subtitle: '拖动向量 a、b 的坐标，实时观察平行四边形和向量 a+b、虚线投影与垂直/共线判定！',
        defaults: { ax: 4, ay: 0, bx: 1.5, by: 2.6 },
        controls: [
          { key: 'ax', label: '向量 a 横坐标 x₁', min: -4, max: 5, step: 0.5 },
          { key: 'ay', label: '向量 a 纵坐标 y₁', min: -4, max: 4, step: 0.5 },
          { key: 'bx', label: '向量 b 横坐标 x₂', min: -4, max: 5, step: 0.5 },
          { key: 'by', label: '向量 b 纵坐标 y₂', min: -4, max: 4, step: 0.5 }
        ],
        presets: [
          { name: '60° 夹角 (4,0) 与 (1.5,2.6)', params: { ax: 4, ay: 0, bx: 1.5, by: 2.6 } },
          { name: '互相垂直 (a·b = 0)', params: { ax: 3, ay: 1.5, bx: -1.5, by: 3 } },
          { name: '钝角投影 (a·b < 0)', params: { ax: 3, ay: 1, bx: -2.5, by: 2 } }
        ]
      },
      intuition: [
        {
          title: '数量积 a·b 的真正几何灵魂：投影长度 × 另一边长',
          body: '向量点乘 <span class="math"><b>a</b>·<b>b</b> = |<b>a</b>||<b>b</b>|cos θ</span> 结果是一个<strong>实数</strong>（可正、可负、可为 0）：锐角为正，直角为 0，钝角为负。从图形上看，它就是“向量 <b>b</b> 往 <b>a</b> 方向打手电筒的影子长度”乘以 |<b>a</b>|！'
        },
        {
          title: '为什么“极化恒等式”被称为平面向量最值大杀器？',
          body: '动点 <span class="math"><i>P</i></span> 跑来跑去，算 <span class="math"><i>PA</i>⃗·<i>PB</i>⃗</span> 有两个动向量非常讨厌！只要取定点 <span class="math"><i>A, B</i></span> 的中点 <span class="math"><i>M</i></span>，立刻写成 <span class="math"><i>PA</i>⃗·<i>PB</i>⃗ = |<i>PM</i>|² − |<i>AB</i>|²/4</span>——右半边是常数，问题瞬间变成“求动点 <span class="math"><i>P</i></span> 到定点 <span class="math"><i>M</i></span> 的最短/最长距离”！'
        }
      ],
      formulas: [
        {
          name: '平行（共线）与垂直坐标铁律（防混淆）',
          expr: '<span class="math"><b>a</b> ∥ <b>b</b> ⇔ <i>x</i>₁<i>y</i>₂ − <i>x</i>₂<i>y</i>₁ = 0；<b>a</b> ⊥ <b>b</b> ⇔ <i>x</i>₁<i>x</i>₂ + <i>y</i>₁<i>y</i>₂ = 0</span>',
          note: '口诀：平行“交叉相乘相等（减为0）”，垂直“对应相乘相加为0”！'
        },
        {
          name: '求模长万能法：先平方，再开方！',
          expr: '<span class="math">|<b>a</b> ± <b>b</b>| = <span class="sqrt"><span class="sqrt-inner">|<b>a</b>|² ± 2<b>a</b>·<b>b</b> + |<b>b</b>|²</span></span></span>',
          note: '见到求 |2a - b| 或已知 |a+b|=3，第一步永远两边平方变数量积！'
        },
        {
          name: '极化恒等式（三角形中线型）',
          expr: '<span class="math"><i>M</i> 为 <i>AB</i> 中点 ⇒ <i>PA</i>⃗·<i>PB</i>⃗ = |<i>PM</i>|² − <span class="frac"><span class="num">1</span><span class="den">4</span></span>|<i>AB</i>|²</span>',
          note: '推导只需 1 行：(PM+MA)·(PM-MA) = PM² - MA²，大题写这 1 行推导就能直接满分使用！'
        },
        {
          name: '三点共线系数和为 1（爪子定理）',
          expr: '<span class="math"><i>P, A, B</i> 共线 ⇔ <i>OP</i>⃗ = λ<i>OA</i>⃗ + μ<i>OB</i>⃗ 且 λ + μ = 1</span>',
          note: '选填题遇到共线求 λ+μ 或配合基本不等式求最值，100% 考这条定理！'
        }
      ],
      examples: [
        {
          tag: '一题双法母题',
          score: '基底法 + 极化恒等式全拆解',
          question: '在 <span class="math">△<i>ABC</i></span> 中，<span class="math"><i>AB</i> = 4, <i>AC</i> = 3, ∠<i>BAC</i> = 60°</span>，点 <span class="math"><i>D</i></span> 是边 <span class="math"><i>BC</i></span> 的中点，点 <span class="math"><i>E</i></span> 满足 <span class="math"><i>AE</i>⃗ = 2<i>EC</i>⃗</span>。<br/>(1) 求 <span class="math"><i>AD</i>⃗ · <i>BE</i>⃗</span> 的值；<br/>(2) 若点 <span class="math"><i>P</i></span> 是中线 <span class="math"><i>AD</i></span> 上的动点，求 <span class="math"><i>PB</i>⃗ · <i>PC</i>⃗</span> 的最小值。',
          decode: '<strong>【审题翻译】</strong>已知两边及夹角，最省力的是选 <span class="math"><b>a</b> = <i>AB</i>⃗, <b>b</b> = <i>AC</i>⃗</span> 作基底，把所有向量都写成 <span class="math"><b>a</b>, <b>b</b></span> 线性组合；第(2)问见“动点到两定点数量积”立刻召唤极化恒等式！',
          steps: [
            {
              title: '选定基底并算出三大基础数据',
              points: '踩分点 +2 分',
              why: '思路：把 |a|²、|b|² 和 a·b 提前算在最上面，后面代入绝不手抖。',
              work: '<p>设 <span class="math"><b>a</b> = <i>AB</i>⃗</span>，<span class="math"><b>b</b> = <i>AC</i>⃗</span>。由题设知：<span class="math">|<b>a</b>| = 4 ⇒ <b>a</b>² = 16</span>；<span class="math">|<b>b</b>| = 3 ⇒ <b>b</b>² = 9</span>；</p><div class="formula-box"><b>a</b> · <b>b</b> = |<b>a</b>||<b>b</b>| cos 60° = 4 × 3 × <span class="frac"><span class="num">1</span><span class="den">2</span></span> = 6</div>',
              check: '三个标量备齐：16、9、6。'
            },
            {
              title: '第(1)问：用基底表示 AD⃗ 与 BE⃗ 并展开点乘',
              points: '踩分点 +4 分',
              why: '思路：中点用 (a+b)/2，分点 BE = AE − AB，切记终点减起点！',
              work: '<p>因 <span class="math"><i>D</i></span> 为 <span class="math"><i>BC</i></span> 中点，故 <span class="math"><i>AD</i>⃗ = <span class="frac"><span class="num">1</span><span class="den">2</span></span>(<b>a</b> + <b>b</b>)</span>。</p><p>因 <span class="math"><i>AE</i>⃗ = 2<i>EC</i>⃗</span>，即 <span class="math"><i>AE</i>⃗ = <span class="frac"><span class="num">2</span><span class="den">3</span></span><i>AC</i>⃗ = <span class="frac"><span class="num">2</span><span class="den">3</span></span><b>b</b></span>，故 <span class="math"><i>BE</i>⃗ = <i>AE</i>⃗ − <i>AB</i>⃗ = <span class="frac"><span class="num">2</span><span class="den">3</span></span><b>b</b> − <b>a</b></span>。</p><p>展开计算数量积：</p><div class="formula-box"><i>AD</i>⃗ · <i>BE</i>⃗ = <span class="frac"><span class="num">1</span><span class="den">2</span></span>(<b>a</b> + <b>b</b>) · (<span class="frac"><span class="num">2</span><span class="den">3</span></span><b>b</b> − <b>a</b>) = <span class="frac"><span class="num">1</span><span class="den">2</span></span>(−<b>a</b>² − <span class="frac"><span class="num">1</span><span class="den">3</span></span><b>a</b>·<b>b</b> + <span class="frac"><span class="num">2</span><span class="den">3</span></span><b>b</b>²)<br/>= <span class="frac"><span class="num">1</span><span class="den">2</span></span>(−16 − <span class="frac"><span class="num">1</span><span class="den">3</span></span>×6 + <span class="frac"><span class="num">2</span><span class="den">3</span></span>×9) = <span class="frac"><span class="num">1</span><span class="den">2</span></span>(−16 − 2 + 6) = −6</div>',
              check: '注意核对交叉项：(2/3)a·b − b·a = −(1/3)a·b！'
            },
            {
              title: '第(2)问：写出极化恒等式推导，一秒锁定最小值',
              points: '踩分点 +4 分',
              why: '思路：D 正好是 BC 中点！用中点把 PB、PC 拆成 PD ± DB。',
              work: '<p>先由余弦定理算定边 <span class="math"><i>BC</i></span> 的平方：<span class="math">|<i>BC</i>|² = <i>AB</i>² + <i>AC</i>² − 2<i>AB</i>·<i>AC</i> cos 60° = 16 + 9 − 12 = 13</span>。</p><p>因 <span class="math"><i>D</i></span> 为 <span class="math"><i>BC</i></span> 中点，有 <span class="math"><i>DC</i>⃗ = −<i>DB</i>⃗</span> 且 <span class="math">|<i>DB</i>| = <span class="frac"><span class="num">1</span><span class="den">2</span></span>|<i>BC</i>|</span>，于是：</p><div class="formula-box"><i>PB</i>⃗ · <i>PC</i>⃗ = (<i>PD</i>⃗ + <i>DB</i>⃗) · (<i>PD</i>⃗ − <i>DB</i>⃗) = |<i>PD</i>|² − |<i>DB</i>|² = |<i>PD</i>|² − <span class="frac"><span class="num">13</span><span class="den">4</span></span></div><p>因为 <span class="math"><i>P</i></span> 在线段 <span class="math"><i>AD</i></span> 上运动，所以当且仅当 <span class="math"><i>P</i></span> 与点 <span class="math"><i>D</i></span> 重合时，<span class="math">|<i>PD</i>| = 0</span> 取最小值，此时 <span class="math">(<i>PB</i>⃗ · <i>PC</i>⃗)<sub>min</sub> = −<span class="frac"><span class="num">13</span><span class="den">4</span></span></span>。</p>',
              check: '大题写上 (PD+DB)·(PD-DB) = PD²-DB² 这一行，既有秒杀速度又有 100% 严密步骤分！'
            }
          ],
          finalAnswer: '(1) AD⃗ · BE⃗ = −6；(2) PB⃗ · PC⃗ 的最小值为 −13/4。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：看到 a·b > 0 就误认为夹角一定是锐角！',
          fix: '<strong>满分对策：</strong>a·b > 0 包含<strong>夹角为 0°（同向共线）</strong>！题目若问“夹角为锐角求参数范围”，必须写：<strong>a·b > 0 且 a、b 不共线（x₁y₂ ≠ x₂y₁）</strong>！钝角同理要排除反向共线！'
        },
        {
          title: '陷阱 2：求向量夹角没把两向量“共起点”！',
          fix: '<strong>满分对策：</strong>例如等边 △ABC 中，AB⃗ 与 BC⃗ 的夹角是 <strong>120°</strong>，不是 60°！因为它们首尾相连，平移成共起点后夹角才是外角 120°！'
        }
      ],
      quiz: [
        {
          stem: '已知向量 <span class="math"><b>a</b> = (1, 2)</span>，<span class="math"><b>b</b> = (<i>x</i>, −1)</span>，若 <span class="math"><b>a</b> ⊥ <b>b</b></span>，则实数 <span class="math"><i>x</i></span> 等于（  ）',
          options: [
            '−2',
            '−1/2',
            '1/2',
            '2'
          ],
          correct: 3,
          explain: '向量垂直的充要条件为数量积为 0：a·b = 1·x + 2·(−1) = x − 2 = 0，解得 x = 2，选 D。'
        },
        {
          stem: '已知 <span class="math">|<b>a</b>| = 2, |<b>b</b>| = 3</span>，且 <span class="math"><b>a</b></span> 与 <span class="math"><b>b</b></span> 的夹角为 <span class="math">120°</span>，则 <span class="math">|<b>a</b> + <b>b</b>|</span> 等于（  ）',
          options: [
            '√7',
            '√13',
            '√19',
            '5'
          ],
          correct: 0,
          explain: '先平方再开方：|a + b|² = |a|² + |b|² + 2|a||b|cos 120° = 4 + 9 + 2×2×3×(−1/2) = 13 − 6 = 7，故 |a + b| = √7，选 A。'
        }
      ]
    },

    {
      id: 14,
      code: '14',
      module: '立体与概率',
      moduleLabel: '模块五：向量、立体与概率统计',
      grade: '高二选择性必修一',
      weight: '高考权重 15~20 分（必拿全分！）',
      title: '立体几何与空间向量法（建系求空间角）',
      goal: '把抽象空间几何转化为稳定的坐标计算：严格证明建系垂直前提、用“赋 1 消元法”秒求法向量，零失误拿下线面角与二面角 15 分大题！',
      summary: '亲手旋转 3D 正方体观察平面 A₁BD、法向量 n 与空间斜线 AE，背熟空间角公式防错模板。',
      previewFormula: '<span class="math">线面角 sin θ = <span class="frac"><span class="num">|<b>u</b>·<b>n</b>|</span><span class="den">|<b>u</b>||<b>n</b>|</span></span>；二面角 |cos φ| = <span class="frac"><span class="num">|<b>n</b>₁·<b>n</b>₂|</span><span class="den">|<b>n</b>₁||<b>n</b>₂|</span></span></span>',
      visualizer: {
        type: 'solid_3d',
        subtitle: '拖动水平旋转与俯仰角滑块（或在图上左右划动）旋转 3D 正方体，直观看到截面 A₁BD、法向量 n 与直线 AE 的空间关系！',
        defaults: { yaw: 35, pitch: 24, showNormal: 1 },
        controls: [
          { key: 'yaw', label: '3D 水平旋转视角（°）', min: -180, max: 180, step: 3 },
          { key: 'pitch', label: '3D 俯仰视角（°）', min: -45, max: 65, step: 3 },
          { key: 'showNormal', label: '显示平面 A₁BD 法向量 n（0关 / 1开）', min: 0, max: 1, step: 1 }
        ],
        presets: [
          { name: '经典斜视 (35°, 24°)', params: { yaw: 35, pitch: 24, showNormal: 1 } },
          { name: '正视对角截面', params: { yaw: 135, pitch: 18, showNormal: 1 } },
          { name: '高空俯视建系', params: { yaw: 45, pitch: 58, showNormal: 1 } }
        ]
      },
      intuition: [
        {
          title: '为什么线面角用 sin θ，而二面角用 cos φ？',
          body: '直线与平面所成角 <span class="math">θ</span> 是直线与“平面内投影”的夹角，它与“法向量 <b>n</b> 和直线的夹角”正好<strong>互余（加起来 90°）</strong>！所以 <span class="math">sin θ = |cos&lt;<b>u</b>, <b>n</b>&gt;|</span>！记住：只要看到“线与面”，一律用 <strong>sin</strong>；同级之间（线与线、面与面）一律用 <strong>cos</strong>！'
        },
        {
          title: '如何求平面法向量既快又绝不算错？“两方程赋 1 法 + 回代验零”',
          body: '平面内找两个不共线向量 <b>a</b>, <b>b</b>，列 <span class="math"><b>n</b>·<b>a</b> = 0</span> 和 <span class="math"><b>n</b>·<b>b</b> = 0</span>，挑一个最顺眼的分量赋值（如令 x = 1，若出现分数就乘分母化整）。<strong>算完法向量花 3 秒分别点乘 <b>a</b> 和 <b>b</b> 看是否都等于 0</strong>——只要两个都为 0，后面 8 分稳如泰山！'
        }
      ],
      formulas: [
        {
          name: '三大空间角向量公式（高考必背）',
          expr: '<span class="math">异面线：cos θ=|<span class="frac"><span class="num"><b>u</b>₁·<b>u</b>₂</span><span class="den">|<b>u</b>₁||<b>u</b>₂|</span></span>|；线面：sin θ=|<span class="frac"><span class="num"><b>u</b>·<b>n</b></span><span class="den">|<b>u</b>||<b>n</b>|</span></span>|；二面：|cos φ|=|<span class="frac"><span class="num"><b>n</b>₁·<b>n</b>₂</span><span class="den">|<b>n</b>₁||<b>n</b>₂|</span></span>|</span>',
          note: '线线角、线面角范围 [0, π/2]，故加绝对值恒非负；二面角范围 [0, π]，必须看图定正负！'
        },
        {
          name: '点到平面的距离公式（万能秒杀等体积法）',
          expr: '<span class="math"><i>d</i> = <span class="frac"><span class="num">|<i>PA</i>⃗ · <b>n</b>|</span><span class="den">|<b>n</b>|</span></span></span>',
          note: 'A 为平面内任意一点，n 为平面法向量。建系后求点面距只需 2 行，比等体积法快一倍！'
        },
        {
          name: '建系前必证“两两垂直”的三大证明路线',
          expr: '<span class="math">①面面垂直性质 → 线面垂直；②勾股逆定理证直角；③等腰三线合一取中点</span>',
          note: '非正方体/长方体建系，不证明 x, y, z 轴两两垂直直接扣 2~3 分！'
        }
      ],
      examples: [
        {
          tag: '高考立体几何解答母题',
          score: '标准 15 分完整建系板书',
          question: '在棱长为 <span class="math">2</span> 的正方体 <span class="math"><i>ABCD</i>−<i>A</i>₁<i>B</i>₁<i>C</i>₁<i>D</i>₁</span> 中，<span class="math"><i>E</i></span> 为棱 <span class="math"><i>CC</i>₁</span> 的中点。<br/>(1) 证明：<span class="math"><i>BD</i> ⊥ <i>A</i>₁<i>C</i></span>；<br/>(2) 求直线 <span class="math"><i>AE</i></span> 与平面 <span class="math"><i>A</i>₁<i>BD</i></span> 所成角 <span class="math">θ</span> 的正弦值；<br/>(3) 求二面角 <span class="math"><i>A</i>₁−<i>BD</i>−<i>A</i></span> 的余弦值。',
          decode: '<strong>【审题翻译】</strong>正方体自带三条两两垂直的棱！以 <span class="math"><i>D</i></span> 为原点，分别以 <span class="math"><i>DA, DC, DD</i>₁</span> 为 <span class="math"><i>x, y, z</i></span> 轴建右手系。写准 6 个关键点坐标，后面三问一路平推！',
          steps: [
            {
              title: '建系并准确标出所有关键点坐标',
              points: '踩分点 +2 分',
              why: '思路：坐标错一个，整题全白算！标完立刻检查每个点到原点沿 x, y, z 的长度。',
              work: '<p>以 <span class="math"><i>D</i></span> 为坐标原点，分别以 <span class="math"><i>DA</i>⃗, <i>DC</i>⃗, <i>DD</i>₁⃗</span> 的方向为 <span class="math"><i>x</i>, <i>y</i>, <i>z</i></span> 轴正方向建立空间直角坐标系 <span class="math"><i>D</i>−<i>xyz</i></span>。</p><p>因棱长为 2，各点坐标为：<span class="math"><i>D</i>(0,0,0)</span>，<span class="math"><i>A</i>(2,0,0)</span>，<span class="math"><i>B</i>(2,2,0)</span>，<span class="math"><i>C</i>(0,2,0)</span>，<span class="math"><i>A</i>₁(2,0,2)</span>，<span class="math"><i>E</i>(0,2,1)</span>。</p>',
              check: '检查 E 是 CC₁ 中点：C(0,2,0), C₁(0,2,2)，中点恰为 (0,2,1) ✓。'
            },
            {
              title: '第(1)问：用向量数量积为 0 秒证垂直',
              points: '踩分点 +3 分',
              why: '思路：空间证线线垂直，建系后直接算两方向向量点乘等于 0 即可。',
              work: '<p>由坐标得 <span class="math"><i>BD</i>⃗ = (−2, −2, 0)</span>，<span class="math"><i>A</i>₁<i>C</i>⃗ = (−2, 2, −2)</span>。</p><div class="formula-box"><i>BD</i>⃗ · <i>A</i>₁<i>C</i>⃗ = (−2)(−2) + (−2)(2) + 0×(−2) = 4 − 4 + 0 = 0</div><p>故 <span class="math"><i>BD</i>⃗ ⊥ <i>A</i>₁<i>C</i>⃗</span>，即 <span class="math"><i>BD</i> ⊥ <i>A</i>₁<i>C</i></span>。</p>',
              check: '简洁高效，100% 满分。'
            },
            {
              title: '第(2)问核心：求平面 A₁BD 的法向量并算线面角正弦值',
              points: '踩分点 +6 分',
              why: '思路：取平面内两个从原点 D 出发的向量 DB⃗、DA₁⃗，坐标最简单，不易算错！',
              work: '<p>平面 <span class="math"><i>A</i>₁<i>BD</i></span> 内两向量为 <span class="math"><i>DB</i>⃗ = (2, 2, 0)</span>，<span class="math"><i>DA</i>₁⃗ = (2, 0, 2)</span>。</p><p>设平面 <span class="math"><i>A</i>₁<i>BD</i></span> 的法向量为 <span class="math"><b>n</b> = (<i>x</i>, <i>y</i>, <i>z</i>)</span>，则：</p><div class="formula-box"><b>n</b> · <i>DB</i>⃗ = 2<i>x</i> + 2<i>y</i> = 0<br/><b>n</b> · <i>DA</i>₁⃗ = 2<i>x</i> + 2<i>z</i> = 0</div><p>取 <span class="math"><i>x</i> = 1</span>，解得 <span class="math"><i>y</i> = −1, <i>z</i> = −1</span>，故 <strong><span class="math"><b>n</b> = (1, −1, −1)</span></strong>（<span class="math">|<b>n</b>| = <span class="sqrt"><span class="sqrt-inner">3</span></span></span>）。</p><p>又 <span class="math"><i>AE</i>⃗ = (−2, 2, 1)</span>，模长 <span class="math">|<i>AE</i>⃗| = <span class="sqrt"><span class="sqrt-inner">(−2)² + 2² + 1²</span></span> = 3</span>。于是线面角正弦值：</p><div class="formula-box">sin θ = |cos&lt;<i>AE</i>⃗, <b>n</b>&gt;| = <span class="frac"><span class="num">|<i>AE</i>⃗ · <b>n</b>|</span><span class="den">|<i>AE</i>⃗| · |<b>n</b>|</span></span> = <span class="frac"><span class="num">|(−2)(1) + 2(−1) + 1(−1)|</span><span class="den">3 × <span class="sqrt"><span class="sqrt-inner">3</span></span></span></span> = <span class="frac"><span class="num">5</span><span class="den">3<span class="sqrt"><span class="sqrt-inner">3</span></span></span></span> = <span class="frac"><span class="num">5<span class="sqrt"><span class="sqrt-inner">3</span></span></span><span class="den">9</span></span></div>',
              check: '法向量回代检验：1×2+(-1)×2+0=0 ✓；1×2+0+(-1)×2=0 ✓；分母已做有理化！'
            },
            {
              title: '第(3)问：求二面角余弦值（必交代锐钝角判定！）',
              points: '踩分点 +4 分',
              why: '思路：底面 ABD 的法向量一眼就是 (0, 0, 1)！算出夹角余弦后必须说明“由图知该二面角为锐角”！',
              work: '<p>平面 <span class="math"><i>ABD</i></span> 即底面 <span class="math"><i>xOy</i></span>，取其法向量为 <span class="math"><b>m</b> = (0, 0, 1)</span>（<span class="math">|<b>m</b>| = 1</span>）。</p><div class="formula-box">|cos&lt;<b>n</b>, <b>m</b>&gt;| = <span class="frac"><span class="num">|<b>n</b> · <b>m</b>|</span><span class="den">|<b>n</b>| · |<b>m</b>|</span></span> = <span class="frac"><span class="num">|−1|</span><span class="den"><span class="sqrt"><span class="sqrt-inner">3</span></span> × 1</span></span> = <span class="frac"><span class="num"><span class="sqrt"><span class="sqrt-inner">3</span></span></span><span class="den">3</span></span></div><p>观察图形可知，二面角 <span class="math"><i>A</i>₁−<i>BD</i>−<i>A</i></span> 为锐角，故其余弦值为 <span class="math"><span class="frac"><span class="num"><span class="sqrt"><span class="sqrt-inner">3</span></span></span><span class="den">3</span></span></span>。</p>',
              check: '如果题目问的是“平面 A₁BD 与平面 ABD 的夹角”，定义上平面夹角恒在 [0, π/2]，余弦恒取正值！'
            }
          ],
          finalAnswer: '(1) 见证；(2) sin θ = 5√3 / 9；(3) 二面角余弦值为 √3 / 3。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：把线面角的 |u·n|/(|u||n|) 写成 cos θ！',
          fix: '<strong>满分对策：</strong>切记线面角公式算出来的是 <strong>sin θ</strong>！如果题目最后问的是“线面角的余弦值”，必须再用 √(1 − sin²θ) 转换一次！'
        },
        {
          title: '陷阱 2：求二面角不区分“正弦值”还是“余弦值”，或不判锐钝角！',
          fix: '<strong>满分对策：</strong>看到钝二面角，余弦值必须加负号；若问“两平面夹角”或“正弦值”，则恒为非负数。考场务必看清设问最后 4 个字！'
        }
      ],
      quiz: [
        {
          stem: '已知直线 <span class="math"><i>l</i></span> 的方向向量 <span class="math"><b>u</b> = (1, 0, −1)</span>，平面 <span class="math">α</span> 的法向量 <span class="math"><b>n</b> = (1, 1, 0)</span>，则直线 <span class="math"><i>l</i></span> 与平面 <span class="math">α</span> 所成角为（  ）',
          options: [
            '30°',
            '45°',
            '60°',
            '120°'
          ],
          correct: 0,
          explain: '<strong>小心陷阱！</strong>线面角用正弦：sin θ = |u·n| / (|u||n|) = |1+0+0| / (√2 × √2) = 1/2。因线面角 θ ∈ [0°, 90°]，故 θ = 30°，选 A（误用 cos θ 就会错选 60°！）。'
        },
        {
          stem: '已知平面 <span class="math">α</span> 与平面 <span class="math">β</span> 的法向量分别为 <span class="math"><b>n</b>₁ = (1, 2, −2)</span>，<span class="math"><b>n</b>₂ = (2, −1, 0)</span>，则两平面的位置关系是（  ）',
          options: [
            '平行',
            '垂直',
            '相交但不垂直',
            '重合'
          ],
          correct: 1,
          explain: '计算两法向量数量积：n₁·n₂ = 1×2 + 2×(−1) + (−2)×0 = 0，故 n₁ ⊥ n₂，从而两平面互相垂直，选 B。'
        }
      ]
    },

    {
      id: 15,
      code: '15',
      module: '立体与概率',
      moduleLabel: '模块五：向量、立体与概率统计',
      grade: '高二选择性必修三',
      weight: '高考权重 5~10 分',
      title: '排列组合四大模型与二项式定理',
      goal: '彻底理清“分类加、分步乘”，熟练运用捆绑法、插空法、隔板法与二项式通项公式，选填必拿满分！',
      summary: '在二项式系数柱形图中看懂对称性与中间峰值，零失误解指定项系数与赋值求和。',
      previewFormula: '<span class="math"><i>T</i><sub><i>k</i>+1</sub> = C<sub><i>n</i></sub><sup><i>k</i></sup> <i>a</i><sup><i>n</i>−<i>k</i></sup> <i>b</i><sup><i>k</i></sup></span>',
      visualizer: {
        type: 'binomial_pascal',
        subtitle: '拖动次数 n 与高亮项号 k，观察二项式系数 Cₙᵏ 严格的左右对称性及中间峰值规律！',
        defaults: { n: 6, k: 3 },
        controls: [
          { key: 'n', label: '展开次数 n（(a+b)ⁿ）', min: 2, max: 10, step: 1 },
          { key: 'k', label: '高亮第 k+1 项（Cₙᵏ）', min: 0, max: 10, step: 1 }
        ],
        presets: [
          { name: '母题 n=6, k=3 (C₆³=20)', params: { n: 6, k: 3 } },
          { name: '奇数双峰 n=7, k=3', params: { n: 7, k: 3 } },
          { name: '高次逼近钟形 n=10, k=5', params: { n: 10, k: 5 } }
        ]
      },
      intuition: [
        {
          title: '排列组合 4 大绝招，对号入座直接套！',
          body: '① <strong>“必须相邻”→ 捆绑法</strong>（先捆成一个大包，再算包内排列）；② <strong>“互不相邻”→ 插空法</strong>（先排无限制元素，再把不相邻元素插进空隙）；③ <strong>“相同名额分给不同班，每班至少 1 个”→ 隔板法</strong>（<span class="math">C<sub><i>n</i>−1</sub><sup><i>m</i>−1</sup></span>）；④ <strong>“至少/至多/甲不在头乙不在尾”→ 正难则反</strong>（总数减去违规数）！'
        },
        {
          title: '二项式定理分清两件事：“二项式系数” vs “项的系数”',
          body: '<strong>二项式系数</strong>永远只指 <span class="math">C<sub><i>n</i></sub><sup><i>k</i></sup></span>（和括号里数字 2、-1 无关，和恒等于 <span class="math">2<sup><i>n</i></sup></span>）；<strong>项的系数</strong>是把字母前面的常数全乘起来（求所有项系数之和，用<strong>赋值法令 x = 1</strong>）！'
        }
      ],
      formulas: [
        {
          name: '排列数与组合数核心公式',
          expr: '<span class="math">A<sub><i>n</i></sub><sup><i>m</i></sup> = <span class="frac"><span class="num"><i>n</i>!</span><span class="den">(<i>n</i>−<i>m</i>)!</span></span>；C<sub><i>n</i></sub><sup><i>m</i></sup> = <span class="frac"><span class="num">A<sub><i>n</i></sub><sup><i>m</i></sup></span><span class="den"><i>m</i>!</span></span> = C<sub><i>n</i></sub><sup><i>n</i>−<i>m</i></sup></span>',
          note: '组合先选后排，平均分组务必除以组数阶乘（如 6 人均分 3 组要除以 A₃³）！'
        },
        {
          name: '二项式通项公式（第 k+1 项！）',
          expr: '<span class="math"><i>T</i><sub><i>k</i>+1</sub> = C<sub><i>n</i></sub><sup><i>k</i></sup> <i>a</i><sup><i>n</i>−<i>k</i></sup> <i>b</i><sup><i>k</i></sup> (<i>k</i> = 0, 1, …, <i>n</i>)</span>',
          note: '千万注意下标是 k+1：k=0 是第 1 项，求常数项就是把所有 x 的指数合并后令其等于 0！'
        },
        {
          name: '赋值法求系数和三大招',
          expr: '<span class="math">令 <i>x</i>=1 得全部系数和；令 <i>x</i>=0 得常数项；令 <i>x</i>=±1 相加减得奇/偶次项系数和</span>',
          note: '记住：二项式系数之和恒为 2ⁿ，奇数项二项式系数和 = 偶数项二项式系数和 = 2^(n-1)。'
        }
      ],
      examples: [
        {
          tag: '双核心母题',
          score: '高考高频选填大合集',
          question: '(1) 3 名男生和 2 名女生站成一排，要求 2 名女生必须相邻，且男生甲不能站在两端，共有多少种不同排法？<br/>(2) 求 <span class="math">(<i>x</i> − <span class="frac"><span class="num">2</span><span class="den"><i>x</i></span></span>)⁶</span> 展开式中的常数项及各项系数之和。',
          decode: '<strong>【审题翻译】</strong>第(1)问有两个限制条件——“女生相邻（先捆绑）”和“男甲不站两端（特殊元素优先安排）”；第(2)问先写通项 <span class="math"><i>T</i><sub><i>k</i>+1</sub></span>，把系数与 <span class="math"><i>x</i></span> 的幂彻底分离！',
          steps: [
            {
              title: '第(1)问第 1 步：先把 2 名女生捆绑成一个整体',
              points: '踩分点 +2 分',
              why: '思路：处理“相邻”第一步必捆绑，且别忘算捆绑内部的顺序！',
              work: '<p>将 2 名女生看作一个整体 <span class="math"><i>G</i></span>，两人内部互换顺序有 <span class="math">A₂² = 2</span> 种排法。</p><p>此时原问题转化为：将“男甲、男乙、男丙、女生团 <span class="math"><i>G</i></span>”共 <strong>4 个元素</strong>排成一排，且男甲不能站在第 1 或第 4 号位。</p>',
              check: '此时是 4 个位置，不是 5 个位置！'
            },
            {
              title: '第(1)问第 2 步：特殊元素男甲优先选位，再用间接法双重验算',
              points: '踩分点 +3 分',
              why: '思路：排限制最多的“男甲”，再排剩下 3 个自由元素。',
              work: '<p>① 男甲只能从中间 2 个位置（2 号或 3 号位）中选 1 个，有 <span class="math">C₂¹ = 2</span> 种排法；</p><p>② 其余 3 个元素（男乙、男丙、女生团 <span class="math"><i>G</i></span>）在剩下 3 个位置全排列，有 <span class="math">A₃³ = 6</span> 种排法。</p><p>由分步乘法计数原理，总排法数为：<span class="math">2 × 2 × 6 = 24</span> 种。</p>',
              check: '正难则反双重核对：女生相邻总排法 2×A₄⁴=48，减去男甲在左端 2×A₃³=12 与在右端 2×A₃³=12，48−12−12=24，100% 稳妥！'
            },
            {
              title: '第(2)问：写二项式通项、分离 x 指数，并赋值求系数和',
              points: '踩分点 +5 分',
              why: '思路：把 (-2/x)^k 拆成 (-2)^k · x^(-k)，绝对不能丢掉负号！',
              work: '<p>展开式的通项公式为：</p><div class="formula-box"><i>T</i><sub><i>k</i>+1</sub> = C₆<sup><i>k</i></sup> · <i>x</i><sup>6−<i>k</i></sup> · (−2<i>x</i><sup>−1</sup>)<sup><i>k</i></sup> = C₆<sup><i>k</i></sup> · (−2)<sup><i>k</i></sup> · <i>x</i><sup>6−2<i>k</i></sup></div><p>① <strong>求常数项：</strong>令 <span class="math">6 − 2<i>k</i> = 0</span>，解得 <span class="math"><i>k</i> = 3</span>（合法整数）。代入系数部分：</p><div class="formula-box"><i>T</i>₄ = C₆³ · (−2)³ = 20 × (−8) = −160</div><p>② <strong>求所有项系数之和：</strong>令 <span class="math"><i>x</i> = 1</span>，得 <span class="math">(1 − 2)⁶ = (−1)⁶ = 1</span>。</p>',
              check: '记住对比：本题所有项系数之和是 1，而所有二项式系数之和是 2⁶ = 64，千万别答反！'
            }
          ],
          finalAnswer: '(1) 24 种；(2) 常数项为 −160，各项系数之和为 1。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：排列组合“平均分组”忘记除以组数阶乘，导致成倍算重！',
          fix: '<strong>满分对策：</strong>把 4 本不同的书平均分成 2 堆（每堆 2 本），不是 C₄² = 6，而是 C₄² / A₂² = 3 种！因为选出 {A,B} 剩 {C,D} 与选出 {C,D} 剩 {A,B} 是同一种分堆！若再分给甲乙两人，再乘 A₂² 还原。'
        },
        {
          title: '陷阱 2：二项式展开丢掉负号，或看错“第 k 项”与“T_{k+1}”！',
          fix: '<strong>满分对策：</strong>永远把 (a − b)ⁿ 看成 [a + (−b)]ⁿ，把负号连着括号一起带进 (−b)^k 中！'
        }
      ],
      quiz: [
        {
          stem: '将 6 个完全相同的优秀名额分给 3 个班级，每个班级至少分得 1 个名额，共有多少种不同分配方案？（  ）',
          options: [
            '10',
            '15',
            '20',
            '28'
          ],
          correct: 0,
          explain: '<strong>隔板法秒杀：</strong>6 个相同名额排成一排中间有 5 个空隙，插入 2 块隔板即可分成 3 份且每份至少 1 个，方法数为 C₅² = (5×4)/2 = 10 种，选 A。'
        },
        {
          stem: '二项式 <span class="math">(2<i>x</i> − 1)⁵</span> 展开式中 <span class="math"><i>x</i>²</span> 项的系数为（  ）',
          options: [
            '40',
            '−40',
            '80',
            '−80'
          ],
          correct: 1,
          explain: '通项 T_{k+1} = C₅ᵏ (2x)^(5−k) (−1)ᵏ = C₅ᵏ · 2^(5−k) · (−1)ᵏ · x^(5−k)。令 5 − k = 2 得 k = 3。代入系数得 C₅³ · 2² · (−1)³ = 10 × 4 × (−1) = −40，选 B。'
        }
      ]
    },

    {
      id: 16,
      code: '16',
      module: '立体与概率',
      moduleLabel: '模块五：向量、立体与概率统计',
      grade: '高二选择性必修三',
      weight: '高考权重 15~17 分（新高考大题主力！）',
      title: '随机变量分布列、二项分布与超几何分布',
      goal: '一眼分清“有放回（二项分布）”与“无放回（超几何分布）”，规范写出分布列并自检概率和为 1，精准计算期望 E(X) 与方差 D(X)。',
      summary: '在动态二项分布柱形图中观察 n、p 如何驱动期望 E(X)=np 与方差波动，掌握概率大题满分模板。',
      previewFormula: '<span class="math"><i>X</i> ~ <i>B</i>(<i>n</i>, <i>p</i>) ⇒ <i>E</i>(<i>X</i>) = <i>np</i>，<i>D</i>(<i>X</i>) = <i>np</i>(1−<i>p</i>)</span>',
      visualizer: {
        type: 'binomial_dist',
        subtitle: '拖动试验次数 n 与单次成功概率 p，观察期望竖线 E(X)=np 与最可能出现的次数（最高柱）！',
        defaults: { n: 10, p: 0.4 },
        controls: [
          { key: 'n', label: '独立重复次数 n', min: 3, max: 20, step: 1 },
          { key: 'p', label: '单次成功概率 p', min: 0.1, max: 0.9, step: 0.05 }
        ],
        presets: [
          { name: '对称抛硬币 B(10, 0.5)', params: { n: 10, p: 0.5 } },
          { name: '母题抽取 B(3, 0.33)', params: { n: 3, p: 0.33 } },
          { name: '高命中率 B(15, 0.8)', params: { n: 15, p: 0.8 } }
        ]
      },
      intuition: [
        {
          title: '5 秒分清“二项分布”还是“超几何分布”！',
          body: '<strong>看每次抽完放不放回去（或总体是不是无限大）：</strong><br/>• <strong>无放回有限总体抽样</strong>（如箱里 6 件产品一次摸 2 件）：摸完一件总体就变了，用<strong>超几何分布</strong>（组合数之比 <span class="math">C<sub><i>M</i></sub><sup><i>k</i></sup> C<sub><i>N</i>−<i>M</i></sub><sup><i>n</i>−<i>k</i></sup> / C<sub><i>N</i></sub><sup><i>n</i></sup></span>）；<br/>• <strong>有放回 / 独立重复试验 / 总体极大</strong>（如投篮 5 次、每件合格率 0.8）：每次概率独立恒定为 <span class="math"><i>p</i></span>，直接宣布 <strong><span class="math"><i>X</i> ~ <i>B</i>(<i>n</i>, <i>p</i>)</span></strong>，期望方差一行秒杀！'
        },
        {
          title: '全概率公式与条件概率：画一棵“分支树”全明白了',
          body: '新高考极爱考“先选箱子/路线，再摸球/比赛”（全概率）和“已知结果反推原因”（贝叶斯条件概率）。别死套字母公式，草稿纸画两级树状图，每条路径概率顺着相乘，最后把目标结果的所有路径相加！'
        }
      ],
      formulas: [
        {
          name: '条件概率与全概率公式',
          expr: '<span class="math"><i>P</i>(<i>B</i>|<i>A</i>) = <span class="frac"><span class="num"><i>P</i>(<i>AB</i>)</span><span class="den"><i>P</i>(<i>A</i>)</span></span>；<i>P</i>(<i>B</i>) = ∑ <i>P</i>(<i>A<sub>i</sub></i>)<i>P</i>(<i>B</i>|<i>A<sub>i</sub></i>)</span>',
          note: '看到“在……的条件下”，竖线右边就是新的分母样本空间！'
        },
        {
          name: '二项分布核心公式（必须先声明服从 B(n,p)！）',
          expr: '<span class="math"><i>P</i>(<i>X</i>=<i>k</i>) = C<sub><i>n</i></sub><sup><i>k</i></sup><i>p<sup>k</sup></i>(1−<i>p</i>)<sup><i>n</i>−<i>k</i></sup>；<i>E</i>(<i>X</i>) = <i>np</i>；<i>D</i>(<i>X</i>) = <i>np</i>(1−<i>p</i>)</span>',
          note: '大题只要写明“由题意知 X ~ B(n, p)”，就可以直接套 E(X)=np，无需再列表硬算！'
        },
        {
          name: '期望与方差的线性变换（必考！）',
          expr: '<span class="math"><i>E</i>(<i>aX</i> + <i>b</i>) = <i>aE</i>(<i>X</i>) + <i>b</i>；<i>D</i>(<i>aX</i> + <i>b</i>) = <i>a</i>²<i>D</i>(<i>X</i>)</span>',
          note: '方差衡量波动大小：整体平移 +b 不改变波动（消失），拉伸 a 倍波动平方变成 a² 倍！'
        }
      ],
      examples: [
        {
          tag: '对比母题',
          score: '标准 12 分全规范板书',
          question: '某质检箱中有 6 件产品，其中 4 件正品、2 件次品。<br/>(1) 从箱中<strong>不放回</strong>地随机抽取 2 件，记抽到的次品数为 <span class="math"><i>X</i></span>，求 <span class="math"><i>X</i></span> 的分布列与数学期望 <span class="math"><i>E</i>(<i>X</i>)</span>；<br/>(2) 若每次<strong>有放回</strong>地随机抽取 1 件，连抽 3 次，记抽到次品的次数为 <span class="math"><i>Y</i></span>，求 <span class="math"><i>E</i>(<i>Y</i>)</span>、<span class="math"><i>D</i>(<i>Y</i>)</span> 及 <span class="math"><i>D</i>(2<i>Y</i> + 1)</span>。',
          decode: '<strong>【审题翻译】</strong>第(1)问“不放回”→ 超几何分布，老老实实列全 <span class="math"><i>X</i> = 0, 1, 2</span> 的概率并<strong>心算三者之和是否为 1</strong>！第(2)问“有放回连抽 3 次”→ 独立重复二项分布 <span class="math"><i>Y</i> ~ <i>B</i>(3, 1/3)</span>，公式秒出！',
          steps: [
            {
              title: '第(1)问第 1 步：写出 X 的全部可能取值与每个概率',
              points: '踩分点 +5 分',
              why: '思路：写全“X 的所有可能取值为 0, 1, 2”这句话就值 1 分！组合数算完保持同分母方便自检。',
              work: '<p>随机变量 <span class="math"><i>X</i></span> 的所有可能取值为 <span class="math">0, 1, 2</span>。从 6 件中任取 2 件共有 <span class="math">C₆² = 15</span> 种等可能结果：</p><p>• <span class="math"><i>P</i>(<i>X</i> = 0) = <span class="frac"><span class="num">C₄²</span><span class="den">C₆²</span></span> = <span class="frac"><span class="num">6</span><span class="den">15</span></span> = <span class="frac"><span class="num">2</span><span class="den">5</span></span></span>；</p><p>• <span class="math"><i>P</i>(<i>X</i> = 1) = <span class="frac"><span class="num">C₄¹ C₂¹</span><span class="den">C₆²</span></span> = <span class="frac"><span class="num">8</span><span class="den">15</span></span></span>；</p><p>• <span class="math"><i>P</i>(<i>X</i> = 2) = <span class="frac"><span class="num">C₂²</span><span class="den">C₆²</span></span> = <span class="frac"><span class="num">1</span><span class="den">15</span></span></span>。</p>',
              check: '满分必检：6/15 + 8/15 + 1/15 = 15/15 = 1 ✓！绝无漏算或算错！'
            },
            {
              title: '第(1)问第 2 步：写出规范分布列并计算期望 E(X)',
              points: '踩分点 +3 分',
              why: '思路：考场上画个小表格列出 X 与 P，再用 ∑ xᵢ pᵢ 算出期望，并用超几何公式 nM/N 暗中验算！',
              work: '<p><span class="math"><i>X</i></span> 的分布列为：<span class="math"><i>X</i>=0</span> 对应 <span class="math"><span class="frac"><span class="num">2</span><span class="den">5</span></span></span>，<span class="math"><i>X</i>=1</span> 对应 <span class="math"><span class="frac"><span class="num">8</span><span class="den">15</span></span></span>，<span class="math"><i>X</i>=2</span> 对应 <span class="math"><span class="frac"><span class="num">1</span><span class="den">15</span></span></span>。</p><div class="formula-box"><i>E</i>(<i>X</i>) = 0 × <span class="frac"><span class="num">6</span><span class="den">15</span></span> + 1 × <span class="frac"><span class="num">8</span><span class="den">15</span></span> + 2 × <span class="frac"><span class="num">1</span><span class="den">15</span></span> = <span class="frac"><span class="num">10</span><span class="den">15</span></span> = <span class="frac"><span class="num">2</span><span class="den">3</span></span></div>',
              check: '秒杀验算：超几何期望公式 E(X) = n·(M/N) = 2 × (2/6) = 2/3，完全一致！'
            },
            {
              title: '第(2)问：明确声明服从二项分布，套公式并算线性方差',
              points: '踩分点 +4 分',
              why: '思路：有放回抽样每次抽到次品概率恒为 2/6 = 1/3 且互相独立，直接声明 Y ~ B(3, 1/3)。',
              work: '<p>每次有放回抽取 1 件抽到次品的概率均为 <span class="math"><i>p</i> = <span class="frac"><span class="num">2</span><span class="den">6</span></span> = <span class="frac"><span class="num">1</span><span class="den">3</span></span></span>，且 3 次抽取互相独立，故 <strong><span class="math"><i>Y</i> ~ <i>B</i>(3, <span class="frac"><span class="num">1</span><span class="den">3</span></span>)</span></strong>。</p><p>因此：</p><div class="formula-box"><i>E</i>(<i>Y</i>) = <i>np</i> = 3 × <span class="frac"><span class="num">1</span><span class="den">3</span></span> = 1；  <i>D</i>(<i>Y</i>) = <i>np</i>(1 − <i>p</i>) = 3 × <span class="frac"><span class="num">1</span><span class="den">3</span></span> × <span class="frac"><span class="num">2</span><span class="den">3</span></span> = <span class="frac"><span class="num">2</span><span class="den">3</span></span></div><p>由方差线性性质得：<span class="math"><i>D</i>(2<i>Y</i> + 1) = 2² · <i>D</i>(<i>Y</i>) = 4 × <span class="frac"><span class="num">2</span><span class="den">3</span></span> = <span class="frac"><span class="num">8</span><span class="den">3</span></span></span>。</p>',
              check: '注意 D(2Y+1) 里 +1 变为 0，系数 2 平方变为 4！'
            }
          ],
          finalAnswer: '(1) E(X) = 2/3；(2) E(Y) = 1，D(Y) = 2/3，D(2Y+1) = 8/3。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：分布列算完不检验“所有概率加起来是否等于 1”！',
          fix: '<strong>满分对策：</strong>这可能是高考里最划算的 5 秒验算——如果几个概率加起来不等于 1，说明你铁定算错了其中某一项，立刻当场揪出保住 12 分！'
        },
        {
          title: '陷阱 2：求“最多/至少/最大概率 k”算错不等式方向！',
          fix: '<strong>满分对策：</strong>求二项分布 P(X=k) 何时最大，直接列 P(X=k) ≥ P(X=k-1) 且 P(X=k) ≥ P(X=k+1)，化简即得结论：(n+1)p − 1 ≤ k ≤ (n+1)p！'
        }
      ],
      quiz: [
        {
          stem: '已知随机变量 <span class="math"><i>X</i> ~ <i>B</i>(6, <span class="frac"><span class="num">1</span><span class="den">3</span></span>)</span>，则 <span class="math"><i>D</i>(2<i>X</i> + 1)</span> 等于（  ）',
          options: [
            '8/3',
            '11/3',
            '16/3',
            '19/3'
          ],
          correct: 2,
          explain: '先算 D(X) = np(1−p) = 6 × (1/3) × (2/3) = 4/3。再用方差性质 D(2X + 1) = 2² D(X) = 4 × (4/3) = 16/3，选 C。'
        },
        {
          stem: '某射手每次射击命中目标的概率均为 <span class="math">0.8</span>，且各次射击互不影响，连射 2 次至少命中 1 次的概率为（  ）',
          options: [
            '0.64',
            '0.80',
            '0.92',
            '0.96'
          ],
          correct: 3,
          explain: '<strong>正难则反：</strong>“至少命中 1 次”的对立事件是“2 次全未命中”，概率为 (1 − 0.8)² = 0.04。故所求概率为 1 − 0.04 = 0.96，选 D。'
        }
      ]
    },

    {
      id: 17,
      code: '17',
      module: '立体与概率',
      moduleLabel: '模块五：向量、立体与概率统计',
      grade: '高二选择性必修三',
      weight: '高考权重 10~15 分',
      title: '正态分布 3σ 原则与线性回归预测',
      goal: '看透钟形曲线的严格对称性与 μ、σ 的几何分工，用“对称切半法”秒杀正态区间概率，稳拿回归方程与独立性检验送分题！',
      summary: '实时拖动均值 μ 与标准差 σ 观察钟形曲线平移与胖瘦变化，直观验证 1σ/2σ/3σ 阴影面积。',
      previewFormula: '<span class="math"><i>X</i> ~ <i>N</i>(μ, σ²)，<i>ŷ</i> = <i>b̂x</i> + <i>â</i>（必过 (<i>x̄</i>, <i>ȳ</i>)）</span>',
      visualizer: {
        type: 'normal_curve',
        subtitle: '拖动 μ（左右平移）和 σ（决定高瘦还是矮胖），切换 1σ/2σ/3σ 查看精确阴影概率面积！',
        defaults: { mu: 0, sigma: 1, k: 1 },
        controls: [
          { key: 'mu', label: '均值 μ（对称轴位置）', min: -2.5, max: 2.5, step: 0.25 },
          { key: 'sigma', label: '标准差 σ（越小越集中高瘦）', min: 0.6, max: 2.2, step: 0.1 },
          { key: 'k', label: '阴影区间宽 k（μ±kσ）', min: 0.5, max: 3, step: 0.5 }
        ],
        presets: [
          { name: '1σ 原则 (68.27%)', params: { mu: 0, sigma: 1, k: 1 } },
          { name: '2σ 原则 (95.45%)', params: { mu: 0, sigma: 1, k: 2 } },
          { name: '3σ 原则 (99.73%)', params: { mu: 0, sigma: 1, k: 3 } },
          { name: '高瘦集中 (σ=0.7)', params: { mu: 1, sigma: 0.7, k: 1 } }
        ]
      },
      intuition: [
        {
          title: 'μ 管“考得好不好（左右位置）”，σ 管“稳不稳定（高瘦矮胖）”',
          body: '正态曲线总面积永远等于 <strong>1</strong>！当标准差 <span class="math">σ</span> 变小时，成绩更集中在均值 <span class="math">μ</span> 附近，曲线被挤得<strong>又高又瘦</strong>；<span class="math">σ</span> 变大时，成绩两极分化，曲线变得<strong>又矮又胖</strong>！'
        },
        {
          title: '算正态概率别硬背十几种变式，永远“画钟形图 + 以 μ 为界切两半”！',
          body: '对称轴 <span class="math"><i>x</i> = μ</span> 左右面积各占 <strong>0.5</strong>！看到 <span class="math">[μ−σ, μ+2σ]</span> 这种不对称区间，从对称轴 <span class="math">μ</span> 一刀切开：左半边是 <span class="math">0.6827/2</span>，右半边是 <span class="math">0.9545/2</span>，一加就出答案，永远不会多减或少减！'
        }
      ],
      formulas: [
        {
          name: '正态分布 3σ 黄金数据（题干常给，熟记提速）',
          expr: '<span class="math">1σ: 0.6827；2σ: 0.9545；3σ: 0.9973</span>',
          note: '切记 X ~ N(μ, σ²) 括号里第二个数是“方差 σ²”，不是 σ！看到 N(110, 100) 时 σ = 10，不是 100！'
        },
        {
          name: '线性回归核心性质（必过样本中心！）',
          expr: '<span class="math"><i>ŷ</i> = <i>b̂x</i> + <i>â</i> 恒过 (<i>x̄</i>, <i>ȳ</i>) ⇒ <i>â</i> = <i>ȳ</i> − <i>b̂x̄</i></span>',
          note: '非线性回归（如 y = c·e^(kx)）两边取 ln 变成 ln y = kx + ln c，化直再求！'
        },
        {
          name: '相关系数 r 与决定系数 R²',
          expr: '<span class="math">|<i>r</i>| 越接近 1 线性相关性越强；<i>r</i> > 0 正相关，<i>r</i> < 0 负相关</span>',
          note: '残差平方和越小、R² 越接近 1，模型拟合效果越好！'
        }
      ],
      examples: [
        {
          tag: '统计概率母题',
          score: '标准 12 分全细节拆解',
          question: '某校高三模拟数学成绩 <span class="math"><i>X</i> ~ <i>N</i>(110, 10²)</span>。<br/>(1) 求成绩落在区间 <span class="math">[100, 130]</span> 内的概率（参考：<span class="math"><i>P</i>(μ−σ≤<i>X</i>≤μ+σ)≈0.6827</span>，<span class="math"><i>P</i>(μ−2σ≤<i>X</i>≤μ+2σ)≈0.9545</span>）；<br/>(2) 若全校有 1000 名考生，估算 130 分以上的高分人数（四舍五入取整）；<br/>(3) 已知 5 组学习时长 <span class="math"><i>x</i></span> 与成绩 <span class="math"><i>y</i></span> 的样本中心为 <span class="math">(4, 110)</span>，回归斜率 <span class="math"><i>b̂</i> = 5.5</span>，求回归直线方程并预测 <span class="math"><i>x</i> = 6</span> 时的成绩。',
          decode: '<strong>【审题翻译】</strong>先从 <span class="math"><i>N</i>(110, 10²)</span> 读准 <span class="math">μ = 110, σ = 10</span>；第(1)问把端点 100 和 130 翻译成 <span class="math">μ−σ</span> 和 <span class="math">μ+2σ</span>，用对称轴 110 一刀切半相加；第(3)问回归线必过样本中心求截距 <span class="math"><i>â</i></span>！',
          steps: [
            {
              title: '第(1)问：把具体分数翻译为 μ ± kσ，以 μ 为界切半相加',
              points: '踩分点 +5 分',
              why: '思路：绝不凭空估算！先写出 μ=110, σ=10，再把 [100, 130] 拆成 [100, 110] 与 [110, 130] 两段。',
              work: '<p>由 <span class="math"><i>X</i> ~ <i>N</i>(110, 10²)</span> 知 <span class="math">μ = 110, σ = 10</span>，故 <span class="math">100 = μ − σ</span>，<span class="math">130 = μ + 2σ</span>。</p><p>利用正态曲线关于直线 <span class="math"><i>x</i> = 110</span> 对称的性质，将所求区间从 110 切开：</p><div class="formula-box"><i>P</i>(100 ≤ <i>X</i> ≤ 110) = <span class="frac"><span class="num">1</span><span class="den">2</span></span><i>P</i>(μ−σ ≤ <i>X</i> ≤ μ+σ) ≈ <span class="frac"><span class="num">0.6827</span><span class="den">2</span></span> = 0.34135<br/><i>P</i>(110 ≤ <i>X</i> ≤ 130) = <span class="frac"><span class="num">1</span><span class="den">2</span></span><i>P</i>(μ−2σ ≤ <i>X</i> ≤ μ+2σ) ≈ <span class="frac"><span class="num">0.9545</span><span class="den">2</span></span> = 0.47725</div><p>两段相加得：<span class="math"><i>P</i>(100 ≤ <i>X</i> ≤ 130) ≈ 0.34135 + 0.47725 = 0.8186</span>。</p>',
              check: '小数点对齐仔细算：0.34135 + 0.47725 = 0.81860，清晰精确！'
            },
            {
              title: '第(2)问：算右尾概率 P(X > 130) 并乘总人数',
              points: '踩分点 +3 分',
              why: '思路：中间 2σ 占 0.9545，两侧尾巴合占 1−0.9545，右尾只占一半！',
              work: '<p>成绩在 130 分以上的概率为右尾面积：</p><div class="formula-box"><i>P</i>(<i>X</i> > 130) = <i>P</i>(<i>X</i> > μ + 2σ) = <span class="frac"><span class="num">1 − 0.9545</span><span class="den">2</span></span> = 0.02275</div><p>估算高分人数：<span class="math">1000 × 0.02275 = 22.75 ≈ 23</span>（人）。</p>',
              check: '千万别忘了除以 2，否则算成两头尾巴之和 46 人！'
            },
            {
              title: '第(3)问：样本中心求 â，写出回归方程并代入预测',
              points: '踩分点 +4 分',
              why: '思路：写回归方程务必给 y 戴帽子 ŷ（表示预测值），这是统计规范细节。',
              work: '<p>因为线性回归直线 <span class="math"><i>ŷ</i> = 5.5<i>x</i> + <i>â</i></span> 必过样本中心点 <span class="math">(4, 110)</span>，代入得：</p><div class="formula-box"><i>â</i> = 110 − 5.5 × 4 = 110 − 22 = 88</div><p>故回归方程为 <span class="math"><i>ŷ</i> = 5.5<i>x</i> + 88</span>。</p><p>当 <span class="math"><i>x</i> = 6</span> 时，预测成绩为 <span class="math"><i>ŷ</i> = 5.5 × 6 + 88 = 33 + 88 = 121</span>（分）。</p>',
              check: '答句说“预测成绩约为 121 分”，严谨且规范！'
            }
          ],
          finalAnswer: '(1) 0.8186；(2) 约 23 人；(3) ŷ = 5.5x + 88，预测 121 分。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：把 N(100, 16) 里的 16 当成标准差 σ！',
          fix: '<strong>满分对策：</strong>正态分布记号 N(μ, σ²) 第二项永远是<strong>方差 σ²</strong>！见到 N(100, 16) 立刻在旁边写大大的 <strong>σ = √16 = 4</strong>！'
        },
        {
          title: '陷阱 2：误把“残差 eᵢ = yᵢ − ŷᵢ”正负写反，或把回归预测值当成精确值！',
          fix: '<strong>满分对策：</strong>残差 = 实际观测值 − 预报值（真减假）；回归直线不一定经过任何一个具体样本点，但<strong>必然经过样本中心点 (x̄, ȳ)</strong>！'
        }
      ],
      quiz: [
        {
          stem: '已知随机变量 <span class="math"><i>X</i> ~ <i>N</i>(2, σ²)</span>，且 <span class="math"><i>P</i>(<i>X</i> < 4) = 0.84</span>，则 <span class="math"><i>P</i>(0 < <i>X</i> < 2)</span> 等于（  ）',
          options: [
            '0.16',
            '0.32',
            '0.34',
            '0.68'
          ],
          correct: 2,
          explain: '对称轴 μ = 2，故 P(X < 2) = 0.5。由 P(X < 4) = 0.84 得 P(2 < X < 4) = 0.84 − 0.5 = 0.34。又区间 (0, 2) 与 (2, 4) 关于对称轴 x = 2 严格对称，所以 P(0 < X < 2) = 0.34，选 C。'
        },
        {
          stem: '已知线性回归直线 <span class="math"><i>ŷ</i> = 2<i>x</i> + <i>â</i></span> 对应的 3 组样本点为 <span class="math">(1, 4), (2, 7), (3, 10)</span>，则 <span class="math"><i>â</i></span> 的值为（  ）',
          options: [
            '1',
            '2',
            '3',
            '4'
          ],
          correct: 2,
          explain: '先求样本中心点：x̄ = (1+2+3)/3 = 2，ȳ = (4+7+10)/3 = 7。因回归直线必过 (2, 7)，代入得 7 = 2×2 + â ⇒ â = 3，选 C。'
        }
      ]
    },

    {
      id: 18,
      code: '18',
      module: '立体与概率',
      moduleLabel: '模块五：向量、立体与概率统计',
      grade: '高一~高三满分终极冲刺',
      weight: '高考必考 5 分 + 150 分考场提分策略',
      title: '复数几何意义与 150 分终极应试策略',
      goal: '在复平面上秒懂复数模、共轭与轨迹圆最值，并收官整理高考 120 分钟冲击 150 分的节奏分配与考场零失误检查清单！',
      summary: '在阿甘复平面直观查看 z、共轭复数 z̄ 与复数圆轨迹 |z−z₀|=r，掌握冲刺满分应试心法。',
      previewFormula: '<span class="math"><i>z</i> = <i>a</i> + <i>bi</i>，|<i>z</i>| = <span class="sqrt"><span class="sqrt-inner"><i>a</i>² + <i>b</i>²</span></span>，|<i>z</i> − <i>z</i>₀| = <i>r</i>（圆）</span>',
      visualizer: {
        type: 'complex_plane',
        subtitle: '拖动复数圆心 (a, b) 与半径 r，看懂 |w − (a+bi)| = r 在复平面就是一个圆，|w| 最值直接等于 |OC| ± r！',
        defaults: { a: 3, b: 4, r: 2 },
        controls: [
          { key: 'a', label: '圆心实部 a', min: -4, max: 4, step: 0.5 },
          { key: 'b', label: '圆心虚部 b', min: -4, max: 4, step: 0.5 },
          { key: 'r', label: '轨迹圆半径 r', min: 0.5, max: 3, step: 0.5 }
        ],
        presets: [
          { name: '母题 |w-(3+4i)|=2 (max=7, min=3)', params: { a: 3, b: 4, r: 2 } },
          { name: '圆心在实轴 |z-2|=1', params: { a: 2, b: 0, r: 1 } },
          { name: '包含原点 |z-(1+i)|=2.5', params: { a: 1, b: 1, r: 2.5 } }
        ]
      },
      intuition: [
        {
          title: '复数其实就是复平面上的点 (a, b) 和向量！',
          body: '别被虚数单位 <span class="math"><i>i</i></span>（<span class="math"><i>i</i>² = −1</span>）吓到：<span class="math"><i>z</i> = <i>a</i> + <i>bi</i></span> 对应点 <span class="math">(<i>a</i>, <i>b</i>)</span>；共轭复数 <span class="math"><i>z̄</i> = <i>a</i> − <i>bi</i></span> 就是关于实轴（x 轴）的对称点；<span class="math">|<i>z</i>₁ − <i>z</i>₂|</span> 就是复平面上两点之间的<strong>直线距离</strong>！所以 <span class="math">|<i>z</i> − <i>z</i>₀| = <i>r</i></span> 二话不说就是一个圆！'
        },
        {
          title: '冲击高考 150 分的 120 分钟黄金时间分配',
          body: '<strong>① 前 40 分钟（稳拿 73 分选填）：</strong>单选前 7 题 + 多选前 2 题 + 填空前 2 题追求 100% 稳准，压轴选填卡壳超 4 分钟立刻标记跳过，优先保大题！<br/><strong>② 中间 65 分钟（猛攻 77 分大题）：</strong>前 3 道大题（解三角形/数列、概率统计、立体几何）稳步拿全分；圆锥曲线与导数压轴题第(1)问必全拿，第(2)(3)问按“踩分点意识”写全联立、韦达、定义域与分类讨论！<br/><strong>③ 最后 15 分钟（回头啃压轴 + 扫雷检查）：</strong>专查“定义域、a=0、n=1、斜率不存在、虚部不带 i、答题卡涂卡错位”！'
        }
      ],
      formulas: [
        {
          name: '复数除法“分母实数化”与模的性质',
          expr: '<span class="math"><span class="frac"><span class="num"><i>z</i>₁</span><span class="den"><i>z</i>₂</span></span> = <span class="frac"><span class="num"><i>z</i>₁<i>z̄</i>₂</span><span class="den">|<i>z</i>₂|²</span></span>；|<i>z</i>₁<i>z</i>₂| = |<i>z</i>₁||<i>z</i>₂|；|<span class="frac"><span class="num"><i>z</i>₁</span><span class="den"><i>z</i>₂</span></span>| = <span class="frac"><span class="num">|<i>z</i>₁|</span><span class="den">|<i>z</i>₂|</span></span></span>',
          note: '求商的模直接“分子的模 ÷ 分母的模”，根本不需要先做除法！1 秒出答案！'
        },
        {
          name: '虚数单位 i 的 4 周期律与高频速算',
          expr: '<span class="math"><i>i</i>⁴<sup><i>k</i></sup>=1, <i>i</i>⁴<sup><i>k</i>+1</sup>=<i>i</i>, <i>i</i>⁴<sup><i>k</i>+2</sup>=−1, <i>i</i>⁴<sup><i>k</i>+3</sup>=−<i>i</i>；(1±<i>i</i>)² = ±2<i>i</i>；<span class="frac"><span class="num">1+<i>i</i></span><span class="den">1−<i>i</i></span></span> = <i>i</i></span>',
          note: '背熟 (1±i)² = ±2i 和 (1+i)/(1−i) = i，高次幂复数题 3 秒秒杀！'
        },
        {
          name: '考场选填 4 大提速法宝',
          expr: '<span class="math">特值代入法 · 极端边界法 · 图像草图法 · 选项排除法</span>',
          note: '凡是“对任意……恒成立”或“与某动点无关的定值”选填题，直接取最特殊位置（正三角形/中点/原点）秒算！'
        }
      ],
      examples: [
        {
          tag: '复数压轴选填母题',
          score: '计算 + 几何最值双满分解法',
          question: '(1) 已知复数 <span class="math"><i>z</i></span> 满足 <span class="math"><i>z</i>(1 + <i>i</i>) = 3 − <i>i</i></span>，求 <span class="math"><i>z</i></span>、共轭复数 <span class="math"><i>z̄</i></span>、模 <span class="math">|<i>z</i>|</span> 及对应点所在象限；<br/>(2) 若复数 <span class="math"><i>w</i></span> 满足 <span class="math">|<i>w</i> − 3 − 4<i>i</i>| = 2</span>，求 <span class="math">|<i>w</i>|</span> 的最大值与最小值。',
          decode: '<strong>【审题翻译】</strong>第(1)问分子分母同乘 <span class="math">1 − <i>i</i></span> 化为标准形 <span class="math"><i>a</i> + <i>bi</i></span>；第(2)问千万别设 <span class="math"><i>w</i> = <i>x</i> + <i>yi</i></span> 硬算，直接用复平面“圆上点到原点距离 = 圆心距 ± 半径”3 行秒杀！',
          steps: [
            {
              title: '第(1)问：分子分母同乘共轭复数 (1 − i) 化简',
              points: '踩分点 +4 分',
              why: '思路：利用 (1+i)(1−i) = 1 − i² = 2 把分母变成纯实数 2。',
              work: '<p>由 <span class="math"><i>z</i>(1 + <i>i</i>) = 3 − <i>i</i></span>，两边同除以 <span class="math">1 + <i>i</i></span>：</p><div class="formula-box"><i>z</i> = <span class="frac"><span class="num">3 − <i>i</i></span><span class="den">1 + <i>i</i></span></span> = <span class="frac"><span class="num">(3 − <i>i</i>)(1 − <i>i</i>)</span><span class="den">(1 + <i>i</i>)(1 − <i>i</i>)</span></span> = <span class="frac"><span class="num">3 − 3<i>i</i> − <i>i</i> + <i>i</i>²</span><span class="den">1 − <i>i</i>²</span></span> = <span class="frac"><span class="num">2 − 4<i>i</i></span><span class="den">2</span></span> = 1 − 2<i>i</i></div><p>因此：共轭复数 <span class="math"><i>z̄</i> = 1 + 2<i>i</i></span>；模 <span class="math">|<i>z</i>| = <span class="sqrt"><span class="sqrt-inner">1² + (−2)²</span></span> = <span class="sqrt"><span class="sqrt-inner">5</span></span></span>；对应点 <span class="math">(1, −2)</span> 位于<strong>第四象限</strong>。</p>',
              check: '快速验模：|z| = |3−i| / |1+i| = √10 / √2 = √5，1 秒交叉验证无误！'
            },
            {
              title: '第(2)问：翻译成复平面轨迹圆，圆心距加减半径秒出最值',
              points: '踩分点 +4 分',
              why: '思路：把 |w − 3 − 4i| 改写成 |w − (3 + 4i)|，立刻看清圆心 C(3, 4) 与半径 r = 2！',
              work: '<p>方程 <span class="math">|<i>w</i> − (3 + 4<i>i</i>)| = 2</span> 表示复平面内动点 <span class="math"><i>W</i></span> 到定点 <span class="math"><i>C</i>(3, 4)</span> 的距离恒等于 2，即以 <span class="math"><i>C</i>(3, 4)</span> 为圆心、半径 <span class="math"><i>r</i> = 2</span> 的圆。</p><p>而 <span class="math">|<i>w</i>| = |<i>w</i> − 0|</span> 表示圆上动点 <span class="math"><i>W</i></span> 到原点 <span class="math"><i>O</i>(0, 0)</span> 的距离。</p><p>圆心 <span class="math"><i>C</i></span> 到原点 <span class="math"><i>O</i></span> 的距离为：<span class="math">|<i>OC</i>| = <span class="sqrt"><span class="sqrt-inner">3² + 4²</span></span> = 5</span>（大于半径 2，原点在圆外）。</p><div class="formula-box">|<i>w</i>|<sub>max</sub> = |<i>OC</i>| + <i>r</i> = 5 + 2 = 7；  |<i>w</i>|<sub>min</sub> = |<i>OC</i>| − <i>r</i> = 5 − 2 = 3</div>',
              check: '对照上方复平面画布：蓝色原点连线穿圆心的远端与近端，清晰无比！'
            }
          ],
          finalAnswer: '(1) z=1−2i，z̄=1+2i，|z|=√5，第四象限；(2) 最大值 7，最小值 3。'
        }
      ],
      traps: [
        {
          title: '陷阱 1：问复数 z = 1 + 2i 的“虚部”，答成 2i！',
          fix: '<strong>满分对策：</strong>复数 a + bi 的虚部是<strong>实数 b</strong>，绝不能带字母 i！问 1 − 3i 的虚部，答 −3（不是 −3i）！'
        },
        {
          title: '陷阱 2：轨迹圆包住原点（|OC| < r）时，最小值误写 |OC| − r（成了负数）！',
          fix: '<strong>满分对策：</strong>如果圆心到定点距离小于半径，最近距离是 <strong>r − |OC|</strong>，绝对值记法 <strong>||OC| − r|</strong> 永不出错！'
        }
      ],
      quiz: [
        {
          stem: '复数 <span class="math"><i>z</i> = <span class="frac"><span class="num">2</span><span class="den">1 − <i>i</i></span></span></span> 的虚部是（  ）',
          options: [
            '1',
            'i',
            '−1',
            '−i'
          ],
          correct: 0,
          explain: '化简：z = 2(1 + i) / [(1 − i)(1 + i)] = 2(1 + i) / 2 = 1 + i。虚部是 i 前面的实数系数 1（千万别带 i！），选 A。'
        },
        {
          stem: '已知复数 <span class="math"><i>z</i></span> 满足 <span class="math">|<i>z</i> − 1| = 1</span>，则 <span class="math">|<i>z</i> + 3<i>i</i>|</span> 的最大值为（  ）',
          options: [
            '√10 − 1',
            '√10',
            '√10 + 1',
            '4'
          ],
          correct: 2,
          explain: '|z − 1| = 1 表示以 C(1, 0) 为圆心、半径 r = 1 的圆；|z + 3i| = |z − (0 − 3i)| 表示圆上点到定点 A(0, −3) 的距离。圆心距 |AC| = √[(1−0)² + (0+3)²] = √10，故最大值为 √10 + 1，选 C。'
        }
      ]
    }
  ];

  window.MathMaster.LessonsPart3 = LESSONS_PART_3;
})();
