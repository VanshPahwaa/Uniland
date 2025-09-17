// document.querySelector("#filterForm").addEventListener("submit", async (e) => {
//     e.preventDefault();

//     const form = e.target;
//     const formData = new FormData(form);

//     // Convert to object
//     const data = Object.fromEntries(formData.entries());
//     console.log("data to be sent", data);

//     // Convert formData -> query string
//     const queryString = new URLSearchParams(data).toString();

//     // Final URL with query params
//     const url = form.action + "?" + queryString;


//     console.log("Final URL:", url);

//     // Fetch with GET request
//     const res = await fetch(url, {
//         method: "GET"
//     });

//     const result = await res.json();
//     console.log("Server response:", result);

//     renderedProperties(result)
// });


// function renderedProperties(result) {
//     try {
//         const resultsDiv = document.querySelector("#filtered-properties");
//         const propertiesNotFound=document.querySelector("")
//         resultsDiv.innerHTML = ""; // clear old results

//         if (!data || data.length === 0) {
//             resultsDiv.innerHTML = "<p>No properties found</p>";
//             return;
//         }

//         data.forEach(property => {
//             const div = document.createElement("div");
//             div.className = "property-card";
//             div.innerHTML = `
//       <h3>${property.title}</h3>
//       <p>City: ${property.city}</p>
//       <p>Type: ${property.type}</p>
//       <p>Price: ₹${property.price}</p>
//     `;
//             resultsDiv.appendChild(div);
//         });
//     } catch (error) {

//     }
// }