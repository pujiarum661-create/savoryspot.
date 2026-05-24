function daftarNewsletter() {
  var inputEmail  = document.getElementById('inputEmail');
  var pesanSukses = document.getElementById('pesanSukses');
  var email       = inputEmail.value.trim();

  if (email === '' || !email.includes('@') || !email.includes('.')) {
    alert('Masukkan email yang valid dulu ya!');
    return;
  }

  pesanSukses.style.display = 'block';
  inputEmail.value = '';

  setTimeout(function() {
    pesanSukses.style.display = 'none';
  }, 4000);
}



var daftarMakanan = [
  { nama:"Rawon Surabaya",         gambar:"https://i.pinimg.com/736x/a6/c2/28/a6c22823c94080307e24362f05eaa082.jpg",      rating:4.9, harga:35000,  hargaTeks:"Rp 35.000",  lokasi:"Surabaya, Jawa Timur" },
  { nama:"Sate Madura Pak Arif",   gambar:"https://i.pinimg.com/736x/81/70/66/817066a3e0587d60592d31920f31f69a.jpg",     rating:4.8, harga:28000,  hargaTeks:"Rp 28.000",  lokasi:"Madura, Jawa Timur" },
  { nama:"Es Campur Pak Kumis",    gambar:"https://i.pinimg.com/1200x/4c/94/41/4c944103603829b27041863e308547f2.jpg",    rating:4.9, harga:15000,  hargaTeks:"Rp 15.000",  lokasi:"Bandung, Jawa Barat" },
  { nama:"Nasi Padang Ampera",     gambar:"https://i.pinimg.com/736x/2a/86/64/2a8664012cab9e98c8d9ac3974589218.jpg",    rating:4.8, harga:25000,  hargaTeks:"Rp 25.000",  lokasi:"Padang, Sumatera Barat" },
  { nama:"Mie Aceh Istimewa",      gambar:"https://i.pinimg.com/736x/e2/49/61/e249612ed4d03e92152648d6eab45f56.jpg",    rating:4.7, harga:30000,  hargaTeks:"Rp 30.000",  lokasi:"Banda Aceh, Aceh" },
  { nama:"Burger Smash Juicy",     gambar:"https://i.pinimg.com/1200x/ea/9c/b1/ea9cb1609b4b447861294f97467576f4.jpg",   rating:4.7, harga:55000,  hargaTeks:"Rp 55.000",  lokasi:"Jakarta Selatan" },
  { nama:"Takoyaki Osaka Style",   gambar:"https://i.pinimg.com/736x/fe/58/0c/fe580c83a433505a674e19b1a835ab2b.jpg",    rating:4.6, harga:20000,  hargaTeks:"Rp 20.000",  lokasi:"Surabaya, Jawa Timur" },
  { nama:"Kepiting Saus Padang",   gambar:"https://i1-c.pinimg.com/1200x/d6/48/a1/d648a134058417fb0a55483e6c380c33.jpg",rating:4.8, harga:120000, hargaTeks:"Rp 120.000", lokasi:"Makassar, Sulawesi Selatan" },
  { nama:"Teh Tarik Harum",        gambar:"https://i.pinimg.com/736x/d5/94/08/d59408b5301837e3d416c9335882b5ef.jpg",   rating:4.6, harga:12000,  hargaTeks:"Rp 12.000",  lokasi:"Medan, Sumatera Utara" },
  { nama:"Gudeg Yu Djum",          gambar:"https://i.pinimg.com/736x/74/51/db/7451db063362821a07b41a27ba3db912.jpg",    rating:4.9, harga:20000,  hargaTeks:"Rp 20.000",  lokasi:"Yogyakarta, DIY" },
  { nama:"Martabak Telur Spesial", gambar:"https://i.pinimg.com/736x/89/0b/9b/890b9bfc279bdaea29f14858599764b1.jpg",    rating:4.8, harga:30000,  hargaTeks:"Rp 30.000",  lokasi:"Bandung, Jawa Barat" },
  { nama:"Pudding Mochi Matcha",   gambar:"https://i.pinimg.com/736x/d4/2b/9c/d42b9cbae3db8d9ed42237f0d89ebef0.jpg",   rating:4.5, harga:18000,  hargaTeks:"Rp 18.000",  lokasi:"Surabaya, Jawa Timur" }
];

var urutanAktif = "default";

function tampilkanKartu(data) {
  var grid        = document.getElementById("gridKartu");
  var pesanKosong = document.getElementById("pesanKosong");
  var jumlah      = document.getElementById("jumlahHasil");

  jumlah.textContent = data.length;

  if (data.length === 0) {
    grid.innerHTML = "";
    pesanKosong.style.display = "block";
    return;
  }
  pesanKosong.style.display = "none";

  var html = "";
  for (var i = 0; i < data.length; i++) {
    var m = data[i];
    var gambarHTML = '<img src="' + m.gambar + '" alt="' + m.nama + '" onerror="this.style.display=\'none\';this.parentElement.classList.add(\'gambar-fallback\')" />';

    html += '<div class="col-lg-4 col-md-6"><div class="kartu"><div class="kartu-gambar">' + gambarHTML + '</div><div class="kartu-isi"><div class="kartu-nama">' + m.nama + '</div><div class="kartu-lokasi">📍 ' + m.lokasi + '</div><div class="kartu-bawah"><div class="kartu-rating"><span class="bintang">★</span> ' + m.rating + '</div><div class="kartu-harga">' + m.hargaTeks + '</div></div></div></div></div>';
  }
  grid.innerHTML = html;
}

function terapkanFilter() {
  var kataCari = document.getElementById("inputCari").value.toLowerCase().trim();

  var hasil = daftarMakanan.filter(function(m) {
    return !kataCari || m.nama.toLowerCase().includes(kataCari) || m.lokasi.toLowerCase().includes(kataCari);
  });

  if (urutanAktif === "rating") hasil.sort(function(a,b){ return b.rating - a.rating; });
  if (urutanAktif === "murah")  hasil.sort(function(a,b){ return a.harga  - b.harga;  });
  if (urutanAktif === "mahal")  hasil.sort(function(a,b){ return b.harga  - a.harga;  });

  tampilkanKartu(hasil);
}

function cariMakanan() { terapkanFilter(); }

function urutkanKartu() {
  urutanAktif = document.getElementById("urutkan").value;
  terapkanFilter();
}

tampilkanKartu(daftarMakanan);




function kirimPesan() {
  var nama  = document.getElementById('inputNama').value.trim();
  var email = document.getElementById('inputEmail').value.trim();
  var pesan = document.getElementById('inputPesan').value.trim();

  if (!nama || !email || !pesan) {
    alert('Mohon lengkapi semua field yang wajib diisi!');
    return;
  }

  var tombol = document.querySelector('.tombol-kirim');
  tombol.innerHTML = 'Mengirim...';
  tombol.disabled = true;

  setTimeout(function() {
    tombol.innerHTML = 'Terkirim!';
    tombol.style.background = 'linear-gradient(135deg,#10b981,#059669)';

    var pesanSukses = document.getElementById('pesanSukses');
    pesanSukses.style.display = 'block';

    document.getElementById('inputNama').value  = '';
    document.getElementById('inputEmail').value = '';
    document.getElementById('inputPesan').value = '';

    setTimeout(function() {
      tombol.innerHTML = 'Kirim Pesan Sekarang';
      tombol.style.background = '';
      tombol.disabled = false;
      pesanSukses.style.display = 'none';
    }, 4000);

  }, 1500);
}