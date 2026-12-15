var TRACKS = Object.assign({}, TRACKS1, TRACKS2);

Object.keys(TRACKS).forEach(function(tr){
  var cs = (typeof QCHECKS !== 'undefined' && QCHECKS[tr]) || {};
  TRACKS[tr].forEach(function(q, i){
    var c = cs[i];
    if(c){
      if(c.steps){ q.steps = c.steps; }
      if(c.money){ q.money = true; }
    }
  });
});

var state = {track:null, i:0, answers:[]};

var pills = document.getElementById('pills');
Object.keys(TRACKS).forEach(function(k){
  var b = document.createElement('button');
  b.textContent = k;
  b.onclick = function(){ startQuiz(k); };
  pills.appendChild(b);
});

function startQuiz(track){
  state.track = track; state.i = 0; state.answers = [];
  var fs = document.getElementById('fixstrip'); if(fs){ fs.style.display = 'none'; }
  document.getElementById('start').classList.add('hidden');
  document.getElementById('results').classList.add('hidden');
  document.getElementById('quiz').classList.remove('hidden');
  showQ();
}

function showQ(){
  var qs = TRACKS[state.track];
  var q = qs[state.i];
  document.getElementById('qnum').textContent = 'QUESTION ' + (state.i+1) + ' OF ' + qs.length + ' \u00b7 ' + state.track.toUpperCase();
  document.getElementById('qtext').textContent = q.q;
  document.getElementById('qwhy').textContent = q.why;
  var ta = document.getElementById('ans');
  ta.value = state.answers[state.i] || '';
  document.getElementById('backBtn').disabled = state.i === 0;
  updateBtn();
  document.getElementById('barfill').style.width = (state.i / qs.length * 100) + '%';
  ta.focus();
}

function words(txt){ return txt.trim().split(/\s+/).filter(Boolean).length; }

function updateBtn(){
  var ta = document.getElementById('ans');
  var w = words(ta.value);
  var ok = w >= 5;
  var btn = document.getElementById('nextBtn');
  btn.disabled = !ok;
  btn.textContent = state.i === TRACKS[state.track].length - 1 ? 'Score my answers' : 'Next question';
  document.getElementById('count').textContent = ok ? w + ' words' : 'at least a few words';
}

document.getElementById('ans').addEventListener('input', updateBtn);

document.getElementById('backBtn').onclick = function(){
  if(state.i > 0){ state.i--; showQ(); }
};

document.getElementById('nextBtn').onclick = function(){
  state.answers[state.i] = document.getElementById('ans').value;
  state.i++;
  if(state.i < TRACKS[state.track].length){ showQ(); }
  else { scoreAll(); }
};

var CONCRETE = /\d|(for example|for instance|last year|last month|last summer|once|i remember|at my|in high school|volunteer|intern|when i|one time|at the|during|there was|i had|i've helped|i've worked|my first|we had)/i;
var ACTIONS = /i (helped|handled|organized|organised|led|learned|learnt|worked|volunteered|managed|trained|fixed|cleaned|stocked|greeted|answered|created|checked|calmed|called|reported|asked|made|kept|showed|used|set up|took|told|explained|stayed|followed|apologized|listened|spoke)/i;
var FILLER = /\b(kind of|sort of|stuff like that|i guess|idk|you know|whatever|kinda)\b/i;

function scoreOne(q, txt, idx){
  var t = txt.toLowerCase();
  var n = words(txt);
  var pts = 0, hits = [], misses = [];
  if(n >= 45 && n <= 90){ pts += 1; hits.push('good length'); }
  else if(n > 90){ pts += 1; hits.push('plenty of detail'); misses.push({k:'tight', m: missMsg('tight', idx)}); }
  else { misses.push({k:'len', m: missMsg('len', idx) + ' ' + n}); }
  if(CONCRETE.test(t)){ pts += 1; hits.push('a real example'); }
  else { misses.push({k:'ex', m: missMsg('ex', idx)}); }
  if(ACTIONS.test(t)){ pts += 1; hits.push('action words'); }
  else { misses.push({k:'act', m: missMsg('act', idx)}); }
  if(q.steps){
    var present = [], missing = [];
    q.steps.forEach(function(s){
      if(s.r.test(t)){ present.push(s.n); } else { missing.push(s.n); }
    });
    if(present.length === q.steps.length){ pts += 2; }
    else if(present.length){ pts += 1; }
    if(present.length){ hits.push(present.join(', ')); }
    if(missing.length){ var qt = QTYPE[idx] || 'about'; misses.push({k:'step', m: QTYPE_STEP[qt] + ': ' + missing.slice(0,2).join(' then ')}); }
  } else {
    var kw = q.about.toLowerCase().split(/ and | or /);
    var covered = kw.some(function(k){ return t.indexOf(k.split(', ')[0]) > -1; });
    if(covered){ pts += 1; hits.push('answers what they asked'); }
    else { misses.push({k:'step', m:'touch on ' + q.about}); }
  }
  if(q.money){
    if(/(need the money|need money|paycheck|bills to pay|the pay\b|income)/.test(t)){
      misses.unshift({k:'money', m: missMsg('money', idx)});
    } else {
      hits.push('strong reason, not just the paycheck');
    }
  }
  var f = t.match(FILLER);
  if(f){ pts -= 1; misses.push({k:'fill', m:'swap "' + f[0] + '" for a direct answer'}); }
  pts = Math.max(0, Math.min(6, pts));
  return {pts:pts, hits:hits, misses:misses};
}

