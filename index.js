let task="";
let isStored=false;
let editedtask="";
$("#add").click(function(){
task=$("#input").val();
if(task!==""&& !isStored){
    let newElement=$("<div ></div>").addClass("added-tasks").addClass("another-class");
    let editBtn=$("<button >Edit</button>").addClass("edit");
    let text=$("<span></span>").text(task).addClass("task-text");
    let deleteBtn=$("<button>Delete</button>").addClass("delete")
    let checkBox= $("<input>",{type: "checkbox" }).addClass("checkBox");
    newElement.append(text,checkBox,editBtn,deleteBtn);
    $("#tasks").append(newElement);
}
if(task!==""&& isStored){
 editedtask.text(task);
}
task="";
$("#input").val("");
});
$(".task-container").on("click",".delete",function(){
    $(this).parent().remove();
    isStored=false;
});
$(".task-container").on("click",".edit",function(){
     editedtask=$(this).siblings(".task-text");
     task=editedtask.text();
    $("#input").val(task);
    isStored=true;
})
