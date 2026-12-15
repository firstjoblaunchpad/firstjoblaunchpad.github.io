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

var CONCRETE = /\d|(for example|for instance|last year|last month|last summer|once|i remember|at my|in high school|volunteer|intern)/i;
var ACTIONS = /i (helped|handled|organized|organised|led|learned|learnt|worked|volunteered|managed|trained|fixed|cleaned|stocked|greeted|answered|created|checked|calmed|called|reported|asked|made|kept|showed|used|set up|took|told|explained|stayed|followed|apologized|listened|spoke)/i;
var FILLER = /\b(kind of|sort of|stuff like that|i guess|idk|you know|whatever|kinda)\b/i;

function scoreOne(q, txt){
  var t = txt.toLowerCase();
  var n = words(txt);
  var pts = 0, hits = [], misses = [];
  if(n >= 45 && n <= 90){ pts += 1; hits.push('good length'); }
  else if(n > 90){ pts += 1; hits.push('plenty of detail'); misses.push({k:'tight', m:'tighten to your best 90 words so the ending lands'}); }
  else { misses.push({k:'len', m:'build this to 45-90 words. Right now it is ' + n}); }
  if(CONCRETE.test(t)){ pts += 1; hits.push('a real example'); }
  else { misses.push({k:'ex', m:'one real example from school, a job, volunteering, or a team'}); }
  if(ACTIONS.test(t)){ pts += 1; hits.push('action words'); }
  else { misses.push({k:'act', m:'start sentences with what you did, like "I helped..." or "I organized..."'}); }
  if(q.steps){
    var present = [], missing = [];
    q.steps.forEach(function(s){
      if(s.r.test(t)){ present.push(s.n); } else { missing.push(s.n); }
    });
    if(present.length === q.steps.length){ pts += 2; }
    else if(present.length){ pts += 1; }
    if(present.length){ hits.push(present.join(', ')); }
    if(missing.length){ misses.push({k:'step', m:'cover the steps for this one: ' + missing[0]}); }
  } else {
    var kw = q.about.toLowerCase().split(/ and | or /);
    var covered = kw.some(function(k){ return t.indexOf(k.split(', ')[0]) > -1; });
    if(covered){ pts += 1; hits.push('answers what they asked'); }
    else { misses.push({k:'step', m:'touch on ' + q.about}); }
  }
  if(q.money){
    if(/(need the money|need money|paycheck|bills to pay|the pay\b|income)/.test(t)){
      misses.unshift({k:'money', m:'lead with the skill or the setting, not needing the money'});
    } else {
      hits.push('strong reason, not just the paycheck');
    }
  }
  var f = t.match(FILLER);
  if(f){ pts -= 1; misses.push({k:'fill', m:'swap "' + f[0] + '" for a direct answer'}); }
  pts = Math.max(0, Math.min(6, pts));
  return {pts:pts, hits:hits, misses:misses};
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
    var s = scoreOne(q, state.answers[idx] || '');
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
  var pad = ['ex','act','close'];
  for(var p = 0; p < pad.length && keys.length < 3; p++){
    if(keys.indexOf(pad[p]) === -1){ keys.push(pad[p]); agg[pad[p]] = {label: FIX_LABELS[pad[p]], qs: []}; }
  }
  keys = keys.slice(0, 3);
  var ol = document.getElementById('fixes');
  ol.innerHTML = '';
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
  document.getElementById('start').classList.remove('hidden');
  window.scrollTo(0, 0);
};
