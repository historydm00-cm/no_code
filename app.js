document.addEventListener('DOMContentLoaded', () => {
    const memoInput = document.getElementById('memoInput');
    const addMemoBtn = document.getElementById('addMemoBtn');
    const memoList = document.getElementById('memoList');

    // Load memos from local storage
    let memos = JSON.parse(localStorage.getItem('memos')) || [];

    // Render initial memos
    renderMemos();

    // Event listeners
    addMemoBtn.addEventListener('click', addMemo);
    
    // Add memo on Ctrl+Enter
    memoInput.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            addMemo();
        }
    });

    function addMemo() {
        const text = memoInput.value.trim();
        
        if (text === '') {
            // Optional: add some visual shake effect or error indication
            memoInput.style.borderColor = 'var(--danger-color)';
            setTimeout(() => memoInput.style.borderColor = '', 500);
            return;
        }

        const newMemo = {
            id: Date.now(),
            text: text,
            date: new Date().toLocaleString()
        };

        memos.unshift(newMemo); // Add to beginning
        saveMemos();
        renderMemos();
        
        memoInput.value = '';
        memoInput.focus();
    }

    function deleteMemo(id) {
        memos = memos.filter(memo => memo.id !== id);
        saveMemos();
        renderMemos();
    }

    function saveMemos() {
        localStorage.setItem('memos', JSON.stringify(memos));
    }

    function renderMemos() {
        memoList.innerHTML = '';
        
        if (memos.length === 0) {
            memoList.innerHTML = '<li style="text-align: center; color: var(--text-muted); padding: 2rem;">No memos yet. Start typing above!</li>';
            return;
        }

        memos.forEach(memo => {
            const li = document.createElement('li');
            li.className = 'memo-item';
            
            li.innerHTML = `
                <div class="memo-content">
                    <div>${escapeHTML(memo.text)}</div>
                    <span class="memo-date">${memo.date}</span>
                </div>
                <button class="delete-btn" aria-label="Delete memo" onclick="window.deleteMemoHandler(${memo.id})">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                </button>
            `;
            memoList.appendChild(li);
        });
    }

    // Helper function to prevent XSS
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }

    // Expose delete handler to global scope for inline onclick
    window.deleteMemoHandler = deleteMemo;
});
