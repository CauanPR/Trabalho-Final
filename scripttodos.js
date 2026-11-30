 document.querySelectorAll('#navegacao a').forEach(link => {
        link.addEventListener('click', (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (link.getAttribute('aria-current') === 'page') {
                event.preventDefault();
                return;
            }

            event.preventDefault();
            const destino = link.href;
            document.body.classList.add('saindo');
            setTimeout(() => { window.location.href = destino; }, 300);
        });
    });
    window.addEventListener('pageshow', (event) => {
        if (event.persisted) document.body.classList.remove('saindo');
    });