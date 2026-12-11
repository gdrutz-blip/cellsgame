/*
 * Checks the question bank and the stops. Run with:  node tests/check-questions.js
 * Exits with an error if anything is wrong.
 */
'use strict';
var fs = require('fs');
var path = require('path');

global.window = {};
require('../assets/js/stops.js');
require('../assets/js/questions.js');
require('../assets/js/common.js');
var MM = global.window.MM;

var problems = [];
function fail(msg) { problems.push(msg); }

// Stops
var ids = {};
var lastLesson = 0;
MM.STOPS.forEach(function (s) {
  if (ids[s.id]) fail('Two stops share the id ' + s.id);
  ids[s.id] = true;
  if (!/^[a-z0-9]+$/.test(s.id)) fail(s.id + ': ids may only use a to z and 0 to 9');
  if (!(s.lesson > lastLesson)) fail(s.id + ': stops must be in lesson order, one stop per lesson');
  lastLesson = s.lesson;
  ['icon', 'name', 'topic', 'lessonTitle', 'intro'].forEach(function (k) { if (!s[k]) fail(s.id + ': missing ' + k); });
  if (!s.detours || s.detours.length < 2) fail(s.id + ': needs at least 2 detours');
});
if (MM.STOPS[0].lesson !== 1) fail('The first stop should be Lesson 1');
if (lastLesson !== MM.LAST_LESSON) fail('The last stop should be Lesson ' + MM.LAST_LESSON);
MM.STOPS.forEach(function (s) {
  if (!MM.isCheckpoint(s)) return;
  s.from.forEach(function (id) {
    var f = MM.stopById(id);
    if (!f) fail(s.id + ': borrows from an unknown stop ' + id);
    else if (f.lesson >= s.lesson) fail(s.id + ': can only borrow from earlier stops, not ' + id);
    else if (MM.isCheckpoint(f)) fail(s.id + ': can’t borrow from another checkpoint');
  });
});

// Questions
var seen = {};
MM.BANK.forEach(function (q, i) {
  var where = 'Question ' + (i + 1) + ' (' + q.stop + '): ';
  if (!ids[q.stop]) fail(where + 'unknown stop');
  if (ids[q.stop] && MM.isCheckpoint(MM.stopById(q.stop))) fail(where + 'checkpoints borrow questions; give this one its own stop');
  if ((q.data || q.review) && q.stop !== 'home') fail(where + 'data and review flags are for Home Base only');
  ['q', 'hint', 'why', 'src'].forEach(function (k) { if (!q[k] || typeof q[k] !== 'string') fail(where + 'missing ' + k); });
  if (seen[q.q]) fail(where + 'the same question appears twice');
  seen[q.q] = true;
  if (q.type === 'order') {
    if (!q.items || q.items.length < 3) fail(where + 'an order question needs at least 3 items');
    else if (new Set(q.items).size !== q.items.length) fail(where + 'order items must all be different');
    return;
  }
  if (!q.a) fail(where + 'missing answer');
  if (q.keep) {
    if (!q.choices || q.choices.indexOf(q.a) < 0) fail(where + 'the answer is not one of the fixed choices');
    else if (new Set(q.choices).size !== q.choices.length) fail(where + 'choices repeat');
    return;
  }
  if (!q.w || q.w.length < 2) fail(where + 'needs at least 2 wrong answers');
  var all = [q.a].concat(q.w || []);
  if (new Set(all).size !== all.length) fail(where + 'the answer and wrong answers must all be different');
});

// Enough questions for a 5-question stop and for the Home Stretch
MM.STOPS.forEach(function (s) {
  if (MM.isCheckpoint(s)) return;
  var n = MM.questionsFor(s.id).length;
  if (n < 8) fail(s.id + ': only ' + n + ' questions (want at least 8 so rounds vary)');
});
if (MM.questionsFor('home', function (q) { return q.data; }).length < 2) fail('home: needs at least 2 read-the-data questions');
if (MM.questionsFor('home', function (q) { return q.review; }).length < 1) fail('home: needs a review question');

// One name must never appear anywhere in the site. It is built from pieces so this file doesn't contain it.
var BANNED = new RegExp('\\b' + 'th' + 'eo' + '\\b', 'i');
function walk(dir) {
  fs.readdirSync(dir).forEach(function (name) {
    if (name === '.git' || name === 'node_modules') return;
    var p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) return walk(p);
    if (!/\.(html|js|css|md|svg)$/.test(name)) return;
    if (BANNED.test(fs.readFileSync(p, 'utf8'))) fail(p + ': contains a name that must not be used');
  });
}
walk(path.join(__dirname, '..'));

if (problems.length) {
  console.error(problems.length + ' problem(s):\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log('OK: ' + MM.STOPS.length + ' stops, ' + MM.BANK.length + ' questions.');
