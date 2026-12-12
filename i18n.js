// Indonesian is the source language for map data, the game and its field instruments.
(function (root) {
  'use strict';
  const english = {
    "Gulirkan mainan": "Roll the toy",
    "Jingga mengejar ikan kain.": "Jingga is chasing the fabric fish.",
    "Sudah tertangkap. Gulirkan lagi untuk bermain.": "Caught it! Roll it again to keep playing.",
    "Di dekat Jingga, dekati ikan kain. Tekan F atau pilih Gulirkan mainan untuk mengajaknya bermain.": "Near Jingga, walk up to the fabric fish. Press F or choose Roll the toy to play.",
    "Panggil Jingga": "Call Jingga",
    "Jingga sedang menyusul…": "Jingga is on the way…",
    "Jingga mendengarmu dan mulai mendekat.": "Jingga heard you and is coming over.",
    "Pulau Karya — Game karya Andhika Satria": "Pulau Karya — A game by Andhika Satria",
    "Game oleh": "A game by",
    "Lihat karya": "View projects",
    "Temukan Reloc di Dermaga Aplikasi, seduh kopi di kebun, atau cari Jingga di belakang bengkel.": "Find Reloc at App Pier, brew coffee in the grove, or look for Jingga behind the workshop.",
    "Jelajahi Pulau Karya, pulau rekaan tempat Andhika Satria memamerkan aplikasi, website, dan proyek data. Susuri jalur dari galeri ke pantai, kebun kopi, dan danau.": "Explore Pulau Karya, a fictional island where Andhika Satria exhibits his apps, websites and data projects. Follow trails from the galleries to the beach, coffee grove and lake.",
    "Langsung ke peta": "Skip to the map",
    "Dhikasat Play, peta": "Dhikasat Play, map",
    "Menu utama": "Main navigation",
    "Peta": "Map",
    "Koleksi": "Collection",
    "Paspor": "Passport",
    "Profil Andhika Satria": "Andhika Satria’s profile",
    "Profil Andhika": "Andhika’s profile",
    "Pengaturan game": "Game settings",
    "Mode malam": "Night mode",
    "Siang": "Day",
    "Malam": "Night",
    "Catatan ekspedisi": "Expedition journal",
    "Portofolio": "Portfolio",
    "Mulai bermain": "Start exploring",
    "Pilih tujuan": "Choose a destination",
    "Jalur jalan kaki": "Walking trails",
    "Tiga galeri karya": "Three galleries",
    "Safari foto": "Photo safari",
    "Safari foto Jingga": "Jingga’s photo safari",
    "Buka album foto Jingga": "Open Jingga’s photo album",
    "Panduan bermain": "How to play",
    "Peta permainan Pulau Karya dalam 3D": "3D game map of Pulau Karya",
    "Peta Pulau Karya. Bergerak dengan WASD atau tombol panah. Tekan E untuk berinteraksi.": "Map of Pulau Karya. Move with WASD or the arrow keys. Press E to interact.",
    "Peta pulau": "Island map",
    "Putar kamera ke kiri": "Turn the camera left",
    "Ubah sudut pandang": "Change camera view",
    "Putar kamera ke kanan": "Turn the camera right",
    "Buka peta pulau": "Open the island map",
    "Batalkan perjalanan": "Cancel route",
    "← Keluar pos": "← Leave gallery",
    "Keluar pos": "Leave gallery",
    "Keterangan karya": "Exhibit details",
    "Kamera Jingga": "Jingga’s camera",
    "Potret Jingga": "Photograph Jingga",
    "Jepret saat jarum masuk bidang hijau.": "Take the shot when the needle reaches the green zone.",
    "Jepret": "Take photo",
    "Batal": "Cancel",
    "Hampiri Jingga": "Walk to Jingga",
    "Membuka peta 3D…": "Opening the 3D map…",
    "Peta belum siap": "Map unavailable",
    "Galeri": "Gallery",
    "Coba lagi": "Try again",
    "Menyiapkan ruangan 3D…": "Opening the 3D gallery…",
    "Ruangan belum berhasil dimuat. Coba lagi atau lihat karya di koleksi.": "The gallery could not be loaded. Try again or browse the collection.",
    "Unduhan peta terhenti. Periksa koneksimu, lalu coba lagi.": "The map download was interrupted. Check your connection and try again.",
    "Browser kesulitan menampilkan peta. Muat ulang halaman untuk mencoba kembali.": "Your browser could not display the map. Reload the page to try again.",
    "Peta 3D belum bisa ditampilkan": "The 3D map could not be displayed",
    "Perangkat ini memerlukan WebGL untuk memainkan Pulau Karya.": "This device needs WebGL to play Pulau Karya.",
    "Buka koleksi karya": "Browse the collection",
    "Arah utara": "North",
    "U": "N",
    "TL": "NE",
    "T": "E",
    "TG": "SE",
    "BD": "SW",
    "B": "W",
    "BL": "NW",
    "Pilih kawasan untuk melihat tujuannya.": "Choose an area to see its destinations.",
    "Panduan kontrol": "Game controls",
    "Stik gerak sentuh": "Movement joystick",
    "Interaksi": "Interact",
    "WASD / panah · Gerak E · Interaksi": "WASD / arrows · Move    E · Interact",
    "Tutup": "Close",
    "Aplikasi · Lokasi": "App · Location",
    "Buka App Store": "View on the App Store",
    "Aplikasi · Kopi": "App · Coffee",
    "Panduan menyeduh drip bag coffee. Timer tuang membantu pengguna mengikuti tahapan seduh dan mencatat konsumsi kafein.": "A brewing guide for drip bag coffee. A pour timer guides each step, and the app keeps track of your caffeine intake.",
    "Aplikasi · Produktivitas": "App · Productivity",
    "Agenda, timer fokus, dan jurnal pribadi dalam satu aplikasi yang bisa dipakai secara offline.": "A planner, focus timer and personal journal in one app that works offline.",
    "Website Reloc": "Reloc website",
    "Website · Produk tim": "Website · Team project",
    "Situs tim memperkenalkan Reloc lewat cerita kehidupan sehari-hari, cuplikan aplikasi, dan eksplorasi kota yang bisa dicoba langsung.": "Our team’s website introduces Reloc through everyday scenarios, app previews and an interactive city map.",
    "Kunjungi website": "Visit website",
    "Business Intelligence · Proyek tim": "Business intelligence · Team project",
    "Proyek tim dalam program Studi Independen Kampus Merdeka di Dibimbing.id. Topiknya adalah gaji profesi data global untuk pencari kerja. Karya ini dapat dilihat dalam presentasi portofolio.": "My team studied salaries in data roles around the world to help job seekers compare opportunities. We completed the project through the Kampus Merdeka independent study program at Dibimbing.id. The findings are in the portfolio presentation.",
    "Buka presentasi": "View presentation",
    "Galeri Tengah": "Central Galleries",
    "Pantai Barat": "West Beach",
    "Kebun Kopi": "Coffee Grove",
    "Tanjung Timur": "East Cape",
    "Studio Selatan": "South Studio",
    "Dermaga Aplikasi": "App Pier",
    "Bengkel Web": "Web Workshop",
    "Observatorium Data": "Data Observatory",
    "Pintu air sawah": "Rice field sluice",
    "Dari jembatan barat, ikuti pematang di kiri jalan.": "From the west bridge, follow the field bank on the left side of the road.",
    "Pintu kayu mengatur air yang masuk ke petak sawah.": "The wooden gate controls how much water enters the rice fields.",
    "Tepian danau": "Lakeshore",
    "Dari kedai kopi, susuri kaki bukit ke timur hingga tampak jukung.": "From the coffee stall, head east along the foot of the hill until you see the outrigger canoe.",
    "Dua cadik bambu menjaga jukung tetap seimbang di air.": "Two bamboo outriggers keep the canoe steady on the water.",
    "Jalur punggungan": "Ridge trail",
    "Dari papan Reloc, ikuti patok batu dan tikungan jalur pendakian.": "From the Reloc signboard, follow the stone markers and switchbacks uphill.",
    "Dari patok punggungan, dataran dan sawah terbentang ke arah selatan.": "Look south from the ridge marker to see the lowlands and rice fields below.",
    "Jalur ke tempat ini belum ditemukan. Ketuk jalan terdekat, lalu pilih kembali tujuanmu.": "There is no route from here. Tap a nearby path, then choose your destination again.",
    "Potret Jingga di tiga lokasi sekitar galeri.": "Photograph Jingga in three spots around the galleries.",
    "Semua tujuan": "All destinations",
    "Kembali ke ruangan": "Back to the gallery",
    "Foto tercatat": "Photo recorded",
    "Belum ditemukan": "Still to find",
    "Kembali bermain": "Back to the game",
    "Lihat petunjuk": "See clue",
    "Mulai safari": "Start safari",
    "Album penjelajah": "Explorer’s album",
    "Ketiga potret Jingga sudah terkumpul.": "You found all three photos of Jingga.",
    "Di jalan dermaga": "On the path to the pier",
    "Di belakang bengkel": "Behind the workshop",
    "Di jalur observatorium": "On the observatory trail",
    "Jingga bermain di padang rumput antara titik awal dan fragmen jingga.": "Jingga is playing in the grass between your starting point and the orange fragment.",
    "Susuri sisi barat Bengkel Web. Cari mainan ikan di dekat kebun.": "Walk along the west side of the Web Workshop. Look for a toy fish near the garden.",
    "Dari Bengkel Web, ikuti jalan ke arah Observatorium Data. Jingga menunggu di rumput sebelah timur bengkel.": "From the Web Workshop, take the path toward the Data Observatory. Jingga is waiting in the grass east of the workshop.",
    "Menghampiri Jingga.": "Walking to Jingga.",
    "Belum fokus. Coba lagi saat jarum menyentuh warna hijau.": "Out of focus. Try again when the needle reaches the green zone.",
    "Kamera penjelajah": "Explorer camera",
    "Mata": "First person",
    "Ikuti": "Follow",
    "pandangan mata": "first person",
    "kamera pengikut": "follow camera",
    "peta pulau": "island map",
    "Kembali ke pos pilihan": "Return to selected gallery",
    "Berjalan ke tujuan": "Walk to destination",
    "Lanjut bermain": "Resume exploring",
    "Tiga stempel galeri terkumpul. Pilih kawasan untuk melanjutkan perjalanan.": "You have all three gallery stamps. Pick an area to keep exploring.",
    "Ketuk tanah untuk berjalan.": "Tap the ground to walk.",
    "Klik tanah atau gunakan WASD.": "Click the ground or use WASD to walk.",
    "Pilih bangunan atau nama pos untuk masuk.": "Select a building or a gallery name to enter.",
    "Menjelajahi pulau": "Exploring the island",
    "Stik sentuh · Gerak / Ketuk · Interaksi": "Joystick · Move / Tap · Interact",
    "Stempel didapat": "Stamp earned",
    "Sedang dibawa": "In your pack",
    "Sahabat Jingga": "Friend of Jingga",
    "Petunjuk Jingga": "Clue to Jingga",
    "Dekati pajangan pertama": "Walk to the first exhibit",
    "Dekati pajangan atau ketuk namanya.": "Walk up to an exhibit or tap its name.",
    "Jepret Jingga": "Photograph Jingga",
    "Kamera safari": "Safari camera",
    "Jepret saat jarum berada di tengah.": "Take the shot when the needle reaches the middle.",
    "Pilih kawasan untuk melihat galeri atau permainan.": "Choose an area to find its galleries or games.",
    "Stik untuk jalan · geser untuk menoleh": "Joystick to walk · Swipe to look",
    "WASD untuk jalan · seret untuk menoleh": "WASD to walk · Drag to look",
    "Ganti jalur": "Change trail",
    "Tutup pintu air": "Close the sluice",
    "Buka pintu air": "Open the sluice",
    "Baca catatan": "Read field note",
    "Serahkan & masuk": "Deliver and enter",
    "Masuk pos": "Enter gallery",
    "Sapa Jingga": "Greet Jingga",
    "Bidik Jingga": "Frame Jingga",
    "Mulai safari Jingga": "Start Jingga’s safari",
    "Pintu air terbuka. Catatan subak tersimpan.": "Sluice open. Rice field note saved.",
    "Pintu air tertutup.": "Sluice closed.",
    "Catatan lapangan": "Field notes",
    "Lanjut berjalan": "Keep walking",
    "Detail": "Details",
    "Kembali": "Back",
    "Semua": "All",
    "Aplikasi": "Apps",
    "Portofolio Andhika Satria": "Andhika Satria’s portfolio",
    "Koleksi karya": "Project collection",
    "Lihat detail karya": "View project details",
    "Kembali ke koleksi": "Back to collection",
    "Bagian yang kukerjakan": "What I worked on",
    "Lihat aplikasi Drippy": "See the Drippy app",
    "Lihat aplikasi Reloc": "See the Reloc app",
    "Aku dan tim mengembangkan Reloc untuk membandingkan calon tempat tinggal lewat waktu perjalanan, fasilitas sekitar, dan risiko lokasi.": "My team and I built Reloc to compare places to live by travel time, nearby amenities and local hazards.",
    "Aku mengerjakan tampilan risiko di aplikasi iOS. Aku membatasi arsiran zona bahaya pada wilayah pilihan dan menulis pengujian untuk batas itu, sehingga pengguna bisa melihat bagian wilayah yang terdampak.": "I worked on the risk map in the iOS app. I clipped hazard overlays to the selected area and tested its boundaries so people can see which parts of that area are affected.",
    "Layar iOS Reloc dengan dua wilayah yang dibandingkan.": "Reloc’s iOS screen comparing two areas.",
    "Perbandingan wilayah di aplikasi Reloc.": "Comparing areas in the Reloc app.",
    "Kunjungi": "Visit",
    "Selesai ✓": "Completed ✓",
    "Kunjungi ↗": "Visit ↗",
    "Ikuti jalur": "Follow trail",
    "Mulai ulang ekspedisi": "Restart expedition",
    "Paspor penjelajah": "Explorer’s passport",
    "Lencana Sahabat Jingga": "Friend of Jingga badge",
    "Hapus progres lokal": "Erase local progress",
    "Progres permainan": "Game progress",
    "Ulangi dari awal?": "Start over?",
    "Karakter kembali ke dermaga. Stempel, foto Jingga, dan hasil permainan di browser ini akan dihapus.": "You will return to the pier. This clears the stamps, photos of Jingga and game results saved in this browser.",
    "Gerakkan karakter dengan WASD, tombol panah, atau stik sentuh. Kamu juga bisa mengetuk tanah untuk berjalan ke sana.": "Walk with WASD, the arrow keys or the touch joystick. You can also tap a spot on the ground to walk there.",
    "Dekati fragmen di atas baki. Tekan E atau tombol Ambil fragmen. Kamu bisa membawa satu fragmen sekali jalan.": "Find a fragment on a display tray. Press E or select Pick up fragment. You can carry one fragment at a time.",
    "Semua pintu galeri dapat dimasuki sejak awal. Tekan E di pintu, lalu dekati karya di dalam. Mengantar fragmen sewarna juga memberimu stempel.": "Every gallery is open from the start. Press E at the door and walk up to an exhibit. Bring a matching fragment to earn its gallery stamp.",
    "Pilih Safari foto Jingga, ikuti petunjuk, dan dekati kucing. Bidik lalu jepret ketika jarum berada di bidang hijau.": "Choose Jingga’s photo safari, follow the clues and approach the cat. Frame the shot, then take the photo when the needle reaches the green zone.",
    "Geser peta ke samping untuk memutar kamera. Ketuk bangunan untuk berjalan masuk, atau jalan sendiri melewati pintunya. Di dalam galeri, ketuk nama pajangan untuk menghampirinya.": "Drag the map sideways to turn the camera. Tap a building to walk in, or go through the door yourself. Inside a gallery, tap an exhibit name to approach it.",
    "Pilih kawasan pada peta, lalu pilih tempat yang ingin dikunjungi. Ketuk peta kecil untuk melihat seluruh pulau.": "Choose an area on the map, then select a destination. Tap the minimap to see the whole island.",
    "Di kamera Mata, geser untuk melihat sekeliling. Q dan R menoleh ke kiri dan kanan, Page Up dan Page Down menengadah dan menunduk. Tombol kamera beralih antara Mata, Ikuti, dan Peta.": "In first person, drag to look around. Q and R turn left and right. Page Up and Page Down tilt the view. The camera button cycles through first person, follow camera and map.",
    "Pilih Jalur jalan kaki. Ikuti penunjuk ke patok berikutnya atau ambil jalan sendiri. Dekati lokasi lalu tekan E untuk mencatatnya di Paspor.": "Choose Walking trails. Follow the directions to the next marker or take your own route. At the landmark, press E to add it to your passport.",
    "Cubit dengan dua jari untuk mengubah jarak kamera. Di laptop, fokuskan peta lalu gunakan roda tetikus atau tombol + dan −.": "Pinch with two fingers to zoom. On a laptop, focus the map and use the mouse wheel or the + and − keys.",
    "Perbesar peta": "Zoom in",
    "Perkecil peta": "Zoom out",
    "Mengerti": "Got it",
    "Panduan penjelajah": "Explorer’s guide",
    "Cara bermain": "How to play",
    "Tentang pembuat karya": "About the developer",
    "Aku mengembangkan aplikasi iOS dengan Swift dan SwiftUI. Bersama tim Reloc, aku membantu orang membandingkan tempat tinggal. Aku terbuka untuk posisi iOS Engineer, termasuk kerja remote.": "I build iOS apps with Swift and SwiftUI. At Reloc, my team and I help people compare places to live. I’m open to iOS engineering roles, including remote work.",
    "Ke jalur": "To the trail",
    "Tujuan": "Destination",
    "Antar di sini": "Deliver here",
    "Baki ini sudah kosong.": "This tray is empty.",
    "Pilih tanah yang dapat dilalui.": "Choose a walkable patch of ground.",
    "jingga": "orange",
    "ungu": "purple",
    "pirus": "turquoise",
    "Ambil fragmen": "Pick up fragment",
    "Periksa fragmen": "Inspect fragment",
    "Serahkan fragmen": "Deliver fragment",
    "Lihat galeri": "View gallery",
    "Periksa pintu": "Inspect door",
    "Dekati baki fragmen atau pintu bangunan.": "Approach a fragment or a gallery door.",
    "Sandi mercusuar": "Lighthouse signals",
    "Sandi suar": "Beacon signals",
    "Baca sinyal": "Read the signal",
    "Pantai Barat · Mercusuar": "West Beach · Lighthouse",
    "Perhatikan urutan kilatan tiga lampu di mercusuar, lalu kirim sinyal yang sama.": "Watch the lighthouse’s three lamps, then send back the same sequence.",
    "Pancing pasang": "Tide fishing",
    "Pancing": "Fishing",
    "Pasang kail": "Cast a line",
    "Pantai Barat · Dermaga": "West Beach · Pier",
    "Tunggu pelampung tenggelam. Gulung senar perlahan saat ikan mendekati dermaga.": "Wait for the float to dip. Reel in slowly as the fish approaches the pier.",
    "Seduh Drippy": "Brew with Drippy",
    "Seduh kopi": "Brew coffee",
    "Mulai seduh": "Start brewing",
    "Kebun Kopi · Kedai": "Coffee Grove · Coffee stall",
    "Di kedai kebun, timbang setiap tuangan air untuk menyeduh satu cangkir kopi.": "At the grove’s coffee stall, weigh each pour to brew a cup of coffee.",
    "Rute Reloc": "Reloc routes",
    "Susun rute": "Plan a route",
    "Tanjung Timur · Meja peta": "East Cape · Map table",
    "Pada meja peta, cari jalan dari rumah ke kantor lewat simpang yang terbuka.": "At the map table, find a way from home to the office using the open intersections.",
    "Atlas bintang": "Star atlas",
    "Bidik rasi": "Find a constellation",
    "Tanjung Timur · Teleskop": "East Cape · Telescope",
    "Arahkan teleskop di ujung tanjung hingga bintang terlihat seperti pola di atlas.": "At the tip of the cape, use the telescope to match a constellation in the atlas.",
    "Uji koneksi": "Connection test",
    "Uji Wi-Fi": "Test the Wi-Fi",
    "Studio Selatan · Meja kerja": "South Studio · Workbench",
    "Ukur jeda Wi-Fi di meja kerja. Pilih kanal dan waktu kirim untuk demo tim Reloc.": "Measure Wi-Fi latency at the workbench. Pick a channel and time slot for the Reloc team’s demo.",
    "Kapal layar": "Sailboat",
    "Burung laut": "Seabird",
    "Mata kail": "Fishhook",
    "Pesan ke tim": "Team message",
    "Panggilan suara": "Voice call",
    "Demo layar Reloc": "Reloc screen demo",
    "pesan ke tim": "the team message",
    "panggilan suara": "the voice call",
    "demo layar reloc": "the Reloc screen demo",
    "Kirim pesan": "Send message",
    "Hubungkan suara": "Connect call",
    "Bagikan layar": "Share screen",
    "Kembali ke peta": "Back to the map",
    "Coba lagi?": "Try again?",
    "Ulangi permainan": "Restart game",
    "Main lagi": "Play again",
    "Bulat": "Circle",
    "Segitiga": "Triangle",
    "Garis": "Bar",
    "Lihat sinyal": "Watch the signal",
    "Lihat per kilatan": "Watch one flash at a time",
    "Kirim balasan": "Send reply",
    "Kilatan berikut": "Next flash",
    "Putar ulang": "Replay",
    "Sekarang balas dengan urutan yang sama.": "Now press the lamps in the same order.",
    "Urutan balasan berbeda dari kilatan mercusuar. Putar sinyal per kilatan kalau ingin mengamati lebih lama.": "Your reply didn’t match the lighthouse signal. Try watching one flash at a time.",
    "Tiga pesan terkirim. Penjaga mercusuar menerima balasanmu.": "Three messages sent. The lighthouse keeper received your reply.",
    "Perhatikan bentuk yang menyala. Balas dengan menekan lensa dalam urutan yang sama.": "Watch which shapes light up. Press the lenses in the same order to reply.",
    "Balasan diterima. Pesan berikutnya memuat satu kilatan tambahan.": "Reply received. The next message has one more flash.",
    "Pesan berikut": "Next message",
    "Dermaga · air pasang": "Pier · high tide",
    "Kendur": "Slack",
    "Pas": "Steady",
    "Tegang": "Tight",
    "Lempar kail": "Cast your line",
    "Main per langkah": "Play step by step",
    "Pakai waktu nyata": "Play in real time",
    "Pilih Gulung atau Ulur untuk memajukan satu langkah.": "Choose Reel in or Let out to advance one step.",
    "Ketuk untuk menggulung. Ketuk lagi untuk mengulur.": "Tap to reel in. Tap again to let the line out.",
    "Periksa pelampung": "Check the float",
    "Angkat kail": "Set the hook",
    "Kail sudah di air. Tunggu sampai pelampung tenggelam.": "Your line is in the water. Wait for the float to dip.",
    "Pelampung masih mengapung. Tunggu gigitan.": "The float is still up. Wait for a bite.",
    "Gulung": "Reel in",
    "Mulai menggulung": "Start reeling in",
    "Ulur": "Let out",
    "Ulur senar": "Let the line out",
    "Gulung senar": "Reel the line in",
    "Tarikan terlalu kuat. Ulur saat penunjuk hampir melewati bidang tengah.": "The line was too tight. Let it out before the needle leaves the middle zone.",
    "Senar terlalu kendur dan ikan lepas. Gulung sebelum penunjuk mencapai ujung kiri.": "The line went slack and the fish escaped. Reel in before the needle reaches the left edge.",
    "Ikan sudah di sisi dermaga. Kamu melepaskannya kembali ke teluk.": "You brought the fish alongside the pier and released it back into the bay.",
    "Pelampung tenggelam. Angkat kail!": "The float dipped. Set the hook!",
    "Tarikan pas. Jaga penunjuk di bidang tengah sampai ikan mendekat.": "Steady tension. Keep the needle in the middle until the fish reaches you.",
    "Senar kendur. Gulung sekarang.": "The line is slack. Reel it in.",
    "Senar tegang. Ulur sekarang.": "The line is tight. Let it out.",
    "Lempar kail, lalu angkat saat pelampung tenggelam. Setelah itu, gulung dan ulur bergantian.": "Cast your line and set the hook when the float dips. Then alternate between reeling in and letting the line out.",
    "Basahi bubuk": "Wet the grounds",
    "Tuang perlahan": "Pour slowly",
    "Isi cangkir": "Fill the cup",
    "Periksa timbangan": "Check the scale",
    "⌂ Rumah": "⌂ Home",
    "▤ Kantor": "▤ Office",
    "× Ditutup": "× Closed",
    "Mundur satu simpang": "Go back one intersection",
    "rumah": "home",
    "kantor": "office",
    "ditutup": "closed",
    "simpang": "intersection",
    "posisimu": "your position",
    "Simpang ini ditutup untuk perbaikan. Pilih jalan lain.": "This intersection is closed for repairs. Take another street.",
    "Pilih simpang yang bersebelahan dengan posisimu.": "Choose an intersection next to your position.",
    "Waktu respons per slot": "Response time per slot",
    "Pesan, suara, dan tampilan demo Reloc berhasil dikirim dari studio.": "Your message, voice call and Reloc screen demo all went through from the studio.",
    "Tiga kiriman terlambat. Saat mencoba lagi, lihat semua angka di rentang kirim. Setiap angka harus berada di bawah atau tepat pada batas.": "Three transmissions missed the deadline. Try again and check every slot in the send window. Each value must be at or below the limit.",
    "belum diukur": "not measured yet",
    "terlalu dekat akhir": "too close to the end",
    "Ukur kanal untuk melihat enam sampel dari simulasi Wi-Fi studio.": "Scan a channel to see six readings from the studio’s simulated Wi-Fi.",
    "Mulai dari lingkaran, ikuti angka.": "Start at the circle and follow the numbers.",
    "barat laut": "northwest",
    "utara": "north",
    "timur laut": "northeast",
    "tengah barat": "middle left",
    "tengah timur": "middle right",
    "barat daya": "southwest",
    "selatan": "south",
    "tenggara": "southeast",
    "Petunjuk arah": "Direction hint",
    "Tiga bintang yang dipilih berada di luar pola. Gunakan petunjuk arah untuk menemukan titik atlas.": "Three selections missed the pattern. Use a direction hint to find the next star in the atlas.",
    "Cocokkan posisi bintang di langit dengan urutan pada atlas. Gunakan Petunjuk arah bila perlu.": "Match the stars in the sky to the numbered pattern in the atlas. Use Direction hint if you need a hand.",
    "Mengikuti jalur menuju {0}.": "Following the path to {0}.",
    "Berjalan masuk ke {0}.": "Walking into {0}.",
    "Dekati pajangan {0}": "Approach the {0} exhibit",
    "{0} dari 3 potret terkumpul.": "{0} of 3 photos collected.",
    "Potret {0}": "Photo {0}",
    "Potret tersimpan. {0}": "Photo saved. {0}",
    "Jingga di jalan dermaga": "Jingga on the path to the pier",
    "Jingga di belakang bengkel": "Jingga behind the workshop",
    "Jingga di jalur observatorium": "Jingga on the observatory trail",
    "Kamera {0}. Ganti ke {1}": "Current camera: {0}. Switch to {1}",
    "Ganti ke {0}": "Switch to {0}",
    "Antar fragmen {0} ke {1}.": "Take the {0} fragment to {1}.",
    "Cari fragmen {0} untuk membuka stempel {1}.": "Find the {0} fragment to earn the {1} stamp.",
    "Cari fragmen {0} untuk {1}.": "Find the {0} fragment for {1}.",
    "Membawa fragmen {0}": "Carrying the {0} fragment",
    "Fragmen {0} ditemukan. Antar ke {1}.": "You found the {0} fragment. Take it to {1}.",
    "Fragmenmu perlu diantar ke {0}.": "Take your fragment to {0}.",
    "Antarkan fragmen yang kamu bawa ke {0} dulu.": "Take the fragment you are carrying to {0} first.",
    "Stempel {0} masuk ke paspormu.": "The {0} stamp is in your passport.",
    "Koleksi {0} terbuka.": "The {0} collection is open.",
    "Fragmen {0}": "{0} fragment",
    "fragmen {0}": "the {0} fragment",
    "Di dalam {0}. {1}": "Inside {0}. {1}",
    "Galeri / {0}": "Gallery / {0}",
    "Lihat {0}": "View {0}",
    "Catat {0}": "Record {0}",
    "Antar fragmen {0}": "Deliver the {0} fragment",
    "{0} foto": "{0} photos",
    "Galeri · {0}": "Galleries · {0}",
    "Permainan · {0}": "Games · {0}",
    "Catatan lapangan · {0}": "Field notes · {0}",
    "{0} · pilih tujuan": "{0} · choose a destination",
    "Patok {0}": "Marker {0}",
    "{0} · {1} {2} m": "{0} · {1} {2} m",
    "Kilatan {0} dari {1} · {2}": "Flash {0} of {1} · {2}",
    "{0} dari {1} kilatan dibalas.": "{0} of {1} flashes answered.",
    "Pesan {0} / 3": "Message {0} / 3",
    "Sisa {0} m · tarikan {1}%": "{0} m remaining · {1}% tension",
    "Timbangan mencapai {0} g. Resep meminta {1} g pada tahap ini.": "The scale reads {0} g. The recipe calls for {1} g at this stage.",
    "Tiga tuangan tepat. Kopi sebanyak {0} g siap disajikan.": "Three perfect pours. Your {0} g cup of coffee is ready.",
    "Masih kurang {0} g. Tambahkan air terlebih dahulu.": "You are {0} g short. Add more water first.",
    "Takaran tepat. Lanjut ke tahap {0}.": "Right on target. Move on to stage {0}.",
    "Tahap {0} / 3 · {1}": "Stage {0} / 3 · {1}",
    "Target total {0} g": "Target total: {0} g",
    "Timbangan {0} g. Target tahap ini {1} g.": "The scale reads {0} g. Aim for {1} g at this stage.",
    "Kembali ke {0}.": "Back at {0}.",
    "Langkah {0} / {1}": "Moves {0} / {1}",
    "Jatah {0} langkah habis sebelum kantor. Ikuti jalan yang paling langsung dan hindari simpang bertanda silang.": "You used all {0} moves before reaching the office. Take the most direct route and avoid intersections marked with a cross.",
    "Rute rumah ke kantor selesai dalam {0} langkah.": "You reached the office from home in {0} moves.",
    "Tiba di {0}. Sisa {1} langkah.": "Arrived at {0}. Moves left: {1}.",
    "Ketuk simpang tetangga atau gunakan tombol panah. Capai kantor dalam {0} langkah.": "Tap an adjacent intersection or use the arrow keys. Reach the office in {0} moves.",
    "Ukur kanal {0}": "Scan channel {0}",
    "Kanal {0} terukur. Pilih slot awal untuk pengiriman atau ukur kanal lain.": "Channel {0} scanned. Choose a starting slot or scan another channel.",
    "Kanal {0}, slot {1} sampai {2}.": "Channel {0}, slots {1} through {2}.",
    "Kiriman terputus. Ada slot di atas {0} ms. Pilih waktu atau kanal lain. Sisa percobaan {1}.": "Transmission interrupted. One slot exceeded {0} ms. Pick another time or channel. Attempts left: {1}.",
    "Terkirim. Lalu lintas berubah. Ukur kembali kanal untuk {0}.": "Sent. Traffic has changed. Scan the channels again for {0}.",
    "Kiriman {0} / {1} · {2}": "Transmission {0} / {1} · {2}",
    "Cari {0} slot berurutan dengan waktu respons masing-masing {1} ms atau kurang.": "Find {0} consecutive slots with response times of {1} ms or less.",
    "{0} milidetik": "{0} milliseconds",
    "Cari bintang di {0} bidang pengamatan.": "Look for the star in the {0} part of the telescope’s view.",
    "Bintang {0} / {1} · Kesempatan {2}": "Stars {0} / {1} · Attempts left {2}",
    "Bintang itu di luar urutan atlas. Lihat posisi titik {0}.": "That star is out of sequence. Check the position of point {0}.",
    "Bintang {0}": "Star · {0}",
    "Rasi {0} berhasil kamu petakan dari tanjung.": "You mapped the {0} constellation from the cape.",
    "Titik tercatat. Temukan bintang nomor {0}.": "Point recorded. Find star number {0}."
  };

  const preference = 'dhikasat-pulau-language';
  const templates = [];
  const originals = new WeakMap();
  const labels = new WeakMap();
  const normalized = text => text.trim().replace(/\s+/gu, ' ');
  const token = /\{(\d+)\}/g;
  let language = 'en';
  try { if (root.localStorage.getItem(preference) === 'id') language = 'id'; } catch {}

  // Numbered arguments let each language use its natural word order.
  function addMessages(messages) {
    for (const [source, target] of Object.entries(messages)) {
      english[source] = target;
      if (!source.includes('{')) continue;
      const indices = [];
      const parts = source.split(/(\{\d+\})/).map(part => {
        if (/^\{\d+\}$/.test(part)) {
          indices.push(Number(part.slice(1, -1)));
          return '(.+?)';
        }
        return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      });
      templates.push({regex:new RegExp('^' + parts.join('') + '$'), indices, target, specificity:source.replace(token,'').length});
    }
    templates.sort((a, b) => b.specificity - a.specificity);
  }
  addMessages(english);

  // The initial HTML is English even before scripts load. Recover the Indonesian
  // source only once, so static markup and game-generated content switch together.
  const markupSources = new Map();
  for (const [id, en] of Object.entries(english)) {
    if (!id.includes('{') && !markupSources.has(normalized(en))) markupSources.set(normalized(en), id);
  }
  function markupSource(raw) {
    const id = markupSources.get(normalized(raw));
    return id ? raw.match(/^\s*/u)[0] + id + raw.match(/\s*$/u)[0] : raw;
  }

  function translate(source) {
    if (Object.hasOwn(english, source)) return english[source];
    if (/^\d+,\d+$/.test(source)) return source.replace(',', '.');
    if (!/[a-z]/i.test(source)) return source;
    for (const {regex, indices, target} of templates) {
      const match = regex.exec(source);
      if (!match) continue;
      const args = [];
      indices.forEach((index, position) => {args[index] = translate(match[position + 1]);});
      return target.replace(token, (_, index) => args[index]);
    }
    for (const separator of [', ', ' · ']) {
      if (source.includes(separator)) return source.split(separator).map(translate).join(separator);
    }
    return source;
  }

  function t(value) {
    const raw = String(value);
    if (language === 'id') return raw;
    const key = normalized(raw);
    if (!key) return raw;
    // Preserve spaces around inline markup, e.g. “Portfolio <span>Andhika</span>”.
    return raw.match(/^\s*/u)[0] + translate(key) + raw.match(/\s*$/u)[0];
  }
  function writeText(textNode, source) {
    const current = originals.get(textNode);
    if (current && current.source === source && current.language === language) return;
    originals.set(textNode, {source, language});
    const output = t(source);
    if (textNode.data !== output) textNode.data = output;
  }
  function setText(element, source) {
    const text = String(source);
    if (!text) { if (element.firstChild) element.replaceChildren(); return; }
    let node = element.firstChild;
    if (!node || node.nodeType !== 3 || node.nextSibling) {
      node = document.createTextNode('');
      element.replaceChildren(node);
    }
    writeText(node, text);
  }
  function setAttribute(element, name, source) {
    let fields = labels.get(element);
    if (!fields) {fields = new Map(); labels.set(element, fields);}
    fields.set(name, String(source));
    const output = t(source);
    if (element.getAttribute(name) !== output) element.setAttribute(name, output);
  }

  function updatePage(firstVisit) {
    document.documentElement.lang = language;
    const walk = document.createTreeWalker(document.documentElement,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          return ['SCRIPT','STYLE','NOSCRIPT','svg'].includes(node.nodeName)
            ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
      });
    for (let node = walk.nextNode(); node; node = walk.nextNode()) {
      if (node.nodeType === 3) {
        const saved = originals.get(node);
        if (saved) writeText(node, saved.source);
        else if (firstVisit && node.data.trim()) writeText(node, markupSource(node.data));
      } else {
        const fields = labels.get(node);
        if (fields) fields.forEach((source, name) => setAttribute(node, name, source));
        else if (firstVisit) {
          for (const attr of ['aria-label', 'title', 'alt']) {
            if (node.hasAttribute(attr)) setAttribute(node, attr, markupSource(node.getAttribute(attr)));
          }
          if (node.matches('meta[name="description"]')) setAttribute(node,'content',markupSource(node.content));
        }
      }
    }
    const label = language === 'id' ? 'EN / ID · Ganti bahasa ke Inggris' : 'EN / ID · Switch to Indonesian';
    for (const control of document.querySelectorAll('.locale-button')) {
      control.dataset.language = language;
      control.setAttribute('aria-label',label);
      control.title=label;
    }
  }

  function setLanguage(next) {
    if (!['id','en'].includes(next) || next === language) return;
    language = next;
    try {root.localStorage.setItem(preference, language);} catch {}
    updatePage(false);
    root.dispatchEvent(new CustomEvent('island-languagechange', {detail:{language}}));
  }

  function dialogSwitch(){
    const control=document.getElementById('language-toggle').cloneNode(true);
    control.removeAttribute('id');
    return control;
  }
  root.IslandI18n = {t, setText, setAttribute, addMessages, setLanguage, dialogSwitch, get language(){return language;}};
  updatePage(true);
  markupSources.clear();
  document.querySelector('#panel .dlg-strip [data-action="close"]').before(dialogSwitch());
  document.addEventListener('click',e=>{
    if(e.target.closest?.('.locale-button'))setLanguage(language === 'id' ? 'en' : 'id');
  });
})(window);
