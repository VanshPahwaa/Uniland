
const leadTableContainer=document.getElementById("lead-table-container");

async function renderLeadTable() {
  try {
    // 1. Get fresh data from API
    const res = await fetch("http://localhost:8080/leads"); // <-- your API route returning JSON
    const agent = await fetch("http://localhost:8080/backend/admin/agents"); // <-- your API route returning JSON

    const agentData=await agent.json();
    const data = await res.json();
    console.log(data.data)
    // 2. Build HTML table
    let html = `
      <table class="w-100 items-list bg-transparent">
        <thead>
          <tr>
            <th>Sr No.</th>
            <th>Enquirer Details</th>
            <th>Interested</th>
            <th>Assign</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
    `;

    data.data.forEach((lead, index) => {
      html += `
        <tr id="lead-${lead._id}">
          <td>${index + 1}</td>
          <td>
            <div>
              <span>${lead.clientName}</span><br>
              <span>${lead.email}</span><br>
              <span>${lead.phone}</span>
            </div>
          </td>
          <td>
            <div>
              <h6>${lead.leadType}</h6>
              <a href="#">View Property</a>
            </div>
          </td>
          <td>
            <div class="assigned" id="assigned-agent">${lead.assigned?.username || "Not Assigned"}</div>
            <select class="form-select d-none" name="assigned" id="assign-agent" data-leadId="${lead._id}">
              <option value="" ${!lead.assigned ? "selected" : ""} hidden>Select Agent</option>
              ${agentData.data.map(agent => `
                <option value="${agent._id}" ${lead.assigned?.username === agent.username ? "selected" : ""}>
                  ${agent.username}
                </option>
              `).join("")}
            </select>
          </td>
          <td>
            <span class="status" id="assigned-leadStatus">${lead.leadStatus || ""}</span>
            <select class="form-select d-none" name="leadStatus" id="assign-leadStatus">
              <option value="" disabled hidden>Select Lead Status</option>
              <option value="pending" ${lead.leadStatus === "pending" ? "selected" : ""}>pending</option>
              <option value="active" ${lead.leadStatus === "active" ? "selected" : ""}>active</option>
              <option value="closed" ${lead.leadStatus === "closed" ? "selected" : ""}>closed</option>
            </select>
          </td>
          <td>
            <a href="javascript:void(0)" class="edit-lead" id="edit-lead"><i class="fas fa-edit"></i></a>
            <a href="javascript:void(0)" class="save-lead d-none" id="save-lead"><svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="40px" fill="#AA8453"><path d="M280-160v-66.67h400V-160H280Zm166.67-166.67V-673L331.33-558l-46.66-46.67L480-800l195.33 195.33L628.67-558 513.33-673v346.33h-66.66Z"/></svg></a>
          </td>
        </tr>
      `;
    });

    html += "</tbody></table>";

    // 3. Inject into container
    document.getElementById("lead-table-container").innerHTML = html;

  } catch (err) {
    console.error("Error rendering table:", err);
  }
}

// Call it once on page load
renderLeadTable();

// Event delegation for edit
leadTableContainer.addEventListener("click", function(e) {
    if (e.target.closest(".edit-lead")) {
        e.preventDefault();
        const row = e.target.closest("tr");
        toggleEditState(row);
    }
});

// Event delegation for save
leadTableContainer.addEventListener("click", async function(e) {
    if (e.target.closest(".save-lead")) {
        e.preventDefault();
        const row = e.target.closest("tr");
        await saveLead(row);
    }
});

function toggleEditState(row) {
    const assignedLeadStatus = row.querySelector(".status");
    const assignedAgent = row.querySelector(".assigned");
    const assignLeadStatus = row.querySelector("select[name='leadStatus']");
    const assignAgent = row.querySelector("select[name='assigned']");
    const saveLeadButton = row.querySelector(".save-lead");

    assignedLeadStatus.classList.toggle("d-none");
    assignedAgent.classList.toggle("d-none");
    assignLeadStatus.classList.toggle("d-none");
    assignAgent.classList.toggle("d-none");
    saveLeadButton.classList.toggle("d-none");
}


