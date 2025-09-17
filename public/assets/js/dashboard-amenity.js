const addButton = document.getElementById("add-new-row");

addButton.addEventListener("click", async function (e) {
    e.preventDefault();
    const newRow = document.createElement("tr")
    const firstCol = document.createElement("td");
    firstCol.innerHTML = `<div class="db-comments-author">
                      <span><%=index+1%></span></div>`

})