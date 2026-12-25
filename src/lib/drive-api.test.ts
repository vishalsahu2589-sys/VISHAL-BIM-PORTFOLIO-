import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FOLDER_MIME,
  buildDriveQuery,
  classifyDriveFile,
  formatFileSize,
} from './drive-api';

test('buildDriveQuery scopes to folder and excludes trashed files', () => {
  const q = buildDriveQuery({ folderId: 'root', filter: 'all' });
  assert.equal(q, "trashed = false and 'root' in parents");
});

test('buildDriveQuery escapes quotes in search terms and applies type filters', () => {
  const q = buildDriveQuery({ folderId: 'root', search: "Warren's Steel", filter: 'pdf' });
  assert.ok(q.includes("name contains 'Warren\\'s Steel'"));
  assert.ok(q.includes("application/pdf"));
  assert.ok(!q.includes("in parents"));
});

test('buildDriveQuery filters CAD/BIM and folders correctly', () => {
  const cad = buildDriveQuery({ folderId: 'abc123', filter: 'cad' });
  assert.ok(cad.includes("'abc123' in parents"));
  assert.ok(cad.includes('.rvt'));
  assert.ok(cad.includes('.dwg'));

  const folders = buildDriveQuery({ folderId: 'root', filter: 'folders' });
  assert.ok(folders.includes(`mimeType = '${FOLDER_MIME}'`));
});

test('formatFileSize formats bytes cleanly', () => {
  assert.equal(formatFileSize(undefined), '—');
  assert.equal(formatFileSize('512'), '512 B');
  assert.equal(formatFileSize('2048'), '2.0 KB');
  assert.equal(formatFileSize(String(5 * 1024 * 1024)), '5.0 MB');
});

test('classifyDriveFile identifies BIM, CAD, PDF, and folders', () => {
  assert.equal(classifyDriveFile({ name: 'Drawings', mimeType: FOLDER_MIME }), 'Folder');
  assert.equal(classifyDriveFile({ name: 'Villa.rvt', mimeType: 'application/octet-stream' }), 'Revit');
  assert.equal(classifyDriveFile({ name: 'Grid.dwg', mimeType: 'application/octet-stream' }), 'AutoCAD');
  assert.equal(classifyDriveFile({ name: 'Warren_Ranch.pdf', mimeType: 'application/pdf' }), 'PDF');
  assert.equal(classifyDriveFile({ name: 'Cloud.rcp', mimeType: 'application/octet-stream' }), 'ReCap');
});
