const container = document.getElementById("plantContainer");
const search = document.getElementById("search");

let data = [];
let kategoriAktif = "Semua";

// Ambil data dari JSON
fetch("data.json")
    .then(res => res.json())
    .then(result => {
        data = result;
        filterData();
    })
    .catch(err => {
        container.innerHTML = `
            <h2 style="text-align:center;color:red;">
                Gagal memuat data tanaman.
            </h2>
        `;
        console.error(err);
    });


// =========================
// Menampilkan Card
// =========================

function tampilkan(list) {

    container.innerHTML = "";

    if (list.length === 0) {

        container.innerHTML = `
            <h2 style="grid-column:1/-1;text-align:center;">
                Tanaman tidak ditemukan 🌿
            </h2>
        `;

        return;
    }

    list.forEach(item => {

        container.innerHTML += `
        <div class="card">

            <img src="${item.gambar}" alt="${item.nama} onerror="this.src='images/placeholder.jpg'">

            <div class="card-body">

                <h2>${item.nama}</h2>

                <p>
                    <i>${item.latin}</i>
                </p>

                <p>
                    <strong>${item.kategori}</strong>
                </p>

                <a href="detail.html?id=${item.id}">
                    Lihat Detail →
                </a>

            </div>

        </div>
        `;

    });

}


// =========================
// Filter + Search
// =========================

function filterData() {

    const keyword = search.value.toLowerCase();

    const hasil = data.filter(item => {

        const cocokNama =
            item.nama.toLowerCase().includes(keyword) ||
            item.latin.toLowerCase().includes(keyword);

        const cocokKategori =
            kategoriAktif === "Semua" ||
            item.kategori === kategoriAktif;

        return cocokNama && cocokKategori;

    });

    tampilkan(hasil);

}


// =========================
// Search
// =========================

search.addEventListener("keyup", filterData);


// =========================
// Filter Button
// =========================

const tombolFilter = document.querySelectorAll(".filter button");

tombolFilter.forEach(btn => {

    btn.addEventListener("click", () => {

        tombolFilter.forEach(x =>
            x.classList.remove("active")
        );

        btn.classList.add("active");

        kategoriAktif = btn.dataset.filter;

        filterData();

    });

});


// =========================
// Dark Mode
// =========================

document.getElementById("darkMode").addEventListener("click", () => {

    document.body.classList.toggle("dark");

});