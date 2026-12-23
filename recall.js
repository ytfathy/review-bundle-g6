// Only this sample and the renderer are shared with the anonymous demo.
const mathRecall = {
  "M4.2": [
    "Multiply as whole numbers. Count all the decimal places in both factors, then place the decimal point in the product.",
    "decimal",
    "Find 2.4 × 0.35.|24 × 35 = 840. Count 1 + 2 = 3 decimal places.|0.840 = 0.84",
    "Place the point first, then trim trailing zeros.",
    ["Estimate:2.4 × 0.35 lies between 0 and 2.4.","Whole digits:Ignore both points while multiplying. Keep zeros in the product.","Place count:Add the two decimal-place counts, including zeros after a point.","Small products:If digits run out, put zeros before them. 0.2 × 0.03 = 0.006."],
    "Tenths times hundredths give thousandths, so 840 thousandths is 0.840.",
    "Dropping the zero from 840 too soon gives 0.084"]
};

function recallModel(key) {
  if (key === 'decimal') return '<div class="rc-digits">2.<u>4</u> × 0.<u>35</u> <span>→</span> 0.<u>840</u></div><small>1 place + 2 places = 3 places</small>';
  return paidRecallModel(key);
}

const recallBySubject = new Map();
function addRecall(id, title, code, ...card) {
  const key = id+'|'+title;
  if (recallBySubject.has(key)) throw new Error('Duplicate recall lesson '+key);
  recallBySubject.set(key,{code,card});
}
addRecall("science", "Unit 4 · Lesson 1: Chemical Reactions", "SC01",
  "A chemical reaction rearranges atoms into new substances. A physical change keeps the substance the same.",
  "Reactants → rearranged atoms → products",
  "Compare melting ice with rusting iron.|Liquid water is still water. Rust has different properties from iron.|Rusting makes a new substance. Melting changes state.",
  "Boiling changes state without making a new substance.",
  ["Identity:Mass and volume depend on sample size. Compare density, melting point and solubility under matching conditions.","Property:Flammability describes what could happen. Burning is the change itself.","Evidence:Gas, light or a new solid can suggest a reaction. Confirm a new substance.","Two changes:Wax melts physically while wax vapor burns chemically."],
  "Rust has different properties from iron, whereas melted ice keeps the same water molecules.",
  "Calling every bubble a reaction");
addRecall("ess", "Lesson 10: The Vikings", "SS07",
  "Vikings were Scandinavian seafarers with varied roles. Use evidence to identify a role.",
  "Voyages / Trade / Community life",
  "A ship carrying goods suggests trade.|An outdoor assembly called the Thing points to local government.|Together these clues show a society with more than warriors.",
  "They were symbols used to write.",
  ["Homeland:Denmark, Norway and Sweden formed the Viking heartland.","Voyages:Vikings sailed to trade, raid, explore and settle.","Government:At the Thing, free members of the community met to discuss laws and disputes.","Writing:The futhark used runes. Memorial stones could honor individuals in public."],
  "Trade goods and legal assemblies support different conclusions about Viking society.",
  "Treating runes as a spoken language");
addRecall("english", "2.4 Possessive pronouns and adjectives", "EN18",
  "A possessive adjective goes before a noun. A possessive pronoun can stand alone.",
  "my → mine / her → hers / our → ours",
  "“This is our tent.” The noun follows our.|Remove the repeated noun in “That tent is our tent.”|“That tent is ours.”",
  "Use our tent before the noun or ours alone.",
  ["Before a noun:My, your, her, our and their introduce something owned.","Standing alone:Mine, yours, hers, ours and theirs replace an entire noun phrase.","Same shape:His works both ways in “his coat” and “the coat is his.”","Find the owner:Trace the possessive back to its antecedent, even if another noun is closer."],
  "Ours replaces the whole phrase our tent, so no second noun follows.",
  "Writing “ours tent”");
addRecall("german", "Modalverben konjugieren", "DE01",
  "Match the modal verb to the subject. In the present tense, ich and er/sie/es share a form.",
  "ich kann / du kannst / wir können",
  "Start with wollen and the subject du.|The du form is willst. Keep the other verb at the end.|Du willst heute spielen.",
  "The singular form is er kann.",
  ["Singular:Ich and er use kann, will or muss without an extra ending.","Du:Add st in kannst and willst. Use musst with müssen.","Plural:Wir and sie use können, wollen and müssen. Ihr takes könnt, wollt and müsst.","Formal:Sie takes the plural verb form even for one listener."],
  "Du takes willst, while spielen stays unchanged as the infinitive.",
  "Writing er kannt");