var QTYPE = ['about','motivation','conflict','pressure','teamwork','safety'];

var QTYPE_STEP = {
  about: 'Keep it work and school focused, connected to the job. Missing',
  motivation: 'Name the specific pull toward this role. Missing',
  conflict: 'Stay calm, own it, fix it, follow up. Missing',
  pressure: 'Prioritize, stay accurate, lean on the team. Missing',
  teamwork: 'They want what you did, not just what happened. Missing',
  safety: 'This one has a right direction. Missing'
};

var VAR = {
  len: [
    'build this to 45-90 words. Right now it is',
    'give it some room, 45-90 words. Right now it is',
    'flesh it out to 45-90 words. Right now it is'
  ],
  tight: [
    'cut the setup and end on the result, 90 words max',
    'trim to your strongest 90 words so the ending lands',
    'tighten this down, your best 90 words beat a long answer'
  ],
  ex: [
    'make it feel lived-in with one short real example',
    'anchor it in one real moment: what happened, what you did, how it ended',
    'one specific example would make it land, school or a shift counts'
  ],
  act: [
    'make it stronger by leading with an action: "I noticed... then I..."',
    'start with what you did: "I organized..." beats "I was responsible for..."',
    'lead with the doing. What did you actually handle first?'
  ],
  money: [
    'lead with the skill or the setting, not needing the money',
    'keep the paycheck out of it, lead with what draws you to the work'
  ],
  fill: [
    'swap that filler for a direct answer',
    'cut it and say the thing straight'
  ],
  close: [
    'end with where it landed or what you want next',
    'finish on an outcome: what changed, what you want next'
  ]
};

function missMsg(k, idx){
  var pool = VAR[k];
  return pool[idx % pool.length];
}

var FIX_LABELS = {
  len: 'Build each answer to 45-90 words',
  tight: 'Tighten long answers to your best 90 words',
  ex: 'Add one real example',
  act: 'Start sentences with what you did',
  step: 'Cover every step the question asks for',
  money: 'Lead with the job, not the paycheck',
  fill: 'Cut filler words',
  close: 'End each answer with where it landed or what you want next'
};

