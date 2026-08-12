function hitungTotal() {
    //Mengambll nilai fari HTML
    let nama = document.getElementById("nama").value;
    let harga = document.getElementById("produk").value;
    let jumlah = document.getElementById("jumlah").value;

    // let diskon = document.getElementById("diskon").value;

    //mengubah string menjadi angka agar bisa dihitung
    harga = Number(harga);
    jumlah = Number(jumlah);

    //menghitung total
    let total = harga * jumlah;

    // //menghitung hasil diskon
    // let hargaDiskon = total - total * diskon;

    //menghitung diskon
    let diskon = 0;
    if(total >= 35000){
        diskon = total * 0.1;
    }
    //hitung total nayar
    let totalbayar = total - diskon;

    //menampilkan hasil ke HTML
    document.getElementById("hasilNama").innerHTML = nama;
    document.getElementById("hasilHarga").innerHTML = harga;
    document.getElementById("totalBayar").innerHTML = totalbayar;
    //ubah number menjadi string agar bisa tampil
    total.toLocaleString("id-ID");

    document.getElementById("hasilDiskon").innerHTML =
    diskon.toLocaleString("id-ID");
    
    document.getElementById("totalBayar").innerHTML = 
    totalbayar.toLocaleString("id-ID");
}