const editButton = document.getElementById("edit-lead")
const assignedAgent = document.getElementById("assigned-agent");
const assignedLeadStatus = document.getElementById("assigned-lead-status");
const assignLeadStatus = document.getElementById("assign-lead-status")
const assignAgent = document.getElementById("assign-agent");
const saveLeadButton = document.getElementById("save-lead");

console.log(editButton)



editButton.addEventListener("click", function(e){
    e.preventDefault()
    console.log("hlo")
    toggleEditState()
})

// function toggleEditState() {
//     assignedLeadStatus.classList.toggle('d-none')
//     assignedAgent.classList.toggle("d-none")
//     assignLeadStatus.classList.toggle("d-none");
//     assignAgent.classList.toggle("d-none");
//     saveLeadButton.classList.toggle("d-none")
// }

// saveLeadButton.addEventListener("click", async function (e) {
//     try {
//         e.preventDefault()
//         let newData={}
//         if(assignAgent.value){
//             newData={...newData,assigned:assignAgent.value}
//         }
//         if(assignLeadStatus.value){
//             newData={...newData,leadStatus:assignLeadStatus.value}
//         }
//         const result = await fetch("http://localhost:8080/backend/admin/lead/" + assignAgent.dataset.leadid, {
//             method: 'PATCH',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify(newData)
//         })
//         if (!result.ok) {
//             return Toastify({
//                 text: "not updated due server error",
//                 duration: 3000,
//                 gravity: "top",
//                 position: "center",
//                 close: true,
//                 backgroundColor: "#AA8453",
//                 style: {
//                     color: "#FFFFFF"
//                 }
//             }).showToast();
//         }
//         toggleEditState()
        
//         Toastify({
//             text: "Success: Updated Successfully",
//             duration: 3000,
//             gravity: "top",
//             position: "center",
//             close: true,
//             backgroundColor: "#AA8453",
//             style: {
//                 color: "#FFFFFF"
//             }
//         }).showToast();
        

//     } catch (error) {
//         Toastify({
//             text: error.message,
//             duration: 3000,
//             gravity: "top",
//             position: "center",
//             close: true,
//             backgroundColor: "#AA8453",
//             style: {
//                 color: "#FFFFFF"
//             }
//         }).showToast();
//     }
// })
async function saveLead(row) {
    const assignAgent = row.querySelector("select[name='assigned']");
    const assignLeadStatus = row.querySelector("select[name='leadStatus']");
    const assignedAgentSpan = row.querySelector(".assigned");
    const assignedStatusSpan = row.querySelector(".status");
    const leadId = assignAgent.dataset.leadid;

    let newData = {};
    if (assignAgent.value) newData.assigned = assignAgent.value;
    if (assignLeadStatus.value) newData.leadStatus = assignLeadStatus.value;

    const result = await fetch("http://localhost:8080/backend/admin/lead/" + leadId, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newData)
    });

    if (result.ok) {
        // ✅ update spans with latest values
        if (assignAgent.value) {
            const selectedOption = assignAgent.options[assignAgent.selectedIndex];
            assignedAgentSpan.textContent = selectedOption.textContent; 
        }
        if (assignLeadStatus.value) {
            assignedStatusSpan.textContent = assignLeadStatus.value;
        }

        // ✅ toggle back to view mode
        toggleEditState(row);

        Toastify({
            text: "Success: Updated Successfully",
            duration: 3000,
            gravity: "top",
            position: "center",
            close: true,
            backgroundColor: "#AA8453",
            style: { color: "#FFFFFF" }
        }).showToast();
    } else {
        Toastify({
            text: "Error updating",
            duration: 3000,
            gravity: "top",
            position: "center",
            close: true,
            backgroundColor: "#AA8453",
            style: { color: "#FFFFFF" }
        }).showToast();
    }
}


