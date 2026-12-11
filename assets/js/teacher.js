/* Micro Mission: the teacher page. Builds the lesson links and the full question list from the bank. */
(function () {
  'use strict';
  var MM = window.MM;
  var el = MM.el;

  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('print-page').addEventListener('click', function () { window.print(); });

    var body = document.getElementById('lesson-links');
    MM.STOPS.forEach(function (s) {
      var tr = el('tr');
      tr.appendChild(el('td', null, s.lessonLabel ? s.lessonLabel.replace(/^Lessons? /, '') : String(s.lesson)));
      tr.appendChild(el('td', null, s.icon + ' ' + s.name));
      tr.appendChild(el('td', null, s.lessonTitle));
      var td = el('td');
      var url = MM.SITE_URL + '?upto=' + s.lesson;
      var a = el('a', { href: '../?upto=' + s.lesson });
      a.appendChild(el('code', null, url));
      td.appendChild(a);
      tr.appendChild(td);
      body.appendChild(tr);
    });

    document.getElementById('q-count').textContent = String(MM.BANK.length);
    var box = document.getElementById('all-questions');
    MM.STOPS.forEach(function (s) {
      var qs = MM.questionsFor(s.id);
      if (!qs.length) {
        if (MM.isCheckpoint(s)) {
          var d0 = el('details', { className: 'stop-qs' });
          var names = s.from.map(function (id) { return MM.stopById(id).name; }).join(', ');
          d0.appendChild(el('summary', null, 'Lesson ' + s.lesson + ' · ' + s.icon + ' ' + s.name + ': one question from each of ' + names));
          box.appendChild(d0);
        }
        return;
      }
      var d = el('details', { className: 'stop-qs' });
      d.appendChild(el('summary', null, (s.lessonLabel || 'Lesson ' + s.lesson) + ' · ' + s.icon + ' ' + s.name + ' (' + qs.length + ' questions)'));
      var ol = el('ol', { className: 'qlist' });
      qs.forEach(function (q) {
        var li = el('li');
        li.appendChild(el('span', null, q.q + ' '));
        var ans = q.type === 'order' ? q.items.join(' → ') : q.a;
        li.appendChild(el('span', { className: 'ans' }, ans));
        li.appendChild(el('br'));
        li.appendChild(el('span', { className: 'src' }, 'From: ' + q.src));
        ol.appendChild(li);
      });
      d.appendChild(ol);
      box.appendChild(d);
    });
  });
})();
