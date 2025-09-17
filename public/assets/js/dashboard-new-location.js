const myForm = document.getElementById("myForm");

myForm.addEventListener("submit", async function (e) {
    try {
        e.preventDefault()
        const formData = new FormData(this);
        const urlEncodedData = new URLSearchParams(formData);

        const res = await fetch(this.action, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: urlEncodedData
        });
        const data = await res.json()
        console.log(data)
        if (data.success) {
            Toastify({
                text: data.messge,
                duration: 3000,
                gravity: "top",
                position: "center",
                close: true,
                backgroundColor: "#AA8453",
                style: {
                    color: "#FFFFFF"
                }
            }).showToast();
            this.reset();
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
