function agregarTarea(){
    let input = document.getElementById("tareaInput");
    let tarea = input.value;
    
    if(tarea === ""){
        return;
    }
    
    let li = document.createElement("li");
    li.textContent = tarea;
    
    let botonEliminar = document.createElement("button");
    botonEliminar.textContent = "X";
    
    botonEliminar.onclick = function(){
        li.remove();
    }
    
    li.appendChild(botonEliminar);
    
    document.getElementById("lista").appendChild(li);
    
    input.value = "";

}