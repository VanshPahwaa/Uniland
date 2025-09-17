
const locationTableContainer = document.getElementById("location-table-container");

async function renderLocationTable(page = 1) {
    try {
        // 1. Get fresh data from API
        // const res = await fetch("http://localhost:8080/leads"); // <-- your API route returning JSON
        const locations = await fetch("http://localhost:8080/backend/location/"); // <-- your API route returning JSON

        const locationData = await locations.json();


        console.log(locationData)
        // 2. Build HTML table
        let html = `
      <table class="w-100 items-list bg-transparent">
        <thead>
          <tr>
                <th>Sr No.</th>
                <th>Locations</th>
                <th>Action</th> 
          </tr>
        </thead>
        <tbody>
    `;

        locationData.data.location.forEach((location, index) => {
            html += `
        <tr id="lead-${location._id}" data-location-id="${location._id}">
          <td>${index + 1}</td>
          <td>
            <div>
              <span>${location.locationName}</span><br>
            </div>
          </td>
          
          <td>
            <a href="/admin/edit-location/${location._id}" class="edit-lead" id="edit-lead"><i class="fas fa-edit"></i></a>
            </td>
            </tr>
            `;
        });
        // it is needed to be added when want to add the funcitonality of deleting location
        // <a href="javascript:void(0)" class="delete-location" id="delete-location"><i class="fa-solid fa-trash"></i></a>

        html += "</tbody></table>";


        let pagination = locationData.data.pagination;

        let paginationHtml = `<div class="col-12 d-flex justify-content-center flex-row">
            <nav aria-label="Page navigation example">
                <ul class="pagination">`;

        paginationHtml += `
    <li class="page-item ${pagination.hasPrev ? "" : "disabled"}">
      <a class="page-link" href="#" aria-label="Previous" id="previous-page">
        <span aria-hidden="true">&laquo;</span>
      </a>
    </li>`;

        paginationHtml += `
    <li class="page-item">
      <a class="page-link" href="#">${pagination.currentPage}</a>
    </li>`;

        paginationHtml += `
    <li class="page-item ${pagination.hasNext ? "" : "disabled"}">
      <a class="page-link" href="#" aria-label="Next" id="next-page">
        <span aria-hidden="true">&raquo;</span>
      </a>
    </li>`;

        paginationHtml += `
                </ul>
            </nav>
          </div>`;



        // 3. Inject into container
        document.getElementById("location-table-container").innerHTML = html;
        document.getElementById("pagination").innerHTML = paginationHtml;

    } catch (err) {
        console.error("Error rendering table:", err);
    }
}

// Call it once on page load
renderLocationTable();



// Event delegation for edit
// leadTableContainer.addEventListener("click", function (e) {
//     if (e.target.closest(".edit-lead")) {
//         e.preventDefault();
//         const row = e.target.closest("tr");
//         toggleEditState(row);
//     }
// });



//DELETING FUNCTIONALITY
// async function deleteLocation(id) {
//     try {
//         const result = await fetch(`http://localhost:8080/backend/location/${id}`, {
//             method: 'delete'
//         }); // <-- your API route returning JSON

//         const resultData = await result.json()
//         console.log(resultData)
//         alert(resultData.message + (resultData.success == true || resultData.error))

//     } catch (error) {
//         alert("Something went wrong")
//     }
// }

// // Event delegation for delete
// locationTableContainer.addEventListener("click", async function (e) {
//     if (e.target.closest(".delete-location")) {
//         e.preventDefault();
//         const confirmed = confirm("Are you sure you want to delete this location?");
//         if (confirmed) {
//             const row = e.target.closest("tr");
//             console.log(row.dataset.locationId)
//             const result = await deleteLocation(row.dataset.locationId);
//             renderLocationTable()
//         } else {
//           //nothin to do
//         }

//     }
// });





// function toggleEditState(row) {
//     const assignedLeadStatus = row.querySelector(".status");
//     const assignedAgent = row.querySelector(".assigned");
//     const assignLeadStatus = row.querySelector("select[name='leadStatus']");
//     const assignAgent = row.querySelector("select[name='assigned']");
//     const saveLeadButton = row.querySelector(".save-lead");

//     assignedLeadStatus.classList.toggle("d-none");
//     assignedAgent.classList.toggle("d-none");
//     assignLeadStatus.classList.toggle("d-none");
//     assignAgent.classList.toggle("d-none");
//     saveLeadButton.classList.toggle("d-none");
// }


