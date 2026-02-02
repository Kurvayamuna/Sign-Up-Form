// function addTask() {
//         const taskInput = document.getElementById("taskInput");
//         const taskText = taskInput.value;

//         if (taskText === "") {
//             alert("Please enter a task!");
//             return;
//         }

//         const li = document.createElement("li");
//         li.textContent = taskText;

//         li.onclick = function () {
//             li.classList.toggle("completed");
//         };

//         const deleteBtn = document.createElement("button");
//         deleteBtn.textContent = "X";
//         deleteBtn.onclick = function () {
//             li.remove();
//         };

//         li.appendChild(deleteBtn);
//         document.getElementById("taskList").appendChild(li);

//         taskInput.value = "";
//     }
 function addTask() {
         const taskInput = document.getElementById("taskInput");
         const taskText = taskInput.value;

         if (taskText === "") {
            alert("Please enter a task!");
             return;
         }

      const li = document.createElement("li");
         li.textContent = taskText;

       li.onclick = function () {
            li.classList.toggle("completed");
        };

        const deleteBtn = document.createElement("button");
         deleteBtn.textContent = "X";
         deleteBtn.onclick = function () {
             li.remove();
         };

       li.appendChild(deleteBtn);
       document.getElementById("taskList").appendChild(li);
         taskInput.value = "";

};