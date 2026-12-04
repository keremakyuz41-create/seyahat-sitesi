// Form gönderilince kullanıcının e-posta programı açılır
document.getElementById("sikayetFormu").addEventListener("submit", function (olay) {
    olay.preventDefault(); // sayfanın yenilenmesini engeller

    var eposta = document.getElementById("eposta").value;
    var konu = document.getElementById("konu").value;
    var mesaj = document.getElementById("mesaj").value;

    var metin = mesaj + "\n\nGönderen: " + eposta;

    window.location.href = "mailto:musteri@travelair.com"
        + "?subject=" + encodeURIComponent(konu)
        + "&body=" + encodeURIComponent(metin);
});
