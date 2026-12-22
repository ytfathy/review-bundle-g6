// Loaded only by demo.html. The shared grading engine receives the sample bank.
const fullCount = DEMO.full.toLocaleString('en');
const contact = 'https://wa.me/' + DEMO.number + '?text=' + encodeURIComponent('Hello, I would like to subscribe to the Grade 6 Review Bundle. How can I activate it?');

function demoOffer() {
  const panel = el('section','offer',`
    <h2>Unlock the full Grade 6 review</h2>
    <p>Get all ${fullCount} questions across ${DEMO.lessons} lessons in five subjects. Choose lessons, mix them in an exam and retry your mistakes.</p>
    <div class="row"><a class="btn" target="_blank" rel="noopener" href="${contact}">Subscribe on WhatsApp ↗</a>
    <a class="btn g" href="${document.querySelector('.full-access').href}">Full Access</a></div>`);
  return panel;
}
function showOffer() {
  const dialog = document.body.appendChild(el('dialog','', '<form method="dialog"><button class="btn g">Close</button></form>'));
  dialog.setAttribute('aria-label','Full Grade 6 subscription');
  dialog.append(demoOffer());
  dialog.onclose = () => dialog.remove();
  dialog.showModal();
}
function demoHome() {
  document.title = 'Free demo | Grade 6 Review';
  app.style.setProperty('--c','var(--navy)');
  const done = SUBJECTS.reduce((n,s)=>n+solved(s),0);
  const total = SUBJECTS.reduce((n,s)=>n+TOTALS[s.id],0);
  app.innerHTML = `<div class="hero"><div><span class="badge">Free demo</span><h1>Choose a subject</h1>
    <p class="sub">Try one lesson per subject. Check each answer and retry mistakes.</p></div>
    <p class="all"><b>${done}</b> of ${total} questions answered<progress max="${total}" value="${done}" aria-hidden="true"></progress></p></div>
    <nav class="tiles">${SUBJECTS.map((s,i)=>{
      const {secs,qs} = BANK[s.id];
      return `<a class="tile" href="#${s.id}" style="--c:${s.c};--d:${i}">
        <span class="stage"><img src="img/icons/${s.id}.webp" alt=""></span>
        <span class="info"><b>${s.name}</b><small>${secs[qs[0].s].n}</small></span>
        <span class="meter"><progress max="${qs.length}" value="${solved(s)}" aria-hidden="true"></progress>
        <small>${solved(s)} of ${qs.length} answered <strong>→</strong></small></span></a>`;
    }).join('')}
    <button class="tile unlock"><span class="badge">Subscription</span><b>${fullCount} questions</b>
    <span>Unlock all ${DEMO.lessons} lessons and build exams across topics.</span><strong>How to subscribe →</strong></button></nav>`;
  $('.unlock').onclick = showOffer;
}
function demoSetup(sub) {
  const {secs,qs} = BANK[sub.id], index=qs[0].s;
  document.title = sub.name+' | Grade 6 demo';
  app.style.setProperty('--c',sub.c);
  const exam = qs.slice(0,40);
  app.innerHTML = `<section class="sample">
    <strong class="badge">${sub.name} · Free lesson</strong>
    <h1>${secs[index].n}</h1>
    <div><span>${exam.length} questions available</span><button type="button" class="btn">Start Exam</button></div>
  </section>
  <a class="rc-entry" href="#${sub.id}/recall">Quick Recall →</a>
  <h2>More lessons with a subscription</h2>
  <div class="locked">${secs.map((lesson,i)=>i===index?'':`
    <button type="button"><span>${lesson.n}</span><small><span aria-hidden="true">🔒</span> Locked</small></button>`).join('')}
  </div>`;
  $('.sample button').onclick = () => examRun(sub,shuffle(exam));
  $$('.locked button').forEach(button=>button.onclick=showOffer);
}
