(function () {
  const { Engine, Visualizers, LessonsPart1, LessonsPart2, LessonsPart3 } = window.MathMaster;
  const { GraphBoard, compileExpression, derivative, findZeros, findExtrema, fmt } = Engine;

  const ALL_LESSONS = [...(LessonsPart1 || []), ...(LessonsPart2 || []), ...(LessonsPart3 || [])];
  const STORAGE_KEY = 'gaokao_math_master_v1';

  const MODULE_GROUPS = [
    { key: '基础函数', label: '模块一 · 函数根基（高一地基）' },
    { key: '三角变换', label: '模块二 · 三角与解三角形' },
    { key: '数列不等式', label: '模块三 · 数列与不等式' },
    { key: '解析与导数', label: '模块四 · 解析几何与导数压轴' },
    { key: '立体与概率', label: '模块五 · 向量、立体与概率统计' }
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          activeLessonId: parsed.activeLessonId || 1,
          masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
          quizRecords: parsed.quizRecords || {},
          mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : []
        };
      }
    } catch (_) {}
    return { activeLessonId: 1, masteredIds: [], quizRecords: {}, mistakes: [] };
  }

  const state = loadState();
  let currentView = window.innerWidth <= 900 ? 'syllabus' : 'lesson';
  let activeModuleFilter = 'all';
  let searchKeyword = '';

  // 当前课程可视化状态
  let lessonBoard = null;
  let lessonParams = {};
  let lessonTraceX = null;
  let allStepsExpanded = false;

  // 自由画板状态
  let labBoard = null;
  let labView = { xMin: -6, xMax: 6, yMin: -5, yMax: 5 };
  let labTraceX = 1.0;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getLessonById(id) {
    return ALL_LESSONS.find((l) => l.id === id) || ALL_LESSONS[0];
  }

  function isMastered(id) {
    return state.masteredIds.includes(id);
  }

  function setMastered(id, val) {
    const exists = state.masteredIds.includes(id);
    if (val && !exists) state.masteredIds.push(id);
    if (!val && exists) state.masteredIds = state.masteredIds.filter((x) => x !== id);
    saveState();
    updateProgressUI();
    renderSidebarList();
    renderSyllabusGrid();
    updateMasteredButton();
  }

  function updateProgressUI() {
    const done = state.masteredIds.length;
    const total = ALL_LESSONS.length;
    const pct = Math.round((done / total) * 100);
    document.getElementById('header-mastered-count').textContent = `${done}/${total}`;
    document.getElementById('sidebar-progress-pct').textContent = `${pct}%`;
    document.getElementById('sidebar-progress-fill').style.width = `${pct}%`;
    document.getElementById('syllabus-mastery-score').textContent = `${done}`;

    const mCount = state.mistakes.length;
    ['nav-mistake-badge', 'tab-mistake-badge'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.hidden = mCount === 0;
      el.textContent = String(mCount);
    });

    const nextLesson = ALL_LESSONS.find((l) => !isMastered(l.id)) || getLessonById(state.activeLessonId);
    const btnContinue = document.getElementById('btn-continue-study');
    if (btnContinue && nextLesson) {
      btnContinue.textContent =
        done === 0
          ? `开始第 ${nextLesson.id} 讲：${nextLesson.title}`
          : `继续攻克第 ${nextLesson.id} 讲：${nextLesson.title}`;
      btnContinue.dataset.targetLesson = String(nextLesson.id);
    }
  }

  // ===== 视图切换 =====
  function switchView(viewName, scrollTop = true) {
    currentView = viewName;
    document.getElementById('view-syllabus').hidden = viewName !== 'syllabus';
    document.getElementById('view-lesson').hidden = viewName !== 'lesson';
    document.getElementById('view-lab').hidden = viewName !== 'lab';
    document.getElementById('view-mistakes').hidden = viewName !== 'mistakes';

    document.querySelectorAll('[data-view]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.view === viewName);
    });

    closeDrawer();

    if (viewName === 'lesson') {
      requestAnimationFrame(() => {
        if (lessonBoard) {
          lessonBoard.resize();
          drawLessonViz();
        }
      });
    } else if (viewName === 'lab') {
      requestAnimationFrame(() => {
        if (labBoard) {
          labBoard.resize();
          drawLab();
        }
      });
    } else if (viewName === 'mistakes') {
      renderMistakesView();
    }

    if (scrollTop) window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openDrawer() {
    document.getElementById('sidebar').classList.add('is-open');
    document.getElementById('drawer-backdrop').hidden = false;
  }

  function closeDrawer() {
    document.getElementById('sidebar').classList.remove('is-open');
    document.getElementById('drawer-backdrop').hidden = true;
  }

  // ===== 渲染左侧每节课目录 =====
  function renderSidebarList() {
    const container = document.getElementById('sidebar-lesson-list');
    const kw = searchKeyword.trim().toLowerCase();
    let html = '';

    MODULE_GROUPS.forEach((group) => {
      const items = ALL_LESSONS.filter((l) => {
        if (l.module !== group.key) return false;
        if (!kw) return true;
        return (
          l.title.toLowerCase().includes(kw) ||
          l.summary.toLowerCase().includes(kw) ||
          l.goal.toLowerCase().includes(kw) ||
          `第${l.id}讲`.includes(kw)
        );
      });
      if (!items.length) return;
      html += `<div class="sidebar-group-title">${group.label}</div>`;
      items.forEach((l) => {
        const active = l.id === state.activeLessonId ? 'is-active' : '';
        const mastered = isMastered(l.id) ? 'is-mastered' : '';
        html += `
          <button class="sidebar-item ${active} ${mastered}" data-lesson-id="${l.id}">
            <span class="sidebar-num">${isMastered(l.id) ? '✓' : l.code}</span>
            <span class="sidebar-item-body">
              <span class="sidebar-item-title">${l.title}</span>
              <span class="sidebar-item-meta">${l.grade} · ${l.weight.replace('高考权重 ', '')}</span>
            </span>
          </button>`;
      });
    });

    if (!html) {
      html = `<div style="padding:16px 10px;font-size:13px;color:#64748B;">未找到匹配“${searchKeyword}”的课程，试试搜索“导数”“对勾”“离心率”。</div>`;
    }
    container.innerHTML = html;
  }

  // ===== 渲染课程总览卡片列表 =====
  function renderSyllabusGrid() {
    const grid = document.getElementById('syllabus-grid');
    const list =
      activeModuleFilter === 'all'
        ? ALL_LESSONS
        : ALL_LESSONS.filter((l) => l.module === activeModuleFilter);

    grid.innerHTML = list
      .map((l) => {
        const done = isMastered(l.id);
        return `
          <button class="lesson-card ${done ? 'is-mastered' : ''}" data-open-lesson="${l.id}">
            <div class="card-top-row">
              <span class="card-num-badge">第 ${l.code} 讲 · ${l.grade}</span>
              <span class="card-status ${done ? 'is-done' : ''}">${done ? '✓ 已攻克' : l.weight}</span>
            </div>
            <h3 class="card-title">${l.title}</h3>
            <p class="card-summary">${l.summary}</p>
            <div class="card-formula-preview">${l.previewFormula}</div>
            <div class="card-footer-meta">
              <span>${l.moduleLabel}</span>
              <span class="card-enter-link">进入图解精讲 →</span>
            </div>
          </button>`;
      })
      .join('');
  }

  // ===== 打开并渲染单节课 =====
  function openLesson(id, goLessonView = true) {
    const lesson = getLessonById(id);
    state.activeLessonId = lesson.id;
    saveState();

    document.getElementById('lesson-module-badge').textContent = lesson.moduleLabel;
    document.getElementById('lesson-index-tag').textContent = `第 ${lesson.code} 讲`;
    document.getElementById('lesson-grade-tag').textContent = lesson.grade;
    document.getElementById('lesson-weight-tag').textContent = lesson.weight;
    document.getElementById('lesson-title').textContent = lesson.title;
    document.getElementById('lesson-goal').textContent = `本讲目标：${lesson.goal}`;
    updateMasteredButton();

    // 1. 初始化可视化面板
    setupLessonVisualizer(lesson);

    // 2. 渲染底层直觉
    document.getElementById('lesson-intuition').innerHTML = lesson.intuition
      .map(
        (item) => `
          <div class="intuition-point">
            <strong>${item.title}</strong>
            <div>${item.body}</div>
          </div>`
      )
      .join('');

    // 3. 渲染核心公式表
    document.getElementById('lesson-formulas').innerHTML = lesson.formulas
      .map(
        (f) => `
          <div class="formula-card">
            <div class="formula-name">${f.name}</div>
            <div class="formula-expr">${f.expr}</div>
            <div class="formula-note">${f.note}</div>
          </div>`
      )
      .join('');

    // 4. 渲染满分母题详写步骤（默认展开第 1 步，方便手机逐条跟算，也可一键全展开）
    allStepsExpanded = false;
    document.getElementById('btn-expand-all-steps').textContent = '展开全部步骤';
    document.getElementById('lesson-examples').innerHTML = lesson.examples
      .map(
        (ex, exIdx) => `
          <article class="example-card">
            <div class="example-problem">
              <div class="example-badge-row">
                <span class="example-tag">${ex.tag}</span>
                <span class="example-score-tag">${ex.score}</span>
              </div>
              <div class="example-question">${ex.question}</div>
              <div class="example-decode">${ex.decode}</div>
            </div>
            <div class="example-steps">
              ${ex.steps
                .map(
                  (st, sIdx) => `
                    <div class="step-item">
                      <button class="step-toggle" type="button" data-step-toggle="${exIdx}-${sIdx}" aria-expanded="${sIdx === 0 ? 'true' : 'false'}">
                        <span class="step-toggle-left">
                          <span class="step-num-pill">第 ${sIdx + 1} 步</span>
                          <span class="step-heading">${st.title}</span>
                        </span>
                        <span class="step-points">${st.points}</span>
                      </button>
                      <div class="step-body" id="step-body-${exIdx}-${sIdx}" ${sIdx === 0 ? '' : 'hidden'}>
                        <div class="step-why">${st.why}</div>
                        <div class="step-work">${st.work}</div>
                        <div class="step-check">✓ ${st.check}</div>
                      </div>
                    </div>`
                )
                .join('')}
              <div class="example-final-ans">最终标准答案：${ex.finalAnswer}</div>
            </div>
          </article>`
      )
      .join('');

    // 5. 红笔易错提醒
    document.getElementById('lesson-traps').innerHTML = lesson.traps
      .map(
        (t) => `
          <div class="trap-item">
            <div class="trap-title">${t.title}</div>
            <div class="trap-fix">${t.fix}</div>
          </div>`
      )
      .join('');

    // 6. 满分通关自测
    renderLessonQuiz(lesson);

    // 7. 上一讲 / 下一讲按钮状态
    const idx = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
    const prevBtn = document.getElementById('btn-prev-lesson');
    const nextBtn = document.getElementById('btn-next-lesson');
    if (idx > 0) {
      prevBtn.disabled = false;
      prevBtn.textContent = `← 上一讲：${ALL_LESSONS[idx - 1].title.slice(0, 12)}`;
    } else {
      prevBtn.disabled = true;
      prevBtn.textContent = '已是第 1 讲';
    }
    if (idx < ALL_LESSONS.length - 1) {
      nextBtn.disabled = false;
      nextBtn.textContent = `下一讲：${ALL_LESSONS[idx + 1].title.slice(0, 12)} →`;
    } else {
      nextBtn.disabled = true;
      nextBtn.textContent = `已完成全部 ${ALL_LESSONS.length} 讲！`;
    }

    renderSidebarList();
    if (goLessonView) switchView('lesson', true);
  }

  function updateMasteredButton() {
    const btn = document.getElementById('btn-toggle-mastered');
    const mastered = isMastered(state.activeLessonId);
    btn.classList.toggle('is-mastered', mastered);
    btn.textContent = mastered ? '✓ 本讲已掌握（点击取消）' : '标记本讲已掌握';
  }

  // ===== 单课交互可视化控制 =====
  function setupLessonVisualizer(lesson) {
    const cfg = lesson.visualizer;
    lessonParams = { ...cfg.defaults };
    lessonTraceX = null;

    document.getElementById('viz-subtitle').textContent = cfg.subtitle;

    // 预设按钮
    const presetsEl = document.getElementById('viz-presets');
    presetsEl.innerHTML = (cfg.presets || [])
      .map(
        (pr, idx) => `<button type="button" class="preset-btn ${idx === 0 ? 'is-active' : ''}" data-preset-idx="${idx}">${pr.name}</button>`
      )
      .join('');

    // 参数滑块
    const controlsEl = document.getElementById('viz-controls');
    controlsEl.innerHTML = cfg.controls
      .map(
        (c) => `
          <div class="slider-card">
            <div class="slider-top">
              <label for="viz-slider-${c.key}">${c.label}</label>
              <output id="viz-out-${c.key}">${fmt(lessonParams[c.key])}</output>
            </div>
            <input type="range" id="viz-slider-${c.key}" data-param-key="${c.key}" min="${c.min}" max="${c.max}" step="${c.step}" value="${lessonParams[c.key]}" />
          </div>`
      )
      .join('');

    if (!lessonBoard) {
      lessonBoard = new GraphBoard(document.getElementById('lesson-canvas'));
      lessonBoard.bindPointer((wx) => {
        lessonTraceX = wx;
        drawLessonViz();
      });
    }

    requestAnimationFrame(() => {
      lessonBoard.resize();
      drawLessonViz();
    });
  }

  function syncSlidersToParams() {
    Object.keys(lessonParams).forEach((k) => {
      const input = document.getElementById(`viz-slider-${k}`);
      const out = document.getElementById(`viz-out-${k}`);
      if (input) input.value = String(lessonParams[k]);
      if (out) out.textContent = fmt(lessonParams[k]);
    });
  }

  function drawLessonViz() {
    if (!lessonBoard) return;
    const lesson = getLessonById(state.activeLessonId);
    const viz = Visualizers[lesson.visualizer.type];
    if (!viz) return;

    const info = viz.render(lessonBoard, lessonParams, lessonTraceX);
    document.getElementById('viz-formula-live').innerHTML = info.formulaHtml;
    document.getElementById('viz-hud').textContent = info.hud;
    document.getElementById('viz-insight').innerHTML = info.insight;
    document.getElementById('viz-readouts').innerHTML = info.readouts
      .map(
        (r) => `
          <div class="readout-item">
            <span class="readout-label">${r.label}</span>
            <span class="readout-val tone-${r.tone || 'cobalt'}">${r.value}</span>
          </div>`
      )
      .join('');
  }

  // ===== 通关小测渲染与判分 =====
  function renderLessonQuiz(lesson) {
    const container = document.getElementById('lesson-quiz');
    const saved = state.quizRecords[lesson.id] || {};
    const labels = ['A', 'B', 'C', 'D'];

    container.innerHTML = lesson.quiz
      .map((q, qIdx) => {
        const chosen = saved[qIdx];
        const answered = typeof chosen === 'number';
        const isCorrect = answered && chosen === q.correct;

        return `
          <div class="quiz-card" data-quiz-idx="${qIdx}">
            <div class="quiz-stem">${qIdx + 1}. ${q.stem}</div>
            <div class="quiz-options">
              ${q.options
                .map((opt, oIdx) => {
                  let cls = '';
                  if (answered) {
                    if (oIdx === q.correct) cls = 'is-correct';
                    else if (oIdx === chosen) cls = 'is-wrong';
                  }
                  return `
                    <button type="button" class="quiz-opt-btn ${cls}" data-q-idx="${qIdx}" data-o-idx="${oIdx}">
                      <span class="quiz-opt-label">${labels[oIdx]}</span>
                      <span>${opt}</span>
                    </button>`;
                })
                .join('')}
            </div>
            ${
              answered
                ? `<div class="quiz-explain ${isCorrect ? '' : 'is-wrong-box'}">
                    <strong>${isCorrect ? '✓ 回答正确！满分直觉稳了：' : `✗ 本题正确答案是 ${labels[q.correct]}，请对照下方详写解析纠正：`}</strong><br/>
                    ${q.explain}
                   </div>`
                : ''
            }
          </div>`;
      })
      .join('');
  }

  // ===== 自由函数画板 =====
  function initLab() {
    labBoard = new GraphBoard(document.getElementById('lab-canvas'));
    labBoard.bindPointer((wx) => {
      labTraceX = wx;
      drawLab();
    });

    const redraw = () => drawLab();
    document.getElementById('lab-fx-input').addEventListener('input', redraw);
    document.getElementById('lab-gx-input').addEventListener('input', redraw);
    document.getElementById('lab-show-deriv').addEventListener('change', redraw);
    document.getElementById('lab-show-tangent').addEventListener('change', redraw);

    document.getElementById('lab-slider-a').addEventListener('input', (e) => {
      document.getElementById('lab-val-a').textContent = fmt(parseFloat(e.target.value), 1);
      drawLab();
    });
    document.getElementById('lab-slider-b').addEventListener('input', (e) => {
      document.getElementById('lab-val-b').textContent = fmt(parseFloat(e.target.value), 1);
      drawLab();
    });

    document.getElementById('lab-quick-chips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-fx]');
      if (!btn) return;
      document.getElementById('lab-fx-input').value = btn.dataset.fx;
      document.getElementById('lab-gx-input').value = btn.dataset.gx || '';
      const a = parseFloat(btn.dataset.a ?? '1');
      const b = parseFloat(btn.dataset.b ?? '0');
      document.getElementById('lab-slider-a').value = String(a);
      document.getElementById('lab-val-a').textContent = fmt(a, 1);
      document.getElementById('lab-slider-b').value = String(b);
      document.getElementById('lab-val-b').textContent = fmt(b, 1);
      drawLab();
    });

    const scaleView = (factor) => {
      const cx = (labView.xMin + labView.xMax) / 2;
      const cy = (labView.yMin + labView.yMax) / 2;
      const hw = ((labView.xMax - labView.xMin) / 2) * factor;
      const hh = ((labView.yMax - labView.yMin) / 2) * factor;
      labView = { xMin: cx - hw, xMax: cx + hw, yMin: cy - hh, yMax: cy + hh };
      drawLab();
    };

    document.getElementById('lab-zoom-in').addEventListener('click', () => scaleView(0.72));
    document.getElementById('lab-zoom-out').addEventListener('click', () => scaleView(1.38));
    document.getElementById('lab-reset-view').addEventListener('click', () => {
      labView = { xMin: -6, xMax: 6, yMin: -5, yMax: 5 };
      labTraceX = 1.0;
      drawLab();
    });
  }

  function drawLab() {
    if (!labBoard) return;
    const fxStr = document.getElementById('lab-fx-input').value.trim();
    const gxStr = document.getElementById('lab-gx-input').value.trim();
    const showDeriv = document.getElementById('lab-show-deriv').checked;
    const showTangent = document.getElementById('lab-show-tangent').checked;
    const a = parseFloat(document.getElementById('lab-slider-a').value);
    const b = parseFloat(document.getElementById('lab-slider-b').value);
    const errEl = document.getElementById('lab-error');

    let fCompiled;
    let gCompiled = null;
    try {
      fCompiled = compileExpression(fxStr);
      if (gxStr) gCompiled = compileExpression(gxStr);
      errEl.hidden = true;
    } catch (err) {
      errEl.textContent = `表达式解析提示：${err.message}`;
      errEl.hidden = false;
      return;
    }

    const f = (x) => fCompiled(x, { a, b });
    const df = (x) => derivative(f, x);
    const g = gCompiled ? (x) => gCompiled(x, { a, b }) : null;

    labBoard.setView(labView);
    labBoard.clearAndGrid();

    if (showDeriv) {
      labBoard.plotFunction(df, { color: 'rgba(15, 118, 110, 0.72)', width: 1.9, dash: [5, 4] });
    }
    if (g) {
      labBoard.plotFunction(g, { color: '#C83E37', width: 2.2 });
    }
    labBoard.plotFunction(f, { color: '#1D4ED8', width: 2.9 });

    // 自动标记视口内零点与极值点
    const zeros = findZeros(f, labBoard.eff.xMin, labBoard.eff.xMax, 340);
    const extrema = findExtrema(f, labBoard.eff.xMin, labBoard.eff.xMax, 280);
    const intersections = g
      ? findZeros((x) => f(x) - g(x), labBoard.eff.xMin, labBoard.eff.xMax, 340)
      : [];

    extrema.slice(0, 5).forEach((ex) => {
      labBoard.drawPoint(ex.x, ex.y, { color: '#B45309', radius: 4.5 });
    });

    intersections.slice(0, 6).forEach((ix) => {
      labBoard.drawPoint(ix, f(ix), { color: '#C83E37', radius: 5 });
    });

    // 追踪点与切线
    const y0 = f(labTraceX);
    const k0 = df(labTraceX);
    if (Number.isFinite(y0)) {
      if (showTangent && Number.isFinite(k0) && Math.abs(k0) < 200) {
        labBoard.drawInfiniteLine(k0, y0 - k0 * labTraceX, { color: '#B45309', width: 1.7, dash: [4, 3] });
      }
      labBoard.drawPoint(labTraceX, y0, { color: '#14213D', radius: 5.5, label: `(${fmt(labTraceX)}, ${fmt(y0)})` });
    }

    document.getElementById('lab-hud').textContent = Number.isFinite(y0)
      ? `追踪点：x = ${fmt(labTraceX)}，f(x) = ${fmt(y0)}，切线斜率 f'(x) = ${fmt(k0)}`
      : `x = ${fmt(labTraceX)} 处函数无定义`;

    const zeroText = zeros.length ? zeros.slice(0, 5).map((z) => fmt(z)).join('，') : '当前视野无零点';
    const extText = extrema.length
      ? extrema
          .slice(0, 3)
          .map((e) => `${e.type}(${fmt(e.x)}, ${fmt(e.y)})`)
          .join('；')
      : '当前视野无极值点';
    const interText = g
      ? intersections.length
        ? `${intersections.length} 个（x ≈ ${intersections.slice(0, 4).map((x) => fmt(x)).join(', ')}）`
        : '当前视野无交点'
      : '未输入 g(x)';

    document.getElementById('lab-analysis').innerHTML = `
      <div class="readout-item">
        <span class="readout-label">视野内 f(x) 零点近似值</span>
        <span class="readout-val tone-cobalt">${zeroText}</span>
      </div>
      <div class="readout-item">
        <span class="readout-label">视野内 f(x) 极值点</span>
        <span class="readout-val tone-teal">${extText}</span>
      </div>
      <div class="readout-item">
        <span class="readout-label">f(x) 与 g(x) 交点</span>
        <span class="readout-val tone-red">${interText}</span>
      </div>`;
  }

  // ===== 全局事件绑定 =====
  function bindEvents() {
    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.getElementById('brand-home').addEventListener('click', (e) => {
      e.preventDefault();
      switchView('syllabus');
    });

    document.getElementById('btn-open-drawer').addEventListener('click', openDrawer);
    document.getElementById('btn-close-drawer').addEventListener('click', closeDrawer);
    document.getElementById('drawer-backdrop').addEventListener('click', closeDrawer);

    document.getElementById('btn-back-syllabus').addEventListener('click', () => switchView('syllabus'));
    document.getElementById('btn-goto-lab').addEventListener('click', () => switchView('lab'));
    document.getElementById('btn-continue-study').addEventListener('click', (e) => {
      const targetId = parseInt(e.currentTarget.dataset.targetLesson || '1', 10);
      openLesson(targetId, true);
    });

    document.getElementById('sidebar-search-input').addEventListener('input', (e) => {
      searchKeyword = e.target.value;
      renderSidebarList();
    });

    document.getElementById('sidebar-lesson-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lesson-id]');
      if (!btn) return;
      openLesson(parseInt(btn.dataset.lessonId, 10), true);
    });

    document.getElementById('module-filter-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-module]');
      if (!btn) return;
      activeModuleFilter = btn.dataset.module;
      document.querySelectorAll('#module-filter-bar .filter-chip').forEach((c) => {
        c.classList.toggle('is-active', c === btn);
      });
      renderSyllabusGrid();
    });

    document.getElementById('syllabus-grid').addEventListener('click', (e) => {
      const card = e.target.closest('[data-open-lesson]');
      if (!card) return;
      openLesson(parseInt(card.dataset.openLesson, 10), true);
    });

    // 参数滑块拖动
    document.getElementById('viz-controls').addEventListener('input', (e) => {
      const key = e.target.dataset.paramKey;
      if (!key) return;
      lessonParams[key] = parseFloat(e.target.value);
      const out = document.getElementById(`viz-out-${key}`);
      if (out) out.textContent = fmt(lessonParams[key]);
      document.querySelectorAll('#viz-presets .preset-btn').forEach((b) => b.classList.remove('is-active'));
      drawLessonViz();
    });

    // 预设切换
    document.getElementById('viz-presets').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-preset-idx]');
      if (!btn) return;
      const lesson = getLessonById(state.activeLessonId);
      const preset = lesson.visualizer.presets[parseInt(btn.dataset.presetIdx, 10)];
      if (!preset) return;
      lessonParams = { ...lessonParams, ...preset.params };
      lessonTraceX = null;
      syncSlidersToParams();
      document.querySelectorAll('#viz-presets .preset-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      drawLessonViz();
    });

    // 重置图像
    document.getElementById('btn-viz-reset').addEventListener('click', () => {
      const lesson = getLessonById(state.activeLessonId);
      lessonParams = { ...lesson.visualizer.defaults };
      lessonTraceX = null;
      syncSlidersToParams();
      drawLessonViz();
    });

    // 步骤展开/收起
    document.getElementById('lesson-examples').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-step-toggle]');
      if (!btn) return;
      const key = btn.dataset.stepToggle;
      const body = document.getElementById(`step-body-${key}`);
      if (!body) return;
      const nextHidden = !body.hidden;
      body.hidden = nextHidden;
      btn.setAttribute('aria-expanded', String(!nextHidden));
    });

    document.getElementById('btn-expand-all-steps').addEventListener('click', (e) => {
      allStepsExpanded = !allStepsExpanded;
      document.querySelectorAll('#lesson-examples .step-body').forEach((b) => {
        b.hidden = !allStepsExpanded;
      });
      document.querySelectorAll('#lesson-examples .step-toggle').forEach((t) => {
        t.setAttribute('aria-expanded', String(allStepsExpanded));
      });
      e.currentTarget.textContent = allStepsExpanded ? '收起全部步骤' : '展开全部步骤';
    });

    // 通关小测点击作答
    document.getElementById('lesson-quiz').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-q-idx]');
      if (!btn) return;
      const lesson = getLessonById(state.activeLessonId);
      const qIdx = parseInt(btn.dataset.qIdx, 10);
      const oIdx = parseInt(btn.dataset.oIdx, 10);
      state.quizRecords[lesson.id] = state.quizRecords[lesson.id] || {};
      state.quizRecords[lesson.id][qIdx] = oIdx;
      saveState();

      // 自动同步错题本：答错加入，答对保留/允许在错题本移出
      const q = lesson.quiz[qIdx];
      const existingIdx = state.mistakes.findIndex((m) => m.lessonId === lesson.id && m.qIdx === qIdx);
      if (oIdx !== q.correct) {
        if (existingIdx === -1) {
          state.mistakes.push({ lessonId: lesson.id, qIdx, wrongChoice: oIdx, retriedCorrect: false });
        } else {
          state.mistakes[existingIdx].wrongChoice = oIdx;
          state.mistakes[existingIdx].retriedCorrect = false;
        }
      } else if (existingIdx !== -1) {
        state.mistakes[existingIdx].retriedCorrect = true;
      }
      saveState();
      updateProgressUI();

      // 检查是否本讲全部答对，若全对自动点亮掌握勋章
      const allRight = lesson.quiz.every((item, idx) => state.quizRecords[lesson.id][idx] === item.correct);
      if (allRight) {
        setMastered(lesson.id, true);
      }
      renderLessonQuiz(lesson);
    });

    // 错题本事件：重做、移出、跳回该讲、导出/复制复盘笔记
    document.getElementById('mistakes-list').addEventListener('click', (e) => {
      const gotoBtn = e.target.closest('[data-goto-lesson]');
      if (gotoBtn) {
        openLesson(parseInt(gotoBtn.dataset.gotoLesson, 10), true);
        return;
      }
      const removeBtn = e.target.closest('[data-remove-mistake]');
      if (removeBtn) {
        const [lid, qi] = removeBtn.dataset.removeMistake.split('-').map(Number);
        state.mistakes = state.mistakes.filter((m) => !(m.lessonId === lid && m.qIdx === qi));
        saveState();
        updateProgressUI();
        renderMistakesView();
        return;
      }
      const retryBtn = e.target.closest('[data-retry-opt]');
      if (retryBtn) {
        const [lid, qi, oi] = retryBtn.dataset.retryOpt.split('-').map(Number);
        const lesson = getLessonById(lid);
        const q = lesson.quiz[qi];
        const m = state.mistakes.find((item) => item.lessonId === lid && item.qIdx === qi);
        if (!m || !q) return;
        m.lastRetry = oi;
        m.retriedCorrect = oi === q.correct;
        state.quizRecords[lid] = state.quizRecords[lid] || {};
        state.quizRecords[lid][qi] = oi;
        saveState();
        updateProgressUI();
        renderMistakesView();
      }
    });

    document.getElementById('btn-export-md').addEventListener('click', () => {
      const md = buildReviewMarkdown();
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `满分数学_个人复盘笔记_${new Date().toISOString().slice(0, 10)}.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showExportToast('已导出 Markdown 复盘笔记！');
    });

    document.getElementById('btn-copy-md').addEventListener('click', async () => {
      const md = buildReviewMarkdown();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(md);
        } else {
          const ta = document.createElement('textarea');
          ta.value = md;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        showExportToast('复盘笔记已复制，可直接粘贴到微信或备忘录！');
      } catch (_) {
        showExportToast('复制受限，请点左侧「导出 .md」保存！');
      }
    });

    document.getElementById('btn-toggle-mastered').addEventListener('click', () => {
      setMastered(state.activeLessonId, !isMastered(state.activeLessonId));
    });

    document.getElementById('btn-prev-lesson').addEventListener('click', () => {
      const idx = ALL_LESSONS.findIndex((l) => l.id === state.activeLessonId);
      if (idx > 0) openLesson(ALL_LESSONS[idx - 1].id, true);
    });

    document.getElementById('btn-next-lesson').addEventListener('click', () => {
      const idx = ALL_LESSONS.findIndex((l) => l.id === state.activeLessonId);
      if (idx < ALL_LESSONS.length - 1) openLesson(ALL_LESSONS[idx + 1].id, true);
    });

    window.addEventListener('resize', () => {
      if (currentView === 'lesson' && lessonBoard) {
        lessonBoard.resize();
        drawLessonViz();
      } else if (currentView === 'lab' && labBoard) {
        labBoard.resize();
        drawLab();
      }
    });
  }

  // ===== 错题本渲染与 Markdown 复盘导出 =====
  function stripHtml(html) {
    return String(html || '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function showExportToast(msg) {
    const toast = document.getElementById('export-toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showExportToast._t);
    showExportToast._t = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function renderMistakesView() {
    const totalLessons = ALL_LESSONS.length;
    const masteredCount = state.masteredIds.length;
    const totalQuizzes = ALL_LESSONS.reduce((s, l) => s + l.quiz.length, 0);
    let answeredCorrect = 0;
    ALL_LESSONS.forEach((l) => {
      const rec = state.quizRecords[l.id] || {};
      l.quiz.forEach((q, idx) => {
        if (rec[idx] === q.correct) answeredCorrect++;
      });
    });
    const estScore = Math.min(150, Math.round(75 + (masteredCount / totalLessons) * 45 + (answeredCorrect / totalQuizzes) * 30));

    document.getElementById('mistake-summary-grid').innerHTML = `
      <div class="mistake-stat-card">
        <span class="readout-label">已掌握课程</span>
        <strong style="color:var(--accent-teal)">${masteredCount} / ${totalLessons} 讲</strong>
      </div>
      <div class="mistake-stat-card">
        <span class="readout-label">待消灭错题</span>
        <strong style="color:var(--accent-red)">${state.mistakes.length} 题</strong>
      </div>
      <div class="mistake-stat-card">
        <span class="readout-label">自测累计答对</span>
        <strong style="color:var(--accent-cobalt)">${answeredCorrect} / ${totalQuizzes} 题</strong>
      </div>
      <div class="mistake-stat-card">
        <span class="readout-label">当前目标冲刺进度</span>
        <strong style="color:var(--ink-primary)">${estScore} / 150 分</strong>
      </div>`;

    const listEl = document.getElementById('mistakes-list');
    if (!state.mistakes.length) {
      listEl.innerHTML = `
        <div class="empty-mistakes">
          <h3>当前错题本清空，状态极佳！</h3>
          <p>去各讲底部完成「本讲满分通关自测」，若有做错的题目会自动归档到这里；你也可以点击上方按钮随时导出当前 18 讲总复盘笔记。</p>
        </div>`;
      return;
    }

    const labels = ['A', 'B', 'C', 'D'];
    listEl.innerHTML = state.mistakes
      .map((m) => {
        const lesson = getLessonById(m.lessonId);
        const q = lesson.quiz[m.qIdx];
        if (!q) return '';
        const hasRetry = typeof m.lastRetry === 'number';
        return `
          <article class="mistake-card">
            <div class="mistake-meta-bar">
              <span class="mistake-source-tag">来自第 ${lesson.code} 讲 · ${lesson.title}（原误选 ${labels[m.wrongChoice]}）</span>
              <div class="mistake-card-actions">
                <button class="mini-btn" data-goto-lesson="${lesson.id}">回本讲复盘</button>
                <button class="mini-btn" data-remove-mistake="${m.lessonId}-${m.qIdx}">${m.retriedCorrect ? '✓ 已攻克，移出' : '移出错题本'}</button>
              </div>
            </div>
            <div class="quiz-stem">${q.stem}</div>
            <div class="quiz-options">
              ${q.options
                .map((opt, oIdx) => {
                  let cls = '';
                  if (hasRetry) {
                    if (oIdx === q.correct) cls = 'is-correct';
                    else if (oIdx === m.lastRetry) cls = 'is-wrong';
                  }
                  return `
                    <button type="button" class="quiz-opt-btn ${cls}" data-retry-opt="${m.lessonId}-${m.qIdx}-${oIdx}">
                      <span class="quiz-opt-label">${labels[oIdx]}</span>
                      <span>${opt}</span>
                    </button>`;
                })
                .join('')}
            </div>
            ${
              hasRetry
                ? `<div class="quiz-explain ${m.retriedCorrect ? '' : 'is-wrong-box'}">
                    <strong>${m.retriedCorrect ? '✓ 重做完全正确！可以点击右上角「已攻克，移出」啦：' : `✗ 再次注意：正确答案是 ${labels[q.correct]}：`}</strong><br/>
                    ${q.explain}
                   </div>`
                : `<div class="quiz-explain"><strong>解析提示：</strong>尝试直接点击上方选项重做本题，检验自己是否真正过关！</div>`
            }
          </article>`;
      })
      .join('');
  }

  function buildReviewMarkdown() {
    const labels = ['A', 'B', 'C', 'D'];
    const lines = [
      '# 高中数学 150 分冲刺 · 个人复盘笔记',
      `导出日期：${new Date().toLocaleDateString('zh-CN')}`,
      `学习进度：已掌握 ${state.masteredIds.length} / ${ALL_LESSONS.length} 讲，待消灭错题 ${state.mistakes.length} 题`,
      '',
      '## 一、待攻克课时清单'
    ];
    const remaining = ALL_LESSONS.filter((l) => !isMastered(l.id));
    if (remaining.length) {
      remaining.forEach((l) => lines.push(`- [ ] 第 ${l.code} 讲：${l.title}（${l.weight}）`));
    } else {
      lines.push('- 全部 18 讲已点亮掌握勋章！');
    }

    lines.push('', '## 二、高频错题与满分详解');
    if (state.mistakes.length) {
      state.mistakes.forEach((m, idx) => {
        const lesson = getLessonById(m.lessonId);
        const q = lesson.quiz[m.qIdx];
        if (!q) return;
        lines.push(`### 错题 ${idx + 1}（第 ${lesson.code} 讲：${lesson.title}）`);
        lines.push(`- **题目**：${stripHtml(q.stem)}`);
        lines.push(`- **选项**：${q.options.map((o, i) => `${labels[i]}. ${o}`).join('  |  ')}`);
        lines.push(`- **正确答案**：${labels[q.correct]}（原误选：${labels[m.wrongChoice]}）`);
        lines.push(`- **详写解析**：${stripHtml(q.explain)}`);
        lines.push('');
      });
    } else {
      lines.push('暂无错题记录，继续保持！');
    }

    lines.push('', '## 三、考场 150 分必查红笔清单');
    ALL_LESSONS.forEach((l) => {
      lines.push(`- **第 ${l.code} 讲（${l.title}）**：${l.traps.map((t) => t.title).join('；')}`);
    });
    return lines.join('\n');
  }

  // 启动初始化
  function boot() {
    updateProgressUI();
    renderSidebarList();
    renderSyllabusGrid();
    initLab();
    bindEvents();
    openLesson(state.activeLessonId, false);
    switchView(currentView, false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
