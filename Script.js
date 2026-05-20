function addBug(){

    let bug = document.getElementById("bug").value;

    if(bug == ""){
        alert("Enter bug");
        return;
    }

    let li = document.createElement("li");
    li.innerText = bug;

    document.getElementById("list").appendChild(li);

    document.getElementById("bug").value = "";
}