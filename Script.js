/* ==========================================================
   Student GPA Planner — script.js
   by Suleman Abdullah
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- Tab Switching ---------------- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panels = {
    sgpa: document.getElementById('sgpa-panel'),
    cgpa: document.getElementById('cgpa-panel'),
  };

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      Object.values(panels).forEach(p => p.classList.remove('active'));
      panels[btn.dataset.tab].classList.add('active');
    });
  });

  /* ---------------- Toast ---------------- */
  let toastTimeout;
  function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i><span></span>`;
      document.body.appendChild(toast);
    }
    toast.querySelector('span').textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------------- Motivational Tiers ---------------- */
  function getMotivation(gpa) {
    if (gpa >= 3.5) {
      return {
        tier: 'tier-excellent',
        badge: 'Excellent',
        icon: 'fa-solid fa-trophy',
        title: 'Outstanding Performance!',
        text: '🎉 Congratulations! Your hard work is paying off. Keep shining and aim even higher!'
      };
    } else if (gpa >= 3.0) {
      return {
        tier: 'tier-great',
        badge: 'Great',
        icon: 'fa-solid fa-star',
        title: 'Great Job!',
        text: "👏 You're doing really well. Stay consistent and you can reach 3.5+ soon."
      };
    } else if (gpa >= 2.5) {
      return {
        tier: 'tier-good',
        badge: 'Good',
        icon: 'fa-solid fa-thumbs-up',
        title: 'Good Progress',
        text: "💪 You're on the right track. A little more effort can make a big difference."
      };
    } else if (gpa >= 2.0) {
      return {
        tier: 'tier-keepgoing',
        badge: 'Keep Going',
        icon: 'fa-solid fa-shoe-prints',
        title: 'Not Bad!',
        text: '🙂 Keep improving step by step. Consistency matters more than perfection.'
      };
    } else {
      return {
        tier: 'tier-comeback',
        badge: 'Comeback',
        icon: 'fa-solid fa-rocket',
        title: 'Time for a Strong Comeback!',
        text: "🚀 Don't give up. Every successful student has struggled at some point. Start again with confidence."
      };
    }
  }

  function renderResult(wrapId, gpaValue, label) {
    const wrap = document.getElementById(wrapId);
    const m = getMotivation(gpaValue);
    wrap.innerHTML = `
      <div class="result-card ${m.tier}">
        <span class="badge"><i class="${m.icon}"></i> ${m.badge}</span>
        <div class="gpa-label">${label}</div>
        <div class="gpa-value">${gpaValue.toFixed(2)}</div>
        <div class="motivation-title">${m.title}</div>
        <p class="motivation-text">${m.text}</p>
      </div>
    `;
    wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* ==========================================================
     SGPA CALCULATOR
     ========================================================== */
  const subjectList = document.getElementById('subjectList');
  const subjectRowTemplate = document.getElementById('subjectRowTemplate');
  const addSubjectBtn = document.getElementById('addSubjectBtn');
  const calcSgpaBtn = document.getElementById('calcSgpaBtn');
  const resetSgpaBtn = document.getElementById('resetSgpaBtn');
  const sgpaResultWrap = document.getElementById('sgpaResultWrap');

  function addSubjectRow() {
    const clone = subjectRowTemplate.content.cloneNode(true);
    const row = clone.querySelector('.row');
    row.querySelector('.remove-row').addEventListener('click', () => {
      row.remove();
    });
    subjectList.appendChild(row);
  }

  function clearInvalid(container) {
    container.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
  }

  addSubjectBtn.addEventListener('click', addSubjectRow);

  calcSgpaBtn.addEventListener('click', () => {
    const rows = subjectList.querySelectorAll('.row');
    clearInvalid(subjectList);

    if (rows.length === 0) {
      showToast('Please add at least one subject.');
      return;
    }

    let totalCredits = 0;
    let totalPoints = 0;
    let hasError = false;

    rows.forEach(row => {
      const nameInput = row.querySelector('.subject-name');
      const creditInput = row.querySelector('.subject-credit');
      const gradeInput = row.querySelector('.subject-grade');

      const name = nameInput.value.trim();
      const credit = parseFloat(creditInput.value);
      const grade = parseFloat(gradeInput.value);

      if (!name) { nameInput.classList.add('invalid'); hasError = true; }
      if (isNaN(credit) || credit <= 0) { creditInput.classList.add('invalid'); hasError = true; }
      if (isNaN(grade)) { gradeInput.classList.add('invalid'); hasError = true; }

      if (!isNaN(credit) && !isNaN(grade)) {
        totalCredits += credit;
        totalPoints += credit * grade;
      }
    });

    if (hasError) {
      showToast('Please fill all fields correctly before calculating.');
      sgpaResultWrap.innerHTML = '';
      return;
    }

    const sgpa = totalPoints / totalCredits;
    renderResult('sgpaResultWrap', sgpa, 'Your SGPA');
  });

  resetSgpaBtn.addEventListener('click', () => {
    subjectList.innerHTML = '';
    sgpaResultWrap.innerHTML = '';
    addSubjectRow();
    addSubjectRow();
  });

  /* ==========================================================
     CGPA CALCULATOR
     ========================================================== */
  const semesterList = document.getElementById('semesterList');
  const semesterRowTemplate = document.getElementById('semesterRowTemplate');
  const addSemesterBtn = document.getElementById('addSemesterBtn');
  const calcCgpaBtn = document.getElementById('calcCgpaBtn');
  const resetCgpaBtn = document.getElementById('resetCgpaBtn');
  const cgpaResultWrap = document.getElementById('cgpaResultWrap');

  function addSemesterRow() {
    const clone = semesterRowTemplate.content.cloneNode(true);
    const row = clone.querySelector('.row');
    row.querySelector('.remove-row').addEventListener('click', () => {
      row.remove();
    });
    semesterList.appendChild(row);
  }

  addSemesterBtn.addEventListener('click', addSemesterRow);

  calcCgpaBtn.addEventListener('click', () => {
    const rows = semesterList.querySelectorAll('.row');
    clearInvalid(semesterList);

    if (rows.length === 0) {
      showToast('Please add at least one semester.');
      return;
    }

    let totalCredits = 0;
    let totalPoints = 0;
    let hasError = false;

    rows.forEach(row => {
      const nameInput = row.querySelector('.semester-name');
      const creditInput = row.querySelector('.semester-credit');
      const sgpaInput = row.querySelector('.semester-sgpa');

      const name = nameInput.value.trim();
      const credit = parseFloat(creditInput.value);
      const sgpa = parseFloat(sgpaInput.value);

      if (!name) { nameInput.classList.add('invalid'); hasError = true; }
      if (isNaN(credit) || credit <= 0) { creditInput.classList.add('invalid'); hasError = true; }
      if (isNaN(sgpa) || sgpa < 0 || sgpa > 4) { sgpaInput.classList.add('invalid'); hasError = true; }

      if (!isNaN(credit) && !isNaN(sgpa)) {
        totalCredits += credit;
        totalPoints += credit * sgpa;
      }
    });

    if (hasError) {
      showToast('Please fill all fields correctly (SGPA must be 0–4).');
      cgpaResultWrap.innerHTML = '';
      return;
    }

    const cgpa = totalPoints / totalCredits;
    renderResult('cgpaResultWrap', cgpa, 'Your CGPA');
  });

  resetCgpaBtn.addEventListener('click', () => {
    semesterList.innerHTML = '';
    cgpaResultWrap.innerHTML = '';
    addSemesterRow();
    addSemesterRow();
  });

  /* ---------------- Initial Rows ---------------- */
  addSubjectRow();
  addSubjectRow();
  addSubjectRow();

  addSemesterRow();
  addSemesterRow();

});