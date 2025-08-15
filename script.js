
let $ = document;

const   form_sub            = $.getElementById('form-sub');
const   input_received      = $.getElementById('input-received');
const   search_box          = $.getElementById('search-box');
const   par_displaying_task = $.querySelector('.par-displaying-task');
const   h6_nothing_todo     = $.getElementById('h6-nothing-todo');
let     number_total        = $.getElementById('number-total');
const   i_remove            = $.querySelector('.i-remove');
let t = 0;
number_total.innerHTML = t;
let ArrayTodo = [];

function PreventForm (event) {
    event.preventDefault();
}
function Remove_Todo (event) {

    if (event.target.classList.contains('fa-xmark')) {

        event.target.parentNode.remove();
        t--;
        number_total.innerHTML = t;

        let x = event.target.previousSibling.textContent;
        
        ArrayTodo = ArrayTodo.filter(todo => todo.value !== x);

        localStorage.setItem('todo', JSON.stringify(ArrayTodo));

    }

    EmptyTODO();
}
function Received_TODO (event) {

    if (event.key === 'Enter') {

        const TODO_Text = input_received.value;

        input_received.value = '';

        Add_Todo(TODO_Text);

        Add_To_Array(TODO_Text);

    }

}
function Add_Todo (TODO_Text) {
    
    const newElm = document.createElement('li');

    newElm.innerHTML = '<i id="don-todo" class="fa-solid fa-circle-notch" style="color: #ffffff;"></i>' + TODO_Text + '<i id="i-remove" class="fa-solid fa-xmark" style="color: #ffffff;"></i>';
    newElm.className = 'bg-gray-900/40 pl-2 pr-4 h-10 rounded-lg flex flex-row items-center justify-between text-white';
    par_displaying_task.append(newElm);
    
    t++;
    number_total.innerHTML = t;

    EmptyTODO();

    
    
}
function Add_To_Array (value_input) {

    let Object_Array = {
        id: value_input.length + 1,
        value : value_input,
        isComplete: false
    }

    ArrayTodo.push(Object_Array);

    console.log(Object_Array);
    console.log(ArrayTodo);

    localStorage.setItem('todo', JSON.stringify(ArrayTodo));

}
function getbylocalstorage () {

    let Data_byLocal = JSON.parse(localStorage.getItem('todo'));
    console.log(Data_byLocal);

    if (Data_byLocal) {

        ArrayTodo = Data_byLocal;
        ArrayTodo.forEach(function (todos) {

            Add_Todo(todos.value);

        });
    } 
    else {

        ArrayTodo = [];

    }

    

}
function EmptyTODO() {

    if (t != 0) {

        h6_nothing_todo.innerHTML = '';

    }
    else {

        h6_nothing_todo.innerHTML = 'You have no pending tasks.';

    }

}
window.addEventListener('load', getbylocalstorage);

form_sub.addEventListener('submit', PreventForm);
input_received.addEventListener('keyup', Received_TODO);
par_displaying_task.addEventListener('click', Remove_Todo);