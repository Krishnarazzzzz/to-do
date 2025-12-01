document.getElementById("addBtn").addEventListener("click", function () {
    const taskText = document.getElementById("taskInput").value;
    if (taskText === "") return alert("Please enter a task!");

    const li = document.createElement("li");
    li.textContent = taskText;

    // Mark completed on click
    li.addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    // Delete button
    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "×";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = () => li.remove();

    li.appendChild(deleteBtn);
    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
});
