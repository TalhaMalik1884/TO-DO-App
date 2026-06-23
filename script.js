// Select DOM element

const input=document.getElementById("todo-input");
const addbtn=document.getElementById("add-btn");
const list=document.getElementById("todo-list");

let todos=JSON.parse(localStorage.getItem("todos")) || [];

function savetodos(){

    localStorage.setItem("todos",JSON.stringify(todos));

}

function createtodonode(todo,index){
     const  li=document.createElement("li");
     const  checkbox=document.createElement("input");
     checkbox.type="checkbox";
     checkbox.checked=!!todo.completed;
     checkbox.addEventListener("change",()=>{

        todo.completed=checkbox.checked;
        textspan.style.textDecoration=todo.completed? "line-through": "";

         
        savetodos(); 
     })

     const textspan=document.createElement("span");
     textspan.textContent=todo.text;
     textspan.style.margin="0 8px";

     if (todo.completed){
        textspan.style.textDecoration="line-through";

     }
     
    //  textspan.addEventListener("dblclick",()=>{
    //     const newtext=prompt("edittodo",todo.text);
    //     if(newtext!==null && newtext.trim()!==""){
    //     todo.text=newtext.trim();
    //     textspan.textContent=todo.text;
    //      savetodos();
    //     }}
    // );


    const editbtn=document.createElement("edtbutton");
    editbtn.textContent="Edit";
    editbtn.addEventListener("click",()=>{

        const newtext=prompt("edittodo",todo.text);
        if(newtext!==null && newtext.trim()!==""){
        todo.text=newtext.trim();
        textspan.textContent=todo.text;
         savetodos();
        }

    });


    const delbtn=document.createElement("button");
    delbtn.textContent="DELETE";
    delbtn.addEventListener("click",()=>{
        todos.splice(index,1);
        render();
        savetodos();

    });
    
    li.appendChild(checkbox);
    li.appendChild(textspan);
    li.appendChild(editbtn);
    li.appendChild(delbtn);
    return li;
    

}

function render(){
    list.innerHTML=" ";
    todos.forEach((todo,index)=>{
        const node=createtodonode(todo,index);
        list.appendChild(node);
    });

}

function addtodos(){

    const text=input.value.trim();
    if(!text){
        return;
    }

    todos.push({text: text, completed:false});
    input.value="";
    render();
    savetodos();



}

addbtn.addEventListener("click",addtodos);
render();