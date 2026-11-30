
    const checkOutros = document.getElementById('check-outros');
    const campoOutros = document.getElementById('campo-outros');
    const textoOutros = document.getElementById('outros-texto');
    const form = document.getElementById('form-interesses');
    const mensagem = document.getElementById('mensagem');

    checkOutros.addEventListener('change', () => {
        const marcado = checkOutros.checked;
        campoOutros.hidden = !marcado;
        textoOutros.required = marcado; 

        if (marcado) {
            textoOutros.focus();
        } else {
            textoOutros.value = '';      
        }
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();         

        const nome = document.getElementById('nome').value;
        const interesses = [...form.querySelectorAll('input[name="interesses"]:checked')]
            .map(c => c.value === 'outros' ? `outros (${textoOutros.value})` : c.value);

        console.log({ nome, interesses });

        mensagem.textContent = `Obrigado, ${nome}! Recebi suas respostas.`;
        form.reset();
        campoOutros.hidden = true;
    });
