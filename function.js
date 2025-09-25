(function() {
    let likedCount = 0;
    let coins = 100;
    
    const heartCountEl = document.getElementById('heart-count');
    const coinCountEl = document.getElementById('coin-count');
    const historyListEl = document.getElementById('history-list');
    const clearHistoryBtn = document.getElementById('clear-history-btn');
    const serviceCardsGrid = document.getElementById('service-cards-grid');
    const messageBoxOverlay = document.getElementById('message-box-overlay');
    const messageBoxTitle = document.getElementById('message-box-title');
    const messageBoxText = document.getElementById('message-box-text');
    const messageBoxOkBtn = document.getElementById('message-box-ok');

    function showMessageBox(title, message) {
        messageBoxTitle.textContent = title;
        messageBoxText.textContent = message;
        messageBoxOverlay.style.display = 'flex';
    }

    function hideMessageBox() {
        messageBoxOverlay.style.display = 'none';
    }
    
    function updateUI() {
        heartCountEl.textContent = likedCount;
        coinCountEl.textContent = coins;
    }

    serviceCardsGrid.addEventListener('click', (event) => {
        const heartIcon = event.target.closest('.card-heart');
        if (heartIcon) {
            if (heartIcon.classList.contains('fa-regular')) {
                heartIcon.classList.remove('fa-regular');
                heartIcon.classList.add('fa-solid');
                likedCount++;
            } else {
                heartIcon.classList.remove('fa-solid');
                heartIcon.classList.add('fa-regular');
                likedCount = likedCount - 1;
                if (likedCount < 0) {
                    likedCount = 0;
                }
            }
            updateUI();
        }
    });

    serviceCardsGrid.addEventListener('click', (event) => {
        const callButton = event.target.closest('.action-call');
        if (callButton) {
            const cost = 20;
            if (coins < cost) {
                showMessageBox('Oh no!', 'Sorry, you need more coins!');
                return;
            }

            coins = coins - cost;
            updateUI();

            const serviceName = callButton.dataset.serviceName;
            const serviceNumber = callButton.dataset.serviceNumber;
            const now = new Date();
            const timeString = now.toLocaleTimeString();

            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = '<span>' + serviceName + '</span>' + '<span>' + timeString + '</span>';
            historyListEl.appendChild(historyItem);
            
            showMessageBox('Calling...', 'Calling ' + serviceName + ' at ' + serviceNumber + '.');
        }
    });

    clearHistoryBtn.addEventListener('click', function() {
        historyListEl.innerHTML = '';
    });

    messageBoxOkBtn.addEventListener('click', hideMessageBox);

    updateUI();
})();