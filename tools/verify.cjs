const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/portfolio-data.js'), 'utf8'), context);
const { portfolioProjects: projects, portfolioConfig: config } = context.window;
assert.equal(fs.readFileSync(path.join(root, 'CNAME'), 'utf8').trim(), 'dawitshmels.tech');
assert(fs.readFileSync(path.join(root, 'images/Dawit_CV.pdf')).subarray(0, 4).equals(Buffer.from('%PDF')));
assert(fs.existsSync(path.join(root, config.portrait)));
assert.deepEqual([...html.matchAll(/<section id="([^"]+)"/g)].map(m => m[1]), ['home', 'services', 'work', 'graphic-work', 'motion-work', 'companies', 'about', 'contact']);
assert.equal((html.match(/class="service-card"/g) || []).length, 3);
for (const project of projects) {
  assert(project.title && project.role && project.media.length);
  for (const media of project.media) {
    if (!/^https:/.test(media.src) && !(project.category === 'Apps' && !project.hasScreenshot)) {
      assert(fs.existsSync(path.join(root, media.src)), media.src);
    }
  }
}
for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  if (!/^(https:|mailto:|tel:)/.test(match[1])) assert(fs.existsSync(path.join(root, match[1].split('?')[0])), match[1]);
}
console.log('PASS: section order, three services, project roles and media, local asset links, portrait, PDF signature, CNAME.');
