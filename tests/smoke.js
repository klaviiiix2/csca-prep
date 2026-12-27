// Click-through check for every page and action. Paste into the app's console, or run through Playwright:
//   page.evaluate(code) on index.html. Returns {errors, checks}; errors must be empty.
(() => {
  const errors = [], checks = {};
  const ok = (name, cond) => { checks[name] = !!cond; if (!cond) errors.push('failed: ' + name); };
  const was = window.onerror;
  window.onerror = (m, src, line) => { errors.push(m + ' @' + line); };
  const click = (act, arg) => { const el = document.createElement('button'); el.dataset.act = act; if (arg !== undefined) el.dataset.arg = arg; ACTIONS[act](arg === undefined ? undefined : String(arg), el); };
  try {
    const saved = localStorage.getItem(KEY), savedLive = localStorage.getItem(LIVE_KEY);
    NAV.forEach(n => { go(n[0]); ok('page ' + n[0], document.querySelector('#main').children.length > 0); });
    ok('hash follows page', location.hash === '#' + NAV[NAV.length - 1][0]);

    Object.keys(UNITS).forEach(u => { session = null; click('practice', u); ok('practice ' + u, session && session.ids.length > 0); });
    session = null; click('practice', 'all'); ok('mixed practice', session && session.ids.length > 0);
    const q = QMAP[session.ids[0]];
    pick(q.a); ok('right answer recorded', S.ans[q.id] && S.ans[q.id].last === true);
    ok('feedback shown', !!document.querySelector('.fb.ok'));
    nextQ(); ok('next question', session.i === 1);
    const q2 = QMAP[session.ids[1]];
    pick((q2.a + 1) % 4); ok('wrong answer recorded', S.ans[q2.id].last === false);
    ok('wrong answer in notebook', mistakes().some(m => m.id === q2.id));
    click('flag', q2.id); ok('flag on', !!S.flags[q2.id]); click('flag', q2.id); ok('flag off', !S.flags[q2.id]);
    session = null;

    click('daily'); ok('daily set is 10 questions', session && session.ids.length === Math.min(10, Object.keys(UNITS).length * 2)); session = null;

    go('mock'); click('startMock', 12); ok('mock started', mock && mock.ids.length === 12 && !mock.result);
    ok('mock saved for resume', !!localStorage.getItem(LIVE_KEY));
    ACTIONS.mockPick(QMAP[mock.ids[0]].a); ACTIONS.mockGo(1); ok('mock moves on', mock.i === 1);
    submitMock(false); ok('mock scored', mock.result && typeof mock.result.score === 'number');
    ok('mock stored', S.mocks.length > 0);
    mock = null; saveLive();

    go('cards'); click('cards', 'all'); ok('flashcards', cards && cards.list.length > 0);
    ACTIONS.flip(); ok('card flips', cards.flip); ACTIONS.cardMark('1'); ok('card counted', cards.knew === 1); cards = null;

    go('formulas'); ok('formula cards', document.querySelectorAll('.fcard').length > 0);
    ok('constants table', document.querySelectorAll('.crow').length === CONSTANTS.length);

    go('topics'); ok('one video per topic', document.querySelectorAll('.vid').length === Object.values(TOPICS).reduce((n, t) => n + t.items.length, 0));
    go('more'); ok('more page rows', document.querySelectorAll('.lrow').length === 6);
    go('past'); ok('past sittings listed', document.querySelectorAll('.sits li').length === PAST[SUBJ].sittings.length);

    for (let k = 1; k <= PAPERS; k++) {
      const ids = paperIds(k), cnt = {};
      ids.forEach(id => { const u = QMAP[id].u; cnt[u] = (cnt[u] || 0) + 1; });
      ok('paper ' + k + ' has 48 unique questions', ids.length === 48 && new Set(ids).size === 48);
      ok('paper ' + k + ' follows the topic mix', Object.keys(PAPER).every(u => cnt[u] === PAPER[u]));
      ok('paper ' + k + ' is the same every time', paperIds(k).join() === ids.join());
    }
    ok('papers differ', paperIds(1).join() !== paperIds(2).join());
    click('startPaper', 2); ok('paper starts with 60 minutes', mock && mock.p === 2 && mock.ids.length === 48 && Math.abs(mock.end - Date.now() - 3600e3) < 5e3);
    submitMock(false); ok('paper result kept', S.mocks[S.mocks.length - 1].p === 2 && paperBest(2) !== null);
    ok('weak units suggested', !!document.querySelector('#main .unit-row .btn'));
    mock = null; saveLive();

    const ex = new Date(); ex.setDate(ex.getDate() + 30); S.exam = dayKey(ex);
    const plan = buildPlan();
    ok('plan has one day per day left', plan.length === 30 && plan[0].date === dayKey());
    ok('plan covers every unit', Object.keys(UNITS).every(u => plan.some(d => d.tasks.some(t => t.u === u))));
    ok('plan has full papers', plan.filter(d => d.tasks.some(t => t.k === 'mock')).length >= 3);
    ok('plan ends with revision', plan[29].tasks[0].k === 'formulas' && plan[28].tasks[0].k === 'mistakes');
    go('plan'); ok('plan page shows today', document.querySelectorAll('#main .task').length === plan[0].tasks.length);
    click('planTick', plan[0].date + '|0'); ok('task can be ticked', taskDone(plan[0].date, plan[0].tasks[0], 0));
    click('planTick', plan[0].date + '|0'); ok('task can be unticked', !taskDone(plan[0].date, plan[0].tasks[0], 0));
    go('dash'); ok('dashboard shows today\u2019s plan', document.querySelectorAll('#main .task').length === plan[0].tasks.length);
    S.exam = ''; go('dash'); ok('dashboard offers a plan', !!document.querySelector('.planhint'));

    S.level = 3; const empty = Object.keys(UNITS).find(u => !Q.some(x => x.u === u && qLevel(x) === 3));
    if (empty) { session = null; click('practice', empty); ok('empty level asks instead of dead click', $('modal').classList.contains('on')); closeModal(); }
    S.level = 'all';

    Q.forEach(x => ok('question ' + x.id + ' valid', UNITS[x.u] && x.o.length === 4 && x.a >= 0 && x.a < 4 && new Set(x.o).size === 4 && x.e));

    if (saved === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, saved);
    if (savedLive === null) localStorage.removeItem(LIVE_KEY); else localStorage.setItem(LIVE_KEY, savedLive);
    S = load(); go('dash');
  } catch (e) { errors.push('threw: ' + e.message); }
  window.onerror = was;
  return {subject: SUBJ, errors, passed: Object.values(checks).filter(Boolean).length, total: Object.keys(checks).length};
})()
