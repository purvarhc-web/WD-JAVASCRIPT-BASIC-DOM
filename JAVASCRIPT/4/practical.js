// ========== Practical 1: Print numbers 1 to 10 ==========
document.getElementById('btnNumbers').addEventListener('click', function () {
  const output = document.getElementById('outputNumbers');
  output.textContent = '';
  output.classList.remove('empty');

  for (let i = 1; i <= 10; i++) {
    const span = document.createElement('span');
    span.textContent = i + (i < 10 ? ', ' : '');
    output.appendChild(span);
  }
});

// ========== Practical 2: Display course names from array ==========
const courses = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'];
const coursesContainer = document.getElementById('outputCourses');
coursesContainer.classList.remove('empty');

for (const course of courses) {
  const item = document.createElement('span');
  item.className = 'course-item';
  item.textContent = course;
  coursesContainer.appendChild(item);
}

// ========== Practical 3: Break and continue demo ==========
document.getElementById('btnBreakContinue').addEventListener('click', function () {
  const output = document.getElementById('outputBreakContinue');
  output.textContent = '';
  output.classList.remove('empty');

  const fragment = document.createDocumentFragment();

  for (let i = 1; i <= 10; i++) {
    if (i === 5) {
      const skip = document.createElement('span');
      skip.className = 'highlight-skip';
      skip.textContent = '[skip 5] ';
      fragment.appendChild(skip);
      continue;
    }
    if (i === 8) {
      const stop = document.createElement('span');
      stop.className = 'highlight-break';
      stop.textContent = '[break at 8]';
      fragment.appendChild(stop);
      break;
    }
    const span = document.createElement('span');
    span.textContent = i + ' ';
    fragment.appendChild(span);
  }

  output.appendChild(fragment);
});
