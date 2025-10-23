



const container = document.getElementById('container');

const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];


for (let i = 0; i < weekdays.length; i++) {

    //create a div for each day
    const dayDiv = document.createElement('div');
    dayDiv.className = 'day';
    dayDiv.textContent = weekdays[i];

    //create an input element
    const input = document.createElement ('input');
    input.type = 'text';
    input.placeholder = 'Enter tasks';
    dayDiv.appendChild (input);

    //create a button element
    const button = document.createElement ('button');
    button.textContent = 'Add Task';
    dayDiv.appendChild (button);



    //create ul element to hold tasks

    const ul = document.createElement ('ul');
    dayDiv.appendChild (ul);

    //when button clicked do something with the input value
    button.addEventListener ('click', function() {
        const value = input.value;

    

        if  (value) {
            const newTask = document.createElement ('li');
            
            //create a checkbox input
            const checkbox = document.createElement ('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'task-checkbox';

            //when checkbox is toggled, toggle a checked class on the li
            checkbox.addEventListener ('change', function() {
                if (checkbox.checked) {
                    newTask.classList.add ('checked'); // add chcked style if box is checked
                } else {
                    newTask.classList.remove ('checked'); // remove checked style if box is unchecked
                }

            });

            newTask.appendChild (checkbox);
            const taskText = document.createTextNode (value);
            newTask.appendChild (taskText);

            //create a button element to DELETE tasks
            const del = document.createElement ('button');
            del.textContent = 'X';
            del.className = 'delete-button';

            //when delete button clicked, remove the task
            del.addEventListener ('click', function() {
                ul.removeChild (newTask);
            });

            newTask.appendChild (del); //add delete button to the task

            //add the checkbox the the unordered list
            ul.appendChild (newTask);
            
            input.value = '';

        } else {
            alert ("Please enter a task before adding.");
        }
    });


    container.appendChild(dayDiv);


}

