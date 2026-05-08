const jadwal = [
  {
    mulai: new Date("2026-05-09T07:30:00+07:00"),
    selesai: new Date("2026-05-09T09:30:00+07:00"),
    btn: "btn1",
    status: "status1"
  },
  {
    mulai: new Date("2026-05-09T10:00:00+07:00"),
    selesai: new Date("2026-05-09T11:30:00+07:00"),
    btn: "btn2",
    status: "status2"
  },
  {
    mulai: new Date("2026-05-11T07:30:00+07:00"),
    selesai: new Date("2026-05-11T09:30:00+07:00"),
    btn: "btn3",
    status: "status3"
  },
  {
    mulai: new Date("2026-05-11T10:00:00+07:00"),
    selesai: new Date("2026-05-11T11:30:00+07:00"),
    btn: "btn4",
    status: "status4"
  }
];

function cekJadwal() {

  const sekarang = new Date();

  jadwal.forEach(item => {

    const tombol = document.getElementById(item.btn);
    const status = document.getElementById(item.status);

    if (sekarang >= item.mulai && sekarang <= item.selesai) {

      tombol.disabled = false;
      tombol.classList.add("active");
      tombol.innerHTML = "Mulai Ujian";

      status.innerHTML = "Berlangsung";
      status.style.background = "#10b981";

    } else if (sekarang < item.mulai) {

      tombol.disabled = true;
      tombol.innerHTML = "Menunggu Jadwal";

      status.innerHTML = "Belum Dibuka";
      status.style.background = "orange";

    } else {

      tombol.disabled = true;
      tombol.innerHTML = "Sesi Selesai";

      status.innerHTML = "Selesai";
      status.style.background = "#ef4444";
    }

  });
}

cekJadwal();
setInterval(cekJadwal, 1000);

function mulaiUjian(link) {

  const nama = document.getElementById("nama").value;

  if (nama === "") {
    alert("Silakan isi nama terlebih dahulu!");
    return;
  }

  if (document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen();
  }

  alert("Mode fokus ujian aktif!");

  window.open(link, "_blank");
}