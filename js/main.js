function toToList() {

    var works = document.querySelector("#works").value;
    var result = document.querySelector("#result");

    if (works == "") {
        alert("Please Enter Your Works");
        return false;
    } else {

        var myLi = document.createElement("li");
        myLi.innerHTML = works;
        result.appendChild(myLi);
        document.querySelector("#works").value = "";

        var deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = "🗑️";
        deleteBtn.className = "btn btn-danger btn-sm ml-2";
        deleteBtn.onclick = function() {
            result.removeChild(myLi);
        };

        myLi.appendChild(deleteBtn);
        result.appendChild(myLi);
        document.querySelector("#works").value = "";
        return false;
    }
}

function resetInput() {
    document.querySelector("#works").value = "";
    document.querySelector("#result").innerHTML = "";
    return false;
}