/* ## 4. Task Organizer

Help someone organize their daily tasks.

- Store tasks as objects with a name and a completed status (true/false).
- Add four tasks, marking one as completed.
- List all incomplete tasks.
 */
//from this task on i will try to avoid adding extra features not mentioned
//in assignment so i can go through as many as possible before moving onto
//playwright
let taskList = [];

function addTask(name,complete){
    taskList.push({name : name, status : complete})
};

addTask('Walk the dog' , true);
addTask('Go shopping', false);
addTask('Make dinner', false);
addTask('Make bed', false);

function listIncompleteTasks(){
    let listCount = 1
    for (i = 0; i < taskList.length; i++){
        if (taskList[i].status === true){
        }
            else console.log(`${listCount++}. ${taskList[i].name}`)
    }
};

listIncompleteTasks(); 

//gpt said good job but suggested i use .filter for more concise code so ill rewrite the function to include this method

function listIncompleteTasksFilterMethod(){
    let listCount = 1
    let incompleteTasks = taskList.filter(inc => inc.status === false)
    incompleteTasks.forEach(log => console.log(`${listCount++}. ${log.name}`))
};

listIncompleteTasksFilterMethod();

//gpt was right it is clearner also implemented forEach method to make it even cleaner
//gpt is happy now