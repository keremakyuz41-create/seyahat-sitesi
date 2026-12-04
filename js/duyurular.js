// Admin panelinden eklenen duyurular tarayıcıda (localStorage) saklanır
var eklenenler = JSON.parse(localStorage.getItem("duyurular")) || [];

// İki listeyi birleştir
var tumDuyurular = sabitDuyurular.concat(eklenenler);

// En yeni duyuru en üstte olacak şekilde sırala
tumDuyurular.sort(function (a, b) {
    return b.tarih.localeCompare(a.tarih);
});

var liste = document.getElementById("duyuruListesi");

// Ana sayfada data-adet="5" yazıyor, duyurular sayfasında hepsi gösterilir
var adet = liste.getAttribute("data-adet") || tumDuyurular.length;

for (var i = 0; i < adet && i < tumDuyurular.length; i++) {
    var buton = document.createElement("button");
    buton.type = "button";
    buton.className = "list-group-item list-group-item-action";
    buton.textContent = tumDuyurular[i].tarih + " - " + tumDuyurular[i].baslik;
    buton.setAttribute("onclick", "duyuruAc(" + i + ")");
    liste.appendChild(buton);
}

// Tıklanan duyuruyu açılır pencerede gösterir
function duyuruAc(sira) {
    var duyuru = tumDuyurular[sira];

    document.getElementById("modalBaslik").textContent = duyuru.baslik;
    document.getElementById("modalTarih").textContent = duyuru.tarih;
    document.getElementById("modalIcerik").textContent = duyuru.icerik;

    var resim = "";
    if (duyuru.resim != "") {
        resim = '<img src="' + duyuru.resim + '" class="img-fluid mb-3" alt="Duyuru resmi">';
    }
    document.getElementById("modalResim").innerHTML = resim;

    var dosyalar = "";
    if (duyuru.pdf != "") {
        dosyalar += '<a href="' + duyuru.pdf + '" class="btn btn-danger mr-2" target="_blank">PDF Aç</a>';
    }
    if (duyuru.word != "") {
        dosyalar += '<a href="' + duyuru.word + '" class="btn btn-primary" download>Word İndir</a>';
    }
    document.getElementById("modalDosyalar").innerHTML = dosyalar;

    $("#duyuruModal").modal("show");
}
