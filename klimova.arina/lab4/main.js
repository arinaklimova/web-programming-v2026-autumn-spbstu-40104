import {Course} from './model.js';

let courses = [];

const courseForm = document.querySelector('[data-testid="entity-form"]');

const courseList = document.querySelector('[data-testid="entity-list"]');

function delay() {
  return new Promise((resolve) => {
    setTimeout(resolve, 300);
  });
}

async function addCourse(courseId, title) {
  await delay();

  if (courses.some((course) => course.courseId === courseId)) {
    alert('Курс с таким ID уже существует');
    return;
  }

  courses.push(new Course(courseId, title));
  renderCourses();
}

async function removeCourse(courseId) {
  await delay();

  courses = courses.filter((course) => course.courseId !== courseId);

  renderCourses();
}

function renderCourses() {
  courseList.innerHTML = '';

  for (const course of courses) {
    const card = document.createElement('article');
    card.className = 'course-card';
    card.dataset.testid = 'entity-card';

    const header = document.createElement('div');
    header.className = 'course-header';

    const title = document.createElement('h3');
    title.textContent = course.title;

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Удалить курс';
    deleteButton.className = 'delete-button';
    deleteButton.dataset.testid = 'delete-entity';

    deleteButton.addEventListener('click', async () => {
      await removeCourse(course.courseId);
    });

    header.append(title, deleteButton);

    const id = document.createElement('p');
    id.textContent = `ID курса: ${course.courseId}`;

    const count = document.createElement('p');
    count.textContent = `Количество студентов: ${course.studentCount}`;

    card.append(header, id, count);
    courseList.append(card);
  }
}

courseForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(courseForm);

  const courseId = Number(formData.get('courseId'));
  const title = formData.get('title').trim();

  if (!Number.isInteger(courseId) || courseId <= 0 || !title) {
    alert('Введите корректные данные курса');
    return;
  }

  await addCourse(courseId, title);

  courseForm.reset();
});

renderCourses();
