const form = document.querySelector('.message_form');
const board = document.querySelector('.message_board');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.querySelector('#name').value;
    const message = document.querySelector('#message').value;

    const post = document.createElement('p');

    post.textContent = `${name}: ${message}`;

    board.appendChild(post);

    form.reset();
});