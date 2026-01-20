document.addEventListener('DOMContentLoaded', function() {
    const board = document.getElementById('chessboard');
    
    // Создаём 64 клетки (8x8)
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            
            // Определяем цвет клетки
            if ((row + col) % 2 === 0) {
                cell.classList.add('white');
            } else {
                cell.classList.add('black');
            }
            
            // Добавляем координаты (A1, B2 и т.д.)
            const file = String.fromCharCode(97 + col); // a-h
            const rank = 8 - row; // 1-8
            cell.textContent = file + rank;
            
            board.appendChild(cell);
        }
    }
});
