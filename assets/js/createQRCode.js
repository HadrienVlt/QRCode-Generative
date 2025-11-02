function getInputValue() {

    var inputValue = document.getElementById('myInput').value;

	var qrcode = new QRCode("qrcode", {
		text: inputValue,
		width: 330,
		height: 330,
	    colorDark : "#000000",
	    colorLight : "#ffffff",
		correctLevel : QRCode.CorrectLevel.H
	});
};