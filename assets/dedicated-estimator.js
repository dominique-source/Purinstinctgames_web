const commercial = window.piSchoolCommercial;
const estimator = commercial.estimator;
const estimateRoot = document.getElementById('configuration');
const estimateField = id => document.getElementById(id);
const estimateEnglish = () => document.documentElement.lang === 'en';
const estimateText = fr => estimateEnglish() ? window.piTranslations[fr] ?? fr : fr;
function readEstimate() {
  return {students:estimateField('students').value,reinforcements:estimateField('reinforcements').value,
    extraClasses:estimateField('extra-classes').value,multipleBlocks:false};
}
function updateEstimate() {
  const raw=readEstimate(),result=estimator.calculate(raw);
  const money=cents=>new Intl.NumberFormat(estimateEnglish()?'en-CA':'fr-CA',{style:'currency',currency:estimator.policy.currency,currencyDisplay:'narrowSymbol',minimumFractionDigits:0,maximumFractionDigits:2}).format(cents/100);
  const count=n=>new Intl.NumberFormat(estimateEnglish()?'en-CA':'fr-CA').format(n);
  const set=(id,value)=>estimateField(id).textContent=value;
  const interpolate=(fr,values)=>estimateText(fr).replace(/\{(\w+)\}/g,(_,key)=>values[key]);
  for(const id of ['students','reinforcements']) {
    const input=estimateField(id),number=input.valueAsNumber;
    const valid=input.value.trim()!==''&&Number.isInteger(number)&&number>=Number(input.min)&&number<=Number(input.max);
    input.setAttribute('aria-invalid',String(!valid));
  }
  set('estimate-error',result?'':estimateText('Saisissez un nombre entier d’élèves supérieur à zéro et un nombre entier d’intervenants égal ou supérieur à zéro.'));
  estimateField('estimate-custom-help').hidden=raw.extraClasses!=='custom';
  set('estimate-scope',estimateText(result?.customClinics?'Estimation hors cliniques sur mesure et déplacement':'Budget estimé avant déplacement'));
  set('estimate-program-label',interpolate('Programme · {count} élèves',{count:result?count(result.configuration.students):'—'}));
  set('estimate-staff-label',result&&result.configuration.reinforcements?result.configuration.reinforcements===1?estimateText('1 intervenant supplémentaire'):interpolate('{count} intervenants supplémentaires',{count:count(result.configuration.reinforcements)}):estimateText('Intervenants supplémentaires'));
  set('estimate-clinics-label',result&&!result.customClinics&&result.configuration.extraClasses!=='0'?result.configuration.extraClasses==='1'?estimateText('1 classe supplémentaire de clinique'):interpolate('{count} classes supplémentaires de clinique',{count:result.configuration.extraClasses}):estimateText('Classes supplémentaires de clinique'));
  set('estimate-base',result?money(result.baseCents):'—');
  set('estimate-staff',!result?'—':result.configuration.reinforcements?'+'+money(result.reinforcementCents):estimateText('Aucun ajouté'));
  set('estimate-clinics',!result?'—':result.customClinics?estimateText('Supplément à préciser'):result.configuration.extraClasses!=='0'?'+'+money(result.clinicCents):estimateText('Aucune ajoutée'));
  set('estimate-total',result?money(result.estimatedCents):'—');
  set('estimate-per-student',result?interpolate('{amount} par élève',{amount:money(result.perStudentCents)}):'—');
  const link=estimateRoot.querySelector('[data-school-proposal]');
  link.setAttribute('aria-disabled',String(!result));if(result)link.setAttribute('href','#contact');else link.removeAttribute('href');
  document.dispatchEvent(new CustomEvent('pi:configuration'));
}
// Existing shared links are read once. They are never overwritten or deleted.
try {
  const raw=JSON.parse(new URL(location.href).searchParams.get('configuration'));
  const restored=estimator.restore(raw);
  if(restored){
    for(const [id,key] of [['students','students'],['reinforcements','reinforcements'],['extra-classes','extraClasses']])estimateField(id).value=restored.value[key];
    estimateField('estimate-restored').hidden=!restored.legacy;
  }
}catch{/* Malformed shared links do not replace the visible defaults. */}
window.piSchoolConfiguration=()=>estimator.configuration(readEstimate());
estimateRoot.addEventListener('input',updateEstimate);
estimateRoot.addEventListener('change',updateEstimate);
estimateRoot.addEventListener('click',event=>{
  const button=event.target.closest('[data-estimate-step]');if(!button)return;
  const input=estimateField(button.getAttribute('aria-controls')),step=Number(button.dataset.estimateStep);
  const current=input.valueAsNumber;
  input.value=String(Math.min(Number(input.max),Math.max(Number(input.min),Number.isFinite(current)?current+step:Number(input.min))));
  input.dispatchEvent(new Event('input',{bubbles:true}));
});
document.addEventListener('pi:language',updateEstimate);
updateEstimate();

