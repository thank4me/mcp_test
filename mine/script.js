document.addEventListener('DOMContentLoaded', () => {
    const boardElement = document.getElementById('game-board');
    const minesCountElement = document.getElementById('mines-count');
    const timerElement = document.getElementById('timer');
    const resetButton = document.getElementById('reset-button');

    const ROWS = 10;
    const COLS = 10;
    const MINES_COUNT = 10;

    let board = [];
    let minesLocation = [];
    let revealedCells = 0;
    let flagsPlaced = 0;
    let timerInterval;
    let time = 0;
    let gameOver = false;

    // 타이머 시작 함수
    function startTimer() {
        if (timerInterval) clearInterval(timerInterval);
        time = 0;
        timerElement.textContent = time;
        timerInterval = setInterval(() => {
            time++;
            timerElement.textContent = time;
        }, 1000);
    }

    // 게임 초기화 및 시작 함수
    function startGame() {
        // 변수 초기화
        gameOver = false;
        revealedCells = 0;
        flagsPlaced = 0;
        board = [];
        minesLocation = [];
        boardElement.innerHTML = '';
        minesCountElement.textContent = MINES_COUNT;
        startTimer();

        // 지뢰 위치 랜덤 생성
        while (minesLocation.length < MINES_COUNT) {
            const r = Math.floor(Math.random() * ROWS);
            const c = Math.floor(Math.random() * COLS);
            const position = `${r}-${c}`;
            if (!minesLocation.includes(position)) {
                minesLocation.push(position);
            }
        }

        // 게임 보드 생성
        for (let r = 0; r < ROWS; r++) {
            let row = [];
            for (let c = 0; c < COLS; c++) {
                const cell = document.createElement('div');
                cell.classList.add('cell');
                cell.dataset.row = r;
                cell.dataset.col = c;

                let minesAround = 0;
                if (minesLocation.includes(`${r}-${c}`)) {
                    minesAround = 'mine';
                } else {
                    // 주변 지뢰 개수 계산
                    for (let i = -1; i <= 1; i++) {
                        for (let j = -1; j <= 1; j++) {
                            if (i === 0 && j === 0) continue;
                            if (minesLocation.includes(`${r + i}-${c + j}`)) {
                                minesAround++;
                            }
                        }
                    }
                }
                cell.dataset.mines = minesAround;

                // 왼쪽 클릭 이벤트
                cell.addEventListener('click', () => handleCellClick(cell, r, c));
                // 오른쪽 클릭 이벤트 (깃발)
                cell.addEventListener('contextmenu', (e) => {
                    e.preventDefault();
                    handleFlagPlacement(cell);
                });

                boardElement.appendChild(cell);
                row.push(cell);
            }
            board.push(row);
        }
    }

    // 셀 클릭 처리 함수
    function handleCellClick(cell, r, c) {
        if (gameOver || cell.classList.contains('revealed') || cell.classList.contains('flagged')) {
            return;
        }

        revealCell(r, c);

        if (cell.dataset.mines === 'mine') {
            endGame(false); // 패배
        } else {
            checkWinCondition();
        }
    }

    // 셀을 여는 함수
    function revealCell(r, c) {
        if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return; // 보드 밖
        const cell = board[r][c];
        if (cell.classList.contains('revealed')) return; // 이미 열린 셀

        cell.classList.add('revealed');
        revealedCells++;

        const minesAround = cell.dataset.mines;
        if (minesAround > 0) {
            cell.textContent = minesAround;
            // 숫자 색상 지정
            cell.style.color = getNumberColor(minesAround);
        } else if (minesAround == 0) {
            // 주변 8개 셀을 재귀적으로 연다
            for (let i = -1; i <= 1; i++) {
                for (let j = -1; j <= 1; j++) {
                    if (i === 0 && j === 0) continue;
                    revealCell(r + i, c + j);
                }
            }
        }
    }

    // 깃발 놓기 처리 함수
    function handleFlagPlacement(cell) {
        if (gameOver || cell.classList.contains('revealed')) {
            return;
        }

        if (cell.classList.contains('flagged')) {
            cell.classList.remove('flagged');
            flagsPlaced--;
        } else {
            if (flagsPlaced < MINES_COUNT) {
                cell.classList.add('flagged');
                flagsPlaced++;
            }
        }
        minesCountElement.textContent = MINES_COUNT - flagsPlaced;
    }

    // 게임 종료 처리 함수
    function endGame(isWin) {
        gameOver = true;
        clearInterval(timerInterval);

        // 모든 지뢰 위치 표시
        minesLocation.forEach(pos => {
            const [r, c] = pos.split('-');
            const cell = board[r][c];
            cell.classList.add('mine');
            cell.textContent = '💣';
        });

        setTimeout(() => {
            if (isWin) {
                alert('축하합니다! 모든 지뢰를 찾았습니다!');
            } else {
                alert('게임 오버! 지뢰를 밟았습니다.');
            }
        }, 100);
    }

    // 승리 조건 확인 함수
    function checkWinCondition() {
        if (revealedCells === ROWS * COLS - MINES_COUNT) {
            endGame(true);
        }
    }

    // 숫자에 따른 색상 반환 함수
    function getNumberColor(num) {
        switch (parseInt(num)) {
            case 1: return 'blue';
            case 2: return 'green';
            case 3: return 'red';
            case 4: return 'purple';
            case 5: return 'maroon';
            case 6: return 'turquoise';
            case 7: return 'black';
            case 8: return 'gray';
            default: return 'black';
        }
    }

    // 새 게임 버튼 이벤트
    resetButton.addEventListener('click', startGame);

    // 게임 시작
    startGame();
});