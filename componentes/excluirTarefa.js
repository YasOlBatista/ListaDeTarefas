import { listaTarefas } from "../script";

const BotaoExcluir = (valor) => {
    const botaoExcluir = document.createElement('button');

    botaoExcluir.classList.add('delete-button');
    botaoExcluir.innerText = 'excluir';

    botaoExcluir.addEventListener('click', deletarTarefa);

    return botaoExcluir;
}

const deletarTarefa = (evento) => {

    const tarefaCompleta = botaoExclui.parentElement;

    //removendo da lista(array)
    const indice = listaTarefas.findIndex(t => t.id === valor.id);

    listaTarefas.splice(indice, 1);

    //removendo da tela
    tarefaCompleta.remove();

    atualizarTarefa(); 
}

export default BotaoExcluir