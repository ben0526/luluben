import {motionPreference,reveal,observeReveal,cancelReveal,clamp01} from '../../js/motion.js';
const group = document.querySelector('[data-reveal-group]');
const replay = group.querySelector('[data-replay]');
let disconnectReveal = observeReveal(group);
replay.hidden = false;
replay.addEventListener('click',()=>{disconnectReveal?.();reveal(group);});
const micro = document.querySelector('[data-micro]');
micro.addEventListener('click',()=>micro.setAttribute('aria-pressed',String(micro.getAttribute('aria-pressed') !== 'true')));
const story = document.querySelector('[data-story]');
const stage = story.querySelector('.story-stage');
const steps = [...story.querySelectorAll('[data-step]')];
const words = ['Structure.','Contrast.','Rhythm.'];
const labels = ['01 / STRUCTURE','02 / CONTRAST','03 / MOTION'];
let scheduled = false;
function updateStory() {
  scheduled = false;
  const rect = story.getBoundingClientRect();
  const target = innerHeight*.53;
  const progress = clamp01((target-rect.top)/Math.max(1,rect.height));
  let index = 0;
  for(let i=0;i<steps.length;i++) if(steps[i].getBoundingClientRect().top <= target) index=i;
  if(stage.dataset.stage !== String(index)) {
    stage.dataset.stage = String(index);
    stage.querySelector('[data-stage-word]').textContent=words[index];
    stage.querySelector('[data-stage-label]').textContent=labels[index];
    stage.querySelector('[data-stage-number]').textContent=`0${index+1} — 03`;
  }
  stage.querySelector('[data-story-progress]').style.transform=`scaleX(${progress})`;
}
function queueStory() { if(!scheduled){scheduled=true;requestAnimationFrame(updateStory);} }
story.classList.add('is-enhanced');
addEventListener('scroll',queueStory,{passive:true});addEventListener('resize',queueStory);queueStory();
const control = document.querySelector('#progress');
const scrub = document.querySelector('.scrub-object');
const output = document.querySelector('#progress-value');
function updateScrub(){const t=Number(control.value)/100;output.value=`${control.value}%`;scrub.style.transform=`translateX(${(t-.5)*70}%) rotate(${(t-.5)*40}deg) scale(${.85+t*.3})`;}
control.closest('.scrub-controls').hidden=false;control.addEventListener('input',updateScrub);updateScrub();
motionPreference.addEventListener('change',()=>{if(motionPreference.matches){disconnectReveal?.();cancelReveal(group);}queueStory();});
