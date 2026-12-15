var TRACKS = Object.assign({}, TRACKS1, TRACKS2);

var KEY_HINTS = [
  /customer|people|help/i, /team|coworker|together/i, /fast|busy|quick|pace|pressure/i,
  /safe|safety|careful/i, /organiz|detail|check|list/i, /learn|train|practice/i,
  /calm|listen|patient/i, /manager|supervisor|lead/i, /time|schedule|early|reliable/i
];

var state = {track:null, i:0, answers:[], scores:[]};

var pills = document.getElementById('pills');
Object.keys(TRACKS).forEach(function(k){
  var b = document.createElement('button');
  b.textContent = k;
  b.onclick = function(){ startQuiz(k); };
  pills.appendChild(b);
});

function startQuiz(track){
  state.track = track; state.i = 0; state.answers = []; state.scores = [];
  document.getElementById('start').classList.add('hidden');
  document.getElementById('results').classList.add('hidden');
  document.getElementById('quiz').classList.remove('hidden');
  showQ();
}

function showQ(){
  var qs = TRACKS[state.track];
  var q = qs[state.i];
  document.getElementById('qnum').textContent = 'QUESTION ' + (state.i+1) + ' OF ' + qs.length + ' · ' + state.track.toUpperCase();
  document.getElementById('qtext').textContent = q.q;
  document.getElementById('qwhy').textContent = q.why;
  var ta = document.getElementById('ans');
  ta.value = state.answers[state.i] || '';
  updateBtn();
  document.getElementById('barfill').style.width = (state.i / qs.length * 100) + '%';
  ta.focus();
}

function words(txt){ return txt.trim().split(/\s+/).filter(Boolean).length; }

function updateBtn(){
  var ok = words(document.getElementById('ans').value) >= 5;
  var btn = document.getElementById('nextBtn');
  btn.disabled = !ok;
  btn.textContent = state.i === TRACKS[state.track].length - 1 ? 'Score my answers' : 'Next question';
  var w = words(document.getElementById('ans').value);
  document.getElementById('count').textContent = ok ? w + ' words' : 'at least a few words';
}

document.getElementById('ans').addEventListener('input', updateBtn);

document.getElementById('nextBtn').onclick = function(){
  state.answers[state.i] = document.getElementById('ans').value;
  state.i++;
  if(state.i < TRACKS[state.track].length){ showQ(); }
  else { scoreAll(); }
};

function scoreOne(q, txt){
  var t = txt.toLowerCase();
  var n = words(txt);
  var pts = 0, hits = [], misses = [];
  if(n >= 35){ pts += 2; hits.push('enough detail'); }
  else if(n >= 20){ pts += 1; hits.push('decent length'); }
  else { misses.push('aim for three or four full sentences'); }
  var concrete = /\d/.test(t) || /(for example|for instance|last year|last month|last summer|once|i remember|at my|in high school|volunteer)/.test(t);
  if(concrete){ pts += 2; hits.push('a real example'); }
  else { misses.push('a real example from school, a job, volunteering, or a team'); }
  if(/i (helped|handled|organized|organised|led|learned|learnt|worked|volunteered|managed|trained|fixed|cleaned|stocked|greeted|answered|created|checked|calmed|called|reported|asked|made|kept|showed|used|set up|took|told|explained|stayed|followed)/.test(t)){ pts += 1; hits.push('action words'); }
  else { misses.push('start sentences with what you did, like "I helped..." or "I organized..."'); }
  var kw = q.about.toLowerCase().split(/ and | or /);
  if(kw.some(function(k){ return t.indexOf(k.split(', ')[0]) > -1; })){ pts += 1; hits.push('answers what they asked'); }
  else { misses.push('touch on ' + q.about); }
  if(/(kind of|sort of|stuff like that|i guess|idk|you know|whatever)/.test(t)){ pts -= 1; misses.push('swap filler like "kind of" or "stuff like that" for a direct answer'); }
  pts = Math.max(0, Math.min(6, pts));
  return {pts:pts, hits:hits, misses:misses};
}

function scoreAll(){
  var qs = TRACKS[state.track];
  var total = 0, detail = [];
  qs.forEach(function(q, idx){
    var s = scoreOne(q, state.answers[idx]);
    total += s.pts;
    detail.push({q:q, s:s, n:idx+1});
  });
  var pct = Math.round(total / (qs.length * 6) * 100);
  document.getElementById('quiz').classList.add('hidden');
  document.getElementById('results').classList.remove('hidden');
  document.getElementById('score').textContent = pct;
  var v, vs;
  if(pct >= 85){ v = 'Hire-ready practice round.'; vs = 'This reads like someone who walks in prepared. Keep this energy in the real one.'; }
  else if(pct >= 70){ v = 'Solid. Two fixes away.'; vs = 'You sound believable. The fix list below closes the gap.'; }
  else if(pct >= 50){ v = 'Good bones. Work the fix list.'; vs = 'The thinking is there; the details are not yet. Do it again with the fixes.'; }
  else { v = 'First draft. Run it again.'; vs = 'Totally normal for a first pass. Read the fixes, then take it again, it scores instantly.'; }
  document.getElementById('verdict').textContent = v;
  document.getElementById('verdictSub').textContent = vs;

  var fixes = detail.slice().sort(function(a,b){ return a.s.pts - b.s.pts; }).slice(0,3);
  var ol = document.getElementById('fixes');
  ol.innerHTML = '';
  fixes.forEach(function(d){
    var li = document.createElement('li');
    var b = document.createElement('b');
    b.textContent = d.q.q + ' ';
    li.appendChild(b);
    li.appendChild(document.createTextNode(d.s.misses[0] ? 'Add ' + d.s.misses[0] + '.' : 'Tighten this one.'));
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
      p2.textContent = 'To make it stronger, add: ' + d.s.misses.join('; ') + '.';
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
