// Sayıları 0'dan hedefe doğru artıran küçük animasyon
var sayilar = document.querySelectorAll(".sayi");

sayilar.forEach(function (kutu) {
    var hedef = Number(kutu.getAttribute("data-hedef"));
    var deger = 0;
    var artis = Math.ceil(hedef / 50);

    var zamanlayici = setInterval(function () {
        deger = deger + artis;
        if (deger >= hedef) {
            deger = hedef;
            clearInterval(zamanlayici);
        }
        kutu.textContent = deger;
    }, 30);
});

// Sütun grafik
new Chart(document.getElementById("yilGrafik"), {
    type: "bar",
    data: {
        labels: ["2022", "2023", "2024", "2025", "2026"],
        datasets: [{ label: "Müşteri", data: [140, 190, 230, 310, 380], backgroundColor: "#3d0f82" }]
    }
});

// Çizgi grafik
new Chart(document.getElementById("ayGrafik"), {
    type: "line",
    data: {
        labels: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas"],
        datasets: [{ label: "Rezervasyon", data: [18, 22, 25, 30, 41, 55, 68, 64, 39, 28, 21], borderColor: "#3d0f82" }]
    }
});

// Pasta grafik
new Chart(document.getElementById("turGrafik"), {
    type: "pie",
    data: {
        labels: ["Singapur", "Vietnam", "Avrupa"],
        datasets: [{ data: [30, 25, 45], backgroundColor: ["#3d0f82", "#edd818", "#2a9d8f"] }]
    }
});
