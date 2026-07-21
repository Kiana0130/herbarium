const params = new URLSearchParams(window.location.search);

const id = params.get("id");

fetch("data.json")

.then(res => res.json())

.then(data => {

    const tanaman = data.find(item => item.id === id);

    if (!tanaman) {

        document.body.innerHTML = `
            <div style="text-align:center;margin-top:100px;">
                <h1>404</h1>
                <p>Tanaman tidak ditemukan.</p>
                <a href="index.html">Kembali</a>
            </div>
        `;

        return;

    }

    document.title = tanaman.nama;

    document.getElementById("gambar").src = tanaman.gambar;
    gambar.onerror = function () {
        this.src = "images/placeholder.jpg";
    };

    document.getElementById("nama").textContent = tanaman.nama;

    document.getElementById("latin").textContent = tanaman.latin;

    document.getElementById("kategori").textContent = tanaman.kategori;

    document.getElementById("deskripsi").textContent = tanaman.deskripsi;

    document.getElementById("manfaat").textContent = tanaman.manfaat;

    document.getElementById("perawatan").textContent = tanaman.perawatan;

});