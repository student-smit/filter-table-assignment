let filterTextEl = document.getElementById("filter-text");
let table = document.getElementById("my-table")
let rows = table.getElementsByTagName("tr");

function filterText(){
let rowsText = rows
for(let i = 0 ; i < rowsText.length; i++){
if (rowsText[i].innerText.toLowerCase().indexOf(filterTextEl.value.toLowerCase())!== -1){
     rowsText[i].style.display = "";

}
else {
    rowsText[i].style.display = "none";
}
}
}
