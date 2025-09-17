document.addEventListener("DOMContentLoaded", function () {
    console.log("hlo", propertyData)
    // 🏠 Fill basic text fields
    document.querySelector("[name='title']").value = propertyData.title || "";
    document.querySelector("[name='description']").value = propertyData.description || "";
    document.querySelector("[name='yearOfConstruction']").value = propertyData.yearOfConstruction || "";
    document.querySelector("[name='area']").value = propertyData.area || "";
    document.querySelector("[name='rent']").value = propertyData.rent || "";
    document.querySelector("[name='pricePerSqFt']").value = propertyData.pricePerSqFt || "";
    document.querySelector("[name='price']").value = propertyData.price || "";
    document.querySelector("[name='builderName']").value = propertyData.builderName || "";

    // 🏷️ Dropdown: Property Types
    let propertyTypeSelect = document.querySelector("[name='propertyType']");
    propertyTypes.forEach(type => {
        let opt = document.createElement("option");
        opt.value = type.name;
        opt.textContent = type.name;
        if (propertyData.propertyType === type.name) opt.selected = true;
        propertyTypeSelect.appendChild(opt);
    });

    // 🏷️ Dropdown: Listing Status
    let listingStatusSelect = document.querySelector("[name='listingStatus']");
    ["Published", "Unpublished"].forEach(status => {
        let opt = document.createElement("option");
        opt.textContent = status;
        if (propertyData.listingStatus === status) opt.selected = true;
        listingStatusSelect.appendChild(opt);
    });

    // 🏷️ Dropdown: Property Status
    let statusSelect = document.querySelector("[name='propertyStatus']");
    propertyStatusList.forEach(status => {
        let opt = document.createElement("option");
        opt.value = status.name;
        opt.textContent = status.name;
        if (propertyData.propertyStatus === status.name) opt.selected = true;
        statusSelect.appendChild(opt);
    });

    // 🛠️ Amenities (checkboxes)
    let amenitiesContainer = document.querySelector(".d-flex.gap-3");
    amenitiesList.forEach(amenity => {
        let div = document.createElement("div");
        div.classList.add("form-check");

        let input = document.createElement("input");
        input.type = "checkbox";
        input.classList.add("form-check-input");
        input.id = "amenity" + amenity.name;
        input.name = "amenities[]";
        input.value = amenity._id;
        if (propertyData.amenities.includes(amenity._id)) input.checked = true;

        let label = document.createElement("label");
        label.classList.add("form-check-label");
        label.setAttribute("for", "amenity" + amenity.name);
        label.textContent = amenity.name;

        div.appendChild(input);
        div.appendChild(label);
        amenitiesContainer.appendChild(div);
    });

    // 🏠 Address
    document.querySelector("[name='address[unit]']").value = propertyData.address.unit || "";
    document.querySelector("[name='address[street]']").value = propertyData.address.street || "";
    document.querySelector("[name='address[city]']").value = propertyData.address.city || "";
    document.querySelector("[name='address[district]']").value = propertyData.address.district || "";
    document.querySelector("[name='address[state]']").value = propertyData.address.state || "";
    document.querySelector("[name='address[pincode]']").value = propertyData.address.pincode || "";

    // 🏠 Additional Info
    document.querySelector("[name='additionalInformation[rooms]']").value = propertyData.additionalInformation.rooms || "";
    document.querySelector("[name='additionalInformation[bathrooms]']").value = propertyData.additionalInformation.bathrooms || "";

    // 🏠 NearBy Places
    let nearByPlaceContainer = document.getElementById("nearByPlaceContainer");
    nearByPlaceContainer.innerHTML = ""; // clear default

    propertyData.additionalInformation.nearByPlace.forEach((place, index) => {
        let row = document.createElement("div");
        row.classList.add("row", "gap-3", "mt-2", "near-by-place-row");

        row.innerHTML = `
      <div class="col-md-4">
        <input type="text" name="additionalInformation[nearByPlace][${index}][placeName]" 
          class="form-control" placeholder="Name of the place" value="${place.placeName}" required>
      </div>
      <div class="col-md-4">
        <input type="number" name="additionalInformation[nearByPlace][${index}][distance]" 
          class="form-control" placeholder="Distance (km)" value="${place.distance}" required>
      </div>
    `;

        nearByPlaceContainer.appendChild(row);
    });

    // 📷 Image Preview
    if (propertyData.imageBase64) {
        document.getElementById("previewFrame").src = "data:image/png;base64," + propertyData.imageBase64;
        document.getElementById("placeholderText").style.display = "none";
    }
});



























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



// FOR FORM SUBMITION
document.getElementById("myForm").addEventListener("submit", async function (e) {
    try {
        e.preventDefault(); // stop full page reload
        const formData = new FormData(this);
        console.log([...formData.entries()])
       
        const pathParts = window.location.pathname.split("/");
        // ["", "admin", "edit-property", "12345"]

        const id = pathParts[pathParts.length - 1];
        console.log("Property ID:", this.action+id);

        const response = await fetch(this.action + id, {
            method: "put",
            body: formData
        });

        const result = await response.json();
        if (result.success) {
            Toastify({
                text: "Property Updated successfully!",
                duration: 3000,
                gravity: "top",
                position: "center",
                close: true,
                style: {
                    color: "#FFFFFF",
                    backgroundColor: "#AA8453"
                }
            }).showToast();
            // window.location.replace("http://localhost:8080/admin");
            // preview.style.src = "";
        } else {
            Toastify({
                text: "Something went wrong",
                duration: 3000,
                gravity: "top",
                close: true,
                position: "center",

                style: {
                    color: "#FFFFFF",
                    backgroundColor: "#AA8453",
                }
            }).showToast();
        }
    } catch (error) {

        Toastify({
            text:  error.messaage || "Network error!",
            duration: 3000,
            gravity: "top",
            close: true,
            position: "center",
            style: {
                color: "#FFFFFF",
                backgroundColor: "#AA8453",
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
    col1.classList.add("col-md-4");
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
