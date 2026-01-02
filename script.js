document.addEventListener("DOMContentLoaded", () => {
  const addTaskbtn = document.querySelector("#add-btn");
  const inputVal = document.querySelector("#task-inp");
  const itemList = document.querySelector("#list-items");

  let tasks = JSON.parse(localStorage.getItem("task")) || []; // stores the added task

  function saveTolocalStorage(task) {
    localStorage.setItem("task", JSON.stringify(tasks));
    inputVal.value = "";
    renderTask();
  }

  function renderTask() {
    itemList.innerHTML = ""; // clear old tasks

    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.textContent = task.inp;

      const delBtn = document.createElement("button");
      delBtn.textContent = "DELETE";

      delBtn.addEventListener("click", () => {
        tasks = tasks.filter((t) => t.id !== task.id);
        saveTolocalStorage();
      });

      li.appendChild(delBtn);
      itemList.appendChild(li);
    });
  }

  addTaskbtn.addEventListener("click", () => {
    const inp = inputVal.value.trim();
    if (inp === "") return;
    const newInput = {
      inp,
      id: Date.now(),
      isCompleted: false,
    };
    tasks.push(newInput);
    saveTolocalStorage();
  });
});