// const editButton = document.getElementById("edit-lead")
// const assignedAgent = document.getElementById("assigned-agent");
// const assignedLeadStatus = document.getElementById("assigned-lead-status");
// const assignLeadStatus = document.getElementById("assign-lead-status")
// const assignAgent = document.getElementById("assign-agent");
// const saveLeadButton = document.getElementById("save-lead");

// console.log(editButton)



// editButton.addEventListener("click", function (e) {
//     e.preventDefault()
//     console.log("hlo")
//     toggleEditState()
// })

// // function toggleEditState() {
// //     assignedLeadStatus.classList.toggle('d-none')
// //     assignedAgent.classList.toggle("d-none")
// //     assignLeadStatus.classList.toggle("d-none");
// //     assignAgent.classList.toggle("d-none");
// //     saveLeadButton.classList.toggle("d-none")
// // }

// // saveLeadButton.addEventListener("click", async function (e) {
// //     try {
// //         e.preventDefault()
// //         let newData={}
// //         if(assignAgent.value){
// //             newData={...newData,assigned:assignAgent.value}
// //         }
// //         if(assignLeadStatus.value){
// //             newData={...newData,leadStatus:assignLeadStatus.value}
// //         }
// //         const result = await fetch("http://localhost:8080/backend/admin/lead/" + assignAgent.dataset.leadid, {
// //             method: 'PATCH',
// //             headers: {
// //                 'Content-Type': 'application/json'
// //             },
// //             body: JSON.stringify(newData)
// //         })
// //         if (!result.ok) {
// //             return Toastify({
// //                 text: "not updated due server error",
// //                 duration: 3000,
// //                 gravity: "top",
// //                 position: "center",
// //                 close: true,
// //                 backgroundColor: "#AA8453",
// //                 style: {
// //                     color: "#FFFFFF"
// //                 }
// //             }).showToast();
// //         }
// //         toggleEditState()

// //         Toastify({
// //             text: "Success: Updated Successfully",
// //             duration: 3000,
// //             gravity: "top",
// //             position: "center",
// //             close: true,
// //             backgroundColor: "#AA8453",
// //             style: {
// //                 color: "#FFFFFF"
// //             }
// //         }).showToast();


// //     } catch (error) {
// //         Toastify({
// //             text: error.message,
// //             duration: 3000,
// //             gravity: "top",
// //             position: "center",
// //             close: true,
// //             backgroundColor: "#AA8453",
// //             style: {
// //                 color: "#FFFFFF"
// //             }
// //         }).showToast();
// //     }
// // })
// async function saveLead(row) {
//     const assignAgent = row.querySelector("select[name='assigned']");
//     const assignLeadStatus = row.querySelector("select[name='leadStatus']");
//     const assignedAgentSpan = row.querySelector(".assigned");
//     const assignedStatusSpan = row.querySelector(".status");
//     const leadId = assignAgent.dataset.leadid;

//     let newData = {};
//     if (assignAgent.value) newData.assigned = assignAgent.value;
//     if (assignLeadStatus.value) newData.leadStatus = assignLeadStatus.value;

//     const result = await fetch("http://localhost:8080/backend/admin/lead/" + leadId, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(newData)
//     });

//     if (result.ok) {
//         // ✅ update spans with latest values
//         if (assignAgent.value) {
//             const selectedOption = assignAgent.options[assignAgent.selectedIndex];
//             assignedAgentSpan.textContent = selectedOption.textContent;
//         }
//         if (assignLeadStatus.value) {
//             assignedStatusSpan.textContent = assignLeadStatus.value;
//         }

//         // ✅ toggle back to view mode
//         toggleEditState(row);

//         Toastify({
//             text: "Success: Updated Successfully",
//             duration: 3000,
//             gravity: "top",
//             position: "center",
//             close: true,
//             backgroundColor: "#AA8453",
//             style: { color: "#FFFFFF" }
//         }).showToast();
//     } else {
//         Toastify({
//             text: "Error updating",
//             duration: 3000,
//             gravity: "top",
//             position: "center",
//             close: true,
//             backgroundColor: "#AA8453",
//             style: { color: "#FFFFFF" }
//         }).showToast();
//     }
// }


