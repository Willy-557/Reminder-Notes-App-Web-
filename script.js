let judul = document.getElementById("title")
let notes = document.getElementById("notes")
let status = document.getElementById("status")
let kategori = document.getElementById("kategori")
let waktu = document.getElementById("waktu")

let index = 1;

let data = []

function addNotes() {
    let ambilJudul = judul.value;
    let ambilNotes = notes.value;
    var ambilStatus = status.value;
    let ambilKategori = kategori.value;
    let ambilWaktu = waktu.value;

    if (ambilJudul == "") {
        ambilJudul = "-"
        alert("Harap mengisi Title")
    }
    if (ambilNotes == "") {
        ambilNotes = "-"
        alert("Harap mengisi Notes")
    }
    if (ambilWaktu == "") {
        ambilWaktu = "-"
        alert("Harap mengisi Waktu")
    }

    if (ambilStatus == "Low") {
        warna = "green";
    }
    else if (ambilStatus == "Medium") {
        warna = "orange";
    }
    else if (ambilStatus == "High") {
        warna = "red";
    }

    data.push ({
        nomor : index,
        title : ambilJudul,
        notes : ambilNotes,
        kategori : ambilKategori,
        prioritas : ambilStatus,
        waktu : ambilWaktu,
        warna: warna,
    })

    index += 1;
    notes.value = ""
    judul.value = ""
    waktu.value = "mm/dd/yyyy --:-- --"

    tampilkanData()
}

function tampilkanData() {
    let simpan = "";
    for(let i = 0; i < data.length; i++) {
        simpan += `
            <tr>
                <td>${data[i].nomor}</td>
                <td>${data[i].title}</td>
                <td>${data[i].notes}</td>
                <td>${data[i].kategori}</td>
                <td><div style="color:${data[i].warna};">${data[i].prioritas}</div></td>
                <td>${data[i].waktu}</td>
            </tr>
        `
    }
    document.getElementById("hasil").innerHTML = simpan;
}

let tambahanKategori = document.getElementById("addCategory")

function addCategory() {
    let tambahKategori = tambahanKategori.value

    if (tambahKategori == "") {
        tambahKategori = "-"
        alert("Harap mengisi tambahan kategori")
    }

    document.getElementById("kategori").innerHTML += `<option value="${tambahKategori}">${tambahKategori}</option>`

    tambahanKategori.value = ""
}