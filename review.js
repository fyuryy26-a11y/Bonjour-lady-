(() => {
  "use strict";
  const KEY = "bonjourCherieReviewV1";
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{"cards":{},"lastAssessment":null}'); } catch (_) { return {cards:{},lastAssessment:null}; } };
  const write = data => localStorage.setItem(KEY, JSON.stringify(data));
  const progress = () => { try { return JSON.parse(localStorage.getItem("bonjourCherieProgress") || '{"completed":[]}'); } catch (_) { return {completed:[]}; } };
  const now = () => Date.now();
  const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  let activeCard = null, answerVisible = false, assessment = [];
  function getCards() {
    const p = progress(), data = read(), cards = [];
    (p.completed || []).forEach(i => {
      const lesson = lessons[i];
      if (!lesson) return;
      (lesson.words || []).forEach((w,j) => {
        const id = i + ":" + j, saved = data.cards[id] || {};
        cards.push({id,fr:w[0],ar:w[1],lesson:lesson.title,dueAt:saved.dueAt || 0,streak:saved.streak || 0,interval:saved.interval || 0});
      });
    });
    return cards;
  }
  function renderReview() {
    const host = document.getElementById("reviewContent");
    if (!host) return;
    const cards = getCards(), due = cards.filter(c => c.dueAt <= now()).sort((a,b)=>a.dueAt-b.dueAt);
    const doneCount = cards.filter(c => c.dueAt > now()).length;
    const latest = read().lastAssessment;
    host.innerHTML = '<div class="review-summary"><div><b>'+cards.length+'</b><span>بطاقة تعلمتِها</span></div><div><b>'+due.length+'</b><span>بطاقة مستحقة للمراجعة</span></div><div><b>'+doneCount+'</b><span>مؤجلة لموعدها</span></div></div>'+
      '<section class="review-panel"><div class="review-panel-head"><div><span class="eyebrow">FLASHCARDS</span><h3>استرجعي المفردات</h3><p>حاولي تذكّر المعنى قبل إظهاره. لا تعتمدي على النظر إلى الإجابة مباشرة.</p></div></div>'+
      (cards.length ? '<div id="flashcardArea"></div>' : '<div class="review-empty">أكملي أول درس واجتازي اختباره، ثم ستظهر مفرداته هنا للمراجعة.</div>')+'</section>'+
      '<section class="review-panel"><span class="eyebrow">TEST CUMULATIF</span><h3>اختبار تراكمي</h3><p>أسئلة مختارة من الدروس التي أكملتِها، حتى نتحقق من بقاء المعرفة بعد الانتقال.</p><button class="primary-btn" id="startCumulative" '+(cards.length?'':'disabled')+'>ابدئي اختباراً تراكمياً</button><div id="cumulativeArea"></div>'+
      (latest ? '<p class="micro-note">آخر نتيجة: '+latest.score+'% · '+new Date(latest.at).toLocaleDateString("ar-MA")+'</p>' : '')+'</section>'+
      '<p class="review-footnote">المراجعة المتباعدة اقتراح مساعد: إذا تذكرتِ الكلمة نؤجلها تدريجياً، وإذا نسيتِها تعود قريباً. تقدّم الدروس الأصلي لا يتغير.</p>';
    if (cards.length && due.length) renderCard(due[0], due.length);
    else if (cards.length) document.getElementById("flashcardArea").innerHTML = '<div class="review-empty">أحسنتِ، لا توجد بطاقات مستحقة الآن. عودي غداً لتثبيت ما تعلمتِه، أو ابدئي الاختبار التراكمي.</div>';
    document.getElementById("startCumulative")?.addEventListener("click", startAssessment);
  }
  function renderCard(card, dueCount) {
    activeCard = card; answerVisible = false;
    const area = document.getElementById("flashcardArea");
    if (!area) return;
    area.innerHTML = '<div class="flashcard"><span class="eyebrow">'+escapeHtml(card.lesson)+'</span><div class="flashcard-word" lang="fr">'+escapeHtml(card.fr)+'</div><p>ما معنى هذه الكلمة أو العبارة؟</p><button class="secondary-btn" id="revealFlashcard">إظهار المعنى</button><div id="flashcardAnswer" class="flashcard-answer" hidden>'+escapeHtml(card.ar)+'</div><div id="flashcardActions" class="flashcard-actions" hidden><button class="secondary-btn" id="forgotWord">أحتاج إلى مراجعتها</button><button class="primary-btn" id="knewWord">تذكرتها ✓</button></div><p class="micro-note">'+dueCount+' بطاقة مستحقة الآن</p></div>';
    document.getElementById("revealFlashcard").onclick = () => { answerVisible=true; document.getElementById("flashcardAnswer").hidden=false; document.getElementById("flashcardActions").hidden=false; };
    document.getElementById("forgotWord").onclick = () => scheduleCard(card,false);
    document.getElementById("knewWord").onclick = () => scheduleCard(card,true);
  }
  function scheduleCard(card, known) {
    const data=read(), old=data.cards[card.id]||{}, intervals=[1,3,7,14,30];
    const streak=known?(old.streak||0)+1:0, interval=known?intervals[Math.min(streak-1,intervals.length-1)]:0;
    data.cards[card.id]={streak,interval,dueAt:now()+(known?interval*86400000:10*60000)};
    write(data); renderReview();
  }
  function startAssessment() {
    const p=progress(), completed=(p.completed||[]).filter(i=>lessons[i]);
    if (!completed.length) return;
    const chosen=completed.slice(-5), pool=[];
    chosen.forEach(i => (lessons[i].questions||[]).slice(0,2).forEach(q=>pool.push({q,lesson:lessons[i].title})));
    assessment=pool.slice(0,10);
    const area=document.getElementById("cumulativeArea");
    area.innerHTML='<div class="cumulative-quiz">'+assessment.map((item,i)=>'<div class="exercise" data-cumulative="'+i+'"><p>'+(i+1)+'. '+escapeHtml(item.q[0])+'</p><div class="options">'+item.q[1].map((o,j)=>'<button class="option" data-answer="'+j+'">'+escapeHtml(o)+'</button>').join("")+'</div><div class="feedback"></div></div>').join("")+'<button class="primary-btn" id="gradeCumulative">تصحيح الاختبار</button><div id="cumulativeResult"></div></div>';
    area.querySelectorAll(".exercise").forEach(ex=>ex.querySelectorAll(".option").forEach(btn=>btn.onclick=()=>{ex.querySelectorAll(".option").forEach(b=>b.classList.remove("selected"));btn.classList.add("selected");}));
    document.getElementById("gradeCumulative").onclick=gradeAssessment;
  }
  function gradeAssessment() {
    let score=0, missed=[];
    assessment.forEach((item,i)=>{
      const ex=document.querySelector('[data-cumulative="'+i+'"]'), selected=ex.querySelector(".selected"), answer=selected?Number(selected.dataset.answer):-1, correct=item.q[2];
      ex.querySelectorAll(".option").forEach((b,j)=>{b.classList.remove("correct","wrong");if(j===correct)b.classList.add("correct");if(j===answer&&j!==correct)b.classList.add("wrong");});
      if(answer===correct) score++; else missed.push(item.lesson);
    });
    const pct=Math.round(score/assessment.length*100), data=read();
    data.lastAssessment={score:pct,at:now(),count:assessment.length,missed:[...new Set(missed)]};write(data);
    document.getElementById("cumulativeResult").innerHTML='<div class="quiz-result"><strong>'+pct+'%</strong><p>'+(pct>=80?'أداء جيد. احتفظي بمراجعة المفردات حتى تثبت.':'هذه نتيجة تشخيصية وليست فشلاً. عودي إلى الدروس المشار إليها ثم أعيدي الاختبار.')+'</p>'+(missed.length?'<p>راجعي: '+[...new Set(missed)].map(escapeHtml).join('، ')+'</p>':'')+'</div>';
  }
  const originalShowView = showView;
  showView = function(name) { originalShowView(name); if(name==="review") renderReview(); };
  const nav = document.querySelector(".nav-list");
  if (nav && !nav.querySelector('[data-view="review"]')) {
    const b=document.createElement("button");b.className="nav-item";b.dataset.view="review";b.innerHTML="<span>04</span> المراجعة والإتقان";b.addEventListener("click",()=>showView("review"));nav.appendChild(b);
  }
  window.addEventListener("storage",e=>{if(e.key==="bonjourCherieProgress" && !document.getElementById("reviewView")?.hidden)renderReview();});
})();