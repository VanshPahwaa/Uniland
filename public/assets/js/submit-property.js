// can be used for future use in displaying custom messaage in case it is not validated 
// (function () {
//     'use strict'

//     const forms = document.querySelectorAll('.needs-validation')

//     Array.from(forms).forEach(function (form) {
//         form.addEventListener('submit', function (event) {
//             if (!form.checkValidity()) {
//                 event.preventDefault()
//                 event.stopPropagation()
//             }
//             form.classList.add('was-validated')
//         }, false)
//     })
// })()

// for image selection
const fileInput = document.getElementById("fileUpload");
const preview = document.getElementById("previewFrame");
const placeholder = document.getElementById("placeholderText");



//FOR IMAGE PREVIEW
// Set an empty placeholder initially
// preview.src = "";
preview.style.background = "#f8f9fa"; // light gray frame
preview.style.objectFit = "contain";

fileInput.addEventListener("change", function () {
    if (this.files && this.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            preview.src = e.target.result;  // show image
            preview.style.background = "none"; // remove placeholder
            placeholder.style.display = "none";
        };
        reader.readAsDataURL(this.files[0]);
    } else {
        // Reset to empty frame if no file is chosen
        preview.src = "";
        preview.style.background = "#f8f9fa";
        placeholder.style.display = "block";

    }
});


const secondaryImage = document.getElementById("secondaryImage");
const container = document.getElementById("secondaryImageContainer");

// keep track of selected files
let selectedFiles = [];
const MAX_SIZE=2*1024*1024*1024;
secondaryImage.addEventListener("change", () => {
  // convert FileList to array and merge with existing files
//   selectedFiles = [...selectedFiles, ...Array.from(secondaryImage.files)];

const validFiles = [];
  for (let file of secondaryImage.files) {
    if (file.size > MAX_SIZE) {
      alert(`${file.name} is too large! Max size is 2MB`);
    } else {
      validFiles.push(file);
    }
  }

  // Only keep valid files
  selectedFiles = [...selectedFiles, ...validFiles];
 
  // clear input value so same file can be reselected if needed
  secondaryImage.value = ""; // reset input
  renderPreviews();
});

function renderPreviews() {
  container.innerHTML = ""; // clear container

  selectedFiles.forEach((file, index) => {
    const wrapper = document.createElement("div");
    wrapper.style.position = "relative";
    wrapper.style.display = "inline-block";

    const image = document.createElement("img");
    image.src = URL.createObjectURL(file);
    image.style.width = "120px";
    image.style.height = "120px";
    image.style.objectFit = "cover";
    image.style.borderRadius = "8px";
    image.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";

    const removeBtn = document.createElement("span");
    removeBtn.innerHTML = "&times;";
    removeBtn.style.position = "absolute";
    removeBtn.style.top = "5px";
    removeBtn.style.right = "8px";
    removeBtn.style.cursor = "pointer";
    removeBtn.style.background = "rgba(0,0,0,0.6)";
    removeBtn.style.color = "white";
    removeBtn.style.borderRadius = "50%";
    removeBtn.style.padding = "2px 6px";
    removeBtn.style.fontSize = "16px";
    removeBtn.title = "Remove";

    removeBtn.addEventListener("click", () => {
      selectedFiles.splice(index, 1); // remove file from array
      renderPreviews(); // re-render
    });

    wrapper.appendChild(image);
    wrapper.appendChild(removeBtn);
    container.appendChild(wrapper);
  });
}


// FOR FORM SUBMITION
document.getElementById("myForm").addEventListener("submit", async function (e) {
    try {
        console.log("hlo")
    e.preventDefault(); // stop full page reload
    // http://localhost:8080/backend/admin/agent/
    const formData = new FormData(this);
    console.log("this form data",formData);
    const response = await fetch(this.action, {
        method: "post",
        body: formData
    });
    
    
        console.log("in result", response)
        const result = await response.json();

        if (result.success) {
            // this.classList.add("was-validated");
            Toastify({
                text: "Form submitted successfully!",
                duration: 3000,
                gravity: "top",
                position: "center",
                close: true,
                backgroundColor: "#AA8453",
                style: {
                    color: "#FFFFFF"
                }
            }).showToast();
            this.reset()
            preview.style.src = "";
        } else {
            Toastify({
                text: result.message || "Something went wrong",
                duration: 3000,
                gravity: "top",
                close: true,
                position: "center",
                backgroundColor: "#AA8453",
                style: {
                    color: "#FFFFFF"
                }
            }).showToast();
        }
    } catch (err) {

        Toastify({
            text: err.message || "Network error!",
            duration: 3000,
            gravity: "top",
            close: true,
            position: "center",
            backgroundColor: "#AA8453",
            style: {
                color: "#FFFFFF"
            }
        }).showToast();
    }
});


