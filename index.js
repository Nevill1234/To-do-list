const form = document.getElementById("form-list");
const todo = document.getElementById("todo_list");

const todo_list = [];
let temp = {};

function update_display() {
    let text_template = "<tr><th>No.</th><th>Date</th><th>Activity</th>   <th>Action</th></tr>";


    todo_list.forEach((data, index) =>{
        text_template += `<tr>
        <td>${index + 1} </td>
        <td>${data.date}</td>
        <td>${data.activity}</td>
        <td>
            <button onClick = "delete_Activity(${index})">Delete</button>
        </td>
        </tr>`
    });

    todo.innerHTML = text_template;
}

form.addEventListener("change", (e) => {
    temp = {
        ... temp,
        [e.target.name]: e.target.value
    };
});

function delete_Activity(index) {
    todo_list.splice(Number(index),1);

    update_display();
}

form.addEventListener("submit", (e)=> {
    e.preventDefault();
    todo_list.push(temp);
    temp = {};
    update_display();
    form.reset();
}) 