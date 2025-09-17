const myForm = document.getElementById("myForm");
myForm.addEventListener("submit", async function (e) {
    try {

        // Full path after domain
        const path = window.location.pathname;
        // "/admin/edit-property/12345"

        const parts = path.split("/");
        const id = parts[parts.length - 1]; // "1
        e.preventDefault()
        const formData = new FormData(this);
        const urlEncodedData = new URLSearchParams(formData);

        if (urlEncodedData.password) {
            if (urlEncodedData.password !== urlEncodedData.confirmPassword) {
                throw new Error("Passwords do not match");
            }
            
            // user.password = await bcrypt.hash(req.body.password, 10);
        }

        const res = await fetch(this.action + id, {
            method: "put",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: urlEncodedData
        });
        const data = await res.json()
        if (data.success) {
            Toastify({
                text: data.message,
                duration: 3000,
                gravity: "top",
                position: "center",
                close: true,
                backgroundColor: "#AA8453",
                style: {
                    color: "#FFFFFF"
                }
            }).showToast();
        } else {
            Toastify({
                text: data.message,
                duration: 3000,
                gravity: "top",
                position: "center",
                close: true,
                backgroundColor: "#AA8453",
                style: {
                    color: "#FFFFFF"
                }
            }).showToast();
        }
    } catch (error) {
        Toastify({
            text: error.message,
            duration: 3000,
            gravity: "top",
            position: "center",
            close: true,
            backgroundColor: "#AA8453",
            style: {
                color: "#FFFFFF"
            }
        }).showToast();
    }
})
