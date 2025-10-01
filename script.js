var check_list = JSON.parse(localStorage.getItem('check_list')) || [];

function renderCheckList() {
    const listContainer = document.getElementById('main-content');
    listContainer.innerHTML = '';
    check_list.forEach((item, index) => {
        const listItem = document.createElement('div');
        listItem.className = 'checkList-item';
        listItem.textContent = item.item;

        const taskCheckbox = document.createElement('input');
        taskCheckbox.type = 'checkbox';
        taskCheckbox.checked = item.done;
        taskCheckbox.onchange = () => {
            item.done = taskCheckbox.checked;
            saveCheckList();
        };

        const taskdone = document.createElement('label');
        taskdone.textContent = ' Concluído:';
        taskdone.appendChild(taskCheckbox); // input dentro do label

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Excluir';
        deleteButton.onclick = () => {
            check_list.splice(index, 1);
            saveCheckList();
            renderCheckList();
        };

        listContainer.appendChild(listItem);
        listItem.appendChild(taskdone);
        listItem.appendChild(deleteButton);
    });
}

function addItem() {
    const name = document.getElementById('new-item').value.trim();
    if (name && !check_list.includes(name)) {
        check_list.push({item: name, done: false});
        saveCheckList();
        renderCheckList();
    }
}

function saveCheckList() {
    localStorage.setItem('check_list', JSON.stringify(check_list));
}

function openPopup() {
    document.getElementById('input-popup').style.display = 'block';
}

function closePopup() {
    document.getElementById('input-popup').style.display = 'none';
}

function sobre() {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = fetch('src/sobre.html').then(response => response.text()).then(data => {
        mainContent.innerHTML = data;
    });
}

function contato() {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = fetch('src/contato.html').then(response => response.text()).then(data => {
        mainContent.innerHTML = data;
    });
}


renderCheckList();