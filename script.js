
const saveButton = document.getElementById("saveContact");
const shareButton = document.getElementById("shareCard");

// Save contact as a VCF file
saveButton.addEventListener("click", function () {

    const contact = `BEGIN:VCARD
VERSION:3.0
FN:Muhammed Adhil
ORG:Ghawali
TITLE:Perfume Sales Consultant
TEL;TYPE=CELL:+971509478505
END:VCARD`;

    const blob = new Blob([contact], {
        type: "text/vcard"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Muhammed-Adhil.vcf";

    link.click();

    URL.revokeObjectURL(url);
});

// Share business card
shareButton.addEventListener("click", async function () {

    const shareData = {
        title: "Muhammed Adhil - Ghawali",
        text: "Contact Muhammed Adhil, Perfume Sales Consultant at Ghawali.",
        url: window.location.href
    };

    try {
        if (navigator.share) {
            await navigator.share(shareData);
        } else {
            await navigator.clipboard.writeText(
                window.location.href
            );
            alert("Business card link copied!");
        }
    } catch (error) {
        if (error.name !== "AbortError") {
            alert("Unable to share. Please copy the website link.");
        }
    }
});

const qrContainer = document.getElementById("qrcode");

if (qrContainer) {
    new QRCode(qrContainer, {
        text: window.location.href,
        width: 180,
        height: 180,
        colorDark: "#17120b",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
}
