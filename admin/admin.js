// Sunucu olmadığı için bu formlar sadece bilgi mesajı gösterir
var form = document.querySelector(".demo-form");

if (form) {
    form.addEventListener("submit", function (olay) {
        olay.preventDefault();
        alert("Bilgiler alındı. (Bu bir tasarım örneğidir, sunucuya kayıt yapılmaz.)");
        form.reset();
    });
}
