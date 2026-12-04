var duyurular = JSON.parse(localStorage.getItem("duyurular")) || [];
var form = document.getElementById("duyuruFormu");

// Seçilen dosyanın yolunu döndürür, dosya seçilmediyse boş döner
function dosyaYolu(id) {
    var dosya = document.getElementById(id).files[0];
    if (dosya) {
        return "dosyalar/" + dosya.name;
    }
    return "";
}

function kaydet() {
    localStorage.setItem("duyurular", JSON.stringify(duyurular));
}

function listele() {
    var liste = document.getElementById("eklenenListesi");
    liste.innerHTML = "";

    for (var i = 0; i < duyurular.length; i++) {
        var satir = document.createElement("li");
        satir.className = "list-group-item d-flex justify-content-between";
        satir.textContent = duyurular[i].tarih + " - " + duyurular[i].baslik;

        var silButonu = document.createElement("button");
        silButonu.className = "btn btn-danger btn-sm";
        silButonu.textContent = "Sil";
        silButonu.setAttribute("onclick", "sil(" + i + ")");

        satir.appendChild(silButonu);
        liste.appendChild(satir);
    }
}

function sil(sira) {
    duyurular.splice(sira, 1);
    kaydet();
    listele();
}

form.addEventListener("submit", function (olay) {
    olay.preventDefault();

    duyurular.push({
        baslik: document.getElementById("baslik").value,
        tarih: document.getElementById("tarih").value,
        icerik: document.getElementById("icerik").value,
        resim: dosyaYolu("resim"),
        pdf: dosyaYolu("pdf"),
        word: dosyaYolu("word")
    });

    kaydet();
    listele();
    form.reset();
    alert("Duyuru eklendi.");
});

listele();
