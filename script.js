
function showMessage(text) {
  var toast = document.getElementById('toast');
  toast.textContent = text;
  toast.style.display = 'block';
  setTimeout(function () { toast.style.display = 'none'; }, 2500);
}


var sidebar = document.getElementById('sidebar');
document.getElementById('menuBtn').onclick = function () {
  sidebar.classList.toggle('open');
};
sidebar.onclick = function (e) {
  if (e.target.tagName === 'A') sidebar.classList.remove('open');
};


var modal = document.getElementById('modal');
var buttons = document.querySelectorAll('[data-msg]');
for (var i = 0; i < buttons.length; i++) {
  buttons[i].onclick = function () {
    var type = this.getAttribute('data-msg');
    if (type === 'play') {
      showMessage('Finding an opponent...');
    } else {
      document.getElementById('modalTitle').textContent = type === 'signup' ? 'Sign Up' : 'Log In';
      document.getElementById('error').textContent = '';
      modal.hidden = false;
    }
  };
}
document.getElementById('close').onclick = function () { modal.hidden = true; };


document.getElementById('form').onsubmit = function (e) {
  e.preventDefault();
  var email = document.getElementById('email').value;
  var password = document.getElementById('password').value;
  if (email.indexOf('@') === -1) {
    document.getElementById('error').textContent = 'Please enter a valid email.';
  } else if (password.length < 6) {
    document.getElementById('error').textContent = 'Password must be at least 6 characters.';
  } else {
    modal.hidden = true;
    showMessage('Success! Welcome to KnightMoves.');
  }
};


document.getElementById('search').onkeydown = function (e) {
  if (e.key === 'Enter' && this.value.trim() !== '') {
    showMessage('Searching for "' + this.value.trim() + '"...');
  }
};


var themeBtn = document.getElementById('themeBtn');
themeBtn.onclick = function () {
  document.body.classList.toggle('light');
  var isLight = document.body.classList.contains('light');
  themeBtn.textContent = isLight ? '☀️ Light' : '🌙 Dark';
};


var cards = document.querySelectorAll('.card');
for (var k = 0; k < cards.length; k++) {
  cards[k].onclick = function () {
    var more = this.querySelector('.more');
    more.hidden = !more.hidden;
    this.querySelector('small').textContent = more.hidden ? 'Click to see more' : 'Click to hide';
  };
}


var topBtn = document.getElementById('topBtn');
window.onscroll = function () {
  topBtn.hidden = window.scrollY < 300;
};
topBtn.onclick = function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};


var start = ['rnbqkbnr', 'pppppppp', '        ', '        ', '        ', '        ', 'PPPPPPPP', 'RNBQKBNR'];
var symbols = { r: '♜', n: '♞', b: '♝', q: '♛', k: '♚', p: '♟' };
var boardDiv = document.getElementById('board');
var statusText = document.getElementById('status');   // not named "status": that is a built-in browser name
var movesText = document.getElementById('moves');
var board, selected, whiteTurn, history;

function newGame() {
  board = [];
  for (var r = 0; r < 8; r++) board.push(start[r].split(''));
  selected = null;
  whiteTurn = true;
  history = [];          
  updateText();
  draw();
}

function updateText() {
  statusText.textContent = whiteTurn ? 'White to move' : 'Black to move';
  movesText.textContent = 'Moves: ' + history.length;
}

function draw() {
  boardDiv.innerHTML = '';
  for (var r = 0; r < 8; r++) {
    for (var c = 0; c < 8; c++) {
      var piece = board[r][c];
      var sq = document.createElement('div');
      sq.className = 'sq ' + ((r + c) % 2 === 0 ? 'light' : 'dark');
      if (piece !== ' ') {
        sq.textContent = symbols[piece.toLowerCase()];
        if (piece === piece.toUpperCase()) sq.classList.add('white-piece');
      }
      if (selected && selected[0] === r && selected[1] === c) sq.classList.add('selected');
      sq.setAttribute('data-r', r);
      sq.setAttribute('data-c', c);
      boardDiv.appendChild(sq);
    }
  }
}

boardDiv.onclick = function (e) {
  var r = Number(e.target.getAttribute('data-r'));
  var c = Number(e.target.getAttribute('data-c'));
  if (isNaN(r)) return;
  var piece = board[r][c];
  var isMine = piece !== ' ' && (piece === piece.toUpperCase()) === whiteTurn;

  if (isMine) {
    selected = [r, c];                       
  } else if (selected) {                     
    history.push(JSON.stringify(board));     
    board[r][c] = board[selected[0]][selected[1]];
    board[selected[0]][selected[1]] = ' ';
    selected = null;
    whiteTurn = !whiteTurn;
    updateText();
  }
  draw();
};


document.getElementById('undo').onclick = function () {
  if (history.length === 0) {
    showMessage('Nothing to undo.');
    return;
  }
  board = JSON.parse(history.pop());
  whiteTurn = !whiteTurn;
  selected = null;
  updateText();
  draw();
};

document.getElementById('reset').onclick = function () {
  newGame();
  showMessage('Board reset.');
};
newGame();