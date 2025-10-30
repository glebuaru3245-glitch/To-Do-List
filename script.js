document.addEventListener('DOMContentLoaded', () => {
  const addBtn = document.getElementById('addBtn');
  const taskList = document.getElementById('taskList');
  const input = document.getElementById('taskInput');

  addBtn.addEventListener('click', () => {
    const text = input.value.trim();

    if (text === '') {
      alert('Поле не може бути порожнім!');
      return;
    }

    const li = document.createElement('li');
    li.innerHTML = `
      <span>${text}</span>
      <div>
        <button class="complete">✔</button>
        <button class="remove">❌</button>
      </div>
    `;

    li.querySelector('.complete').addEventListener('click', () => {
      li.querySelector('span').classList.toggle('done');
    });

    li.querySelector('.remove').addEventListener('click', () => {
      li.remove();
    });

    taskList.appendChild(li);
    input.value = '';
  });
});
