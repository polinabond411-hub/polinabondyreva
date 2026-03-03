const buttons = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('.project');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');

    projects.forEach(project => {
      if (filter === 'all') {
        project.style.display = 'block';
      } else {
        project.style.display = project.classList.contains(filter)
          ? 'block'
          : 'none';
      }
    });
  });
});