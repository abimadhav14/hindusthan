// ---------- CAMERA ----------
const video = document.getElementById("video");
const photoCanvas = document.getElementById("photoCanvas");
const photoCtx = photoCanvas.getContext("2d");

navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => video.srcObject = stream)
    .catch(() => alert("Camera access denied"));

function capturePhoto() {
    photoCtx.drawImage(video, 0, 0,
        photoCanvas.width, photoCanvas.height);
}

// ---------- SIGNATURE ----------
const signCanvas = document.getElementById("signature");
const signCtx = signCanvas.getContext("2d");
let drawing = false;

signCanvas.addEventListener("mousedown", () => drawing = true);
signCanvas.addEventListener("mouseup", () => {
    drawing = false;
    signCtx.beginPath();
});
signCanvas.addEventListener("mousemove", drawSignature);

function drawSignature(e) {
    if (!drawing) return;
    signCtx.lineWidth = 2;
    signCtx.lineCap = "round";
    signCtx.lineTo(e.offsetX, e.offsetY);
    signCtx.stroke();
    signCtx.beginPath();
    signCtx.moveTo(e.offsetX, e.offsetY);
}

// ---------- SUBMIT ----------
function addAttendance() {

    const formData = new FormData();

    formData.append("rollNumber",
        document.getElementById("rollNumber").value);
    formData.append("studentName",
        document.getElementById("studentName").value);
    formData.append("name",
        document.getElementById("name").value);
    formData.append("status",
        document.getElementById("status").value);

    // ON-SPOT PHOTO
    formData.append("faceImage",
        photoCanvas.toDataURL("image/png"));

    // ON-SPOT SIGNATURE
    formData.append("signature",
        signCanvas.toDataURL("image/png"));

    fetch("http://localhost:8080/attendance", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(() => {
        alert("Attendance Saved");
        loadAttendance();
    })
    .catch(() => alert("Error"));
}

// ---------- LOAD DATA ----------
function loadAttendance() {
    fetch("http://localhost:8080/attendance")
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("list");
            list.innerHTML = "";
            data.forEach(a => {
                const li = document.createElement("li");
                li.innerText =
                    a.rollNumber + " | " + a.name + " | " + a.status;
                list.appendChild(li);
            });
        });
}

window.onload = loadAttendance;