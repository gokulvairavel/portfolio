'use strict';
const root=document.documentElement;
const theme=document.querySelector('#theme-toggle');
function showTheme(){const dark=root.dataset.theme==='dark';theme.querySelector('span').textContent=dark?'☼':'☾';theme.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme')}
showTheme();
theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('gv-theme',root.dataset.theme)}catch(e){}showTheme()});
const menu=document.querySelector('#menu-toggle'),nav=document.querySelector('#nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');menu.querySelector('span').textContent='☰'}
menu.addEventListener('click',()=>{if(nav.classList.contains('open')){closeMenu();return}nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close menu');menu.querySelector('span').textContent='×'});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
const buttons=[...document.querySelectorAll('.filter')],cards=[...document.querySelectorAll('.project')],status=document.querySelector('#filter-status');
buttons.forEach(button=>button.addEventListener('click',()=>{buttons.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});const filter=button.dataset.filter;let count=0;cards.forEach(c=>{c.hidden=filter!=='all'&&c.dataset.category!==filter;if(!c.hidden)count++});status.textContent=count+' projects shown'}));
document.querySelector('#year').textContent=new Date().getFullYear();
