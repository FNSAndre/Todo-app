const taskInput = document.getElementById('taskInput');   // Buscar os elementos do HTML
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

let tasks = [];   // Array para guardar as tarefas

function deleteTask(task) {
    var filteredTasks = [];   // Criar um novo array com todas as tarefas, exceto a que tem o mesmo id da tarefa atual
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id !== task.id) {
            filteredTasks.push(tasks[i]);
        }
    }
    tasks = filteredTasks;   // Atualizar o array tasks com o novo array filtrado
    renderTasks();           // Atualizar o ecrã com as tarefas atualizadas
}

function renderTasks() {   // Função para mostrar as tarefas no ecrã
    taskList.innerHTML = '';                                  // Limpar a lista antes de recriar
    for (let i = 0; i < tasks.length; i++) {                  // Percorrer todas as tarefas e criar elementos HTML para cada uma
        const task = tasks[i];
        const li = document.createElement('li');              // Criar um item de lista <li>
        const span = document.createElement('span');          // Criar um texto com o nome da tarefa
        span.textContent = task.text;
        const deleteBtn = document.createElement('button');   // Criar um botão para eliminar
        deleteBtn.textContent = 'Eliminar';
        deleteBtn.addEventListener('click', function() {deleteTask(task);});
        li.appendChild(span);                                 // Adicionar o texto e o botão ao <li>
        li.appendChild(deleteBtn);
        taskList.appendChild(li);                             // Adicionar o <li> à lista
    }
}

function addTask() {   // Função para adicionar uma nova tarefa
    const text = taskInput.value;   // Pegar no texto que o utilizador escreveu
    if (text === '') {              // Se o texto estiver vazio, não faz nada
        alert('Escreve uma tarefa primeiro!');
        return;
    }
    const newTask = {               // Criar um objeto com a nova tarefa
        id: Date.now(),             // número único baseado na data/hora
        text: text
    };
    tasks.push(newTask);            // Adicionar ao array de tarefas
    renderTasks();                  // Atualizar o ecrã
    taskInput.value = '';           // Limpar a caixa de texto
}

addBtn.addEventListener('click', addTask);   // Dizer ao botão que quando for clicado, chama a função addTask