function recallLessons(id='math') {
  const {secs,qs} = BANK[id];
  const allowed = new Set(qs.map(q=>q.s));
  return secs.flatMap(({n,g},index)=>{
    if (!allowed.has(index)) return [];
    const math = id==='math';
    const entry = recallBySubject.get(id+'|'+n);
    const code = math ? n.split(' ')[0] : entry?.code;
    const card = math ? mathRecall[code] : entry?.card;
    if (!card) return [];
    const title = math ? n.slice(code.length+1) : n.replace('Point of view Point of view','Point of view').replace('Central idea Unseen passages','Unseen passages');
    return [{code,index,title,card,group:g.split(' · ').at(-1)}];
  });
}

// Turn relationships into labeled steps or paired examples without injecting markup.
function subjectModel(model, code) {
  const diagram = !window.DEMO && extendedModel(model,code);
  if (diagram) return diagram;
  const rows = model.split(' / ');
  return '<div class="rc-relations">'+rows.map(row=>{
    const parts = row.split(' → ');
    return '<div>'+parts.map(part=>'<span>'+part+'</span>').join('<b aria-hidden="true">→</b>')+'</div>';
  }).join('')+'</div>';
}
function showRecall(sub,code) {
  const {id,name}=sub;
  const lessons = recallLessons(id);
  if (!lessons.length) return examSetup(sub);
  const active = lessons.find(l=>l.code===code) || lessons[0];
  const groups = [...new Set(lessons.map(l=>l.group))];
  const at = lessons.indexOf(active);
  const link = l=>'#'+id+'/recall/'+l.code;
  const [rule,model,steps,tip,cues,why,trap] = active.card;
  document.title = active.code+' · Quick Recall | Grade 6 '+name;
  app.style.setProperty('--c',sub.c);
  app.innerHTML = `<section class="recall">
    <div class="rc-toolbar"><a class="rc-back" href="#${id}">← ${name} lessons</a>
    <select class="rc-switch" aria-label="Switch subject">${SUBJECTS.map(s=>`<option value="${s.id}" ${id===s.id?'selected':''}>${s.name}</option>`).join('')}</select></div>
    <div class="rc-head"><div><small>GRADE 6 · ${name.toUpperCase()}${['math','science','ess'].includes(id)?' · Q2':''}</small>
    <h1>Quick Recall</h1><p>Choose a lesson, review the idea and try the example.</p></div>
    <img src="img/icons/${id}.webp" alt=""></div>
    <div class="rc-layout">
    <nav aria-label="${name} recall lessons"><label for="rc-jump">Jump to lesson</label>
    <select id="rc-jump"><option disabled selected>Lesson ${at+1} of ${lessons.length} · ${active.code}</option>${lessons.map(l=>`<option value="${link(l)}">${l.code} ${l.title}</option>`).join('')}</select>
    <div class="rc-list">${groups.map(g=>`<h2>${g}</h2>${lessons.filter(l=>l.group===g).map(l=>`<a href="${link(l)}" ${l===active?'aria-current="page"':''}><b>${l.code}</b><span>${l.title}</span></a>`).join('')}`).join('')}</div></nav>
    <article class="rc-card">
    <div class="rc-count"><strong>${active.code}</strong>Lesson ${at+1} of ${lessons.length}</div>
    <h2>${active.title}</h2>
    <p>${rule}</p><div class="rc-model">${id==='math'?recallModel(model):subjectModel(model,active.code)}</div>
    <dl class="rc-cues">${cues.map(c=>{
      const split=c.indexOf(':');
      return `<div><dt>${c.slice(0,split)}</dt><dd>${c.slice(split+1)}</dd></div>`;
    }).join('')}</dl>
    <details open><summary>${id==='math'?'Worked example':'See it in action'}</summary>
    <ol>${steps.split('|').map(s=>`<li>${s}</li>`).join('')}</ol>
    <div class="rc-why"><b>Why it works</b> ${why}</div></details>
    <aside><div><b>Common trap</b> ${trap}</div><div><b>Correction</b> ${tip}</div></aside>
    <div class="rc-actions"><a class="btn" href="#${id}/practice/${active.code}">Practice This Lesson</a>
    ${at>0?`<a href="${link(lessons[at-1])}">← Previous</a>`:''}
    ${at<lessons.length-1?`<a href="${link(lessons[at+1])}">Next →</a>`:''}</div>
    </article></div></section>`;
  $('.rc-switch').onchange = e=>location.hash=e.target.value+'/recall';
  $('#rc-jump').onchange = e=>location.hash=e.target.value;
  const list = $('.rc-list'), item = $('[aria-current]',list);
  list.scrollTop = Math.max(0,item.offsetTop - list.clientHeight/2);
}