function scoreAll(){
  var qs = TRACKS[state.track];
  var total = 0, detail = [];
  qs.forEach(function(q, idx){
    var s = scoreOne(q, state.answers[idx] || '', idx);
    total += s.pts;
    detail.push({q:q, s:s, n:idx+1});
  });
  var pct = Math.round(total / (qs.length * 6) * 100);
  document.getElementById('quiz').classList.add('hidden');
  document.getElementById('results').classList.remove('hidden');
  document.getElementById('score').textContent = pct + '/100';
  var v, vs;
  if(pct >= 85){ v = 'Hire-ready practice round.'; vs = 'This reads like someone who walks in prepared. Keep this energy in the real one.'; }
  else if(pct >= 70){ v = 'Solid. Two fixes away.'; vs = 'You sound believable. The fix list below closes the gap.'; }
  else if(pct >= 50){ v = 'Good bones. Work the fix list.'; vs = 'The thinking is there, the details are not yet. Do it again with the fixes.'; }
  else { v = 'First draft. Run it again.'; vs = 'Totally normal for a first pass. Read the fixes, then take it again, it scores instantly.'; }
  document.getElementById('verdict').textContent = v;
  document.getElementById('verdictSub').textContent = vs;

  var agg = {};
  detail.forEach(function(d){
    d.s.misses.forEach(function(m){
      if(!agg[m.k]){ agg[m.k] = {label: FIX_LABELS[m.k], qs: []}; }
      if(agg[m.k].qs.indexOf(d.n) === -1){ agg[m.k].qs.push(d.n); }
    });
  });
  var keys = Object.keys(agg).sort(function(a,b){ return agg[b].qs.length - agg[a].qs.length; });
  keys = keys.slice(0, 3);
  state.fixes = keys.map(function(k){ return agg[k]; });
  var fh = document.getElementById('fixHead');
  if(fh){ fh.textContent = keys.length ? ('Your ' + (keys.length === 1 ? '1 thing' : keys.length + ' things') + ' to fix') : 'Nothing to fix'; }
  var ol = document.getElementById('fixes');
  ol.innerHTML = '';
  if(!keys.length){
    var li0 = document.createElement('li');
    li0.textContent = 'Every check passed on all six answers. Read them out loud once more, then walk into the interview.';
    ol.appendChild(li0);
  }
  keys.forEach(function(k){
    var li = document.createElement('li');
    var b = document.createElement('b');
    b.textContent = agg[k].label + '.';
    li.appendChild(b);
    li.appendChild(document.createTextNode(agg[k].qs.length ? ' Helps Q' + agg[k].qs.join(', Q') + '.' : ' Helps every answer.'));
    ol.appendChild(li);
  });

  var det = document.getElementById('detail');
  det.innerHTML = '';
  var card = document.createElement('div');
  card.className = 'card';
  var h = document.createElement('h3');
  h.textContent = 'Every answer, marked';
  h.style.fontSize = '16px';
  card.appendChild(h);
  detail.forEach(function(d){
    var block = document.createElement('div');
    block.className = 'fb';
    var h3 = document.createElement('h3');
    var badge = document.createElement('span');
    var cls, label;
    if(d.s.pts >= 5){ cls = 'b-strong'; label = 'STRONG'; }
    else if(d.s.pts >= 3){ cls = 'b-good'; label = 'GOOD START'; }
    else { cls = 'b-weak'; label = 'NEEDS WORK'; }
    badge.className = 'badge ' + cls;
    badge.textContent = label;
    h3.appendChild(badge);
    h3.appendChild(document.createTextNode('Q' + d.n + '. ' + d.q.q));
    block.appendChild(h3);
    if(d.s.hits.length){
      var p = document.createElement('p');
      p.textContent = 'What worked: ' + d.s.hits.join(', ') + '.';
      block.appendChild(p);
    }
    if(d.s.misses.length){
      var p2 = document.createElement('p');
      p2.textContent = 'One thing to make it stronger: ' + d.s.misses[0].m + '.';
      block.appendChild(p2);
    }
    card.appendChild(block);
  });
  det.appendChild(card);
  document.getElementById('barfill').style.width = '100%';
  window.scrollTo(0, 0);
}

document.getElementById('againBtn').onclick = function(){
  document.getElementById('results').classList.add('hidden');
  document.getElementById('quiz').classList.remove('hidden');
  state.i = 0;
  showFixStrip();
  showQ();
  window.scrollTo(0, 0);
};

var fixstrip = document.createElement('div');
fixstrip.id = 'fixstrip';
fixstrip.className = 'card';
fixstrip.style.display = 'none';
(function(){
  var quizEl = document.getElementById('quiz');
  quizEl.insertBefore(fixstrip, quizEl.firstChild);
})();
function showFixStrip(){
  if(!state.fixes || !state.fixes.length){ fixstrip.style.display = 'none'; return; }
  fixstrip.innerHTML = '';
  var h = document.createElement('h3');
  h.textContent = 'Your fix list, right here while you retype';
  h.style.fontSize = '15px';
  fixstrip.appendChild(h);
  var ol2 = document.createElement('ol');
  state.fixes.forEach(function(f){
    var li = document.createElement('li');
    var b = document.createElement('b');
    b.textContent = f.label + '.';
    li.appendChild(b);
    li.appendChild(document.createTextNode(f.qs.length ? ' Helps Q' + f.qs.join(', Q') + '.' : ' Helps every answer.'));
    ol2.appendChild(li);
  });
  fixstrip.appendChild(ol2);
  var sw = document.createElement('button');
  sw.className = 'btn';
  sw.style.cssText = 'background:#f7f8fb;color:#2f3f7a;border:1px solid #eceef2;margin-top:10px';
  sw.textContent = 'Start a different job type instead';
  sw.onclick = function(){
    fixstrip.style.display = 'none';
    document.getElementById('quiz').classList.add('hidden');
    document.getElementById('start').classList.remove('hidden');
  };
  fixstrip.appendChild(sw);
  fixstrip.style.display = 'block';
}
