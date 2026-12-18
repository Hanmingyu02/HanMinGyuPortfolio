import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {site,menu,projects,internship,experiences,education,certifications,languages,awards} from '../src/data/portfolio.mjs';
const home=await readFile('dist/index.html','utf8');
assert.equal(menu.length,5);assert.equal(experiences.length,3);assert.equal(projects.length,3);assert.equal(education.length,5);assert.equal(certifications.length,3);assert.deepEqual(languages,[['TOEIC Speaking(토익스피킹)','IH','2026.08.09']]);assert.equal(awards.length,5);
assert.deepEqual(menu.map(x=>x[1]),['현장실습','프로젝트','교육사항','자격증·어학','수상내역']);
for(const [id] of menu)assert(home.includes(`id="${id}"`));
assert.equal((home.match(/class="award-card"/g)||[]).length,5);
assert(home.includes(internship.focus));
assert(home.indexOf('86.33% → 95.00%') < home.indexOf('실종·목격 제보와 입양 정보를 연결하는'));
assert.equal((home.match(/class="experience-card"/g)||[]).length,3);
assert(home.includes('<header class="home-contents">'));
assert(!home.includes('internship-quick-summary'));
for (const x of experiences) assert(home.includes(`<p>${x.summary}</p>`));
assert(!home.includes('기여도 약'));
for (const p of projects) assert(home.includes(p.cardImpact));
assert.equal((home.match(/class="profile-project-row profile-featured-project"/g)||[]).length,1);
assert(home.includes(`class="profile-project-row profile-featured-project" href="${site.base}/projects/luno/"`));

assert.equal(new Set(awards.map(a=>a[0]+a[3])).size,5);
for(const p of projects){const page=await readFile(`dist/projects/${p.slug}/index.html`,'utf8');for(let j=0;j<10;j++)assert(page.includes(`id="part-${j}"`));assert(page.includes(p.summary));assert(page.includes(`기여도 약 ${p.contribution}%`));assert(page.includes('rel="canonical"'));}
for(const page of ['dist/index.html',...projects.map(p=>`dist/projects/${p.slug}/index.html`)]){
 const html=await readFile(page,'utf8');for(const m of html.matchAll(/<img\b[^>]*>/g))assert(/alt="[^"]+"/.test(m[0]));
 for(const m of html.matchAll(/href="([^"]+)"/g)){
 const h=m[1];if(h.startsWith(site.base+'/')){const file=h.slice(site.base.length+1).split('#')[0];if(file)await access('dist/'+file+(file.endsWith('/')?'index.html':''));}
 if(h.startsWith('#')&&h.length>1)assert(html.includes(`id="${h.slice(1)}"`));
 }
}
console.log('PASS: content counts, five menu names/anchors, 3×10 case study sections, award uniqueness, image alt, canonical and internal file links.');
