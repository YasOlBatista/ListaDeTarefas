const editar= (botaoEditar, valor) => {
    const novaDescricao = prompt('Digite a nova descrição do item:');

    if (novaDescricao || !novaDescricao.trim()) {
        return;
    }

    const tarefaNoArray = listaArray.find(tarefa => tarefa.nome === valor);
    tarefaNoArray.nome = novaDescricao.trim();

    valor.descricao= novaDescricao.trim();

    const texto = botaoEditar.parentElement.querySelector('.content');
    texto.innerText = novaDescricao.trim();

    atualizarItensNaTela();
}