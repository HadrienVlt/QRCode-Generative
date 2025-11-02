document.getElementById("upload_qr").style.display = "none"
document.getElementById("webcamVideo").style.display = "none"
document.getElementById("qrImage").style.display = "none"

function checkSelection() {
	if (document.getElementById('demo-priority-low').checked) {
		document.getElementById("result").innerHTML =
    	"Python radio button is selected.";
		// Display option
		document.getElementById("qrImage").style.display = "none"
		document.getElementById("upload_qr").style.display = "none"
		document.getElementById("webcamVideo").style.display = "block"
		// Access the device camera and stream to video element

		const webcamVideo = document.getElementById('webcamVideo');
		const constraints = {
			video: { 
				width: 1280,
				height: 720,
				facingMode: "environment"
			}
		};

		navigator.mediaDevices.getUserMedia(constraints).then((stream) => {
			webcamVideo.srcObject = stream;
		}).catch((error) => {
			console.error('Error accessing media devices.', err);
		});
		}
		else if (document.getElementById('demo-priority-normal').checked) {
			document.getElementById("result").innerHTML =
			"Java radio button is selected.";
	
			// Display option

			document.getElementById("upload_qr").style.display = "block"
			document.getElementById("webcamVideo").style.display = "none"
			document.getElementById("qrImage").style.display = "block"

            document.getElementById('upload_qr').addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file && file.type === 'image/png') {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = document.getElementById('qrImage');
            img.src = e.target.result;
            img.style.display = 'block';
        };
        reader.readAsDataURL(file);
    } else {
        alert('Please upload a valid PNG image.');
    }
});
		}
		else if (document.getElementById('demo-priority-high').checked) {
			document.getElementById("result").innerHTML =
			"C++ radio button is selected.";

			// Display option
			const paste = document.getElementById("paste");
			paste.addEventListener("click", () => {
			  navigator.clipboard
			    .readText()
			    .then((clipText) => (paste.innerText = clipText));
			});
			document.getElementById("upload_qr").style.display = "none"
			document.getElementById("webcamVideo").style.display = "none"
			document.getElementById("qrImage").style.display = "none"
		}
		else {
			document.getElementById("result").innerHTML =
			"No radio button is selected.";
		}
}