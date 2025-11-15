const taskInput = document.getElementById("taskInput");
    const addButton = document.getElementById("addButton");
    const taskList = document.getElementById("taskList");

    // Adiciona tarefa
    addButton.addEventListener("click", addTask);
    taskInput.addEventListener("keypress", function(e) {
      if (e.key === "Enter") addTask();
    });

    function addTask() {
      const taskText = taskInput.value.trim();
      if (taskText === "") return;

      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent = taskText;

      const editButton = document.createElement("button");
      editButton.textContent = "Editar";
      editButton.className = "editButton";
      editButton.addEventListener("click", () => editTask(span));

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Deletar";
      deleteButton.className = "deleteButton";
      deleteButton.addEventListener("click", () => deleteTask(li));

      // Clicar no texto marca como concluído
      span.addEventListener("click", () => {
        li.classList.toggle("completed");
      });

      li.appendChild(span);
      li.appendChild(editButton);
      li.appendChild(deleteButton);
      taskList.appendChild(li);

      taskInput.value = "";
      taskInput.focus();
    }

    function editTask(span) {
      const newText = prompt("Editar tarefa:", span.textContent);
      if (newText && newText.trim() !== "") {
        span.textContent = newText.trim();
      }
    }

    function deleteTask(li) {
      li.remove();
    }