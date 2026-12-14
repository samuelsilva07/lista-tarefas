var listaTarefas = [];

function iniciarPagina() {
    listaTarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    atualizarLista();
    limparEntrada();
}

function limparEntrada() {
    const entrada = document.getElementById("entrada");
    entrada.value = "";
}

function atualizarLista() {
    const lista = document.getElementById("lista");
    let container = document.getElementById("container");
    let mensagem = document.getElementById("mensagem");

    lista.innerHTML = "";
    if (listaTarefas.length > 0){     
        mensagem.innerText = "";
        container.style.display = "block";
        listaTarefas.forEach((tarefa, index) => {
            lista.innerHTML += exibirTarefa(tarefa, index);
        });
    } else {
        container.style.display = "none";
        mensagem.innerText = "Você está sem tarefas no momento.";
    }
    
    localStorage.setItem("tarefas", JSON.stringify(listaTarefas));
}

function exibirTarefa(tarefa, index) {
    return `
        <li class="tarefa">
            <p>${tarefa}</p>
            <div class="concluir-container">
                <span class="material-symbols-outlined concluir-botao" onclick="concluirTarefa(${index})" id="tarefa${index}">
                    check
                </span>
            </div>
        </li>
        `;
}

function verificarEntrada(entrada) {
    return entrada.value != "";
}

function adicionarTarefa() {
    const novaTarefa = document.getElementById("entrada");
    let mensagemErro = document.getElementById("mensagem");

    if (verificarEntrada(novaTarefa) == false) {
        mensagemErro.innerText = "Nenhuma tarefa foi informada!";
        return;
    }
    
    listaTarefas.push(novaTarefa.value.trim());
    atualizarLista();
    limparEntrada();
}

function ativarEntrada() {
    let entrada = document.getElementById("entrada");
    entrada.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            adicionarTarefa();
        } 
    });
}

function concluirTarefa(index) {
    listaTarefas.splice(index, 1);
    atualizarLista();
}

