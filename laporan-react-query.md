Nama : Tazkia Putri Hidayati
NIM : V3424079
Kelas : TI-C

1.	Bandingkan waktu respons sebelum dan sesudah pakai React Query (gunakan DevTools Network & Profiler)

- Jaringan Sebelum
![Network Sebelum React Query](./assets/jaringanSebelum.png)

- Jaringan Sesudah
![Network Sesudah React Query](./assets/jaringanSesudah.png)

- Profiler Sebelum
![Profiler Sebelum React Query](./assets/profilerSebelum.png)

- Profiler Sesudah
![Profiler Sesudah React Query](./assets/profilerSesudah.png)

    a.	Penjelasan Sebelum Menggunakan React Query : Data produk diambil langsung dari server menggunakan fetch manual. Dari tab Jaringan terlihat permintaan GET /data/products dengan status 200 dan waktu respons sekitar 117 md. Ini menunjukkan belum ada cache otomatis yang mempercepat pengambilan data. 

    b.	Penjelasan Setelah Menggunakan React Query : proses pengambilan data produk menjadi jauh lebih cepat dibandingkan sebelumnya. React Query secara otomatis menyimpan (cache) hasil data yang sudah di-fetch sebelumnya ke dalam memori.

2.	Bagaimana React Query Mengelola Cache Otomatis

React Query menggunakan sistem smart caching untuk mengatur data API tanpa perlu membuat fungsi manual seperti getFromCache dan setToCache.
Mekanisme Kerja :
    a.	Setiap query disimpan berdasarkan queryKey (misal ['products']).
        Jadi kalau komponen lain juga memanggil query dengan key sama, datanya langsung diambil dari cache.
    b.	staleTime :
        Selama staleTime belum lewat (misal 5 menit), data dianggap masih valid — tidak akan melakukan fetch ulang.
    c.	cacheTime (waktu simpan cache):
        Data disimpan di memori selama cacheTime (misal 10 menit) walaupun komponen tidak aktif.
    d.	Refetch otomatis :
        Kalau jaringan berubah, tab browser difokuskan kembali, atau waktu staleTime habis, React Query otomatis memuat ulang datanya.
    e.	In-memory caching :
        Semua cache disimpan di RAM (bukan file atau localStorage), jadi aksesnya super cepat.

3.	Apa Keuntungan Menggunakan Library React Query daripada Custom Cache Manual

    a. Manajemen cache otomatis berdasarkan query key, tanpa perlu fungsi tambahan seperti getFromCache atau setToCache
    b. Performa efisien, hanya melakukan refetch saat data kadaluarsa atau diperlukan.
    c. Sinkronisasi data otomatis, misal saat pengguna kembali ke tab aplikasi.d. DevTools bawaan untuk memantau status query dan cache, memudahkan debugging.
    e. Lebih sedikit kode dibanding cache manual, cocok untuk proyek berskala besar dengan data dinamis.

4. Kesimpulan
Menggunakan cache (React Query atau localStorage) membuat aplikasi lebih cepat dan efisien.  
Karena data yang sering digunakan tidak perlu diambil ulang dari server, sehingga mengurangi waktu respons dan beban jaringan.


