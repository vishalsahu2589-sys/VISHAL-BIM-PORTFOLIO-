import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STUDIO,
  PROJECTS,
  MATERIAL_SYSTEMS,
  TIMELINE_PHASES,
  EXPERIENCE,
  EDUCATION,
  filterProjectsByCategory,
  filterMaterialsByFamily,
  findProjectBySlug,
  getNextProject,
  isValidEmail,
  validateInquiry,
  getProjectCategories,
  getMaterialFamilies,
} from './portfolio-logic';

test('studio profile matches Vishal Sahu resume details', () => {
  assert.equal(STUDIO.name, 'Vishal Sahu');
  assert.equal(STUDIO.email, 'vishal.sahu0411@gmail.com');
  assert.equal(STUDIO.phone, '+91 8384060644');
  assert.equal(EXPERIENCE.length, 2);
  assert.equal(EDUCATION.length, 2);
});

test('filterProjectsByCategory returns all projects when All or empty', () => {
  assert.equal(filterProjectsByCategory(PROJECTS, 'All').length, PROJECTS.length);
  assert.equal(filterProjectsByCategory(PROJECTS, '').length, PROJECTS.length);
});

test('filterProjectsByCategory filters accurately case-insensitively', () => {
  const steel = filterProjectsByCategory(PROJECTS, 'steel detailing');
  assert.equal(steel.length, 3);
  assert.ok(steel.every((p) => p.category === 'Steel Detailing'));

  const scan = filterProjectsByCategory(PROJECTS, 'Scan to BIM');
  assert.equal(scan.length, 1);
  assert.equal(scan[0].slug, 'scan-to-bim-as-built');
});

test('findProjectBySlug returns exact project or defaults cleanly', () => {
  const exact = findProjectBySlug(PROJECTS, 'two-storey-residential-villa');
  assert.equal(exact.name, '2-Storey Residential Villa');

  const fallback = findProjectBySlug(PROJECTS, 'nonexistent-slug');
  assert.equal(fallback.slug, 'warren-ranch-high-school');

  const emptyFallback = findProjectBySlug(PROJECTS, null);
  assert.equal(emptyFallback.slug, 'warren-ranch-high-school');
});

test('getNextProject wraps cyclically around the list', () => {
  const first = getNextProject(PROJECTS, PROJECTS[PROJECTS.length - 1].slug);
  assert.equal(first.slug, PROJECTS[0].slug);

  const second = getNextProject(PROJECTS, PROJECTS[0].slug);
  assert.equal(second.slug, PROJECTS[1].slug);
});

test('filterMaterialsByFamily filters systems accurately', () => {
  assert.equal(filterMaterialsByFamily(MATERIAL_SYSTEMS, 'All').length, MATERIAL_SYSTEMS.length);
  const bim = filterMaterialsByFamily(MATERIAL_SYSTEMS, 'BIM Modeling');
  assert.equal(bim.length, 2);
  assert.ok(bim.every((m) => m.family === 'BIM Modeling'));
});

test('isValidEmail validates common formats and rejects malformed addresses', () => {
  assert.equal(isValidEmail('vishal.sahu0411@gmail.com'), true);
  assert.equal(isValidEmail('  recruiter@company.co.in  '), true);
  assert.equal(isValidEmail(''), false);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('missing@domain'), false);
});

test('validateInquiry catches missing fields and passes complete briefs', () => {
  const invalid = validateInquiry({
    name: 'A',
    email: 'bad',
    typology: '',
    lodTarget: '',
    brief: 'too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.typology);
  assert.ok(invalid.errors.lodTarget);
  assert.ok(invalid.errors.brief);

  const valid = validateInquiry({
    name: 'Amit Sharma',
    email: 'amit@uniquecivil.in',
    typology: 'Scan to BIM',
    lodTarget: 'Autodesk ReCap → Revit',
    brief: 'Need point cloud processing in ReCap and an as-built Revit model for a commercial site.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('category and family selectors include All and unique entries', () => {
  const cats = getProjectCategories(PROJECTS);
  assert.equal(cats[0], 'All');
  assert.equal(new Set(cats).size, cats.length);

  const fams = getMaterialFamilies(MATERIAL_SYSTEMS);
  assert.equal(fams[0], 'All');
  assert.equal(new Set(fams).size, fams.length);
  assert.equal(TIMELINE_PHASES.length, 6);
});