// for dynamic fields of property and rent
document.getElementById("propertyStatus").addEventListener("change", function () {
    const rentFields = document.querySelectorAll(".rent-fields");
    const saleFields = document.querySelectorAll(".sale-fields");

    // Reset all fields (hide + not required + clear value)
    function resetFields(fields) {
        fields.forEach(field => {
            field.classList.add("d-none");
            const input = field.querySelector("input");
            if (input) {
                input.required = false;
                input.value = "";
            }
        });
    }

    resetFields(rentFields);
    resetFields(saleFields);

    // Show relevant fields based on selection
    if (this.value === "For Rent") {
        rentFields.forEach(field => {
            field.classList.remove("d-none");
            field.querySelector("input").required = true;
        });
    } else if (this.value === "For Sale") {
        saleFields.forEach(field => {
            field.classList.remove("d-none");
            field.querySelector("input").required = true;
        });
    } else if (this.value === "For Sale or Rent") {
        rentFields.forEach(field => {
            field.classList.remove("d-none");
            field.querySelector("input").required = true;
        });
        saleFields.forEach(field => {
            field.classList.remove("d-none");
            field.querySelector("input").required = true;
        });
    }
});




// FOR DYNAMIC ROWS IN NEAR BY PLACE
let nearByIndex = 1; // start from 1 because 0 is already used

document.querySelector(".add-data-row").addEventListener("click", function (e) {
    e.preventDefault();

    const container = document.getElementById("nearByPlaceContainer");

    // Create a wrapper row
    const row = document.createElement("div");
    row.classList.add("row", "g-4", "mt-2");

    // Place input
    const col1 = document.createElement("div");
    col1.classList.add( "col-md-4");
    col1.innerHTML = `
    <input type="text" name="additionalInformation[nearByPlace][${nearByIndex}][place]"
           class="form-control" placeholder="Name of the place">
  `;

    // Distance input
    const col2 = document.createElement("div");
    col2.classList.add("col-md-4");
    col2.innerHTML = `
    <input type="number" name="additionalInformation[nearByPlace][${nearByIndex}][distance]"
           class="form-control" placeholder="Distance (km)">
  `;

    // Remove button
    const col3 = document.createElement("div");
    col3.classList.add("col-xl-2", "col-md-4");
    col3.innerHTML = `
    <button type="button" class="btn btn-sm btn-danger remove-row">Remove</button>
  `;

    // Append inputs into row
    row.appendChild(col1);
    row.appendChild(col2);
    row.appendChild(col3);

    // Insert row before "Add New Row" link
    container.insertBefore(row, container.lastElementChild);

    nearByIndex++;
});

// Remove row handler (event delegation)
document.getElementById("nearByPlaceContainer").addEventListener("click", function (e) {
    if (e.target.classList.contains("remove-row")) {
        e.target.closest(".row").remove();
    }
});




// let nearByIndexforFloor = 1; // start from 1 because 0 is already used

// document.querySelector(".add-data-row-floor-plan").addEventListener("click", function (e) {
//     e.preventDefault();

//     const container = document.getElementById("floorPlanContainer");

//     // Create a wrapper row
//     const row = document.createElement("div");
//     row.classList.add("row", "g-3", "mt-2");

//     // Place input
//     const col1 = document.createElement("div");
//     col1.classList.add("col-xl-8", "col-md-6");
//     col1.innerHTML = `
//     <input type="number" name="additionalInformation[floorPlan][${nearByIndexforFloor}][floor]"
//            class="form-control" placeholder="Floor">
//   `;

//     // Distance input
//     const col2 = document.createElement("div");
//     col2.classList.add("col-xl-2", "col-md-6");
//     col2.innerHTML = `
//     <input type="text" name="additionalInformation[floorPlan][${nearByIndexforFloor}][discreption]"
//            class="form-control" placeholder="Discreption">
//   `;

//     // Remove button
//     const col3 = document.createElement("div");
//     col3.classList.add("col-xl-2", "col-md-6");
//     col3.innerHTML = `
//     <button type="button" class="btn btn-sm btn-danger remove-row-floor-plan">Remove</button>
//   `;

//     // Append inputs into row
//     row.appendChild(col1);
//     row.appendChild(col2);
//     row.appendChild(col3);

//     // Insert row before "Add New Row" link
//     container.insertBefore(row, container.lastElementChild);

//     nearByIndexforFloor++;
// });

// // Remove row handler (event delegation)
// document.getElementById("floorPlanContainer").addEventListener("click", function (e) {
//     if (e.target.classList.contains("remove-row-floor-plan")) {
//         e.target.closest(".row").remove();
//     }
// });



// FOR DYNAMIC ROWS OF FLOOR PLAN
const addBtn = document.querySelector(".add-data-row-floor-plan");
// const addBtn=document.getElementById("add-data-row-floor-plan")

let rowIndex = 1; // start from 1, since 0 is already present

addBtn.addEventListener("click", function (e) {
    e.preventDefault();
    const container = document.getElementById("floorPlanContainer");

    const row = document.createElement("div");
    row.classList.add("floor-plan-row", "row", "mt-2");

    row.innerHTML = `
      <div class="col-md-4">
        <input class="form-control"
          name="additionalInformation[floorPlan][${rowIndex}][floor]" 
          type="number" placeholder="Floor">
      </div>
      <div class="col-md-6 row">
  <div class="col-9">
    <input class="form-control"
      name="additionalInformation[floorPlan][${rowIndex}][description]" 
      placeholder="Description" required>
  </div>
  <div class="col-3">
    <button type="button" class="btn btn-danger w-100 remove-row-floor-plan">
      Remove
    </button>
  </div>
</div>
    `;

    // Insert new row before the add button row
    container.insertBefore(row, addBtn.parentElement);

    // Remove row handler
    row.querySelector(".remove-row-floor-plan").addEventListener("click", function () {
      row.remove();
    });

    rowIndex++; // increment index for next row
  });
