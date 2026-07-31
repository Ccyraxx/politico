document.addEventListener('DOMContentLoaded', () => {
    const contatoForm = document.querySelector('.contato-form');

    if (contatoForm) {
        contatoForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;
            const mensagem = document.getElementById('mensagem').value;

            if (nome.trim() === '' || email.trim() === '' || mensagem.trim() === '') {
                alert('Por favor, preencha todos os campos!');
                return;
            }

            alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso para o servidor do Mestre Byte.`);

            contatoForm.reset();
        });
    }
});