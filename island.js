// Indonesian is the source language for map data, the game and its field instruments.
(function (root) {
  'use strict';
  const english = {
    "Lewati": "Skip",
    "Gulirkan mainan": "Roll the toy",
    "Jingga mengejar ikan kain.": "Jingga is chasing the fabric fish.",
    "Sudah tertangkap. Gulirkan lagi untuk bermain.": "Caught it! Roll it again to keep playing.",
    "Di dekat Jingga, dekati ikan kain. Tekan F atau pilih Gulirkan mainan untuk mengajaknya bermain.": "Near Jingga, walk up to the fabric fish. Press F or choose Roll the toy to play.",
    "Panggil Jingga": "Call Jingga",
    "Jingga sedang menyusul…": "Jingga is on the way…",
    "Jingga mendengarmu dan mulai mendekat.": "Jingga heard you and is coming over.",
    "Pulau Karya — Game karya Andhika Satria": "Pulau Karya — A game by Andhika Satria",
    "Perahu kayu mendekati dermaga dan galeri di tepi pantai Pulau Karya.": "A wooden boat approaches the pier and beach galleries of Pulau Karya.",
    "LinkedIn mungkin meminta kamu masuk. Kamu juga bisa menghubungiku lewat tombol Kontak.": "LinkedIn may ask you to sign in. You can also reach me through the Contact button.",
    "Game oleh": "A game by",
    "Gim karya Andhika Satria": "A game by Andhika Satria",
    "Semua galeri sudah terbuka. Kumpulkan fragmen untuk mendapat stempel.": "All galleries are open. Collect fragments to earn stamps.",
    "Cari fragmen {0}": "Find {0} fragment",
    "Jalan ke {0}": "Walk to {0}",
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
    "Jepret saat jarum berada di antara dua garis.": "Take the shot when the needle is between the two marks.",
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
    "Belum fokus. Coba lagi saat jarum berada di antara dua garis.": "Out of focus. Try again when the needle is between the two marks.",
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
    "Semua progres di browser ini akan dihapus, termasuk karakter, stempel, cerita, foto Jingga, kartu pos, dan jurnal satwa. Unduh foto laut dan kartu pos yang ingin kamu simpan.": "This erases all progress in this browser, including your character, stamps, stories, photos of Jingga, postcards and the wildlife journal. Download the underwater photos and postcards you want to keep first.",
    "Pilih ikon dua orang di samping jurnal untuk menemui teman. Sapa mereka, lalu pilih kegiatan atau ajak berfoto. Buka Paspor untuk melihat cerita dan kartu pos.": "Choose the two people next to your journal to meet a friend. Say hello, then pick an activity or take a photo together. Open your passport to revisit stories and postcards.",
    "Gunakan WASD atau tombol panah. Tahan Shift untuk berjalan pelan. Di layar sentuh, geser stik sedikit untuk berjalan atau lebih jauh untuk berlari. Ketuk tanah untuk menuju ke sana.": "Move with WASD or the arrow keys. Hold Shift to slow down. On touchscreens, push the stick gently to walk or farther to run. Tap the ground to walk there.",
    "Dekati fragmen di atas baki. Tekan E atau tombol Ambil fragmen. Kamu bisa membawa satu fragmen sekali jalan.": "Find a fragment on a display tray. Press E or select Pick up fragment. You can carry one fragment at a time.",
    "Semua pintu galeri dapat dimasuki sejak awal. Tekan E di pintu, lalu dekati karya di dalam. Mengantar fragmen sewarna juga memberimu stempel.": "Every gallery is open from the start. Press E at the door and walk up to an exhibit. Bring a matching fragment to earn its gallery stamp.",
    "Pilih Safari foto Jingga, ikuti petunjuk, dan dekati kucing. Bidik lalu jepret ketika jarum berada di antara dua garis.": "Choose Jingga’s photo safari, follow the clues and approach the cat. Frame the shot, then take the photo when the needle is between the two marks.",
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
    "Seduh kopi bersama Dhika": "Brew coffee with Dhika",
    "Dermaga · Teras Dhika": "Pier · Dhika’s terrace",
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
  let language = 'en',temporary=false;
  try { if (root.localStorage.getItem(preference) === 'id') language = 'id'; } catch {temporary=true}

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
          if (node.matches('meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[property="og:image:alt"],meta[name="twitter:title"],meta[name="twitter:description"],meta[name="twitter:image:alt"]')) {
            setAttribute(node,'content',markupSource(node.content));
          }
        }
      }
    }
    document.querySelector('meta[property="og:locale"]').content = language === 'id' ? 'id_ID' : 'en_US';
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
    try {root.localStorage.setItem(preference, language);temporary=false;} catch {temporary=true}
    updatePage(false);
    root.dispatchEvent(new CustomEvent('island-languagechange', {detail:{language}}));
  }

  function dialogSwitch(){
    const control=document.getElementById('language-toggle').cloneNode(true);
    control.removeAttribute('id');
    return control;
  }
  root.IslandI18n = {t, setText, setAttribute, addMessages, setLanguage, dialogSwitch, get temporary(){return temporary}, get language(){return language;}};
  updatePage(true);
  markupSources.clear();
  document.querySelector('#panel .dlg-strip [data-action="close"]').before(dialogSwitch());
  document.addEventListener('click',e=>{
    if(e.target.closest?.('.locale-button'))setLanguage(language === 'id' ? 'en' : 'id');
  });
})(window);

;
// Controls are kept separate from the expedition and its migration copies.
(function(root){
  'use strict';
  const key='dhikasat-pulau-controls-v1';
  function normalize(value){
    const s=value||{};
    return {sound:s.sound===true,turn:Number.isFinite(s.turn)?Math.min(2,Math.max(.5,s.turn)):1,
      quality:['lite','fine'].includes(s.quality)?s.quality:'auto',
      motion:['reduce','full'].includes(s.motion)?s.motion:'device'};
  }
  // Sample requestAnimationFrame cadence, not the game's capped draw calls.
  // Discard interruptions. Recovery requires a longer run than a downgrade.
  function controller(){
    let slow=0,fast=0,level=0;
    return {get level(){return level},tick(ms){
      if(!(ms>0&&ms<250)){slow=fast=0;return}
      slow=ms>38?slow+ms:Math.max(0,slow-ms*.65);
      fast=ms<27?fast+ms:Math.max(0,fast-ms*2);
      if(slow>=2100&&level<2){level++;fast=slow=0}
      if(fast>=8500&&level>0){level--;fast=slow=0}
    }};
  }
  function selectSubject(targets,x,y,clear){
    let best=Infinity,found=null;
    for(const target of targets){
      const d=Math.hypot(target.x-x,target.y-y);
      if(target.depth>5.8||d>=target.radius||d>best)continue;
      // At the same aim point the closer animal occludes the farther one.
      if(d===best&&found&&found.depth<=target.depth)continue;
      // Test rocks only for the handful of candidates under the reticle.
      if(clear(target.animal)){found=target;best=d}
    }
    return found;
  }
  if(typeof module==='object'&&module.exports){module.exports={normalize,controller,selectSubject};return}
  let state=normalize(),temporary=false;
  try{state=normalize(JSON.parse(localStorage.getItem(key)))}catch{temporary=true}
  const system=matchMedia('(prefers-reduced-motion: reduce)'),motion=new EventTarget(),speed=controller();
  function update(){
    const quiet=state.motion==='reduce'||(state.motion==='device'&&system.matches);
    if(motion.matches!==quiet){
      motion.matches=quiet;
      document.documentElement.dataset.motion=quiet?'reduce':'full';
      motion.dispatchEvent(new Event('change'));
    }
  }
  system.addEventListener?.('change',update);update();
  function set(patch){
    state=normalize({...state,...patch});
    try{localStorage.setItem(key,JSON.stringify(state));temporary=false}catch{temporary=true}
    update();
    root.dispatchEvent(new Event('island-controls'));
  }
  root.IslandControls={motion,set,selectSubject,reset:()=>set(normalize()),
    tick:ms=>speed.tick(ms),get temporary(){return temporary},get state(){return state},
    get level(){return state.quality==='lite'?2:state.quality==='fine'?0:speed.level}};
})(globalThis);

;
// The previous public build writes only the v1 key. Keep a separate current
// snapshot so an old tab or a rolled-back build cannot truncate a new journey.
(function(root){
  'use strict';
  const primary='dhikasat-pulau-karya-v1',guard='dhikasat-pulau-karya-v2',backup=primary+'-original';
  const object=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
  function read(raw){
    try{
      const result=JSON.parse(raw);
      if(!object(result))return null;
      if('player' in result&&!object(result.player))return null;
      return result;
    }catch{return null}
  }
  function open(storage){
    let raw=null,shadow=null,problem=null,busy=false,partial=false,accessible=false;
    function fetchPair(){
      const db=storage===undefined?root.localStorage:storage;
      const a=db.getItem(primary),b=db.getItem(guard);
      if(accessible&&(raw!==a||shadow!==b)){problem='conflict';return null}
      if(!accessible&&(a!==null||b!==null)&&problem==='temporary'){problem='conflict';return null}
      raw=a;shadow=b;accessible=true;
      return db;
    }
    try{fetchPair()}catch{problem='temporary'}
    const first=read(raw),copy=read(shadow);
    const recovered=!!copy&&(!first||(copy.revision||0)>(first.revision||0));
    let data=(recovered?copy:first)||{};
    if(first?.schema>2||copy?.schema>2)problem='future';
    function check(){
      if(problem==='future'||problem==='conflict')return null;
      try{return fetchPair()}catch{problem='temporary';return null}
    }
    function write(state){
      if(busy||partial)return false;
      const db=check();
      if(!db)return false;
      try{
        if(raw!==null&&read(raw)?.schema!==2&&db.getItem(backup)===null)db.setItem(backup,raw);
        const next={...state,schema:2,revision:(Number.isSafeInteger(data.revision)?data.revision:0)+1};
        const value=JSON.stringify(next);
        // Write the protected copy first. If updating the compatibility mirror
        // fails, roll back only this write and leave earlier data untouched.
        if(db.getItem(guard)!==shadow){problem='conflict';return false}
        db.setItem(guard,value);
        try{
          if(db.getItem(primary)!==raw||db.getItem(guard)!==value){problem='conflict';return false}
          db.setItem(primary,value);
        }catch(error){
          if(db.getItem(guard)===value){
            if(shadow===null)db.removeItem(guard);else db.setItem(guard,shadow);
          }
          throw error;
        }
        raw=shadow=value;data=next;problem=null;
        return true;
      }catch{problem='temporary';return false}
    }
    async function reset(clearAlbum){
      if(busy)return 'busy';
      const db=check();
      if(!db)return problem;
      busy=true;
      let stage='album';
      try{
        if(!await clearAlbum())return 'album';
        partial=true;
        if(!check())return problem;
        stage='passport';
        for(const key of [backup,primary,guard]){
          if(!check())return problem;
          db.removeItem(key);
          if(db.getItem(key)!==null)return stage;
          if(key===primary)raw=null;
          if(key===guard)shadow=null;
        }
        return null;
      }catch{return stage}
      finally{busy=false}
    }
    return {write,reset,check,recovered,get data(){return data},get problem(){return partial?'partial':problem}};
  }
  const api={open,primary,guard,backup};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.IslandPassport=api;
})(globalThis);

;
// Source links and credit notes live in docs/museum.md. The room slots use
// stable IDs, so ordering this list for a visitor never moves a physical exhibit.
(function(root){
  'use strict';
  const words={};
  function line(id,en){words[id]=en;return id}
  const app='Buka App Store';
  const solo=line('Proyek mandiri','Solo project'),team=line('Proyek tim','Team project');
  const ios=id=>'https://apps.apple.com/id/app/'+id;
  const works=[
    {id:'reloc',room:'app',title:'Reloc',type:'Aplikasi · Lokasi',credit:team,year:2026,
      description:'Aku dan tim mengembangkan Reloc untuk membandingkan calon tempat tinggal lewat waktu perjalanan, fasilitas sekitar, dan risiko lokasi.',
      contribution:'Aku mengerjakan tampilan risiko di aplikasi iOS. Aku membatasi arsiran zona bahaya pada wilayah pilihan dan menulis pengujian untuk batas itu, sehingga pengguna bisa melihat bagian wilayah yang terdampak.',
      url:ios('reloc-find-your-home/id6831507075'),label:app,src:'reloc-compare.webp',size:[920,2000],
      alt:'Layar iOS Reloc dengan dua wilayah yang dibandingkan.',caption:'Perbandingan wilayah di aplikasi Reloc.'},
    {id:'drippy',room:'app',title:'Drippy',type:'Aplikasi · Kopi',credit:solo,year:2026,
      description:line('Di teras Dhika, kamu menuang air sedikit demi sedikit. Di Drippy, setiap tuangan punya takaran dan waktunya sendiri.',
        'On Dhika’s terrace you pour a little water at a time. In Drippy each pour has its own weight and countdown.'),
      contribution:line('Aku membuat resep berdasarkan drip bag dan jumlah air yang dipilih. Saat tangan memegang ketel, getaran menandai pergantian tahap. Timer tetap terlihat di layar terkunci.',
        'I built a recipe calculator around the drip bag and water amount. Haptic taps cue each step while your hands are on the kettle. The timer stays on the Lock Screen.'),
      url:ios('drippy-drip-bag-coffee/id6832218804'),label:app,src:'artwork/drippy.jpg',size:[1206,2622],
      alt:line('Pilihan berat kopi, volume air dan resep di Drippy.','Drippy controls for coffee weight, water volume and recipe.'),
      caption:line('Pilih kantong kopi sebelum memulai seduhan.','Choose a drip bag before starting the brew.')},
    {id:'omni',room:'app',title:'OmniFlow',type:'Aplikasi · Produktivitas',credit:solo,year:2026,
      description:line('Satu agenda untuk melihat janji hari ini, memilih tugas berikutnya, lalu mencatat bagaimana harimu berjalan.',
        'Check today’s appointments, pick the next task and record how the day went.'),
      contribution:line('Aku menyatukan tugas, pengingat, dan acara Apple Calendar dalam satu daftar. Aku juga membuat timer fokus dan jurnal suasana hati dengan grafik tujuh hari.',
        'I brought tasks, reminders and Apple Calendar events into one list. I also built a focus timer and a mood journal with a seven-day chart.'),
      url:ios('omniflow-planner-journal/id6832288270'),label:app,src:'artwork/omniflow.jpg',size:[1206,2622],
      alt:line('Daftar kegiatan dan kalender dua minggu di OmniFlow.','OmniFlow daily agenda below a two-week calendar.'),
      caption:line('Agenda harian di iPhone.','The daily agenda on iPhone.')},
    {id:'aether',room:'app',title:'Aether Drift',type:line('Game · Luar angkasa','Game · Space arcade'),credit:solo,year:2026,
      description:line('Geser untuk mengarahkan pesawat dan tahan untuk menembak. Coba terbang bebas atau bertahan dengan tiga nyawa.',
        'Drag to steer and hold to fire. Drift freely or try to survive on three lives.'),
      contribution:line('Aku merancang pola getaran berbeda untuk meluncur, nyaris bertabrakan, dan menembak. Di Haptic Lab, pemain bisa mencoba tiap pola dan mengatur sensasinya.',
        'I designed distinct haptic patterns for gliding, near misses and bursts. In the Haptic Lab, players can try each pattern and adjust how it feels.'),
      url:ios('aether-drift-feel-the-flight/id6832695404'),label:app,src:'artwork/aether-drift.jpg',size:[1290,2803],
      alt:line('Pesawat biru menghadap tiga lawan pada gelombang pertama.','Blue ship facing three opponents in the first wave.'),
      caption:line('Sektor pertama dalam mode tantangan.','First sector in Challenge mode.')},
    {id:'reloc-web',room:'web',title:'Website Reloc',type:'Website · Produk tim',credit:team,year:2026,
      description:line('Bagaimana rasanya tinggal di lingkungan baru? Situs tim kami mengikuti perjalanan sehari-hari seseorang yang baru pindah.',
        'What does a new neighbourhood feel like? Our team’s site follows the daily routine of someone who just moved.'),
      contribution:line('Di tim Reloc, aku mengerjakan aplikasi iOS dan ikut mengembangkan antarmuka, terutama navigasi dan interaksi. Situs ini memperkenalkan produk yang kami bangun bersama.',
        'My role at Reloc covers iOS and frontend development, with a focus on navigation and interactions. This site introduces the product our team built together.'),
      url:'https://reloc.id/',label:'Kunjungi website',src:'artwork/site.jpg',size:[1180,780],
      extra:[line('Lihat peran tim','Meet the team'),'https://reloc.id/team/'],
      alt:line('Halaman utama Reloc dengan ajakan menjelajahi area dan mengunduh aplikasi.','Reloc homepage with links to explore an area and download the app.'),
      caption:line('Halaman pembuka situs tim Reloc.','Opening screen of the Reloc team site.')},
    {id:'salary',room:'data',title:'Global Data Science Salary Insight',type:'Business Intelligence · Proyek tim',credit:team,year:2024,
      description:line('Apakah perusahaan terbesar selalu menawarkan gaji tertinggi? Di data kami, perusahaan menengah melampaui perusahaan besar pada 2022 dan tetap di atasnya pada 2023.',
        'Do the biggest companies always pay the most? In our data, medium-sized companies overtook large companies in 2022 and stayed ahead in 2023.'),
      contribution:line('Dalam proyek tim di Dibimbing.id, aku membersihkan data dengan Python di Google Colab, menganalisis indikator gaji dan membuat dasbor Tableau untuk pencari kerja.',
        'On our Dibimbing.id team, I cleaned the data in Python using Google Colab, analysed salary indicators and built a Tableau dashboard for job seekers.'),
      url:'https://public.tableau.com/views/FinalProject_17187895320210/1',label:line('Buka Tableau','Open Tableau'),
      extra:['Buka presentasi','https://www.canva.com/design/DAGwniw_ONo/R_bwPVLHgq_odO6gKWakIw/view#7'],
      src:'artwork/dashboard.png',size:[778,652],
      alt:line('Tahun 2023, perusahaan menengah 154.421, besar 131.650 dan kecil 92.806.','In 2023, medium companies reached 154,421, large 131,650 and small 92,806.'),
      caption:line('Tableau tim · Gaji menurut ukuran perusahaan, 2020–2023. Batang 3D di pos hanya ilustrasi.',
        'Team Tableau chart · Salary by company size, 2020–2023. The 3D bars in the gallery are illustrative.')}
  ];
  // The visitor can ask either question first, also when arriving via a shared URL.
  const ask=line('Tanya Dhika','Ask Dhika');
  const conversations={
    reloc:[
      [line('Rumah mana yang kamu sarankan ke Bima?','Which home would you suggest to Bima?'),
       line('Aku akan tanya dulu seberapa sering dia ke studio. Di peta permainan, Muara menghemat enam menit sekali jalan. Di Kebun, lebih sedikit tanah di sekitar rumah yang masuk zona banjir.',
         'I’d ask how often he goes to the studio. On the game map, the estuary saves him six minutes each way. At the grove, less of the land around his home falls in the flood zone.')],
      [line('Apa yang kamu uji di tepi lingkaran?','What did you test at the edge of the circle?'),
       line('Coba ikuti arsiran sungai sampai menyentuh garis pilihanmu. Di aplikasi iOS, aku menulis pengujian untuk memastikan arsiran berhenti di situ, meski zona banjirnya berlanjut ke seberang garis.',
         'Follow the shading along the river until it meets your selection. In the iOS app, I wrote tests to check that the shading stops there, even when the flood zone continues past the line.')]
    ],
    drippy:[
      [line('Bagaimana kamu membagi tiga tuangan?','How do you split the three pours?'),
       line('Kalau dapat resep 150 g di teras, aku basahi kopi sampai timbangan menunjukkan 30 g. Aku lanjut sampai 90 g, lalu 150 g. Timbangannya terus menghitung dari tuangan pertama.',
         'For the 150 g recipe on the terrace, I wet the grounds until the scale reads 30 g. Then I pour to 90 g and finally to 150 g. The scale keeps a running total.')],
      [line('Kenapa ponselnya bergetar?','Why does the phone vibrate?'),
       line('Saat menuang, aku ingin melihat air meresap ke kopi. Jadi aku memakai getaran di Drippy untuk menandai pergantian tahap. Kalau perlu melirik waktu, aku bisa melihatnya di layar terkunci.',
         'When I pour, I want to watch the water soak into the coffee. I used haptic taps in Drippy to signal each change of step. If I need the time, I can glance at the Lock Screen.')]
    ],
    omni:[
      [line('Kapan kamu sempat ke pantai?','When would you fit in a surf?'),
       line('Misalnya ada demo tim Reloc sore ini di studio. Aku bisa melihat jadwalnya dari Apple Calendar bersama tugas yang tersisa. Baru aku tahu apakah masih sempat mencari ombak.',
         'Say the Reloc team has a demo at the studio this afternoon. I can see the Apple Calendar event alongside my remaining tasks. That tells me whether I have time to catch a wave.')],
      [line('Apa yang kamu catat setelah bekerja?','What would you log after work?'),
       line('Di akhir hari, aku bisa saja menuntaskan semua tugas dan masih merasa lelah. Aku menambahkan jurnal suasana hati supaya bisa melihat bagaimana rasanya menjalani tujuh hari terakhir.',
         'I can finish every task and still feel worn out. I added a mood journal so I could look back at how the last seven days actually felt.')]
    ],
    aether:[
      [line('Apa hubungan mercusuar dengan pesawat?','What does the lighthouse have to do with flying?'),
       line('Di mercusuar, kamu membaca pesan dari irama cahaya. Di Aether Drift, aku memakai irama getaran. Saat pesawat nyaris bertabrakan, tanganmu menerima isyarat yang berbeda dari saat meluncur.',
         'At the lighthouse, you read a message in the rhythm of the flashes. In Aether Drift, I used rhythms you can feel. A near miss sends a different signal to your hand than a glide.')],
      [line('Bagaimana caranya merasakan bedanya?','How can I tell the patterns apart?'),
       line('Aku akan mulai di Haptic Lab. Coba getaran saat meluncur, lalu saat menembak. Kamu bisa menyesuaikan keduanya sebelum menguji pilihanmu sambil mengemudikan pesawat.',
         'I’d start in the Haptic Lab. Try the glide, then the burst of gunfire. You can adjust both before testing how they feel while steering the ship.')]
    ],
    'reloc-web':[
      [line('Kenapa mulai dari rutinitas sehari-hari?','Why start with a daily routine?'),
       line('Bayangkan baru pindah ke pulau ini. Aku ingin tahu berapa lama jalan ke studio dan di mana bisa mampir untuk minum kopi. Di situs tim kami, kamu bisa mengikuti keseharian orang yang baru pindah.',
         'Imagine moving to this island. I’d want to know how long it takes to walk to the studio and where to stop for coffee. Our team’s site follows a newcomer through an ordinary day.')],
      [line('Apa peranmu saat bekerja bersama tim?','What’s your part in the team?'),
       line('Aku ikut mengerjakan navigasi dan interaksi di antarmuka Reloc. Coba lihat dua pilihan di halaman depan situs kami. Kamu bisa menjelajahi area dulu atau langsung mengunduh aplikasi iOS yang juga kukerjakan.',
         'I work on navigation and interactions at Reloc. Look at the two choices on our homepage. You can explore an area first or go straight to the iOS app I also work on.')]
    ],
    salary:[
      [line('Dari galeri, grafik mana yang perlu kubaca?','Which chart should I read in the gallery?'),
       line('Aku pakai batang 3D di pos sebagai ilustrasi. Untuk melihat datanya, buka gambar Tableau dan ikuti perusahaan menengah dari 2022 ke 2023. Di kedua tahun itu, angkanya melampaui perusahaan besar dalam sampel tim kami.',
         'I used the 3D bars in the pavilion as an illustration. Open the Tableau image and follow medium-sized companies from 2022 to 2023. In our sample they came out ahead of large companies both years.')],
      [line('Bagaimana kamu sampai ke grafik itu?','How did you get to that chart?'),
       line('Di proyek tim Dibimbing.id, aku membersihkan data gaji 2020–2023 dengan Python di Google Colab. Setelah menganalisisnya, aku membuat dasbor Tableau agar pencari kerja bisa membandingkan gaji dari tahun ke tahun.',
         'On our Dibimbing.id team, I cleaned the 2020–2023 salary data with Python in Google Colab. After analysing it, I built a Tableau dashboard so job seekers could compare pay across years.')]
    ]
  };
  root.IslandI18n.addMessages(words);
  function story(id,make,onRead){
    const section=make('section','project-story');
    section.append(make('h3','journal-heading',ask));
    let read=false;
    for(const [index,[question,reply]] of conversations[id].entries()){
      const prompt=make('details'),summary=make('summary','',question),answer=make('p','',reply);
      answer.id='answer-'+id+'-'+index;
      summary.setAttribute('aria-controls',answer.id);
      prompt.append(summary,answer);
      prompt.addEventListener('toggle',()=>{
        if(!prompt.open)return;
        if(!read){read=true;onRead?.(id)}
        prompt.scrollIntoView({block:'nearest'});
      });
      section.append(prompt);
    }
    return section;
  }
  const byId=new Map(works.map(p=>[p.id,p]));
  root.IslandMuseum={works,byId,story};
})(globalThis);

;
// Local metres on the north-up plan of Pulau Karya. Shared by Blender and WebGL.
globalThis.ISLAND_MAP = {
  "benches":[
    {"id":"lawn","region":"tengah","x":-4.35,"z":0.57,"face":1,"name":"Taman dermaga"},
    {"id":"garden","region":"tengah","x":4.67,"z":0.52,"face":1,"name":"Taman observatorium"},
    {"id":"west","region":"barat","x":-42.8,"z":4.38,"face":1,"name":"Teluk barat"},
    {"id":"lake","region":"utara","x":15.45,"z":-30.12,"face":-1,"name":"Tepi danau"},
    {"id":"east","region":"timur","x":35.35,"z":5.1,"face":1,"name":"Tebing timur"},
    {"id":"south","region":"selatan","x":11.55,"z":35.05,"face":1,"name":"Pantai selatan"}
  ],
  "home":{"center":[29.7,4.75],"porch":[29.7,9.65],"inside":[29.7,5.15]},
  "beach":{"rack":[-31,9.6],"approach":[-30.8,8.35],"corner":[-28.6,8.45],"edge":[-28.6,15.8],"water":[-28.6,17.5]},
  "coast":[[-65,-28],[-63,-30],[-64,-35],[-61,-39],[-59,-42],[-55,-43],[-54,-40],[-56,-37],[-52,-37],[-49,-40],[-44,-42],[-39,-42],[-35,-44],[-28,-45],[-23,-47],[-18,-49],[-12,-49.5],[-8,-48],[-3,-49],[3,-48.5],[9,-46],[15,-44],[21,-42],[27,-40],[32,-37],[37,-36],[42,-33],[47,-31],[52,-28],[57,-26],[61,-23],[62,-20],[59,-16],[57,-12],[57,-8],[54,-5],[52,-1],[53,2],[50,5],[47,7],[44,8],[41,10],[37,9],[34,11],[31,10],[29,12],[24,14],[22,16],[20,15],[18,18],[17,20],[15,20],[16,23],[17,25],[20,26],[21,29],[20,31],[21,34],[19,37],[14,39],[8,38],[4,39],[1,37],[-3,36],[-4,32],[-2,30],[2,29],[4,27],[6,25],[7,22],[6,20],[4,18],[0,16],[-4,15],[-8,14],[-12,13],[-17,13],[-22,12],[-27,12],[-31,11],[-36,10],[-41,9],[-45,7],[-48,4],[-51,0],[-55,-3],[-57,-6],[-60,-9],[-61,-13],[-60,-16],[-62,-20],[-65,-23]],
  "hills":[[-43,-23,18,11,5.1],[-31,-29,14,10,5.8],[-17,-24,13,11,7.4],[-11,-32,11,8,4.5],[7,-37,6.2,6.7,6.1],[30,-24,15.7,13,13.5],[42,-16,10.5,9,3.1],[-49,-14,9,7,2.8]],
  "rivers":[{"width":1.35,"path":[[-20,-18],[-21,-14],[-20,-11],[-22,-8],[-23,-4],[-23.8,-2],[-24,1.2],[-24.7,4],[-23,6.4],[-23.6,9],[-22.5,12.4]],"outlet":[-22.0,16.4]},{"width":1.45,"path":[[22,-19],[21,-16],[23,-12],[21.9,-8],[23,-5],[23.8,-2],[24,1],[25,4],[23.9,7.5],[24.5,11],[23,14.6]],"outlet":[21.2,18.4]},{"width":1.05,"path":[[-12,-24],[-9,-24],[-6,-22],[-3,-21],[1,-20.6],[5,-19.6],[9,-19],[12,-17],[15,-15],[17.3,-13.4],[18.8,-11.6],[20.1,-9.4],[21.9,-8]]}],
  "trails":[
    {"id":"subak","name":"Pintu air sawah","region":"barat","clue":"Dari jembatan barat, ikuti pematang di kiri jalan.","note":"Pintu kayu mengatur air yang masuk ke petak sawah.","path":[[-28.2,0],[-30.1,0.8],[-31.4,2],[-30.2,3.75],[-28,4]],"position":[-28,4]},
    {"id":"danau","name":"Tepian danau","region":"utara","clue":"Dari kedai kopi, susuri kaki bukit ke timur hingga tampak jukung.","note":"Dua cadik bambu menjaga jukung tetap seimbang di air.","path":[[0,-34.4],[2,-33.1],[5,-31.7],[7.6,-31],[10,-31.2],[11.6,-32],[13,-32.5]],"position":[13,-32.5]},
    {"id":"punggung","name":"Jalur punggungan","region":"timur","clue":"Dari papan Reloc, ikuti patok batu dan tikungan jalur pendakian.","note":"Dari patok punggungan, dataran dan sawah terbentang ke arah selatan.","path":[[37,-1.6],[35.45,-1.56],[33.8,-2.1],[33.1,-5.6],[34.5,-8],[40.5,-13],[41,-13.5],[41.5,-15],[41.5,-17],[41,-18.5],[40.5,-19.5],[40,-18.5],[37.5,-18],[30,-18],[28.5,-18.5],[26.5,-19.5],[25,-21],[24.5,-22.5],[24.5,-24.5],[25.2,-25.4],[26,-26],[26.5,-26.5],[28,-27],[29.5,-27],[31,-26.5],[32,-25.5],[32.5,-24.5],[32,-23.5],[30.5,-23],[30,-23.5],[30,-24]],"position":[30,-24]}
  ],
  "samples":{"shelf":0.78,"stands":{"app":[-8.99,7],"web":[-1.02,-2.8],"data":[8.99,7]}},
  "lake":[15,-36,4.3,2.7],
  "bananas":[["Subak",-32.5,6.4,1.08],["Subak",-32.94,6.85,0.63],["Danau",19.05,-38.85,0.84],["Danau",19.55,-39.1,1.07]],
  "woods":[[-58,-30,1],[-56,-27,1.2],[-59,-25,0.9],[-53,-32,1.1],[-55,-21,1],[-46,-32,1.2],[-42,-33,1.1],[-38,-33,0.9],[-38,-17,1],[-45,-12,1],[-32,-16,0.9],[-28,-16,0.84],[-25,-34,1.1],[-21,-39,1],[-20,-35,1.2],[-15,-40,1.12],[-12,-41,1],[-17,-16,0.9],[-26,-7,0.92],[-29,-9,1.1],[12,-28,0.95],[15,-26,1.04],[18,-29,0.9],[23,-31,1.1],[26,-33,0.95],[31,-30,0.9],[36,-32,1.12],[44,-26,1.05],[49,-24,0.95],[51,-20,1.1],[46,-14,1],[51,-10,0.8],[54,-13,0.9],[4,34,0.82],[1,33,0.91],[6,35,1],[17,34,0.91],[17,31,0.78],[15,23,0.8],[9,20,0.69]]
};

;
// North ridge survey. Blender reads this plan too. Distances are in metres.
(() => {
  'use strict';
  const plan={
    "path":[[-2,-34.4],[-4.1,-34.4],[-6.5,-35.45],[-8,-35.5],[-9.8,-36],[-11.7,-36.1],[-13.9,-35.7],[-15.5,-34.7],[-17,-33],[-18.2,-31.75],[-20,-30.2],[-22.7,-29.2],[-23.6,-28.4],[-22.6,-27.5],[-20,-27],[-17.2,-27.6],[-15.6,-27.5],[-14.1,-27.3],[-13.65,-25.8],[-14.4,-24.6],[-15.8,-24.1],[-17,-24]],
    "vane":[-9.48,-37.52,0.11],
    "bamboo":[-24.12,-26.83,0.15],
    "compass":[-16.54,-22.79,0.34],
    "rails":[[-18.45,-22.32,0.08],[-17.49,-22.46,0.08],[-15.61,-23.13,0.08],[-14.92,-23.51,0.08]],
    "stakes":[[-4.56,-35.77,0.09],[-15.96,-35.58,0.09],[-19.19,-32.1,0.09],[-17.47,-28.41,0.09],[-12.87,-26.63,0.09]]
  };
  const {path,vane,bamboo,compass,rails,stakes}=plan;
  const messages={};
  function say(id,en){messages[id]=en;return id}
  const stops=[
    // Aim along the fabric and at the middle chime, clear of their support posts.
    {id:'angin',waypoint:4,look:{x:vane[0]+.73,z:vane[1],pitch:-.33},
      name:say('Tikungan angin','Windward bend'),
      label:say('Lihat penunjuk angin','Check the windsock'),
      note:say('Lihat ujung kainnya. Ke sanalah angin bertiup. Aku jadi penasaran, seperti apa ombak di pantai sekarang?',
        'The tail points downwind. Now I’m wondering what the waves look like down at the beach.')},
    {id:'bambu',waypoint:13,look:{x:bamboo[0]+.174,z:bamboo[1]-.076,pitch:-.16},
      name:say('Lonceng lereng','Hillside chimes'),
      label:say('Bunyikan bambu','Play the chimes'),
      note:say('Kadang di tengah pendakian aku masih memikirkan kode. Coba dengarkan nada bambu yang paling rendah sampai bunyinya hilang.',
        'Sometimes I’m halfway up a hill and still thinking about code. Try listening to the lowest chime until it fades.')},
    // Frame the dial in the foreground with the coastline above it.
    {id:'arah',waypoint:path.length-1,look:{x:compass[0],z:compass[1],pitch:-.55},
      name:say('Kompas puncak','Summit compass'),
      label:say('Cari dermaga','Find the pier'),
      note:say('Jarum jingga itu menunjuk ke dermaga tempatmu turun dari perahu. Dari atas sini, aku suka menelusuri lagi jalan yang tadi kulewati.',
        'The orange needle points to the pier where you stepped off the boat. From up here I like tracing my way back down the hill.')}
  ];
  for(const stop of stops)stop.position=path[stop.waypoint];
  const trail={id:'awan',region:'utara',path,position:path.at(-1),
    name:say('Bukit Awan','Cloud Hill'),
    clue:say('Mulai di barat kedai kopi. Ikuti patok biru sampai ke kompas di puncak.',
      'Start west of the coffee stall. Follow the blue markers to the summit compass.'),
    note:stops.at(-1).note};
  function near(player){
    return stops.find(({position:[x,z]})=>Math.hypot(player.x-x,player.z-z)<=1.65)||null;
  }
  globalThis.IslandI18n?.addMessages(messages);
  globalThis.ISLAND_MAP.trails.push(trail);
  globalThis.IslandSummit={trail,stops,near,blocks:[vane,bamboo,compass,...rails,...stakes,
    [-17.97,-22.39,.04],[-24.118,-27.3,.066],[-23.774,-26.512,.066]]};
})();

;
// One set of paws follows the visitor over the same walkable ground and bridges.
(() => {
  'use strict';
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
  const ramp=t=>Math.min(1,Math.max(0,t));
  function smooth(t){const u=ramp(t);return u*u*(3-2*u)}

  // Stop short along the path, even if the visitor is on the far side of a corner.
  function trail(nav,cat,player,clearance){
    const d=distance(cat,player);
    if(d<.67){
      const away=Math.atan2(cat.x-player.x,cat.z-player.z);
      for(const turn of [0,1.57,-1.57,Math.PI]){
        const to={x:player.x+Math.sin(away+turn),z:player.z+Math.cos(away+turn)};
        if(clearance(to)<.38)continue;
        const route=nav.outdoorRoute(cat,to);
        if(route.length===1)return route;
      }
      return [];
    }
    const path=nav.outdoorRoute(cat,{x:player.x,z:player.z});
    let gap=1.08;
    while(path.length){
      const last=path.at(-1),prev=path.at(-2)||cat;
      const length=distance(prev,last);
      if(length>gap){
        const u=gap/length;
        last.x+=(prev.x-last.x)*u;last.z+=(prev.z-last.z)*u;
        break;
      }
      gap-=length;path.pop();
    }
    return path;
  }

  // Leave the doorways and the residents' standing places clear. Approach
  // each shelter from the front so the last steps stay on its treads.
  const roofs=[{x:-13.61,z:3.64},{x:1,z:-7.22},{x:28.93,z:6.22}];
  function refuge(nav,cat){
    for(const place of roofs.slice().sort((a,b)=>distance(cat,a)-distance(cat,b))){
      if(distance(cat,place)<.08)return {place,path:[]};
      const step={x:place.x,z:place.z+1.8};
      const first=nav.outdoorRoute(cat,step),last=nav.outdoorRoute(step,place);
      const path=distance(cat,place)>1.8&&first.length&&last.length?
        first.concat(last):nav.outdoorRoute(cat,place);
      if(path.length)return {place,path};
    }
    return null;
  }

  function create(nav,cat,motor,world={}){
    let goal=null,cooldown=0,idle=0,roof=null,dryTime=0,wet=false;
    const clearance=p=>nav.groundHeight(p.x,p.z)+1.85-(world.tide||0);
    // The swim lane slopes toward +Z. Sample the terrain itself so the
    // cat follows the changing line of dry sand along the curved beach.
    function drySand(p){
      const to={x:p.x,z:p.z};
      for(let i=0;i<28&&clearance(to)<.45;i++)to.z-=.12;
      return to;
    }
    function stop(){
      goal=roof=null;idle=cooldown=dryTime=0;wet=false;
      cat.sheltered=cat.watchingWater=false;cat.shake=0;
      cat.damp??=0;
      cat.sleep=0;cat.hop=null;
      motor.halt();
    }
    stop();
    function play(){
      if(cat.hop!==null)return false;
      motor.halt();goal=null;idle=cooldown=cat.shake=0;
      if(!cat.sheltered)roof=null;
      cat.watchingWater=false;
      cat.hop=-.42*cat.sleep;
      return true;
    }
    function step(dt,player,following,roaming=false){
      if(cat.damp||world.rain>0){
        const covered=cat.sheltered||globalThis.IslandDamp?.covered(cat.x,cat.z);
        const rain=covered?0:world.rain||0;
        cat.damp=ramp(cat.damp+dt*(cat.shake?-.86:rain*.77-.075));
      }
      if(!following&&!roof&&cat.hop===null&&!(roaming&&world.rain>.46))return false;
      const nearby=player&&nav.walkable(player.x,player.z);
      const d=nearby?distance(player,cat):Infinity;
      const look=()=>{if(d>.05&&d<4)cat.heading=nav.turnToward(cat.heading,
        Math.atan2(player.x-cat.x,player.z-cat.z),dt*5)};
      if(cat.hop!==null){
        cat.hop+=dt;
        cat.sleep=ramp(-cat.hop/.42);
        look();
        if(cat.hop>=1.58)cat.hop=null;
        return true;
      }
      if(!nearby){if(goal)stop();return following||!!roof}
      cat.shake=Math.max(0,cat.shake-dt);
      // Match the residents' rain thresholds. Wait through brief breaks
      // instead of repeatedly leaving the shelter and turning back.
      if(!roof&&world.rain>.46){
        const cover=refuge(nav,cat);
        if(cover){
          goal=null;roof=cover.place;dryTime=idle=0;
          cat.watchingWater=false;
          motor.follow(cover.path);
        }
      }
      if(roof){
        dryTime=world.rain>.23?0:dryTime+dt;
        if(dryTime>=1.2){stop();return following}
        if(!cat.sheltered){
          cat.sleep=ramp(cat.sleep-dt/.42);
          if(cat.sleep)return true;
          if(motor.hasRoute())motor.step(dt);
          cat.sheltered=distance(cat,roof)<.08&&!motor.hasRoute();
          if(cat.sheltered){motor.halt();cat.shake=cat.damp>.06?.78:0;wet=false}
        }
        if(cat.sheltered){
          if(d<4)look();else cat.heading=nav.turnToward(cat.heading,0,dt*4);
          idle+=dt;cat.sleep=ramp((idle-9)/1.25);
        }
        return true;
      }
      if(!following)return false;
      const margin=clearance(cat),shore=clearance(player)<.62;
      if(margin<.22){wet=true;cat.damp=Math.max(cat.damp,.56)}
      if(shore||wet){
        const retreat=wet&&!shore;
        const to=drySand(retreat?cat:player);
        if(shore)to.z=Math.min(to.z,player.z-.9);
        if(!goal||distance(goal,to)>.24||margin<.22&&!motor.hasRoute()){
          goal=to;motor.follow(nav.outdoorRoute(cat,to));
        }
        cat.sleep=ramp(cat.sleep-dt/.42);idle=cooldown=0;
        if(motor.hasRoute()&&!cat.sleep)motor.step(dt);
        cat.watchingWater=!motor.hasRoute();
        if(cat.watchingWater){
          if(cat.moving)motor.halt();
          if(wet){cat.shake=.78;wet=false}
          look();
        }
        return true;
      }
      cat.watchingWater=Math.abs(player.x)<1.1&&player.z>22&&!motor.hasRoute()&&d<1.6;
      const moved=!goal||distance(goal,player)>.28;
      const settled=!moved&&!player.moving&&!motor.hasRoute()&&d>=.65&&d<1.54;
      idle=settled?idle+dt:0;
      cat.sleep=ramp(cat.sleep+(idle>10?dt/1.25:-dt/.42));
      if(cat.sleep)return true;
      // Replan by distance, not frame count. Long crossings tolerate a slower refresh.
      cooldown-=dt;
      if(cooldown<=0&&(moved||!motor.hasRoute()&&!settled)){
        goal={x:player.x,z:player.z};
        motor.follow(trail(nav,cat,goal,clearance));
        cooldown=d>23?1:d>9?.5:.18;
      }
      if(motor.hasRoute()||cat.moving)motor.step(dt);
      if(!motor.hasRoute())look();
      return true;
    }
    return {stop,play,step,seeking:()=>!!roof};
  }

  // Local metres for the same eight Blender meshes and paw solver as the bench.
  function pose(cat,seconds,calm){
    const sleep=cat.sleep||0,t=cat.hop;
    if(!sleep&&t==null&&!cat.moving&&(cat.watchingWater||cat.shake>0)){
      const u=calm||!cat.shake?0:ramp(1-cat.shake/.78),wave=Math.sin(Math.PI*u);
      const twist=u*Math.PI*7,water=Number(cat.watchingWater);
      const peek=water*(calm?.5:smooth(.5+.5*Math.cos(seconds*2.3)));
      // Head leads the shoulders, then the tail. Fold the knees with the
      // existing planted-paw solver, keeping the pads on sand or planks.
      return {x:0,z:0,y:0,heading:0,gait:0,stride:0,jump:0,leaving:false,
        lift:-.011*peek-.018*wave,lean:.052*peek+.095*wave*Math.sin(twist-.9),
        nod:.29*peek-.08+.08*wave,blink:wave,paw:.56*wave,
        roll:wave*.48*Math.sin(twist)+.12*peek,
        balance:.14*water+.24*wave,
        sweep:.45*wave*Math.sin(twist-1.8)+(calm?0:.25*water*Math.sin(seconds*3.1))};
    }
    if(!sleep&&t==null)return null;
    const s=calm?Number(sleep>.5):smooth(sleep);
    const phase=(a,b)=>t==null||calm?0:smooth((t-a)/(b-a));
    const crouch=phase(.08,.34)-phase(.34,.49),land=phase(.84,.93)-phase(.93,1.23);
    const spring=phase(.49,.58)-phase(.75,.84);
    const flight=.35,u=calm||t==null?0:ramp((t-.49)/flight);
    const y=4.905*flight*flight*u*(1-u);
    const breath=calm?0:Math.sin(seconds*2.2);
    const perk=phase(0,.17)-phase(1.11,1.58);
    return {x:0,z:0,y,heading:0,gait:0,stride:0,jump:spring,leaving:false,
      lift:(-.096+.002*breath)*s-.05*crouch-.041*land,
      lean:.011*s+.061*crouch+.05*land,
      nod:(.81+.018*breath)*s-.16-.33*perk+.17*land,
      blink:Math.max(s,phase(.83,.9)-phase(.9,1.02)),
      roll:.15*s+.28*(phase(.96,1.18)-phase(1.18,1.58)),
      balance:-.06*s+.51*perk,sweep:(.37+.04*breath)*s+.51*perk*Math.sin((t||0)*8)};
  }

  // Four reversals of the shoulders release water in alternating directions.
  // Reconstruct the short arcs from the pose clock, even after a dropped frame.
  function drops(cat,floor){
    if(!(cat.shake>0))return [];
    const beads=[],s=Math.sin(cat.heading||0),c=Math.cos(cat.heading||0);
    for(let i=0;i<4;i++){
      const age=.78-cat.shake-.12-i*.106;
      if(age<0||age>.46)continue;
      const side=i%2?-1:1,across=.084*side,along=.13-i*.058;
      beads.push({mist:true,start:1.7*i,side,s,c,age,power:.36+.09*(i%2),
        x:cat.x+across*c+along*s,y:floor+.255,z:cat.z-across*s+along*c,surface:floor});
    }
    return beads;
  }
  globalThis.IslandCatLife={create,pose,drops};
})();

;
// Local coordinates use metres. The outdoor player remains at the door during a visit.
window.IslandAdventure = (() => {
  'use strict';
  // Physical wall slots from the Blender scenes, independent of catalogue order.
  const slots={app:{reloc:-4.5,drippy:-1.5,omni:1.5,aether:4.5},web:{'reloc-web':0},data:{salary:0}};
  const ids={},displays={};
  for(const [room,wall] of Object.entries(slots)){
    ids[room]=Object.keys(wall);
    displays[room]=Object.values(wall);
  }
  function exhibitIndex(room,group){
    const name=group.split('/')[1].toLowerCase();
    return ids[room]?.findIndex(id=>room!=='app'||name.startsWith(id==='omni'?'omniflow':id))??-1;
  }
  const stops=[
    {x:-5.6,z:8.5,title:'Di jalan dermaga',clue:'Jingga bermain di padang rumput antara titik awal dan fragmen jingga.'},
    {x:-7.5,z:-6,title:'Di belakang bengkel',clue:'Susuri sisi barat Bengkel Web. Cari mainan ikan di dekat kebun.'},
    {x:7.5,z:-5.4,title:'Di jalur observatorium',clue:'Dari Bengkel Web, ikuti jalan ke arah Observatorium Data. Jingga menunggu di rumput sebelah timur bengkel.'}
  ];
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  function create(saved={},world={}){
    const album=Array.isArray(saved?.album)?Array.from(saved.album.slice(0,stops.length),p=>typeof p==='string'&&p.startsWith('data:image/jpeg;base64,')?p:''):[];
    const hunt={petted:saved?.petted===true,started:!!saved?.started||album.length>0,album,
      following:!!window.IslandCatLife&&saved?.following===true};
    const state={room:null,focus:null,x:0,z:3,heading:Math.PI,moving:false,aiming:false};
    const nav=window.IslandPlay;
    const inside=(_from,p)=>p.x>=-5.42&&p.x<=5.42&&p.z>=-1.62&&p.z<=3.55;
    const walker=nav.motion(state,{pace:2.35,acceleration:8.6,braking:11.4,turnRate:7,stride:1.5,clear:inside});
    let approach=null;
    function enter(room){
      if(!Object.hasOwn(displays,room))return false;
      walker.halt();
      Object.assign(state,{room,focus:null,x:0,z:3,heading:Math.PI,gait:0,aiming:false});
      approach=null;return true;
    }
    function leave(){walker.halt();state.room=null;state.focus=null;approach=null;}
    function walk(x,z){
      if(!state.room||!Number.isFinite(x)||!Number.isFinite(z))return;
      walker.follow([{x:clamp(x,-5.42,5.42),z:clamp(z,-1.62,3.55)}]);approach=null;
    }
    function approachDisplay(index){
      const x=displays[state.room]?.[index];
      if(x===undefined)return;
      walk(x,-1.35);approach=index;
    }
    function closest(){
      if(!state.room)return null;
      const index=displays[state.room].findIndex(x=>Math.hypot(x-state.x,-1.45-state.z)<1.65);
      return index<0?null:index;
    }
    function move(dt,dx=0,dz=0){
      if(!state.room||state.focus!==null){walker.halt();return null;}
      if(Math.hypot(dx,dz)>.035)approach=null;
      walker.step(dt,dx,dz);
      if(approach!==null&&!walker.hasRoute()){
        walker.halt();
        state.heading=nav.turnToward(state.heading,Math.PI,Math.max(0,dt)*7);
        const alignment=Math.atan2(Math.sin(Math.PI-state.heading),Math.cos(Math.PI-state.heading));
        if(Math.abs(alignment)<.015){const found=approach;approach=null;return found;}
      }
      return null;
    }

    // One cat keeps its world position between portraits. It walks from meadow to meadow,
    // pauses to watch a visitor and follows a short scent trail when nobody is nearby.
    const stageIndex=()=>Math.min(album.length,stops.length-1);
    let site=stageIndex(),clock=null,restUntil=1.9,patrolStep=0,interested=false;
    const jingga={x:stops[site].x,z:stops[site].z,heading:.37,ready:true};
    if(hunt.following&&saved.trail&&nav.walkable(saved.trail.x,saved.trail.z)){
      const {x,z,heading}=saved.trail;
      jingga.x=x;jingga.z=z;
      if(Number.isFinite(heading))jingga.heading=heading;
    }
    const paws=nav.motion(jingga,{pace:1.60,acceleration:3.5,braking:5,turnRate:5.3,stride:.50});
    const scents=[[.71,.29],[-.36,.59],[-.64,-.35],[.29,-.62]];
    const fish=stops.map(spot=>({x:spot.x+.7,z:spot.z+.18,y:0,roll:0,yaw:0}));
    let rolling=null,playing=null,caught=false;
    function approachPoint(point){
      const path=nav.outdoorRoute(jingga,point);
      if(path.length)paws.follow(path);
      return path.length>0;
    }
    function toy(time,index=site){
      const item=fish[index];
      if(!rolling||rolling.site!==index)return {...item};
      const t=clamp((time-rolling.start)/.85,0,1),ease=1-(1-t)**2;
      return {...item,x:rolling.from.x+(item.x-rolling.from.x)*ease,z:rolling.from.z+(item.z-rolling.from.z)*ease,
        y:.065*Math.abs(Math.sin(t*2*Math.PI))*(1-t),roll:.55*Math.sin(t*4*Math.PI)*(1-t)};
    }
    function canRoll(visitor){
      return !!visitor&&!state.room&&!state.aiming&&jingga.ready&&!playing&&jingga.hop==null&&
        Math.hypot(visitor.x-fish[site].x,visitor.z-fish[site].z)<=1.6&&
        Math.hypot(jingga.x-fish[site].x,jingga.z-fish[site].z)<6;
    }
    function rollToy(visitor,time){
      if(!canRoll(visitor))return false;
      const from={...fish[site]},dx=from.x-visitor.x,dz=from.z-visitor.z;
      const direction=Math.hypot(dx,dz)>.1?Math.atan2(dx,dz):visitor.heading||0;
      // Check the whole roll, including the space for the cat to catch up.
      for(const turn of [0,.6,-.6,1.2,-1.2,Math.PI]){
        const angle=direction+turn,x=Math.sin(angle),z=Math.cos(angle);
        let reach=0;
        for(let step=1;step<=12;step++){
          const d=step*.18;
          if(!nav.walkable(from.x+d*x,from.z+d*z))break;
          if(Math.hypot(from.x+d*x-stops[site].x,from.z+d*z-stops[site].z)>4.4)break;
          reach=d;
        }
        if(reach<.9)continue;
        const end={x:from.x+x*reach,z:from.z+z*reach};
        const dist=Math.hypot(end.x-jingga.x,end.z-jingga.z);
        if(dist<.45)continue;
        const stand={x:end.x-(end.x-jingga.x)/dist*.21,z:end.z-(end.z-jingga.z)/dist*.21};
        if(!approachPoint(stand))continue;
        life?.stop();
        Object.assign(fish[site],end,{yaw:angle-Math.PI/2});
        rolling={site,from,start:time};playing='chase';interested=false;caught=false;
        return true;
      }
      return false;
    }
    function canCall(visitor){
      if(!visitor||state.room||state.aiming||!jingga.ready||playing||hunt.following||jingga.hop!=null)return false;
      const distance=Math.hypot(visitor.x-jingga.x,visitor.z-jingga.z);
      return distance>2.55&&distance<=6;
    }
    function callCat(visitor,time){
      if(!canCall(visitor))return false;
      const dx=visitor.x-jingga.x,dz=visitor.z-jingga.z,distance=Math.hypot(dx,dz);
      if(!approachPoint({x:visitor.x-dx/distance*.95,z:visitor.z-dz/distance*.95}))return false;
      life?.stop();
      playing='approach';restUntil=time+2;return true;
    }
    function meetAtPier(position,time){
      life?.stop();paws.halt();
      Object.assign(jingga,position,{speed:0,moving:false,ready:true});
      clock=time;restUntil=time+3;
    }
    // Keep one cat in the world. Run to the end of a bench on real paths,
    // then hand off to the short, local jump animation only at that point.
    const trot=nav.motion(jingga,{pace:3.76,acceleration:5,braking:7,turnRate:6,stride:.83});
    const life=window.IslandCatLife?.create(nav,jingga,trot,world);
    let companion=null;
    function rememberWalk(){
      if(!hunt.following)return;
      const trail=hunt.trail??={};
      trail.x=jingga.x;trail.z=jingga.z;trail.heading=jingga.heading;
    }
    rememberWalk();
    function followCat(visitor,time){
      if(!life||state.room||state.aiming||!visitor||!nav.walkable(visitor.x,visitor.z)||!Number.isFinite(time))return false;
      if(!hunt.following&&!companion){
        paws.halt();life.stop();playing=null;rolling=null;caught=false;interested=false;
        jingga.nuzzle=0;jingga.ready=true;clock=time;
      }
      hunt.following=true;rememberWalk();return true;
    }
    function returnToMeadow(time){
      paws.halt();life.stop();playing=null;rolling=null;caught=false;interested=false;
      jingga.nuzzle=0;jingga.ready=false;clock=time;restUntil=time;
      trot.follow(nav.outdoorRoute(jingga,stops[stageIndex()]));
    }
    function releaseCat(time){
      if(!hunt.following||!Number.isFinite(time))return false;
      hunt.following=false;delete hunt.trail;
      if(!companion)returnToMeadow(time);
      return true;
    }
    function canPlayCat(visitor){
      return !!life&&!!visitor&&!state.room&&!state.aiming&&jingga.ready&&!playing&&jingga.hop==null&&
        Math.hypot(visitor.x-jingga.x,visitor.z-jingga.z)<=2.55;
    }
    function playCat(visitor,time){
      if(!Number.isFinite(time)||!canPlayCat(visitor)||!life.play())return false;
      paws.halt();restUntil=time+2.5;clock=time;return true;
    }
    function visitBench(dest,time){
      if(companion===dest)return true;
      const path=nav.outdoorRoute(jingga,dest);
      if(!path.length&&Math.hypot(dest.x-jingga.x,dest.z-jingga.z)>.02)return false;
      paws.halt();life?.stop();playing=null;rolling=null;interested=false;caught=false;
      companion=dest;clock=time;jingga.nuzzle=0;jingga.ready=false;
      trot.follow(path);return true;
    }
    function atBench(){return !!companion&&!trot.hasRoute()}
    function petAtBench(time){
      if(!atBench()||!Number.isFinite(time)||time-lastPet<1.55)return false;
      lastPet=time;hunt.petted=true;return true;
    }
    function leaveBench(time,jumped=false){
      if(!companion)return;
      if(jumped)jingga.heading=-companion.heading;
      trot.halt();companion=null;clock=time;restUntil=time+.5;
      jingga.ready=hunt.following;
    }
    function takeCatch(){const result=caught;caught=false;return result}
    function cat(time,visitor){
      const dt=clock===null?0:clamp(time-clock,0,.12);
      clock=time;
      if(companion){
        if(dt>0){
          trot.step(dt);
          if(atBench())jingga.heading=nav.turnToward(jingga.heading,companion.heading,dt*6);
        }
        rememberWalk();return {...jingga};
      }
      const wanted=stageIndex(),spot=stops[wanted];
      if(site!==wanted){
        site=wanted;jingga.ready=false;interested=false;restUntil=time+.55;
        playing=null;rolling=null;caught=false;jingga.nuzzle=0;
        paws.halt();
      }
      if(dt===0||state.aiming)return {...jingga};
      if(rolling&&time>=rolling.start+.85)rolling=null;
      if(playing){
        if(playing==='paw'){
          const t=clamp(1-(restUntil-time)/1.05,0,1);
          jingga.nuzzle=Math.sin(t*Math.PI);
          if(t>=1){playing=null;jingga.nuzzle=0;restUntil=time+2.5}
        }else{
          paws.step(dt);
          if(!paws.hasRoute()){
            if(playing==='chase'){
              const item=fish[site];jingga.heading=Math.atan2(item.x-jingga.x,item.z-jingga.z);
              playing='paw';restUntil=time+1.05;caught=true;
            }else{playing=null;interested=true;restUntil=time+2}
          }
        }
        return {...jingga};
      }
      const seeking=life?.seeking();
      const roaming=jingga.ready&&(!hunt.started||album.length===stops.length);
      if(life?.step(dt,state.room?null:visitor,hunt.following,roaming)){
        rememberWalk();return {...jingga};
      }
      if(seeking)returnToMeadow(time);
      if(!jingga.ready){
        const motor=trot.hasRoute()?trot:paws;
        if(time>=restUntil&&!motor.hasRoute())approachPoint(spot);
        motor.step(dt);
        if(!motor.hasRoute()&&Math.hypot(jingga.x-spot.x,jingga.z-spot.z)<.12){
          jingga.ready=true;restUntil=time+1.2;
        }
        return {...jingga};
      }
      const vx=(visitor?.x??Infinity)-jingga.x,vz=(visitor?.z??Infinity)-jingga.z;
      const near=Math.hypot(vx,vz);
      if(near<2.8&&!state.room){
        if(!interested){
          paws.halt();interested=true;
          const reach=Math.min(.65,Math.max(0,near-1.55));
          if(reach>.12){
            const towards={x:jingga.x+vx/near*reach,z:jingga.z+vz/near*reach};
            if(Math.hypot(towards.x-spot.x,towards.z-spot.z)<1.4)approachPoint(towards);
          }
        }
        paws.step(dt);
        if(!paws.hasRoute()&&near>.05)jingga.heading=nav.turnToward(jingga.heading,Math.atan2(vx,vz),dt*3.9);
        restUntil=time+1.8;
      }else{
        interested=false;
        if(!paws.hasRoute()&&time>=restUntil){
          const [x,z]=scents[patrolStep++%scents.length];
          approachPoint({x:spot.x+x,z:spot.z+z});restUntil=time+3.4+(patrolStep%3)*.55;
        }
        paws.step(dt);
      }
      return {...jingga};
    }
    function start(){
      hunt.started=true;
      if(!hunt.following&&album.length<stops.length&&life?.seeking())returnToMeadow(clock);
    }
    let lastPet=-Infinity;
    function pet(time){
      if(!state.aiming||!Number.isFinite(time)||time-lastPet<.72)return false;
      lastPet=time;hunt.petted=true;return true;
    }
    function beginPhoto(player,time,visit=false){
      if(state.room||!hunt.started||(!visit&&album.length===stops.length))return false;
      const p=cat(time,player);if(!p.ready||site!==stageIndex()||Math.hypot(player.x-p.x,player.z-p.z)>2.6)return false;
      if(hunt.following&&album.length<stops.length)return false;
      life?.stop();paws.halt();state.aiming=true;return true;
    }
    function meter(seconds,reduced=false){return reduced?.5:.5+.47*Math.sin(seconds*2.65);}
    function shoot(value,image){
      if(!state.aiming||album.length>=stops.length||!Number.isFinite(value)||value<.3||value>.7)return false;
      if(typeof image!=='string'||!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(image))return false;
      album.push(image);state.aiming=false;return true;
    }
    return {state,hunt,followCat,releaseCat,canPlayCat,playCat,visitBench,atBench,leaveBench,petAtBench,enter,leave,walk,approachDisplay,closest,move,cat,meetAtPier,canCall,callCat,canRoll,rollToy,toy,takeCatch,start,beginPhoto,pet,meter,shoot};
  }
  return {create,displays,ids,exhibitIndex,stops};
})();

;
/* Navigation and local mission state for Pulau Karya. Coordinates are in metres. */
window.IslandPlay = (() => {
  'use strict';
  const stations = {
    app: {
      name:'Dermaga Aplikasi', shard:{x:-8,z:7}, door:{x:-13,z:4.6},
      bounds:[-16.6,-9.4,-1.3,3.1], color:'jingga'
    },
    web: {
      name:'Bengkel Web', shard:{x:0,z:-2.8}, door:{x:1,z:-6.4},
      bounds:[-2.8,4.8,-12.6,-7.8], color:'ungu'
    },
    data: {
      name:'Observatorium Data', shard:{x:8,z:7}, door:{x:13,z:4.6},
      bounds:[10.1,15.9,-1.9,3.1], color:'pirus'
    }
  };
  const ids = Object.keys(stations);
  const blocks = ids.map(id => stations[id].bounds);
  // Small collision footprints follow the trunks and furniture in the Blender map.
  const trunks = [[-18,-5],[-18.7,6.6],[-15,11.3],[-10,-11.4],[-7,-13.4],[-5.4,13.9],[5.3,13.7],[18.6,6.1],[17.65,-5.15],[10.8,-12],[4,-14.6],[-19.6,-1.9],[-11.6,-11],[-5,-12.4],[8.3,-11.5],[18.1,-3.1],[16.55,8.9],[-17.3,9]];
  for(const [x,z] of trunks)blocks.push([x-.29,x+.29,z-.29,z+.29]);
  for(const {x,z} of ISLAND_MAP.benches)blocks.push([x-1.10,x+1.10,z-.32,z+.32]);
  const fenceEnds=[[-17.6,-3.2,-12.6,-4.2],[-10.7,-3.7,-9.25,-2.45],[10.1,-3.8,14.8,-4.46],[17.28,6.85,18.45,3.88],[-8.3,11.7,-5.4,12.2],[7.4,11.1,10.65,10.55]];
  for(const [x,z,u,v] of fenceEnds){
    const n=Math.ceil(Math.hypot(u-x,v-z)/.65);
    for(let i=0;i<n;i++){
      const ax=x+(u-x)*i/n,az=z+(v-z)*i/n,bx=x+(u-x)*(i+1)/n,bz=z+(v-z)*(i+1)/n;
      blocks.push([Math.min(ax,bx)-.08,Math.max(ax,bx)+.08,Math.min(az,bz)-.08,Math.max(az,bz)+.08]);
    }
  }
  blocks.push([-43.4,-40.6,-5.4,-2.6],[-38.15,-35.85,4.9,6.74],[-2.72,2.72,-38.5,-35.65],
    [35.45,38.55,-4.75,-3.36],[35.96,38.04,-3.285,-1.97],[44.02,46.04,2.0,4.12]);
  const grove=[[-49,-1],[-47.6,-6.4],[-46.4,5.5],[-42.9,8],[-34.4,-6.3],[-31.5,-3.4],[-11,-38],[-8.3,-41],[6.6,-41.3],[10.7,-38.7],[19.85,-37.95],[-10.8,-31.1],[31,-3.9],[34.1,6.8],[38.5,8.1],[46.7,-6],[49.8,-2.1],[47.5,6.7]];
  for(const [x,z] of grove)blocks.push([x-.30,x+.30,z-.30,z+.30]);
  for(const [x,z] of [[-6.2,-38.9],[-4.75,-38.9],[4.75,-39.1],[6.2,-39.1]])blocks.push([x-.47,x+.47,z-1.9,z+1.9]);
  blocks.push([-39.63,-34.37,2.72,5.69]);
  const layout=globalThis.ISLAND_MAP;
  const [homeX,homeZ]=layout.home.center;
  // Furniture stays outside the central aisle, even on a fully furnished deck.
  for(const [a,b,c,d] of [[-2.55,2.55,-2.04,-1.15],[-2.55,-1.4,-1.15,2.1],[1.4,2.55,-1.15,2.1],
    [-1.4,-1.21,2,2.12],[1.21,1.4,2,2.12]]){
    blocks.push([homeX+a,homeX+b,homeZ+c,homeZ+d]);
  }
  const [rackX,rackZ]=layout.beach.rack;
  blocks.push([rackX-1.6,rackX+1.6,rackZ-.4,rackZ+.4]);
  for(const [x,z] of Object.values(layout.samples.stands))blocks.push([x-.30,x+.30,z-.23,z+.23]);
  for(const [,x,z,size] of layout.bananas)blocks.push([x-.11*size,x+.11*size,z-.11*size,z+.11*size]);
  for(const [x,z,size] of layout.woods)blocks.push([x-.24*size,x+.24*size,z-.24*size,z+.24*size]);
  for(const side of [-1,1]){
    const x=side*1.48;blocks.push([x-.615,x+.615,10.205,11.395]);
    const pole=side*1.94;blocks.push([pole-.05,pole+.05,11.6,11.7]);
  }
  blocks.push([10.5,13.5,26.43,27.96]);
  // Coffee terrace to the east of the south landing.
  blocks.push([1.21,4.67,12.45,14.91]);
  for(const x of [-1.05,1.05])for(const z of [16.1,18.6,21.7,23.75])
    blocks.push([x-.14,x+.14,z-.14,z+.14]);
  blocks.push([-28.79,-28.20,2.04,3.36]); // Stone shoulders of the subak gate.
  blocks.push([-27.03,-26.35,4.23,4.87],[-26.91,-26.12,3.15,3.80]);
  const decks=[[-.78,.78,14.5,23.98],[-28.2,-19.4,-1.05,1.05],[19.4,28.2,-1.05,1.05],[-1.05,1.05,-26.4,-14.7]];
  const sand=[-29.4,-27.9,10.8,layout.beach.edge[1]];
  const crossings=[...decks,sand];
  const spawn = {x:0,z:8};
  const radius = .34;
  const reach = 1.85;
  const grid = .7;
  const directions = [[0,1],[0,-1],[1,0],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]];
  const finite = Number.isFinite;
  const distance = (a,b) => Math.hypot(a.x-b.x,a.z-b.z);
  function insideBox(x,z,box,padding=0) {
    return x > box[0]-padding && x < box[1]+padding &&
           z > box[2]-padding && z < box[3]+padding;
  }
  // Raster-free collision. The same outlines drive the Blender mesh and all
  // route queries. Local bins keep the usual steering step to a handful of edges.
  const cellSize=6, cell=n=>Math.floor(n/cellSize);
  const cellId=(cx,cz)=>cx+256*cz;
  const detail=new Map();
  function indexFeature(feature,x0,z0,x1,z1){
    for(let row=cell(z0);row<=cell(z1);row++)for(let col=cell(x0);col<=cell(x1);col++){
      const id=cellId(col,row);
      if(!detail.has(id))detail.set(id,[]);
      detail.get(id).push(feature);
    }
  }
  function indexRing(points){
    const xs=points.map(p=>p[0]),zs=points.map(p=>p[1]);
    const bounds=[Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs)],rows=new Map();
    for(let i=0;i<points.length;i++){
      const [x,z]=points[i],[u,v]=points[(i+1)%points.length],edge={x,z,dx:u-x,dz:v-z};
      indexFeature(edge,Math.min(x,u),Math.min(z,v),Math.max(x,u),Math.max(z,v));
      for(let row=cell(Math.min(z,v));row<=cell(Math.max(z,v));row++){
        if(!rows.has(row))rows.set(row,[]);
        rows.get(row).push(edge);
      }
    }
    return {bounds,rows};
  }
  function contains(ring,x,z){
    if(!insideBox(x,z,ring.bounds))return false;
    let inside=false;
    for(const e of ring.rows.get(cell(z))||[]){
      if((e.z>z)!==(e.z+e.dz>z)&&x<e.x+(z-e.z)*e.dx/e.dz)inside=!inside;
    }
    return inside;
  }
  // Offset the outer walking edge inward to keep the explorer's feet on land.
  const mainland=indexRing(layout.coast.map(([x,z],i,points)=>{
    const a=points[(i+points.length-1)%points.length],b=points[(i+1)%points.length];
    const dx=b[0]-a[0],dz=b[1]-a[1],s=radius/Math.hypot(dx,dz);
    return [x-dz*s,z+dx*s];
  }));
  const waters=layout.rivers.map(({path,width})=>{
    const left=[],right=[];
    for(let i=0;i<path.length;i++){
      const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];
      const dx=b[0]-a[0],dz=b[1]-a[1],s=(width+.15)/Math.hypot(dx,dz);
      const [x,z]=path[i];left.push([x-dz*s,z+dx*s]);right.push([x+dz*s,z-dx*s]);
    }
    return indexRing(left.concat(right.reverse()));
  });
  const [lakeX,lakeZ,lakeRX,lakeRZ]=layout.lake;
  waters.push(indexRing(Array.from({length:32},(_,i)=>{
    const t=Math.PI*2*i/32;
    return [lakeX+(lakeRX*1.03+.14)*Math.cos(t)*(1+.075*Math.sin(t*3+2)),
            lakeZ+(lakeRZ*1.03+.14)*Math.sin(t)*(1+.09*Math.cos(t*4+2))];
  })));
  // Follow the three Blender shoreline segments. Leave a lip before the
  // swim trigger, so running along the beach never starts a sea activity.
  const beachLine=[[-35.4,10.12],[-31,11],[-27,12],[-24.9,12]];
  const waterEdge=beachLine.map(([x,z])=>[x,Math.min(15.49,z+3.9)]);
  const strand=indexRing(beachLine.map(([x,z])=>[x,z-.65]).concat(waterEdge.slice().reverse()));
  function slideAlongShore(from,x,z){
    // Use the same piecewise limit as collision and keep a small tolerance
    // inside it. An outward stick angle can still walk along the waterline.
    if(Math.abs(x-from.x)<1e-5||!onSand(from.x,from.z))return null;
    if(Math.abs(z-from.z)>Math.abs(x-from.x)*.75)return null;
    for(let i=1;i<waterEdge.length;i++){
      const [a,b]=waterEdge[i-1],[c,d]=waterEdge[i];
      if(x<a||x>c)continue;
      const limit=b+(d-b)*(x-a)/(c-a)-.001;
      if(z<limit)return null;
      if(from.z>limit+.05)return {x:from.x,z:from.z-Math.abs(x-from.x)};
      return {x,z:limit};
    }
    return null;
  }
  for(const [x,u,z,v] of crossings)indexRing([[x,z],[u,z],[u,v],[x,v]]);
  for(const b of blocks){
    const inflated=[b[0]-radius,b[1]+radius,b[2]-radius,b[3]+radius];
    indexFeature({box:inflated},inflated[0],inflated[2],inflated[1],inflated[3]);
  }
  // The round cairn and narrow mooring post leave room along the switchback and bank.
  for(const [x,z,propRadius] of [[30.85,-24.66,.45],[12.18,-33.72,.07],...(globalThis.IslandSummit?.blocks||[])]){
    const r=propRadius+radius;
    indexFeature({x,z,radiusSquared:r*r},x-r,z-r,x+r,z+r);
  }
  function insideDisc(x,z,disc){
    return (x-disc.x)**2+(z-disc.z)**2<disc.radiusSquared;
  }
  function onLand(x,z){
    if(!finite(x)||!finite(z))return false;
    if(crossings.some(([ax,bx,az,bz])=>x>=ax&&x<=bx&&z>=az&&z<=bz))return true;
    return (contains(strand,x,z)||contains(mainland,x,z))&&!waters.some(r=>contains(r,x,z));
  }
  function walkable(x,z){
    if(!onLand(x,z))return false;
    const local=detail.get(cellId(cell(x),cell(z)));
    return !local?.some(f=>f.box?insideBox(x,z,f.box):f.radiusSquared&&insideDisc(x,z,f));
  }
  function hitsBox(a,dx,dz,b){
    let lo=0,hi=1;
    if(Math.abs(dx)<1e-9){if(a.x<=b[0]||a.x>=b[1])return false;}
    else{
      const u=(b[0]-a.x)/dx,v=(b[1]-a.x)/dx;
      lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v));
    }
    if(Math.abs(dz)<1e-9){if(a.z<=b[2]||a.z>=b[3])return false;}
    else{
      const u=(b[2]-a.z)/dz,v=(b[3]-a.z)/dz;
      lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v));
    }
    return lo<hi;
  }
  function clearSegment(a,b){
    if(!walkable(b.x,b.z))return false;
    const dx=b.x-a.x,dz=b.z-a.z;
    const ax=cell(a.x),az=cell(a.z),bx=cell(b.x),bz=cell(b.z);
    let nearby;
    if(ax===bx&&az===bz)nearby=detail.get(cellId(ax,az));
    else{
      nearby=new Set();
      for(let z=Math.min(az,bz);z<=Math.max(az,bz);z++){
        for(let x=Math.min(ax,bx);x<=Math.max(ax,bx);x++){
          const bin=detail.get(cellId(x,z));
          if(bin)for(const f of bin)nearby.add(f);
        }
      }
    }
    if(!nearby)return true;
    // Split precisely where the path crosses a shore or a bridge edge, so a
    // shortcut cannot clip even a small inlet between two dry endpoints.
    const cuts=[];
    const lengthSquared=dx*dx+dz*dz;
    for(const f of nearby){
      if(f.box){if(hitsBox(a,dx,dz,f.box))return false;continue;}
      if(f.radiusSquared){
        const t=lengthSquared?Math.min(1,Math.max(0,((f.x-a.x)*dx+(f.z-a.z)*dz)/lengthSquared)):0;
        if(insideDisc(a.x+t*dx,a.z+t*dz,f))return false;
        continue;
      }
      const det=dx*f.dz-dz*f.dx;
      if(Math.abs(det)<1e-10)continue;
      const x=f.x-a.x,z=f.z-a.z;
      const t=(x*f.dz-z*f.dx)/det,u=(x*dz-z*dx)/det;
      if(t>0&&t<1&&u>=0&&u<=1)cuts.push(t);
    }
    if(!cuts.length)return true;
    cuts.push(1);cuts.sort((u,v)=>u-v);
    let prev=0;
    for(const t of cuts){
      if(t-prev<1e-9)continue;
      const middle=(prev+t)*.5;
      if(!onLand(a.x+dx*middle,a.z+dz*middle))return false;
      prev=t;
    }
    return true;
  }
  function nearestGrid(point) {
    const cx=Math.round(point.x/grid),cz=Math.round(point.z/grid);
    const candidates=[];
    for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
      const x=cx+dx,z=cz+dz,world={x:x*grid,z:z*grid};
      if(walkable(world.x,world.z)&&clearSegment(point,world))
        candidates.push({x,z,distance:distance(point,world)});
    }
    return candidates.sort((a,b)=>a.distance-b.distance)[0];
  }
  // The mesh and obstacles stay fixed. Reuse validated grid edges across
  // trips, while the visitor's exact start and destination remain continuous.
  const gridKey=(x,z)=>x+512*z;
  const testedEdges=new Map(),openEdges=new Map();
  function gridPass(x,z,k){
    const id=gridKey(x,z),mask=1<<k;
    if((testedEdges.get(id)||0)&mask)return Boolean((openEdges.get(id)||0)&mask);
    const [dx,dz]=directions[k],nx=x+dx,nz=z+dz;
    const pass=clearSegment({x:x*grid,z:z*grid},{x:nx*grid,z:nz*grid});
    testedEdges.set(id,(testedEdges.get(id)||0)|mask);
    if(pass)openEdges.set(id,(openEdges.get(id)||0)|mask);
    return pass;
  }
  function pathTo(start,goal) {
    if(clearSegment(start,goal))return [goal];
    const first=nearestGrid(start),last=nearestGrid(goal);
    if(!first||!last)return [];
    const key=gridKey;
    const scores=new Map(), parents=new Map();
    const estimate=(x,z)=>{
      const dx=Math.abs(x-last.x),dz=Math.abs(z-last.z);
      return Math.max(dx,dz)+(Math.SQRT2-1)*Math.min(dx,dz);
    };
    const queue=[{x:first.x,z:first.z,score:0,total:estimate(first.x,first.z)}];
    scores.set(key(first.x,first.z),0);
    while(queue.length) {
      let best=0;
      for(let i=1;i<queue.length;i++)if(queue[i].total<queue[best].total)best=i;
      const p=queue[best];
      queue[best]=queue[queue.length-1];queue.pop();
      const from=key(p.x,p.z);
      if(p.score>scores.get(from))continue;
      if(p.x===last.x&&p.z===last.z) {
        const points=[goal];
        let node=p;
        while(node) {
          points.push({x:node.x*grid,z:node.z*grid});
          node=parents.get(key(node.x,node.z));
        }
        points.reverse();
        const smooth=[];
        let current=start;
        for(let i=0;i<points.length;) {
          let far=i;
          while(far+1<points.length&&clearSegment(current,points[far+1]))far++;
          if(distance(current,points[far])>.001)smooth.push(points[far]);
          current=points[far];i=far+1;
        }
        return smooth;
      }
      for(let k=0;k<directions.length;k++) {
        const [dx,dz]=directions[k];
        const x=p.x+dx,z=p.z+dz,score=p.score+Math.hypot(dx,dz),id=key(x,z);
        if(score >= (scores.get(id)??Infinity))continue;
        if(!gridPass(p.x,p.z,k))continue;
        scores.set(id,score);parents.set(id,p);
        queue.push({x,z,score,total:score+estimate(x,z)});
      }
    }
    return [];
  }
  function turnToward(current,target,maxTurn) {
    const delta=Math.atan2(Math.sin(target-current),Math.cos(target-current));
    return current+Math.max(-maxTurn,Math.min(maxTurn,delta));
  }
  function roundCorners(start,route) {
    const result=[];
    let previous=start;
    for(let i=0;i<route.length-1;i++){
      const p=route[i],next=route[i+1],before=distance(previous,p),after=distance(p,next);
      if(before<.12||after<.12){result.push(p);previous=p;continue;}
      const cut=Math.min(.72,before*.36,after*.36);
      const a={x:p.x+(previous.x-p.x)*cut/before,z:p.z+(previous.z-p.z)*cut/before};
      const b={x:p.x+(next.x-p.x)*cut/after,z:p.z+(next.z-p.z)*cut/after};
      const curve=[a];
      for(const t of [.25,.5,.75,1]){
        const u=1-t;
        curve.push({x:u*u*a.x+2*u*t*p.x+t*t*b.x,z:u*u*a.z+2*u*t*p.z+t*t*b.z});
      }
      if(curve.every((k,j)=>clearSegment(j?curve[j-1]:previous,k))){result.push(...curve);previous=b;}
      else{result.push(p);previous=p;}
    }
    if(route.length)result.push(route[route.length-1]);
    return result;
  }
  function outdoorRoute(from,to) {
    if(!walkable(to.x,to.z))return [];
    return roundCorners(from,pathTo(from,to));
  }
  function groundSlope(x,z,ux,uz){
    if(onSand(x,z))return (sandHeight(x+.02*ux,z+.02*uz)-sandHeight(x,z))/.02;
    let slope=0;
    for(const [cx,cz,rx,rz,peak] of layout.hills){
      const nx=(x-cx)/rx,nz=(z-cz)/rz,d2=nx*nx+nz*nz;
      if(d2<1)slope-=6*peak*(1-Math.sqrt(d2))*(nx*ux/rx+nz*uz/rz);
    }
    return slope;
  }
  // The path follower and the analog stick share the same pace, steering and stride.
  function motion(state,{pace=3.25,acceleration=10,braking=14,turnRate=7.7,stride=1.75,clear=clearSegment,getTide=()=>0}={}) {
    let route=[],remainingDistance=0,vx=0,vz=0;
    Object.assign(state,{moving:false,speed:0,gait:0});
    function discardPath(){route=[];remainingDistance=0;}
    function halt(){
      discardPath();vx=vz=0;state.speed=0;state.moving=false;
    }
    function follow(points){
      route=[];remainingDistance=0;let previous=state;
      for(const point of points){
        const length=distance(previous,point);
        if(length>1e-7){route.push(point);remainingDistance+=length;previous=point;}
      }
      if(!route.length)halt();
    }
    function step(dt,dx=0,dz=0){
      if(!finite(dt)||dt<=0)return;
      if(!finite(dx)||!finite(dz)){dx=dz=0;}
      dt=Math.min(.12,dt);
      const magnitude=Math.hypot(dx,dz);
      if(magnitude>.035)discardPath();
      const count=Math.ceil(dt*60),slice=dt/count;
      let traveled=0;
      for(let i=0;i<count;i++){
        const lastX=state.x,lastZ=state.z;
        const ux=route.length?route[0].x-lastX:dx,uz=route.length?route[0].z-lastZ:dz;
        const headingLength=Math.hypot(ux,uz);
        const grade=clear===clearSegment&&headingLength>.001?groundSlope(lastX,lastZ,ux/headingLength,uz/headingLength):0;
        // Speed is measured along the surface. A climb shortens the horizontal
        // stride, and steep downhills ask for a little more care on the descent.
        const surfaceFactor=Math.hypot(1,grade);
        const depth=clear===clearSegment&&onSand(lastX,lastZ)?-1.85+getTide()-sandHeight(lastX,lastZ):0;
        const drag=1-.34*Math.min(1,Math.max(0,depth/.66));
        const localPace=pace*drag/(surfaceFactor*(1+.36*Math.max(0,grade)+.17*Math.max(0,-grade-.32)));
        if(route.length){
          const targetSpeed=Math.min(localPace,Math.sqrt(2*braking*remainingDistance));
          const previousSpeed=Math.hypot(vx,vz);
          const speed=previousSpeed+Math.max(-braking*slice,Math.min(acceleration*slice,targetSpeed-previousSpeed));
          let budget=(speed+previousSpeed)*.5*slice;
          while(route.length&&budget>0){
            const next=route[0],length=distance(state,next);
            if(length<1e-7){route.shift();continue;}
            const stepLength=Math.min(length,budget),t=stepLength/length;
            vx=(next.x-state.x)/length*speed;vz=(next.z-state.z)/length*speed;
            state.x+=(next.x-state.x)*t;state.z+=(next.z-state.z)*t;
            budget-=stepLength;remainingDistance=Math.max(0,remainingDistance-stepLength);
            if(stepLength>=length){state.x=next.x;state.z=next.z;route.shift();}
          }
          if(!route.length){vx=vz=0;remainingDistance=0;}
        }else{
          const power=magnitude>.035?localPace/Math.max(1,magnitude):0;
          const changeX=dx*power-vx,changeZ=dz*power-vz;
          const dv=Math.hypot(changeX,changeZ),limit=(power?acceleration:braking)*slice;
          const t=dv?Math.min(1,limit/dv):0;
          const oldVX=vx,oldVZ=vz;vx+=changeX*t;vz+=changeZ*t;
          const x=state.x+(vx+oldVX)*.5*slice,z=state.z+(vz+oldVZ)*.5*slice;
          const slide=clear===clearSegment&&lastZ>13.8&&slideAlongShore(state,x,z);
          if(slide&&clear(state,slide)){
            state.x=slide.x;state.z=slide.z;vz=0;
          }else if(clear(state,{x,z})){state.x=x;state.z=z;}
          else{
            if(clear(state,{x,z:state.z}))state.x=x;else vx=0;
            if(clear(state,{x:state.x,z}))state.z=z;else vz=0;
          }
        }
        const sx=state.x-lastX,sz=state.z-lastZ,d=Math.hypot(sx,sz);
        if(d>1e-7){
          state.heading=turnToward(state.heading,Math.atan2(sx,sz),turnRate*slice);
          traveled+=d*surfaceFactor;
        }
      }
      state.gait=(state.gait+traveled*2*Math.PI/stride)%(Math.PI*2);
      state.speed=traveled/dt;state.moving=state.speed>.012;
    }
    return {step,follow,halt,hasRoute:()=>route.length>0,distanceLeft:()=>remainingDistance,routeAhead:()=>route.slice()};
  }
  function safePoint({x,z,heading}){
    if(walkable(x,z))return {x,z};
    // A room or tree footprint may have grown since the last visit. Search
    // outward from the old position before falling back to the pier path.
    if(![x,z,heading].every(finite)||Math.abs(x)>80||Math.abs(z)>80)return spawn;
    for(let ring=1;ring<=24;ring++){
      const count=ring*6;
      for(let n=0;n<count;n++){
        const angle=n*2*Math.PI/count;
        const a=x+Math.sin(angle)*ring*.2,b=z+Math.cos(angle)*ring*.2;
        if(walkable(a,b))return {x:a,z:b};
      }
    }
    return spawn;
  }
  function create({initial={},onChange=()=>{},onEvent=()=>{},getTide}={}) {
    initial=initial||{};
    const done=ids.filter(id=>Array.isArray(initial.done)&&initial.done.includes(id));
    const savedPoint=safePoint(initial);
    const state={
      x:savedPoint.x,z:savedPoint.z,heading:finite(initial.heading)?initial.heading:Math.PI,
      moving:false,carried:ids.includes(initial.carried)&&!done.includes(initial.carried)?initial.carried:null,done
    };
    const motor=motion(state,{getTide});
    function snapshot() {
      return {x:state.x,z:state.z,heading:state.heading,carried:state.carried,done:[...state.done]};
    }
    function cancelRoute(){motor.halt();}
    function restartTravel() {
      motor.halt();Object.assign(state,spawn,{heading:Math.PI,gait:0});
      onChange(snapshot());
    }
    function walkTo(x,z) {
      if(!onLand(x,z))return false;
      const building=ids.find(id=>insideBox(x,z,stations[id].bounds,radius));
      const goal=building?stations[building].door:{x,z};
      const found=outdoorRoute(state,goal);
      if(!found.length)return false;
      motor.follow(found);return true;
    }
    function hike(points){
      if(!points.length)return false;
      const path=[];
      let from=state;
      for(const [x,z] of points){
        if(!Number.isFinite(x)||!Number.isFinite(z)||!walkable(x,z))return false;
        if(Math.hypot(x-from.x,z-from.z)<.001)continue;
        const section=outdoorRoute(from,{x,z});
        if(!section.length)return false;
        path.push(...section);from={x,z};
      }
      motor.follow(path);return true;
    }
    function move(dt,dx=0,dz=0) {
      const moving=state.moving;
      motor.step(dt,dx,dz);
      if(moving&&!state.moving)onChange(snapshot());
    }
    function target() {
      const nearby=[];
      function offer(type,id,point,label,message){
        const d=distance(state,point);
        if(d<=reach)nearby.push({type,id,x:point.x,z:point.z,label,message,d});
      }
      for(const id of ids) {
        const place=stations[id];
        if(!state.done.includes(id)&&state.carried!==id) {
          if(!state.carried)offer('collect',id,place.shard,'Ambil fragmen','Fragmen '+place.color+' ditemukan. Antar ke '+place.name+'.');
          else offer('hint',id,place.shard,'Periksa fragmen','Antarkan fragmen yang kamu bawa ke '+stations[state.carried].name+' dulu.');
        }
        if(state.carried===id)offer('deliver',id,place.door,'Serahkan fragmen','Stempel '+place.name+' masuk ke paspormu.');
        else if(state.done.includes(id))offer('inspect',id,place.door,'Lihat galeri','Koleksi '+place.name+' terbuka.');
        else offer('hint',id,place.door,'Periksa pintu',state.carried?'Fragmenmu perlu diantar ke '+stations[state.carried].name+'.':'Cari fragmen '+place.color+' untuk membuka stempel '+place.name+'.');
      }
      return nearby.sort((a,b)=>a.d-b.d)[0]||null;
    }
    function interact() {
      const item=target();
      if(item?.type==='collect')state.carried=item.id;
      if(item?.type==='deliver') {state.carried=null;state.done.push(item.id);}
      if(item?.type==='collect'||item?.type==='deliver')onChange(snapshot());
      const event=item?{type:item.type,id:item.id,message:item.message}:{type:'hint',id:null,message:'Dekati baki fragmen atau pintu bangunan.'};
      onEvent(event);
      return event;
    }
    return {state,snapshot,walkTo,hike,move,cancelRoute,restartTravel,target,interact,distanceLeft:motor.distanceLeft,routeAhead:motor.routeAhead};
  }
  // Match island.py's rings along each segment, continuing under the surf.
  const sandRings=[[-.05,0],[0,-.015],[.4,-.38],[1.15,-1.08],[2.35,-1.65],[3,-1.93]];
  function onSand(x,z){
    return contains(strand,x,z)||x>=sand[0]&&x<=sand[1]&&z>=sand[2]&&z<=sand[3];
  }
  function sandHeight(x,z){
    const slope=x<-31?.2:x<-27?.25:0,normalLength=Math.hypot(1,slope);
    const coastZ=x>=-27?12:11+slope*(x+31),offset=(z-coastZ)/normalLength;
    if(offset<=sandRings[0][0])return 0;
    for(let i=1;i<sandRings.length;i++){
      const [b,v]=sandRings[i];
      if(offset>b)continue;
      const [a,u]=sandRings[i-1];
      return u+(v-u)*(offset-a)/(b-a);
    }
    const endZ=coastZ+3*normalLength;
    // The apron extends 1.25 m. Ease into the deeper swim lane at its end.
    const weight=Math.min(1,Math.max(0,(x-sand[0]+.6)/.6),Math.max(0,(sand[1]+.6-x)/.6));
    return -1.93-(z-endZ)*(.432/normalLength*(1-weight)+weight*.55/(sand[3]-endZ));
  }
  function groundHeight(x,z){
    const dx=Math.abs(x-homeX),dz=z-homeZ;
    if(dx<=2.55&&dz>=-2.04&&dz<=2.1)return .24;
    if(dx<=1.22&&dz>2.1&&dz<=2.74)return dz<=2.42?.16:.08;
    if(onSand(x,z))return sandHeight(x,z);
    if(decks.slice(1).some(([a,b,c,d])=>x>=a&&x<=b&&z>=c&&z<=d))return .09;
    if(Math.abs(x)<1.1&&z>=15.01&&z<=24.18)return .049-.569*Math.min(1,Math.max(0,(z-16.14)/3.56));
    // Visible tread edges from the gallery shells. Each upper tread joins
    // the new landing all the way back to the door, including the rain shelters.
    for(const [cx,front,rear] of [[-13,5.115,3.35],[1,-6.125,-7.46],[13,5.005,3.921]]){
      const depth=front-z,dx=Math.abs(x-cx);
      if(depth<0||z<rear||dx>1.36)continue;
      if(depth>=.62&&dx<=(depth>1.05?1.24:1.22))return .39;
      if(depth>=.31&&depth<=.74&&dx<=1.29)return .27;
      if(depth<=.43)return .15;
    }
    let altitude=0;
    for(const [cx,cz,rx,rz,peak] of layout.hills){
      const d2=((x-cx)/rx)**2+((z-cz)/rz)**2;
      if(d2>=1)continue;
      const t=1-Math.sqrt(d2);
      altitude+=peak*t*t*(3-2*t);
    }
    return altitude;
  }
  return {stations,walkable,groundHeight,outdoorRoute,motion,turnToward,create};
})();

;
// Two repeatable field encounters in the local reef grid. Guide and renderer
// share the same clock. A guide stops outside the animals' flight distance.
(function(root){
  'use strict';
  const {hypot,sin,cos,atan2}=Math;
  const views={ray:{x:0,z:3.65,depth:.46},octopus:{x:-11.25,z:2.47,depth:2.5}};
  function subject(kind,time,calm=false){
    if(kind==='ray'){
      const u=.38*time+.046*sin(time*.85),s=sin(u),c=cos(u);
      const dx=2.13*c,dz=-.91*s;
      return {kind,x:2.13*s,y:-.95+.075*sin(2*u),z:6.2+.91*c,
        pitch:-atan2(.15*cos(2*u),hypot(dx,dz)),yaw:atan2(dx,dz),
        phase:calm?0:time*2.68+.48*sin(2*u),size:1,stroke:3};
    }
    if(kind==='octopus'){
      // The front of the mantle stays above a level sand patch. Eight
      // arms reach outward in succession rather than swimming like a fish.
      const u=.54*time;
      return {kind,x:-12.4+.13*sin(u),y:-3.22,z:2.35+.095*cos(u),
        pitch:0,yaw:1.42+.34*sin(.8*u),phase:calm?0:2.34*time,size:1,stroke:4};
    }
  }
  function create(){
    let bank=0,retreat=0,side=0,direction=0;
    function reset(){bank=retreat=side=direction=0}
    function step(dt,time,eye){
      const [x,y,z]=eye;
      if(z>2&&Math.abs(x)<6||bank){
        const r=subject('ray',time);
        const d=hypot(r.x-x,r.z-z,r.y-y);
        if(d>1.85)side=0;
        else side||=r.y<y?1:-1;
        // Bank away from the approaching diver. The sign remains fixed
        // throughout this pass so swimming across its flank causes no snap.
        const goal=side*Math.max(0,Math.min(1,(1.85-d)/1.36));
        bank+=(goal-bank)*(1-Math.exp(-dt*(goal?3.65:1.12)));
        if(!goal&&Math.abs(bank)<.0001)bank=0;
      }
      if(x< -10||retreat){
        const a=subject('octopus',time);
        const d=hypot(a.x-x,a.z-z,a.y-y);
        if(d>1.04)direction=0;
        else direction||=a.x>x?1:-1;
        const goal=direction*Math.max(0,Math.min(1,(1.04-d)/.58));
        retreat+=(goal-retreat)*(1-Math.exp(-dt*(goal?3:1.22)));
        if(!goal&&Math.abs(retreat)<.0001)retreat=0;
      }
    }
    function visitor(time,eye,calm,night){
      const kind=night?'octopus':'ray';
      const a=subject(kind,time,calm);
      if(night){
        a.x+=.265*retreat;
        a.yaw-=.4*retreat;
      }else{
        a.y-=.32*bank;
        a.z+=.24*bank;
      }
      return hypot(a.x-eye[0],a.y-eye[1],a.z-eye[2])<10?a:null;
    }
    return {reset,step,visitor};
  }
  // Deformations mirror the shape keys saved by work/arrival/reef-rare.py.
  // At the base of the fins and the eye sockets the displacement is zero.
  const motion=`
      if(uStroke.y>3.5){
        float r=length(p.xz);
        float arm=smoothstep(.086,.31,r)*smoothstep(-.005,.042,-p.y);
        float wave=uStroke.x-9.*r+3.*atan(p.x,p.z+.00001);
        p.xz+=vec2(p.z,-p.x)*.18*arm*sin(wave);
        p.y+=.014*arm*(1.+cos(wave))+.003*sin(uStroke.x)*smoothstep(.0,.06,p.y);
      }else if(uStroke.y>2.5){
        float fin=smoothstep(.10,.565,abs(p.x));
        float beat=uStroke.x+p.z*2.2-abs(p.x)*.84;
        p.y+=.212*fin*sin(beat);
        p.x*=1.-.080*fin*abs(sin(beat));
        p.x+=.102*smoothstep(.38,1.86,-p.z)*sin(.76*uStroke.x+3.*p.z);
      }else `;
  root.IslandReefRare={create,subject,views,motion};
})(globalThis);

;
// Local metres in reef.glb. Models face +Z, so a positive X pitch points down.
(function(root){
  'use strict';
  if(typeof module==='object'&&module.exports)require('./reef-rare.js');
  const {sin,cos,hypot,atan2}=Math;
  function ease(value){
    const t=Math.min(1,Math.max(0,value));
    return t*t*(3-2*t);
  }
  // The first pass follows the sightline from the beach. Widen the return
  // leg over open sand, easing off between strokes. Derivatives below are
  // with respect to the curve parameter, which always increases.
  function turtle(time){
    const beat=1.95*time;
    const u=.24*time+.08*sin(.34*time)+.013*sin(beat);
    const a=u-.28,s=sin(a),c=cos(a),bend=1-cos(u),slope=sin(u);
    const x=2.05*s+bend*(.24-.09*s);
    const dx=2.05*c+slope*(.24-.09*s)-.09*bend*c;
    const z=-.25+1.32*c-bend*(.38+.09*cos(2*u));
    const dz=-1.32*s-slope*(.38+.09*cos(2*u))+.18*bend*sin(2*u);
    const y=-1.12+.085*sin(2*a-.28)+.108*bend;
    const dy=.17*cos(2*a-.28)+.108*slope;
    return {kind:'turtle',x,y,z,yaw:atan2(dx,dz),pitch:-atan2(dy,hypot(dx,dz)),
      phase:beat-.28+.51*sin(beat),size:1};
  }
  function current(time,eye,tide=0){
    const level=Math.min(1,Math.max(-1,tide/.34));
    const speed=.135+.025*level+.024*sin(.31*time+.26*eye[0])+.009*cos(.17*time-.24*eye[2]);
    const yaw=.11*time+1.7*level+.38*sin(.16*time+.31*eye[2])+.22*sin(.42*eye[0]-.07*eye[2]);
    return {x:speed*sin(yaw),z:speed*cos(yaw)};
  }
  // A shared route keeps the school together even if a saved dive loads
  // halfway round. The middle ranks trail the lead fish by a few body lengths.
  function rank(i,time){
    const a=3.06-.166*(i-3)+.288*time+.13*sin(.52*time);
    const rate=.288+.0676*cos(.52*time),s=sin(a),c=cos(a);
    const lane=i%3-1,depth=2*a+i*.60;
    return {x:2.88*s,y:-1.52+.19*lane+.022*sin(depth),z:-3.49+.91*c+.085*lane,
      dx:2.88*c*rate,dy:.044*cos(depth)*rate,dz:-.91*s*rate,s,c};
  }
  function orbit(time,calm,kind,x,z,y,rx,rz,offset,pace,size){
    const a=offset+time*pace,s=sin(a),c=cos(a),lift=2*a+offset;
    return {kind,x:x+rx*s,z:z+rz*c,y:y+.047*sin(lift),
      yaw:atan2(rx*c,-rz*s),pitch:-atan2(.094*cos(lift),hypot(rx*c,rz*s)),
      phase:calm?offset:offset+time*(5.2+pace)+.52*sin(3*a),size};
  }
  // The compass tracks these same individuals without rebuilding the school.
  function subject(kind,time,calm=false){
    if(kind==='turtle')return turtle(time);
    if(kind==='clownfish')return orbit(time,calm,kind,-1.45,.66,-1.68,.69,.55,.34,.65,1);
    if(kind==='butterflyfish')return orbit(time,calm,kind,1.21,.27,-1.53,.72,.58,.68,.54,1);
  }
  function create(){
    const school=Array.from({length:7},()=>({}));
    const rare=root.IslandReefRare.create();
    let driftX,driftZ,flowX,flowZ;
    function reset(){
      rare.reset();
      driftX=driftZ=flowX=flowZ=0;
      for(const fish of school)Object.assign(fish,{x:0,z:0,vx:0,vz:0,side:0,alarm:0});
    }
    reset();
    function step(dt,time,eye,flow=current(time,eye)){
      if(!(dt>0))return;
      rare.step(dt,time,eye);
      // The current turns the whole group gently, even on a restored
      // dive. Evasion is quicker and belongs to each individual.
      const carry=1-Math.exp(-.74*dt);
      flowX=(.72*flow.x-driftX)*carry/dt;
      flowZ=(.72*flow.z-driftZ)*carry/dt;
      driftX+=flowX*dt;driftZ+=flowZ*dt;
      const response=1-Math.exp(-3.7*dt);
      for(let i=0;i<school.length;i++){
        const fish=school[i],p=rank(i,time);
        const x=p.x+driftX-eye[0],z=p.z+driftZ-eye[2];
        const alarm=ease((2.25-hypot(x,z,p.y-eye[1]))/1.14);
        // Keep the chosen side until clear of the diver, even if the
        // camera swings round or passes through the middle of the group.
        if(!alarm)fish.side=0;
        else if(!fish.side){
          const across=x*p.s+z*p.c;
          fish.side=Math.abs(across)<.22?(i%2?1:-1):Math.sign(across);
        }
        const slide=.56*fish.side*alarm;
        const dx=(slide*p.s-fish.x)*response;
        // Reduce the inside turn to leave room for the following rank.
        const dz=(slide*p.c*(.52+.48*p.c*p.c)-fish.z)*response;
        fish.x+=dx;fish.z+=dz;
        fish.vx=dx/dt;fish.vz=dz/dt;
        fish.alarm+=(alarm-fish.alarm)*response;
      }
    }
    function animals(time,eye,calm=false,night){
      const result=[turtle(time),subject('clownfish',time,calm),subject('butterflyfish',time,calm)];
      function resident(...args){result.push(orbit(time,calm,...args))}
      for(let i=0;i<school.length;i++){
        const fish=school[i],p=rank(i,time);
        const dx=p.dx+flowX+fish.vx,dz=p.dz+flowZ+fish.vz;
        result.push({kind:'butterflyfish',x:p.x+driftX+fish.x,y:p.y,z:p.z+driftZ+fish.z,
          yaw:atan2(dx,dz),pitch:-atan2(p.dy,hypot(dx,dz)),
          phase:calm?i:time*(5.47+.09*i)+i*2.3+.6*sin(2*time+i)+fish.alarm,size:.7+.027*(i%4)});
      }
      resident('clownfish',-1.38,.52,-1.77,.62,.55,-.27,.65,.75);
      if(!eye)return result;
      // Keep local residents near their coral, outside the camera's near plane.
      const near=(x,z)=>ease((6.9-hypot(eye[0]-x,eye[2]-z))/1.25);
      const fan=near(-3.22,3.24),garden=near(4.54,1.51);
      if(fan)resident('clownfish',-3.13,3.18,-1.01,.63,.42,.72,.57,.83*fan);
      if(garden)resident('butterflyfish',4.59,1.41,-1.21,.75,.46,1.72,.45,.88*garden);
      // The arch narrows around the lintel. Duck toward the sandy bed
      // while the camera swims through, never up into the stone.
      const arch=near(-.31,-6.41),deep=near(-.31,-11.87);
      if(arch){
        const duck=.22*ease((2.4-hypot(eye[0]+.31,eye[2]+6.41,eye[1]+2.6))/1.3);
        for(let i=0;i<3;i++)resident('butterflyfish',-.31,-6.42,-2.83+.085*i-duck,.254,1.03,2.09*i,.59,.78*arch);
      }
      if(deep)for(let i=0;i<3;i++)resident('butterflyfish',-.31,-11.87,-2.94+.056*i,.59,.34,1.95*i,.71,.48*deep);
      // A pair patrols each recess. They slip aside when the swimmer
      // passes between them, leaving the centre of the narrow gallery clear.
      for(const sign of [-1,1]){
        const x=-.31+sign*5.3,nearby=near(x,-12);
        if(!nearby)continue;
        const gap=ease((2.2-hypot(eye[0]-x,eye[2]+12))/1.45);
        for(let i=0;i<2;i++){
          const lane=(i?1:-1)*(.27+.17*gap);
          resident(sign<0?'clownfish':'butterflyfish',x,-12+lane,-2.81+i*.28,.79,.11,2.65*i,.72,.67*nearby);
        }
      }
      if(typeof night==='boolean'){
        const guest=rare.visitor(time,eye,calm,night);
        if(guest)result.push(guest);
      }
      return result;
    }
    return {step,animals,reset};
  }
  root.IslandReefLife={create,turtle,current,subject};
})(globalThis);

;
// Generated from reef.glb and wreck.glb by work/arrival/reef-clearance.py.
// Open water only. Depth is positive down from the surface, in metres.
(function(root){
  'use strict';
  const rows=[
    "XXXXXXXXXXXXXXXXVVVVVVVVVVVVVSPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPSVXXXXXXXXXXXXXXXXXXXXXXXXXXXUROLIFC@========?????????BEHKNQTWXXXXWTQNKHEB?<<<<<<<>>???????????BEHKNQTWXXUROOOOONKHEDDCCCCCCDFILMKHHHHHHHHHHHHKNOPPPSVVTTTTQQNNNNNNLIFC@>;;;;;;;;;;>@CFILORUVVVVVVVVVVVWWWWXX",
    "XXXXXXXXXXXXXXXVSSSSSSSSSSSSSPMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMPSVXXXXXXXXXXXXXXXXXXXXXXXXXXXUROLIFC@>>>>>>>????BBBBBEHKNQTWXXXXXWWTQNKHEB?>>>>>>>>???????????BEHKNQTWXXUROOOOONKHEDDDDDDDDDFILLKHHHEEEEEEEEEHKNQQQTVTQQQQQQNNNNNNNLIFCA>>>>>>>>>>ACFILORUVVVVVVVVVVVVWWWWXX",
    "XXXXXXXXXXXXXXVSPPPPPPPPPPPPPMJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJMPSUUUUUXXXXXXXXXXXXXXXXXXXXXXXUROLIFCAAAAAAABBBBEEEEEHILORUXXXXXXWWURQNKHEBA?????????????????BEHKNQTVXXXXURQOOONKHEDDDDDDEEEFILKHEEEDDDDDDDEEEHKNQSSSQNNNNNNNNNNNNNNLIFDAAAAAAAAAADFILORUVVVVVVVVVVVVVWWWWXX",
    "XXXXXXXXXUUUUUSPMMMMMMMMMMMMMJGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGJMPRRRRRUXXXXXXXXXXXXXXXXXXXXXXXUROLIFDDDDDDDEEEEFFFGHIILORUXXXXXXWWURQQNKHEDBBBBBBBB?????????BEHKNQTWXWWWWURRRQNKHEDDDDDDEFGHKKHEEEDDDDDDDDDEEHKNQPPPNKKKKKKKKKKKKKKKKIGDDDDDDDDDDGILORUWVVVVVVVVVVVVVWWWWXX",
    "XXXXXXXXURRRRRPMJJJJJJJJJJJJJGDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDGJMOOOOORUUUVVVVXXXXXXXXXXXXXXXXUROLKIGGGFFFFFFFFFHHHKLLLORUXXXXXXWWWTQQQNKHGEEEEEEEEBBBBBBBBBEHKNQTVVVTTTTTTTTQOLIFDDDDDDEFGJJJHEEEDDDDDDDDDDEHKNQPPPNKJJJJJJJJJJJJJJJJJGGGGGGGGGGJLORRTTTTTTVVVVVVVVVWWWWXX",
    "XXXXXXXUROOOOOMJGGGGGGGGGGGGGDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADGJLLLLLORRRSSSSVVVWXXXXXXXXXXXXXURONKJJJIIIIIIIIIKKKLOOORUXXXXXXXWWWWTTTQNKIFFFFFFFFEEEEEEEEEHKNQTSSSSQQQQQQQQQPOLIGFEEEEEHJKJJHEEEDDCCCCCCCCDGJMPPPPMJGGGGGGGGGGGGGGGGHHJJJJJJJJJMOOOOQQQQQQTVVVVVVVVWWWWXX",
    "XXXXXXUROLLLLLJGDDDDDDDDDDDDDA>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>ADGIIIIILOOOPPPPSSSTUUUUUUUXXXXXXWTQNKKKKKKKKKKKKLLLLLORRUXXXXXXXXWWWWWWWTQNLIFFFFFFFFFFHHHHHHKMPSSPPPPNNNNNNNNNNNOLJIHHHHHKMKJJHEEEDCCCCCCCCCDGJMPPPMMJGGGGGGGGGGGGGGGGHHJMMMMMMMMLLLLLOPQQQQRTTTTTVVVWWWWXX",
    "XXXXXUROLIIIIIGDAAAAAAAAAAAAA>;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;>ADFFFFFILLLMMMMPPPQRRRRRRRUXXXXXXWTQNNNNNNNNNNNNOOOOORUUXXXXXXXXXWWWWWWWUROLLIIIIIIIIIIKKKKKKMMPSROMMMKKKKKKKKKKKLOMLKKKKKMNKJJHEEEDCCCCCCCCCDGJMPPMJJJGGFFFFEEEEEEFGGGHHJLLOPPPONLLLLLLNNNNOOQQQQQTVVWWWWXX",
    "XXXXUROLIFFFFFDA>>>>>>>>>>>>>;88888888888888888888888888888888888888;>ACCCCCFIIIJJJJMMMNOOOOOOORUXXXXXXWTQQQQQQQQQQQQRRRRRUXXXXXXXXXXXWWWWWWWWUROOLLLLLLLLLLNNNNNNPPSROLJJJHHHHHHHHHHHILOONNNNNPNKJJHEEEDCCCCCCCCCDGJMPPMJJHGGFFFEBBBBBBDDGGGGGJLOPPQNKKKKKKKKKKKLLNNNNNQTVWWWWXX",
    "XXXUROLIFCCCCCA>;;;;;;;;;;;;;8555555555555555555555555555555555555558;>@@@@@CFFFGGGGJJJKLLLLLLLORUXXXXXXWTTTTTTTTTTTTUUUUUXXXXXXXXXXXXXXXXXXXXXURROOOOOOOOOOQQQQQQSSROLIGGGFFFEEEEEEEEHJLLLLLLOPNKJJHEEEDCCCCCCCCCDGJMPPMJJHGFFFEB??????AADGGGGJLNNNNMKKKKKKHHHHHIIKKKKKNQTWWWWXX",
    "XXUROLIFC@@@@@>;888888888888852222222222222222222222222222222222222258;=====@CCCDDDDGGGHIIIIIIILORUXXXXXXWWWWWWWWWWWWXXXXXXXXXXXXXXXXXXXXXXXXXXXUURRRRRRRRRQQQQQQQTSPMJGDDDDDDDDDDDEEEGGILLLLLOPNKKJIFFFDCCCCCCCCCDGJMPPMJJHGFFFDA??????AADDDDDGJKKKKJJJJJJHEEEEEFFHHHHHKNQTWWWXX",
    "XUROLIFC@=====;855555555555552//////////////////////////////////////258:::::=@@@AAAADDDEFFFFFFFILORUXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXUUUUUUUUTQQQQQTTVSPMJGDCCCCCCCCCCDDDDDGJLLLLOPPMKKJGGGFCCCCCCCCCFIKNQPMJJHGEEDA>>>>>>>>>ADDDDFHHHHHGGGGGGEBBBBBCCEEEEEHKNQTWWXX",
    "UROLIFC@=:::::964333333333332/,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,/258::::=?>>>>>>AAABCCCCCCCFILORUWWWWWVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWTTTTTWWVSPMJGDCCCCBBBBBBCCCDDGJLLLLOPPPMKKJGGGFFFFFFFFFFILOQPMJJGDDCCA>>>>>>>>>ADDDDDEEEEEEEEEEEB?????@@BEEEEHKNQTWWXX",
    "ROLIFC@=:7777763111111113332/,)))))))))))))))))))))))))))))))))))))),/258:::<<;;;;;;>>>?@@@@@@@CFILORUWWUTSSSSSUXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWWXWTQNMJGDCCBB??????ACCDDFILLLLOPPPOLLLJJHGGGGGGGGGILOOQPMJJGDCCCA>>>>>>>>>ADDDDDEEEEEEDCCCB?<<<<<==?BDEEHKNQTWXXX",
    "OLIFC@=:74444430........1332/,)))))))))))))))))))))))))))))))))))))),/258:9999888888;;;<=======@CFILORUURQPPPPPRUWXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXURQNMJGDCAA??>>>>>>ACDDEHKMMMOPPPPOOLKKJGGGGGGGGGJMOOQPMJJGDCCCA>>>>>>>>>ADDDDDEEEEEBA@@@?<;;:::::<?ADEHKNQTWXXX",
    "LIFC@=:741111110........1332/,)))))))))))))))))))))))))))))))))))))),/258:9999888888888::::::::=@CFILORRONMMMMMORTVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXUROONMJGDCAA>>>>>>>>@CDDEHKMMMPPPPPPPMMLLJJJJJJJJJMMOOQPMJJGDCCCA>>>>>>>>>ADDDDDEECCB?>===<;;;:::::;<?BEHKNQTWXXX",
    "LIFC@=:741111110........1332/,)))))))))))))))))))))))))))))&&&&&&&&),/258:999888888777777777777:=@CFILOOLKJJJJJLOQSVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXUROONMJGDCA?>>>>>>>>@CDDEHKNPPPPPPPPPMMMMMMMMMMMMMOOPPQPMJJGDCCCA>>>>>>>>>ADDDDDEECB?<;::::::::::::::=@CFILORUXXX",
    "JGDA>;852//////0........1332/,)))))))))))))))))))))))))))))&&&&&&&&),/258:9998888874444444444447:=@CFILLIHGGGGGILNPSVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXUROONMJGDCA?>>>>>>>>@CDDEHKNQSSSSSSSROOOOOOOONNNNNNNPQQPMJJGDCCCCAAAAAAAAADDDDDDEEB?<98777777::::::::=@CFILORUXXX",
    "GDA>;852/,,,,,,/........1332/,)))))))))))))))))))))))))))))&&&&&&&&),/258:99988887411111111111147:=@CFIIFEDDDDDFIKMPSUUXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXUROONMJGDCA?>>>>>>>>@CDDEHKNQQSSSSSSROOOOOOOMKKKKKKKMPSPMJJGDCCCCCCDDDDDDDFFFGEEDB?<9654444447:::::::=@CFILORUXXX",
    "GDA>;852/,,,,,,,,.......1332/,)))))))))))))))))))))))))))))&&&&&&&&),/258:99988887411111111111147:=@CFIFCBAAAAACFILOQRRUXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXUROONMJGDAA?>>>>>>>>@CDDEHKNNNQSSSVVURRRRRRPMKKJJJJJJMPPMJJHEEDDDDDDEEEFFFFFFGEDAA>;85211111147::::::=@CFILORUXXX",
    "GDA>;852/,,,,,,,,.......1332/,)))))))))))))))))))))))))))))&&&&&&&&),/258;99988887411111111111147:=@CFFC@?>>>>>@CFILNOORUXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXUROONKHEBAA?>>>>>>>>@CDDGJJKKNQSSSVVXUUUUUSPMKKJJJJJJKMNMJJHHEEEEEEEEEEFFFFFFGEDAA>;852000000369:::::=@CFILMPSVXX",
    "GDA>;852/,,,,,,,,.....114552/,)))))))))))))))))))))))))))))&&&&&&&&),/258;<<;88887411111111111147:=@CFC@=<;;;;;=@CFIKLLORUXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWTQQNKHEBAA?>>>>>>>>@CDDGJJKKNQTVVXXXXXXXVSPMKKJJJJJJKMNMJJHHGGGFFFFFFFFFFFFFGEDAA>;8520-----0369:::<?BEHKMMPQTUX",
    "GDA>;852/,,,,,,,,/1111222222/,)))))))))))))))))))))))))))))((((((((),/258;><<;;;:7411111111111147:=@CDA>;988888:=@CFHKLORUXXXXXXXXXXXXXXXXXXXXXXXXXXXVVVVUUUUUUWWUTQNKHEBAA????????@@CDDGJJKKNQTWXXXXXXXVSPPMKKJJJJJJJJKKJJHHGGGGGGGGGGGGGGGGGEDA?<9630------0369:::=@CEHKLMPQRRU",
    "GDA>;852/,,,,,,,,//////////2/,)))))))))))))))))))))))))))))))))))))),/258;>??>>=:7411111111111147:=@CC@=:7555557:=@CFILORUXXXXXXXXXXXXXXXXXXXXXXXXXXVSSSSRRRRRRTTTTQNKHEBAA???????@CCDDDGJJKKNQQTVWXXXXXVSPOLLKIIGGGGGGHIIIIJJJGGGGGGGGGGGGGGGEDA>;852/,,,,,,/258;<=@ADEHKLMPQRRU",
    "IFC@=:741.,,,,,,,-,,,,,,,,,//,)))))))))))))))))))))))))))))))))))))),/258;>ABA@=:7411111111111147:=@CC@=:74444447:=@CFILORUXXXXXXXXXXXXXXXXXXXXXXXXVSPPPPOOOOOOQQQTQNKHEBAAAAAAAABCCEEEEHJJKKNQQQSTWWWWWVSPOLJJIGFFEEEEEGHIIKKKJJJJJJJJJJJJJHEEB?>;852/,,,,,,/258;>?AADEHKLMPQRRU",
    "IFC@=:741.,,,,,,,-,,,,,,,,,-.+(((((((((((((((())))))((((((((((((((((+.147:=@CDC@=:74444444444447:=@CC@=:7411111147:=@CFILORUXXXXXXXXXXXXXXXXXXXXXXUSPMMMMLLLLLLNNNQQNKHEBAAAAAABBCCCEEHHIJJKKNNNNPQTTTTWVSPOLJJIGECBBBBBDEHIIKNMMMMMMMMMMMKHEBB@?>;852/,,,,,,/258;>?@@CEHKLMPQRRU",
    "LIFC@=:741///////-,,,,,,,,,-.+(((((((((((((((())))))((((((((((((((((+.147:=@CFFC@=:777777777777:=@CEB?<96311111147:=@CFILORUXXXXXXXXXXXXXXXXXXXXXURPMJJJJIIIIIIKKKNOOLIFCAAAAAACDDEEEEHKKKKKKKKKKMNQQQQTVSPOLIGGEB@?????ABEHIKNPPPPPPPPPNKHEB??>>>;852/,,,,,,/258;>?@@CEHKLMPQRRU",
    "OLIFC@=:742222220-,,,,,,,,,-.+((((((((((((((((),,,,+((((((((((((((((+.147:=@CFIFC@=::::::::::::=@CEB?<963000000147:=@CFILORUXXXXXXXXXXXXXXXXXXXXUROMJGGGGFFFFFFHKKNOOOLIFDDDDDDDDDEEEEHHHHHHHHHHJJKNNNNQTTQOLIGEB???>>>>>?BEHKNQSSSSSSSQNKHEB??>>>;852/,,,,,,/258;>?@@CEHKLMPQRRU",
    "ROLIFC@=:75555530-,,,,,,,,,-.+((((((((((((((((),//.+((((((((((((((((+.147:=@CFIIFC@============@CFEB?<963000000147:=@CFILORUVVVVVVVVVVVVVVVWWWWUROLJGDDDDCCCCCCEHHKNNOOLIGGGGGGGGGHHGEEEEEEEEEFGGGJMNNNQTUROLIGDA>>>>>>>>>@CFILORSTVVVTQNKHEB??===;852/,,,,,,/258;>?@@CEHKLNPQTTU",
    "UROLIFC@=:8888630-,,,,,,,,,-.+(((((((((((((((((+.1.+((((((((((((((((+.147:=@CFILIFC@@@@@@@@@@@@CFHEB?<963000000147:=@CFILORUVVVVVVVVVVVVVVVWWWUROLIGDAAAA@@@@@@BEEHKKMOOLJHHHHHHHHHHEDDDDBBBBBDDGGJMNNNQTUROLIGDA>>>>>>>>>@CFILORSTWWTTQNKHEB??===<9630-----/258;>??@@CEHKNNPRRRR",
    "VSPMJGDA>;;;;9630-,,,,,,,,,-.+(((((((((((((((((+.1.+((((((((((((((((+.147:=@CFILLIFCCCCCCCCCCCCFIHEB?<963000000147:=@CFILORUVVVVVVVVVVVVVVVWWUROLIFDA>>>>======?BCFHHKNQOMKKKKKKKKKHEDDAAAAAAAAADGJMNNNQTUROLIGDA>>>>>>>>>@CFILORSTUTQQQNKHEB??===<9630-----0369<??@@@CFILNPSRRRR",
    "VSPMJGDA>;;;;9630-,,,,,,,,,-.+(((((((((((((((((+.1.+((((((((((((((((+.147:=@CFILIFC@@@@@@@@@@@@CFHEB?<963000000369<?BEHKNQTVVVVVVVVVVVVVVVVWUROLIFCCA>>>==<<<<<<?@CFHKNQRPNNNNNNNNKHEDDA@@@@@@AABEHKNNNQTTROLIGDA>>>>>>>>>@CEHKNQRRRQNNNNKHEB??====:741.....147:=??@@@CFILORQQQQQ",
    "VSPMJGDA>;9999630-,,,,,,,,,-.+(((((((((((((((((+.//,)(((((((((((((((+.147:=@CFIIFC@============@CFEB?<963000000369<?BEHKNQTVVVVVVVVVVVVVVVVWUROLIFCB?>>=<<<<<<<<?@@CFHKNQSQQQQQPPNKHEDDA@@@@@@@@BEHKNNNQQQQNLIGDA>>>>>>>>>@CEHKNQRRQNKKKKKIFC@@=====:7411111147:=?@@@@CFILORQQQQQ",
    "TQNKHEB?<96666630-,,,,,,,,,-.+(((((((((((((((((+,,,,)(((((((((((((((+.147:=@CFGFC@=::::::::::::=@CEB?<96311111147:=@CFILORUVVVVVVVVVVVVVVVVWTQNKHEBA>===<<<<<<<<?@@CFHKNQTTTTTQPPNKHEDDA@@@@@@@@ADGJMOORQQPNLIGDA>>>>>>>>>@CEHKNQRONKHHHHHGFC@@======:744444458;>?@@@@CFILORQQQQQ",
    "QNKHEB?<963333330-,,,,,,,,,-.+((((((((((((((((())))))(((((((((((((((+.147:=@CEDC@=:777777777777:=@CB?<9631111147:=@CFILORUVVVVVVVVVVVVVVVVVWTQNKHEBA><<<<<<<<<<<?@@CFHKNQTWWURQPPNKHEDDA@@@@@@@@ADGJMPRTQQPNLIHEB???>>>>>>ADEHKNQOLKHHEEEEDCBBA@?>>>>=:77777788;>?@@@@CFILORQQQQQ",
    "OLIFC@=:743333330-,,,,,,,,,-/,)))))))))))))))))))))))))))))))))))))),/258;>ABBA@=:74444444444447:=@CA>;852222258;>ADGJLORUVVVVVVVVVVVVVVVVVVSPMJGDAA><<<<<<<<<<<?@@CFHKNQTWXURQPPNKHEEDA@@@@@@@@ADGJMPSTQQPNLIIHEBA@@@@@@ADEEHKNOLIHEEEDDBA@???????@@@=::::::;;>??@@@@CFILORQQQQQ",
    "LIFC@=:7411111110-,,,,,,,,,-/,)))))))))))))))))))))))))))))))))))))),/258;>???>=:7411111111111147:=@C@=:74444458;>ADGJLORUVVVVVVVVVVVVVVVVVVSPMJGDAA><<<<<<<<<<<?@@CFHKNQTVVURQQQPMJGFDA@@@@@@@@ADGJMPSTQQPNNKIHHEDCCCCCCDEEEHKNOLIHEEDAA?>=<<<<<<<?@@@======>>???@@@@CFILORTTTTT",
    "LIFC@=:7411111110-,,,,,,,,,-/,)))))))))))))))))))))))))))))))))))))),/258;><<<;;:7411111111111147:=@CC@=:7777779<?BEGJLORUVVVVVVVVVVVVVVVVVVSPMJGDAA><<<<<<<<<<<?@@CFHKNPSVSSRQQQPMJGGDA@@@@@@@@ADGJMPSTQQPNNKIHHHGFFFFFFFFFHKNQOLIHEDA>><;;;;;;<<<<?@@???????????@CCCFILORUWWWWW",
    "LIFC@=:7411111110-,,,,,,,,,-/,)))))))))))))))))))))))))))))((((((((),/258;><<<;;:7411111111111147:=@CFC@=::::::;>ADGGJMPSVVVVVVVVVVVVVVVVVVVSPMJGDAA><<<<<<<<<<<?@@CFHKMMPSPPPPPPPMJGGFDBBBBBBBCDGJMPSTTQQQQNKIHHHHHHHHHHHIIKKNQOLIGDA>;;;;;;;;;<<<<?BBBBBBBBBBBBBBEFFILNQSVXXXXX",
    "LIFC@=:74111111110/////////0/,)))))))))))))))))))))))))))))&&&&&&&&),/258;<<<<;;:7411111111111147:=@CFFC@======>ADGGGJMPSVVVVVVVVVVVVVVVVVVVSPMJGDAA><<<<<<<<<<<?@@CFILMMPPMMMMMMNOLJHFFECBBBBBEGHKNQTTWTTTQNKKKKKKKKKKKKKKKKKNQOLIGDA>;;;;;;;;;<<<<?BBBBBBBBBBBBBBEHILNQSSVXXXXX",
    "LIFC@=:741111111111111222222/,)))))))))))))))))))))))))))))&&&&&&&&),/258;999999:7411111111111147:=@CFHFC@@@@@@ADGGGGJMPSVVVVVVVVVVVVVVVVVVVSPMJGDAA?<<<<<<<<<<?@@@CFILMMNMJJJJJJKMMKHHHHFEEEEEHHHKNQTTWWWWTQNNNKKKKKKKKKKKKKKNQNKHEB?<;;;;;;;;;;;;<?BBBBBBBBBBBBBBEHKNNQSSVXXWWW",
    "LIFC@=:741111111111111333332/,)))))))))))))))))))))))))))))&&&&&&&&),/258:999999:7411111111111147:=@CFIIFCCCCCCDGJJJJLORUXXXXXXXXXXXXXXXXXXVSPMJGDAA@=======>>?@AACFHKKKKKJGGGGGGHJJJHHHHHHHHHHHHHKNQTTWXXXWTQQQNNNNNNNNNNNNNNOONKHEB?<;;;;;;;;;;;;<?BBBBBBBBBBBBBBEHKNQTVVXXXWWW",
    "LIFC@=:741111111111111333332/,)))))))))))))))))))))))))))))&&&&&&&&),/2589999999:7411111111111147:=@CFIKIFFFFFFGJMMMMORUXXXXXXXXXXXXXXXXXXXXVSPMJGDA@=======>>@@CDEFHHHHHHGDDDDDDEGGGGGGGJJJJJJJJKLORTTWXXXXWTTTQQQQQQQQQOLLLLLLLKHEB?<;;;;;;;;;;;;<?BEEEEEEEEEEEEEEHKNQTWXXXXWWW",
    "LIFC@=:741111111111111333332/,)))))))))))))))))))))))))))))&&&&&&&&),/2589999999;:74444444444447:=@CFILNLIIIIIIJMPPPPRUVVVVVVVVVVVVVVVXXXXXXVSPMJGDA@=======>?@@CEEHHHFFFFDAAAAAABEFFFFFGJMMMMMMMNORUWWXXXXXXWWWTSSSSSSROLIIIIIIIIHEB?<;;;;;;;;;;;;<?BEEEEEEEEEEEEEEHKNQTWXXXXWWW",
    "LIFC@=:741111111111111333332/,)))))))))))))))))))))))))))))))))))))),/2589999999;;:777777777777:=@CFILOQOLLLLLLMPSSSSSSSSSSSSSSSSSSSSSVXXXXXXUROLIFC@=======>?@@CEEHGFCCCCA>>>>>>?BCCCCCFIJJLLOPPQRUVXXXXXXXXXXXWVVVVVSQNLIIIGGGGGFEB?<;;;;;;;;;;;;<?BEHHHHHHHHHHHHHKNQTWXXXXXWWW",
    "LIFC@=:741111111111111333332/,)))))))))))))))))))))))))))))))))))))),/2589999999<<<::::::::::::=@CFILORTROOOOOOPSVVSPPPPPPPPPPPPPPPPPPSVXXXXXVSPMJGFC@@@@@@@ABCCEEGGGFCCCA>;;;;;;<?BCCCCDGGGIILORTUXXXXXXXXXXXXXXXXXVSPNKJGGGDDDDDCCB?<<<;;;;;;;;;;>ADGJKKKKKKKKKKKKNQTWXXXXXXWWW",
    "OLIFC@=:74444444433333333332/,)))))))))))))))))))))))))))))))))))))),/2589999999<<<<<<<<=======@CFILORUVURRRRRRSVVSPMMMMMMMMMMMMMMMMMMPSVVVXXXVSPMJIFCCCCCCCDEFFHGGEEECCA>;8888889<?AAAAADFFIILORUXXXXXXXXXXXXXXXXXVSPMKHHGDDDBBBB@@@?<<<;;;;;;;;;>ADDGJMNNNNNNNNNNNQTWXXXXXXXWWW",
    "ROLIFC@=:77777776333333333332/,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,/2589999999<????????@@@@@@@CFILORUVVVUUUUUUVWVSPMMMMMMMMMMMMMMMMMMPSSSSVXXXVSPMLIFFFFFFFFFFHHGGEEECA>;855555569<>>>>>ACCFILORUXXXXXXXXXXXXXXXXVSPMJHEEEDDB????====<<<;;;;;;;>>ACDDGJMPQQQQQQQQQQTVVVVVVXXXWWW",
    "UROLIFC@=::::::963333333333332//////////////////////////////////////25899999999<?BBBBBBBCCCCCCCFILORUVVVVVVVVVVVWVSPMMJJJJJJJJJJJJJJJKNPPPPSVXXVSPMMKIIIGGFFFFFIJGFCCCA>;85222222369<====>ACFILORUWWWWWWWWWWWWWWWWTQNKHEDDDDB?<<<<::::::::;>>>>>AADFFFILORTTTTTTTTTTSSSSSSSVVVWWW",
    "XUROLIFC@======<966666666666652222222222222222222222222222222222222258;<<<<<<<<?BEEEEEEEFFFFFFFILORUVVVVVVVVVVVVWVSPMMJJJJJJJJJJJJJJJKMMMMMPSVXXVSPNKKKJGGFFFFFIJGFCCCA>;852000000369<===>ACFILORUWWWWWWWWWWWWWWWVSPMJGDAAAA?<<;;;::8888888;>AAADDGIIIILORUWWWWWVSSSPPPPPPPSSSTTT",
    "XXUROLIFC@@@@@@?<9999999999998555555555555555555555555555555555555558;>????????BEHHHHHHHIIIIIIILORUVVVVVVVVVVVVVWVSPMMJJJJGGGGGGGGGIJJJJJJMPSVXXXVSQNNNLIIFFFFFIJGFCCCA>;852/-----0369<<=>ACFILORUWWWWWWWWWWWWWWVSPMJGDA>>>>>;;;;;:988888888;>ADGGIIIIILORUXXUUUSPPPMMMMMMMPPPQQQ",
    "XXXUROLIFCCCCCCB?<<<<<<<<<<<<;88888888888888888888888888888888888888;>ABBBBBBBBEHKKKKKKKLLLLLLLORUVVVVVVVVVVVVVVWVSPMMJJJGDDDDDDDDDFGHIJJJMPSSVXXXVTQQQOLIFFFFFIJGFCCCA>;852/,,,,,/258;<=>ACFILORUWWWWWWWWWWWWWVSPMJGDA>;;;;;;;;;;:888888888;>ADGJLLLLLORUXWURRRPMMMJJJJJJJMMMNNN",
    "XXXXUROLIFFFFFFEB????????????>;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;>ADEEEEEEEEHKNNNNNNNOOOOOOORUVVVVVVVVVVVVVVVWVSPMMJJGDAAAAAAAAACDEHJJJMNPPSVXXXWTTTROLIIIIILJGFCCCA>;852/,,,,,/258;<=>ACFILORUVVVVVVVVVWWWWVSPMJGDA>;;;;;;;9999888888888;>ADGJMOOOORUXWTROOOMJJJGGGGGGGJJJKKK",
    "XXXXXUROLIIIIIIHEBBBBBBBBBBBBA>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>ADGHHHHHHHHKNQQQQQQQRRRRRRRUVVVVVVVVVVVVVVVVVSPMMMJGDAAAA@@@@@@@ABEHJJKKMMPSVXXXWWWUROLLLLLMJGFCCB?<9630-+++++.147:<=>ACFILORUVVVVVVVVVWWWWUROMJGDA>;;;;8888888888888888;>ADGJMPRRRUXUTQPMMMJGGGDDDDDDDGGGHHH",
    "XXXXXXUROLLLLLLKHEEEEEEEEEEEEDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADGJKKKKKKKKNQTTTTTTTUUUUUUUVVVVVVVVVVVVVVVVWVSPMMJGEBAAA@??>>>>>>ACFIIKKMMPSVXXXXXXXUROOOMMMJGFCCA>;852/,+++++.147:<>?BCFILORUVVVVVVVVVWWWUROLKHEB?<;;;85555555666688888;>ADGJMPSUUXURRPMJJJGDDDAAAAAAADDDGHH",
    "XXXXXXXUROOOOOONKHHHHHHHHHHHHGDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDGJMNNNNNNNNQTWWWWWWWWWWWVVVVVVVVVVVVVVVVVVVWVSPMLIFEBAA@@?>>>>>>>ACCFIKKMMPSUUUUUUWWWURQNMMLJGFCCA>;852/,+++++.147:<>?BCFILORUVVVVVVVVVWWWTQNKKHEB?<;;;85555555666666888;>ADGJMPSVXXURRPMJJGDAAA>>>>>>>AAADEE",
    "XXXXXXXXURRRRRRQNKKKKKKKKKKKKJGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGJMPQQQQQQQQTWWWWWWWWWWWWVVVVVVVVVVVVVVVVVVVWVSPMKHEEBA????>>>>>>>ACCFIKKMMPRRRRRRRTTTUROLLLLJGFCCA>;852/,+++++.147:=>ACCFILORUVVVVVVVVVWWWTQNKJGDA>;;;855555555666666888;>ADGJMPSVXXURQNKHGDA>>>;;;;;;;>>>ADE",
    "XXXXXXXXXUUUUUUTQNNNNNNNNNNNNMJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJMPSTTTTTTTTWXXXXXXXXXXWWWVVVVVVVVVVVVVVVVVWWVSPMKHEEB?????>>>>>>>ACCFIKKMMOOOOOOOOQRRUROLLLLJGFCCA>;852/,+++++.147:=@CCCFILORUVVVVVVVVVWWWTQNKJGDA>;;;855555555666666888;>ADGJMPSVXXURPMJGDA>;;;8888888;;;>AD",
    "XXXXXXXXXXXXXXXWTQQQQQQQQQQQQPMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMPSVWWWWWWWWXXXXXXXXXXXXXWWWVVVVVVVVVVVVVWWWXVSPMKHEEB?????>>>>>>>ACCFIKKLLLLLLLLLLNQRUROLLLLJGFCCA>;852/,+++++.147:=@CCCFILORUVVVVVVVVVWWWTQNKJGDA>;;;855555555666666888;>ADGJMPSVXVSPMJGDA>;8885555555888;>A",
    "XXXXXXXXXXXXXXXXWTTTTTTTTTTTTSPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPSVXXXXXXXXXXXXXXXXXXXXXXWWWWWWWWWWWWWWWWWWWXVSPMKHEEB?????>>>>>>>ACCFIJJJJJJLLLLLLNQRSROLLLLJGFCCA>;852/,,,,,,/258;>ACCCFILORUVVVVVVVVVWWWTQNKJGDA>;;;855555555666666888;>ADGJMPSVVSPMJGDA>;855532222235558;>",
    "XXXXXXXXXXXXXXXXXWWWWWWWWWWWWVSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSVXXXXXXXXXXXXXXXXXXXXXXXXXWWWWWWWWWWWWWWWWVVVSPMKHEEB?????>>>>>>>ACCFHHHHHHIIIIIIILNPPPOLLLLJGFCCA>;852/,,,,,,/258;>ACCCFILORUVVVVVVVVVWWWTQNKJGDA>;;;85555555566666699;>>ADGJMPSVSPMJGDA>;85222222222333369<",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVSPMKHEEB?????>>>>>>>ACCFHHHHHHIIIIIIILMMMMPOOOMJGFCCB?<9630------0369<?BEEEHILORUVVVVVVVVVWWWVSPMJGDA>;;;8555555566666669<>>>ADGJMPSVSPMJGDA>;85222222222333347:",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVSPMKHEEB???????????ACCCFHFFFFFFGIIIIILLLMMPRRPMJGFCCB??<9630000000369<?BEHHIILORUVVVVVVVVVWWWVSPMJGDA>;;;8555555566666669<>>>ADGJMPSVSPMJGDA>;852222222211111147",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVSPMKHEEB??????????BCCCCFECCCCCCDGHIIIIIILMPSSPMJGGFEB???<963222222469<?BEHKLLORUVVVVVVVVVVWWWWVSPMJGDA>;;8555555666666669<>>>ADGJMPSVSPMJGDA>;852222222211111147",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXWWWWVVVSPMKHEEC@@@@@@AAABCCDDDEB@@@@@@ADEGIIIIILMPPPPPMJJGEB????<9655555578;>ADEHKNORUVVVVVTTTTTTTTTTTSPMJGDA>;;855555566788888;>>>>ADGJMPSVSPMJGDA>;852222222211111147",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXWWWWVVVSPMKHEEC@@@@@@AABBCCFGEB?======>ABDGIIIILMMMMMPPMJGGEB@@@?<9888888:;>ADEEHKNQTWXXXWTQQQQQQQQQQQQQOLIGDA>;:77777777888888;>??ADGJMPSVVSPMJGDA>;852222222211111147",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXWWWWVVVSPMKHEEC@@@@@@AABCCCFEB?<:::::<<>?ADGIIIKKKKKKNPMJGGFCC@@@?<;;;;;;=>ADEEEHKNQTWXXWTQNNNNNNNNNNNNNNLIIFC@=:7777779999999:=???BEHKNQTWVSPMJGDA>;855442200000001147",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXWWWWVVVSPMMKHFC@@@@@@AABCCFFC@=<:::::;<==>ADGIIHHHHHHKNMJGGGFFCCCB?>>>>>>@ADGHHHHKNQTWXXWTQNNNNNMMMMMMNNNLIIFEB?<9999999999999:=@ABEHKNQTWXVSPMJGDA>;855441100000001147",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXWWWWVVVSPMMMKIFCAAAAAAABCFFC@=:::::::;;;;;>ADGHHHHHHHKNMJGGGGGFFFEBAAAAAACDGHHHHHKNQTWUUURQNNLLLJJJJJJKKKKIIIFCB?<9999999999<<=@AADGJMPSVXXXVSPMJGDA>;87441100000002258",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXWWWWVVVSPMMMMLIFDDDDDDDEFIFC@=:::::::;;;;;>ADGHHHHHHHKNMJGGGGGGGGGEDDDDDDFGHKKKKKNQTWURRROONLIIIGGGGGGJKKKIIIIFEB?<<<<<<<<<<??@CDDGJMPSVXXXXVSROLIFC@=:744110000000258;",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXWWWWVVVVSPPPMMJIGGGGGGGHIIFC@=:::::::;;;;;>ADGHHHHHHHKNPMJJJJJJJJJHGGGGGGIJKNNNNNQSVXURQQOOLIFFFFFFFGGIKKKKKKKIHEB??????????BBCFGGJMPSVXXXXXVSROLIFC@=:744110000000369<",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXWWWWVVVVVSSPMMMLJJJJJJJKLIFC@=:::::::;;;;;>ADGHHHHHHHKNQPMMMMMMMMMKJJJJJJLMNPPPPPPPSVURQPOLIFEEEEEEEFFFIKKKKKKKKHEBBBBBBBBBBEEFIJJMPSVXXXXXXVSROLIFC@=:744110000000369<",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXWWWWVVVVVVSPMMMMMMMMMMMMLIFC@=:::::::;;;;;>ADGHHHHHHHKNQSPPPPPMMMMMMMMMMMMMMMMMMMMMPSSRQOOLIFEEECCCCCCFIIIIIJKKKKHEEEEEEEEEEHHILMMPSVXXXXXXXVSSROLIFC@=:7411111233369<?",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXVSPPPPPPPPPPPOLIFC@=:::::::;;;;;>ADGIIIIIIKNQTVSSSPMJJJJJJJJJJJJJJJJJJJJJMPPPPOOLIFEEECCCCCCFFFFFFHHKKKKHFFFFFFFFHKKLOPPSVVXXXXXXXVSSSROLIFC@=:74444456669<?B",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXVSSSSSSSSSSSPMLIFC@=;:::::;;;;=@CFIILLLLLNQTWVVSPMJGGGGGGGGGGGGGGGGGGGGGJMMMMNNKHEEEDCCCCCCCCCCCCEEHKKKJIIFFFFFFILNORSSVVVXXXXXXXVSSSROLIHEC@=:777778999<?BE",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXVVVVVVVVVVSPMLIIFC@=:::::;;;;=@CFIIKMOOOQTWVSSSPMJGGGGGGGGGGGGGGGGGGGGGJJJJJMNKHEEEDCCAA@@@@@@@BBBEHKKKKLIIIIIILOQRUVVVVVXXXXXXXXVUUROLIIHFC@=:::::;<<<?BEF",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXVSPMLIIGFC@=;;;;;;==@CFHIIKMPRRTWVSPPPPMJGGFFFFFFFFFFFFFFFFGGGGGGGGJMKHEEEDCCAA@?????????BEHJJKLLLLLLLOQTUVVVVVVXXXXXXXXXUUROLIIIIFC@=====>???BEFF",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXVSPMLIIGGEC@>>>>>>@@CFGHIIKLORUWVSPMMMMMJGFCCCCCCCCCCCCCCCCDDGGGGGGJMKHEEEDCBAA?<<<<<<==?BEGGGHKLLOOOOPQTWXXXXXXXXXXXXXXXUUUROLLLIIFC@@@@@ABBBEHHH",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXVSPMLIIGGEDCAAAAAACCCCFHHHHKNQTVSPMJJJJJJGFCCCCCCCCCCCCCCCCDDFFFFGGJMKHEEEDB????<<<<<<==?@CDDDEHKLOOOOPQTWXXXXXXXXXXXXXXXXXXUROOLIIHFCCCCCDEEEHHHH",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXVSPMLIIIHEDC@@@@@@@@@@CEGHHKNQTSPMJGGGGGGGFCCCCCCCCCCCCCCCCCCCCCCFGJMKHEEEDB?===<<<<<<==??BBBBCFILOOOOPQTWXXXXXXXXXXXXXXXXXWTTRROLLKIFFFFFGHHHKKKK",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXVSPMMLJJHEDB@@@@@@@@@@@CFHHKNQTSPMJGGGFFFFFCCCCCCCCCCCCCCCCCCCCCCFGJMMKHGGEB?===<<<<<<==??BBBBCCFILOOOPQTWXXXXXXXXXXXXXXXXWTQQQQQOONLIIIIIJKKKNNNN",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXVSPPMJJHEB?>=======@@@CEEGJMPSSPMJGGFCCCCCCCAAAAAAAAAAAABBBBBCCCFGJJJMJGGEB?===<<<<<<==??BBBBBBEHKNPPPSVXXXXXXXXXXXXXXXXVVTQQQQQQQQOLLLLLLLNNQQQQ",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXVSPMJHEB??>========@@ADEGJMPSSPMJGGFCCCCCCCAAAAAAAAAA???????@CCFGIJJJKJHEB?===<<<<<<==??BBBBBBEHKNQSSVXXXXXXXXXXXXXXXXVSSSQQQQQQQQOOLIIIIILOPPPP",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXVSPMJHEB??>========?@ADEGJMPSROMJGGFCCCCAAAAA???>>>>>>>?????@@@CDGJJJKKHEB?===========??BBBBBBEHKNQTVXXXXXXXXXXXXXXXXVSPPPPNNNNNNNLLIFFFFFILOPPP",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVWWWWXXXXXXXXXXVSPMKHEB??>========?@ADEGJMPSROMJGGFCCCCAAAA><<<;;;;;;;=====@@@CDGJJJKKHEB?===========??BBBBBBEHKNQTWWXXXXXXXXXXXXXXXVSPPPPNNNNNNLIIFCCCCCFILOOP",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVWWWWXXXXXXXXXXWTQNKHEB??>========??ADEGJMPSROMJGGFCCCCAAA>;9998888888;=====@@CDGJJJKKHEB?=======>>?@ABBBBBBBEHKNQTWWXXXXXXXXXXXXXXXVSPPOONNNNNLIFFC@@@@@CFILOP",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVWWWWXXXXXXXXXXWTQNKHEB??>========??@CEGJMPSROMJGGFCCCCAA>;888855555558;====?@@CDGJJKKHEB????>>>>>>AAABBBBBBBEHKNQTWWXXXXXXXXXXXXXXXVSPPOONNNNLIFCCA>>>>>@CFILO",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVWWWWXXXXXXXXXXWTQNKHEB??>========>>?BEGJMPSROMJGGFCCCCA>;8555555555558;====?@@CDGJJKKKHEBBBA>>>>>>AABBBBBBBEHKNORUWWXXXXXXXXXXXXXXXVSPPOONNNLIFC@@>=====@CFILO",
    "VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVWWWWXXXXXXXXXXWTQNKHEB???========>>?BEGJMPSSPMJGGECAAAA>;8555555555558;====>>?BDGJMKKKKHEEEDAAAAAADDDDDDDDDGJKNORUWWXXXXXXXXXXXXXXXVSPPOONNLIFC@==;;;;;;>ADGJM",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVWWWWXXXXXXXXXXWTQNKHEB???>=======>>?BEGJMPSSPMJGFCB?>>>>;8555555555558;====>>?BDGJMKKKKJHHHGDDDDDDGGGGGGGGGJKKNORUUUUUUUUUUUUUXXXXXVSPPOONLIFC@=::::::;;>ADGJM",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVWWWWXXXXXXXXXXWTQNKHEB???>======>>>?BEGJMPSROLIFC@@?>>>>;8555555555558;====>>?BDGJMKKKKJJJJJGGGGGGJJJJJJJJJKKKNORRRRRRRRRRRRRRUWXXXVSPPOOMJGDA>;::::::;;>ADGJM",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVWWWWXXXXXXXXXXXVSPMJGDBBB??>>>>>>>>?BEHKNQTROLIFC@@?>>>>;8555555555558;====>>?BDGJMKKKKKKKKKJJJJJJKKKKKKKKKKKKNOPOOOOOOOOOOOOORTUUXVSPPONKHEB?<;::::::;;>ADGJM",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVWWWWXXXXXXXXXXXVSPMJGDCCBB?>>>>>>>>?BEHKNQTROLIFC@@?>>>>;8555555555558;====>>?BDGJMKKKKKKKKKKKKKKKKKKKKKKKKKKKMMMLLLLLLLLLLLLLOQRRUVSPPONKHEB?<;::::::;;>ADGJM",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVWWWWXXXXXXXXXXXXUROLIFCCBBBAAAAAAAABEHKNQTUROLIFC@@?>>>>;855555567778;=====>>?BDGJMKKKKKKKKKKKKKLLLLLLLLLLLMJJJJJIIIIIIIIIIIIILNOORUSPPONKHEB?<;::::::;;>ADGJM",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVWWWWXXXXXXXXXXXXVSPMJGFFEEEDDDDDDDDEHKLORUUROLIFC@@?>>>>>;8887777777:=>>>>>>>ADGJMONNNNNNNLLLLLLLLLLLLLLLLLJGGGGGFFFFFFFFFFFFFIKLLORSPPONKHEB?<;::::::;>ADGJMN",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVWWWWXXXXXXXXXXXXXUROLJIIHHHGGGGGGGGHKLLORUUROLIFC@@?>>>>>>;;;:::::::=@AAAAAAADGJMOOOOOOOOOLLLLLLLLLLLLLLLLJGDDDDDCCCCCCCCCCCCCFHKLORSPPONKHEB?<;;;;;;=>ADGJMNN",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVWWWWXXXXXXXXXXXXXUROLKKKKKKJJJJJJJJKNOORUVSROLIFC@@?>>>>>>>>>=======@AAAAAACCFGJMPRRRRRROONNNNNNNNNNNNNNMJGDAAAAAAAAABBB@@@@@@CFILORSPPONKHEB?<<<<<<>@ADGJMNNN",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWWWWWWWWWWXXXXXXXXXXXXXXXXXXXXXXURONNNNNNMMMMMMMMNQRRUVSPPMKHFC@@?>>>>>>>?@@@@@@@@BCCCCCCCCFGJMPSSSSSROONNNNNNNNNNNNNMJGDA>>>>>>>>>???======@CFILORPPOOMJGDA>>>>>?ACDGJMNNNN",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWWWWWWWWWWXXXXXXXXXXXXXXXXXXXXXXXURQQQQQQPPPPPPPPQTUUVSPMMJHEC@?>>>>>>>>>?@AAAAABBBCCCCCCCCFGJMPPPPPPPQQQQQQQQQQNNNNMJGDA>;;;;;;;;;<<<::::::=@CFILOPPOOOLIFC@@@@@ADFGJMNNNNN",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWWWWWWWWWWXXXXXXXXXXXXXXXXXXXXXXXWUTTTTTTSSSSSSSSTWXVSPMJJGEB@=<;;;;;>????@AAAAABBBCCCCCCFFGGJMMMMMMMMNNNNORRRTQNNNNMJGDA>;;;;;;;;;<<;::::::;>ADGJMPPOOOMLIFCCCCCDGIJMNNNNNN",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWWWWWWWWWWXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVVVVVVVVWXWTQNKHGDB?=:988888;>???@AAAAABBBCCCCCCFGJJMMJJJJJJJKMNNOOOORTQQQNKHEB?<;;;;;;;;;<:::888888;>ADGJMPOOONNLIFFFFFGJLMNNNNNNN",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVVVVVWWWWXWTQNKHEB?<:76555558;>ABBBBBBBBBBCCCCCCFGJMLJGGGGGGGHJLMMMOORUTSPMJGDA>;;;99999999999888888;>ADGJMPOOONNNLIIIIIJMNNNNNNNNN",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXWWWWVVVVVVVVVVVVVVVVVWWWWWTQNKHEB?<97432222258;>ABBCCCCCCCCCCCCCFGJMJGDDDDDDDEHJJJJLORUVSPMJGDA>;;966666666677888888;>ADGJMPRRRQNNNLLLLLMNNNNNNNNNN"
  ];
  function maxDepth(x,z){
    if(!Number.isFinite(x)||!Number.isFinite(z))return .45;
    const u=Math.min(272,Math.max(0,(x+25)*8));
    const v=Math.min(102,Math.max(0,(z+3.72)*8));
    const i=Math.min(271,Math.floor(u)),j=Math.min(101,Math.floor(v));
    const a=rows[j],b=rows[j+1],dx=u-i,dz=v-j;
    const front=a.charCodeAt(i)*(1-dx)+a.charCodeAt(i+1)*dx;
    const back=b.charCodeAt(i)*(1-dx)+b.charCodeAt(i+1)*dx;
    return (front+(back-front)*dz-26)/20;
  }
  root.IslandReefClearance={maxDepth};
})(globalThis);

;
// The reef journal keeps photographs separate from the small island save.
(function(root){
  'use strict';
  const limit=24;
  const names={turtle:'Penyu hijau',clownfish:'Ikan badut',butterflyfish:'Ikan kepe-kepe',
    ray:'Pari elang',octopus:'Gurita karang',view:'Pemandangan'};
  const sites={reef:'Terumbu',fan:'Kipas merah',garden:'Kima biru',arch:'Gerbang karang',
    cave:'Sumur cahaya',west:'Kipas emas',east:'Anemon lentera',wreck:'Bangkai kapal'};
  const known=kind=>typeof kind==='string'&&Object.hasOwn(names,kind);
  function observation(kind,info={}){
    if(!known(kind))return null;
    const {site,night,depth}=info;
    return {kind,site:typeof site==='string'&&Object.hasOwn(sites,site)?site:'reef',
      night:night===true,depth:Number.isFinite(depth)&&depth>=0&&depth<=100?depth:null};
  }
  function restore(rows){
    const list=[];
    for(const row of rows){
      if(!row||!known(row.kind)||typeof row.id!=='string'||!/^\d{1,16}-\d{1,12}$/.test(row.id))continue;
      const {id,at}=row;
      let {image}=row;
      if(image instanceof ArrayBuffer){
        if(image.byteLength<4||image.byteLength>4*1024*1024)continue;
        const bytes=new Uint8Array(image);
        if(bytes[0]!==255||bytes[1]!==216||bytes.at(-2)!==255||bytes.at(-1)!==217)continue;
        image=new Blob([bytes],{type:'image/jpeg'});
      }
      if(!(image instanceof Blob)||image.type!=='image/jpeg'||!image.size||image.size>4*1024*1024)continue;
      if(!Number.isSafeInteger(at)||at<0)continue;
      list.push({...observation(row.kind,row),id,image,at});
    }
    return list.sort((a,b)=>b.at-a.at).slice(0,limit);
  }

  // Read once during the same draw as the shutter. Do not enable
  // preserveDrawingBuffer or hold the WebGL canvas for JPEG encoding.
  function frame(canvas,still){
    if(!canvas.width||!canvas.height)throw Error('No frame');
    const scale=Math.min(1,1440/Math.max(canvas.width,canvas.height));
    still.width=Math.max(1,Math.round(canvas.width*scale));
    still.height=Math.max(1,Math.round(canvas.height*scale));
    const ctx=still.getContext('2d',{alpha:false});
    if(!ctx)throw Error('No canvas');
    ctx.drawImage(canvas,0,0,still.width,still.height);
    return still;
  }
  function connect(){
    return new Promise((resolve,reject)=>{
      const request=root.indexedDB.open('dhikasat-pulau-karya-reef',1);
      request.onupgradeneeded=()=>{
        const db=request.result;
        db.createObjectStore('photos',{keyPath:'id'});
        db.createObjectStore('sightings',{keyPath:'kind'});
      };
      request.onblocked=request.onerror=()=>reject(Error('Journal unavailable'));
      request.onsuccess=()=>{
        request.result.onversionchange=()=>request.result.close();
        resolve(request.result);
      };
    });
  }
  function write(db,stores,action){
    return new Promise((resolve,reject)=>{
      const tx=db.transaction(stores,'readwrite');
      tx.oncomplete=()=>resolve();
      tx.onabort=()=>reject(tx.error);
      try{action(tx)}catch(error){
        // A synchronous exception after the first clear must also roll back
        // the second store, including in browsers with restricted storage.
        try{tx.abort()}catch{}
        reject(error);
      }
    });
  }
  function ledger(open=connect){
    const photos=[],seen=new Map(),temporary=new Set();
    let db,loading;
    // Stored IDs belong to the wall. If a local shot happens to reuse one,
    // assign the local copy a free suffix before exposing both together.
    function reserve(photo,used){
      const prefix=photo.id.split('-')[0]+'-';
      let suffix=0;
      while(used.has(photo.id))photo.id=prefix+suffix++;
      used.add(photo.id);
    }
    // Delay opening IndexedDB until a discovery or journal visit.
    async function load(){
      try{
        const storage=await open();
        const tx=storage.transaction(['sightings','photos'],'readonly');
        const entries=tx.objectStore('sightings').getAll();
        const shots=tx.objectStore('photos').getAll(undefined,limit);
        await new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onabort=reject});
        for(const row of entries.result)if(row&&row.kind!=='view'&&known(row.kind))seen.set(row.kind,observation(row.kind,row));
        // The 24-photo limit applies to the database. On recovery a temporary
        // download must never displace a stored print referenced by the house.
        const stored=restore(shots.result);
        const ids=new Set(stored.map(p=>p.id));
        for(const local of temporary)reserve(local,ids);
        photos.splice(0,photos.length,...stored,...temporary);
        photos.sort((a,b)=>b.at-a.at);
        for(const shot of photos)if(shot.kind!=='view'&&!seen.get(shot.kind))seen.set(shot.kind,observation(shot.kind,shot));
        db=storage;
      }catch{} // A blocked database must not block the dive.
    }
    const ready=()=>loading??=load();
    function sync(existing){
      for(const kind of existing)if(known(kind)&&kind!=='view'&&!seen.has(kind))seen.set(kind,null);
    }
    async function record(info){
      if(!info||info.kind==='view'||seen.get(info.kind))return;
      seen.set(info.kind,info);
      await ready();
      if(!db||seen.get(info.kind)!==info)return;
      try{
        // The first sighting is the journal entry, including across tabs.
        await write(db,['sightings'],tx=>tx.objectStore('sightings').add(info));
      }catch{} // The island save already tracks which species were seen.
    }
    async function save(photo){
      await ready();
      const retry=temporary.has(photo);
      if(retry&&!db)await load();
      if(!retry){
        if(photos.includes(photo))return 'saved';
        if(photos.length>=limit&&!db)return 'full';
        reserve(photo,new Set(photos.map(p=>p.id)));
      }
      let saved=false;
      if(db){
        let full=false;
        try{
          // Some WebKit stores reject Blob writes. Prepare the bytes before
          // opening the transaction, keeping the in-memory Blob for downloads.
          const image=await photo.image.arrayBuffer();
          // Count and insert together, so another tab cannot overfill the roll.
          await write(db,['photos'],tx=>{
            const store=tx.objectStore('photos'),count=store.count();
            count.onsuccess=()=>{
              if(count.result>=limit)full=true;
              // Synchronous write failures happen inside this later callback,
              // beyond the transaction setup's try/catch. Reject via onabort.
              else try{store.add({...photo,image})}catch{tx.abort()}
            };
          });
          if(full)return 'full';
          saved=true;
        }catch{} // The preview and download still work after a quota failure.
      }
      if(retry){
        if(saved)temporary.delete(photo);
        return saved?'saved':'session';
      }
      if(!saved&&photos.length>=limit)return 'full';
      if(!saved)temporary.add(photo);
      photos.unshift(photo);
      return saved?'saved':'session';
    }
    async function remove(photo){
      if(!photos.includes(photo))return false;
      if(!temporary.has(photo)){
        try{await write(db,['photos'],tx=>tx.objectStore('photos').delete(photo.id))}
        catch{return false}
      }
      const i=photos.indexOf(photo);
      if(i>=0)photos.splice(i,1);
      temporary.delete(photo);
      return true;
    }
    async function clear(){
      await ready();
      if(!db)await load();
      if(!db)return false;
      try{
        const counts=[];
        await write(db,['photos','sightings'],tx=>{
          for(const name of ['photos','sightings']){
            const store=tx.objectStore(name);
            store.clear();counts.push(store.count());
          }
        });
        if(counts.some(count=>count.result!==0))return false;
        photos.length=0;seen.clear();temporary.clear();
        return true;
      }catch{db.close?.();db=null;return false}
    }
    return {photos,seen,temporary,sync,record,save,remove,clear,
      get online(){return !!db},get ready(){return ready()}};
  }
  if(typeof module==='object'&&module.exports)module.exports={observation,frame,restore,ledger};
  const scientific={ray:'Aetobatus ocellatus',octopus:'Callistoctopus ornatus'};
  const tips={
    ray:'Saat siang, dari Jalur penyu berbaliklah ke laut lepas. Cari sirip lebar berbintik putih yang melintas di atas pasir.',
    octopus:'Saat malam, sorot pasir di depan haluan bangkai kapal. Cari garis putih dan delapan lengan. Beri ia ruang untuk keluar.',
    turtle:'Pilih Jalur penyu. Saat ia melintas, tekan Ikuti penyu dan tunggu sampai siripnya terbuka.',
    clownfish:'Cari tiga garis putih di balik kipas merah. Diam sebentar di tepi karang.',
    butterflyfish:'Tunggu di mulut gua. Ikan kuning ini berenang beriringan di depan gerbang.'
  };
  const notes={
    ray:'Dari atas, aku bisa menghitung bintik putih di punggungnya. Saat berbelok, ia memperlihatkan perutnya yang pucat.',
    octopus:'Aku berhenti mengayuh. Pelan-pelan ia menjulurkan satu lengan ke pasir, lalu satu lagi.',
    turtle:'Paling kusuka jeda setelah ia mengayuh. Aku ikut berhenti, lalu kami meluncur bersama.',
    clownfish:'Tadi kukira ia sudah pergi. Begitu aku bergeser sedikit, garis putihnya muncul lagi di sela karang.',
    butterflyfish:'Aku mencoba mengikuti satu ikan. Begitu kawanannya berbelok, aku kehilangan jejaknya. Coba lihat ikan paling belakang.'
  };
  function messages(){
    root.IslandI18n.addMessages({
      'Pemandangan':'Scenery','Belum ada foto':'No photos yet',
      'Pari elang':'Eagle ray','Gurita karang':'Reef octopus','Bangkai kapal':'Shipwreck',
      'Cari pari saat siang':'Find the ray by day','Cari gurita saat malam':'Find the octopus at night',
      'Jam pulau berubah ke siang.':'This sets the island clock to daytime.',
      'Jam pulau berubah ke malam dan senter menyala.':'This sets the island clock to night and turns on your torch.',
      [tips.ray]:'By day, turn toward open water from Turtle trail. Watch for broad, white-spotted fins gliding over the sand.',
      [tips.octopus]:'At night, light up the sand in front of the wreck’s bow. Look for white stripes and eight arms. Give it room to come out.',
      [notes.ray]:'From above I could count the white spots on its back. As it banked, I caught a glimpse of its pale belly.',
      [notes.octopus]:'I stopped kicking. Slowly it stretched one arm across the sand, then another.',
      'Pemandangan · Belum ada foto':'Scenery · No photos yet',
      'Bidik celah di langit-langit Sumur cahaya. Coba potret lagi saat malam.':'Aim at the opening above the Skylight. Try the same shot after dark.',
      'Jurnal satwa':'Wildlife journal','Foto selam':'Dive photo','Terumbu':'Reef',
      'Kipas emas':'Golden fans','Anemon lentera':'Lantern anemones',
      'Jenis satwa':'Species','Spesies teramati':'Species observed','Difoto':'Photographed',
      'Sudah diamati':'Observed','Belum diamati':'Not spotted yet','Pertama terlihat':'First sighting',
      'Buka foto':'View photo','Satu foto':'One photo','Foto lagi':'Take another',
      'Membuka jurnal…':'Opening journal…','Menyimpan foto…':'Saving photo…',
      'Foto tersimpan di browser ini.':'Photo saved in this browser.',
      'Foto hanya tersedia selama sesi ini. Unduh sebelum menutup halaman.':'Photo available for this session only. Download it before leaving.',
      'Penyimpanan foto tidak tersedia. Foto baru hanya bertahan selama sesi ini.':'Photo storage is unavailable. New photos will last for this session only.',
      'Jurnal penuh. Unduh foto ini sebelum kembali, lalu hapus satu foto untuk memberi ruang.':'Journal full. Download this shot before going back, then delete a photo to make room.',
      'Kamera belum siap. Bidik lagi.':'The camera isn’t ready. Try another shot.',
      'Pilih foto untuk melihat atau mengunduhnya.':'Select a photo to view or download it.',
      'Arahkan kamera ke satwa ini dan ambil foto.':'Frame this animal and take a photo.',
      [tips.turtle]:'Choose Turtle trail. When it swims past, select Follow turtle and wait for its flippers to spread.',
      [tips.clownfish]:'Look for three white bands behind the red sea fan. Wait by the edge of the coral.',
      [tips.butterflyfish]:'Wait at the cave mouth. These yellow fish swim in formation across the arch.',
      [notes.turtle]:'I love the pause after each stroke. I stop kicking and the two of us glide along together.',
      [notes.clownfish]:'I thought it had gone. I moved a little to one side and there were those white bands between the corals again.',
      [notes.butterflyfish]:'I tried following one fish. As soon as the school turned, I lost it. Try watching the one at the back.'
    });
  }
  // Field drawings help visitors identify a species before their first photo.
  function sketch(kind){
    if(kind==='turtle'||kind==='view'){
      const id=kind==='turtle'?'turtle':'fan';
      return document.getElementById('mooring-sketches').content.querySelector('[data-site="'+id+'"]').cloneNode(true);
    }
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 60 60');svg.setAttribute('aria-hidden','true');
    svg.setAttribute('stroke','#193f3c');svg.setAttribute('stroke-width','1.5');
    svg.setAttribute('stroke-linejoin','round');svg.setAttribute('stroke-linecap','round');
    function path(fill,d){
      const shape=document.createElementNS(svg.namespaceURI,'path');
      shape.setAttribute('fill',fill);shape.setAttribute('d',d);svg.append(shape);return shape;
    }
    if(kind==='ray'){
      path('none','M31 33 Q34 39 30 46 T33 58');
      path('#446472','M2 16 Q9 18 23 15 Q26 13 27 10 Q30 6 33 10 Q34 13 37 15 Q51 18 58 16 Q52 23 43 29 Q34 35 31 35 L29 35 Q23 33 17 29 Q8 23 2 16Z');
      path('none','M25 18 Q22 27 28 32 M35 18 Q38 27 32 32 M27 13 L28 14 M32 14 L33 13');
      for(const [x,y] of [[10,20],[15,22],[19,19],[20,26],[27,20],[27,25],[29,29],[33,22],[38,27],[39,20],[43,24],[48,21]]){
        path('#fcf7da','M'+x+' '+y+'a1.4 1.4 0 1 0 .01 0').setAttribute('stroke','none');
      }
    }else if(kind==='octopus'){
      path('#bc5434','M21 26 C15 19 17 5 28 5 C42 3 42 18 36 25 C41 27 41 35 34 35 L25 35 Q17 32 21 26Z');
      path('#f4d69a','M24 21 Q18 13 27 8 Q23 12 24 21 M31 9 Q38 13 33 22 Q34 14 31 9');
      for(const x of [23,36]){
        path('#ffdf83','M'+x+' 23a4 4 0 1 0 .01 0');
        path('none','M'+(x-2)+' 27h4');
      }
      for(const d of ['M23 32Q17 28 12 30T5 25','M24 33Q14 32 10 39T4 37',
        'M26 34C19 40 24 45 16 48Q11 49 12 45','M28 34Q27 40 25 47T29 55',
        'M31 34C37 45 30 49 36 53','M33 33C40 38 35 48 44 47Q51 45 47 43',
        'M35 32Q42 32 48 37T56 34','M36 31Q42 25 46 28T52 24']){
        path('none',d).setAttribute('stroke-width','4.8');
        const arm=path('none',d);arm.setAttribute('stroke','#d26c41');arm.setAttribute('stroke-width','2.5');
      }
    }else if(kind==='clownfish'){
      path('#dc692e','M22 23C21 14 28 14 31 18Q46 10 43 24M28 35Q40 50 43 36M25 35Q17 45 15 35');
      path('#f59036','M4 29Q21 11 42 26Q46 28 52 22Q60 28 53 38Q48 31 42 34Q18 45 4 31Z');
      path('#fffbdf','M17 21Q21 27 15 37L21 38Q27 29 22 20ZM30 20Q34 29 28 38L35 37Q40 29 35 22ZM42 26Q45 29 42 34L45 33Q48 30 45 27Z');
      path('#e07d35','M22 28Q32 28 28 35L22 32');
      path('none','M7 32 10 31M49 29 53 26M50 31 54 32');
      path('#193f3c','M11 27a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0');
    }else{
      path('#edaf28','M42 27Q52 26 55 22Q59 28 55 36Q51 31 42 32');
      path('#f7d65e','M3 32Q18 17 27 10Q41 8 46 27Q47 34 38 45Q31 54 10 35L4 35Z');
      path('#fdf4ce','M16 21Q33 12 42 27Q44 31 39 36Q26 46 12 31Z');
      path('#254644','M18 18Q14 30 20 42L15 38Q11 33 13 23Z');
      path('none','M20 22 28 32 20 36M26 20 34 30 26 37M33 21 40 29 34 35M50 29 54 29');
      path('#254644','M30 17a4 4 0 1 0 8 0a4 4 0 1 0-8 0');
      path('#fffef6','M12 29a2 2 0 1 0 4 0a2 2 0 1 0-4 0');
    }
    return svg;
  }

  function create({canvas,focus,cue,notify,isDiving,onGuide}){
    messages();
    const {setText:text,setAttribute:label,dialogSwitch}=root.IslandI18n;
    function el(tag,cls,words){
      const n=document.createElement(tag);
      if(cls)n.className=cls;
      if(words)text(n,words);
      return n;
    }
    function button(id,words,fn,cls){
      const b=el('button',cls,words);
      if(id)b.id=id;
      b.type='button';b.addEventListener('click',fn);
      return b;
    }
    const data=ledger(),urls=new Map(),pending=new Set();
    const dialog=el('dialog'),header=el('header'),title=el('h2'),body=el('div','ra-body');
    const close=button('reef-album-close','×',()=>dialog.close());
    label(close,'aria-label','Tutup');
    dialog.id='reef-album';title.id='reef-album-title';title.tabIndex=-1;
    dialog.setAttribute('aria-labelledby',title.id);
    header.append(title,dialogSwitch(),close);dialog.append(header,body);document.body.append(dialog);
    let active='turtle',generation=0,view=0,onChange;
    async function sources(){
      await Promise.all([data.ready,...pending]);
      return {photos:data.photos,temporary:data.temporary,online:data.online};
    }
    function release(){
      for(const url of urls.values())URL.revokeObjectURL(url);
      urls.clear();
    }
    function url(photo){
      if(!urls.has(photo))urls.set(photo,URL.createObjectURL(photo.image));
      return urls.get(photo);
    }
    dialog.addEventListener('close',()=>{
      if(dialog.open)return;
      view++;body.replaceChildren();release();focus?.();
    });
    function page(heading,layout){
      view++;text(title,heading);body.className='ra-body '+layout;
      body.replaceChildren();dialog.scrollTop=0;
      if(!dialog.open)dialog.showModal();
      title.focus({preventScroll:true});
    }
    function metadata(info){
      const row=el('p','ra-meta');
      row.append(el('span','',sites[info.site]),el('span','',info.night?'Malam':'Siang'));
      if(info.depth!==null)row.append(el('span','',info.depth.toFixed(1)+' m'));
      return row;
    }
    function image(photo){
      const img=el('img');
      label(img,'alt',names[photo.kind]+' · '+sites[photo.site]);
      img.src=url(photo);return img;
    }
    function countText(n){return n===1?'Satu foto':n+' foto'}
    function journal(kind){
      active=kind;
      page('Jurnal satwa','ra-book');
      const index=el('nav'),main=el('section','ra-page'),summary=el('div','ra-counts');
      label(index,'aria-label','Jenis satwa');
      summary.append(el('span','', 'Spesies teramati'),el('strong','',data.seen.size+' / '+(Object.keys(names).length-1)));
      index.append(summary);
      const buttons=new Map();
      function choose(id){
        active=id;main.replaceChildren();
        for(const [key,b] of buttons)b.setAttribute('aria-pressed',String(key===id));
        const first=data.seen.get(id),found=data.seen.has(id);
        const list=data.photos.filter(p=>p.kind===id);
        const heading=el('h3','',names[id]);
        const status=el('small','ra-status',list.length?countText(list.length):id==='view'?'Belum ada foto':found?'Sudah diamati':'Belum diamati');
        const sub=el('div','ra-species');sub.append(heading,status);
        main.append(sub);
        if(scientific[id]){
          main.append(el('i','ra-science',scientific[id]));
          if(isDiving?.()&&onGuide){
            const guide=button('reef-wild-guide',id==='ray'?'Cari pari saat siang':'Cari gurita saat malam',()=>{
              dialog.close();onGuide(id);
            });
            const notice=el('small','ra-help',id==='ray'?'Jam pulau berubah ke siang.':
              'Jam pulau berubah ke malam dan senter menyala.');
            notice.id='reef-guide-notice';guide.setAttribute('aria-describedby',notice.id);
            main.append(guide,notice);
          }
          main.append(el('p','ra-story',tips[id]));
        }
        if(list.length){
          const prints=el('div','ra-prints');
          for(const photo of list){
            const b=button(null,null,()=>detail(photo,false));
            b.dataset.photo=photo.id;b.append(image(photo));
            label(b,'aria-label','Buka foto · '+names[id]+' · '+sites[photo.site]+' · '+(photo.night?'Malam':'Siang'));
            prints.append(b);
          }
          main.append(prints,el('p','ra-help','Pilih foto untuk melihat atau mengunduhnya.'));
        }else{
          const art=el('div','ra-plate');art.append(sketch(id));main.append(art);
          if(found)main.append(el('p','ra-help','Arahkan kamera ke satwa ini dan ambil foto.'));
        }
        if(first){
          const line=metadata(first);line.prepend(el('strong','','Pertama terlihat'));main.append(line);
        }
        if(id!=='view'){
          if(found||!scientific[id])main.append(el('p','ra-story',found?notes[id]:tips[id]));
        }
        else if(!list.length)main.append(el('p','ra-story','Bidik celah di langit-langit Sumur cahaya. Coba potret lagi saat malam.'));
        if(!data.online)main.append(el('p','ra-warning','Penyimpanan foto tidak tersedia. Foto baru hanya bertahan selama sesi ini.'));
      }
      for(const [id,name] of Object.entries(names)){
        const b=button(null,null,()=>choose(id));
        const saved=data.photos.some(p=>p.kind===id);
        const status=saved?'Difoto':id==='view'?'Belum ada foto':data.seen.has(id)?'Sudah diamati':'Belum diamati';
        const caption=el('span');
        caption.append(el('strong','',name),el('small','',status));
        b.dataset.species=id;label(b,'aria-label',name+' · '+status);
        b.append(sketch(id),caption);index.append(b);buttons.set(id,b);
      }
      body.append(index,main);
      choose(kind);
    }
    async function open(){
      page('Jurnal satwa','ra-loading');
      body.append(el('p','','Membuka jurnal…'));
      const token=view;
      await Promise.all([data.ready,...pending]);
      if(view!==token||!dialog.open)return;
      journal(data.photos[0]?.kind||data.seen.keys().next().value||active);
    }
    function detail(photo,fresh,state,still){
      active=photo.kind;
      page('Foto selam','ra-detail');
      const side=el('section'),print=el('div','ra-photo');
      const tools=el('div','ra-tools'),status=el('p','ra-feedback');
      const back=button('reef-photo-journal','Jurnal satwa',()=>journal(active));
      const download=el('a','ra-primary','Unduh JPG');
      download.id='reef-photo-download';
      status.setAttribute('role','status');
      print.append(still||image(photo));
      side.append(el('h3','',names[active]),metadata(photo),status,tools,
        el('p','ra-help',root.IslandControlPanel.photoPrivacy));
      body.append(print,side);
      if(fresh)tools.append(button('reef-photo-again','Foto lagi',()=>dialog.close()));
      tools.append(back);
      if(!fresh)tools.append(button('reef-photo-delete','Hapus foto',()=>{
        text(status,'Hapus foto ini?');
        const cancel=button('reef-photo-cancel','Batalkan',()=>detail(photo,false));
        const remove=button('reef-photo-confirm','Hapus foto',async()=>{
          remove.disabled=cancel.disabled=true;
          const token=view;
          const ok=await data.remove(photo);
          if(ok)onChange?.();
          if(!dialog.open||view!==token)return;
          if(ok)journal(active);
          else{remove.disabled=cancel.disabled=false;text(status,'Foto belum terhapus. Periksa izin penyimpanan browser.')}
        },'ra-remove');
        tools.replaceChildren(cancel,remove);cancel.focus();
      },'ra-remove'));
      const token=view;
      function finish(result){
        if(token!==view||!dialog.open)return;
        download.href=url(photo);
        download.download='pulau-karya-'+photo.kind+'-'+photo.id+'.jpg';
        back.disabled=false;
        tools.prepend(download);
        if(result==='full')text(status,'Jurnal penuh. Unduh foto ini sebelum kembali, lalu hapus satu foto untuk memberi ruang.');
        else if(data.temporary.has(photo)){
          text(status,'Foto hanya tersedia selama sesi ini. Unduh sebelum menutup halaman.');
          const retry=button('reef-photo-retry','Coba lagi',async()=>{
            retry.disabled=true;
            const blocked=!data.online;
            const result=await data.save(photo);
            if(result==='saved'||blocked&&data.online)onChange?.();
            if(view!==token||!dialog.open)return;
            retry.remove();finish(result);
          });
          tools.append(retry);
        }
        else text(status,'Foto tersimpan di browser ini.');
      }
      if(!still)finish(state);
      else{
        text(status,'Menyimpan foto…');
        back.disabled=true;
      }
      return finish;
    }
    function capture(info){
      if(dialog.open||!info)return false;
      const sighting=observation(info.kind===null?'view':info.kind,info);
      if(!sighting)return false;
      let still;
      try{
        still=frame(canvas,el('canvas'));
        const at=Date.now(),id=at+'-'+Math.floor(Math.random()*1e10);
        const photo={...sighting,at,id},session=generation;
        const finish=detail(photo,true,null,still);
        const token=view;
        // Opening the journal immediately after dismissing the shutter must
        // wait for this frame. Resetting the game invalidates pending JPEGs.
        const job=new Promise(resolve=>still.toBlob(resolve,'image/jpeg',.9))
          .then(async blob=>{
            if(generation!==session)return;
            if(!blob?.size||blob.type!=='image/jpeg')throw Error('No JPEG');
            photo.image=blob;
            data.record(sighting);
            const result=await data.save(photo);
            if(generation===session){
              if(result!=='full')onChange?.();
              finish(result);
            }
          }).catch(()=>{
            if(generation!==session)return;
            if(dialog.open&&view===token)dialog.close();
            notify?.('Kamera belum siap. Bidik lagi.');
          }).finally(()=>pending.delete(job));
        pending.add(job);
        cue?.();return true;
      }catch{
        dialog.close();notify?.('Kamera belum siap. Bidik lagi.');return false;
      }
    }
    async function clear(){
      generation++;
      if(dialog.open)dialog.close();
      release();await Promise.allSettled([...pending]);
      const ok=await data.clear();
      if(ok)onChange?.();
      return ok;
    }
    return {open,capture,sources,watch(fn){onChange=fn},record:(kind,info)=>data.record(observation(kind,info)),
      sync:data.sync,isOpen:()=>dialog.open,count:()=>data.photos.length,clear};
  }
  root.IslandReefAlbum={create,names,sites};
})(globalThis);

;
// Local metres, depth positive down. The open-water sheet includes the
// wreck roof. Below it a second, independent band follows the broken cabin.
(function(root){
  'use strict';
  const bell={x:-20,y:-1.95,z:0,view:{x:-18.2,z:0,depth:2.10}};
  const exit={x:-8,z:0,depth:.45},deck={x:-15.67,z:0,depth:2.1};
  const zone=p=>p.x<exit.x;
  const corridor=p=>p.z>=-3.400001&&p.z<=3.100001;
  const inReef=p=>p.z>=-3.720001&&Math.hypot(p.x,p.z)<=9.000001;
  const inReach=p=>p.x>=-25.000001&&p.x<=exit.x&&corridor(p);
  const valid=p=>p.x<=exit.x&&inReef(p)||inReach(p);
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const width=x=>x<-17.67?1.04:.61;
  const inside=(p,d)=>d>=1.65&&p.x>=-19.26&&p.x<=-16.50&&Math.abs(p.z)<=width(p.x);
  const onDeck=p=>p.x> -16.50&&p.x<=-14.85&&Math.abs(p.z)<=.61;
  function limits(p,d){
    if(inside(p,d))return [1.70,2.55];
    if(onDeck(p))return [.30,2.55];
    return [.30,root.IslandReefClearance.maxDepth(p.x,p.z)];
  }
  function move(p,q,limit,d){
    let {x,z}=q;
    const length=Math.hypot(x-p.x,z-p.z);
    if(length>limit){x=p.x+(x-p.x)*limit/length;z=p.z+(z-p.z)*limit/length}
    // Keep the original circular swim area and join it to the wreck. At
    // the two concave corners, slide along an edge of the region we
    // started in. Snapping to the other edge could exceed the stroke.
    z=Math.max(z,-3.72);
    const radius=Math.hypot(x,z);
    if(radius>9&&!valid({x,z})){
      const u=clamp(x,-25,exit.x),v=clamp(z,-3.4,3.10);
      if(!inReef(p)||inReach(p)&&Math.hypot(x-u,z-v)<radius-9){x=u;z=v}
      else{x=x*9/radius;z=z*9/radius}
    }
    if(inside(p,d)){
      x=Math.max(-19.26,x);
      if(Math.abs(p.z)>.61&&x>=-17.67)x=-17.6700001;
      z=clamp(z,-width(x),width(x));
    }else if(onDeck(p)&&d>=1.65&&x<=-16.50){
      z=clamp(z,-.61,.61);
    }
    return {x,z};
  }
  function rescue(p,d){
    if(!Number.isFinite(p?.x)||!Number.isFinite(p?.z)||!valid(p))return {...exit};
    const [top,bottom]=limits(p,d);
    return {x:p.x,z:p.z,depth:Number.isFinite(d)&&d>=top&&d<=bottom?d:.45};
  }
  // Stateless waypoints allow a cancelled or reloaded route to be resumed
  // from either side of the narrow hatch. Always ascend outside the roof.
  function guide(p,d,leaving){
    if(inside(p,d)){
      if(Math.abs(p.z)>.003)return {x:p.x,z:0,depth:2.1};
      return leaving?deck:bell.view;
    }
    if(!leaving&&Math.abs(p.z)<.003&&p.x>=-16.50&&p.x<=deck.x+.003){
      if(Math.abs(d-deck.depth)>.003)return {x:p.x,z:0,depth:deck.depth};
      return bell.view;
    }
    if(Math.abs(d-.45)>.003)return {x:p.x,z:p.z,depth:.45};
    if(leaving||!corridor(p))return exit;
    return {...deck,depth:.45};
  }
  root.IslandWreck={bell,zone,valid,inside,limits,move,guide,rescue};
})(globalThis);

;
// Local metres in reef.py. Guided routes follow the centre line. Manual
// depth is independent between the seabed and the underside of each vault.
(function(root){
  'use strict';
  if(!root.IslandWreck&&typeof require==='function')require('./wreck.js');
  const wreck=root.IslandWreck;
  const center=-.31,lip=-3.72,end=-12.85;
  const mouth={x:center,z:lip},well={x:center,z:-11.22},fork={x:center,z:-12};
  const branches={
    west:{x:center-5.55,z:fork.z},
    east:{x:center+5.55,z:fork.z}
  };
  const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
  const mix=(a,b,t)=>a+(b-a)*clamp(t,0,1);
  function width(z){
    if(z>=-7.6)return .36;
    if(z>=-9.2)return mix(.36,.85,(-z-7.6)/1.6);
    return mix(.85,1.2,(-z-9.2)/2.2);
  }
  function depth(z){
    const u=clamp((lip-z)/1.48,0,1);
    return -.45-2.15*u*u*(3-2*u);
  }
  function inCave(p){return p.z<lip-1e-6}
  // Side galleries overlap the main chamber by ten centimetres.
  const sideWidth=d=>mix(.38,.75,(d-4.7)/.8);
  const branch=p=>Math.abs(p.x-center)>1.2+1e-6&&inCave(p)?(p.x<center?'west':'east'):null;
  function sideContains(p){
    const d=Math.abs(p.x-center);
    return d<=6.6+1e-6&&Math.abs(p.z-fork.z)<=sideWidth(d)+1e-6;
  }
  function limits(p,d){
    if(wreck.zone(p))return wreck.limits(p,d);
    if(!inCave(p))return [.30,root.IslandReefClearance.maxDepth(p.x,p.z)];
    // Through the arch the ceiling descends towards the sand. The side
    // galleries have room to rise a little further under the vaulted rock.
    if(p.z>=-5.2){
      const slope=(lip-p.z)/.6;
      return [Math.max(.30,-depth(p.z)-mix(.15,.12,slope)),mix(root.IslandReefClearance.maxDepth(p.x,lip),2.73,slope)];
    }
    return [mix(2.48,2.4,(-p.z-7.8)/2.9),mix(2.73,2.85,(-p.z-7.8)/2.9)];
  }
  function valid(p){
    if(!Number.isFinite(p.x)||!Number.isFinite(p.z))return false;
    return inCave(p)?p.z>=end-.000001&&(Math.abs(p.x-center)<=width(p.z)+1e-6||sideContains(p)):
      Math.hypot(p.x,p.z)<=9.000001||wreck.valid(p);
  }
  // Bound the actual distance travelled, including the vertical component
  // on the ramp. A glancing collision slides along the nearest wall.
  function move(p,q,limit,d){
    if(wreck.zone(p)||wreck.zone(q))return wreck.move(p,q,limit,d);
    let {x,z}=q;
    if(branch(p)||inCave(p)&&sideContains(q)&&Math.abs(x-center)>1.2){
      x=clamp(x,center-6.6,center+6.6);
      const gap=sideWidth(Math.abs(x-center));
      if(Math.abs(x-center)>1.2)z=clamp(z,fork.z-gap,fork.z+gap);
      const d=Math.hypot(x-p.x,z-p.z);
      if(d>limit){x=mix(p.x,x,limit/d);z=mix(p.z,z,limit/d)}
      return {x,z};
    }
    if(inCave(q)||inCave(p)){
      if(!inCave(p)&&Math.abs(x-center)>.36)z=lip;
      else{
        z=Math.max(z,end);
        const gap=width(z);
        x=clamp(x,center-gap,center+gap);
        const d=Math.hypot(x-p.x,z-p.z,depth(z)-depth(p.z));
        if(d>limit){
          const k=limit/d;
          z=mix(p.z,z,k);x=mix(p.x,x,k);
          x=clamp(x,center-width(z),center+width(z));
        }
      }
    }
    if(z>=lip){
      const scale=Math.max(1,Math.hypot(x,z)/9);
      x/=scale;z/=scale;
    }
    return {x,z};
  }
  root.IslandReefChannel={mouth,well,fork,branches,branch,width,depth,limits,inCave,valid,move};
})(globalThis);

;
// Surface journeys share the island's metre grid. The reef has a local origin
// so a saved dive doesn't change the outdoor walker or the coastline.
(function(root){
  'use strict';
  const {sin,cos,hypot,atan2,PI}=Math;
  const clamp=(x,lo,hi)=>Math.max(lo,Math.min(x,hi));
  const smooth=t=>t*t*(3-2*t);
  const wrap=x=>atan2(sin(x),cos(x));
  const bearing=(a,b)=>atan2(b.x-a.x,a.z-b.z);
  const distance=(a,b)=>hypot(b.x-a.x,b.z-a.z);
  const coast=root.ISLAND_MAP.coast;
  const modes=['boat','swim','snorkel','surf'];
  const species=['turtle','clownfish','butterflyfish'];
  const wildlife=[...species,'ray','octopus'];
  const course={
    boat:[[-19,24],[-53,15],[-76,-14],[-69,-50],[-9,-62],[67,-43],[80,-3],[37,49],[-10,49]],
    swim:[[-14,25],[-19,29],[-12,32]]
  };
  const gates=[[-.5,10],[2.5,20],[-2.5,30],[1.6,40]];
  const totals={boat:course.boat.length,swim:course.swim.length,snorkel:species.length,surf:gates.length};
  const point=([x,z])=>({x,z});
  const start={boat:{x:-6.6,z:25.25},swim:{x:-9,z:27},snorkel:{x:0,z:3}};
  // The surf break runs diagonally toward the open west beach.
  const face=atan2(1,2);
  const track=(s,d)=>({x:-28.6+(s-46)*sin(face)+d*cos(face),z:18.8-(s-46)*cos(face)+d*sin(face)});
  const runout=s=>smooth(clamp((46-s)/6,0,1));
  const water=point(root.ISLAND_MAP.beach.water);
  const reefOrigin={x:-31.5,z:26.5};
  const reefPoint=p=>({x:p.x+reefOrigin.x,z:p.z+reefOrigin.z});
  // The subject and framing position are both in reef.py's local metres.
  // Each stop faces a gap in the rocks, keeping the snorkeller above the reef.
  const habitats={
    fan:{x:-3.22,z:3.24,y:-1.67,view:{x:-1.61,z:3}},
    garden:{x:4.54,z:1.51,y:-1.99,view:{x:3.55,z:2.83}},
    arch:{x:-.31,z:-6.41,y:-2.31,view:{x:-.31,z:-3.72}},
    cave:{x:-.31,z:-13.62,y:-2.01,view:{x:-.31,z:-11.22}},
    west:{x:-7.71,z:-12,y:-2.54,view:{x:-5.86,z:-12}},
    east:{x:7.09,z:-12,y:-2.54,view:{x:5.24,z:-12}}
  };
  const siteIds=Object.keys(habitats);
  const destinations={snorkel:reefPoint(start.snorkel),surf:track(0,0)};
  function markersFor(mode,travel=0,count=0,reefActive=true){
    if(mode==='snorkel')return [{...destinations.snorkel,scale:.54,active:reefActive}];
    if(mode==='surf'){
      const next=gates.find(([,s])=>s>travel);
      return gates.flatMap(([d,s])=>[-2.15,2.15].map(o=>({...track(s,d+o),scale:.54,active:s===next?.[1]})));
    }
    return course[mode].map((p,i)=>({...point(p),active:i===count,scale:mode==='boat'?1:.48}));
  }
  const alignmentRadius=1.3;
  const shoreModes={
    swim:['outbound','finished','return','landed'],
    surf:['outbound','ready','ride','finished','return','landed'],
    snorkel:['outbound','ready','dive','return','landed']
  };
  const within=(value,lo,hi)=>Number.isFinite(value)&&value>=lo&&value<=hi;
  const channel=p=>within(p?.x,-29.4,-27.9)&&within(p.z,15.55,water.z);
  const validLaunch=p=>channel(p)&&p.z<=15.8&&Number.isFinite(p.yaw)&&within(p.eyeY,-2,2);
  function navigable(x,z,boat){
    if(!Number.isFinite(x)||!Number.isFinite(z)||Math.abs(x)>90||z>64||z< -75)return false;
    // Leave room for the landing, the moored boat and its tender.
    if(x> -3.5&&x<4&&z>14&&z<26.3)return false;
    const margin=boat?6.2:5;
    let inside=false;
    for(let i=0,j=coast.length-1;i<coast.length;j=i++){
      const [ax,az]=coast[j],[bx,bz]=coast[i],dx=bx-ax,dz=bz-az;
      if((az>z)!==(bz>z)&&x<ax+(z-az)*dx/dz)inside=!inside;
      if(x<Math.min(ax,bx)-margin||x>Math.max(ax,bx)+margin||z<Math.min(az,bz)-margin||z>Math.max(az,bz)+margin)continue;
      const t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1);
      if((x-ax-t*dx)**2+(z-az-t*dz)**2<margin*margin)return false;
    }
    return !inside;
  }
  // Check connecting segments only when engaging the pilot. The outer circuit
  // provides waypoints on both shores without quantising the player's movement.
  const offshore=course.boat.map(point);
  function route(from,goal,boat){
    function clear(a,b){
      const count=Math.ceil(distance(a,b)/.45);
      for(let i=1;i<count;i++){
        if(!navigable(a.x+(b.x-a.x)*i/count,a.z+(b.z-a.z)*i/count,boat))return false;
      }
      return true;
    }
    if(clear(from,goal))return [goal];
    const nodes=[from,...offshore,goal],end=nodes.length-1;
    const costs=nodes.map(()=>Infinity),prev=[],visited=new Set();
    costs[0]=0;
    while(visited.size<nodes.length){
      let k=-1;
      for(let j=0;j<nodes.length;j++)if(!visited.has(j)&&costs[j]<(costs[k]??Infinity))k=j;
      if(k<0)return [];
      if(k===end){
        const path=[];
        for(let i=k;i!==0;i=prev[i])path.unshift(nodes[i]);
        return path;
      }
      visited.add(k);
      for(let j=1;j<=end;j++){
        if(visited.has(j))continue;
        const d=costs[k]+distance(nodes[k],nodes[j]);
        if(d>=costs[j]||!clear(nodes[k],nodes[j]))continue;
        costs[j]=d;prev[j]=k;
      }
    }
    return [];
  }
  // In the browser these modules precede sea.js in the static bundle.
  if(typeof module==='object'&&module.exports){
    require('./boat-dive.js');require('./reef-life.js');require('./reef-channel.js');require('./reef-clearance.js');
  }
  const localReef=p=>({x:p.x-reefOrigin.x,z:p.z-reefOrigin.z});
  const guides=[...siteIds,'turtle','exit','surface','shore','wreck','out','ray','octopus'];
  const wreck=root.IslandWreck;
  const wreckSite=()=>root.IslandDive.site('wreck');
  const wildStop=id=>id==='ray'||id==='octopus';
  const trench=root.IslandReefChannel;
  function create(saved={}){
    saved=saved||{};
    const log={};
    for(const m of modes)log[m]=Number.isInteger(saved.log?.[m])?clamp(saved.log[m],0,totals[m]):0;
    const earned=new Set(['boat','swim'].filter(m=>log[m]===totals[m]||(Array.isArray(saved.earned)&&saved.earned.includes(m))));
    const seen=new Set(wildlife.filter(k=>Array.isArray(saved.seen)&&saved.seen.includes(k)));
    // Bonus sightings belong in the journal. Keep the original stamp attainable.
    const stamp=()=>species.filter(id=>seen.has(id)).length;
    log.snorkel=stamp();
    let bellLogged=saved.bellLogged===true,torch=saved.torch===true;
    const reefNotes=new Set(Array.isArray(saved.reefNotes)?saved.reefNotes.filter(id=>siteIds.includes(id)):[]);
    let reefGuide=null,restoreGuide=saved.mode==='snorkel'&&guides.includes(saved.reefGuide)?saved.reefGuide:null;
    let mode=null,pos={},speed=0,turn=0,yaw=0,pitch=0,glance=0,time=0,diveStart=0,stroke=0;
    let riding=false,travel=0,lateral=0,score=0,auto=false,blocked=false,stranded=false,flash='',until=0;
    let leg=[],launch=null,phase=null,swell=0;
    const fromBoat=()=>launch?.kind==='boat';
    const filming=()=>phase==='plunge'||phase==='climb';
    const berth=()=>root.IslandDive.site(launch?.site);
    let diveDepth=.45,verticalSpeed=0;
    const caveRoute=id=>id==='cave'||id==='east'||id==='west';
    const surfacing=id=>id==='surface'||id==='shore';
    let school=null,hold=false,flow={x:0,z:0},restoreDive=true;
    const marine=()=>school??=root.IslandReefLife.create();
    const locations={};
    for(const m of ['boat','swim','snorkel']){
      const p=saved.locations?.[m];
      if(p&&Number.isFinite(p.yaw)&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&
          (m==='snorkel'?trench.valid(p):navigable(p.x,p.z,m==='boat')))
        locations[m]={x:p.x,z:p.z,yaw:wrap(p.yaw)};
      if(m==='snorkel'&&locations[m]&&within(p.pitch,-1.34,1.32))locations[m].pitch=p.pitch;
    }
    function snapshot(){
      if(fromBoat()&&mode==='boat')locations.boat={...pos,yaw};
      if(!phase&&mode&&mode!=='surf')locations[mode]={...pos,yaw};
      if(mode==='snorkel'&&!phase)locations.snorkel.pitch=pitch;
      const data={mode,bellLogged,torch,locations:{...locations},log:{...log},seen:[...seen],earned:[...earned],reefGuide,reefNotes:[...reefNotes]};
      if(isDiving()){
        data.reefTime=time-diveStart;
        data.reefDepth=diveDepth;
        data.hold=hold;
      }
      if(phase)data.journey={mode,launch:{...launch},phase,pos:{...pos},yaw,pitch,glance,auto,
        speed,turn,time,diveStart,stroke,travel,lateral,score,swell};
      return data;
    }
    function record(m){return earned.has(m)?totals[m]:log[m]}
    function marker(){
      if(fromBoat()&&phase!=='dive'){
        if(phase==='cruise')return berth().anchor;
        if(phase==='pickup')return berth().pickup;
        return;
      }
      if(phase==='landed'||phase==='finished')return;
      if(phase==='return')return {x:launch.x,z:launch.z};
      if(phase==='outbound'&&mode!=='swim')return destinations[mode];
      if(mode==='snorkel'){
        if(phase==='ready')return;
        if(reefGuide){
          if(leaving()||!atWreck()&&caveRoute(reefGuide))return globalPoint(caveTarget());
          if(wreckTrip())return globalPoint(wreckTarget());
          if(surfacing(reefGuide))return;
          if(reefGuide==='turtle')return globalPoint(root.IslandReefLife.turtle(elapsed()));
          return globalPoint(habitats[reefGuide].view);
        }
        if(inCave()||atWreck())return;
        const kind=species.find(id=>!seen.has(id));
        const animal=kind&&root.IslandReefLife.subject(kind,elapsed());
        return animal&&globalPoint(animal);
      }
      if(mode==='surf'){
        const gate=gates.find(([,s])=>s>travel);
        return gate&&track(gate[1],gate[0]);
      }
      if(course[mode]&&log[mode]<totals[mode])return point(course[mode][log[mode]]);
    }
    function select(next,entry){
      snapshot();
      mode=modes.includes(next)?next:null;
      diveDepth=.45;verticalSpeed=0;
      reefGuide=null;school?.reset();flow={x:0,z:0};
      const pending=restoreGuide,resuming=mode==='snorkel'&&saved.mode===mode&&restoreDive;
      restoreGuide=null;restoreDive=false;hold=resuming&&saved.hold===true;
      function restore(){
        if(!isDiving())return;
        const p=local();
        diveDepth=-trench.depth(p.z);
        if(!resuming)return;
        if(atWreck()){
          const safe=wreck.rescue(p,Number.isFinite(saved.reefDepth)?saved.reefDepth:.45);
          pos=globalPoint({x:safe.x,z:safe.z});diveDepth=safe.depth;
        }
        const [top,bottom]=trench.limits(local(),saved.reefDepth);
        if(!atWreck()&&within(saved.reefDepth,top,bottom))diveDepth=saved.reefDepth;
        if(pending==='out'&&!atWreck())return;
        if(pending==='exit'&&!inCave())return;
        if(pending==='surface'&&!phase||pending==='shore'&&(!phase||fromBoat()))return;
        reefGuide=pending;
      }
      speed=turn=glance=travel=lateral=score=until=swell=0;
      auto=blocked=stranded=riding=false;flash='';
      leg=[];launch=phase=null;
      if(!mode)return;
      const at=entry?.launch??entry;
      if(at?.kind==='boat'){
        if(entry.phase){
          launch={kind:'boat',site:root.IslandDive.site(at.site).id};
          if(resume(entry)){
            restore();
            return;
          }
          mode='boat';launch=null;
        }else if(mode==='boat'){
          const p=locations.boat||start.boat;
          pos={x:p.x,z:p.z};yaw=p.yaw??-PI/2;pitch=-.206;
          launch={kind:'boat',site:root.IslandDive.site(at.site).id};phase='cruise';guide();
          if(!auto)castOff();
          return;
        }
      }
      if(shoreModes[mode]&&validLaunch(at)){
        launch={x:at.x,z:at.z,yaw:wrap(at.yaw),eyeY:at.eyeY};
        if(resume(entry)){
          restore();
          return;
        }
        pos={x:at.x,z:at.z};yaw=launch.yaw;pitch=-.13;
        depart();return;
      }
      if(mode==='snorkel'){
        if(resuming&&within(saved.reefTime,0,1e9))time=saved.reefTime;
        diveStart=resuming?0:time;
      }
      if(mode==='surf'){
        pos=track(0,0);yaw=face;pitch=-.29;return;
      }
      const s=locations[mode]||start[mode];
      pos={x:s.x,z:s.z};
      yaw=s.yaw??(mode==='snorkel'?0:bearing(pos,marker()||point(course[mode][0])));
      pitch=mode==='snorkel'?(s.pitch??-.32):mode==='boat'?-.206:-.13;
      restore();
    }
    function show(message,seconds=2.1){flash=message;until=time+seconds}
    function discover(kind){
      if(mode!=='snorkel'||(phase&&phase!=='dive')||!wildlife.includes(kind))return;
      const fresh=!seen.has(kind);
      seen.add(kind);log.snorkel=stamp();show(kind);
      return fresh;
    }
    const isDiving=()=>mode==='snorkel'&&(!phase||phase==='dive');
    const globalPoint=p=>phase==='dive'?reefPoint(p):p;
    const elapsed=()=>time-diveStart;
    const local=()=>phase==='dive'?localReef(pos):pos;
    const inCave=()=>isDiving()&&trench.inCave(local());
    const atWreck=()=>isDiving()&&wreck.zone(local());
    const inCabin=()=>atWreck()&&wreck.inside(local(),diveDepth);
    const wreckTrip=()=>!inCave()&&(atWreck()||reefGuide==='wreck'||reefGuide==='out'||wildStop(reefGuide));
    const reefEye=()=>{const p=local();return [p.x,-diveDepth,p.z]};
    const leaving=()=>inCave()&&!caveRoute(reefGuide);
    function caveTarget(){
      const p=local(),side=trench.branch(p);
      if(side&&reefGuide!==side)return trench.fork;
      if(leaving()||(!inCave()&&distance(p,trench.mouth)>=.015))return trench.mouth;
      if(reefGuide==='cave')return trench.well;
      if(!side&&Math.abs(p.z-trench.fork.z)>.05)return trench.fork;
      return trench.branches[reefGuide];
    }
    function reefFocus(){
      if(!isDiving()||reefGuide)return null;
      if(atWreck()){
        if(!inCabin())return null;
        const d=distance(local(),wreck.bell),azimuth=wrap(bearing(local(),wreck.bell)-yaw-glance);
        const elevation=atan2(wreck.bell.y+diveDepth,d)-pitch;
        return d<3.1&&hypot(azimuth,elevation)<.26?'wreck':null;
      }
      for(const key of siteIds){
        if(inCave()!==caveRoute(key))continue;
        if(caveRoute(key)&&key!==(trench.branch(local())||'cave'))continue;
        const site=habitats[key],goal=globalPoint(site),d=distance(pos,goal);
        if(d<.64||d>3.2)continue;
        const horizontal=wrap(bearing(pos,goal)-yaw-glance);
        const vertical=atan2(site.y+diveDepth,d)-pitch;
        if(hypot(horizontal,vertical)<.24)return key;
      }
      return null;
    }
    function noteReef(id){
      if(!id||reefFocus()!==id||reefNotes.has(id))return false;
      if(id==='wreck'){
        if(bellLogged)return false;
        bellLogged=true;return true;
      }
      reefNotes.add(id);
      return true;
    }
    function guideReef(id){
      if(!isDiving()||(id!==null&&!siteIds.includes(id)&&id!=='turtle'&&id!=='wreck'&&!wildStop(id)&&!(id==='out'&&atWreck())&&!(id==='exit'&&inCave())))return false;
      hold=false;
      reefGuide=id;turn=0;until=0;
      return true;
    }
    // Track the animal from a respectful distance, braking as it turns
    // towards us. No position or heading on the turtle is changed by tracking.
    function followTurtle(dt){
      const a=root.IslandReefLife.turtle(elapsed()),p=local();
      const angle=bearing(p,a),delta=wrap(angle-yaw),d=distance(p,a);
      yaw=wrap(yaw+clamp(delta,-dt*1.8,dt*1.8));
      pitch=approach(pitch,atan2(a.y+.45,Math.max(d,.7)),dt*.85);
      const pace=clamp((d-2)*1.6,-.72,1.51)*clamp(1.6-Math.abs(delta),0,1);
      speed=approach(speed,pace,dt*2.7);
      stroke+=dt*(.6+2.15*Math.abs(speed));
      const step=dt*speed;
      const next={x:p.x+sin(angle)*step,z:p.z-cos(angle)*step};
      const back=fromBoat()?berth().pickup.z-reefOrigin.z:8.8;
      next.z=clamp(next.z,Math.min(p.z,trench.mouth.z+.08),Math.max(p.z,back));
      pos=globalPoint(trench.move(p,next,dt*1.6));
      return false;
    }
    function swimChannel(dt){
      const outward=leaving(),p=local();
      const goal=caveTarget(),d=distance(p,goal),mouth=goal===trench.mouth;
      const passage=goal===trench.fork||mouth;
      const side=goal===trench.branches[reefGuide];
      const angle=d>.08?bearing(p,goal):side?(reefGuide==='west'?-PI/2:PI/2):outward?PI:0;
      const delta=wrap(angle-yaw);
      yaw=wrap(yaw+clamp(delta,-2*dt,2*dt));
      // Look down the sloping entrance before the eyes pass below the lintel.
      const slope=trench.depth(p.z+(outward?.72:-.72))-trench.depth(p.z);
      const incline=side?.032:!passage&&d<1.25?.24:clamp(atan2(slope,.85),-.86,.75);
      pitch=approach(pitch,incline,dt*1.15);
      const pace=Math.min(inCave()?1.16:1.48,Math.sqrt(3.8*d))*clamp(1.55-Math.abs(delta),0,1);
      speed=approach(Math.max(0,speed),pace,dt*3.2);turn=0;
      stroke+=dt*(.6+2.15*speed);
      if(d>.001){
        const k=Math.min(1,dt*speed/d);
        const next=trench.move(p,{x:p.x+(goal.x-p.x)*k,z:p.z+(goal.z-p.z)*k},1.45*dt);
        pos=globalPoint(next);
      }
      if(outward&&mouth&&(d<=.001||!inCave())){
        pos=globalPoint(trench.mouth);speed=0;
        if(reefGuide==='surface')return surface();
        if(reefGuide==='shore')return returnToBeach();
        if(reefGuide!=='exit')return false;
      }else if(passage||d>.001||Math.abs(delta)>.006||pitch!==incline)return false;
      speed=0;reefGuide=null;hold=true;
      return true;
    }
    function driftToHabitat(dt){
      stroke+=dt*(.6+2.15*Math.abs(speed));
      const subject=habitats[reefGuide],view=globalPoint(subject.view);
      const d=distance(pos,view);
      const direction=bearing(pos,globalPoint(subject));
      const target=d>.45?bearing(pos,view):direction;
      const delta=wrap(target-yaw);
      yaw=wrap(yaw+clamp(delta,-1.65*dt,1.65*dt));
      glance=approach(glance,0,dt);
      const incline=atan2(subject.y+.45,distance(subject.view,subject));
      pitch=approach(pitch,d>.75?-.31:incline,dt*.85);
      const pace=Math.min(1.54,Math.sqrt(4*d))*clamp(1.4-Math.abs(delta),0,1);
      speed=approach(Math.max(speed,0),d>.45?pace:Math.min(.78,Math.sqrt(4*d)),dt*3);
      if(d>0){
        const step=Math.min(d,dt*speed);
        if(step===d)pos={x:view.x,z:view.z};
        else pos={x:pos.x+(view.x-pos.x)*step/d,z:pos.z+(view.z-pos.z)*step/d};
      }
      if(d===0&&Math.abs(delta)<.004&&pitch===incline&&glance===0){
        speed=0;reefGuide=null;hold=true;
        return true;
      }
      return false;
    }
    // Only a beach launch can cross the shallow strip. Outside it, use the
    // same coastline checks and offshore waypoints as the island circuit.
    const safePickup=p=>p.z<=berth().pickup.z&&(distance(p,reefOrigin)<=9.000001||
      launch?.site==='wreck'&&within(p.x,berth().pickup.x-1,reefOrigin.x-7)&&within(p.z,reefOrigin.z-1,berth().pickup.z));
    function safe(p){
      if(fromBoat())return phase==='cruise'?navigable(p.x,p.z,true):safePickup(p);
      return (channel(p)&&p.z>=launch.z)||navigable(p.x,p.z,false);
    }
    function guide(){
      const goal=marker();
      if(!goal)return;
      const returning=phase==='return';
      if(fromBoat())leg=phase==='cruise'?route(pos,goal,true):[goal];
      else if(returning&&channel(pos))leg=[goal];
      else{
        const shallow=channel(pos)&&distance(pos,water)>.001;
        leg=route(shallow?water:pos,returning?water:goal,false);
        if(leg.length){
          if(shallow)leg.unshift(water);
          if(returning)leg.push(goal);
        }
      }
      auto=leg.length>0;stranded=!auto;
      if(stranded)show('shallows');
    }
    function depart(){
      phase='outbound';travel=lateral=score=0;
      if(mode==='swim'&&log.swim===totals.swim)log.swim=0;
      guide();
    }
    function stopAt(next){
      phase=next;auto=riding=stranded=false;speed=turn=until=0;leg=[];
    }
    function castOff(){
      stopAt(null);launch=null;travel=0;glance=0;
    }
    function setDeck(next){
      const {x,z,yaw:heading}=berth().anchor;
      stopAt(next);mode='boat';pos={x,z};yaw=heading;pitch=-.206;glance=travel=0;
      locations.boat={...pos,yaw};
    }
    function boatAction(){
      switch(phase){
        case 'cruise':castOff();break;
        case 'moored':setDeck('plunge');break;
        case 'plunge':
          mode='snorkel';stopAt('dive');diveStart=time;travel=0;
          pos={...berth().entry};yaw=berth().yaw;pitch=berth().pitch;break;
        case 'dive':surface();break;
        case 'pickup':
          if(auto){auto=false;leg=[]}else guide();
          break;
        case 'climb':castOff();break;
      }
    }
    function backToBoat(){
      if(!fromBoat())return;
      if(phase==='moored')castOff();
      else if(phase==='pickup')guide();
      else boatAction();
    }
    function surface(){
      if(phase!=='dive')return false;
      if(inCave()||atWreck()||diveDepth>.451){reefGuide='surface';return true}
      reefGuide=null;hold=false;verticalSpeed=0;diveDepth=.45;
      if(fromBoat()){
        stopAt('pickup');pitch=-.08;glance=0;guide();
      }else{stopAt('ready');pitch=-.13}
      return true;
    }
    function returnToBeach(){
      if(!phase||phase==='landed'||fromBoat())return false;
      if(inCave()||atWreck()||isDiving()&&diveDepth>.451){reefGuide='shore';return true}
      surface();stopAt('return');guide();
      return true;
    }
    function resume(j){
      if(fromBoat()){
        const {anchor,pickup}=berth(),{duration}=root.IslandDive;
        if(!within(j.pos?.x,-90,90)||!within(j.pos.z,-75,64))return false;
        if(mode==='boat'){
          if(j.phase==='cruise'){if(!navigable(j.pos.x,j.pos.z,true))return false}
          else if(!['moored','plunge','climb'].includes(j.phase)||distance(j.pos,anchor)>.001)return false;
        }else if(mode!=='snorkel'||!['dive','pickup'].includes(j.phase))return false;
        // Swimming above the cave roof uses the same open water as pickup.
        else if(j.phase==='pickup'?!safePickup(j.pos):
          j.pos.z>pickup.z||!trench.valid(localReef(j.pos)))return false;
        if(!within(j.travel,0,duration[j.phase]??0))return false;
      }else if(!shoreModes[mode]?.includes(j.phase)||!j.pos||
        (j.phase==='dive'?!trench.valid(localReef(j.pos)):!safe(j.pos)))return false;
      if(j.mode!==mode||
          ![j.yaw,j.pitch,j.glance,j.speed,j.turn,j.time,j.diveStart,j.stroke,j.travel,j.lateral,j.score,j.swell]
            .every(Number.isFinite))return false;
      if(!within(j.speed,-5.7,mode==='boat'?7.61:5.7)||!within(j.turn,-3.7,3.7)||!within(j.time,0,1e9)||
         !within(j.diveStart,0,j.time)||!within(j.stroke,0,1e10)||!within(j.travel,0,46)||
         !within(j.lateral,-5.1,5.1)||!within(j.swell,0,1)||!Number.isInteger(j.score)||
         !within(j.score,0,gates.filter(([,s])=>j.travel>=s).length))return false;
      if(j.phase==='landed'&&distance(j.pos,launch)>.001)return false;
      if(mode==='snorkel'&&j.phase==='ready'&&distance(j.pos,reefOrigin)>9.000001)return false;
      if(mode==='surf'&&['ready','ride','finished'].includes(j.phase)){
        if((j.phase==='ready'&&j.travel!==0)||(j.phase==='finished'&&j.travel!==46))return false;
        if(distance(j.pos,track(j.travel,j.lateral*runout(j.travel)))>.001)return false;
      }
      if(mode==='swim'&&j.phase==='outbound'&&log.swim===totals.swim)return false;
      pos={x:j.pos.x,z:j.pos.z};phase=j.phase;riding=phase==='ride';
      yaw=wrap(j.yaw);pitch=clamp(j.pitch,-1.34,isDiving()?1.32:.83);glance=clamp(j.glance,-PI,PI);
      time=j.time;diveStart=j.diveStart;stroke=j.stroke;speed=j.speed;turn=j.turn;
      score=j.score;travel=j.travel;lateral=j.lateral;swell=j.swell;
      if(phase==='cruise'||(j.auto===true&&['outbound','return','pickup'].includes(phase)))guide();
      if(phase==='cruise'&&!auto)castOff();
      return true;
    }
    function action(){
      if(fromBoat())return boatAction();
      if(phase){
        if(phase==='outbound'||phase==='return'){
          if(auto){auto=false;leg=[]}else guide();
        }else if(phase==='ready'){
          if(mode==='surf'){phase='ride';riding=true}
          else{phase='dive';diveStart=time;pitch=-.32}
        }else if(phase==='finished')depart();
        return;
      }
      if(mode==='surf'){
        if(travel>=46)select('surf');
        riding=true;return;
      }
      if(mode==='boat'||mode==='swim'){
        if(!marker()||stranded){
          if(!marker())log[mode]=0;
          pos=log[mode]?point(course[mode][log[mode]-1]):{...start[mode]};
          yaw=bearing(pos,marker());speed=turn=0;stranded=false;until=0;
        }
        auto=!auto;glance=0;
        leg=auto?route(pos,marker(),mode==='boat'):[];
        if(auto&&!leg.length){auto=false;stranded=true;show('shallows')}
      }
    }
    function look(dx,dy){
      if(filming())return;
      if(reefGuide&&(dx||dy)){reefGuide=null;hold=false}
      if(phase==='outbound'||phase==='return')glance=clamp(glance+dx,-PI,PI);
      else if(mode==='swim'||mode==='snorkel'){yaw=wrap(yaw+dx);auto=false}
      else glance=clamp(glance+dx,-PI,PI);
      pitch=clamp(pitch+dy,-1.34,isDiving()?1.32:mode==='snorkel'?.45:.83);
    }
    function approach(value,target,step){
      return value+clamp(target-value,-step,step);
    }
    function passage(dt,side,front){
      const cruise=phase==='cruise',pickup=phase==='pickup';
      const returning=phase==='return',swimming=mode==='swim'&&!returning;
      const nearShore=channel(pos),goal=marker();
      // A held stick should carry the player into the final turn, not cancel it every frame.
      const finalTurn=pickup?.44:alignmentRadius;
      const liningUp=auto&&!swimming&&leg.length===1&&distance(pos,goal)<finalTurn;
      if(Math.abs(side)+Math.abs(front)>.035&&!liningUp&&!(returning&&nearShore&&auto)){
        if(cruise){castOff();return}
        auto=false;leg=[];
      }
      const pace=cruise?7.6:nearShore?1.8:mode==='surf'?5.6:2.05;
      glance=approach(glance,0,dt*.8);
      swell=approach(swell,0,dt);
      stroke+=dt*(mode==='surf'?1.2+.63*Math.abs(speed):.6+2.15*Math.abs(speed));
      if(auto){
        const next=leg[0],d=distance(pos,next);
        // Turn in place before paddling and ease to a stop at the break.
        // A final turn faces the wave (or the reef) before inviting input.
        const aligning=d===0&&leg.length===1&&!swimming;
        const direction=aligning?(cruise?berth().anchor.yaw:pickup?PI:mode==='surf'&&!returning?face:0):d>0?bearing(pos,next):yaw;
        const delta=wrap(direction-yaw);
        yaw=wrap(yaw+clamp(delta,-2.8*dt,2.8*dt));
        if(aligning){
          const level=cruise?-.206:pickup?-.08:returning?-.16:mode==='surf'?-.29:-.13;
          pitch=approach(pitch,level,dt);
          if(Math.abs(delta)<.001&&Math.abs(glance)<.001&&pitch===level){
            if(returning)swell=0;
            if(cruise||pickup)setDeck(cruise?'moored':'climb');
            else stopAt(returning?'landed':'ready');
          }
          return;
        }
        const rate=Math.min(pace,Math.sqrt(10*d))*clamp(1.3-Math.abs(delta),0,1);
        speed=approach(speed,rate,dt*8);turn=0;
        const step=Math.abs(delta)>.7?0:Math.min(d,dt*Math.max(0,speed));
        if(d<=step){
          pos={x:next.x,z:next.z};speed=0;
          if(leg.length>1){leg.shift();return}
        }else{
          pos={x:pos.x+(next.x-pos.x)*step/d,z:pos.z+(next.z-pos.z)*step/d};
        }
      }else{
        turn+=(side-turn)*(1-Math.exp(-dt*8));
        yaw=wrap(yaw+turn*dt*2);
        speed=approach(speed,clamp(front,-1,1)*pace,dt*8);
        const p={x:pos.x+speed*sin(yaw)*dt,z:pos.z-speed*cos(yaw)*dt};
        if(safe(p))pos=p;
        else{blocked=stranded=true;speed=0;show(pickup?'reefEdge':'shallows',1.4)}
        if(!swimming&&distance(pos,goal)<finalTurn)guide();
      }
      if(swimming&&distance(pos,goal)<1.65){
        log.swim++;
        if(log.swim===totals.swim){earned.add('swim');stopAt('finished')}
        else if(auto)guide();
        show('mark',1.3);
      }
    }
    // Vertical legs wait until open water. Never interpolate a diagonal
    // through the lintel, even when a return to the boat interrupts the dive.
    function wreckTarget(){
      const p=local(),d=diveDepth;
      if(reefGuide==='wreck')return wreck.guide(p,d,false);
      const view=root.IslandReefRare.views[reefGuide];
      if(!view||inCabin()||reefGuide==='ray'&&atWreck())return wreck.guide(p,d,true);
      if(distance(p,view)<.002)return view;
      if(Math.abs(d-.45)>.002)return {...p,depth:.45};
      if(reefGuide==='octopus'&&(p.z< -3.4||p.z>3.1))return {x:-8,z:0,depth:.45};
      return {...view,depth:.45};
    }
    function swimWreck(dt){
      const p=local(),goal=wreckTarget(),dist=distance(p,goal);
      const size=hypot(dist,goal.depth-diveDepth);
      const wild=wildStop(reefGuide);
      const view=wild?root.IslandReefRare.views[reefGuide]:wreck.bell.view;
      const finish=(wild||reefGuide==='wreck')&&distance(p,view)<.003&&Math.abs(diveDepth-view.depth)<.003;
      const target=wild?root.IslandReefRare.subject(reefGuide,elapsed()):wreck.bell;
      const look=finish?target:dist>.001?goal:null;
      const angle=look?wrap(bearing(p,look)-yaw):0;
      const slope=finish?atan2(target.y+diveDepth,distance(p,target)):
        clamp(atan2(diveDepth-goal.depth,Math.max(dist,.7)),-.75,.45)-.11;
      yaw=wrap(yaw+clamp(angle,-1.95*dt,1.95*dt));
      pitch=approach(pitch,slope,dt*1.2);
      glance=approach(glance,0,dt);turn=0;
      const pace=dist>.001?1.48*clamp(1.7-Math.abs(angle),0,1):1.08;
      speed=approach(Math.max(0,speed),Math.min(pace,Math.sqrt(5*size)),dt*3);
      stroke+=dt*(.6+2.15*speed);
      if(size>0){
        const k=Math.min(1,speed*dt/size);
        pos=globalPoint({x:p.x+(goal.x-p.x)*k,z:p.z+(goal.z-p.z)*k});
        diveDepth+=(goal.depth-diveDepth)*k;
      }
      if(finish&&Math.abs(angle)<.06&&Math.abs(pitch-slope)<.035&&Math.abs(glance)<.01||
          reefGuide==='out'&&!atWreck()){
        speed=0;reefGuide=null;hold=true;
        return true;
      }
      return false;
    }
    function guidedDive(dt){
      verticalSpeed=0;
      if(wreckTrip())return swimWreck(dt);
      // Return gently to the path before moving across a ledge.
      const level=-trench.depth(local().z);
      if(Math.abs(diveDepth-level)>.0001){
        diveDepth=approach(diveDepth,level,dt*1.1);
        speed=approach(speed,0,dt*3);
        stroke+=dt*1.65;
        return false;
      }
      if(leaving()||caveRoute(reefGuide)){
        const arrived=swimChannel(dt);
        diveDepth=isDiving()?-trench.depth(local().z):.45;
        return arrived;
      }
      if(surfacing(reefGuide))return reefGuide==='surface'?surface():returnToBeach();
      if(reefGuide==='turtle')return followTurtle(dt);
      return driftToHabitat(dt);
    }
    function freeDive(p,q,dt,vertical){
      const next=trench.move(p,q,dt*1.6,diveDepth);
      const [top,bottom]=trench.limits(next,diveDepth);
      const target=clamp(vertical,-1,1)*1.08;
      verticalSpeed=approach(verticalSpeed,target,dt*4.2);
      const trim=dt*1.22;
      if(diveDepth>bottom+trim||diveDepth<top-trim){
        // A steep wall can't lift the diver in one frame. Slow the forward
        // stroke and adjust buoyancy, keeping the eye on the clear side.
        const bounds=trench.limits(p,diveDepth);
        diveDepth=clamp(approach(diveDepth,clamp(diveDepth,top,bottom),trim),...bounds);
        blocked=true;verticalSpeed=0;return p;
      }
      const desired=diveDepth+verticalSpeed*dt;
      diveDepth=clamp(desired,top,bottom);
      if(desired!==diveDepth)verticalSpeed=0;
      if(Math.abs(verticalSpeed)>.02)stroke+=dt*Math.abs(verticalSpeed)*1.35;
      blocked=distance(q,next)>.0001&&Math.abs(speed)+Math.abs(turn)>.05;
      return next;
    }
    function advance(dt,side=0,front=0,tide=0,calm=false,vertical=0){
      time+=dt;blocked=false;
      const old=log[mode];
      if(filming()){
        travel+=dt;
        if(travel<root.IslandDive.duration[phase])return false;
        boatAction();return true;
      }
      if(phase==='cruise'||phase==='pickup'||phase==='outbound'||phase==='return'){
        const was=phase;
        passage(dt,side,front);
        return phase!==was||old!==log[mode];
      }
      if(phase&&phase!=='dive'&&phase!=='ride')return false;
      if(mode==='surf'){
        if(!riding)return false;
        const last=travel;
        speed+=(3.85-speed)*(1-Math.exp(-dt*2.8));
        turn+=(side*3.7-turn)*(1-Math.exp(-dt*6.2));
        lateral=clamp(lateral+turn*dt,-5.1,5.1);
        travel=Math.min(46,travel+speed*dt);
        const taper=runout(travel);
        pos=track(travel,lateral*taper);yaw=face+.075*turn*taper;
        swell=smooth(Math.min(1,travel/5))*taper;
        for(const [d,s] of gates)if(last<s&&travel>=s){
          const success=Math.abs(d-lateral)<=1.95;
          if(success)score++;
          log.surf=Math.max(score,log.surf);
          show(success?'gate':'miss',1.12);
        }
        if(travel>=46){
          if(phase){stopAt('finished');return true}
          riding=false;speed=turn=0;until=0;
        }
        return old!==log.surf;
      }
      if(Math.abs(side)+Math.abs(front)+Math.abs(vertical)>.035){auto=false;reefGuide=null;hold=false}
      if(isDiving()){
        const eye=reefEye();
        flow=root.IslandReefLife.current(elapsed(),eye,tide);
        marine().step(dt,elapsed(),eye,flow);
        if(reefGuide)return guidedDive(dt);
      }
      const target=mode==='snorkel'?null:marker();
      if(auto&&target){
        const via=leg.length>1;
        const delta=wrap(bearing(pos,via?leg[0]:target)-yaw);
        const slow=via?clamp(distance(pos,leg[0])/11,.2,1):1;
        side=clamp(delta*2.3,-1,1);front=clamp(1.1-Math.abs(delta),0,1)*slow;
      }
      const reef=mode==='snorkel',boat=mode==='boat';
      const rate=reef?1.6:boat?7.6:2.05;
      speed+=((front<0&&boat?.42:1)*front*rate-speed)*(1-Math.exp(-dt*(boat?2:4)));
      if(mode==='swim'||reef)stroke+=dt*(.6+2.15*Math.abs(speed));
      turn+=(side-turn)*(1-Math.exp(-dt*(boat?4.4:8)));
      if(!reef)yaw=wrap(yaw+turn*dt*(boat?1.48:2));
      if(Math.abs(speed)+Math.abs(turn)>.02)glance*=Math.exp(-dt*2.9);
      const slide=reef?turn*rate:0;
      const k=dt/Math.max(1,hypot(speed,slide)/rate);
      const x=pos.x+(speed*sin(yaw)+slide*cos(yaw))*k,z=pos.z+(-speed*cos(yaw)+slide*sin(yaw))*k;
      if(reef){
        // Let an idle swimmer drift, but hold a guided framing while reading.
        const drift=calm||hold?0:dt*smooth(clamp((elapsed()-.72)/.64,0,1))*(inCave()?.18:1);
        const p=local(),q={x:p.x+(x-pos.x)+flow.x*drift,z:p.z+(z-pos.z)+flow.z*drift};
        // Crossing the threshold requires a deliberate stroke.
        if(!inCave()&&z-pos.z>=-.001)q.z=Math.max(trench.mouth.z,q.z);
        pos=globalPoint(freeDive(p,q,dt,vertical));
        if(fromBoat()&&pos.z>berth().pickup.z){pos.z=berth().pickup.z;blocked=true}
      }else if(navigable(x,z,boat))pos={x,z};
      else{
        blocked=true;stranded=true;speed=0;auto=false;show('shallows',1.4);
      }
      if(auto&&leg.length>1&&distance(pos,leg[0])<1.25)leg.shift();
      if(!reef&&target&&distance(pos,target)<(boat?4.6:1.65)){
        log[mode]++;show('mark',1.3);
        leg=[];
        if(!marker()){earned.add(mode);auto=false;speed=0}
        else if(auto)leg=route(pos,marker(),boat);
      }
      return old!==log[mode];
    }
    function pose(calm,tide=0,night=false){
      const wave=calm||phase==='moored'?0:sin(time*2.25),boat=mode==='boat',surf=mode==='surf',reef=mode==='snorkel'&&(!phase||phase==='dive');
      const pace=reef?hypot(speed,turn*1.6,verticalSpeed):Math.abs(speed);
      const v=Math.min(1,pace/(boat?7.6:surf?3.85:reef?1.6:2.05));
      const wade=launch&&!fromBoat()&&!reef?clamp(1-distance(pos,launch)/distance(water,launch),0,1):0;
      const lift=surf&&!phase?1:swell;
      const deck=-1.85+tide+.365*lift+(boat?.045:surf?.012:.032)*wave;
      const ahead=boat?-.76:surf?-.41*(1-wade):0;
      const height=boat?1.39:surf?.65+.47*lift:.31;
      const eye=[pos.x+ahead*sin(yaw),reef?-.45+.022*wave:deck+height,pos.z-ahead*cos(yaw)];
      if(phase==='dive'){eye[0]-=reefOrigin.x;eye[2]-=reefOrigin.z}
      if(reef)eye[1]=-diveDepth+.022*wave;
      if(wade)eye[1]=eye[1]*(1-smooth(wade))+launch.eyeY*smooth(wade);
      const markers=reef||fromBoat()?[]:markersFor(mode,travel,log[mode],phase==='outbound');
      if(boat&&(!phase||phase==='cruise'||phase==='moored'&&launch.site==='wreck')){
        // Paired flags sit outside the approach to the anchored hull.
        for(const buoy of root.IslandDive.twinBuoys)markers.push({...buoy,scale:1.18,wreck:true});
      }
      // A soft mooring yields sideways as the bow passes, preventing a flag
      // from entering the hull or passing through the first-person camera.
      if(!reef)for(const m of markers){
        const dx=m.x-pos.x,dz=m.z-pos.z,along=dx*sin(yaw)-dz*cos(yaw);
        const across=dx*cos(yaw)+dz*sin(yaw),clearance=boat?1.64:surf?.56:.57;
        if(Math.abs(across)>=clearance)continue;
        const s=clamp(1-Math.abs(along)/(boat?6.5:1.8),0,1);
        const k=clamp(s*1.55,0,1),push=(across<-.01?-1:1)*(clearance-Math.abs(across))*k*k*(3-2*k);
        m.x+=cos(yaw)*push;m.z+=sin(yaw)*push;
      }
      // A small set breaks ahead of the waiting board, travelling shoreward.
      // Fade it out as the player catches the next wave.
      const lineup=surf&&(phase==='ready'||phase==='ride')?1-smooth(Math.min(1,travel/4)):0;
      const frame={turn,reverse:speed<0,bodyYaw:yaw,mode:mode==='snorkel'&&!reef?'swim':mode,time,eye,yaw:yaw+glance,pitch,swell:lift,lineup,...(phase?{wade}:{}),
        paddling:surf&&(phase==='outbound'||phase==='return'),markers,stroke:calm?0:stroke,animals:reef?marine().animals(elapsed(),eye,calm,night):[],speed:v,
        ...(reef?{torch,current:flow,breath:elapsed(),cave:inCave()}:{}),
        hull:boat||surf?{...pos,y:deck,yaw:-yaw,wake:v,pitch:.016*wave+.021*v,roll:calm?0:-turn*(surf?.052:.035)+.012*wave}:null};
      return fromBoat()?root.IslandDive.sample(frame,phase,travel,tide,false,launch.site):frame;
    }
    function indicator(){
      const goal=auto&&leg.length>1?leg[0]:marker();
      if(!goal)return {target:undefined,angle:0,meters:0};
      let meters=distance(pos,goal);
      if(reefGuide&&wreckTrip()&&meters<.01){
        const targetDepth=wreckTarget().depth;
        return {target:undefined,angle:0,meters:0,verticalTarget:Math.abs(targetDepth-diveDepth)>.02?targetDepth:null};
      }
      if(phase&&auto)for(let i=1;i<leg.length;i++)meters+=distance(leg[i-1],leg[i]);
      return {target:goal,angle:wrap(bearing(pos,goal)-yaw-glance),meters:Math.ceil(meters)};
    }
    function nextMarker(){
      const {target,angle,meters}=indicator();
      return target&&{...target,angle,meters};
    }
    function status(){
      const nearWreck=mode==='boat'&&!phase&&!auto&&
        (distance(pos,wreckSite().anchor)<5||root.IslandDive.twinBuoys.some(b=>distance(pos,b)<4.5));
      return {mode,phase,launch,auto,torch,nearWreck,atWreck:atWreck(),inCabin:inCabin(),bellLogged,cave:inCave(),depth:isDiving()?diveDepth:0,branch:inCave()?trench.branch(local()):null,reefGuide,reefFocus:reefFocus(),reefNotes,riding,over:travel>=46,score,blocked,stranded,log,seen,flash:time<until?flash:'',
        pos,yaw,course:course[mode],leg:auto?leg:[],...indicator(),
        progress:mode==='surf'?travel/46:log[mode]/totals[mode]};
    }
    return {select,pose,advance,look,action,toggleTorch(){if(isDiving())torch=!torch;return torch},filming,isDiving,backToBoat,guideReef,noteReef,marker:nextMarker,surface,returnToBeach,discover,status,snapshot,record,miss:()=>show('aim',1.4),get mode(){return mode}};
  }
  root.IslandSea={create,modes,totals,species,wildlife,navigable,markersFor,habitats};
})(globalThis);

;
// The same thwart is used to leave and rejoin the boat. Metres, Y up.
(function(root){
  'use strict';
  const {PI,atan2,hypot}=Math;
  // Each entry is in island metres. Keep the swimming approach on the
  // north side, under the same handhold, no matter which site was picked.
  function berth(id,x,z,yaw,pitch){
    return {id,entry:{x,z},yaw,pitch,
      anchor:{x:x-.76,z:z+2.6,yaw:-PI/2},pickup:{x,z:z+1.18}};
  }
  const sites=[berth('turtle',-31.5,29.5,0,-.32),
    berth('fan',-36.47,30.5,1.16,-.57),berth('garden',-25.88,29.83,-.54,-.63),
    berth('wreck',-42.5,29.15,-.91,-.44)];
  const site=id=>sites.find(s=>s.id===id)||sites[0];
  const berthMarker=site('wreck').anchor;
  const twinBuoys=[-2.6,2.6].map(dz=>({x:berthMarker.x-6,z:berthMarker.z+dz}));
  const duration={plunge:3.36,climb:3.18};
  const mix=(a,b,u)=>a+(b-a)*u;
  const unit=t=>Math.min(1,Math.max(0,t));
  function sample(frame,phase,t,tide=0,external=false,id){
    const {anchor,pickup,entry,yaw:entryYaw,pitch:entryPitch}=site(id);
    if(phase==='moored')return {...frame,anchored:true,markers:id==='wreck'?frame.markers:[]};
    if(phase==='cruise'||phase==='dive')return frame;
    const water=-1.85+tide,climb=phase==='climb';
    const hull={x:anchor.x,z:anchor.z,y:water,yaw:-anchor.yaw,wake:0,roll:0,pitch:0};
    if(phase==='pickup')return {...frame,hull,anchored:true,diveWet:true,markers:[]};
    const rise=(a,b)=>{const u=unit((t-a)/(b-a));return u*u*(3-2*u)};
    const pulse=(a,b,c)=>rise(a,b)*(1-rise(b,c));
    const jump=Math.max(0,t-1.86);
    // A short step onto the seat precedes the push. Once airborne, the
    // pelvis follows a free arc, with rotation about the hip, not the ankles.
    const stand=rise(.56,1.15),push=rise(1.49,1.86),spring=pulse(.6,.84,1.15);
    const pull=rise(.51,1.63),over=rise(1.36,2.06),settle=rise(2.04,2.58);
    const sit=climb?settle:1-rise(.52,.91);
    const brace=climb?pulse(.62,1.64,2.12)+.45*pulse(2.08,2.37,2.72):
      .63*pulse(.36,.57,.83)+pulse(1.11,1.54,1.89);
    const y=climb?-1.28+.66*rise(.17,.87)+.598*rise(.82,1.48)+.525*rise(1.29,1.87)
      +.246*pulse(1.53,1.84,2.09)-.393*settle:
      .11+.393*stand+.116*spring+1.82*jump-4.905*jump*jump;
    const z=climb?pickup.z+.374*rise(.06,.78)+.586*over+.46*rise(1.64,2.28):
      anchor.z-.29*stand-.24*push-2.08*jump;
    const x=pickup.x-.05*sit;
    const passenger={x,y:water+y,z,heading:climb?-PI/2*rise(1.72,2.38):-PI/2*(1+rise(.49,1.14)),speed:0,
      boarding:{sit,brace,air:climb?.94*pulse(1.05,1.49,1.98):.8*spring+.38*pulse(1.77,1.95,2.25),
        direction:climb?-1:1,balance:climb?.59*pulse(1.51,1.77,2.13):.7*spring,look:.3*brace},
      diver:{tilt:climb?.39*pulse(1,1.53,1.98):.18*push+1.84*rise(1.83,2.61),
        reach:climb?(2.46-1.98*pull)*(1-over):3.02*rise(1.35,2.05),
        grip:climb?rise(.47,.81)*(1-rise(1.4,1.66)):0,
        rail:{y:.734-y,z:anchor.z-.746-z}}};
    const focusZ=climb?mix(pickup.z,anchor.z,over):z-.34*rise(1.52,2.26);
    const focusY=water+Math.max(.05,y+.93-.74*rise(2,2.64)*(climb?0:1));
    const out=climb?rise(0,.65)*(1-rise(2.38,3.13)):rise(.12,.78)*(1-rise(2.73,3.36));
    const eye=[x+3.36,water+2.18,focusZ+(climb?-1.28:1.07)];
    const yaw=atan2(x-eye[0],eye[2]-focusZ);
    const pitch=atan2(focusY-eye[1],hypot(x-eye[0],focusZ-eye[2]));
    const board=[pickup.x,water+1.39,anchor.z],surface=[pickup.x,water+.31,pickup.z];
    const nearWater=climb?t<1.6:t>2.6;
    const close=nearWater?(climb?surface:[pickup.x,water+.08,entry.z]):board;
    const origin=nearWater?(climb?-PI:entryYaw):anchor.yaw;
    const age=t-2.52;
    const spray=!climb&&age>=0&&age<.69?[-1,1].map(side=>({
      x:x+.1*side,surface:water,y:water,start:side,z:entry.z-.02,side,s:0,c:-1,power:1.22,age
    })):[];
    return {...frame,hull,markers:[],anchored:true,diveWet:climb||age>=0,spray,
      passenger:external||(out>.24&&(climb||y> -2.42))?passenger:null,
      yaw:mix(origin,yaw,out),pitch:mix(nearWater?(climb?-.08:entryPitch):-.206,pitch,out),
      eye:eye.map((v,i)=>mix(close[i],v,out))};
  }
  root.IslandDive={...sites[0],sites,site,twinBuoys,duration,sample};
})(globalThis);

;
// Metres, Y up. Once the arrival is over the skipper ties up broadside so
// passengers can step onto the middle thwart, clear of the bow rope and motor.
(function(root){
  'use strict';
  const duration=4.48,halfPi=Math.PI/2;
  const pier={x:0,z:22.73};
  const berth={x:-.76,z:25.06,y:-1.85,yaw:halfPi,roll:0,pitch:0,wake:0};
  const mix=(a,b,t)=>a+(b-a)*t;
  const ramp=(a,b,t)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
  function ease(a,b,t){
    const u=ramp(a,b,t);
    return u*u*(3-2*u);
  }
  function sample(seconds,land,pose,tide,externalCamera=false){
    const t=Math.max(0,land?duration-seconds:seconds);
    if(t>=duration&&!externalCamera)return pose;
    const step=(a,b)=>ease(a,b,t),pulse=(a,b,c)=>step(a,b)*(1-step(b,c));
    // The saved voyage may be on the far side of the island. Cut between
    // matching views over the bow there, never steer through land to resume.
    const remote=Math.hypot(pose.hull.x+6.6,pose.hull.z-25.25)>.12||Math.abs(pose.hull.yaw-halfPi)>.2;
    const target=remote?{...berth,x:-6.6,z:25.25,y:berth.y+tide}:pose.hull;
    const underway=step(2.63,duration),wake=Math.sin(underway*Math.PI);
    const jump=ramp(1.03,1.56,t),drop=ramp(1.84,2.23,t);
    const impact=pulse(1.48,1.64,1.98)+.42*pulse(2.16,2.3,2.55);
    const hull={
      x:mix(berth.x,target.x,underway),z:mix(berth.z,target.z,underway),
      yaw:mix(berth.yaw,target.yaw,underway),
      y:mix(berth.y+tide-.045*impact,target.y,underway),
      pitch:mix(.024*impact,target.pitch,underway)+.023*wake,
      roll:mix(-.04*impact,target.roll,underway),wake:.55*wake
    };
    // Same contacts in either direction. Anticipate with the knees and turn
    // toward the next foothold before the weight transfers. The two arcs use
    // constant acceleration with different heights at takeoff and landing.
    const walk=ramp(0,.97,t),turn=step(1.57,1.99);
    const sit=step(2.21,2.63),air=4*jump*(1-jump),down=4*drop*(1-drop);
    const brace=pulse(.74,.99,1.18)+pulse(1.45,1.66,1.94)+pulse(2.14,2.28,2.55);
    const yaw=hull.yaw+Math.PI;
    const along=.76-.34*drop+.29*sit;
    const x=hull.x+along*Math.sin(hull.yaw),z=hull.z+along*Math.cos(hull.yaw);
    const passenger={
      x,y:mix(-.52,hull.y+.503,jump)+.345*air-.393*drop+.186*down,
      z:mix(pier.z+1.19*walk*(.58+.42*walk),z-.12*(1-turn),jump),
      heading:land?mix(-Math.PI,yaw-2*Math.PI,turn):mix(0,yaw-2*Math.PI,turn),
      speed:1.42*(1-step(.55,.93)),
      boarding:{sit,brace,air:air+.66*down,direction:land?-1:1,
        balance:step(.68,1.2)*(1-step(1.88,2.42)),look:step(.49,.88)*(1-step(1.99,2.48))}
    };
    // Dolly in over the shoulder. Clear the head before descending into the
    // regular first-person camera. No hull or camera swap on a fresh voyage.
    const dolly=step(1.98,3.55),settle=step(3.53,4.42);
    const eye=[
      hull.x+mix(3.34-.25*step(0,2),.76*Math.sin(hull.yaw),dolly),
      mix(1.22-.35*step(0,2.3),hull.y+2.23,dolly)-.84*settle,
      hull.z+mix(1.24-.64*step(0,1.85),.76*Math.cos(hull.yaw),dolly)
    ];
    const aimX=hull.x+.67-eye[0],aimZ=mix(23.67,25.04,step(.1,1.94))-eye[2];
    const yawView=mix(Math.atan2(aimX,-aimZ),-hull.yaw,step(1.93,3.17));
    const pitch=mix(-.4-.12*step(.63,1.94),-.206,step(2.1,4.06));
    const blend=remote?0:step(3.72,duration);
    return {...pose,hull,speed:hull.wake,yaw:mix(yawView,pose.yaw,blend),pitch:mix(pitch,pose.pitch,blend),
      eye:eye.map((v,i)=>mix(v,pose.eye[i],blend)),passenger:externalCamera||t<3.57?passenger:null};
  }
  root.IslandBoarding={duration,pier,berth,sample};
})(globalThis);

;
// One point batch. Silt stays in the water column as the camera moves.
// Only the small tail of the vertex buffer changes during an exhalation.
(function(root){
  'use strict';
  const period=4.6,delay=.7;
  const onset=t=>Math.floor((t-delay)/period);
  const offsets=[0,.045,.09,.18,.26,.29,.35,.52,.565,.62,.74,.79,.86,.905];
  const motes=244,stride=6;
  // Which group is leaving the mouth now? Audio can pause or stop between
  // groups without scheduling the rest of the breath on a separate clock.
  function pulse(time){
    const cycle=onset(time);
    if(cycle<0)return -1;
    const age=time-(cycle*period+delay);
    if(age>offsets[13]+.05)return -1;
    return age>=offsets[11]?4:age>=offsets[8]?3:age>=offsets[6]?2:age>=offsets[2]?1:0;
  }

  const vertex=`
    attribute vec3 aPos,aNorm;
    uniform mat4 uVP;
    uniform vec3 uEye;
    uniform vec4 uFlow; // integrated horizontal drift, time, cave
    uniform vec4 uLens; // aspect, pixels / tangent, viewport height, night
    varying lowp vec4 vWater;
    void main(){
      vec3 p=aPos;
      float air=step(0.,aNorm.x);
      if(air<.5){
        float phase=aNorm.z+uFlow.z*.76;
        p.xz+=uFlow.xy+.035*vec2(cos(phase),sin(phase));
        p.xz=uEye.xz+mod(p.xz-uEye.xz+4.,8.)-4.;
        p.y+=.032*sin(phase*1.5);
      }
      gl_Position=uVP*vec4(p,1.);
      float z=max(.06,gl_Position.w);
      float d=length(p-uEye);
      vec2 ndc=gl_Position.xy/z;
      // Reserve a circular sightline on both portrait and landscape screens.
      float aim=length(ndc*vec2(uLens.x,1.))/min(1.,uLens.x);
      float visibility=smoothstep(.19,.38,aim)*(1.-smoothstep(2.4,3.97,d));
      visibility*=smoothstep(mix(.21,.08,air),mix(.63,.14,air),d);
      float size=abs(aNorm.x)*uLens.y/z;
      if(air<.5){
        visibility*=aNorm.y*(.66+.26*uFlow.w+.08*cos(aNorm.z+uFlow.z));
        size=clamp(size,1.12,3.6);
      }else{
        visibility*=aNorm.y;
        size=clamp(size,1.,min(42.,uLens.z*.045));
      }
      gl_PointSize=size;
      vWater=vec4(air,visibility,1./size,uLens.w);
    }`;
  const fragment=`
    precision mediump float;
    varying lowp vec4 vWater;
    void main(){
      vec2 q=2.*gl_PointCoord-1.;
      float r2=dot(q,q);
      if(r2>1.||vWater.y<.005)discard;
      if(vWater.x<.5){
        vec3 sand=mix(vec3(.88,.97,.89),vec3(.53,.85,.94),vWater.w);
        gl_FragColor=vec4(sand,vWater.y*(1.-r2)*(1.-.45*r2));
      }else{
        // A water-air boundary reflects strongly past the critical angle.
        // Keep the centre translucent, with a dark band and two bright arcs.
        float r=sqrt(r2);
        float edge=max(.035,vWater.z*1.6);
        float rim=smoothstep(.72-edge,.79+edge,r);
        float sky=smoothstep(-.8,.86,-q.y+.26*q.x);
        vec3 colour=mix(vec3(.035,.22,.29),vec3(.86,1.,1.),rim*sky);
        float glint=1.-smoothstep(.052,.135+edge,length(q-vec2(-.31,-.59)));
        float bounce=(1.-smoothstep(.015,.052+edge,abs(r-.78)))*smoothstep(.36,.75,q.y);
        colour+=vec3(.82,.88,.94)*(glint+.79*bounce);
        float opacity=.025+.61*rim+.8*glint+.62*bounce;
        opacity*=1.-smoothstep(1.-edge,1.,r);
        gl_FragColor=vec4(colour*(1.-.29*vWater.w),vWater.y*min(.91,opacity));
      }
    }`;

  function create(gl,compile,programs){
    const pass=compile(gl,vertex,fragment,'uVP uEye uFlow uLens',programs);
    const buffer=gl.createBuffer();
    const data=new Float32Array((motes+offsets.length)*stride);
    let seed=7811;
    const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    for(let i=0;i<motes;i++){
      const j=i*stride;
      data[j]=8*random();data[j+1]=-.13-3.23*random();data[j+2]=8*random();
      data[j+3]=-.0018-.0039*random();data[j+4]=.21+.36*random();data[j+5]=random()*6.283;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);
    const air=data.subarray(motes*stride);
    // Fixed storage, each slot reused by the next exhalation.
    const drops=offsets.map((lag,i)=>({
      lag,born:-Infinity,phase:i*2.4,size:.0022+.0053*random()**2,
      rise:.215+.099*random(),side:.054+.034*random()
    }));
    let previous=-1,dx=0,dz=0;
    function draw(sea,vp,width,height,tangent,night,calm){
      if(calm){previous=-1;return}
      const time=sea.breath??sea.time??0;
      const reset=previous<0||time<previous;
      if(reset){
        for(const drop of drops)drop.born=-Infinity;
        previous=time-.001;dx=dz=0;
      }
      const dt=reset?0:Math.min(.16,time-previous);
      dx+=(sea.current?.x||0)*dt;dz+=(sea.current?.z||0)*dt;
      const cycle=onset(time),start=cycle*period+delay;
      const [x,y,z]=sea.eye;
      let count=0;
      for(const b of drops){
        const born=start+b.lag;
        if(cycle>=0&&born>previous&&born<=time&&time-born<.16){
          // Mouth below the eye. Air exits just clear of one cheek before
          // losing forward momentum. Never attach an emitted bubble to the lens.
          const s=Math.sin(sea.yaw),c=Math.cos(sea.yaw);
          const cp=Math.cos(sea.pitch),sp=Math.sin(sea.pitch);
          const ahead=.195*cp+.088*sp,side=cycle%2?-b.side:b.side;
          b.born=born;b.x=x+s*ahead+c*side-dx;b.y=y+.195*sp-.088*cp;
          b.z=z-c*ahead+s*side-dz;
          const launch=.063+.17*(sea.speed||0);
          b.vx=launch*s;b.vz=-launch*c;
        }
        const age=time-b.born;
        if(age<0||age>=2.8)continue;
        const height=b.y+b.rise*age;
        if(height>=-.02)continue;
        const spread=1-Math.exp(-7*age),wobble=spread*(.014+.014*age);
        const j=count++*stride;
        air[j]=b.x+dx+spread*b.vx+wobble*Math.cos(age*7+b.phase);
        air[j+1]=height;
        air[j+2]=b.z+dz+spread*b.vz+wobble*Math.sin(age*6+b.phase);
        air[j+3]=b.size*(1+.055*age);
        air[j+4]=Math.min(1,age*15,(2.8-age)*2.4,(-height-.02)*11);
        air[j+5]=0;
      }
      previous=time;
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      if(count)gl.bufferSubData(gl.ARRAY_BUFFER,air.byteOffset,air);
      gl.useProgram(pass.program);
      gl.uniformMatrix4fv(pass.uVP,false,vp);
      gl.uniform3fv(pass.uEye,sea.eye);
      gl.uniform4f(pass.uFlow,dx,dz,time%3600,sea.cave?1:0);
      gl.uniform4f(pass.uLens,width/height,height/tangent,height,night);
      gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);
      gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
      gl.depthMask(false);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArrays(gl.POINTS,0,motes+count);
      gl.disable(gl.BLEND);gl.depthMask(true);
    }
    return {draw,release:()=>gl.deleteBuffer(buffer)};
  }
  root.ReefBreath={create,pulse};
})(globalThis);

;
// The reef uses a dedicated light model: absorption by depth, water caustics
// on the sand and a bright moving window onto the sky above the snorkeller.
(function(root){
  'use strict';
  const vertex=`
    attribute vec3 aPos,aNorm,aColor;
    uniform mat4 uVP,uModel;
    uniform vec2 uStroke;
    uniform float uTime;
    varying vec3 vPos,vN,vColor;
    void main(){
      vec3 p=aPos;
      // The turtle paddles with its front flippers. The fish flex at the tail.
      ${globalThis.IslandReefRare?.motion||''}if(uStroke.y>1.5){
        float flipper=smoothstep(.248,.487,abs(p.x))*smoothstep(-.17,.05,p.z);
        p.y+=sin(uStroke.x)*.11*flipper;
        p.z+=cos(uStroke.x)*.038*flipper;
      }else if(uStroke.y>.5){
        p.x+=sin(uStroke.x+p.z*9.)*.033*smoothstep(0.,.145,-p.z);
      }
      // Only the teal plankton material in the fixed reef mesh moves.
      if(uStroke.y<.5&&aColor.r<.02&&aColor.g>.9&&aColor.b>.5){
        p.x+=.12*sin(.66*uTime+p.z);
        p.y+=.052*sin(.86*uTime+p.x);
      }
      vec4 world=uModel*vec4(p,1.);
      vPos=world.xyz;vN=normalize(mat3(uModel)*aNorm);
      vColor=aColor;gl_Position=uVP*world;
    }`;
  const light=`
    uniform float uTime,uNight;
    uniform vec3 uEye;
    float ripple(vec2 x){
      float t=uTime;
      vec2 q=x*3.;
      q+=.5*cos(q.yx+t*.67)+.17*sin(q.yx*3.-t*.4);
      float a=sin(q.x+sin(q.y*1.23+t))+.82*sin(q.y+cos(q.x*.76-t));
      return .045/(.06+a*a*3.);
    }
    vec3 haze(vec3 dir){
      float light=smoothstep(-.6,.8,dir.y);
      float rays=pow(max(dot(dir,normalize(vec3(-.43,.83,-.41))),0.),7.);
      float fan=dir.x+.35*dir.y+.27*dir.z;
      float beam=pow(max(0.,.5+.5*sin(31.*fan+sin(uTime*.38+fan*15.))),5.);
      beam*=.45+.55*cos(5.*fan+.14*uTime);
      vec3 mist=mix(mix(vec3(.016,.28,.39),vec3(.157,.794,.87),light)+.45*rays,
                    mix(vec3(.015,.085,.16),vec3(.092,.34,.43),light),uNight);
      return mist+vec3(.11,.18,.15)*beam*light*(1.-.72*uNight);
    }`;
  const fragment=`
    precision highp float;
    uniform vec4 uLamp;
    varying vec3 vPos,vN,vColor;`+light+`
    void main(){
      vec3 delta=vPos-uEye;
      float dist=length(delta);
      vec3 dir=normalize(delta);
      vec3 n=normalize(vN);
      float top=max(0.,dot(n,normalize(vec3(-.38,.9,-.25))));
      float sun=ripple(vPos.xz+vPos.y*vec2(.42,.15))*(1.-.68*uNight);
      float shelf=.83+.17*smoothstep(-3.6,-1.5,vPos.y);
      vec3 lit=sqrt(max(vec3(0.),vColor))*(.69+.52*top+.58*top*sun)*shelf;
      // Slow, irregular ridges in the sand carry the highlights under the arch.
      float sand=step(.59,vColor.r)*step(.47,vColor.g)*(1.-step(.43,vColor.b))*step(vPos.y,-3.25);
      float grain=sin(vPos.z*36.+sin(vPos.x*2.)*2.+1.7*sin(vPos.x*5.+vPos.z));
      lit*=1.+sand*(.035*grain-.04);
      lit*=mix(vec3(1.01,1.04,1.09),vec3(.22,.39,.62),uNight);
      // The lamp originates at the viewing eye. A pixel's depth test therefore
      // selects the *first* surface on the exact same ray for camera and lamp.
      // No extra shadow map or screen-space overlay is needed for a photograph.
      float focus=dot(dir,uLamp.xyz);
      float cone=smoothstep(.866,.962,focus)*(.70+.30*smoothstep(.961,.999,focus));
      float power=uLamp.w*cone*(1.-smoothstep(4.5,8.,dist))/(1.+.105*dist*dist);
      lit+=vec3(.10,.2,.22)*sun*top;

      // Cool specks emerge at dusk. The clam's mantle has a softer rim.
      float spot=(1.-step(.02,vColor.r))*step(.9,vColor.g)*step(.5,vColor.b);
      float fleck=step(.88,vColor.g)*step(.6,vColor.b)*(1.-step(.22,vColor.r));
      lit+=vec3(.1,.61,.55)*uNight*(fleck*.46+spot*(.68+.31*sin(1.71*uTime+vPos.x*8.)));
      // The roof shades the passage. The shaft of sunlight tracks the
      // uneven opening in the limestone rather than illuminating the ceiling.
      float channel=smoothstep(5.78,7.36,-vPos.z)*(1.-smoothstep(1.52,3.34,abs(vPos.x+.31)));
      float side=(1.-smoothstep(1.1,2.42,abs(vPos.z+12.)))*(1.-smoothstep(8.,10.,abs(vPos.x+.31)));
      channel=max(channel,side*smoothstep(1.48,2.38,abs(vPos.x+.31)));
      vec2 aperture=vPos.xz+vec2(.31,12.)+vec2(.08,-.055)*(vPos.y+2.4);
      float shaft=1.-smoothstep(.51,1.51,length(aperture*vec2(.92,1.05)));
      float grotto=channel*(1.-smoothstep(-1.83,-.88,vPos.y));
      vec3 shade=vec3(.38,.52,.64);
      lit*=mix(vec3(1.),shade,grotto*(1.-shaft));
      lit+=grotto*vec3(.21,.39,.37)*shaft*(.56+.74*sun)*(.99-.71*uNight);
      lit+=grotto*vec3(.11,.62,.54)*fleck*(.58+.24*sin(vPos.z*14.+uTime));
      // Warm fan light at the western pool, cool anemone light to the east.
      float alcove=side*smoothstep(3.8,7.4,abs(vPos.x+.31));
      vec3 glow=vPos.x<-.31?vec3(.55,.32,.08):vec3(.09,.33,.37);
      lit+=alcove*glow*(.46+top*.56+.09*sin(uTime*1.25+vPos.y*2.))*sqrt(vColor);
      // Sunlight falls through the missing planks at the open end of the deck.
      float shelter=smoothstep(16.65,17.65,-vPos.x)*(1.-smoothstep(19.75,20.52,-vPos.x))
        *(1.-smoothstep(1.05,1.68,abs(vPos.z)))*smoothstep(1.28,1.78,-vPos.y);
      lit*=1.-.36*shelter;
      vec3 albedo=sqrt(max(vec3(0.),vColor));
      float diffuse=.32+.68*max(0.,dot(n,-dir));
      lit+=vec3(1.08,.985,.79)*power*diffuse*albedo*(.52+.93*uNight);
      vec3 absorb=exp(-vec3(.134,.073,.064)*dist*dist*.094);
      vec3 fog=haze(dir)*mix(vec3(1.),vec3(.28,.52,.67),grotto);
      vec3 shaded=mix(fog,lit,absorb);
      // Light suspended particles only up to the visible hit.
      shaded+=uLamp.w*cone*vec3(.055,.087,.078)*(1.-exp(-dist*.32));
      // Integrate a short, tapered beam between the eye and the first
      // solid hit. The far wall stays visible through the suspended silt.
      if(uEye.z< -5.12&&vPos.z< -9.8){
        vec2 ray=dir.xz+dir.y*vec2(.08,-.055);
        vec2 from=uEye.xz+vec2(.31,12.)+vec2(.08,-.055)*(uEye.y+2.4);
        float hit=clamp(-dot(from,ray)/max(.01,dot(ray,ray)),0.,dist);
        vec2 offset=from+hit*ray;
        float radius=length(offset);
        float band=1.-smoothstep(.22,1.24,radius);
        float flecks=.55+.45*sin(offset.x*18.+offset.y*13.+uTime*.8);
        float path=band*smoothstep(.0,2.,dist)*smoothstep(.0,.9,hit);
        shaded+=path*mix(vec3(.055,.23,.22),vec3(.016,.066,.087),uNight)*(.69+.31*flecks);
      }
      // Warm colours fade first as the player moves below the surface.
      float immersion=smoothstep(.4,3.1,-uEye.y);
      shaded*=mix(vec3(1.),vec3(.83,.955,.99),immersion*(1.-grotto));
      gl_FragColor=vec4(shaded,1.);
    }`;
  const surface=`
    precision highp float;
    varying vec3 vRay;`+light+`
    void main(){
      vec3 dir=normalize(vRay);
      vec2 p=uEye.xz+(max(.45,-uEye.y)+.9)*dir.xz/max(.04,dir.y);
      float caustic=ripple(p);
      float refraction=smoothstep(.54,.88,dir.y+caustic*.24);
      vec3 c=haze(dir)+vec3(.15,.28,.25)*caustic*smoothstep(.05,.88,dir.y);
      gl_FragColor=vec4(mix(c,mix(vec3(.87,1.,.97),vec3(.18,.46,.61),uNight),refraction),1.);
    }`;
  root.ReefRender={vertex,fragment,surface};
})(globalThis);

;
// Palette names match Blender materials from exhibits.py and arrival/stroke.py.
// The zeroth choice always restores the original GLB colour, including its exact float values.
(() => {
  'use strict';
  const options={
    shirt:['#3f756e','#bc5e40','#4e6697','#e5c17e'],
    bag:['#ad7851','#385d57','#873e42','#393548'],
    skin:['#b88263','#e8b58e','#895a45','#5b392e']
  };
  const channels=Object.keys(options);
  const palette={
    shirt:{
      '3f756e':options.shirt,
      '385f5a':['','#94412d','#384b77','#ba8b4a'],
      '467f76':['','#c96649','#586fa1','#e9c98c'],
      '70978a':['','#d9896d','#7e96c1','#f4da9d'],
      '599082':['','#d37b58','#6984b6','#f1cf91']
    },
    bag:{
      ad7851:options.bag,
      '775440':['','#263f3e','#5b2a30','#292633'],
      bd895f:['','#4b746c','#a5534f','#4f4b60'],
      '98724f':['','#344f51','#773639','#333042'],
      '725341':['','#264440','#612d33','#252332'],
      '86644b':['','#2e514d','#753339','#332e44']
    },
    skin:{
      b88263:options.skin,
      ad7455:['','#d7a27c','#774d3b','#4a2c23'],
      ba8262:['','#e4ae87','#875641','#58362b'],
      '895848':['','#ad6852','#5b372d','#301c19'],
      b67d5d:['','#e5ac86','#895742','#70473a'],
      cc947b:['','#ebc0a6','#a97767','#976459'],
      b37959:['','#dca783','#86533d','#58372c']
    }
  };
  const hands={Kulit:'ad7455',Telapak:'b67d5d',Kuku:'cc947b',Sendi:'b37959'};
  function normalize(saved){
    const outfit={};
    for(const key of channels){
      const i=saved?.[key];
      outfit[key]=Number.isInteger(i)&&i>=0&&i<options[key].length?i:0;
    }
    return outfit;
  }
  function create(linear){
    let outfit=normalize();
    const ranges=new Map();
    // Ranges follow the parser's triangle order, before each joint's primitives
    // are batched into one mesh. No extra draw calls or alternate meshes.
    function track(id){
      if(id!=='player'&&id!=='stroke')return null;
      const offsets=new Map();
      return (node,material,block)=>{
        const mesh=id==='player'?'player:'+node:'model:stroke';
        const start=offsets.get(mesh)||0,end=start+block.length;
        offsets.set(mesh,end);
        const pigment=id==='player'?material?.match(/([a-f0-9]{6})(?:\.\d+)?$/i)?.[1]:hands[material];
        const key=channels.find(k=>Object.hasOwn(palette[k],pigment));
        if(!key)return;
        const colors=[block.slice(6,9),...palette[key][pigment].slice(1).map(linear)];
        if(!ranges.has(mesh))ranges.set(mesh,[]);
        ranges.get(mesh).push({key,start,end,colors,index:0});
      };
    }
    function paint(mesh,vertices){
      const spans=ranges.get(mesh);if(!spans)return false;
      let dirty=false;
      for(const span of spans){
        const index=outfit[span.key];
        if(span.index===index)continue;
        const rgb=span.colors[index];
        for(let i=span.start+6;i<span.end;i+=9)vertices.set(rgb,i);
        span.index=index;dirty=true;
      }
      return dirty;
    }
    function select(visitor,meshes,upload){
      if(channels.every(key=>visitor?.[key]===outfit[key]))return;
      outfit=normalize(visitor);
      for(const mesh of ranges.keys())if(paint(mesh,meshes[mesh]))upload(mesh,meshes[mesh]);
    }
    return {track,paint,select};
  }
  globalThis.IslandAppearance={options,normalize,create};
})();

;
// The arm pivots match the editable hierarchy in arrival/residents.py (Y up).
(() => {
  // The brow strokes and the hair use the same Blender pigment. Only the
  // front arcs lie just above the eyes. Bima's spectacle bridge stays rigid.
  function separateBrows(groups,name,id,vertices){
    const head=[],left=[],right=[];
    for(let i=0;i<vertices.length;i+=27){
      const tri=vertices.subarray(i,i+27);
      const arc=[0,9,18].every(j=>Math.abs(tri[j])>.04&&Math.abs(tri[j])<.14&&
        tri[j+1]>1.482&&tri[j+1]<1.513&&tri[j+2]>.145);
      (arc?(tri[0]<0?left:right):head).push(...tri);
    }
    if(!left.length||!right.length)return;
    groups[name].pop();
    if(head.length)groups[name].push(new Float32Array(head));
    (groups[id+'/Brow.L']??=[]).push(new Float32Array(left));
    (groups[id+'/Brow.R']??=[]).push(new Float32Array(right));
  }
  function split(groups){
    return (name,material,vertices)=>{
      const [id,limb]=name.split('/');
      if(limb==='Umbrella'&&ArrayBuffer.isView(vertices)){
        // The exported pole and canopy ribs share a pigment. Split them once,
        // keeping the shaft and its end cap rigid when the fabric closes.
        const pole=[],canopy=[];
        for(let i=0;i<vertices.length;i+=27){
          const a=vertices[i+1],b=vertices[i+10],c=vertices[i+19];
          const cloth=Math.min(a,b,c)>1.86&&Math.max(a,b,c)<2.21;
          (cloth?canopy:pole).push(...vertices.subarray(i,i+27));
        }
        groups[name].pop();
        if(pole.length)groups[name].push(new Float32Array(pole));
        if(canopy.length)(groups[name+'/Canopy']??=[]).push(new Float32Array(canopy));
        return;
      }
      if(limb==='Head'&&ArrayBuffer.isView(vertices)){
        if(/(352525|332828|5f5550)$/.test(material))return separateBrows(groups,name,id,vertices);
        if(material?.endsWith('793c31')){
          groups[name].pop();
          (groups[id+'/Mouth']??=[]).push(vertices);
          return;
        }
      }
      const joint=material?.split(' ')[0];
      const part=joint==='Forearm'?'Forearm.'+limb.at(-1):joint;
      if(!['Forearm.L','Forearm.R','Tool','Eyes'].includes(part))return;
      groups[name].pop();
      (groups[id+'/'+part]??=[]).push(vertices);
    };
  }
  const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],neck=[0,1.225,0],hand=[-.3322,.7007,.0638];
  const duties={sari:'seduh',bima:'rute',nara:'pancing'},offset={sari:0,bima:1.5,nara:3};
  const canopyPart='Umbrella/Canopy';
  const wideHub=[-.363,2.189,.462],hub=[-.1639,2.189,.3069];
  function ease(t,from,to){
    const f=Math.max(0,Math.min(1,(t-from)/(to-from)));
    return f*f*(3-2*f);
  }
  const pulse=(t,a,b,c,d)=>ease(t,a,b)*(1-ease(t,c,d));
  // At conversation frame rates, keep the lid down across at least one
  // rendered frame. Two longer gaps and an occasional double blink break sync.
  function blinkAt(time){
    const t=time%13.7;
    return pulse(t,1.82,1.90,1.97,2.10)+pulse(t,6.73,6.81,6.86,6.99)+
      pulse(t,7.03,7.1,7.15,7.27)+pulse(t,10.02,10.10,10.17,10.32);
  }
  const rhythm={
    sari:{rate:.94,sweep:.15,lift:.35,lean:.072},
    nara:{rate:.84,sweep:.38,lift:.45,lean:-.052},
    bima:{rate:1.09,sweep:.075,lift:.32,lean:.037}
  };
  function expression(id,time,age,still){
    if(still)return null;
    const t=Number.isFinite(age)?age*rhythm[id].rate:-1;
    const accent=pulse(t,.02,.23,.41,.83);
    const reply=pulse(t,1.04,1.27,1.37,1.76);
    const gesture=pulse(t,.12,.57,.78,1.31)+.48*pulse(t,1.35,1.66,1.78,2.16);
    // Short phrases leave space to listen. The mouth rests once the line ends.
    const opening=pulse(t,.06,.21,.24,.40)+.72*pulse(t,.39,.54,.58,.76)+
      .46*pulse(t,.79,.92,.94,1.07)+.93*pulse(t,1.11,1.25,1.30,1.49)+
      .51*pulse(t,1.54,1.69,1.73,1.87)+.79*pulse(t,1.89,2.02,2.09,2.28);
    const smile=pulse(t,.09,.48,1.85,2.76);
    const glance=pulse(time%9.7,3.11,3.6,4.11,4.72)*(1-smile);
    const nod=pulse(t,.36,.62,.67,1.05)+.5*pulse(t,1.59,1.87,1.92,2.30);
    return {accent,reply,gesture,opening,smile,glance,nod,
      gaze:.0036*(accent-.85*reply-glance)+.0013*Math.sin(time*1.19),
      blink:blinkAt(time)};
  }
  function face({trs,multiply},head,blink,expression){
    const {accent=0,reply=0,opening=0,smile=0,gaze=0}=expression||{};
    const close=.96*blink;
    const Eyes=multiply(head,trs([gaze,1.456*close,0],undefined,[1,1-close,1]));
    const brow=(lift)=>lift?multiply(head,trs([0,lift,0])):head;
    // Scale at the corners of the existing smile, lowering the centre as the
    // vowels open. The brow is allowed only a few mm beneath the hat brim.
    const width=1+.11*smile-.18*opening,depth=.65*opening+.1*smile;
    const Mouth=depth?multiply(head,trs([0,-1.352*depth,.0008*opening],undefined,[width,1+depth,1])):head;
    return {Eyes,Mouth,'Brow.L':brow(.009*accent+.003*reply-.002*blink),
      'Brow.R':brow(.006*accent+.008*reply-.002*blink)};
  }
  function create({trs,joint,multiply,rotation}){
    const matrices={trs,multiply};
    function fold(pose,forearm,amount,wide){
      if(amount>=1){pose.Umbrella=pose[canopyPart]=forearm;return}
      const t=1-amount,tip=wide?wideHub:hub;
      // Tip the canopy clear of the head before drawing in the ribs. The
      // telescoping staff folds down from the palm only after the brim clears.
      const tipOut=ease(t,0,.35),gather=ease(t,.19,.61),lower=ease(t,.48,1);
      const reach=1-.635*ease(t,.43,.85);
      const wrist=joint(forearm,hand,X,.47*tipOut+2.25*lower);
      const scale=trs(hand,undefined,[reach,reach,reach]);
      pose.Umbrella=multiply(wrist,multiply(scale,trs(hand.map(n=>-n))));
      // Preserve the rib length while the canopy narrows. Align the closed
      // bundle with the slight lean of the shaft above the grip.
      const width=1-.929*gather,r=wide?.9603:.7744;
      const depth=Math.sqrt(1+(1-width*width)*(r/.3069)**2);
      const axis=joint(joint(pose.Umbrella,tip,X,(wide?.262:.161)*gather),tip,Z,(wide?.021:-.11)*gather);
      pose[canopyPart]=multiply(axis,multiply(trs(tip,undefined,[width,depth,width]),trs(tip.map(n=>-n))));
    }
    return (root,p,seconds,view,calm,coffee=false)=>{
      const chat=view==='conversation',still=view==='pair',fixed=still||calm;
      const time=fixed?0:seconds+offset[p.id];
      const stride=chat||still?0:Math.sin(p.gait||0)*Math.min(1,(p.speed||0)/1.45);
      const canopy=p.canopy??(p.umbrella?1:null);
      const opening=calm?Number(p.umbrella):canopy;
      const reach=canopy===null?0:ease(opening,.1,.49)*(1-ease(opening,.72,1));
      const work=!coffee&&canopy===null&&!still&&(chat||!p.walking&&!p.accompanying&&p.tip===duties[p.id]);
      const body=multiply(root,trs([0,.004*Math.sin(time*2.2)+.035*stride*stride,0],rotation(Y,-.04*stride)));
      const style=rhythm[p.id],line=chat?expression(p.id,time,p.speaking,fixed):null;
      const glance=line?.glance||0;
      const look=chat?.017*Math.sin(time*1.36)-.23*glance:p.glance||0;
      const nod=chat?.018+.013*Math.sin(time*2.07)+.17*glance+.103*(line?.nod||0):p.nod||0;
      const tilt=line?style.lean*(line.accent-line.reply-.52*glance):0;
      let head=joint(joint(body,neck,Y,look),neck,X,nod);
      if(tilt)head=joint(head,neck,Z,tilt);
      const blink=fixed?0:line?line.blink*ease(p.speaking??1,.45,.64):blinkAt(time);
      const pose={Body:body,Head:head,...face(matrices,head,blink,line)};
      for(const side of [-1,1]){
        const suffix=side<0?'L':'R',shoulder=[side*.2585,1.1506,-.0066],elbow=[side*.3443,.9163,-.011];
        const holding=work&&side<0,rain=canopy!==null&&side<0;
        const flask=coffee&&side>0;
        const beat=!flask&&line&&side>0?line.gesture:0;
        const wave=!flask&&side===1&&!chat?(p.gesture||0):0;
        const lift=flask?.28+.09*stride:holding?.86+.045*Math.sin(time*1.41)+.04*(line?.reply||0):
          rain?.55*reach:style.lift*beat+.095*Number(chat)+.51*stride*side;
        const bend=flask?.79-.045*stride:holding?.77+.063*Math.sin(time*2.12):
          rain?.70*reach:.82*beat+.05*Math.abs(stride);
        let arm=joint(body,shoulder,X,-lift);
        if(wave||beat)arm=joint(arm,shoulder,Z,wave*(1.5+(fixed?0:.15*Math.sin(time*9)))+style.sweep*beat);
        const forearm=joint(arm,elbow,X,-bend);
        pose['Leg.'+suffix]=joint(root,[side*.1606,.671,0],X,.6*stride*side);
        pose['Arm.'+suffix]=arm;
        pose['Forearm.'+suffix]=forearm;
        if(holding)pose.Tool=joint(forearm,hand,X,lift+bend+(p.id==='bima'?.24:0));
        if(flask){
          const grip=[.3322,.7007,.0638];
          const level=joint(forearm,grip,X,lift+bend);
          pose.Flask=multiply(level,trs([grip[0]-.073,grip[1]-.103,grip[2]+.014],rotation(Y,Math.PI)));
        }
        if(rain)fold(pose,reach?joint(forearm,hand,X,lift+bend):forearm,opening,p.id==='nara');
      }
      return pose;
    };
  }
  globalThis.IslandGestures={create,split,face,expression};
})();

;
// Drippy's tabletop coordinates are decimetres, the travel vessel and visitor use metres.
(() => {
  'use strict';
  const mouth=[-.90,1.93,.14],travel=[-.182,.805,-.309];
  const parts=['Base','Grounds','Kettle','Copper','Stream','Ripple','Drop'];
  const fraction=x=>Number.isFinite(x)?Math.max(0,Math.min(1,x)):0;
  function pose({pour,fill,time}={},falling=false){
    const lift=fraction(pour),clock=Number.isFinite(time)?time%600:0;
    // The resting spout clears the side of the filter before it tips forward.
    const offset=.34*Math.max(0,1-lift/.75);
    const stream=fraction((lift-.75)/.2);
    const arrival=falling||stream>=.95;
    const ripple=arrival&&lift>0?.42+.55*(clock*3.8%1):0;
    // A final drop falls under gravity as the kettle is being set down.
    const age=(.75-lift)/.71;
    const drop=falling&&age>0&&age<1?mouth[1]-.57*age*age:null;
    return {angle:(lift-1)*.462,offset,fill:fraction(fill),clock,stream,ripple,drop};
  }
  function frame(aspect){
    const height=Math.max(3.0,5.25/aspect);
    return {width:height*aspect,height};
  }

  // Surface ids: ordinary, copper, coffee, water, wooden worktop, paused island.
  const vertex=`
    attribute vec3 aPos,aNorm,aColor;
    uniform mat4 uVP,uLight,uModel;
    uniform vec3 uFrame;
    uniform float uSurface;
    varying vec3 vP,vN,vColor,vLight;
    void main(){
      if(uSurface>=4.){
        gl_Position=vec4(aPos.xy,1.,1.);
        vN=vec3(0.,1.,0.);vColor=vec3(1.);
        vP=vec3(aPos.x*uFrame.x,0.,-(aPos.y*uFrame.y+uFrame.z)/.390731);
      }else{
        vec4 point=uModel*vec4(aPos,1.);
        gl_Position=uVP*point;vP=point.xyz;
        vN=mat3(uModel)*aNorm;vColor=aColor;
      }
      vLight=(uLight*vec4(vP,1.)).xyz*.5+.5;
    }`;
  const fragment=`
    precision highp float;
    varying vec3 vP,vN,vColor,vLight;
    uniform float uSurface,uTime,uFill,uNight;
    uniform vec2 uSize;
    uniform sampler2D uShadow,uScene;
    float visibility(vec2 p,float z){
      return step(z,dot(texture2D(uShadow,p),vec4(1.,1./255.,1./65025.,1./16581375.)));
    }
    float sun(float incidence){
      if(uSize.x<1.||max(abs(vLight.x-.5),abs(vLight.y-.5))>.498)return 1.;
      vec2 uv=vLight.xy*uSize.y/uSize.x;
      float r=1.05/uSize.x;
      float d=vLight.z-max(.0014,.004*(1.-incidence));
      return .25*(visibility(uv+vec2(.4,1.)*r,d)+visibility(uv-vec2(.4,1.)*r,d)
        +visibility(uv+vec2(1.,-.4)*r,d)+visibility(uv-vec2(1.,-.4)*r,d));
    }
    void main(){
      if(uSurface>4.5){
        // A single texture copy keeps the paused island behind the dialog.
        gl_FragColor=texture2D(uScene,gl_FragCoord.xy/uSize);return;
      }
      vec3 normal=normalize(vN);
      vec3 L=normalize(vec3(-4.,7.,3.)),V=vec3(0.,.390731,.920505);
      vec3 R=reflect(-V,normal);
      float edge=1.-clamp(dot(V,normal),0.,1.);
      float nl=max(0.,dot(normal,L)),light=sun(nl);
      vec3 pigment=vColor;
      float gloss=.034;
      float occlusion=1.;
      // Painted planks of the pier. Grain runs along the boards.
      if(uSurface>3.5){
        vec2 p=vP.xz;
        float lane=p.y+.135*p.x;
        float grain=sin(lane*42.+sin(p.x*1.3)+.5*sin(p.x*4.+lane*12.));
        float gap=abs(fract(lane*.73)-.5);
        pigment=vec3(.051,.174,.148)*(.88+.044*grain+.072*sin(floor(.5+lane*.73)*4.));
        pigment*=.47+.53*smoothstep(.004,.012,gap);
        vec2 rim=max(abs(p)-vec2(2.22,.92),vec2(0.));
        occlusion=.46+.54*smoothstep(.08,.47,length(rim));
        // Oblique palm shadows soften toward the far side of the table.
        float palm=sin(p.x*6.-p.y*3.+.23*p.x*p.x);
        float shade=smoothstep(1.2,3.95,abs(p.x-.15*p.y));
        pigment*=1.-shade*(.16+.28*smoothstep(-.38,.87,palm));
        pigment*=1.-smoothstep(2.,7.,length(p))*.31;
        gloss=0.;
      }else if(uSurface>2.5){
        float flash=.5+.5*sin(vP.y*55.+uTime*31.);
        pigment=mix(vec3(.27,.65,.67),vec3(.79,1.,.99),edge*.64+flash*.36);
        gloss=.4;
      }else if(uSurface>1.5){
        float wet=smoothstep(0.,.22,uFill);
        pigment*=mix(1.,.52,wet);
        gloss+=wet*.12;
      }else if(uSurface>.5){
        // Warm copper reflects the sunlit opening to the left of the counter.
        float stripe=exp(-13.*abs(R.x+.55))+.45*exp(-18.*abs(R.x-.77));
        float sky=smoothstep(-.4,.2,R.y);
        pigment*=.52+.64*sky+1.45*stripe;
        pigment+=vec3(.45,.30,.15)*stripe*sky;
        gloss=.28;
      }else if(vP.y<.19){
        float a=length((vP.xz-vec2(-.90,.14))*vec2(1.,1.1));
        occlusion=.6+.4*smoothstep(.5,.96,a);
      }
      vec3 bounce=mix(vec3(.52,.39,.30),vec3(.48,.58,.63),normal.y*.5+.5);
      vec3 warm=mix(vec3(.90,.77,.57),vec3(1.,.64,.34),uNight);
      vec3 color=pigment*(bounce*(1.-.43*uNight)+warm*nl*light)*occlusion;
      // At sunset the work light pools around the mug, leaving the bench cool.
      float away=smoothstep(1.,4.5,length(vP.xz-vec2(-.35,.2)));
      color*=mix(vec3(1.),mix(vec3(.92,.82,.73),vec3(.14,.26,.41),away),uNight);
      color+=gloss*(pow(max(dot(R,L),0.),31.)*light*warm+.36*edge*edge);
      color+=vec3(.10,.14,.15)*max(0.,dot(normal,vec3(.7,.1,-.7)))*edge;
      gl_FragColor=vec4(sqrt(max(vec3(0.),color/(1.+color*.31))),1.);
    }`;

  // The same WebGL context, depth program, shadow attachment, and mesh buffers
  // are shared with the map. All stage changes are local to this function.
  function create({gl,compile,useMesh,shadow,shadowFbo,shadowTex,shadowSize,haveShadow,
                   identity,joint,trs,multiply,lookAt,ortho}){
    const shader=compile(vertex,fragment,'uVP uLight uModel uFrame uSurface uSize uTime uFill uNight uShadow uScene');
    const basis=identity(),look=lookAt([0,1.08+3.90731,9.20505],[0,1.08,0]);
    const light=multiply(ortho(6.6,6.6,.1,16),lookAt([-4,7.8,3],[0,.8,0]));
    const pixels=Math.min(768,shadowSize);
    let snapshot=null,lastLift=0,falling=false,stageWidth=0,stageHeight=0;
    function release(){
      if(snapshot)gl.deleteTexture(snapshot);
      snapshot=null;lastLift=0;falling=false;
    }
    function capture(){
      const texture=gl.createTexture();
      gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texture);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.copyTexImage2D(gl.TEXTURE_2D,0,gl.RGB,0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,0);
      snapshot=texture;stageWidth=gl.canvas.clientWidth;stageHeight=gl.canvas.clientHeight;
    }
    function draw(target,sample,night,refresh){
      const ctx=target.getContext('2d');
      if(!ctx||!target.width||!target.height)return false;
      if(snapshot&&(gl.canvas.clientWidth!==stageWidth||gl.canvas.clientHeight!==stageHeight))release();
      if(!snapshot){refresh();capture()}
      const lift=fraction(sample.pour);
      if(lift>lastLift)falling=false;
      if(lastLift>.86&&lift<lastLift)falling=true;
      lastLift=lift;
      const {angle,offset,fill,clock,stream,ripple,drop}=pose(sample,falling);
      const kettle=joint(trs([offset,0,0]),mouth,[0,0,1],angle);
      const surface=[['Base',basis,0],['Grounds',basis,2],['Kettle',kettle,0],['Copper',kettle,1]];
      const scale=Math.min(1,gl.drawingBufferWidth/target.width,gl.drawingBufferHeight/target.height,1100/target.width);
      const w=Math.max(1,Math.floor(target.width*scale)),h=Math.max(1,Math.floor(target.height*scale));
      const {width,height}=frame(w/h);
      const vp=multiply(ortho(width,height,.1,16),look);
      if(haveShadow){
        gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFbo);
        gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,pixels,pixels);
        gl.viewport(0,0,pixels,pixels);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.useProgram(shadow.program);
        for(const [part,matrix] of surface){
          gl.uniformMatrix4fv(shadow.uVP,false,multiply(light,matrix));
          gl.drawArrays(gl.TRIANGLES,0,useMesh('Drippy/'+part,false));
        }
        gl.disable(gl.SCISSOR_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      }
      if(stream>0){
        const radius=.4+.6*stream;
        const y=falling?1.36:mouth[1];
        surface.push(['Stream',trs([mouth[0]*(1-radius),y*(1-stream),mouth[2]*(1-radius)],undefined,[radius,stream,radius]),3]);
      }
      if(ripple)surface.push(['Ripple',trs([mouth[0]*(1-ripple),0,mouth[2]*(1-ripple)],undefined,[ripple,1,ripple]),3]);
      if(drop!=null)surface.push(['Drop',trs([0,drop-1.80,0]),3]);
      gl.viewport(0,0,w,h);gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(shader.program);
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shadowTex);
      gl.uniform1i(shader.uShadow,0);gl.uniform1i(shader.uScene,1);
      gl.uniform2f(shader.uSize,haveShadow?shadowSize:0,pixels);
      gl.uniform3f(shader.uFrame,width*.5,height*.5,1.08*.920505);
      gl.uniform1f(shader.uTime,clock);gl.uniform1f(shader.uFill,fill);gl.uniform1f(shader.uNight,night);
      gl.uniformMatrix4fv(shader.uVP,false,vp);gl.uniformMatrix4fv(shader.uLight,false,light);
      for(const [part,matrix,id] of surface){
        gl.uniformMatrix4fv(shader.uModel,false,matrix);
        gl.uniform1f(shader.uSurface,id);
        gl.drawArrays(gl.TRIANGLES,0,useMesh('Drippy/'+part,true));
      }
      gl.uniform1f(shader.uSurface,4);
      gl.drawArrays(gl.TRIANGLES,0,useMesh('sky',false));
      try{
        ctx.drawImage(gl.canvas,0,gl.drawingBufferHeight-h,w,h,0,0,target.width,target.height);
      }finally{
        gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);
        gl.disable(gl.DEPTH_TEST);gl.uniform1f(shader.uSurface,5);
        gl.uniform2f(shader.uSize,gl.drawingBufferWidth,gl.drawingBufferHeight);
        gl.drawArrays(gl.TRIANGLES,0,useMesh('sky',false));
        gl.enable(gl.DEPTH_TEST);
      }
      return true;
    }
    return {draw,release};
  }

  globalThis.DrippyScene={parts,pose,frame,mouth,travel,create};
})();

;
// Blender's standing visitor and surveyor share the same limb lengths, in metres.
(() => {
  'use strict';
  const X=[1,0,0],Y=[0,1,0],hip=[0,.70,0],neck=[0,1.225,0];
  const shoulderAt=s=>[s*.2585,1.1506,-.0066],elbowAt=s=>[s*.3443,.9163,-.011];
  const handAt=s=>[s*.3322,.7007,.0638],kneeAt=s=>[s*.1485,.4356,.0099];
  const sub=(a,b)=>a.map((x,i)=>x-b[i]);
  const offset=(a,b,k)=>a.map((x,i)=>x+b[i]*k);
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit=a=>{const length=Math.hypot(...a)||1;return a.map(x=>x/length)};
  const turn=([x,y,z],r)=>[x*Math.cos(r)+z*Math.sin(r),y,z*Math.cos(r)-x*Math.sin(r)];
  const height=({sit=0,breath=0})=>breath-.155*sit;
  // Clear the lip of the desk with the binoculars before lowering the torso.
  const retreat=({desk,sit=0})=>desk?(1-sit)*(.057+.52*sit*(1-sit)):0;
  function leanAngle(actor){
    const {sit=0,lean=.14*sit,yaw=0}=actor;
    // A standing person can shift weight toward an outstretched hand before
    // the elbow locks. Sitting fixes the hip against the bench instead.
    if(sit)return lean;
    let reach=0;
    for(const side of [-1,1]){
      const goal=side<0?actor.left:actor.right;
      if(!goal)continue;
      const delta=sub(goal,shoulder(actor,side,lean));
      if(turn(delta,-yaw)[2]>0)reach=Math.max(reach,Math.hypot(...delta));
    }
    return lean+Math.min(.34,2.6*Math.max(0,reach-.458));
  }
  function shoulder(actor,side,lean=leanAngle(actor)){
    const {x=0,z=0,yaw=0}=actor;
    const [sx,sy,sz]=sub(shoulderAt(side),hip);
    const local=[sx,sy*Math.cos(lean)-sz*Math.sin(lean),sy*Math.sin(lean)+sz*Math.cos(lean)];
    return offset([x,hip[1]+height(actor),z-retreat(actor)],turn(local,yaw),1);
  }

  // Cover the gap left by a bent trouser seam or cuff. Bake the small joint into
  // the shin or forearm buffer once, using the current outfit's vertex colours.
  function cap(vertices,center,radii,tint){
    function vertex(i,j){
      const a=i*Math.PI/5,b=j*Math.PI/6;
      const n=[Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)];
      return [...center.map((v,k)=>v+radii[k]*n[k]),...unit(n.map((v,k)=>v/radii[k])),...tint];
    }
    for(let i=0;i<10;i++)for(let j=0;j<6;j++){
      const a=vertex(i,j),b=vertex(i,j+1),c=vertex(i+1,j+1),d=vertex(i+1,j);
      if(j!==5)vertices.push(...a,...c,...b);
      if(j!==0)vertices.push(...a,...d,...c);
    }
  }
  function split(name,source){
    const [model,part]=name.split('/');
    if(part==='Tool'||part==='Umbrella')return {};
    if(part==='Topi pantai')return {Head:source};
    if(part==='Kemeja linen'||part==='Laptop sling')return {Body:source};
    const leg=part.startsWith('Leg.'),arm=model==='Explorer'&&part.startsWith('Arm.');
    const face=part==='Glasses and side part';
    if(!leg&&!arm&&!face)return {[part]:source};
    const suffix=part.at(-1),side=suffix==='L'?-1:1;
    const center=leg?kneeAt(side):elbowAt(side),upper=[],lower=[];
    let tint;
    for(let i=0;i<source.length;i+=27){
      const tri=source.subarray(i,i+27);
      const low=Math.min(tri[1],tri[10],tri[19]),high=Math.max(tri[1],tri[10],tri[19]);
      let below;
      if(leg)below=high<=center[1]+.0001;
      else if(arm){
        // The solid cuff and the top cap of the skin both cross the elbow plane.
        // The shaft's cap fits inside a 76 mm radius, the cuff starts at 92 mm.
        below=low<.87||[0,9,18].every(j=>Math.hypot(tri[j]-center[0],tri[j+1]-center[1],tri[j+2]-center[2])<.08);
      }else{
        below=[0,9,18].every(j=>Math.abs(Math.abs(tri[j])-.0924)<.02&&Math.abs(tri[j+1]-1.456)<.025&&tri[j+2]>.168);
      }
      (below?lower:upper).push(...tri);
      if(!face&&below&&Math.abs(high-center[1])<.04&&!tint)tint=tri.slice(6,9);
    }
    if(face)return {Head:new Float32Array(upper),Eyes:new Float32Array(lower)};
    if(tint)cap(lower,center,leg?[.119,.121,.134]:[.07,.07,.07],tint);
    return {[part]:new Float32Array(upper),[(leg?'Shin.':'Forearm.')+suffix]:new Float32Array(lower)};
  }

  // Travel is one draw while walking. Its rounded latch is a separate shell
  // inside the 26 mm port radius, so the drinking pose can hinge just that part.
  function splitFlask(source){
    const tab=[],vessel=[];
    for(let i=0;i<source.length;i+=27){
      const tri=source.subarray(i,i+27);
      const latch=[0,9,18].every(j=>tri[j+1]>.1943&&Math.hypot(tri[j],tri[j+2])<.022);
      (latch?tab:vessel).push(...tri);
    }
    return {Vessel:new Float32Array(vessel),Tab:new Float32Array(tab)};
  }

  const upperLength=Math.hypot(...sub(elbowAt(1),shoulderAt(1)));
  const lowerLength=Math.hypot(...sub(handAt(1),elbowAt(1)));
  function limbs({trs,multiply,rotation}){
    // A rigid transform that sends the rest joint to its posed joint and turns
    // the bone toward its target. Leave twist relative to the character's yaw.
    function bone(start,end,a,b,yaw){
      const raw=turn(sub(end,start),yaw),dir=sub(b,a),axis=cross(raw,dir);
      const size=Math.hypot(...axis),angle=Math.atan2(size,dot(raw,dir));
      const aim=rotation(size>1e-8?unit(axis):X,angle);
      return multiply(trs(a,aim),multiply(trs(undefined,rotation(Y,yaw)),trs(start.map(x=>-x))));
    }
    function reach(a,side,goal,yaw=0){
      const delta=sub(goal,a),len=Math.hypot(...delta);
      const d=Math.min(upperLength+lowerLength,Math.max(upperLength-lowerLength,len));
      const dir=len>1e-7?unit(delta):[0,-1,0];
      const along=(upperLength**2-lowerLength**2+d*d)/(2*d);
      const radius=Math.sqrt(Math.max(0,upperLength**2-along**2));
      // Bend outward and down, keeping both elbows clear of the shirt front.
      const pole=turn([side*.60,-.92,-.55],yaw);
      let bend=offset(pole,dir,-dot(pole,dir));
      if(Math.hypot(...bend)<1e-6)bend=cross(dir,Y);
      const b=offset(offset(a,dir,along),unit(bend),radius),c=offset(a,dir,d);
      return [bone(shoulderAt(side),elbowAt(side),a,b,yaw),bone(elbowAt(side),handAt(side),b,c,yaw)];
    }
    return {bone,reach};
  }
  function create({trs,joint,multiply,rotation}){
    const matrices={trs,multiply},{bone,reach}=limbs({trs,multiply,rotation});
    return actor=>{
      const {x=0,z=0,yaw=0,sit=0,look=0,nod=0,blink=0}=actor,lean=leanAngle(actor);
      const root=trs([x,0,z-retreat(actor)],rotation(Y,yaw));
      const Body=joint(multiply(root,trs([0,height(actor),0])),hip,X,lean);
      const Head=joint(joint(Body,neck,Y,look),neck,X,nod);
      // A shared seat uses the resident's speaking face. Keep the lips rigid
      // during the flask handoff and sip so the port meets the same point.
      const face=actor.expression?IslandGestures.face(matrices,Head,blink,actor.expression):{
        Mouth:Head,'Brow.L':Head,'Brow.R':Head,
        Eyes:multiply(Head,trs([0,1.456*.96*blink,0],undefined,[1,1-.96*blink,1]))};
      const pose={Body,Head,...face};
      // The hips move back by 24 cm as the knees bend. Feet stay planted.
      const shin=actor.desk?trs([x,0,z+.24*sit+.09]):
        multiply(root,trs([0,0,.24*sit]));
      const bend=actor.desk?-.46-.55*sit:-Math.atan2(.24*sit,.2644-.155*sit);
      // Sitting compresses the back of the trousers against the seat and
      // unrolls the fabric over the thigh. Keep the knee pivot on the shin.
      const cloth=actor.desk?[1,1+.14*sit,1-.29*sit]:[1,1,1];
      for(const side of [-1,1]){
        const suffix=side<0?'L':'R',goal=side<0?actor.left:actor.right;
        const knee=kneeAt(side);
        pose['Leg.'+suffix]=multiply(shin,multiply(trs(knee,rotation(X,bend),cloth),trs(knee.map(n=>-n))));
        pose['Shin.'+suffix]=shin;
        if(actor.feet){
          // During the final steps each shoe has its own heading. Pin the
          // shin to it and aim the thigh back towards the moving hip.
          const [fx,lift,fz,heading]=actor.feet[suffix];
          const pivot=[knee[0],0,0];
          const step=multiply(trs([fx,lift,fz],rotation(Y,heading)),trs(pivot.map(x=>-x)));
          pose['Shin.'+suffix]=step;
          const planted=[fx+knee[2]*Math.sin(heading),knee[1]+lift,fz+knee[2]*Math.cos(heading)];
          const thigh=[knee[0],.70,knee[2]];
          const jointAtHip=offset([x,height(actor)+.672,z-.027],turn([knee[0],0,0],yaw),1);
          pose['Leg.'+suffix]=bone(knee,thigh,planted,jointAtHip,yaw);
        }
        const [arm,forearm]=goal?reach(shoulder(actor,side,lean),side,goal,yaw):[Body,Body];
        pose['Arm.'+suffix]=arm;pose['Forearm.'+suffix]=forearm;
      }
      return pose;
    };
  }
  globalThis.IslandDuetRig={create,split,splitFlask,shoulder,limbs};
})();

;
// All measurements are in metres. Staging is local to the two people, +Z faces the viewer.
(() => {
  'use strict';
  const mix=(a,b,k)=>a+(b-a)*k;
  const blend=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k));
  function ease(t,from,to){
    const u=Math.min(1,Math.max(0,(t-from)/(to-from)));
    return u*u*(3-2*u);
  }
  const beat=(t,from,to)=>Math.sin(Math.PI*ease(t,from,to));
  const tableOrigin=[37,0,-3.045];
  const hinge=.24,hingeY=.768;
  function handoff(t){
    const offer=ease(t,.18,1.16),take=ease(t,1.73,2.53);
    const reach=ease(t,.53,1.19),release=ease(t,1.48,2.32);
    const bottle=[-.278*(1-offer)+.386*take,.868+.125*offer-.084*take+.044*beat(t,1.73,2.53),
      .277-.15*offer+.226*take];
    // The giver supports the base. Both palms make contact before the base is released.
    const give=[bottle[0]-.075,bottle[1]+.061,bottle[2]];
    // Bima turns the flask as he draws it in, freeing his other hand for the walk.
    const turn=Math.PI*ease(t,1.74,2.43);
    const catchAt=[bottle[0]+.075*Math.cos(turn),bottle[1]+.142,bottle[2]-.075*Math.sin(turn)];
    const support=[bottle[0]+.075,bottle[1]+.085,bottle[2]-.02];
    const player={x:-.477,z:0,yaw:.69,sit:0,look:.46-.32*offer+.34*take,
      nod:.05+.32*offer-.28*take,lean:.058*beat(t,.2,2.35),blink:beat(t,1.93,2.18),
      right:blend(give,[-.243,.762,.027],release)};
    const bima={x:.477,z:0,yaw:-.69+.49*take,sit:0,look:-.42+.33*reach-.57*take,
      nod:.06+.26*reach-.19*take+.15*beat(t,2.34,2.82),blink:beat(t,.16,.38),lean:.07*beat(t,.35,2.35),
      left:blend([.245,.777,.009],catchAt,reach),
      right:blend([.69,.726,.25],support,ease(t,1.91,2.68))};
    // Withdraw the giver's hand before the flask leaves the shared grip.
    player.right[0]-=.111*beat(t,1.53,2.55);
    player.right[1]-=.093*beat(t,1.53,2.55);
    return {kind:'handoff',player,bima,bottle,received:t>=1.36,close:beat(t,0,2.85)};
  }
  const sitDuration=5.4,portHeight=.1947;
  const X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
  function flask(sample,{trs,rotation,multiply,joint}){
    const base=trs(sample.bottle,rotation(Y,Math.PI));
    const Vessel=sample.tilt?multiply(base,trs(undefined,rotation(X,sample.tilt))):base;
    const Tab=sample.tab?joint(Vessel,[.017,.1963,0],Z,-sample.tab):Vessel;
    return {Vessel,Tab};
  }
  function sip(t,bima,player){
    const tableSpot=[.675,.76,.505],rest=[.771,.837,.355];
    if(t>=sitDuration){
      bima.right=rest;
      return {bottle:tableSpot,tilt:0,tab:0,close:0};
    }
    const gather=ease(t,.27,1.2),place=ease(t,4.22,4.85),away=ease(t,4.91,5.36);
    const face=ease(t,.62,1.41)-ease(t,4.26,5.2);
    const lift=ease(t,1.77,2.53)-ease(t,3.36,4.04);
    const taste=ease(t,2.48,2.99)-ease(t,3.17,3.74);
    const tab=Math.PI*(ease(t,1.28,1.59)-ease(t,4.04,4.26));
    // Bima looks at the lid before he raises it. The visitor follows the
    // gesture, then glances down as the flask touches the wood.
    bima.yaw*=1-face;bima.look*=1-face;
    bima.lean+=.055*face-.095*lift;
    bima.nod+=.127*face-.121*lift-.36*taste;
    bima.blink+=beat(t,2.71,3.16)+beat(t,4.62,4.87);
    player.look+=.13*lift;
    player.nod+=.104*face-.224*lift+.08*beat(t,3.66,4.44);
    player.blink+=beat(t,2.07,2.3)+beat(t,4.24,4.48);

    // With his head facing forward, follow the outer edge of the lip from
    // the Blender rig (1.218 m high before the resident scale of 1.1).
    const pitch=bima.lean+bima.nod;
    const lipY=.545+.525*Math.cos(bima.lean)+.1148*Math.cos(pitch)-.2112*Math.sin(pitch);
    const lipZ=bima.z+.525*Math.sin(bima.lean)+.1148*Math.sin(pitch)+.2112*Math.cos(pitch);
    const tilt=(Math.PI/2-pitch)*lift,c=Math.cos(tilt),s=Math.sin(tilt);
    // Drive the base from the port, keeping the rim against the moving mouth.
    const bottle=blend(blend([.682,1.002,.46],[bima.x,.855,.37],gather),tableSpot,place);
    bottle[1]=mix(bottle[1]+portHeight,lipY,lift)-portHeight*c;
    bottle[2]=mix(bottle[2],lipZ,lift)+portHeight*s;
    const [x,y,z]=bottle;
    // The palm presents a wider profile when his forearm crosses his chest.
    const width=.099+.012*gather-.012*beat(t,4.26,4.99);
    const grip=[x+width,y+.103*c-.035*s,z-.103*s-.035*c];
    bima.right=blend(grip,rest,away);
    const latch=ease(t,.67,1.24)-ease(t,1.58,2.01)+ease(t,3.56,4.04)-ease(t,4.24,4.78);
    const above=.267+.008*Math.sin(tab)+.081*Math.sin(Math.PI*latch);
    bima.left=blend(bima.left,[x-.02-.025*tab/Math.PI,y+above,z+.005],latch);
    return {bottle,tilt,tab,close:ease(t,.96,2.5)-ease(t,3.4,5.35)};
  }
  function table(seating,unfold){
    const open=side=>ease(unfold,.54+(side>0?.11:0),1.42+(side>0?.09:0));
    function person(side){
      const t=seating+(side>0?-.12:0),sit=ease(t,.12,1.25);
      const angle=Math.PI*(1-open(side)),grip=ease(unfold,.01,.53);
      const release=ease(unfold,1.53,2.05);
      const actor={desk:true,x:side*.444,z:.24*(1-sit)-.05,yaw:-.065*side*sit,sit,
        look:-side*(.12+.28*ease(t,1.25,1.96)-.29*grip),
        nod:.12+.14*beat(t,.14,1.24)+.08*grip+.11*release,blink:beat(t,.39,.64),
        lean:.13*sit+.09*beat(t,0,1.21)+.226*grip-.251*release};
      const rest=[side*.167,.834+.32*(1-sit),.359];
      // Hold the near corners of the two paper leaves, clearing the spine with each thumb.
      const corner=[side*(hinge+.198*Math.cos(angle)),hingeY+.056+.198*Math.sin(angle),.443];
      const palm=blend(rest,corner,grip);
      palm[1]+=.072*beat(unfold,0,.53)+.053*beat(unfold,1.53,2.05);
      actor[side<0?'right':'left']=blend(palm,[side*.345,.828,.348],release);
      if(side<0)actor.left=[-.754,.832+.295*(1-sit),.348];
      return actor;
    }
    const player=person(-1),bima=person(1);
    return {kind:'table',player,bima,...sip(seating,bima,player),
      east:Math.PI*(1-open(1)),west:-Math.PI*(1-open(-1)),
      overhead:ease(unfold,.67,2.38),settle:ease(seating,0,1.79)};
  }
  function camera(sample,aspect){
    if(sample.kind==='handoff'){
      const c=sample.close;
      return {target:[0,1.12+.071*c,.048],eye:[-.28+.40*c,1.42+.08*c,2.75-.29*c],
        height:Math.max(1.77-.16*c,(1.97-.22*c)/aspect)};
    }
    const k=sample.overhead,s=sample.settle,close=sample.close;
    const height=mix(Math.max(2.24-.54*s-.58*close,(2.24-.15*s-.85*close)/aspect),Math.max(.59,1.085/aspect),k);
    const target=blend([.33*close,.95-.02*s+.16*close,.235],[0,.766,.667],k);
    // Arc around the paper. A tiny Z offset keeps the overhead camera's up vector stable.
    const pitch=mix(.25+.075*s-.2*close,Math.PI/2-.00001,k),r=mix(3.05-.9*close,1.35,k);
    return {height,target,eye:[(-.83+.545*s-.81*close)*(1-k),target[1]+r*Math.sin(pitch),target[2]+r*Math.cos(pitch)]};
  }
  globalThis.IslandDuet={handoff,table,camera,flask,sitDuration,tableOrigin,hinge,hingeY};
})();

;
// Bench-local motion in metres. The pivots match the eight existing cat.glb batches.
(() => {
  'use strict';
  const X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
  const chest=[0,.19,0],neck=[0,.245,.132],tail=[0,.21,-.196];
  const duration=2.7,exitDuration=1.4,seat=.405,quarterTurn=Math.PI/2;
  const {sin,cos,PI}=Math;
  const mix=(a,b,t)=>a+(b-a)*t;
  const ramp=t=>Math.max(0,Math.min(1,t));
  function ease(t){
    const u=ramp(t);
    return u*u*(3-2*u);
  }
  function sample(seconds,petAge=Infinity,leaving=false,calm=false){
    const t=calm?(leaving?exitDuration:duration):Math.max(0,seconds);
    const step=(a,b)=>ease((t-a)/(b-a));
    const turn=leaving?step(.065,.57):0;
    const rest=leaving?1-step(0,.18):step(1.98,2.63);
    const start=leaving?.69:1.05,flight=leaving?.37:.44;
    const end=start+flight,u=ramp((t-start)/flight);
    // The centre of mass travels in a ballistic arc between the two surfaces.
    const y=seat*(leaving?1-u:u)+4.905*flight*flight*u*(1-u);
    const jump=step(start,start+.085)*(1-step(end-.09,end));
    const crouch=step(start-.255,start-.07)*(1-ramp(1+(t-start)/.05)**2);
    const push=step(start-.05,start)*(1-step(end,end+.045));
    const land=step(end,end+.065)*(1-step(end+.065,end+.24));
    const wind=ramp(1+(t-start)/.10)**2;
    const coast=ramp((t-end)/(leaving?.34:.225));
    const x=leaving?.42+.308*step(.14,.585)+.107*wind+.8*u+.615*coast:
      2.25-.58*(1-(1-ramp(t/.83))**1.6)-.1*wind-.89*u-.26*(1-(1-coast)**2);
    // Approach the open end on the outdoor path. Step forward to clear the rail in the turn.
    const z=.02+.043*(leaving?1-step(end,exitDuration):step(0,.83))+.023*sin(PI*turn);
    const heading=leaving?mix(-1.41,quarterTurn,turn):mix(-quarterTurn,-1.41,step(1.65,2.02));
    const stride=leaving?step(.06,.25)*(1-step(.46,.57))+step(end+.04,end+.19)
      :1-step(.41,.81)+.54*step(end,end+.08)*(1-step(end+.08,end+.28));
    const gait=2*PI*((leaving?x-.42:2.25-x)/.48+turn*.81);
    const pettable=!leaving&&t>=duration;
    const pet=pettable&&petAge>=0&&petAge<1.55?(calm?1:sin(PI*petAge/1.55)):0;
    const breath=calm?0:rest*.002*sin(t*2.75);
    const pitch=leaving?.42*step(start-.06,start+.14)*(1-step(end,end+.16)):
      -.49*step(start-.075,start+.055)+.76*step(start+.08,end-.045)-.27*step(end,end+.13);
    const lean=pitch-.31*rest;
    const lift=-.042*crouch+.029*push-.045*land-.044*rest+breath;
    const look=leaving?.26*step(.19,.55)*(1-step(.55,.91)):-.35*step(.28,.8)*(1-step(.88,1.22));
    const nod=look-.18*rest-.19*pet-.46*pitch+breath*6;
    const roll=rest*(calm?0:.075*sin(t*1.76))+.31*pet;
    const blink=calm?pet:Math.max(pet,rest*ramp(1-Math.abs((t%4.2)-3.28)/.14));
    const sweep=.17*stride*sin(gait*.5)+.46*pet+(calm?0:.27*rest*sin(t*1.87));
    const balance=(leaving?1.44*step(0,.2)*(1-step(.49,.68)):.49*push)+.22*rest;
    // Project the crown through the same neck and shoulder rotations as the mesh.
    const across=-.076*sin(roll),up=.076*cos(roll),tilt=lean+nod;
    const h=y+lift+.19+.055*cos(lean)-.132*sin(lean)+up*cos(tilt)-.038*sin(tilt);
    const d=.055*sin(lean)+.132*cos(lean)+up*sin(tilt)+.038*cos(tilt);
    const head=[x+across*cos(heading)+d*sin(heading),h,z+d*cos(heading)-across*sin(heading)];
    return {x,y,z,heading,head,lean,lift,jump,gait,stride,nod,roll,blink,sweep,balance,pettable,
      leaving,phase:leaving?(u===0?'turn':u<1?'down':'away'):pettable?'rest':u===0?'approach':u<1?'up':'settle'};
  }

  function reach(length,angle){
    const c=cos(angle),s=sin(angle);
    return (length-.015)*c+.019*s+Math.hypot(.015*c,.032*s);
  }
  // Solve the angle at which the oval paw pad touches the plank as the chest lowers.
  function fold(length,height){
    if(height>=length)return 0;
    let a=0,b=1.4;
    for(let i=0;i<10;i++){
      const m=(a+b)*.5;
      if(reach(length,-m)>height)a=m;
      else b=m;
    }
    return -b;
  }
  function create({trs,multiply,rotation,joint}){
    return (bench,s)=>{
      const base=multiply(bench,trs([s.x,s.y+s.lift,s.z],rotation(Y,s.heading)));
      const body=joint(base,chest,X,s.lean);
      const skull=joint(joint(body,neck,X,s.nod),neck,Z,s.roll);
      const eyes=multiply(skull,trs([0,.281*.95*s.blink,0],undefined,[1,1-.95*s.blink,1]));
      const pose={'Cat/Body':body,'Cat/Head and ears':skull,'Cat/Eyes':eyes,
        'Cat/Striped curled tail':joint(joint(body,tail,X,s.balance),tail,Y,s.sweep)};
      for(const front of [true,false]){
        const length=front?.220:.204,z=front?.106:-.126;
        const height=.19+s.lift+(length-.19)*cos(s.lean)-z*sin(s.lean);
        const tuck=fold(length,height);
        for(const side of [-1,1]){
          const pivot=[side*(front?.052:.058),length,z];
          const phase=s.gait+(front?0:PI+.28);
          const swing=side*sin(phase)*s.stride*ramp(1+1.6*tuck);
          const angle=mix(tuck+.46*swing,front?-.61:s.leaving?-.76:.74,s.jump);
          const key='Cat/Leg.'+(front?'F':'B')+(side<0?'L':'R');
          const leg=joint(body,pivot,X,angle-s.lean);
          if(s.stride){
            // Plant diagonal pairs in turn. Keep the free paw clear on its way forward.
            const lift=reach(length,angle)-height;
            const offset=Math.max(0,lift)+Math.min(0,lift)*ramp(.5+side*cos(phase)*2)*s.stride;
            for(let i=0;i<3;i++)leg[12+i]+=bench[4+i]*offset;
          }
          pose[key]=leg;
        }
      }
      return pose;
    };
  }
  globalThis.IslandBenchCat={create,sample,duration,exitDuration};
})();

;
// One local frame for a seat, its approach, the cat and the two camera views.
(() => {
  'use strict';
  const places=ISLAND_MAP.benches;
  const front=b=>({x:b.x-b.face*.275,z:b.z+b.face*.78});
  const landing=b=>({x:b.x+b.face*2.25,z:b.z+b.face*.02,heading:-b.face*Math.PI/2});
  const beside=b=>({x:b.x-b.face*1.58,z:b.z+b.face*.02,bench:true});
  const near=p=>places.find(b=>Math.hypot(p.x-b.x,p.z-b.z)<1.72);
  const find=id=>places.find(b=>b.id===id);
  const clamp=(t,a,b)=>Math.max(a,Math.min(t,b));
  function smooth(t,a,b){const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)}
  const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  function visitor(t,petAge,cat,calm,leaveAge=0){
    const now=calm?2:leaveAge?Math.max(0,1.45-leaveAge):t;
    const sit=smooth(now,.26,1.42),lean=Math.sin(Math.PI*sit);
    const stroking=cat?.pettable&&petAge>=0&&petAge<1.55&&!leaveAge;
    const touch=stroking?smooth(petAge,0,.45)*(1-smooth(petAge,1.01,1.55)):0;
    const breath=calm?0:Math.sin(t*2.07);
    const glance=cat?smooth(t,1.45,2.34)*(calm?.3:.34+.34*Math.cos((t-2.8)*.97)):0;
    // Hands swing forward from the sides while the knees bend over planted feet.
    const idle=.723-.088*sit+.085*lean,reach=.37+.12*lean-.095*sit;
    const rest=[.055-.145*sit,idle,reach];
    const palm=touch?blend(rest,[cat.head[0]+.055*(petAge-.7),cat.head[1]+.061,cat.head[2]],touch):rest;
    palm[1]+=.095*Math.sin(touch*Math.PI);
    return {desk:true,x:-.275,z:.29-.24*sit,sit,
      lean:.075*sit+.203*lean+.075*touch+.009*breath,look:.57*glance+.48*touch,
      nod:.19*lean+.25*glance+.26*touch+.015*breath,
      breath:.004*breath,blink:calm?0:Math.max(0,1-Math.abs((t%4.4)-2.1)/.11),
      right:palm,left:[-.605+.13*sit,idle,reach]};
  }
  // Walk around the front corner. Each foot keeps its support point while the other moves.
  const leftEnd=-.785,arrival=1.95;
  function approach(t){
    const foot=(side,step,first,second)=>{
      const start=[-1.58+side*.1485*Math.cos(1.04),0,.02-side*.1485*Math.sin(1.04),1.04];
      const a=smooth(t,step,step+.29),b=smooth(t,step+.58,step+.87);
      const result=blend(blend(start,first,a),second,b);
      result[1]=.085*(Math.sin(Math.PI*a)+Math.sin(Math.PI*b));
      if(side<0)result[2]+=.24*Math.sin(Math.PI*b);
      return result;
    };
    const L=foot(-1,0,[-1.52,0,.61,.95],[leftEnd-.1485,0,.49,0]);
    const R=foot(1,.29,[-1.27,0,.47,.69],[leftEnd+.1485,0,.49,0]);
    return {L,R};
  }
  function companion(rest,calm){
    if(!Number.isFinite(rest.partnerSince))return null;
    const elapsed=rest.now-rest.partnerSince;
    const rise=rest.leaving?clamp((rest.now-rest.exit)/IslandBenchCat.exitDuration,0,1):0;
    const t=calm?arrival:Math.min(elapsed,arrival*(1-rise));
    const sit=smooth(t,1.16,arrival),lean=Math.sin(Math.PI*sit);
    const walk=1-smooth(t,.85,1.16);
    const feet=t<1.16?approach(t):null;
    const x=feet?(feet.L[0]+feet.R[0])*.5:leftEnd;
    const z=feet?(feet.L[2]+feet.R[2])*.5-.09*(1-walk):.40-.24*sit;
    const yaw=1.04*walk;
    const phase=calm?0:elapsed+({nara:.52,sari:1.2,bima:2.1})[rest.partner.id];
    const age=rest.now-rest.spokenAt;
    const expression=IslandGestures.expression(rest.partner.id,phase,age,calm);
    const speaking=sit*(expression?.smile||0);
    const glance=sit*(calm?.46:.37+.26*Math.cos((elapsed-2.8)*1.23));
    const turn=glance+(.77-glance)*speaking;
    const hand=side=>{
      const invite=side>0?sit*(expression?.gesture||0):0;
      const span=side*(.33-.171*sit)+.06*invite;
      const swing=feet?side*(feet.L[2]-feet.R[2])*.28:0;
      const out=.075+.12*lean+.162*sit+swing+.082*invite;
      return [x+span*Math.cos(yaw)+out*Math.sin(yaw),.723-.076*sit+.085*lean+.164*invite,
        z+out*Math.cos(yaw)-span*Math.sin(yaw)];
    };
    return {desk:true,x,z,yaw,sit,feet,lean:.083*sit+.17*lean,
      look:turn,nod:.17*lean+.12*glance+.018*Math.sin(phase*2.76)+.1*sit*(expression?.nod||0)-.14*speaking,
      blink:expression?.blink||0,expression,
      breath:.004*Math.sin(phase*1.87),left:hand(-1),right:hand(1)};
  }
  function pair(rest,calm){
    // Keep two full shoulder widths free. Shorten the last step of the cat's
    // landing so the paws turn in place, with the same ground takeoff point.
    const offset=.37,player=rest.actor,cat=rest.jingga;
    const move=hand=>[hand[0]+offset,hand[1],hand[2]];
    const friend=companion(rest,calm);
    const age=rest.now-rest.spokenAt;
    // The visitor turns a fraction later, leaving room to finish petting Jingga.
    const listening=friend&&!calm&&Number.isFinite(age)?
      smooth(age,.22,.69)*(1-smooth(age,2.3,3.36))*friend.sit:0;
    const turn=friend&&!calm?smooth(rest.now-rest.partnerSince,1.72,2.1)*
      smooth(rest.now-rest.pet,1.45,1.9)*Math.max(listening,.5+.5*Math.cos((rest.now-rest.partnerSince-3)*1.4)):0;
    const reply=listening?Math.sin(Math.PI*smooth(age,1.54,2.14)):0;
    const seated={...player,x:player.x+offset,z:player.z+.04,look:player.look*(1-turn)-.66*turn,
      nod:player.nod*(1-turn)-.075*turn+.103*reply*turn,
      left:move(player.left),right:move(player.right)};
    let jingga=null;
    if(cat){
      const shift=offset*clamp((.91-cat.x)/.49,0,1);
      jingga={...cat,x:cat.x+shift,head:[cat.head[0]+shift,cat.head[1],cat.head[2]]};
    }
    return {visitor:seated,partner:friend,jingga};
  }
  globalThis.IslandRest={places,front,landing,beside,near,find,visitor,pair,clamp};
})();

;
(() => {
  'use strict';
  const {addMessages,setText,dialogSwitch}=IslandI18n;
  const seats=IslandRest;
  addMessages({
    'Cari bangku':'Find a bench','Tempat duduk':'Places to sit','Duduk di bangku':'Sit on the bench',
    'Taman dermaga':'Pier garden','Taman observatorium':'Observatory lawn','Teluk barat':'West bay',
    'Tepi danau':'Lakeside','Tebing timur':'East bluff','Pantai selatan':'South beach',
    'Bangun':'Stand up','Lihat sekitar':'Look around','Lihat bangku':'Back to bench',
    'Jingga melompat ke bangku.':'Jingga jumps onto the bench.',
    'Seret layar atau gunakan tombol panah untuk menoleh.':'Drag or use the arrow keys to look around.',
    'Bangku belum termuat. Coba lagi.':'Couldn’t load the bench. Try again.',
    'Pilih tempat untuk duduk. Jingga akan menyusul.':'Choose a place to sit. Jingga will come find you.',
    'Lihat senja':'Watch sunset','Atur jam pulau ke 17.45':'Set island time to 17:45',
    'Mengobrol dengan {0}':'Talk to {0}','Nanti saja':'Maybe later',
    'Dengarkan':'Listen','Lanjut menikmati suasana':'Enjoy the view',
    'Ayo':'Let’s go','Berdiri…':'Standing up…','Malam':'Night','Siang':'Day'
  });
  function create({make,button,travelButton,icon,show,canvas,position,walk,adventure,calm,purr,done,save,clock,companion,company,sunset,join,canInvite,photo}){
    const $=s=>document.querySelector(s);
    const view=$('#rest'),pet=$('#rest-pet'),switcher=$('#rest-camera'),leave=$('#rest-leave');
    const cue=$('#rest-cue'),status=$('#rest-status'),tools=$('#rest-tools');
    const sound=$('#sea-sound'),time=$('#time-toggle');
    const locale=dialogSwitch();
    tools.prepend(locale);
    const audio=$('#rest-sound');
    function refreshAudio(){
      audio.hidden=sound.hidden;
      audio.setAttribute('aria-pressed',sound.getAttribute('aria-pressed'));
      IslandI18n.setAttribute(audio,'aria-label','Suara alam');
    }
    audio.addEventListener('click',()=>{sound.click();refreshAudio()});
    $('#rest-light').addEventListener('click',()=>{time.click();refreshClock()});
    function refreshClock(){
      const src=clock();
      setText($('#rest-time'),IslandLife.timeText(src.hour));
      setText($('#rest-weather'),src.weather);
      const night=src.night>=.5,light=$('#rest-light');
      if(light.getAttribute('aria-pressed')!==String(night))light.setAttribute('aria-pressed',String(night));
      IslandI18n.setAttribute(light,'aria-label','Mode malam');
    }
    function list(region,withFriend=null){
      const box=make('div','directory-list');
      const distance=b=>Math.ceil(Math.hypot(b.x-position.x,b.z-position.z));
      const choices=seats.places.filter(b=>!region||b.region===region).sort((a,b)=>distance(a)-distance(b));
      for(const b of choices){
        const row=travelButton('directory-entry rest-entry',null,()=>walk(b,withFriend));
        row.dataset.seat=b.id;
        row.append(icon('bench'),make('strong','',b.name),make('small','',distance(b)+' m'));
        box.append(row);
      }
      show(withFriend?.name||'Pulau Karya','Tempat duduk',[make('p','dlg-copy',withFriend?'Pilih bangku untuk kalian berdua. Jingga akan menyusul.':'Pilih tempat untuk duduk. Jingga akan menyusul.'),box]);
    }
    function entry(region){
      const b=button('directory-entry rest-entry','',()=>list(region));
      b.id='rest-open';
      b.append(icon('bench'),make('strong','','Cari bangku'),make('span','route-arrow','↗'));
      return b;
    }
    let session=null;
    const sunsetButton=$('#rest-sunset'),chat=$('#rest-conversation'),talk=$('#rest-talk');
    const exchange=$('.rest-exchange'),accept=$('#rest-accept'),later=$('#rest-later');
    const shutter=$('#rest-photo');
    IslandI18n.setAttribute(shutter,'title','Ambil kartu pos');
    IslandI18n.setAttribute(shutter,'aria-label','Ambil kartu pos');
    shutter.addEventListener('click',()=>{
      if(!session||session.leaving||!session.actor)return;
      photo(session);
    });
    setText(sunsetButton.querySelector('span'),'Lihat senja');
    IslandI18n.setAttribute(sunsetButton,'title','Atur jam pulau ke 17.45');
    IslandI18n.setAttribute(sunsetButton,'aria-label','Atur jam pulau ke 17.45');
    function quiet(){
      if(session)session.offer=null;
      exchange.hidden=true;talk.hidden=false;view.dataset.speaking='false';
    }
    function speak(s,key){
      if(!s.partner||s.leaving)return;
      const color=IslandCompany.sky(clock());
      const lines=IslandCompany.lines[s.partner.id];
      setText($('#rest-speech strong'),s.partner.name);
      setText($('#rest-speech span'),key?IslandCompany.invitations[key]:lines[color==='sunset'?'sunset':'seat']);
      s.offer=key;s.spokenAt=s.now;
      setText(accept,'Ayo');accept.hidden=!key;view.dataset.speaking='true';
      setText(later,key?'Nanti saja':'Lanjut menikmati suasana');
      exchange.hidden=false;talk.hidden=true;
    }
    talk.addEventListener('click',()=>{
      if(!session)return;
      session.prompted=true;
      speak(session,null);later.focus({preventScroll:true});
    });
    later.addEventListener('click',()=>{quiet();canvas.focus({preventScroll:true})});
    accept.addEventListener('click',()=>{
      if(!session?.offer||session.leaving||!canInvite())return;
      session.plan=session.offer;
      stand();
    });
    sunsetButton.addEventListener('click',()=>{
      const s=session;
      if(!s||s.leaving)return;
      sunset();refreshClock();quiet();
      if(!s.panorama)toggle();
      // Point at the same western horizon as the sky and water shaders.
      s.angle=seats.find(s.id).face===1?-.865:Math.PI-.865;
      s.pitch=.028;s.zoom=.96;
      canvas.focus({preventScroll:true});
    });
    function friendsAtRest(s,now){
      if(!s.partner||s.leaving)return;
      if(s.partnerSince===null){
        if(Math.hypot(s.partner.x-s.beside.x,s.partner.z-s.beside.z)>.075)return;
        s.partnerSince=now;
      }
      if(!calm.matches&&now-s.partnerSince<1.95)return;
      if(chat.hidden){
        chat.hidden=false;view.dataset.friend=s.partner.id;
        setText(talk.querySelector('span'),'Mengobrol dengan '+s.partner.name);
        cue.hidden=true;
      }
      const sky=IslandCompany.sky(clock());
      if(s.sky!==sky){s.sky=sky;if(company.seated(s.id,clock()))save()}
      if(!s.prompted&&now-s.partnerSince>5&&s.jingga?.pettable&&!s.panorama&&now-s.pet>2.5){
        s.prompted=true;
        const key=canInvite()&&company.offer(clock());
        if(key)speak(s,key);
      }
    }
    function toggle(){
      if(!session||session.leaving)return;
      const s=session;
      s.panorama=!s.panorama;
      if(s.panorama){quiet();s.saved=[s.angle,s.pitch,s.zoom]}
      const bearing={west:1.08,east:.07,south:.25,lake:.235,lawn:.17,garden:.17};
      [s.angle,s.pitch,s.zoom]=s.panorama?[bearing[s.id]||0,-.10,1]:s.saved;
      switcher.setAttribute('aria-pressed',String(s.panorama));
      setText(switcher.querySelector('span'),s.panorama?'Lihat bangku':'Lihat sekitar');
      cue.hidden=true;
      canvas.focus({preventScroll:true});
    }
    function look(x,y){
      if(!session||session.leaving)return;
      cue.hidden=true;
      const s=session;
      s.angle=(s.angle-x)%(Math.PI*2);
      s.pitch=seats.clamp(s.pitch+(s.panorama?y:-y),s.panorama?-.84:-.075,s.panorama?1.12:1.13);
    }
    function petCat(){
      const s=session;
      if(!s||s.leaving||!s.jingga?.pettable||!adventure.petAtBench(s.now))return;
      if(s.panorama)toggle();
      quiet();s.pet=s.now;
      setText(status,'Jingga memejamkan mata dan mendengkur.');
      purr();save();
    }
    function escape(){
      if(!exchange.hidden){quiet();canvas.focus({preventScroll:true})}
      else stand();
    }
    function stand(){
      const s=session;
      if(!s||s.leaving)return;
      if(s.panorama)toggle();
      // Finish a jump already in flight, then let the cat turn before descending.
      s.leaving=true;chat.hidden=true;view.dataset.speaking='false';
      s.exit=calm.matches?s.now:Math.max(s.now,s.jump===null?s.now:s.jump+IslandBenchCat.duration);
      if(s.jump!==null&&s.now-s.jump<.94){s.jump=null;s.exit=s.now}
      if(s.partnerSince!==null)s.exit=Math.max(s.exit,s.partnerSince+1.95);
      if(s.now-s.start<1.2||calm.matches){finish();return}
      setText(leave.querySelector('span'),'Berdiri…');
      view.dataset.leaving='true';
      canvas.focus({preventScroll:true});
    }
    function finish(){
      if(!session)return;
      adventure.leaveBench(session.now,!!session.jingga?.leaving);
      const {plan,partner}=session;
      session=null;
      document.body.classList.remove('resting');
      view.hidden=true;
      done();
      if(plan&&partner)join(partner.id,plan);
    }
    function start(b,now){
      session={id:b.id,beside:seats.beside(b),start:now,now,angle:.29,pitch:.195,panorama:false,zoom:1,
        pet:-Infinity,jump:null,leaving:false,partner:companion(),partnerSince:null};
      chat.hidden=true;quiet();delete view.dataset.friend;
      setText($('#rest-name'),b.name);
      setText(leave.querySelector('span'),'Bangun');setText(switcher.querySelector('span'),'Lihat sekitar');
      setText(cue,'Seret layar atau gunakan tombol panah untuk menoleh.');
      setText(status,'Jingga sedang menyusul…');
      setText(pet.querySelector('span'),'Elus Jingga');
      switcher.setAttribute('aria-pressed','false');
      pet.disabled=true;cue.hidden=false;view.hidden=false;
      view.dataset.leaving='false';view.dataset.place=b.id;view.dataset.cat='coming';
      document.body.classList.add('resting');
      refreshClock();refreshAudio();
      canvas.focus({preventScroll:true});
    }
    function step(now,dt,keys){
      const s=session;
      s.now=now;
      const t=now-s.start;
      if(s.leaving&&now-s.exit>=IslandBenchCat.exitDuration){finish();return null}
      const right=Number(keys.has('ArrowRight')||keys.has('KeyD'))-Number(keys.has('ArrowLeft')||keys.has('KeyA'));
      const up=Number(keys.has('ArrowUp')||keys.has('KeyW'))-Number(keys.has('ArrowDown')||keys.has('KeyS'));
      if(right||up)look(right*dt*1.72,up*dt*1.19);
      if(t>5)cue.hidden=true;
      if(!s.leaving&&s.jump===null&&adventure.atBench()&&t>=.45)s.jump=now;
      const exit=s.leaving&&now>=s.exit?now-s.exit:0,age=now-s.pet;
      s.jingga=s.jump===null?null:IslandBenchCat.sample(exit||now-s.jump,age,exit>0,calm.matches);
      const phase=s.jingga?.phase||'coming';
      if(view.dataset.cat!==phase){
        view.dataset.cat=phase;
        if(phase==='up')setText(status,'Jingga melompat ke bangku.');
        if(phase==='settle')setText(status,'');
        if(phase==='rest')setText(status,'');
      }
      const disabled=!s.jingga?.pettable||s.leaving;
      if(pet.disabled!==disabled)pet.disabled=disabled;
      if(age>=1.65&&s.jingga?.pettable)setText(status,'');
      friendsAtRest(s,now);
      s.actor=seats.visitor(t,age,s.jingga,calm.matches,exit);
      refreshClock();
      return s;
    }
    pet.addEventListener('click',petCat);
    switcher.addEventListener('click',toggle);
    leave.addEventListener('click',stand);
    return {entry,list,start,step,look,petCat,toggle,stand,escape,finish,get frame(){return session},get beside(){return session?.beside},get active(){return !!session}};
  }
  globalThis.IslandRestUI={create};
})();

;
// The regular island camera is paused by #panel. Only the two short gestures
// request frames. After the last pose, a resize is the only reason to redraw.
(() => {
  'use strict';
  const {addMessages,setText}=IslandI18n;
  addMessages({
    'Titip kopi':'Coffee for Bima',
    'Bima menerima botol kopi darimu.':'Bima takes the flask from your hands.',
    'Makasih! Mau duduk sebentar? Petaku ada di meja dekat papan penunjuk, di tanjung timur.':'Thanks! Want to sit down for a bit? I left my map on the table by the sign at the east cape.',
    'Ke meja bersama Bima':'Walk with Bima',
    'Duduk bersama Bima':'Sit with Bima',
    'Kalian duduk. Bima menyesap kopi, lalu menaruh botolnya di meja.':'You take a seat. Bima takes a sip and sets the flask on the table.',
    'Aku tandai dua rumah, satu di tiap sisi sungai. Bantu buka lipatan di sisimu, ya.':'I marked two homes, one on each bank of the river. Could you unfold your side?',
    'Buka peta bersama':'Unfold the map',
    'Kalian membuka kedua sisi peta.':'You unfold the two sides of the map.',
    'Lewati animasi':'Skip animation',
    'Menyiapkan meja peta…':'Getting the map ready…',
    'Lihat peta sederhana':'Use the flat map',
    'Batal ke teleskop kalau kita ke meja sekarang.':'We’ll skip the telescope if we go to the table now.'
  });
  const vars=['--chart-x','--chart-y','--chart-width','--chart-height'];
  function create({stage,panel,show,make,button,reduced,paint,compare,walk,load}){
    let active=null;
    function stop(){
      if(!active)return;
      const {frame,observer,events}=active;
      active=null;cancelAnimationFrame(frame);observer.disconnect();events.abort();
      document.body.classList.remove('visitor-view','duet-view');
      for(const prop of ['--scene-width','--scene-height'])stage.style.removeProperty(prop);
      for(const prop of vars)document.documentElement.style.removeProperty(prop);
    }
    function start(kind,warning,opened=false){
      const hand=kind==='handoff',box=make('section','duet-dialog');
      const {sitDuration}=IslandDuet;
      const phrase=make('p','duet-words'),actions=make('div','duet-actions');
      const next=button('primary','Lewati animasi',activate);
      next.id='duet-next';phrase.setAttribute('role','status');
      box.append(phrase,actions);actions.append(next);
      // Tapping the compass on the folded cover runs the same action as the labelled button.
      const cover=button('duet-cover','Buka peta bersama',activate);
      cover.tabIndex=-1;cover.hidden=true;box.append(cover);
      const caution=warning?make('p','duet-caution',warning==='bima'?'Batal ke teleskop kalau kita ke meja sekarang.':
        'Kamu sudah berjalan dengan '+warning+'. Kalau berangkat sekarang, ia akan kembali ke kegiatannya.'):null;
      if(caution){caution.hidden=true;phrase.after(caution)}
      show(hand?'Titip kopi':'Reloc · Simulasi',hand?'Bima':'Duduk bersama Bima',[box]);
      const session=active={frame:0,events:new AbortController(),observer:new ResizeObserver(resize)};
      let phase='loading',elapsed=0,last=null,framing={},sample=null;
      function live(){return active===session&&panel.open}
      function paused(){return document.hidden||document.body.dataset.graphics==='lost'}
      function screen(){
        const r=panel.getBoundingClientRect();
        const wide=r.left>1;
        stage.style.setProperty('--scene-width',(wide?r.left:innerWidth)+'px');
        stage.style.setProperty('--scene-height',(wide?innerHeight:r.top)+'px');
      }
      function fallback(){
        if(!live())return;
        stop();compare(false);
      }
      function redraw(){
        if(!live()||!sample||paused())return;
        let area;
        try{area=paint(sample,framing,elapsed)}
        catch(error){console.warn('Could not draw the map scene',error)}
        if(!area){fallback();return}
        if(phase==='seated'){
          const r=stage.getBoundingClientRect(),{start:a,end:b,spine}=area;
          cover.style.left=(r.x+spine.x*r.width)+'px';
          cover.style.top=(r.y+spine.y*r.height)+'px';
          cover.style.width=Math.max(44,(b.x-a.x)*r.width*.5)+'px';
          cover.style.height=Math.max(44,(b.y-a.y)*r.height)+'px';
        }
        if(phase==='chart'){
          const r=stage.getBoundingClientRect(),{start:a,end:b}=area;
          const values=[r.x+a.x*r.width,r.y+a.y*r.height,(b.x-a.x)*r.width,(b.y-a.y)*r.height];
          vars.forEach((name,i)=>document.documentElement.style.setProperty(name,values[i]+'px'));
        }
      }
      function resize(){
        if(!live()||!sample)return;
        screen();redraw();
      }
      function mode(value,line,label){
        phase=value;box.dataset.phase=value;cover.hidden=value!=='seated';
        setText(phrase,line);setText(next,label);
        if(caution)caution.hidden=value!=='invite';
      }
      function activate(){
        if(!live())return;
        if(phase==='loading')fallback();
        else if(phase==='invite')walk();
        else if(phase==='seated'){
          if(document.activeElement===cover)next.focus({preventScroll:true});
          play('unfold');
        }
        else if(phase!=='chart')finish();
      }
      function play(value){
        const text=value==='unfold'?'Kalian membuka kedua sisi peta.':
          hand?'Bima menerima botol kopi darimu.':'Kalian duduk. Bima menyesap kopi, lalu menaruh botolnya di meja.';
        mode(value,text,'Lewati animasi');
        elapsed=0;last=null;
        if(reduced.matches||opened){finish();return}
        screen();advance(performance.now());
      }
      function finish(){
        cancelAnimationFrame(session.frame);session.frame=0;
        if(!live())return;
        if(phase==='unfold'||opened){
          phase='chart';sample=IslandDuet.table(sitDuration,2.4);
          compare(true);
        }else if(hand){
          mode('invite','Makasih! Mau duduk sebentar? Petaku ada di meja dekat papan penunjuk, di tanjung timur.','Ke meja bersama Bima');
          sample=IslandDuet.handoff(2.88);
        }else{
          mode('seated','Aku tandai dua rumah, satu di tiap sisi sungai. Bantu buka lipatan di sisimu, ya.','Buka peta bersama');
          sample=IslandDuet.table(sitDuration,0);
        }
        resize();
      }
      function advance(now){
        session.frame=0;
        if(!live()||paused())return;
        if(last===null||now-last>=1000/30-1){
          if(last!==null)elapsed+=Math.min(.12,Math.max(0,now-last)/1000);
          last=now;
          const folding=phase==='unfold';
          if(reduced.matches||elapsed>=(folding?2.4:hand?2.88:sitDuration)){finish();return}
          sample=hand?IslandDuet.handoff(elapsed):folding?IslandDuet.table(sitDuration,elapsed):IslandDuet.table(elapsed,0);
          redraw();
        }
        if(live())session.frame=requestAnimationFrame(advance);
      }
      function visible(){
        cancelAnimationFrame(session.frame);session.frame=0;last=null;
        if(!live()||paused())return;
        if(['handoff','sit','unfold'].includes(phase))advance(performance.now());
        else resize();
      }
      mode('loading',hand?'Bima menerima botol kopi darimu.':'Menyiapkan meja peta…','Lihat peta sederhana');
      session.observer.observe(panel);session.observer.observe(document.documentElement);
      // The world renderer restores its own view first. Static poses have no frame loop.
      stage.querySelector('#map-canvas').addEventListener('webglcontextrestored',resize,{signal:session.events.signal});
      document.addEventListener('visibilitychange',visible,{signal:session.events.signal});
      document.addEventListener('islandgraphics',visible,{signal:session.events.signal});
      reduced.addEventListener('change',visible,{signal:session.events.signal});
      load(hand).then(()=>{
        if(!live())return;
        document.body.classList.add('visitor-view','duet-view');
        play(hand?'handoff':'sit');
      }).catch(fallback);
    }
    return {start,stop};
  }
  globalThis.IslandDuetUI={create};
})();

;
// All coordinates in metres, local to the same Y-up world as the Blender mesh.
(() => {
  'use strict';
  function random(seed){
    return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  }
  // Four tileable channels. Mip filtering removes the fine blades and grains at a distance.
  // R: grass strokes, G: sand and grit, B: stone chips, A: damp hollows.
  function tile(){
    const rng=random(301),size=256,mask=size-1;
    const data=new Uint8ClampedArray(size*size*4);
    const index=(x,z)=>((z&mask)*size+(x&mask))*4;
    for(let i=0;i<data.length;i+=4){
      data[i]=95+rng()*66;
      data[i+1]=60+136*rng();
      data[i+2]=110+rng()*36;
    }
    for(let i=0;i<5200;i++){
      const x=rng()*size,z=rng()*size,n=2+((rng()*7)|0);
      const angle=.9*Math.sin(z*.0736)+rng()*1.63;
      const dx=Math.sin(angle),dz=Math.cos(angle);
      const hue=(rng()-.48)*110;
      for(let j=0;j<n;j++){
        const k=index(Math.floor(x+j*dx),Math.floor(z+j*dz));
        data[k]=128+hue+26*(j/n-.5);
        if(j<n*.65)data[index(Math.floor(x+j*dx+1),Math.floor(z+j*dz))]-=16;
      }
    }
    for(let i=0;i<620;i++){
      const x=rng()*size,z=rng()*size,r=.52+2.3*rng()**3;
      const tone=104+74*rng();
      for(let y=-3;y<=3;y++)for(let u=-3;u<=3;u++){
        const v=(y+.3*u)*1.28;
        if(u*u+v*v>r*r)continue;
        const idx=index(Math.round(x)+u,Math.round(z)+y);
        data[idx+2]=tone-(u+v)*46/r;
      }
    }
    const hills=Float32Array.from({length:64},()=>18+rng()*218);
    for(let z=0;z<size;z++)for(let x=0;x<size;x++){
      const u=x>>5,v=z>>5,fx=(x&31)/32,fz=(z&31)/32;
      const a=fx*fx*(3-2*fx),b=fz*fz*(3-2*fz);
      const p=(v&7)*8,q=((v+1)&7)*8,right=(u+1)&7;
      data[index(x,z)+3]=(1-b)*((1-a)*hills[p+u]+a*hills[p+right])+b*((1-a)*hills[q+u]+a*hills[q+right]);
    }
    return new Uint8Array(data.buffer);
  }
  // Project the actual path shoulders once. Blur their union, so intersections stay sandy.
  function pathMask(blocks){
    const mask=new Uint8Array(256*256),tmp=new Uint8Array(mask.length);
    for(const a of blocks)for(let i=0;i<a.length;i+=27){
      if(Math.abs(a[i+1]-.018)>.001)continue;
      const x=127.5+a[i]*6,z=127.5+a[i+2]*6;
      const dx=(a[i+9]-a[i])*6,dz=(a[i+11]-a[i+2])*6;
      const ex=(a[i+18]-a[i])*6,ez=(a[i+20]-a[i+2])*6;
      const det=dx*ez-dz*ex;
      if(Math.abs(det)<.00001)continue;
      const right=x+Math.max(0,dx,ex),bottom=z+Math.max(0,dz,ez);
      for(let row=Math.ceil(z+Math.min(0,dz,ez));row<=bottom;row++){
        for(let col=Math.ceil(x+Math.min(0,dx,ex));col<=right;col++){
          const u=((col-x)*ez-(row-z)*ex)/det,v=((row-z)*dx-(col-x)*dz)/det;
          if(u>=0&&v>=0&&u+v<=1)mask[row*256+col]=255;
        }
      }
    }
    for(let pass=0;pass<3;pass++){
      for(let i=1;i<mask.length-1;i++)tmp[i]=(mask[i-1]+mask[i]*2+mask[i+1]+2)>>2;
      for(let i=256;i<mask.length-256;i++)mask[i]=(tmp[i-256]+tmp[i]*2+tmp[i+256]+2)>>2;
    }
    return mask;
  }
  function surface(name){
    if(name.startsWith('Pulau/Daratan'))return 1;
    if(name==='Landscape/Sand walking trails'||name.startsWith('Pulau/Jalan kaki')||
      name.startsWith('Jalur/')&&name.endsWith('tapak dan bahu jalan'))return 2;
    if(name.startsWith('Pulau/Pantai'))return 3;
    return 0;
  }
  // Sample the authored triangles, not an approximation of the hill equation.
  function ground(scene){
    const cells=new Map(),key=(x,z)=>x+256*z;
    for(const [name,blocks] of Object.entries(scene)){
      const kind=surface(name);
      if(!kind||kind===3)continue;
      for(const data of blocks)for(let i=0;i<data.length;i+=27){
        const x=data[i],y=data[i+1],z=data[i+2];
        const dx=data[i+9]-x,dz=data[i+11]-z,ex=data[i+18]-x,ez=data[i+20]-z;
        const det=dx*ez-ex*dz;
        if(Math.abs(det)<.000001)continue;
        const tri={x,y,z,dx,dz,ex,ez,det,kind,dy:data[i+10]-y,ey:data[i+19]-y};
        const right=Math.floor((x+Math.max(0,dx,ex))/4),south=Math.floor((z+Math.max(0,dz,ez))/4);
        for(let a=Math.floor((x+Math.min(0,dx,ex))/4);a<=right;a++)
          for(let b=Math.floor((z+Math.min(0,dz,ez))/4);b<=south;b++){
            const id=key(a,b);
            if(!cells.has(id))cells.set(id,[]);
            cells.get(id).push(tri);
          }
      }
    }
    return (x,z)=>{
      let y=null,path=false;
      for(const f of cells.get(key(Math.floor(x/4),Math.floor(z/4)))||[]){
        const u=((x-f.x)*f.ez-(z-f.z)*f.ex)/f.det;
        const v=((z-f.z)*f.dx-(x-f.x)*f.dz)/f.det;
        if(u<0||v<0||u+v>1)continue;
        if(f.kind===2)path=true;
        else y=f.y+f.dy*u+f.ey*v;
      }
      return {y,path};
    };
  }
  function plantings(height){
    const items=[],rng=random(4219);
    const {benches}=globalThis.ISLAND_MAP;
    const valid=(x,z)=>!(Math.abs(x)<1.24&&z>10.1)&&
      !(Math.abs(x-29.7)<2.95&&Math.abs(z-4.75)<2.64)&&
      !(x>1.48&&x<4.65&&z>11.85&&z<15.28)&&
      !benches.some(b=>Math.abs(b.x-x)<1.36&&z>b.z-.53&&z<b.z+.61);
    function add(name,x,z,scale,radius){
      const p=height(x,z);
      if(!valid(x,z)||p.y===null||p.y<-.005||p.path)return;
      const r=radius*scale;
      for(const [a,b] of [[r,0],[-r,0],[0,-r],[0,r]]){
        const q=height(x+a,z+b);
        if(q.path||q.y===null||Math.abs(q.y-p.y)>Math.max(.045,r*.55))return;
      }
      items.push({name,x,y:p.y,z,scale,yaw:rng()*6.2832,tone:.88+.22*rng()});
    }
    const beds=[
      [-2.74,11.2],[2.76,10.72],[-4.88,13.24],[5.49,13],
      [-6.12,-.18],[6.38,-.32],[-10.35,3.64],[-15.37,3.73],[10.73,3.57],[15.33,3.67],
      [-1.78,-7.17],[4.05,-7.15],[-8.96,-1.77],[9.66,-3.3],
      [-18.12,5.98],[18.96,6.82],[-18.98,-2.27],[18.8,-3.94],
      [-29.12,1.74],[-39.37,-3.1],[-44.89,3.6],[-41.52,7.62],[-30.43,6.72],
      [-3.12,-32.78],[3.53,-33.63],[-5.39,-36.12],[9.64,-28.32],[17.35,-29.74],
      [26.2,6.49],[33.63,6.84],[38.64,7.61],[45.85,3.36],[40.75,-4.76],
      [7.54,16.85],[12.38,24.67],[8.32,31.38],[13.53,34.71]
    ];
    for(let i=0;i<beds.length;i++){
      const [x,z]=beds[i];
      const broad=i<12||i===23||i===28;
      add(broad?'Heliconia':'BeachShrub',x,z,.72+rng()*.37,broad?.50:.41);
      for(let k=0;k<3;k++){
        const a=rng()*1.6+k*2.1,d=.56+rng()*.44;
        const fern=k===0&&i<31;
        add(fern?'Fern':'Grass',x+Math.cos(a)*d,z+Math.sin(a)*d,.54+rng()*.43,fern?.31:.22);
      }
    }
    // Loose patches, concentrated at the edges of the sand and under the canopy.
    for(let i=0;i<540;i++){
      const [x,z]=i<beds.length?beds[i]:[(rng()-.5)*38,rng()*23-8];
      if(!valid(x,z)||!IslandPlay.walkable(x,z))continue;
      const nearby=height(x+.68,z).path||height(x-.68,z).path||height(x,z+.68).path||height(x,z-.68).path;
      if(!nearby&&i>=beds.length&&rng()>.28)continue;
      for(let k=0;k<7;k++){
        const u=x+(rng()-.5)*1.03,v=z+(rng()-.5)*.7;
        if(IslandPlay.walkable(u,v))add('Tuft',u,v,.45+rng()*.82,.047);
      }
    }
    return items;
  }
  const sizes={Heliconia:1.69,Grass:.59,Fern:.506,Tuft:.115,BeachShrub:.825};
  // Check a corridor wide enough for a face and for leaves swaying in the wind.
  // Test only when choosing a conversation angle, never as a walking collision.
  function obscured(eye,head,plants){
    const dx=head[0]-eye[0],dz=head[2]-eye[2],len=dx*dx+dz*dz;
    if(len<1e-6)return false;
    return plants.some(p=>{
      const t=Math.max(0,Math.min(1,((p.x-eye[0])*dx+(p.z-eye[2])*dz)/len));
      const y=eye[1]+(head[1]-eye[1])*t;
      if(p.y+p.scale*sizes[p.name]<y-.46||p.y>y+.21)return false;
      const radius=p.scale*(p.name==='Heliconia'?.82:.54);
      return Math.hypot(p.x-eye[0]-t*dx,p.z-eye[2]-t*dz)<.21+radius;
    });
  }
  // Bake by local patch. A single normalized byte drives bending, keeping roots fixed.
  function group(models,items){
    const patches=new Map();
    for(const p of items){
      const x=Math.floor(p.x/8)*8+4,z=Math.floor(p.z/8)*8+4;
      const key=x+z*256;
      if(!patches.has(key))patches.set(key,{x,z,items:[],size:0});
      const patch=patches.get(key);
      patch.items.push(p);
      for(const src of models[p.name])patch.size+=src.length;
    }
    return Array.from(patches.values(),patch=>{
      const data=new Float32Array(patch.size),bend=new Uint8Array(patch.size/9);
      let i=0,min=Infinity,max=-Infinity;
      for(const p of patch.items){
        const c=Math.cos(p.yaw),s=Math.sin(p.yaw),height=sizes[p.name];
        for(const src of models[p.name])for(let j=0;j<src.length;j+=9){
          const h=src[j+1],t=Math.min(1,Math.max(0,h/height));
          data[i]=p.x+p.scale*(c*src[j]+s*src[j+2]);
          data[i+1]=p.y+p.scale*h-(p.name==='Tuft'?.008:.022);
          data[i+2]=p.z+p.scale*(c*src[j+2]-s*src[j]);
          min=Math.min(min,data[i+1]);max=Math.max(max,data[i+1]);
          data[i+3]=c*src[j+3]+s*src[j+5];
          data[i+4]=src[j+4];
          data[i+5]=c*src[j+5]-s*src[j+3];
          const tone=(.58+.48*Math.min(1,t*2.6))*p.tone;
          for(let k=6;k<9;k++)data[i+k]=tone*src[j+k];
          bend[i/9]=Math.min(255,Math.round(230*t*t*p.scale*Math.sqrt(height)));
          i+=9;
        }
      }
      return {data,bend,x:patch.x,y:(min+max)*.5,z:patch.z,radius:Math.hypot(6.5,(max-min)*.5)};
    });
  }
  globalThis.IslandEcology={surface,tile,ground,plantings,group,pathMask,obscured};
})();

;
// Shared geometry in exhibits.py and residents.py, scaled by Blender to metres.
(() => {
  'use strict';
  const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],hip=[0,.718,0],neck=[0,1.225,0];
  const knee=.4356,ankle=.1661,upper=hip[1]-knee,lower=Math.hypot(knee-ankle,.0099);
  const heel=-.133,toe=.245,full=Math.PI*2;
  const limit=(x,a,b)=>Math.max(a,Math.min(b,x));
  const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t);

  function splitShoe(shin){
    // The sock extends down into the back of the shoe. Keep it on the shin.
    const calf=[],shoe=[];
    for(let i=0;i<shin.length;i+=27){
      const high=Math.max(shin[i+1],shin[i+10],shin[i+19]);
      (high<=.181?shoe:calf).push(...shin.subarray(i,i+27));
    }
    return [new Float32Array(calf),new Float32Array(shoe)];
  }

  function advance(memory,{x,z,speed=0,heading=0},now){
    const elapsed=now-memory.time,dist=Math.hypot(x-memory.x,z-memory.z);
    if(!(elapsed>=0&&elapsed<.24)||dist>1.1){
      memory.phase=.12;memory.speed=speed;memory.bank=0;
    }else if(elapsed>0){
      // Follow actual displacement, including clipped movement against walls.
      memory.speed+=limit(speed-memory.speed,-11*elapsed,13*elapsed);
      const angle=heading-memory.heading;
      const turn=Math.atan2(Math.sin(angle),Math.cos(angle))/elapsed;
      memory.bank+=(limit(turn*.018,-.11,.11)-memory.bank)*(1-Math.exp(-elapsed*9));
    }else return 0;
    const run=ease((memory.speed-1.58)/1.35);
    const length=.76+.32*Math.min(3.65,memory.speed)+.21*run;
    Object.assign(memory,{x,z,heading,time:now,length,run});
    return elapsed>0&&elapsed<.24&&dist<=1.1?dist:0;
  }

  // Stance is linear in travelled distance so a planted shoe stays in place.
  // At toe-off the swing joins it with matching velocity, then clears the ground.
  function step(phase,length,run,amount){
    const stance=.523-.262*run,t=limit((phase-stance)/(1-stance),0,1);
    const swing=Math.sin(Math.PI*(t-.38*t*(1-t)));
    const z=length*(stance/2-phase+ease(t))*amount;
    const lift=(.069+.106*run)*swing*swing*amount;
    const roll=.31+.145*run;
    const pitch=phase<stance
      ?roll*ease((phase/stance-.66)/.34)-.14*(1-ease(phase/stance/.21))
      :roll+.23*run*Math.sin(Math.PI*t*1.4)*(1-t)-(roll+.14)*ease((t-.17)/.71);
    return {z,lift,pitch:pitch*amount};
  }

  function create({trs,joint,multiply,rotation}){
    let reach;
    const point=(m,[x,y,z])=>[0,1,2].map(i=>m[i]*x+m[i+4]*y+m[i+8]*z+m[i+12]);
    function shoe(step,x,terrain){
      const {z,lift,pitch}=step;
      const front=terrain(x,z+toe),rear=terrain(x,z+heel),mid=terrain(x,z);
      const grade=limit((front-rear)/(toe-heel),-1.55,1.55);
      const cross=limit((terrain(x+.093,z)-terrain(x-.093,z))/.186,-.42,.42);
      const y=Math.max(mid,front-grade*toe,rear-grade*heel);
      const slope=joint(trs([0,y+lift,z]),[x,0,0],X,-Math.atan(grade));
      const shoe=joint(slope,[x,0,0],Z,Math.atan(cross/Math.hypot(1,grade)));
      const m=joint(shoe,[x,0,pitch<0?heel:toe],X,pitch);
      // A side slope rolls the shoe around its sole and shifts the ankle.
      const dx=m[0]*x+m[4]*ankle+m[12]-x;
      return {m,dx,span:Math.sqrt(lower*lower-dx*dx),
        y:m[1]*x+m[5]*ankle+m[13],z:m[2]*x+m[6]*ankle+m[14]};
    }

    // Two rigid segments, knee pointing forward. The support leg limits the
    // pelvis height before solving either leg so both feet can reach the floor.
    function leg(pose,side,foot,height){
      const x=side*.1485,s=side<0?'L':'R';
      const down=hip[1]+height-foot.y,d=Math.max(.04,Math.hypot(down,foot.z));
      const aim=Math.atan2(foot.z,down);
      const {span,dx}=foot;
      const flex=Math.acos(limit((d*d+span*span-upper*upper)/(2*d*span),-1,1));
      const shinAngle=aim-flex;
      const y=foot.y+span*Math.cos(shinAngle),z=foot.z-span*Math.sin(shinAngle);
      const thighAngle=Math.atan2(z,hip[1]+height-y);
      const pivot=trs([x,y,z]),origin=trs([-x,-knee,-.0099]);
      const bone=(angle,scale=1)=>multiply(pivot,multiply(trs(undefined,rotation(X,angle),[1,scale,1]),origin));
      const aligned=trs(undefined,rotation(X,-Math.atan2(.0099,knee-ankle)));
      const cuff=multiply(trs(undefined,rotation(Z,Math.asin(dx/lower))),aligned);
      pose['Shin.'+s]=multiply(trs([x,y,z],rotation(X,-shinAngle)),multiply(cuff,origin));
      pose['Leg.'+s]=bone(-thighAngle,Math.max(1,Math.hypot(z,hip[1]+height-y)/upper));
      pose['Shoe.'+s]=foot.m;
    }

    return (memory,actor,now,ground,calm)=>{
      const distance=advance(memory,actor,now);
      const {length,run,speed,bank}=memory;
      const amount=ease(speed/.98),motion=calm?0:amount;
      const c=Math.cos(actor.heading),s=Math.sin(actor.heading);
      const terrain=(x,z)=>limit(ground(actor.x+x*c+z*s,actor.z-x*s+z*c)-actor.y,-.54,.54);
      // Shorten the reach on steep hills and during turns.
      const grade=(terrain(0,.24)-terrain(0,-.24))/.48;
      const stride=length/Math.hypot(1,grade*2.18)*(1-.85*Math.abs(bank));
      // Use the same projected length for cadence and contact. Otherwise the
      // planted shoe skates along the trail when the gradient increases.
      const cycle=Math.max(.32,speed*.46,stride*amount);
      const phase=memory.phase=(memory.phase+distance/cycle)%1;
      const transfer=actor.boarding;
      const plant=(phase,x)=>{
        const stridePose=step(phase,stride,run,amount);
        stridePose.z+=amount*limit(.19*grade,-.125,.125);
        if(transfer){
          // Push off one shoe first, tuck the other knee, then bring both
          // heels ahead of the hip as the visitor sits on the thwart.
          const lead=Math.sign(x)*transfer.direction;
          stridePose.z+=.305*transfer.sit+.138*transfer.air*lead;
          stridePose.lift+=transfer.air*(.094-.055*lead);
          stridePose.pitch+=.16*transfer.air*(1-lead);
        }
        return shoe(stridePose,x,terrain);
      };
      const left=plant(phase,-.1485),right=plant((phase+.5)%1,.1485);
      const beat=full*(phase+.015-.065*run);
      const swing=Math.cos(full*(phase+.012+.066*run))*amount;
      const bounce=.5-.5*Math.cos(2*beat);
      let bob=(-.067-.018*run)*amount+(.051+.033*run)*motion*bounce;
      if(transfer)bob-=.133*transfer.brace+.161*transfer.sit+.056*transfer.air;
      const maxHeight=f=>f.y+Math.sqrt(Math.max(0,(upper+f.span)**2-f.z*f.z))-hip[1];
      const height=limit(Math.min(bob,maxHeight(left),maxHeight(right)),-.17,.09);
      const pose={};
      leg(pose,-1,left,height);leg(pose,1,right,height);

      const yaw=calm?0:-(.072+.054*run)*swing;
      let lean=(.052+.108*run+limit(grade*.26,-.044,.126))*motion;
      if(transfer)lean+=.22*transfer.brace+.1*transfer.air+.089*transfer.sit;
      const roll=(.034*Math.sin(beat)-bank)*motion;
      const root=trs([-.017*Math.sin(beat)*motion,height,0]);
      pose.Body=joint(joint(joint(root,hip,X,lean),hip,Z,roll),hip,Y,yaw);
      pose.Head=joint(joint(joint(pose.Body,neck,Y,-yaw*.76),neck,Z,-roll*.61),neck,X,-lean*.54);
      if(transfer)pose.Head=joint(pose.Head,neck,X,.22*transfer.look);
      pose.Eyes=pose.Head;
      for(const side of [-1,1]){
        const end=side<0?'L':'R',swinging=side*swing;
        const fixed=side<0&&actor.gear&&!actor.room;
        const angle=fixed?-.22:-(.32+.22*run)*swinging+(.083+.269*run)*amount;
        let bend=fixed?-.03:-(.21+.842*run)*amount-.105*swinging;
        const shoulder=[side*.2585,1.1506,-.0066];
        let arm=joint(pose.Body,shoulder,X,angle);
        if(transfer){
          arm=joint(arm,shoulder,Z,side*(.72*transfer.balance+.11*transfer.sit));
          arm=joint(arm,shoulder,X,.32*transfer.brace-.31*transfer.air-.44*transfer.sit);
          bend-=.33*transfer.balance+.63*transfer.sit;
        }
        if(actor.diver){
          const {reach:lift,grip,tilt,rail}=actor.diver;
          arm=joint(arm,shoulder,X,-lift);
          arm=joint(arm,shoulder,Z,-side*.11*lift);
          if(grip){
            // Undo the diver's pitch to lock each palm to its own point on
            // the rail. Fade the target, keeping both bone lengths fixed.
            const target=point(joint(trs(),hip,X,-tilt),[side*.31,rail.y,rail.z+side*.027]);
            const lower=joint(arm,[side*.3443,.9163,-.011],X,bend);
            const hand=point(lower,[side*.3322,.7007,.0638]);
            const goal=hand.map((v,i)=>v+(target[i]-v)*grip);
            reach??=IslandDuetRig.limbs({trs,multiply,rotation}).reach;
            [pose['Arm.'+end],pose['Forearm.'+end]]=reach(point(pose.Body,shoulder),side,goal);
            continue;
          }
        }
        if(side>0&&actor.greeting>0)arm=joint(arm,shoulder,Z,actor.greeting*(1.35+(calm?0:.18*Math.sin(now*10))));
        pose['Arm.'+end]=arm;
        pose['Forearm.'+end]=joint(arm,[side*.3443,.9163,-.011],X,bend);
      }
      return pose;
    };
  }
  globalThis.IslandGait={splitShoe,create};
})();

;
// The world.py exporter emits four tapered trunk sections, nine fronds
// and three coconuts per palm. Grove primitives group equal materials.
(() => {
  'use strict';
  const pigments=/\b(b48a61|927854|93975a|578263|6f9566|668e64|759c6d|527b57|669165|886c4b)\b/;
  function isPalm(name,mat){
    return (/^Vegetation\/Palm /.test(name)||name==='Pulau/Hutan hujan dan kebun kelapa')&&pigments.test(mat);
  }
  function sample(t,wind,calm=false){
    const direction=.41+.18*Math.sin(.29*t)+.05*Math.sin(t*1.19);
    const gust=.76+.14*Math.sin(t*1.68)+.10*Math.sin(t*3.05+.9);
    return {x:Math.cos(direction),z:Math.sin(direction),strength:calm?0:gust*(.21+.79*wind)};
  }
  function palms(parts){
    const trees=new Map();
    const unit=parts.find(p=>p.name.startsWith('Vegetation/')&&p.mat.includes('b48a61'))?.block.length;
    let count=0;
    for(const {name,mat,block} of parts){
      if(!mat.includes('b48a61'))continue;
      const stems=[];
      for(let i=0;i<block.length;i+=unit){
        let base=Infinity,top=-Infinity,x=0,z=0;
        for(let j=i;j<i+unit;j+=9){
          base=Math.min(base,block[j+1]);
          if(block[j+1]>top){top=block[j+1];x=block[j];z=block[j+2]}
        }
        stems.push({base,top,x,z,phase:Math.round(127+126*Math.sin(x*.63+z*.44))});
        count++;
      }
      trees.set(name,stems);
    }
    // Only three bytes per corner. Equal points share the same bending
    // function all the way from a planted root through the base of each rib.
    const weights=new Uint8Array(parts.reduce((n,p)=>n+p.block.length/3,0));
    let n=0;
    for(const {name,mat,block} of parts){
      const stems=trees.get(name),span=block.length/stems.length;
      const trunk=/b48a61|927854/.test(mat),blade=!trunk&&!mat.includes('886c4b');
      for(let i=0;i<block.length;i+=9){
        const tree=stems[Math.floor(i/span)],h=tree.top-tree.base;
        const height=Math.min(1,Math.max(0,((block[i+1]-tree.base)/h-.05)/.94));
        const dx=block[i]-tree.x,dz=block[i+2]-tree.z;
        const flex=blade?Math.max(0,(Math.hypot(dx,dz)/h-.042)*2.22):0;
        weights[n++]=trunk?Math.round(255*height*height):255;
        weights[n++]=Math.round(255*Math.min(1,flex*flex));
        weights[n++]=tree.phase;
      }
    }
    return {weights,count};
  }
  globalThis.IslandWind={isPalm,sample,palms};
})();

;
// Contact geometry for the beach. All positions use the renderer's world XYZ.
(() => {
  'use strict';
  function smooth(a,b,x){
    const t=Math.min(1,Math.max(0,(x-a)/(b-a)));
    return t*t*(3-2*t);
  }
  function contains({a,dx,dz,ex,ez,det},x,z){
    const u=((x-a[0])*ez-(z-a[2])*ex)/det,v=(dx*(z-a[2])-dz*(x-a[0]))/det;
    return u>=-1e-6&&v>=-1e-6&&u+v<=1.000001;
  }
  function edgeDist2(x,z,a,b){
    const dx=b[0]-a[0],dz=b[2]-a[2],px=x-a[0],pz=z-a[2];
    const t=Math.min(1,Math.max(0,(px*dx+pz*dz)/(dx*dx+dz*dz)));
    return (px-t*dx)**2+(pz-t*dz)**2;
  }

  // Cover the walkable beach and swim lane in play.js with room for a
  // footprint on either side. Cull before allocating vertices or planes.
  function onBeach(block,i){
    return Math.max(block[i],block[i+9],block[i+18])>=-36.4&&
           Math.min(block[i],block[i+9],block[i+18])<=-24&&
           Math.max(block[i+2],block[i+11],block[i+20])>=9&&
           Math.min(block[i+2],block[i+11],block[i+20])<=16.5;
  }
  const cell=x=>Math.floor(x/2);
  function create(blocks,sea){
    const cells=new Map();
    for(const block of blocks){
      const vertex=i=>[block[i],block[i+1],block[i+2]];
      for(let i=0;i<block.length;i+=27){
        if(!onBeach(block,i))continue;
        const a=vertex(i),b=vertex(i+9),c=vertex(i+18);
        const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2];
        const ex=c[0]-a[0],ey=c[1]-a[1],ez=c[2]-a[2];
        const det=dx*ez-dz*ex;
        if(Math.abs(det)<1e-9)continue;
        const gx=(dy*ez-dz*ey)/det,gz=(dx*ey-dy*ex)/det;
        const n=Math.hypot(gx,1,gz),normal=[-gx/n,1/n,-gz/n];
        const face={a,b,c,normal,dx,dz,ex,ez,det,gx,gz};
        const right=cell(Math.max(a[0],b[0],c[0])),bottom=cell(Math.max(a[2],b[2],c[2]));
        for(let x=cell(Math.min(a[0],b[0],c[0]));x<=right;x++){
          for(let z=cell(Math.min(a[2],b[2],c[2]));z<=bottom;z++){
            const key=x+256*z;
            if(!cells.has(key))cells.set(key,[]);
            cells.get(key).push(face);
          }
        }
      }
    }
    function sample(x,z){
      const faces=cells.get(cell(x)+256*cell(z));
      if(!faces)return null;
      let y=-Infinity,triangle=null;
      for(const f of faces){
        if(!contains(f,x,z))continue;
        const h=f.a[1]+(x-f.a[0])*f.gx+(z-f.a[2])*f.gz;
        if(h>y){triangle=f;y=h}
      }
      return triangle?{y,normal:triangle.normal,triangle}:null;
    }
    function near(x,z,radius=.3){
      const result=new Set(),r2=radius*radius;
      for(let i=cell(x-radius);i<=cell(x+radius);i++){
        for(let j=cell(z-radius);j<=cell(z+radius);j++){
          const faces=cells.get(i+256*j);
          if(!faces)continue;
          for(const f of faces){
            const {a,b,c}=f;
            if(contains(f,x,z)||edgeDist2(x,z,a,b)<=r2||edgeDist2(x,z,b,c)<=r2||edgeDist2(x,z,c,a)<=r2)result.add(f);
          }
        }
      }
      return [...result];
    }
    // seaMesh emits each cell as A B C, A C D. Its axes have unequal steps.
    // Match WATER_V at each corner first, then interpolate inside the triangle.
    const quad=54;
    let row=quad;
    while(row<sea.length&&sea[row+2]===sea[2])row+=quad;
    function locate(coord,axis,stride,count){
      let lo=0,hi=count;
      while(hi-lo>1){
        const mid=(lo+hi)>>1;
        if(sea[mid*stride+axis]<=coord)lo=mid;
        else hi=mid;
      }
      return lo*stride;
    }
    function water(x,z,tide=0,seconds=0,wind=.23,eye){
      const i=locate(x,0,quad,row/quad)+locate(z,2,row,sea.length/row);
      const u=(x-sea[i])/(sea[i+18]-sea[i]),v=(z-sea[i+2])/(sea[i+20]-sea[i+2]);
      const t=seconds%6000;
      function lift(j){
        const X=sea[j],Z=sea[j+2],shore=sea[j+3]+(tide+.08)*65/28;
        const swell=.071*Math.sin(X*.23+Z*.42+t*1.17)+.038*Math.sin(-X*.49+Z*.31+t*1.39);
        const runup=.063*Math.sin(shore*1.23+t*1.72+.61*Math.sin(X*.71+Z*.5));
        const rise=(runup+(swell-runup)*smooth(1,9,shore))*(.82+.49*wind);
        const distance=eye?Math.hypot(X-eye[0],Z-eye[2]):5;
        return rise*smooth(1.65,4.85,Math.min(distance,Math.hypot(X,Z)))*(1-smooth(55,92,distance));
      }
      return sea[i+1]+tide+(u<=v
        ?lift(i)*(1-v)+lift(i+9)*(v-u)+lift(i+18)*u
        :lift(i)*(1-u)+lift(i+18)*v+lift(i+45)*(u-v));
    }
    return {sample,near,water};
  }
  globalThis.IslandStrand={create};
})();

;
// The gait rig is the clock. A planted sole can touch more than one sand
// triangle, and a wave may cover those triangles before the next stride.
(() => {
  'use strict';
  const clamp=x=>Math.max(0,Math.min(1,x));
  function clip(input,axis,sign){
    const output=[];
    let a=input.at(-1);
    for(const b of input){
      const da=1-sign*a[axis],db=1-sign*b[axis];
      if((da<0)!==(db<0))output.push(a.map((v,i)=>v+(b[i]-v)*da/(da-db)));
      if(db>=0)output.push(b);
      a=b;
    }
    return output;
  }
  function imprint(strand,x,z,angle,side,shoe){
    const sin=Math.sin(angle),cos=Math.cos(angle),mesh=[];
    // Preserve the length of the boot on a grade by projecting its sole.
    const w=.121*Math.hypot(shoe[0],shoe[2]),h=.218*Math.hypot(shoe[8],shoe[10]);
    function vertex([u,y,v]){
      const dx=u-x,dz=v-z;
      return [u,y,v,side*(cos*dx-sin*dz)/w,(sin*dx+cos*dz)/h];
    }
    for(const {a,b,c} of strand.near(x,z,.26)){
      let p=[vertex(a),vertex(b),vertex(c)];
      for(const k of [3,4])p=clip(clip(p,k,-1),k,1);
      for(let i=2;i<p.length;i++)mesh.push(p[0],p[i-1],p[i]);
    }
    return mesh;
  }
  function create(strand,water,sound,calm){
    const prints=[],splashes=[];
    let last=null,time;
    function step(actor,gait,pose,now){
      const before=last;
      if(!pose){last=null;return}
      const {x,z,heading}=actor,{phase,run,speed}=gait;
      last={x,z,phase,now};
      if(!before||speed<.18||now<=before.now||now-before.now>=.24)return;
      const delta=Math.hypot(x-before.x,z-before.z);
      if(delta<.0001||delta>1.1)return;
      // Each phase crosses .07 as the heel settles with the sole almost level.
      const previous=(before.phase+.93)%1,current=(phase+.93)%1;
      if((previous<.5)===(current<.5))return;
      const side=current<.5?-1:1,shoe=pose[side<0?'Shoe.L':'Shoe.R'];
      const u=side*.1485*shoe[0]+.056*shoe[8]+shoe[12];
      const v=side*.1485*shoe[2]+.056*shoe[10]+shoe[14];
      const s=Math.sin(heading),c=Math.cos(heading);
      const fx=x+u*c+v*s,fz=z-u*s+v*c,ground=strand.sample(fx,fz);
      if(!ground)return;
      const surface=water(fx,fz,now),depth=surface-ground.y,wet=depth>-.045;
      sound(wet,run);
      if(depth<-.012){
        const mesh=imprint(strand,fx,fz,heading+.056*side,side,shoe);
        if(mesh.length){
          if(prints.length===40)prints.shift();
          prints.push({x:fx,y:ground.y,z:fz,mesh,life:1,last:now,wet:clamp(1+depth*1.45)});
        }
      }
      if(wet&&!calm){
        if(splashes.length===6)splashes.shift();
        const power=(.49+.51*run)*(.55+.45*clamp((depth+.045)/.12));
        splashes.push({x:fx,y:surface,z:fz,side,s,c,start:now,power,age:0});
      }
    }
    function tick(now,rain){
      if(now===time)return;
      time=now;
      for(let i=prints.length-1;i>=0;i--){
        const p=prints[i];
        p.life-=Math.max(0,now-p.last)*(1+6*rain)/(38-13*p.wet);
        p.last=now;
        if(p.life<=0||water(p.x,p.z,now)>=p.y-.008)prints.splice(i,1);
      }
      for(let i=splashes.length-1;i>=0;i--){
        const p=splashes[i];
        p.age=now-p.start;
        if(p.age>=.69||p.age<0)splashes.splice(i,1);
        else p.surface=water(p.x,p.z,now);
      }
    }
    return {step,tick,prints,splashes};
  }
  const vertex=`
    attribute vec3 aPos,aNorm,aColor;
    uniform mat4 uVP;
    varying vec3 vUV,vStyle;
    void main(){
      vUV=aNorm;vStyle=aColor;
      gl_Position=uVP*vec4(aPos,1.);
      gl_Position.z-=.000007*gl_Position.w;
    }`;
  const fragment=`
    precision mediump float;
    varying vec3 vUV,vStyle;
    uniform float uNight;
    void main(){
      vec2 p=vUV.xy;
      if(vUV.z<.5){
        // Rounded heel, narrow instep and small diagonal tread grooves.
        float waist=exp(-22.*(p.y+.24)*(p.y+.24));
        float width=.82+.074*p.y-.13*waist;
        float u=(p.x-.13*waist+.073*p.y)/width;
        float v=max(abs(p.y)-.481,0.)*2.39;
        float edge=length(vec2(u,v))+.02*sin(31.*p.y+u*3.);
        float inside=1.-smoothstep(.73,1.01,edge);
        float groove=smoothstep(.63,1.,sin(p.y*29.+abs(u)*1.9))*(1.-smoothstep(.52,.92,edge));
        float lip=smoothstep(.81,.95,edge)*(1.-smoothstep(.95,1.09,edge))*(.66+.39*u);
        float shade=(.28+.13*vStyle.y-.087*groove-.094*u)*inside;
        vec3 clay=mix(vec3(.31,.20,.113),vec3(1.,.92,.77),lip/(lip+shade+.001));
        gl_FragColor=vec4(clay*mix(1.,.22,uNight),vStyle.x*(shade+lip*.52));
      }else{
        float a=vStyle.x;
        if(vUV.z<1.5){
          float ridge=length(p)+.046*sin(8.*p.x+5.*p.y)+.018*sin(16.*p.y);
          float arc=1.-smoothstep(.014,.12,abs(ridge-.78));
          float film=1.-smoothstep(.38,.83,ridge);
          a*=arc*(.56+.44*sin(p.x*17.-p.y*9.))+.39*film*(1.-vStyle.y);
        }else if(vUV.z<2.5)a*=1.-smoothstep(.32,1.,length(p));
        else a*=smoothstep(.0,.52,p.y)*(1.-smoothstep(.38,1.,abs(p.x)));
        gl_FragColor=vec4(mix(vec3(.89,.995,1.),vec3(.32,.59,.74),uNight),a);
      }
    }`;
  function renderer(gl,compile,programs){
    const pass=compile(gl,vertex,fragment,'uVP uNight',programs);
    const buffer=gl.createBuffer(),data=new Float32Array(4096*9);
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW);
    let n=0;
    function point(x,y,z,u,v,kind,alpha,value){
      data[n++]=x;data[n++]=y;data[n++]=z;
      data[n++]=u;data[n++]=v;data[n++]=kind;
      data[n++]=alpha;data[n++]=value;data[n++]=0;
    }
    const corners=[-1,-1,1,-1,1,1,-1,-1,1,1,-1,1];
    function draw(sim,vp,night,right,up,wind){
      n=0;
      for(const p of sim.prints){
        if(n+p.mesh.length*9>data.length-6*30*54)continue;
        for(const [x,y,z,u,v] of p.mesh)point(x,y,z,u,v,0,clamp(p.life*2.3),p.wet);
      }
      for(const p of sim.splashes){
        const {age:t,power:k}=p,fade=1-t/.69,r=(.127+.89*t)*(.67+.59*k);
        if(!p.mist)for(let i=0;i<12;i+=2){
          const a=corners[i]*r,b=corners[i+1]*r*1.17;
          point(p.x+a*p.c+b*p.s,p.surface+.016,p.z-a*p.s+b*p.c,corners[i],corners[i+1],1,fade*.9,t/.69);
        }
        // A short crown of thin sheets breaks up before the drops fall back.
        const crest=t*(2.04*k-4.905*t);
        if(!p.mist&&crest>0)for(let j=0;j<10;j++){
          const angle=j*.6283+p.start;
          const dx=Math.cos(angle),dz=Math.sin(angle);
          const height=crest*(.71+.33*Math.sin(j*2.21+t*17.));
          for(let i=0;i<12;i+=2){
            const a=corners[i],b=corners[i+1]*.5+.5;
            const radius=.074+k*t*(.68+.64*b),w=radius*(.45-.26*b)*a;
            point(p.x+dx*radius+dz*w,p.surface+.006+height*b,p.z+dz*radius-dx*w,
              a,b,3,.84*fade,0);
          }
        }
        // Ballistic spray fans away from each shoe. The wind carries the
        // smallest drops, which fall back through the surface under gravity.
        for(let j=0;j<(p.mist?6:7+12*k);j++){
          const angle=j*2.4+p.start*3.1,size=.5+.5*Math.cos(j*5.34+p.z);
          const lift=(1.8+1.32*size)*k,y=p.y+.018+t*(lift-4.905*t);
          if(y<p.surface)continue;
          const lateral=p.side*((p.mist?1.76:.38)+Math.cos(angle)*1.59)*t*k;
          const travel=(1.41*Math.sin(angle)-.37)*t*k;
          const drift=t*t*wind.strength*(1.7-size);
          const x=p.x+p.c*lateral+p.s*travel+drift*wind.x;
          const z=p.z-p.s*lateral+p.c*travel+drift*wind.z;
          const w=(p.mist?.009+.007*size:.021+.029*(1-size))*Math.sqrt(k)*fade,h=w*(1+.57*Math.abs(lift-9.81*t));
          for(let i=0;i<12;i+=2){
            const a=corners[i]*w,b=corners[i+1]*h;
            point(x+a*right[0]+b*up[0],y+a*right[1]+b*up[1],z+a*right[2]+b*up[2],
              corners[i],corners[i+1],2,.96*fade,0);
          }
        }
      }
      if(!n)return;
      gl.useProgram(pass.program);
      gl.uniformMatrix4fv(pass.uVP,false,vp);gl.uniform1f(pass.uNight,night);
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      gl.bufferSubData(gl.ARRAY_BUFFER,0,data.subarray(0,n));
      for(let i=0;i<3;i++){
        gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12);
      }
      gl.depthMask(false);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArrays(gl.TRIANGLES,0,n/9);
      gl.disable(gl.BLEND);gl.depthMask(true);
    }
    return {draw,release:()=>gl.deleteBuffer(buffer)};
  }
  globalThis.IslandFootfalls={create,renderer};
})();

;
// Water held by the visitor's clothes, sampled from soles to shoulders in
// eight 17 cm bands. The shader reads the same bands in the garment's rest pose.
(() => {
  'use strict';
  const clamp=n=>Math.max(0,Math.min(1,n));
  const [homeX,homeZ]=ISLAND_MAP.home.center;
  // Match the covered footprints of engine.js RAIN_V, including the rotated kiosk.
  function covered(x,z){
    const a=x-2.94,b=z-13.66;
    return Math.abs(x-homeX)<2.96&&Math.abs(z-homeZ)<2.52||
      Math.abs(.984*a+.179*b)<1.69&&Math.abs(-.179*a+.984*b)<1.19||
      Math.abs(x)<2.9&&Math.abs(z+37)<1.76||
      Math.abs(x+13)<1.2&&Math.abs(z-3.51)<.42||
      Math.abs(x-1)<1.06&&Math.abs(z+7.35)<.31;
  }
  function depth(actor,sea,shore,tide,time,wind,eye){
    if(sea){
      if(sea.diveWet)return 1.5;
      if(sea.mode==='boat')return 0;
      if(sea.wade>0){
        // During entry the swimmer's eye descends from standing height.
        return Math.max(0,1.55-1.85+tide-sea.eye[1]);
      }
      if(sea.mode==='surf')return sea.paddling?1.15:.52;
      return sea.mode==='swim'||sea.mode==='snorkel'?1.5:0;
    }
    const {x,z,speed}=actor;
    if(x< -35.9||x> -24.4||z<9||z>16.2)return 0;
    const sand=shore.sample(x,z);
    if(!sand)return 0;
    const level=shore.water(x,z,tide,time,wind,eye)-sand.y;
    return level>0?level+.116*clamp(speed/3.25)*clamp(level/.07):0;
  }

  // Signed fabric codes keep the island residents' existing wind response
  // independent of the visitor. Neck and forearm share a mesh with clothing.
  function material(name,mat){
    // Buttons move with the hem but stay their own colour.
    if(name==='Explorer/Kemeja linen'&&/\befe0bd\b/.test(mat))return -4;
    if(!/\b(3f756e|385f5a|467f76|70978a|599082|f4dfb9)\b/.test(mat))return 0;
    if(name==='Explorer/Kemeja linen')return -1;
    return name.startsWith('Explorer/Arm.')?-2:0;
  }
  function cloth(name){
    if(name.startsWith('walk:player:')||name.startsWith('player:Explorer/Leg.')||
       name.startsWith('duet:player:Explorer/Leg.'))return -3;
    if(name.startsWith('duet:player:Explorer/Arm.'))return name.includes(':Forearm.')?0:-2;
    if(name.startsWith('residents:')&&name.endsWith('/Body'))return 1;
    return name.includes('/Arm.')&&!name.includes(':Forearm.')?2:0;
  }

  function create(saved){
    const bands=new Float32Array(8);
    if(Array.isArray(saved)&&saved.length===bands.length){
      for(let i=0;i<8;i++)bands[i]=Number.isFinite(saved[i])?clamp(saved[i]):0;
    }
    function step(dt,world,level,shelter){
      if(!(dt>0&&Number.isFinite(dt)))return;
      const rain=shelter?0:world.rain,solar=(1-world.night)*(1-world.cloud);
      // Shoulders take the brunt of a shower. Trousers and suede dry slowly.
      const dry=shelter?.012:.009+.019*world.wind+.017*solar;
      for(let i=0;i<8;i++){
        if(!bands[i]&&!rain&&!level)continue;
        const exposed=clamp((level-i*.17)/.115);
        const absorb=12*exposed+rain*(.064+.21*(i/7)**2);
        const evaporate=dry*(.73+.34*i/7)*(1-.82*rain);
        // Exact uptake towards saturation, minus evaporation from the surface.
        // expm1 avoids losing tiny changes in a very light drizzle.
        const rate=absorb*(1-bands[i])-evaporate;
        bands[i]=clamp(bands[i]+rate*(absorb?-Math.expm1(-absorb*dt)/absorb:dt));
      }
    }
    return {bands,step,snapshot:()=>Array.from(bands)};
  }
  globalThis.IslandDamp={create,covered,depth,cloth,material};
})();

;
// Metres, Y up. The editable right forearm in arrival/stroke.py points along
// local -Z. Mirror its geometry (including the thumb) for the port side.
(() => {
  'use strict';
  const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],cycle=2*Math.PI;
  const mix=(a,b,t)=>a+(b-a)*t;
  // Shoulder abduction & lift, inward sweep, forearm elevation, roll, wrist
  // flexion. Interpolate angles rather than stretching the model to a target.
  const stroke=[
    [-.07,-.05,.13,-.02,.17,-.14], // extend
    [ .32,-.10,.31,-.43,.39,-.24], // catch
    [ .96,-.38,.87,-.98,.76,-.19], // pull
    [1.70,-.46,1.36,-1.36,.95,-.08],
    [2.29, .02,.50,-.93,.68, .02], // release
    [1.60, .43,.25,-.41,.36,-.26], // elbow leads the recovery
    [ .79, .46,.18,-.147,.29,-.32],
    [ .16, .17,.21, .06,.31,-.24]  // fingertips first
  ];
  function crawl(phase){
    const s=phase*8/cycle,i=Math.floor(s),u=s-i;
    const a=stroke[(i+7)%8],b=stroke[i%8],c=stroke[(i+1)%8],d=stroke[(i+2)%8];
    return b.map((v,j)=>v+.5*u*(c[j]-a[j]+u*(2*a[j]-5*v+4*c[j]-d[j]+u*(3*(v-c[j])+d[j]-a[j]))));
  }
  function create({trs,rotation,multiply,transform}){
    return function pose(sea,calm,aspect=1){
      const reef=sea.mode==='snorkel',wade=reef?0:sea.wade||0;
      if(wade>=.78)return [];
      // Draw the hands closer when treading on a narrow phone. The
      // shoulders and the length of each arm stay in world metres.
      const close=Math.min(1,Math.max(0,(.82-aspect)*2.8));
      const yaw=sea.bodyYaw??sea.yaw;
      let root=trs(sea.eye,rotation(Y,-yaw));
      if(reef)root=multiply(root,trs(undefined,rotation(X,sea.pitch)));
      const effort=calm?0:Math.min(1,sea.speed)*(1-wade);
      const phase=calm?0:sea.stroke%cycle;
      const clock=calm?0:sea.time;
      const arms=[];
      for(const side of [-1,1]){
        const beat=side<0?phase:phase+Math.PI;
        const row=Math.sin(clock*2.43+.15*side),press=Math.cos(clock*2.43+.15*side);
        const still=[.28+.12*row-.09*close,-.13-.06*press,
          .14-.21*row+.17*close,.07+.085*press,.29*press,-.12];
        const kick=Math.cos(beat),pull=Math.sin(beat);
        const active=reef||sea.reverse?
          [.41-.26*kick,-.14-.08*pull,.23+.085*kick,.01-.17*pull,.25+.35*pull,-.15-.11*pull]:
          crawl(beat);
        const [sweep,lift,inward,pitch,roll,flex]=active.map((a,i)=>mix(still[i],a,effort));
        const turn=calm?0:side*.09*Math.max(-1,Math.min(1,sea.turn||0));
        const x=side*.19,y=-(reef?.203:.269)-.29*wade,z=.028;
        const across=.272*Math.cos(lift);
        const elbow=[x+side*across*Math.sin(sweep),y+.272*Math.sin(lift),z-across*Math.cos(sweep)];
        const sweepIn=Math.min(inward+turn,Math.asin((Math.abs(elbow[0])-.07)/.45));
        const forearm=trs(elbow,rotation(Y,side*sweepIn));
        const elevated=multiply(forearm,trs(undefined,rotation(X,pitch)));
        const model=multiply(root,multiply(elevated,trs(undefined,rotation(Z,side*roll),[side,1,1])));
        const wrist=trs(undefined,rotation(X,flex));
        arms.push({model,wrist,shoulder:transform(root,x,y,z,1).slice(0,3)});
      }
      return arms;
    };
  }

  const vertex=`
    attribute vec3 aPos,aNorm,aColor;
    uniform mat4 uVP,uModel,uWrist;
    uniform vec3 uShoulder;
    varying vec3 vN,vP,vColor;
    vec3 turnRing(vec3 p,vec3 axis,float denom){
      vec3 step1=cross(axis,p);
      return p+step1+cross(axis,step1)/denom;
    }
    void main(){
      // Bend through the narrow part of the cuff. Keep the palm, thumb
      // and four fingers together with a small lag behind the wrist.
      vec3 joint=vec3(0.,0.,-.245);
      float flex=smoothstep(.222,.274,-aPos.z);
      vec3 p=mix(aPos,mat3(uWrist)*(aPos-joint)+joint,flex);
      vec3 n=mix(aNorm,mat3(uWrist)*aNorm,flex);
      vec3 offset=mat3(uModel)*p;
      n=mat3(uModel)*n;
      // Rotate the upper sleeve rings from the forearm axis to the
      // shoulder, so the sleeve stays round as the elbow bends.
      if(p.z>-.041){
        float bend=smoothstep(-.041,-.002,p.z);
        vec3 upper=uShoulder-uModel[3].xyz;
        vec3 a=uModel[2].xyz,b=normalize(upper),axis=cross(a,b);
        float denom=max(.02,1.+dot(a,b));
        offset=mix(offset,upper+turnRing(offset,axis,denom),bend);
        n=mix(n,turnRing(n,axis,denom),bend);
      }
      vec3 point=uModel[3].xyz+offset;
      vP=point;vN=n;vColor=aColor;
      gl_Position=uVP*vec4(point,1.);
    }`;
  const fragment=`
    precision highp float;
    varying vec3 vN,vP,vColor;
    uniform vec3 uEye,uSun;
    uniform vec4 uLight;
    uniform float uFade;
    void main(){
      vec3 n=normalize(vN),toEye=normalize(uEye-vP);
      float night=uLight.x,reef=uLight.y;
      float ripple=sin(dot(vP.xz,vec2(24.,13.))+3.21*uLight.w);
      float depth=uLight.z-vP.y+.004*ripple;
      float immersed=smoothstep(-.01,.012,depth);
      float sheen=pow(max(0.,dot(n,normalize(toEye+uSun))),21.);
      float top=max(0.,dot(n,uSun));
      vec3 lit=sqrt(max(vColor,vec3(0.)))*(.68+.45*top+.085*n.y);
      lit+=vec3(.29,.34,.39)*sheen;
      vec3 tint=vec3(.106,.568,.63);
      lit=mix(lit,lit*vec3(.62,.91,.94)+tint*(.24+.065*ripple),immersed);
      // Broken light passing through the reef surface.
      float lens=sin(dot(vP.xz,vec2(13.,-17.))+1.73*uLight.w);
      lit+=vec3(.17,.27,.25)*max(n.y,0.)*reef*smoothstep(.73,.95,ripple*lens);
      float meniscus=(1.-smoothstep(.0005,.006,abs(depth)))*(1.-reef);
      lit+=vec3(.51,.83,.81)*meniscus*.53;
      lit*=mix(vec3(1.),vec3(.29,.48,.62)+.21*reef,night);
      float absorption=mix(1.-smoothstep(-.07,.49,depth)*.94,1.,reef);
      gl_FragColor=vec4(lit,absorption*uFade);
    }`;
  // Water writes opaque depth. Restrict the first-person hands to a near
  // depth interval to keep self occlusion, then blend only the immersed skin.
  function renderer(gl,compile,programs){
    const pass=compile(gl,vertex,fragment,'uVP uModel uWrist uShoulder uEye uSun uLight uFade',programs);
    return (arms,count,vp,sea,sun,night,water,calm)=>{
      const reef=sea.mode==='snorkel';
      gl.useProgram(pass.program);
      gl.uniformMatrix4fv(pass.uVP,false,vp);
      gl.uniform3fv(pass.uEye,sea.eye);
      gl.uniform3fv(pass.uSun,sun);
      gl.uniform4f(pass.uLight,night,reef?1:0,reef?0:water,calm?0:sea.time%6000);
      gl.uniform1f(pass.uFade,reef?1:Math.min(1,(.78-(sea.wade||0))*2.8));
      gl.enable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      if(!reef)gl.depthRange(0,.75);
      for(const [index,arm] of arms.entries()){
        gl.cullFace(index?gl.BACK:gl.FRONT);
        gl.uniformMatrix4fv(pass.uModel,false,arm.model);
        gl.uniformMatrix4fv(pass.uWrist,false,arm.wrist);
        gl.uniform3fv(pass.uShoulder,arm.shoulder);
        gl.drawArrays(gl.TRIANGLES,0,count);
      }
      if(!reef)gl.depthRange(0,1);
      gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);
    };
  }
  globalThis.IslandSwimRig={create,renderer};
})();

;
/* Small static glTF/WebGL renderer for Pulau Karya. Coordinates are Y-up, in metres. */
(() => {
  'use strict';
  const TAU = Math.PI * 2;
  const timeKey='dhikasat-pulau-karya-light';
  let nightMode=false;
  try{nightMode=globalThis.localStorage?.getItem(timeKey)==='night'}catch{}
  const timeButton=globalThis.document?.getElementById('time-toggle');
  function showTime(){
    if(!timeButton)return;
    document.documentElement.dataset.time=nightMode?'night':'day';
    timeButton.setAttribute('aria-pressed',String(nightMode));
    const label=timeButton.querySelector('[data-time-label]');
    const copy=nightMode?'Malam':'Siang';
    if(window.IslandI18n)window.IslandI18n.setText(label,copy);
    else label.textContent=copy;
  }
  showTime();
  function setNight(value){
    if(nightMode===value)return;
    nightMode=value;showTime();
    try{localStorage.setItem(timeKey,nightMode?'night':'day')}catch{}
  }
  // Both the specular highlights on water and the shadows use this moon direction.
  const moonDirection=[.23,.39,-.89];
  const sunGLSL='uSun';
  const moonGLSL='normalize(vec3('+moonDirection.join(',')+'))';
  const V = {
    sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],
    dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
    cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
    unit:a=>{const k=Math.hypot(...a)||1;return a.map(v=>v/k)}
  };
  const identity=()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
  function multiply(a,b){
    const m=new Float32Array(16);
    for(let col=0;col<4;col++)for(let row=0;row<4;row++){
      for(let k=0;k<4;k++)m[col*4+row]+=a[k*4+row]*b[col*4+k];
    }
    return m;
  }
  function transform(m,x,y,z,w){
    return [m[0]*x+m[4]*y+m[8]*z+m[12]*w, m[1]*x+m[5]*y+m[9]*z+m[13]*w,
      m[2]*x+m[6]*y+m[10]*z+m[14]*w,m[3]*x+m[7]*y+m[11]*z+m[15]*w];
  }
  function trs(t=[0,0,0],q=[0,0,0,1],s=[1,1,1]){
    const [x,y,z,w]=q, [a,b,c]=s;
    return new Float32Array([
      a*(1-2*y*y-2*z*z),a*(2*x*y+2*z*w),a*(2*x*z-2*y*w),0,
      b*(2*x*y-2*z*w),b*(1-2*x*x-2*z*z),b*(2*y*z+2*x*w),0,
      c*(2*x*z+2*y*w),c*(2*y*z-2*x*w),c*(1-2*x*x-2*y*y),0,
      ...t,1
    ]);
  }
  function rotation(axis,radians){
    const s=Math.sin(radians/2);return [axis[0]*s,axis[1]*s,axis[2]*s,Math.cos(radians/2)];
  }
  function lookAt(eye,target){
    const z=V.unit(V.sub(eye,target)),x=V.unit(V.cross([0,1,0],z)),y=V.cross(z,x);
    return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V.dot(x,eye),-V.dot(y,eye),-V.dot(z,eye),1]);
  }
  function perspective(tan,aspect,near,far){
    const f=1/tan,nf=1/(near-far);
    return new Float32Array([f/aspect,0,0,0,0,f,0,0,0,0,(far+near)*nf,-1,0,0,2*far*near*nf,0]);
  }
  function ortho(w,h,n,f){return new Float32Array([2/w,0,0,0,0,2/h,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1])}
  function normalMatrix(m){
    const a=[m[0],m[1],m[2]],b=[m[4],m[5],m[6]],c=[m[8],m[9],m[10]];
    const u=V.cross(b,c),v=V.cross(c,a),w=V.cross(a,b),d=V.dot(a,u)||1;
    return new Float32Array([...u,...v,...w].map(x=>x/d));
  }
  function parseGLB(input,artworks,groups,separate){
    const bytes=input instanceof ArrayBuffer?new Uint8Array(input):new Uint8Array(input.buffer,input.byteOffset,input.byteLength);
    const data=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    if(data.getUint32(0,true)!==0x46546c67||data.getUint32(4,true)!==2)throw Error('Model GLB 2.0 tidak valid.');
    let json,bin;
    for(let offset=12;offset+8<=bytes.length;){
      const len=data.getUint32(offset,true),type=data.getUint32(offset+4,true),part=bytes.subarray(offset+8,offset+8+len);
      if(type===0x4E4F534A)json=JSON.parse(new TextDecoder().decode(part).replace(/\0+$/,''));
      if(type===0x004E4942)bin=new DataView(part.buffer,part.byteOffset,part.byteLength);
      offset+=len+8;
    }
    if(!json||!bin)throw Error('Model pulau tidak lengkap.');
    const accessors=new Map(),sizes={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},components={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
    function accessor(id){
      if(accessors.has(id))return accessors.get(id);
      const a=json.accessors[id],view=json.bufferViews[a.bufferView],n=components[a.type],type=a.componentType,component=sizes[type];
      if(!view||!n||!component||a.sparse)throw Error('Format atribut model belum didukung.');
      const start=(view.byteOffset||0)+(a.byteOffset||0),stride=view.byteStride||n*component;
      function read(i,k){
        const pos=start+i*stride+k*component;
        switch(type){
          case 5120:{const v=bin.getInt8(pos);return a.normalized?Math.max(-1,v/127):v}
          case 5121:{const v=bin.getUint8(pos);return a.normalized?v/255:v}
          case 5122:{const v=bin.getInt16(pos,true);return a.normalized?Math.max(-1,v/32767):v}
          case 5123:{const v=bin.getUint16(pos,true);return a.normalized?v/65535:v}
          case 5125:return bin.getUint32(pos,true);
          default:return bin.getFloat32(pos,true);
        }
      }
      const obj={count:a.count,read};accessors.set(id,obj);return obj;
    }
    const blocks=[];let floats=0;
    function traverse(nodeId,parent){
      const node=json.nodes[nodeId],m=multiply(parent,node.matrix||trs(node.translation,node.rotation,node.scale));
      if(node.mesh!==undefined){
        const normals=normalMatrix(m);
        for(const primitive of json.meshes[node.mesh].primitives){
          if((primitive.mode??4)!==4)continue;
          const at=primitive.attributes,position=accessor(at.POSITION),norm=at.NORMAL!==undefined?accessor(at.NORMAL):null;
          const col=at.COLOR_0!==undefined?accessor(at.COLOR_0):null,idx=primitive.indices!==undefined?accessor(primitive.indices):null;
          const count=idx?idx.count:position.count,vertices=new Float32Array(count*9);
          const material=json.materials?.[primitive.material]?.pbrMetallicRoughness;
          const factor=material?.baseColorFactor||[1,1,1,1];
          const texture=material?.baseColorTexture,source=json.images?.[json.textures?.[texture?.index]?.source];
          const uvIndex=at['TEXCOORD_'+(texture?.texCoord||0)];
          const uv=source?.bufferView!==undefined&&uvIndex!==undefined?accessor(uvIndex):null;
          const artVertices=uv?new Float32Array(count*5):null;
          for(let i=0;i<count;i++){
            const vertex=idx?idx.read(i,0):i,j=i*9,x=position.read(vertex,0),y=position.read(vertex,1),z=position.read(vertex,2);
            // Write directly into the upload buffer. The terrain alone has half a million corners.
            vertices[j]=m[0]*x+m[4]*y+m[8]*z+m[12];
            vertices[j+1]=m[1]*x+m[5]*y+m[9]*z+m[13];
            vertices[j+2]=m[2]*x+m[6]*y+m[10]*z+m[14];
            if(uv)artVertices.set([vertices[j],vertices[j+1],vertices[j+2],uv.read(vertex,0),uv.read(vertex,1)],i*5);
            if(norm){
              const nx=norm.read(vertex,0),ny=norm.read(vertex,1),nz=norm.read(vertex,2);
              const a=normals[0]*nx+normals[3]*ny+normals[6]*nz;
              const b=normals[1]*nx+normals[4]*ny+normals[7]*nz;
              const c=normals[2]*nx+normals[5]*ny+normals[8]*nz;
              const length=Math.sqrt(a*a+b*b+c*c)||1;
              vertices[j+3]=a/length;vertices[j+4]=b/length;vertices[j+5]=c/length;
            }
            for(let k=0;k<3;k++)vertices[j+6+k]=factor[k]*(col?col.read(vertex,k):1);
          }
          if(artVertices){
            const view=json.bufferViews[source.bufferView];
            const bytes=new Uint8Array(bin.buffer,bin.byteOffset+(view.byteOffset||0),view.byteLength);
            artworks.push({vertices:artVertices,blob:new Blob([bytes],{type:source.mimeType}),tint:factor.slice(0,3)});
          }
          if(!norm){
            for(let v=0;v+26<vertices.length;v+=27){
              const a=vertices.slice(v,v+3),b=vertices.slice(v+9,v+12),c=vertices.slice(v+18,v+21);
              const n=V.unit(V.cross(V.sub(b,a),V.sub(c,a)));for(const delta of [3,12,21])vertices.set(n,v+delta);
            }
          }
          if(groups){
            const name=node.name||json.meshes[node.mesh].name||'Body';
            (groups[name] ||= []).push(vertices);
          }
          if(!separate?.(node.name,json.materials?.[primitive.material]?.name,vertices)){
            floats+=vertices.length;blocks.push(vertices);
          }
        }
      }
      for(const child of node.children||[])traverse(child,m);
    }
    for(const node of json.scenes[json.scene||0].nodes)traverse(node,identity());
    const result=new Float32Array(floats);let offset=0;for(const block of blocks){result.set(block,offset);offset+=block.length}
    if(!result.length)throw Error('Model pulau tidak berisi segitiga.');return result;
  }
  const linear=hex=>[1,3,5].map(i=>{const c=parseInt(hex.slice(i,i+2),16)/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4});
  const WHITE=[1,1,1];
  function mesh(build){
    const out=[];
    function tri(a,b,c,color=WHITE){
      const n=V.unit(V.cross(V.sub(b,a),V.sub(c,a)));
      for(const p of [a,b,c])out.push(...p,...n,...color);
    }
    function quad(a,b,c,d,color=WHITE){tri(a,b,c,color);tri(a,c,d,color)}
    build(tri,quad);return new Float32Array(out);
  }
  // Blender's sand ends at -1.93 m. Continue its open edges below the
  // spring low (-2.19 m) and retain the same outline for the shoaling waves.
  function shoreShelf(beach){
    const edges=new Map(),rim=new Map();
    function point(block,i){
      const x=block[i],z=block[i+2],id=x+' '+z;
      if(!rim.has(id))rim.set(id,{id,x,z,dx:0,dz:0,v:block.subarray(i,i+9)});
      return rim.get(id);
    }
    for(const block of beach)for(let i=0;i<block.length;i+=9){
      const j=i%27===18?i-18:i+9;
      if(block[i+1]>-1.92||block[j+1]>-1.92)continue;
      const a=point(block,i),b=point(block,j);
      const key=a.id<b.id?a.id+' '+b.id:b.id+' '+a.id;
      if(!edges.delete(key))edges.set(key,{a,b});
    }
    // The outer edge winding points clockwise in the game's X,Z plane.
    for(const e of edges.values()){
      const {a,b}=e,dx=b.x-a.x,dz=b.z-a.z,size=Math.hypot(dx,dz);
      e.dx=dx;e.dz=dz;e.inv=1/(size*size);
      for(const p of [a,b]){p.dx-=dz/size;p.dz+=dx/size}
    }
    const apron=new Float32Array(edges.size*54);let at=0;
    for(const p of rim.values()){
      const q=p.outer=p.v.slice(),scale=1.25/(Math.hypot(p.dx,p.dz)||1);
      q[0]+=scale*p.dx;q[1]-=.54;q[2]+=scale*p.dz;
    }
    for(const {a,b} of edges.values()){
      for(const v of [b.v,a.v,a.outer,b.v,a.outer,b.outer]){
        apron.set(v,at);at+=9;
      }
    }
    return {edges:Array.from(edges.values()),apron};
  }
  // Project the two river mouths onto the sand before they meet the sea.
  // Their original fixed ends would hang in the air when the tide drops.
  function fitOutlets(rivers,beach){
    for(const water of rivers)for(let i=0;i<water.length;i+=9){
      const y=water[i+1];
      if(y>-.49)continue;
      if(y<-1.85){water[i+1]=-2.47;continue}
      let bed=-Infinity;
      for(const v of beach)for(let a=0;a<v.length;a+=27){
        const dx=v[a+9]-v[a],dz=v[a+11]-v[a+2],ex=v[a+18]-v[a],ez=v[a+20]-v[a+2];
        const det=dx*ez-dz*ex;
        if(Math.abs(det)<1e-7)continue;
        const x=water[i]-v[a],z=water[i+2]-v[a+2];
        const u=(x*ez-z*ex)/det,w=(z*dx-x*dz)/det;
        if(u<0||w<0||u+w>1)continue;
        bed=Math.max(bed,v[a+1]+(v[a+10]-v[a+1])*u+(v[a+19]-v[a+1])*w);
      }
      // Above the last sand triangle the original bank is still solid land.
      if(Number.isFinite(bed))water[i+1]=Math.min(y,bed+.035);
    }
  }
  // Signed cross-shore distance. Both meshes use the same contour, including
  // the concave bays. Extra surf tessellation stays off the first load.
  function seaMesh(surf,edges){
    const axis=(min,max,lo,hi,breakLo,breakHi)=>{
      const values=[-1300];
      for(let i=min;i<=max;i+=surf&&i>=breakLo&&i<breakHi?.75:i>=lo&&i<hi?1.5:3)values.push(i);
      return [...values,1300];
    };
    const xs=axis(-111,111,-54,33,-57,-6),zs=axis(-90,90,3,45,15,60);
    const row=zs.map(z=>xs.map(x=>{
      let best=80*80,nx=0,nz=0,inside=false;
      for(const {a,b,dx,dz,inv} of edges){
        if((a.z>z)!==(b.z>z)&&x<a.x+dx*(z-a.z)/dz)inside=!inside;
        const t=((x-a.x)*dx+(z-a.z)*dz)*inv,u=t<0?0:t>1?1:t;
        const ex=x-a.x-u*dx,ez=z-a.z-u*dz,d=ex*ex+ez*ez;
        if(d<best){best=d;nx=ex;nz=ez}
      }
      const d=Math.sqrt(best)*(inside?-1:1);
      return [x,-1.85,z,d,d?nx/d:0,d?nz/d:0,1,1,1];
    }));
    const out=new Float32Array((xs.length-1)*(zs.length-1)*54);let k=0;
    for(let iz=0;iz<zs.length-1;iz++)for(let ix=0;ix<xs.length-1;ix++){
      const a=row[iz][ix],b=row[iz+1][ix],c=row[iz+1][ix+1],d=row[iz][ix+1];
      for(const v of [a,b,c,a,c,d]){out.set(v,k);k+=9}
    }
    return out;
  }
  // One seamless 64 KiB texture. RG store slopes of a multiscale water
  // surface, B stores cell boundaries for caustics and A breaks up foam.
  function waveTile(){
    let seed=744;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const n=128,index=(x,z)=>(x&127)+((z&127)<<7);
    const level=new Float32Array(n*n),rgba=new Uint8ClampedArray(n*n*4);
    for(const width of [8,16,32,64]){
      const heights=Float32Array.from({length:width*width},random);
      const at=(x,y)=>heights[(x%width)+(y%width)*width];
      for(let z=0;z<n;z++)for(let x=0;x<n;x++){
        const px=x*width/n,pz=z*width/n,i=px|0,j=pz|0,dx=px-i,dz=pz-j;
        const u=dx*dx*(3-2*dx),v=dz*dz*(3-2*dz);
        const a=at(i,j)*(1-u)+at(i+1,j)*u,b=at(i,j+1)*(1-u)+at(i+1,j+1)*u;
        level[index(x,z)]+=(a*(1-v)+b*v-.5)*8/width;
      }
    }
    const seeds=Float32Array.from({length:128},random);
    for(let z=0;z<n;z++)for(let x=0;x<n;x++){
      const k=index(x,z)*4;
      rgba[k]=128+300*(level[index(x+1,z)]-level[index(x-1,z)]);
      rgba[k+1]=128+300*(level[index(x,z+1)]-level[index(x,z-1)]);
      let first=99,second=99;
      for(let j=(z>>4)-1;j<=(z>>4)+1;j++)for(let i=(x>>4)-1;i<=(x>>4)+1;i++){
        const p=((i&7)+8*(j&7))*2;
        const dx=i+seeds[p]-x/16,dz=j+seeds[p+1]-z/16,d=dx*dx+dz*dz;
        if(d<first){second=first;first=d}else if(d<second)second=d;
      }
      const line=Math.max(0,1-6*(second-first));
      rgba[k+2]=255*line*line;
      rgba[k+3]=128+208*level[k/4];
    }
    return new Uint8Array(rgba.buffer);
  }
  function box(){
    return mesh((tri,quad)=>{
      const v=[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5],[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]];
      [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[3,7,6,2],[0,1,5,4]].forEach(ids=>quad(...ids.map(i=>v[i])));
    });
  }
  // A failed download must not leave an invisible floor. These three simple
  // stone blocks match the footprint of landing() in arrival/pavilions.py.
  function landingBlocks(){
    const stone=linear('#c9b498');
    return [[-13,3.35,4.065],[1,-7.46,-7.175],[13,3.921,3.955]].map(([x,rear,front])=>{
      const block=box();
      for(let i=0;i<block.length;i+=9){
        block[i]=x+block[i]*2.48;
        block[i+1]=.215+block[i+1]*.35;
        block[i+2]=(front+rear)*.5+block[i+2]*(front-rear);
        block.set(stone,i+6);
      }
      return block;
    });
  }
  function lathe(rings,segments){
    return mesh((tri,quad)=>{
      function point(r,y,i){const a=i*TAU/segments;return [r*Math.cos(a),y,r*Math.sin(a)]}
      for(let j=0;j<rings.length-1;j++)for(let i=0;i<segments;i++){
        const [r,y]=rings[j],[s,h]=rings[j+1],a=point(r,y,i),b=point(r,y,i+1),c=point(s,h,i+1),d=point(s,h,i);
        if(r>.0001&&s>.0001)quad(b,a,d,c);else if(r>.0001)tri(b,a,d);else tri(b,d,c);
      }
    });
  }
  function annulus(){
    return mesh((tri,quad)=>{
      for(let i=0;i<32;i++){
        const a=i*TAU/32,b=(i+1)*TAU/32;
        const pt=(r,t)=>[r*Math.cos(t),0,r*Math.sin(t)];quad(pt(.85,a),pt(.85,b),pt(1,b),pt(1,a));
      }
    });
  }
  // Displace the same local positions in the color, shadow and reflection passes.
  const BREEZE_V=`
    attribute vec3 aPalm;
    attribute float aLinen;
    uniform vec4 uGust,uDampLow,uDampHigh;
    float moisture(vec3 p){
      if(aLinen>=0.)return 0.;
      // Read height in the rest pose so the wet line travels with the cloth.
      float h=clamp(p.y/.17-.5+.067*sin(p.x*52.+p.z*29.),0.,7.);
      vec4 a=mix(uDampLow,uDampHigh,step(4.,h));
      float b=h-4.*step(4.,h);
      float m=mix(mix(a.x,a.y,clamp(b,0.,1.)),mix(a.z,a.w,clamp(b-2.,0.,1.)),clamp(b-1.,0.,1.));
      return mix(m,uDampHigh.x,clamp(h-3.,0.,1.)*(1.-step(4.,h)));
    }
    vec3 windPosition(vec3 p,float wet){
      if(uGust.w<=0.)return p;
      if(aPalm.x>0.){
        float phase=aPalm.z*6.283;
        float sway=.134+.089*sin(uGust.x*1.67+phase)+.029*sin(uGust.x*2.38-phase);
        float wave=sin(3.71*uGust.x+phase-dot(p.xz,vec2(1.34,.59)));
        float bend=(sway*aPalm.x+(.119+.102*wave)*aPalm.y)*uGust.w;
        p.xz+=uGust.yz*bend;
        p.y+=aPalm.y*uGust.w*(wave*.15-.044)-bend*bend*.21;
      }else if(aLinen!=0.&&aLinen!=-3.){
        // The collar is sewn down. Lift the free hem and the sleeve cuffs.
        float hem=1.-smoothstep(.67,.96,p.y);
        float cuff=smoothstep(.90,.945,p.y)*(1.-smoothstep(.97,1.14,p.y));
        float edge=abs(aLinen)==2.?cuff*.64:hem;
        float ripple=sin(6.74*uGust.x-12.*p.x+9.*p.z)+.38*sin(10.3*uGust.x+17.*p.x);
        float pressure=uGust.w*edge*(1.-.78*wet);
        p.xz+=pressure*(p.xz*(.071+.049*ripple)+uGust.yz*.016);
        p.y+=pressure*(.024+.016*ripple);
      }
      return p;
    }`;
  const MAIN_V=BREEZE_V+`
    attribute vec3 aPos,aNorm,aColor;attribute float aFlex;
    uniform mat4 uVP,uModel,uLight,uActorLight;uniform vec2 uBreeze;uniform vec2 uPasser;
    uniform mat3 uNormal;uniform vec3 uTint;
    varying vec3 vPos,vNorm,vColor,vShadow,vActorShadow;
    varying mediump float vDamp;
    void main(){
      float damp=moisture(aPos);
      vDamp=aLinen==-4.?0.:damp; // buttons
      vec4 p=uModel*vec4(windPosition(aPos,damp),1.);
      if(aFlex>0. && uBreeze.y>0.){
        float phase=dot(p.xz,vec2(.92,.61))-uBreeze.x;
        float bend=aFlex*uBreeze.y*(sin(phase)+.38*sin(phase*2.38+p.y));
        p.xz+=bend*vec2(.87,.38);
        p.y-=.56*bend*bend;
        vec2 away=p.xz-uPasser;
        float proximity=1.-smoothstep(.01,.43,dot(away,away));
        p.xz+=away*(aFlex*1.5*proximity);
        p.y-=aFlex*.14*proximity;
      }
      vPos=p.xyz;vNorm=normalize(uNormal*aNorm);
      vActorShadow=(uActorLight*p).xyz*.5+.5;
      vColor=aColor*uTint;vShadow=(uLight*p).xyz*.5+.5;gl_Position=uVP*p;}`;
  // Same light and air for land, water and sky. All-zero weather preserves a clear day.
  const CLIMATE=`
    uniform vec4 uWeather; // cloud, rain, mist, twilight
    uniform vec3 uSun;     // direction to the sun, shared by land, sky and water
    uniform vec3 uAir;     // sun intensity, altitude haze, cloud drift
    float cover(){return max(uWeather.x,uWeather.y);}
    vec3 lowSun(){
      return uSun;
    }
    vec3 hazeTone(){
      vec3 air=mix(vec3(.81,.872,.844),vec3(.117,.182,.287),uNight);
      air=mix(air,vec3(.97,.662,.453),uWeather.w*(1.-.47*uNight));
      return mix(air,mix(vec3(.735,.805,.813),vec3(.118,.168,.235),uNight),cover());
    }
    float veil(float range,float elevation){
      float highland=max(uAir.y,smoothstep(2.,9.,elevation));
      float density=.018*uWeather.y+uWeather.z*(.008+.073*highland);
      return (1.-exp(-density*max(0.,range-3.)))*.95;
    }`;
  const MAIN_F=`
    precision highp float;varying vec3 vPos,vNorm,vColor,vShadow,vActorShadow;
    varying mediump float vDamp;
    uniform sampler2D uShadow,uActors;uniform float uActorSize;
    uniform vec3 uEye,uBoots,uPaws;
    float contact(vec3 base,vec2 spread){
      vec2 p=(vPos.xz-base.xz)/spread;
      return (1.-smoothstep(.02,1.,dot(p,p)))*(1.-smoothstep(.08,.30,abs(vPos.y-base.y)));
    }
    uniform float uHaveShadow,uEmissive,uIndoor,uNight,uFixture;
    ${CLIMATE}
    uniform float uGroundDetail,uShadowSize,uTide;
    uniform sampler2D uSoil,uTrail;
    uniform vec3 uLocals[3];
    float soilNoise(vec2 p){
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      vec4 h=fract(sin(dot(i,vec2(127.1,311.7))+vec4(0.,127.1,311.7,438.8))*4375.51);
      return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
    }
    float lamp(vec3 pos,vec3 n,float radius){
      vec3 delta=pos-vPos;
      float d2=dot(delta,delta);
      float reach=max(1.-d2/(radius*radius),0.);
      return reach*reach*(.28+.72*max(dot(n,delta*inversesqrt(max(d2,.015))),0.))/(1.+.32*d2);
    }
    float visibleAt(sampler2D atlas,vec2 uv,float depth){
      return step(depth,dot(texture2D(atlas,uv),vec4(1.,1./255.,1./65025.,1./16581375.)));
    }
    float filteredShadow(sampler2D atlas,vec3 position,float size,float bias){
      vec2 cell=position.xy*size-.5, f=fract(cell);
      vec2 px=vec2(1./size,0.),uv=(floor(cell)+.5)/size;
      float depth=position.z-bias/size;
      return mix(mix(visibleAt(atlas,uv,depth),visibleAt(atlas,uv+px.xy,depth),f.x),
                 mix(visibleAt(atlas,uv+px.yx,depth),visibleAt(atlas,uv+px.xx,depth),f.x),f.y);
    }
    void main(){
      vec3 n=normalize(vNorm),sun=${sunGLSL};
      vec3 moon=${moonGLSL};
      float incidence=max(0.,dot(n,uNight<.5?sun:moon)),visibility=1.;
      if(uHaveShadow>.5 && all(greaterThan(vShadow,vec3(0.))) && all(lessThan(vShadow,vec3(1.)))){
        visibility=filteredShadow(uShadow,vShadow,uShadowSize,max(.67,2.85*(1.-incidence)));
      }
      if(uActorSize>0. && all(greaterThan(vActorShadow,vec3(0.))) && all(lessThan(vActorShadow,vec3(1.)))){
        vec3 rim=abs(vActorShadow*2.-1.);
        float fade=smoothstep(.78,1.,max(rim.z,max(rim.x,rim.y)));
        float actor=filteredShadow(uActors,vActorShadow,uActorSize,.31+.55*(1.-incidence));
        visibility=min(visibility,mix(actor,1.,fade));
      }
      // Cool skylight and warm ground bounce remain in shade. Fade the direct
      // beam at the horizon before switching the shadow map over to the moon.
      float hemi=n.y*.5+.5;
      float grazing=1.-smoothstep(.12,.77,sun.y);
      float shadowStrength=smoothstep(.02,.5,abs(uNight-.5));
      visibility=mix(1.,visibility,shadowStrength);
      vec3 ambient=mix(vec3(.23,.174,.125),vec3(.39,.542,.713),hemi);
      ambient*=mix(vec3(1.),vec3(.91,.74,.81),grazing);
      vec3 key=mix(vec3(1.16,1.013,.83),vec3(1.61,.793,.323),grazing);
      vec3 direct=key*max(dot(n,sun),0.)*uAir.x*visibility;
      vec3 daylight=ambient+direct+vec3(.082,.072,.054)*(1.-abs(n.y));
      vec3 skylight=mix(vec3(.033,.04,.056),vec3(.077,.127,.19),hemi);
      vec3 moonlight=skylight+vec3(.18,.24,.31)*max(dot(n,moon),0.)*visibility;
      vec3 light=mix(daylight,moonlight,uNight);
      vec3 diffuse=mix(vec3(.219,.225,.232),vec3(.69,.825,.906),hemi);
      light=mix(light,diffuse*mix(1.-.2*uWeather.y,.13,uNight),cover()*.91);
      vec3 lit=vColor*light;
      if(uGroundDetail>.5 && n.y>.24 && (uGroundDetail<3.5 ||
        (abs(vPos.x)<1.23 && vPos.z>15. && vPos.z<24.2 && vPos.y<.12))){
        float d=distance(vPos,uEye);
        vec2 p=vPos.xz;
        float nearField=1.-smoothstep(8.,28.,d);
        vec4 fine=texture2D(uSoil,p*.49);
        vec4 patch=texture2D(uSoil,mat2(.093,.061,-.061,.093)*p);
        float hollows=texture2D(uSoil,p*.027).a-.5;
        float hummock=(patch.a-.5)*.21+.16*hollows;
        float grain=(fine.g-.5)*.31;
        if(uGroundDetail<1.5){
          float coverGrass=1.-smoothstep(3.5,9.4,vPos.y);
          float strokes=(fine.r-.5)*.56+(patch.r-.5)*.39;
          lit*=1.+(hummock+mix((patch.b-.5)*.67,strokes,coverGrass))*nearField;
          lit*=mix(vec3(1.),vec3(.88,1.,.92),coverGrass*(1.-patch.a));
          lit+=lit*vec3(.14,.05,-.09)*smoothstep(.4,.8,patch.a+.58*hollows)*nearField;
        }else if(uGroundDetail<3.5){
          float chips=(patch.b-.5)*.49+(fine.b-.5)*.46;
          float ripple=sin(24.*p.x+8.*p.y+4.*patch.a+9.*hollows);
          float sand=uGroundDetail>2.5?.038*ripple:.0;
          if(uGroundDetail>2.5 && p.x< -20. && p.y>8. && p.y<19.){
            // The wet edge follows the water, not the straight material seams
            // separating successive rings of the original beach mesh.
            float level=-vPos.y+2.45*hummock+.3*(fine.a-.5);
            vec3 loam=mix(vec3(.288,.344,.153),vec3(.56,.39,.213),smoothstep(.04,.67,level));
            vec3 coral=mix(loam,vec3(.752,.555,.335),smoothstep(.38,1.11,level));
            float edge=smoothstep(8.,10.,p.y)*smoothstep(20.,24.,-p.x);
            lit=mix(lit,coral*light,edge);
            float sheen=smoothstep(1.38,1.87,level+uTide);
            lit+=vec3(.047,.067,.075)*sheen*edge*(1.-.87*uNight);
          }
          if(uGroundDetail<2.5&&abs(p.x)<18.8&&p.y>-9.5&&p.y<16.2&&vPos.y<.061){
            // The outer two strips borrow colour from the bordering meadow. The
            // coarse mask joins the branches. Small irregularities break up the edge.
            float mask=texture2D(uTrail,.5+p*(6./256.)).r;
            float wear=mask+.22*(fine.r-.5)+.30*(fine.a-.5)+.21*(patch.a-.5);
            vec3 sod=vec3(.30,.39,.158)*light;
            vec3 soil=mix(vec3(.635,.495,.288),vec3(.76,.625,.374),smoothstep(.65,1.,wear))*light;
            lit=mix(lit,mix(sod,soil,smoothstep(.53,.94,wear)),nearField);
          }
          lit*=1.+(hummock*.83+grain+chips+sand)*nearField;
        }else lit*=1.+(hummock+grain)*nearField;
        if(uWeather.y>0.){
          float wet=uWeather.y*smoothstep(.58,.95,n.y)*(.68+.32*patch.a);
          float glance=1.-clamp(dot(n,normalize(uEye-vPos)),0.,1.);
          lit*=1.-.29*wet;
          lit+=vec3(.115,.15,.17)*wet*glance*glance*(1.-.82*uNight)*(.75+2.8*hummock);
        }
        if(uGroundDetail>3.5 && abs(vPos.x)<1.23 && vPos.z>15. && vPos.z<24.2 && n.y>.95){
          vec2 grain=vPos.xz*vec2(2.6,146.);
          grain.y+=sin(grain.x*.6+vPos.z*8.)*2.4;
          lit*=1.+(soilNoise(grain)-.5)*.22*(1.-smoothstep(2.,8.,d));
        }
        // The tide leaves a darker strip of wet sand just above the waterline.
        lit*=.69+.31*smoothstep(-1.87,-1.49,vPos.y-uTide+.082*hummock);
      }
      vec3 galleryLight=vec3(.79,.76,.70)+vec3(.25,.22,.18)*max(dot(n,normalize(vec3(-.42,.68,.6))),0.);
      if(uIndoor>.5){
        vec3 roomLight=galleryLight;
        if(uNight>0.){
          float pendants=lamp(vec3(-4.,4.27,-2.72),n,6.5)+lamp(vec3(0.,4.27,-2.72),n,6.5)+lamp(vec3(4.,4.27,-2.72),n,6.5);
          roomLight=mix(galleryLight,vec3(.24,.20,.166)+vec3(3.0,2.05,1.14)*pendants,uNight);
        }
        lit=vColor*roomLight;
      }else if(uNight>0. && abs(vPos.x)<19. && abs(vPos.z)<24.4){
        float porches=lamp(vec3(-13.95,1.65,3.22),n,5.4)+lamp(vec3(1.98,1.68,-7.52),n,5.4)+lamp(vec3(14.04,1.76,3.57),n,5.4);
        porches+=.6*lamp(vec3(2.055,2.036,13.66),n,4.45)+.58*lamp(vec3(3.935,2.101,14.0),n,4.1);
        porches+=.47*lamp(vec3(-1.5,2.57,11.72),n,5.)+.47*lamp(vec3(1.5,2.57,11.72),n,5.);
        lit+=vColor*vec3(2.95,1.66,.63)*porches*uNight;
        lit+=vColor*vec3(.23,.49,.65)*lamp(vec3(3.23,1.2,14.13),n,1.3)*uNight;
        if(vPos.z>13. && abs(vPos.x)<4.){
          float z=vPos.z>20.?23.75:16.1,y=z>20.?.23:.445;
          float dock=lamp(vec3(1.05,y,z),n,2.8)+lamp(vec3(-1.05,y,z),n,2.8);
          lit+=vColor*vec3(1.73,1.06,.43)*dock*uNight;
        }
      }
      if(uIndoor<.5&&uNight>0.&&abs(vPos.x-29.7)<6.5&&abs(vPos.z-4.75)<6.5){
        float lanterns=lamp(vec3(29.7,2.64,4.23),n,4.3);
        lanterns+=.74*(lamp(vec3(28.,2.45,6.70),n,4.)+lamp(vec3(31.4,2.45,6.70),n,4.));
        lit+=vColor*vec3(2.72,1.55,.78)*lanterns*uNight;
      }
      float footShade=max(contact(uBoots,vec2(.56,.44)),contact(uPaws,vec2(.17,.24)));
      if(uIndoor<.5&&n.y>.42&&distance(vPos,uEye)<22.){
        for(int i=0;i<3;i++)footShade=max(footShade,contact(uLocals[i],vec2(.52,.39)));
      }
      lit*=1.-.52*footShade*smoothstep(.42,.92,n.y);
      lit=mix(lit,vColor*1.05,uEmissive);
      if(vDamp>.001){
        // Wet fibres scatter less diffuse light and catch the sky at grazing angles.
        vec3 view=normalize(uEye-vPos);
        float edge=1.-clamp(abs(dot(view,n)),0.,1.);
        float sky=.003+.036*edge*edge+.033*pow(max(0.,dot(reflect(-view,n),sun)),19.)*visibility;
        lit*=1.-vec3(.61,.57,.53)*vDamp;
        lit+=vec3(.79,.92,1.)*sky*vDamp*(1.-.78*uNight);
      }
      if(uFixture>0.){
        // The glass reflects more sky when seen edge-on, while its mullions
        // remain opaque. At dusk the interior starts to show through.
        if(uFixture<.5){
          vec3 view=normalize(uEye-vPos);
          vec3 reflection=reflect(-view,n);
          float edge=1.-abs(dot(n,view));
          vec3 sky=mix(vec3(.115,.213,.179),vec3(.424,.733,.822),smoothstep(-.09,.38,reflection.y));
          sky=mix(sky,vec3(.77,.58,.378),uWeather.w);
          lit=mix(lit,sky,(.22+.45*edge*edge)*(1.-uNight));
          lit+=vec3(.68,.54,.32)*pow(max(0.,dot(reflection,sun)),96.)*(1.-cover())*(1.-uNight);
        }
        lit=mix(lit,vec3(1.,.58,.215)*(.24+.76*uFixture),smoothstep(.06,.94,uNight)*.93);
      }
      // Roll off sunlit sand and pale walls without dimming the middle tones.
      if(uIndoor<.5&&uEmissive<.5){
        float peak=max(lit.r,max(lit.g,lit.b));
        float excess=max(0.,peak-.68);
        lit*=(.68+excess/(1.+3.125*excess))/max(.68,peak);
      }
      vec3 srgb=pow(max(lit,vec3(0.)),vec3(.45455));
      float range=distance(vPos,uEye);
      float fog=(1.-exp(-.008*max(0.,range-7.)))*.64;
      fog=mix(fog,1.,veil(range,vPos.y))*(1.-uIndoor)*(1.-smoothstep(16.,46.,uEye.y));
      gl_FragColor=vec4(mix(srgb,hazeTone(),fog),1.);
    }`;
  const SHADOW_V=BREEZE_V+'attribute vec3 aPos;uniform mat4 uVP;void main(){gl_Position=uVP*vec4(windPosition(aPos,moisture(aPos)),1.);}';
  const ART_V='attribute vec3 aPos;attribute vec2 aUV;varying vec2 vUV;uniform mat4 uVP;void main(){vUV=aUV;gl_Position=uVP*vec4(aPos,1.);gl_Position.z-=.000003*gl_Position.w;}';
  const ART_F='precision mediump float;varying vec2 vUV;uniform sampler2D uImage;uniform vec3 uTint;void main(){gl_FragColor=vec4(texture2D(uImage,vUV).rgb*pow(uTint,vec3(.45455)),1.);}';
  const SHADOW_F='precision highp float;void main(){vec4 p=fract(gl_FragCoord.z*vec4(1.,255.,65025.,16581375.));p-=p.yzww*vec4(1./255.,1./255.,1./255.,0.);gl_FragColor=p;}';
  const SKY_V=`
    attribute vec3 aPos;uniform vec3 uForward,uRight,uUp;varying vec3 vRay;
    void main(){vRay=uForward+uRight*aPos.x+uUp*aPos.y;gl_Position=vec4(aPos.xy,1.,1.);}`;
  const SKY_F=`
    precision highp float;varying vec3 vRay;uniform float uTime,uNight,uPixelAngle;
    ${CLIMATE}
    float hash(vec2 p){vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));h+=dot(h,h.yzx+19.19);return fract((h.x+h.y)*h.z);}
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    void main(){
      vec3 ray=normalize(vRay),sun=${sunGLSL};
      float h=max(ray.y,0.),light=max(dot(sun,ray),0.);
      vec3 horizon=vec3(1.,.887,.708);
      horizon=mix(horizon,vec3(.976,.733,.548),uWeather.w);
      vec3 sky=mix(horizon,vec3(.382,.703,.855),1.-exp(-6.6*h));
      sky=mix(sky,vec3(.12,.43,.73),smoothstep(.05,.88,h));
      vec2 p=ray.xz*2.35/(.144+h)+vec2(uTime*.004-uAir.z,-uAir.z*.3);
      mat2 curl=mat2(1.73,-1.09,1.09,1.73);
      float vapor=.52*noise(p);
      p=curl*p+3.7;vapor+=.254*noise(p);
      p=curl*p;vapor+=.13*noise(p);
      p=curl*p;vapor+=.064*noise(p)+.032*noise(curl*p);
      float depth=vapor+.253*cover();
      float cloud=smoothstep(.524,.633,depth)*smoothstep(.008,.127,h);
      float thickness=smoothstep(.535,.748,vapor);
      vec3 cloudLight=mix(vec3(.993,.968,.903),vec3(.658,.754,.824),thickness);
      cloudLight+=vec3(.16,.111,.058)*(1.-thickness)*pow(light,4.);
      vec3 rainCloud=mix(vec3(.81,.86,.86),vec3(.325,.42,.505),smoothstep(.42,.91,depth));
      cloudLight=mix(cloudLight,rainCloud,cover());
      sky=mix(sky,mix(vec3(.775,.841,.854),vec3(.435,.552,.657),sqrt(h)),cover()*.89);
      sky=mix(sky,cloudLight,cloud*.96);
      float clearBeam=(1.-cover())*uAir.x*(1.-cloud*.88);
      float sunRadius=length(ray-sun);
      float discEdge=1.-smoothstep(.012-uPixelAngle*.6,.012+uPixelAngle*.7,sunRadius);
      sky+=(vec3(.21,.169,.109)*pow(light,14.)+vec3(.45,.375,.214)*exp(-sunRadius*18.)
        +vec3(.88,.81,.71)*discEdge)*clearBeam*(1.-uWeather.w);
      if(uNight>0.){
        vec3 moon=${moonGLSL};
        vec3 night=mix(vec3(.182,.234,.313),vec3(.037,.064,.127),sqrt(h));
        // Longitude wraps at 320 cells, keeping the star pattern fixed while looking around.
        vec2 chart=vec2((atan(ray.z,ray.x)/6.2831853+.5)*320.,(asin(clamp(ray.y,-1.,1.))/3.14159265+.5)*160.);
        vec2 cell=floor(chart),offset=fract(chart)-.5;
        float seed=hash(cell);
        vec2 jitter=vec2(hash(cell+31.),hash(cell+57.))-.5;
        float width=clamp(uPixelAngle*51.,.036,.24);
        float star=(1.-smoothstep(.014,.05+width,length(offset-jitter*.66)))*step(.938,seed)*smoothstep(.06,.38,h);
        night+=vec3(.67,.74,.80)*star*(.48+.45*hash(cell+73.));
        float sep=length(ray-moon),halo=exp(-sep*14.);
        night+=vec3(.12,.15,.19)*halo;
        night=mix(night,vec3(.24,.29,.37)+halo*.14,cloud*.43);
        float disc=1.-smoothstep(.010-uPixelAngle*.4,.010+uPixelAngle*.7,sep);
        night=mix(night,vec3(.94,.93,.84),disc*(1.-cloud*.69));
        night=mix(night,mix(vec3(.161,.214,.282),vec3(.049,.075,.129),sqrt(h))-.045*cloud*smoothstep(.4,.91,depth),cover()*.98);
        sky=mix(sky,night,uNight);
      }
      if(uWeather.w>0.){
        float sunward=max(dot(ray,lowSun()),0.);
        vec3 glow=mix(vec3(.966,.598,.395),vec3(.207,.325,.524),1.-exp(-4.3*h));
        glow=mix(glow,mix(vec3(1.,.715,.453),vec3(.493,.429,.532),smoothstep(.51,.773,depth)),cloud*.84);
        glow+=vec3(.56,.341,.125)*pow(sunward,12.);
        glow+=vec3(.11,.175,.062)*pow(sunward,150.);
        glow+=vec3(.83,.86,.72)*discEdge*(1.-.89*cloud)*smoothstep(-.005,.004,ray.y);
        glow=mix(glow,sky*vec3(1.02,.96,1.),.42*(1.-pow(sunward,2.)));
        sky=mix(sky,glow,uWeather.w*(1.-.38*uNight)*(1.-.91*cover()));
      }
      float mist=uWeather.z*(.42+.54*uAir.y)+.69*uWeather.y;
      sky=mix(sky,hazeTone(),min(1.,mist)*(1.-smoothstep(.025,.69,h)));
      gl_FragColor=vec4(sky,1.);
    }`;
  const WATER_V=`
    attribute vec3 aPos,aNorm;uniform mat4 uVP;
    uniform vec4 uHull;uniform float uSurf,uTide,uTime,uWind;uniform vec2 uSet;
    uniform vec3 uEye;
    varying vec3 vPos,vShore;varying float vBreaking;
    void main(){
      // Depth changes by 28 cm over the final 65 cm of sand.
      float shore=aNorm.x+(uTide+.08)*(65./28.);
      vec2 p=aPos.xz;
      float swell=.071*sin(dot(p,vec2(.23,.42))+uTime*1.17)
                 +.038*sin(dot(p,vec2(-.49,.31))+uTime*1.39);
      float runup=.063*sin(shore*1.23+uTime*1.72+.61*sin(p.x*.71+p.y*.5));
      float liftSea=mix(runup,swell,smoothstep(1.,9.,shore))*(.82+.49*uWind);
      // Leave the contact patch under a boat or board to its own ride animation.
      float clearance=min(distance(p,uEye.xz),distance(p,uHull.xy));
      liftSea*=smoothstep(1.65,4.85,clearance)*(1.-smoothstep(55.,92.,distance(p,uEye.xz)));
      vShore=vec3(shore+liftSea*(65./28.),aNorm.yz);
      vPos=aPos;vPos.y+=uTide+liftSea;vBreaking=0.;
      if(uSet.y>0.){
        vec2 delta=aPos.xz-uHull.xy;
        float along=dot(delta,normalize(vec2(1.,-2.)));
        float crossway=dot(delta,normalize(vec2(2.,1.)));
        float distanceToLip=along-uSet.x+.052*crossway*crossway+.18*sin(2.2*crossway);
        float height=exp(-1.2*distanceToLip*distanceToLip)*uSet.y;
        vBreaking=height*smoothstep(1.6,3.,along)*(1.-smoothstep(4.,8.,abs(crossway)));
        vPos.y+=.32*vBreaking;
      }
      if(uSurf>0.){
        vec2 offset=aPos.xz-uHull.xy;
        float s=dot(offset,normalize(vec2(1.,-2.)));
        float side=dot(offset,normalize(vec2(2.,1.)));
        float lip=s-.32*abs(side)+.86;
        float lift=.43*exp(-.15*lip*lip)-.12*exp(-.14*(s-3.)*(s-3.));
        vPos.y+=uSurf*lift*(1.-smoothstep(8.,16.,length(offset)));
      }
      gl_Position=uVP*vec4(vPos,1.);
    }`;
  // Only silhouettes near the cove enter this low-resolution reflection.
  const MIRROR_V=BREEZE_V+`
    attribute vec3 aPos,aNorm,aColor;
    uniform mat4 uVP; uniform float uNight,uTide; uniform vec3 uSun;
    varying vec3 vTint;
    varying float vHeight;
    void main(){
      vec3 p=windPosition(aPos,moisture(aPos));
      vHeight=p.y+1.85-uTide;
      p.y=-1.85+uTide-vHeight;
      float light=max(dot(aNorm,${sunGLSL}),0.);
      vTint=sqrt(max(aColor,vec3(0.)))*mix(vec3(.71+.33*light),vec3(.225,.332,.476),uNight);
      gl_Position=uVP*vec4(p,1.);
    }`;
  const MIRROR_F=`
    precision mediump float; varying vec3 vTint; varying float vHeight;
    void main(){if(vHeight<-.005)discard;gl_FragColor=vec4(vTint,1.);}`;
  const WATER_AIR=`
    ${CLIMATE}
    vec3 surfaceLight(vec3 base,vec3 normal,vec3 view,float fresnel){
      float range=distance(uEye,vPos);
      float dusk=uWeather.w*(1.-cover());
      if(dusk>0.){
        float track=pow(max(0.,dot(reflect(-view,normal),lowSun())),47.);
        base=mix(base,base*vec3(1.,.73,.675)+vec3(.375,.181,.103)*fresnel+vec3(.825,.482,.201)*track,dusk);
      }
      float gray=dot(base,vec3(.23,.62,.15));
      base=mix(base,mix(base,gray*vec3(.75,.91,1.),.59)*(.90-.12*uWeather.y),cover());
      // Isolated impacts break up nearby reflections. No texture or particle allocation.
      if(uWeather.y>0. && range<12.){
        vec2 cell=vPos.xz*1.95;
        vec3 h=fract(floor(cell).xyx*vec3(.1031,.103,.0973));
        h+=dot(h,h.yzx+33.33);
        h=fract((h.xxy+h.yzz)*h.zyx);
        float age=fract(h.z+uTime*1.85);
        float ring=length(fract(cell)-.5-(h.xy-.5)*.4)-.285*age;
        float fade=(1.-smoothstep(6.,12.,range))*(1.-age)*(1.-.68*uNight);
        base+=.19*uWeather.y*fade*(1.-smoothstep(.005,.045,abs(ring)));
      }
      return mix(base,hazeTone(),veil(range,vPos.y)*(1.-smoothstep(16.,46.,uEye.y)));
    }`;
  const WATER_F=`
    precision highp float; varying vec3 vPos; uniform float uTime,uNight;uniform vec3 uEye;
    ${WATER_AIR}
    uniform vec4 uHull;
    uniform sampler2D uReflection,uWaves;
    uniform vec2 uScreen;
    uniform float uReflect,uWind,uSurf,uBoat;
    varying vec3 vShore;varying float vBreaking;
    void main(){
      vec2 p=vPos.xz;
      float shore=vShore.x;
      float range=distance(uEye,vPos);
      vec3 view=normalize(uEye-vPos),sun=${sunGLSL};
      float t=uTime,nearWater=1.-smoothstep(7.,29.,range);
      // Crossed wave trains drift at different rates. Mip filtering removes
      // subpixel capillary waves rather than leaving sparkle at the horizon.
      vec4 roll=texture2D(uWaves,p*.072+vec2(.016,.027)*t);
      vec4 chop=texture2D(uWaves,mat2(.129,.097,-.097,.129)*p+vec2(-.032,.046)*t);
      vec2 bend=.059*(vec2(roll.a,chop.a)-.5)+.031*(roll.rg-.5);
      vec4 ripple=texture2D(uWaves,p*vec2(.32,.48)+vec2(.055,.078)*t+bend);
      float grain=roll.a+.56*chop.a+.27*ripple.a-.915;
      float swell=dot(p,vec2(.23,.42))+1.17*t;
      float crossWind=dot(p,vec2(-.49,.31))+1.39*t;
      float phase=shore*1.23+t*1.72+.61*sin(p.x*.71+p.y*.5)+.5*grain;
      vec2 rise=mix(.077*cos(phase)*vShore.yz,
        vec2(.016,.03)*cos(swell)+vec2(-.019,.012)*cos(crossWind),smoothstep(1.,9.,shore));
      vec2 slope=rise+.27*(roll.rg-.5)+.21*(chop.gr-.5)+nearWater*.19*(ripple.rg-.5);
      slope*=.78+.62*uWind;
      vec3 normal=normalize(vec3(-slope.x,1.,-slope.y));
      float sky=.026+.974*pow(1.-max(dot(view,normal),0.),4.);
      vec3 reflection=reflect(-view,normal);

      // Sand and rock under the clear shallows tint the water at low angles.
      float depth=shore+2.25*grain+1.25*sin(dot(p,vec2(.13,.09)))+.65*sin(dot(p,vec2(-.07,.29)));
      vec3 water=mix(vec3(.59,.821,.68),vec3(.063,.646,.631),smoothstep(-1.4,5.5,depth));
      water=mix(water,vec3(.038,.313,.452),smoothstep(3.5,22.,depth));
      float shallow=(1.-smoothstep(1.5,7.5,shore))*nearWater;
      float caustic=ripple.b*(.23+.75*chop.a)+.31*chop.b;
      water+=shallow*vec3(.89,.96,.72)*(.16*caustic-.024+.085*grain)*(1.-cover());
      vec3 reflectedSky=mix(vec3(.815,.886,.875),vec3(.294,.611,.74),smoothstep(.015,.78,reflection.y));
      water=mix(water,reflectedSky,.04+.8*sky);
      float facing=max(dot(normal,normalize(view+sun)),0.);
      float sparkle=pow(facing,96.)*.18+pow(facing,730.)*.82;
      float glint=smoothstep(.18,.58,dot(slope,normalize(vec2(.5,.83)))+.125*grain);
      water+=vec3(1.,.96,.795)*sparkle*(1.-cover())*smoothstep(.0,.19,sun.y);
      water+=.06*grain+.105*glint*nearWater;
      float crest=2.15*(chop.a+ripple.a-1.);

      // Disturbed water widens behind the bow, then settles as the boat slows.
      vec2 rel=p-uHull.xy;
      vec2 forward=vec2(-sin(uHull.z),-cos(uHull.z));
      float aft=2.25-dot(rel,forward);
      float beam=abs(dot(rel,vec2(-forward.y,forward.x)));
      float wake=abs(beam-.40-.39*aft+.10*crest);
      float foam=(1.-smoothstep(.025,.19+.04*max(aft,0.),wake))*smoothstep(0.,.8,aft)*(1.-smoothstep(2.,9.,aft));

      // A rolling lip followed by a lace of draining foam. The sign of
      // phase makes crests advance onto the sand on every side of the island.
      float runup=shore-.19+.17*sin(phase)-.4*grain;
      float wash=1.-smoothstep(.07,.84+uWind*.24,abs(runup));
      float lip=smoothstep(.57,.99,sin(phase+1.16*grain));
      float strand=smoothstep(.24,.86,ripple.a+.26*chop.b-.18*roll.a);
      float swash=wash*(.36+.45*strand+.22*caustic);
      swash+=lip*(1.-smoothstep(.36,4.4,shore))*(.16+.65*strand)*(.64+.49*uWind);
      swash*=1.-smoothstep(21.,52.,range)*.63;
      float fog=smoothstep(60.,188.,range)*.69;
      vec3 daylight=mix(water,vec3(.67,.82,.83),fog);
      if(uNight>0.){
        vec3 moon=${moonGLSL};
        vec3 night=mix(vec3(.12,.25,.27),vec3(.057,.13,.194),smoothstep(0.,23.,depth));
        float glitter=pow(max(dot(normal,normalize(view+moon)),0.),115.);
        night=mix(night,vec3(.19,.24,.31),sky*.62)+vec3(.48,.50,.49)*glitter;
        daylight=mix(daylight,mix(night,vec3(.161,.215,.293),fog),uNight);
      }
      if(uReflect>0.){
        vec2 screen=gl_FragCoord.xy/uScreen;
        vec2 distortion=vec2(.045,.14)*slope*nearWater;
        vec4 coast=texture2D(uReflection,screen+distortion);
        float weight=uReflect*(.34+.41*sky);
        daylight=daylight*(1.-coast.a*weight)+coast.rgb*weight*vec3(.85,.97,.995);
        float underPier=(1.-smoothstep(1.02,1.66,abs(p.x-.34)))*(1.-smoothstep(24.05,24.83,p.y));
        daylight*=1.-.38*underPier;
        if(uNight>0.){
          vec2 offset=vec2(abs(p.x)-1.05,p.y-23.75)+distortion*9.;
          daylight+=vec3(.72,.41,.16)*uNight*exp(-2.2*dot(offset,offset))*(.65+.24*crest);
        }
      }
      float froth=foam*uHull.w*clamp(.60+.23*crest,0.,1.)+.91*swash;
      // Contact shadow and a broken rim of foam at the stationary hull.
      if(uBoat>.5&&abs(aft-2.25)<3.&&beam<1.8){
        float edge=beam-.68+.48*(1.-smoothstep(.04,1.77,aft))+.07*smoothstep(2.8,4.1,aft);
        float keel=smoothstep(-.11,.18,aft)*(1.-smoothstep(4.12,4.45,aft));
        daylight*=1.-.32*keel*(1.-smoothstep(.0,.91,edge));
        float line=abs(edge+.055*crest);
        froth+=keel*(1.-smoothstep(.015,.15,line))*(.11+.46*strand);
      }
      froth+=smoothstep(.2,.81,vBreaking+.13*crest)*(.68+.17*crest);
      if(uSurf>0.){
        float s=dot(rel,normalize(vec2(1.,-2.)));
        float trailFoam=1.-smoothstep(.18,1.35,abs(s-.32*beam+.42+.33*crest+.24*sin(beam*2.)));
        froth+=trailFoam*uSurf*(.74+.21*crest)*uHull.w*(1.-smoothstep(5.,12.,length(rel)));
      }
      vec3 surface=mix(daylight,mix(vec3(.905,.99,.96),vec3(.36,.48,.6),uNight),min(froth,1.));
      gl_FragColor=vec4(surfaceLight(surface,normal,view,sky),1.);
    }`;
  const LAKE_V=`
    attribute vec3 aPos,aColor;uniform mat4 uVP,uLight;
    varying vec3 vPos,vColor,vShadow;
    void main(){
      vPos=aPos;vColor=aColor;vec4 p=vec4(aPos,1.);
      vShadow=(uLight*p).xyz*.5+.5;gl_Position=uVP*p;
    }`;
  const LAKE_F=`
    precision highp float;varying vec3 vPos,vColor,vShadow;
    uniform vec3 uEye;uniform float uTime,uHaveShadow,uNight,uShadowSize;uniform sampler2D uShadow;
    ${WATER_AIR}
    float lakeVisibility(vec2 uv,float reference){
      return step(reference,dot(texture2D(uShadow,uv),vec4(1.,1./255.,1./65025.,1./16581375.)));
    }
    void main(){
      vec2 p=vPos.xz;
      float a=dot(p,vec2(4.2,6.8))-.86*uTime;
      float b=dot(p,vec2(-8.1,4.9))+.62*uTime+.54*sin(a*.47);
      float c=dot(p,vec2(14.1,10.6))-1.18*uTime+.57*sin(b*.65);
      vec2 slope=vec2(.026,.052)*cos(a)+vec2(-.029,.022)*cos(b)+vec2(.021,.013)*cos(c);
      vec3 normal=normalize(vec3(-slope.x,1.,-slope.y)),view=normalize(uEye-vPos);
      vec3 reflected=reflect(-view,normal);
      float fresnel=.025+.975*pow(1.-max(dot(normal,view),0.),5.);
      vec3 sky=mix(vec3(.80,.85,.81),vec3(.34,.62,.76),smoothstep(.01,.86,reflected.y));
      vec3 pigment=pow(vColor,vec3(.45455));
      vec3 body=pigment*vec3(.79,.89,.89);
      float sheen=dot(slope,vec2(.7,.8))*(1.-smoothstep(18.,48.,distance(vPos,uEye)));
      vec3 color=mix(body,sky,.12+.79*fresnel)+sheen*vec3(.34,.42,.40);
      if(uNight>0.){
        vec3 darkSky=mix(vec3(.18,.23,.31),vec3(.057,.093,.157),smoothstep(.01,.9,reflected.y));
        vec3 night=mix(pigment*vec3(.17,.25,.30),darkSky,.20+.76*fresnel);
        float moonGlint=pow(max(dot(normal,normalize(view+${moonGLSL})),0.),160.);
        color=mix(color,night+sheen*.2+vec3(.47,.50,.5)*moonGlint,uNight);
      }
      if(uHaveShadow>.5){
        vec2 pixel=vShadow.xy*uShadowSize-.5,uv=(floor(pixel)+.5)/uShadowSize,f=fract(pixel);
        float ref=vShadow.z-.0022;
        vec2 texel=vec2(1./uShadowSize,0.);
        float nearRow=mix(lakeVisibility(uv,ref),lakeVisibility(uv+texel.xy,ref),f.x);
        float farRow=mix(lakeVisibility(uv+texel.yx,ref),lakeVisibility(uv+texel.xx,ref),f.x);
        color*=mix(.86,1.,mix(nearRow,farRow,f.y));
      }
      gl_FragColor=vec4(surfaceLight(color,normal,view,fresnel),1.);
    }`;
  // A tiling volume of world-space line segments. Depth testing lets the island
  // occlude distant drops, and soft edges hide the volume as the player moves.
  const RAIN_V=`
    attribute vec3 aPos,aNorm;
    uniform mat4 uVP;uniform vec3 uEye,uDrift;uniform vec2 uRain;
    uniform vec4 uRoofs;
    varying lowp float alpha;
    // Looking in from outside, open walls must not reveal rain beneath the roof.
    bool underCover(vec3 p){
      vec2 home=abs(p.xz-uRoofs.xy);
      if(home.x<2.96 && home.y<2.52 && p.y<4.54-.548*home.x)return true;
      vec2 porch=abs(mat2(.984,-.179,.179,.984)*(p.xz-uRoofs.zw));
      if(porch.x<1.69 && porch.y<1.19 && p.y<2.52)return true;
      if(abs(p.x)<2.9 && abs(p.z+37.)<1.76 && p.y<4.43-.465*abs(p.x))return true;
      if(abs(p.x+13.)<1.2 && abs(p.z-3.51)<.42 && p.y<2.33)return true;
      return abs(p.x-1.)<1.06 && abs(p.z+7.35)<.31 && p.y<2.48;
    }
    void main(){
      vec3 drop=mod(aPos*16.+uDrift*vec3(1.,aNorm.y,1.)-uEye+8.,16.)-8.;
      float range=length(drop);
      float visible=smoothstep(.85,2.5,range)*(1.-smoothstep(6.,8.,range));
      if(underCover(uEye+drop))visible=0.;
      alpha=uRain.x*aNorm.z*visible*(.38+.62*aNorm.x);
      vec3 streak=vec3(.047*uRain.y,-.024*aNorm.y,.018)*(aNorm.x-.5);
      gl_Position=uVP*vec4(uEye+drop+streak,1.);
    }`;
  const RAIN_F=`
    precision mediump float;varying lowp float alpha;
    void main(){gl_FragColor=vec4(.82,.926,.98,alpha);}`;
  function shower(){
    const drops=new Float32Array(2400*2*9);
    let seed=83;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<drops.length;i+=18){
      const x=random(),y=random(),z=random(),speed=7+Math.floor(4*random()),opacity=.24+.34*random();
      for(let k=0;k<=1;k++)drops.set([x,y,z,k,speed,opacity],i+9*k);
    }
    return drops;
  }
  function compile(gl,vShader,fShader,names,programs){
    const program=gl.createProgram();
    for(const [type,src] of [[gl.VERTEX_SHADER,vShader],[gl.FRAGMENT_SHADER,fShader]]){
      const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
      if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh)||'Shader kompilasi gagal.');
      gl.attachShader(program,sh);gl.deleteShader(sh);
    }
    gl.bindAttribLocation(program,0,'aPos');gl.bindAttribLocation(program,1,vShader===ART_V?'aUV':'aNorm');gl.bindAttribLocation(program,2,'aColor');
    if(vShader===MAIN_V)gl.bindAttribLocation(program,3,'aFlex');
    if(vShader.startsWith(BREEZE_V)){
      gl.bindAttribLocation(program,4,'aPalm');gl.bindAttribLocation(program,5,'aLinen');
      names+=' uGust uDampLow uDampHigh';
    }
    gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program)||'Program WebGL gagal.');
    programs.push(program);
    return {program,...Object.fromEntries(names.split(' ').map(n=>[n,gl.getUniformLocation(program,n)]))};
  }
  const stops={app:[-13,4.6],web:[1,-6.4],data:[13,4.6]};
  const backdrops={app:[.85,.79,.67],web:[.75,.81,.79],data:[.76,.81,.82]};
  const palette={
    app:'#ffbd4f',web:'#cf95ff',data:'#5ae4cf',skin:'#bd7951',skinLight:'#d99264',hair:'#3d302e',
    pants:'#304454',boot:'#413a3b',jacket:'#f48d43',jacketLight:'#ffd180',hat:'#f3b15d',
    band:'#92553c',bag:'#3e7270',pocket:'#66a396',collar:'#f6e3b9',eye:'#272524',shadow:'#6c7c65'
  };
  const sortedColors=Object.fromEntries(Object.entries(palette).map(([key,hex])=>[key,linear(hex)]));
  function createContext(canvas){
    return canvas.getContext('webgl',{alpha:false,antialias:true,powerPreference:'high-performance',depth:true});
  }
  // The two original canvas awnings sat at head height once the masonry
  // landings connected the gallery steps. Lift the canvas and its supports
  // in the shared world buffer, so the picking rays see them at the same height.
  function adjustAwning(name,material,block){
    let rise=0;
    if(name==='Aplikasi/Coral-roof pavilion'){
      if(/^Pigmen · (ca775f|efcc9f)/.test(material))rise=.225;
      if(/^Pigmen · 9e7a5b/.test(material))rise=.115;
    }
    if(name==='Website/Indigo workshop'&&/^Pigmen · (a395bb|d4bfd0)/.test(material))rise=.105;
    if(rise)for(let i=1;i<block.length;i+=9)if(block[i]>2)block[i]+=rise;
  }
  // The same planted feet and eye pivots as the bench animation. During a
  // demonstration only the chosen cue moves, so an idle blink never counts.
  function catGamePose(root,cue,amount,time,calm,rig,joint){
    const u=Number.isFinite(amount)?Math.max(0,Math.min(1,amount)):0;
    const paw=cue==='paw'?u:0,tilt=cue==='tilt'?u:0,blink=cue==='blink'?u:0;
    const breath=calm?0:.001*Math.sin(time*2.4);
    const pose=rig(root,{
      x:0,y:0,z:0,heading:0,jump:0,gait:0,stride:0,
      lift:-.003+breath-.01*paw,lean:-.068*paw,
      nod:-.09+.29*blink-.08*paw,roll:-.52*tilt+.07*paw,blink,
      balance:.12+.19*paw,sweep:.28*tilt+(calm?0:.12*Math.sin(time*1.9))
    });
    if(paw){
      // Reach slightly out to the side so the toes clear the muzzle.
      const pivot=[.052,.220,.106];
      const raised=joint(pose['Cat/Leg.FR'],pivot,[1,0,0],-1.2*paw);
      pose['Cat/Leg.FR']=joint(raised,pivot,[0,0,1],.32*paw);
    }
    return pose;
  }
  function catGameFrame(cat,floor,aspect,clear,rect){
    const heading=cat.heading||0;
    const tangent=Math.max(.265/(rect?.height||1),.289/(aspect*(rect?.width||1)));
    let frame;
    // Face the camera from a slight angle, with the raised paw in profile.
    // Try the opposite side of the path when a bench or a leaf is in front.
    for(const angle of [0,.62,-.7,1.14,-1.14,2.2,-2.2,Math.PI]){
      const turn=heading+angle;
      const target=[cat.x+.09*Math.sin(turn),floor+.183,cat.z+.09*Math.cos(turn)];
      const eye=[target[0]+Math.sin(turn-.38),floor+.322,target[2]+Math.cos(turn-.38)];
      const candidate={eye,target,tangent,turn};
      frame??=candidate;
      if(clear(eye,target))return candidate;
    }
    return frame;
  }
  function mount(canvas,{asset,extras={},gl=createContext(canvas),onPick=()=>{},onStep=()=>{},onOrbit=()=>{},onError=()=>{},onLook=()=>{}}={}){
    if(!gl){const msg='WebGL tidak tersedia di browser ini.';onError(msg);throw Error(msg)}
    const artworks={world:[]};
    const mechanismNames={gate:'Mekanisme/Pintu subak',flow:'Mekanisme/Aliran subak',boat:'Mekanisme/Jukung danau'};
    const fixtures={};
    // Keep the actual Blender glass and lampshades. Mullions, door frames and the brass shades stay opaque.
    function takeFixture(id,name,material,block,destination=fixtures){
      const pigment=material?.match(/Pigmen · ([a-f0-9]{6})/i)?.[1];
      let type;
      if(name==='Street furniture/Glass lamp shades'&&pigment==='f3d89a')type='lamp';
      if(name==='Aktivitas/Suar · menara dan lensa'&&['f1c768','ffe9a3'].includes(pigment))type='lamp';
      if(name==='Furnishings/Pendant lamps'&&pigment==='fff1d2')type='lamp';
      if((name.startsWith('Aplikasi/')||name.startsWith('Website/'))&&pigment==='77a6a3')type='window';
      if(name.startsWith('Data/')&&pigment==='5a8082')type='window';
      if(!type)return false;
      (destination[id+':'+type] ||= []).push(block);
      return true;
    }
    const buildings={},lakeParts=[],mechanisms=new Set(Object.values(mechanismNames));
    const lakePigments=new Set(['Pigmen · 8eb4a1','Pigmen · 709e94']);
    const surfaces=[[],[],[]],patches=[],foliage=[];
    const palmParts=[];
    const terrain=parseGLB(asset,artworks.world,buildings,(name,material,block)=>{
      if(IslandWind.isPalm(name,material)){palmParts.push({name,mat:material,block});return true}
      adjustAwning(name,material,block);
      const kind=IslandEcology.surface(name);
      if(kind){surfaces[kind-1].push(block);return true}
      if(extras.pier&&name==='Harbour/South landing')return true;
      // Static Blender foam would hover above the sea when the tide recedes.
      if(name==='Pulau/Laut · pecah ombak')return true;
      if(name==='Pulau/Aliran subak dan sungai'){lakeParts.push(block);return true}
      if(name==='Street furniture/Benches')return true;
      if(name==='Pulau/Danau · tepi kaldera'&&lakePigments.has(material?.replace(/\.\d+$/,''))){
        lakeParts.push(block);return true;
      }
      return mechanisms.has(name)||takeFixture('world',name,material,block);
    }),basis=identity();
    // The new ramp is modelled in world space. Include it in the static shadow pass.
    if(extras.pier)delete buildings['Harbour/South landing'];
    delete buildings['Street furniture/Benches'];
    delete buildings['Pulau/Laut · pecah ombak'];
    const staticParts=[terrain];
    const suspended=/^Awan\/(Kain|Nada\d)$/;
    for(const id of ['pier','coast','summit','pavilions'])if(extras[id]){
      staticParts.push(parseGLB(extras[id],artworks.world,buildings,(name,material,block)=>{
        if(id==='pavilions')return takeFixture('world',name,material,block);
        if(suspended.test(name))return true;
        if(!name.startsWith('Beacon '))return false;
        (fixtures['world:lamp'] ||= []).push(block);return true;
      }));
    }
    const mirrorParts=staticParts.slice(1,extras.pavilions?-1:undefined);
    if(!extras.pavilions){
      const blocks=landingBlocks();
      staticParts.push(...blocks);
      ['Aplikasi','Website','Data'].forEach((prefix,i)=>{buildings[prefix+'/Serambi']=[blocks[i]]});
    }
    const worldVertices=combine(staticParts);
    for(const [name,parts] of Object.entries(buildings)){
      if(/^(Harbour\/Coral|Pulau\/Pantai|Pulau\/Gerbang)/.test(name))mirrorParts.push(...parts);
    }
    // The central sandy paths sit several centimetres above the meadow.
    // Sample their actual top faces so small paws and toys land on the visible surface.
    const paths=new Map(),pathKey=(x,z)=>Math.floor(x/2)+128*Math.floor(z/2);
    const ridge='Pulau/Daratan · lereng dan punggungan';
    for(const name of [ridge,'Awan/Tapak','Landscape/Sand walking trails','Pulau/Sawah · petak berundak'])
    for(const v of buildings[name]||[])for(let i=0;i<v.length;i+=27){
      if(v[i+4]<(name===ridge||name==='Awan/Tapak'?.02:.85))continue;
      const ax=v[i],az=v[i+2],bx=v[i+9],bz=v[i+11],cx=v[i+18],cz=v[i+20];
      if(name===ridge&&(Math.min(ax,bx,cx)>1||Math.max(ax,bx,cx)<-27||Math.min(az,bz,cz)>-19||Math.max(az,bz,cz)<-41))continue;
      const dx=bx-ax,dz=bz-az,ex=cx-ax,ez=cz-az,det=dx*ez-dz*ex;
      if(Math.abs(det)<1e-8)continue;
      const face={terrain:name===ridge,ax,az,dx,dz,ex,ez,det,y:v[i+1],y1:v[i+10]-v[i+1],y2:v[i+19]-v[i+1]};
      for(let z=Math.floor(Math.min(az,bz,cz)/2);z<=Math.floor(Math.max(az,bz,cz)/2);z++)
        for(let x=Math.floor(Math.min(ax,bx,cx)/2);x<=Math.floor(Math.max(ax,bx,cx)/2);x++){
          const key=x+128*z;if(!paths.has(key))paths.set(key,[]);paths.get(key).push(face);
        }
    }
    function footing(x,z){
      let y=window.IslandPlay?.groundHeight(x,z)||0;
      if(x>=-36.3&&x<=-24.2&&z>9&&z<16.5)y=strand.sample(x,z)?.y??y;
      const local=paths.get(pathKey(x,z));
      if(local)for(const f of local){
        const px=x-f.ax,pz=z-f.az,u=(px*f.ez-pz*f.ex)/f.det,v=(f.dx*pz-f.dz*px)/f.det;
        if(u<0||v<0||u+v>1)continue;
        const height=f.y+u*f.y1+v*f.y2;
        if(f.terrain){
          // Ease into the exact Blender terrain around the ridge, then layer the path on top.
          const weight=Math.max(0,Math.min(1,(x+27)/2,(1-x)/2,(-19-z)/2,(z+41)/2));
          y+=(height-y)*weight;
        }else y=Math.max(y,height);
      }
      return y;
    }
    const selections={island:[],app:[],web:[],data:[]};
    for(const [prefix,id] of [['Aplikasi/','app'],['Website/','web'],['Data/','data']]){
      for(const [name,blocks] of Object.entries(buildings)){
        if(name.startsWith(prefix))selections.island.push({kind:'door',id,blocks});
      }
    }
    for(const [name,blocks] of Object.entries(buildings)){
      const stop=/^Awan\/(Vane|Kain)/.test(name)?'angin':/^Awan\/(Bamboo|Nada)/.test(name)?'bambu':name==='Awan/Compass'?'arah':null;
      if(stop)selections.island.push({kind:'summit',id:stop,blocks});
      const activity=/^Aktivitas\/(Suar|Pancing|Seduh|Rute|Bintang|Koneksi)/i.exec(name);
      if(activity)selections.island.push({kind:'activity',id:activity[1].toLowerCase(),blocks});
      if(name==='Galeri/Meja spesimen dan baki')selections.island.push({kind:'sample',blocks});
      const landmark={
        'Subak/Saluran tanah dan pasangan batu':'subak',
        'Mekanisme/Pintu subak':'subak',
        'Mekanisme/Jukung danau':'danau',
        'Punggungan/Patok ukur dan penunjuk azimut':'punggung'
      }[name];
      if(landmark)selections.island.push({kind:'landmark',id:landmark,blocks});
    }
    const shelf=shoreShelf(surfaces[2]);
    surfaces[2].push(shelf.apron);
    fitOutlets(buildings['Pulau/Aliran subak dan sungai']||[],surfaces[2]);
    const vertices={
      world:worldVertices,reflection:combine(mirrorParts),box:box(),ring:annulus(),
      round:lathe([[0,-.5],[.30,-.46],[.46,-.29],[.50,0],[.47,.28],[.33,.44],[0,.50]],12),
      barrel:lathe([[0,-.5],[.45,-.5],[.5,-.41],[.5,.38],[.43,.5],[0,.5]],12),
      gem:lathe([[0,-.55],[.42,-.04],[.37,.24],[0,.52]],6),
      sea:seaMesh(false,shelf.edges),sky:mesh(tri=>tri([-1,-1,0],[3,-1,0],[-1,3,0]))
    };
    const palmData=IslandWind.palms(palmParts);
    vertices.palms=combine(palmParts.map(p=>p.block));
    const strand=IslandStrand.create(surfaces[2],vertices.sea);
    function combine(parts){
      const result=new Float32Array(parts.reduce((n,p)=>n+p.length,0));
      let offset=0;
      for(const part of parts){result.set(part,offset);offset+=part.length}
      return result;
    }
    const landscape=['meadow','trails','shore'];
    landscape.forEach((name,i)=>{vertices[name]=combine(surfaces[i])});
    const swaying=[];
    for(const [name,parts] of Object.entries(buildings)){
      if(!suspended.test(name))continue;
      const mesh=vertices[name]=combine(parts);
      let i=0;
      for(let j=9;j<mesh.length;j+=9)if(mesh[j+1]>mesh[i+1])i=j;
      const pivot=[mesh[i],mesh[i+1],mesh[i+2]];
      const cloth=name==='Awan/Kain';
      if(cloth)pivot[1]-=.18;
      swaying.push({name,pivot,cloth,index:cloth?0:Number(name.at(-1))});
    }
    for(const name of mechanisms)if(buildings[name])vertices[name]=combine(buildings[name]);
    if(lakeParts.length)vertices.lake=combine(lakeParts);
    const rigs={};
    for(const [name,blocks] of Object.entries(fixtures))vertices[name]=combine(blocks);
    // Ground-level rays can meet a hillside above the horizon. Use the visible
    // Blender surface for the depth test, including trees in front of a building.
    const actionable=new Set(selections.island.map(s=>s.blocks));
    for(const blocks of Object.values(buildings)){
      if(!actionable.has(blocks))selections.island.push({kind:null,blocks});
    }
    function boundedBlocks(blocks){
      return blocks.map(vertices=>{
        const lower=[Infinity,Infinity,Infinity],upper=[-Infinity,-Infinity,-Infinity];
        for(let i=0;i<vertices.length;i+=9)for(let k=0;k<3;k++){
          lower[k]=Math.min(lower[k],vertices[i+k]);upper[k]=Math.max(upper[k],vertices[i+k]);
        }
        return {vertices,lower,upper};
      });
    }
    for(const candidate of selections.island)candidate.blocks=boundedBlocks(candidate.blocks);
    let brewer=null,duetMeshes=null,reefObstacles=[];
    let buffers=new Map(),programs=[],main,art,shadow,water,sky,lake,shadowTex,shadowDepth,shadowFbo,haveShadow=false,lost=false,disposed=false;
    function hasModel(id){return Object.hasOwn(artworks,id)}
    const porch=trs([2.94,.006,13.66],rotation([0,1,0],-.18));
    const [rackX,rackZ]=globalThis.ISLAND_MAP.beach.rack;
    const rack=trs([rackX,0,rackZ]);
    const [homeX,homeZ]=globalThis.ISLAND_MAP.home.center;
    const home=trs([homeX,0,homeZ]);
    // Home prints load only when the player is near the wall. Each sheet has
    // an independent texture and can be removed while its JPEG is decoding.
    artworks.album=IslandHomeGallery.slots.map(slot=>({slot,tint:[1,1,1]}));
    function setAlbum(sources){
      if(disposed)return;
      artworks.album.forEach((print,i)=>{
        if(print.source===sources[i])return;
        releaseArtwork(print);
        print.source=sources[i];print.failed=false;
      });
    }
    function decodePrint(print){
      const image=new Image(),url=typeof print.source==='string'?null:URL.createObjectURL(print.source);
      print.pending={image,url};
      image.onload=image.onerror=()=>{
        if(url)URL.revokeObjectURL(url);
        print.pending=null;
        if(!image.naturalWidth||!image.naturalHeight){print.failed=true;return}
        const {x,y,z}=print.slot,ratio=image.naturalWidth/image.naturalHeight;
        const [w,h]=IslandHomeGallery.fit(print.slot,ratio);
        const paper=(u,v)=>[homeX+x+w*(u-.5),y+h*(.5-v),homeZ+z,u,v];
        print.vertices=new Float32Array([paper(0,1),paper(1,1),paper(1,0),
          paper(0,1),paper(1,0),paper(0,0)].flat());
        // Use a small print for the wall, keeping the original for downloads.
        const scale=Math.min(1,800*Math.max(w,h)/Math.max(image.naturalWidth,image.naturalHeight));
        if(scale===1){print.image=image;return}
        const sheet=document.createElement('canvas');
        sheet.width=Math.max(1,Math.round(image.naturalWidth*scale));
        sheet.height=Math.max(1,Math.round(image.naturalHeight*scale));
        sheet.getContext('2d').drawImage(image,0,0,sheet.width,sheet.height);
        print.image=sheet;
      };
      image.src=url||print.source;
    }
    function drawAlbum(){
      const near=Math.hypot(eye[0]-homeX,eye[2]-homeZ)<10;
      if(!near){
        for(const p of artworks.album)if(p.image||p.pending)releaseArtwork(p);
        return;
      }
      if(!inFrame(homeX-.5,2,homeZ-1.67,1.65))return;
      let visible=false;
      for(const p of artworks.album){
        if(!p.source||!buffers.has('home:'+p.slot.id)||!state.keepsakes.includes(p.slot.id))continue;
        if(p.image){p.tint.fill(1-.58*night);visible=true}
        else if(!p.pending&&!p.failed)decodePrint(p);
      }
      if(visible)drawArtwork('album');
    }
    const seats=ISLAND_MAP.benches.map(b=>({...b,root:trs([b.x,footing(b.x,b.z),b.z],
      rotation([0,1,0],b.face<0?Math.PI:0))}));
    const kit={surf:'Board',snorkel:'Mask'};
    const wardrobe=globalThis.IslandAppearance?.create(linear);
    const fabricMasks=new WeakMap();
    function installModel(id,source){
      if(disposed||hasModel(id))return;
      const room=Object.hasOwn(selections,id),rigged=id==='cat'||id==='player'||id==='residents';
      const marine=id==='reef'||id==='watersports'||id==='rare';
      const groups=rigged||room||marine||id==='botany'||id==='beach'||id==='home'||id==='drippy'||id==='map-table'?{}:null;
      const prints=[],lights={},meshes={};
      const terraceParts={};
      const splitTerrace=(name,mat,block)=>{
        const key=/^(Pour|Screen|Sleeve|Lift|Head|Eyes|Glow) /.exec(name)?.[1];
        if(!key)return false;
        (terraceParts[key]??=[]).push(block);return true;
      };
      function splitEyes(name,material,block){
        if(name.includes('Head')&&/(634838|99a56c|453c2f|ede8ce)/.test(material)){
          groups[name].pop();(groups['Cat/Eyes']??=[]).push(block);
        }
      }
      const separate=id==='residents'?IslandGestures.split(groups):id==='cat'?splitEyes:room?(name,mat,block)=>takeFixture(id,name,mat,block,lights):id==='terrace'?splitTerrace:wardrobe?.track(id);
      // Preserve the fabric boundaries in meshes shared by sleeves and skin,
      // even after the wardrobe repaints them or a WebGL context is restored.
      const fabrics=id==='player'?new Map():null;
      const combined=parseGLB(source,prints,groups,!fabrics?separate:(name,mat,block)=>{
        if(name==='Explorer/Kemeja linen'||name.startsWith('Explorer/Arm.'))fabrics.set(block,IslandDamp.material(name,mat));
        return separate?.(name,mat,block);
      });
      if(id==='terrace'){
        // Pick the kiosk at the same placement as the rendered terrace.
        const surface=combined.slice();
        for(let i=0;i<surface.length;i+=9){
          const [x,y,z]=transform(porch,surface[i],surface[i+1],surface[i+2],1);
          surface[i]=x;surface[i+1]=y;surface[i+2]=z;
        }
        selections.island.push({kind:'terrace',blocks:boundedBlocks([surface])});
      }
      for(const [key,parts] of Object.entries(terraceParts))meshes['terrace:'+key]=combine(parts);
      if(id==='botany'){
        const positions=IslandEcology.plantings(IslandEcology.ground(buildings));
        foliage.push(...positions.filter(p=>p.name==='Heliconia'||p.name==='BeachShrub'));
        for(const patch of IslandEcology.group(groups,positions)){
          patch.name='garden:'+patches.length;
          patches.push(patch);
          meshes[patch.name]=patch.data;
        }
      }else if(id==='home'){
        for(const [name,parts] of Object.entries(groups)){
          const mesh=meshes['home:'+name]=combine(parts);
          const surface=mesh.slice();
          for(let i=0;i<surface.length;i+=9){surface[i]+=homeX;surface[i+2]+=homeZ}
          selections.island.push({kind:'home',id:name,blocks:boundedBlocks([surface])});
        }
      }else if(id==='beach'){
        for(const [key,name] of Object.entries({rack:'Rack',...kit})){
          const mesh=meshes['beach:'+name]=combine(groups[name]);
          const surface=mesh.slice();
          for(let i=0;i<surface.length;i+=9){surface[i]+=rackX;surface[i+2]+=rackZ}
          selections.island.push({kind:'gear',id:key,blocks:boundedBlocks([surface])});
        }
      }else if(id==='bench'){
        meshes['model:bench']=combined;
        for(const seat of seats){
          const surface=combined.slice();
          for(let i=0;i<surface.length;i+=9){
            surface[i]=seat.x+seat.face*surface[i];
            surface[i+1]+=seat.root[13];
            surface[i+2]=seat.z+seat.face*surface[i+2];
          }
          selections.island.push({kind:'bench',id:seat.id,blocks:boundedBlocks([surface])});
        }
        shadowNight=null;
      }else if(id==='map-table'){
        for(const key of ['Furniture','Chart','West','East']){
          const name='Table/'+key;
          if(!groups[name]?.length)throw Error('Incomplete table: '+key);
          meshes[name]=combine(groups[name]);
        }
        const [x,y,z]=IslandDuet.tableOrigin,surface=meshes['Table/Furniture'].slice();
        for(let i=0;i<surface.length;i+=9){surface[i]+=x;surface[i+1]+=y;surface[i+2]+=z}
        selections.island.push({kind:'activity',id:'rute',blocks:boundedBlocks([surface])});
        shadowNight=null;
      }else if(id==='drippy'){
        for(const name of ['Travel',...DrippyScene.parts.map(key=>'Drippy/'+key)]){
          if(!groups[name]?.length)throw Error('Incomplete Drippy model: '+name);
          meshes[name]=combine(groups[name]);
        }
      }else if(id==='wreck'){
        // Shared world-space geometry for photography, the dive light and the hull.
        meshes['sea:wreck']=combined;
        reefObstacles.push({blocks:boundedBlocks([combined])});
      }else if(marine){
        const floor=[];
        for(const [name,blocks] of Object.entries(groups)){
          if(id==='reef'&&!globalThis.IslandSea.species.includes(name))floor.push(...blocks);
          else meshes['sea:'+name]=combine(blocks);
        }
        if(floor.length){
          meshes['sea:reef']=combine(floor);
          const rocks=Object.entries(groups).filter(([name])=>name.startsWith('reef/')&&!name.includes('Plankton'));
          reefObstacles.push({blocks:boundedBlocks(rocks.flatMap(([,blocks])=>blocks))});
        }
        const needed=id==='reef'?['reef',...globalThis.IslandSea.species]:id==='rare'?['ray','octopus']:['Longboard','Buoy'];
        if(!needed.every(n=>meshes['sea:'+n]))throw Error('Incomplete sea model: '+id);
        if(id==='watersports'){
          // Only the folded pennant changes colour. Preserve its embroidered crest.
          const flag=meshes['sea:NextBuoy']=meshes['sea:Buoy'].slice();
          const amber=linear('#ffb62e');
          for(let i=0;i<flag.length;i+=9){
            if(flag[i]>.04&&flag[i+1]>1.53&&flag[i+1]<2.07&&flag[i+6]<.35)flag.set(amber,i+6);
          }
        }
      }else if(rigged){
        rigs[id]=Object.entries(groups).map(([name,blocks])=>{
          const meshName=id+':'+name;
          const mesh=meshes[meshName]=combine(blocks);
          if(fabrics?.has(blocks[0])){
            const mask=new Int8Array(mesh.length/9);
            let pos=0;
            for(const block of blocks){
              const end=pos+block.length/9;
              mask.fill(fabrics.get(block),pos,end);pos=end;
            }
            fabricMasks.set(mesh,mask);
          }
          return {name,meshName};
        });
      }else meshes['model:'+id]=combined;
      if(room)for(const [name,blocks] of Object.entries(groups)){
        if(!/^(Exhibits|Artwork|Lettering)\//.test(name))continue;
        const item=window.IslandAdventure.exhibitIndex(id,name);
        if(item>=0)selections[id].push({kind:'exhibit',id:item,blocks:boundedBlocks(blocks)});
      }
      for(const [name,blocks] of Object.entries(lights))meshes[name]=combine(blocks);
      if(id==='stroke'||id==='player'){
        for(const [name,verts] of Object.entries(meshes))wardrobe?.paint(name,verts);
      }
      Object.assign(vertices,meshes);artworks[id]=prints;
      if(main&&!lost){
        if(id==='home'||id==='beach')shadowNight=null;
        for(const [name,verts] of Object.entries(meshes))buffers.set(name,makeBuffer(verts));
        // Allocate artwork only while the room is on screen.
      }
    }
    for(const [id,source] of Object.entries(extras))if(source&&id!=='pier'&&id!=='coast'&&id!=='summit'&&id!=='pavilions')installModel(id,source);
    let sunDirection=IslandLife.sunAt(8),solarStep=-1;
    const solarFrustum=ortho(143,128,.1,235);
    const moonEye=moonDirection.map(n=>n*109);moonEye[2]-=9;
    const nightMatrix=multiply(ortho(142,105,.1,220),lookAt(moonEye,[0,0,-9]));
    let lightMatrix=nightMatrix,shadowNight=null,night=nightMode?1:0;
    let state={rest:null,visitor:null,damp:null,tryOn:false,carryingCoffee:false,bimaCoffee:false,turn:0,x:0,y:0,z:8,heading:Math.PI,moving:false,carried:null,done:[],view:'map',orbit:0,
      room:null,focusExhibit:null,cat:null,toys:[],photoTarget:null,gait:0,speed:0,destination:null,greeting:0,petAt:-Infinity,chimeTime:-Infinity,sluiceOpen:false,arrival:null,sea:null,
      gear:null,beachLook:null,transfer:null,world:null,residents:[],keepsakes:[]};
    const tide=()=>state.world?.tide||0;
    let cw=1,ch=1,aspect=1,tangent=.42,eye=[0,34,42],target=[0,0,0],viewProjection=identity();
    let horizontal=[.99,0,-.14],forward=[-.14,-.65,-.74],up=[0,1,0],focusX=0,focusZ=0;
    let distance=null,previousTime=null,lastView=null,photoYaw=0,orbitYaw=.14,lastRoom=null;
    let calm=IslandControls.motion.matches;
    let mapFit={aspect:0,yaw:NaN,distance:0};
    const zoomDistance={map:1,follow:1,walk:1};
    let walkYaw=0,walkPitch=-.065;
    let watchUntil=0,freeLookUntil=0,kneeling=false,kneeBend=0;
    const walkingView=()=>state.view==='walk'&&!state.room&&!state.photoTarget;
    function watchCat(seconds=2.4,kneel=false){
      if(!walkingView())return;
      watchUntil=(previousTime||0)+seconds;
      kneeling=kneel&&!calm;
    }
    function facePoint({x,z,pitch=-.065}){
      if(!Number.isFinite(x)||!Number.isFinite(z)||!Number.isFinite(pitch))return;
      walkYaw=Math.atan2(x-state.x,state.z-z);
      walkPitch=Math.max(-1.25,Math.min(1.2,pitch));
      freeLookUntil=watchUntil=0;kneeling=false;
    }
    function look(deltaYaw,deltaPitch){
      if(!walkingView()||!Number.isFinite(deltaYaw)||!Number.isFinite(deltaPitch))return;
      watchUntil=0;
      freeLookUntil=(previousTime||0)+2;
      walkYaw=(walkYaw+deltaYaw)%TAU;
      walkPitch=Math.max(-1.25,Math.min(1.20,walkPitch+deltaPitch));
    }
    function zoom(factor){
      if(state.room||state.photoTarget||!Number.isFinite(factor)||factor<=0)return;
      if(state.rest){state.rest.zoom=IslandRest.clamp(state.rest.zoom*factor,.72,1.32);return}
      const key=state.view==='walk'?'walk':state.view==='map'?'map':'follow';
      zoomDistance[key]=Math.max(key==='map'?.56:.68,Math.min(1.35,zoomDistance[key]*factor));
    }
    // Local bounds fit the peninsula and bays without padding the view for empty sea.
    const cells=new Map();
    for(const mesh of [worldVertices,vertices.palms,...landscape.map(key=>vertices[key])])for(let i=0;i<mesh.length;i+=9){
      const x=mesh[i],y=mesh[i+1],z=mesh[i+2];
      const key=(Math.floor(x/9)+32)*128+Math.floor(z/9)+32;
      const box=cells.get(key);
      if(!box){cells.set(key,[x,x,y,y,z,z]);continue}
      box[0]=Math.min(box[0],x);box[1]=Math.max(box[1],x);
      box[2]=Math.min(box[2],y);box[3]=Math.max(box[3],y);
      box[4]=Math.min(box[4],z);box[5]=Math.max(box[5],z);
    }
    const bounds=[];
    for(const [x0,x1,y0,y1,z0,z1] of cells.values())
      for(const x of [x0,x1])for(const y of [y0,y1])for(const z of [z0,z1])bounds.push([x,y,z]);
    function mapDistanceFor(yaw,pitch){
      if(aspect===mapFit.aspect&&yaw===mapFit.yaw)return mapFit.distance;
      const sx=Math.sin(yaw),cx=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
      // Constrain each point against the four sides of the perspective frustum.
      // This keeps the pier and outlying rocks in frame for any orbit or viewport.
      const halfW=aspect*tangent*.92,halfH=tangent*.89;
      let fit=1;
      for(const [x,height,depthFromOrigin] of bounds){
        const y=height-.4,z=depthFromOrigin+3;
        const along=x*sx+z*cx,depth=along*cp+y*sp;
        const lateral=x*cx-z*sx,vertical=y*cp-along*sp;
        fit=Math.max(fit,depth+Math.abs(lateral)/halfW,depth+Math.abs(vertical)/halfH);
      }
      mapFit={aspect,yaw,distance:fit};return fit;
    }
    function makeBuffer(glVertices){
      const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,glVertices,gl.STATIC_DRAW);
      const maskData=fabricMasks.get(glVertices);
      const mask=maskData?gl.createBuffer():null;
      if(mask){
        gl.bindBuffer(gl.ARRAY_BUFFER,mask);
        gl.bufferData(gl.ARRAY_BUFFER,maskData,gl.STATIC_DRAW);
      }
      return {buffer:b,count:glVertices.length/9,mask};
    }
    let palmsBound=false,linen=0,gust=IslandWind.sample(0,0,true),gustTime=0;
    const dryBands=new Float32Array(8);
    function breeze(pass){
      gl.uniform4f(pass.uGust,gustTime,gust.x,gust.z,gust.strength);
      const m=state.tryOn||!state.damp?dryBands:state.damp;
      gl.uniform4f(pass.uDampLow,m[0],m[1],m[2],m[3]);
      gl.uniform4f(pass.uDampHigh,m[4],m[5],m[6],m[7]);
    }
    function useMesh(name,lit){
      const palms=name==='palms';
      if(palmsBound!==palms){
        palmsBound=palms;
        if(palms){
          gl.bindBuffer(gl.ARRAY_BUFFER,palmData.buffer);
          gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,3,gl.UNSIGNED_BYTE,true,3,0);
        }else gl.disableVertexAttribArray(4);
      }
      const b=buffers.get(name),cloth=b.mask??(b.cloth??=IslandDamp.cloth(name));
      if(linen!==cloth){
        if(b.mask){
          gl.bindBuffer(gl.ARRAY_BUFFER,b.mask);
          gl.enableVertexAttribArray(5);gl.vertexAttribPointer(5,1,gl.BYTE,false,1,0);
        }else{
          if(typeof linen!=='number')gl.disableVertexAttribArray(5);
          gl.vertexAttrib1f(5,cloth);
        }
        linen=cloth;
      }
      gl.bindBuffer(gl.ARRAY_BUFFER,b.buffer);
      gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,36,0);
      if(lit){gl.enableVertexAttribArray(1);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(1,3,gl.FLOAT,false,36,12);gl.vertexAttribPointer(2,3,gl.FLOAT,false,36,24)}
      else {gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2)}
      return b.count;
    }
    function releaseArtwork(print){
      if(print.pending){
        const {image,url}=print.pending;
        image.onload=image.onerror=null;
        if(url)URL.revokeObjectURL(url);
        print.pending=null;
      }
      if(!lost){
        if(print.texture)gl.deleteTexture(print.texture);
        if(print.buffer)gl.deleteBuffer(print.buffer);
      }
      print.texture=print.buffer=print.image=null;print.uploaded=false;
    }
    function prepareArtwork(print){
      print.texture=gl.createTexture();print.uploaded=false;
      print.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,print.buffer);
      gl.bufferData(gl.ARRAY_BUFFER,print.vertices,gl.STATIC_DRAW);
      if(print.image||print.pending||!print.blob)return;
      const image=new Image(),url=URL.createObjectURL(print.blob);
      print.pending={image,url};
      image.onload=image.onerror=()=>{
        URL.revokeObjectURL(url);print.pending=null;
        if(image.naturalWidth)print.image=image;
      };
      image.src=url;
    }
    function drawArtwork(id){
      const prints=artworks[id];if(!prints?.length)return;
      gl.useProgram(art.program);gl.uniformMatrix4fv(art.uVP,false,viewProjection);
      gl.activeTexture(gl.TEXTURE0);gl.uniform1i(art.uImage,0);
      for(const print of prints){
        if(print.slot&&(!print.image||!state.keepsakes.includes(print.slot.id)))continue;
        if(!print.texture)prepareArtwork(print);
        if(!print.image)continue;
        gl.bindTexture(gl.TEXTURE_2D,print.texture);
        if(!print.uploaded){
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
          gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,print.image);
          print.uploaded=true;
        }
        gl.uniform3fv(art.uTint,print.tint);gl.bindBuffer(gl.ARRAY_BUFFER,print.buffer);
        gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.disableVertexAttribArray(2);
        gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);
        gl.drawArrays(gl.TRIANGLES,0,print.vertices.length/5);
      }
    }
    const shadowSize=Math.min(window.matchMedia('(pointer:coarse)').matches?1536:2048,
      gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
    const actorSize=shadowSize<2048?256:384;
    let actorTarget,recording=false;
    const actors=[];
    function depthTarget(size){
      const texture=gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D,texture);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,size,size,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      const depth=gl.createRenderbuffer(),fbo=gl.createFramebuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER,depth);
      gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,size,size);
      gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texture,0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
      return {texture,depth,fbo,ready:gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE};
    }
    let mirror,reflection,reflectDepth,reflectFbo,canReflect=false,lastReflection=null;
    const mirrorWidth=384,mirrorHeight=256;
    function initReflection(){
      mirror=compile(gl,MIRROR_V,MIRROR_F,'uVP uNight uTide uSun',programs);
      reflection=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,reflection);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,mirrorWidth,mirrorHeight,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      for(const p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);
      for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
      reflectDepth=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,reflectDepth);
      gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,mirrorWidth,mirrorHeight);
      reflectFbo=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,reflectFbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,reflection,0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,reflectDepth);
      canReflect=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
      lastReflection=null;
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    }
    function reflectBay(){
      if(!canReflect||state.room||lastView==='map'||eye[2]<14||eye[2]>39||Math.abs(eye[0])>30)return 0;
      if(eye[2]<20&&forward[2]<-.7&&forward[1]>-.28)return 0;
      const fade=Math.min(1,(eye[2]-14)*.4,(39-eye[2])*.5,(30-Math.abs(eye[0]))*.3);
      // The ripples move every frame, but the reflected geometry only changes
      // when the camera or lighting changes.
      if(lastReflection?.night===night && lastReflection.step===solarStep && Math.abs(lastReflection.tide-tide())<.008 && lastReflection.vp.every((n,i)=>n===viewProjection[i]))return fade;
      lastReflection={vp:viewProjection,night,tide:tide(),step:solarStep};
      gl.bindFramebuffer(gl.FRAMEBUFFER,reflectFbo);
      gl.viewport(0,0,mirrorWidth,mirrorHeight);gl.clearColor(0,0,0,0);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.useProgram(mirror.program);breeze(mirror);gl.uniform3fv(mirror.uSun,sunDirection);
      gl.uniformMatrix4fv(mirror.uVP,false,viewProjection);gl.uniform1f(mirror.uNight,night);gl.uniform1f(mirror.uTide,tide());
      gl.drawArrays(gl.TRIANGLES,0,useMesh('palms',true));
      gl.drawArrays(gl.TRIANGLES,0,useMesh('reflection',true));
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      return fade;
    }
    let reef,ceiling,swimPass,breathPass;
    let rainPass=null,windOffset=0;
    function useClimate(pass){
      const world=state.arrival||state.room?null:state.world;
      gl.useProgram(pass.program);
      gl.uniform1f(pass.uNight,night);
      gl.uniform4f(pass.uWeather,world?.cloud||0,world?.rain||0,world?.fog||0,world?.dusk||0);
      gl.uniform3fv(pass.uSun,sunDirection);
      gl.uniform3f(pass.uAir,Math.min(1,Math.max(0,sunDirection[1]*6)),Math.max(0,Math.min(1,(eye[1]-3)/6)),world?windOffset*.012:0);
    }
    function drawRain(seconds){
      const world=state.world;
      if(calm||state.arrival||lastView==='map'||world?.sheltered||!(world?.rain>.01))return;
      if(!rainPass){
        rainPass=compile(gl,RAIN_V,RAIN_F,'uVP uEye uRain uDrift uRoofs',programs);
        gl.useProgram(rainPass.program);
        gl.uniform4f(rainPass.uRoofs,homeX,homeZ,porch[12],porch[14]);
        buffers.set('rain',makeBuffer(shower()));
      }
      gl.useProgram(rainPass.program);
      gl.uniformMatrix4fv(rainPass.uVP,false,viewProjection);
      gl.uniform3fv(rainPass.uEye,eye);
      gl.uniform2f(rainPass.uRain,Math.sqrt(world.rain)*(1.-.45*night),world.wind||0);
      gl.uniform3f(rainPass.uDrift,windOffset%16,-(seconds%16),(seconds*.63)%16);
      gl.depthMask(false);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      const drops=useMesh('rain',true);
      gl.drawArrays(gl.LINES,0,Math.floor(drops/(2+IslandControls.level*2))*2);
      gl.disable(gl.BLEND);gl.depthMask(true);
    }
    let soil,trail,waves;
    function init(){
      rainPass=null;trackPass=null;palmsBound=false;linen=0;
      palmData.buffer=gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER,palmData.buffer);
      gl.bufferData(gl.ARRAY_BUFFER,palmData.weights,gl.STATIC_DRAW);
      reef=ceiling=brewer=swimPass=breathPass=null;
      lost=false;buffers=new Map();programs=[];
      for(const [name,verts] of Object.entries(vertices))buffers.set(name,makeBuffer(verts));
      main=compile(gl,MAIN_V,MAIN_F,'uVP uModel uLight uActorLight uActors uActorSize uNormal uTint uEye uBoots uPaws uShadow uHaveShadow uEmissive uIndoor uNight uFixture uGroundDetail uShadowSize uTide uLocals uSoil uTrail uBreeze uPasser',programs);
      for(const patch of patches){
        patch.weights=gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER,patch.weights);
        gl.bufferData(gl.ARRAY_BUFFER,patch.bend,gl.STATIC_DRAW);
      }
      soil=gl.createTexture();
      gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,soil);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,IslandEcology.tile());
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      gl.generateMipmap(gl.TEXTURE_2D);
      trail=gl.createTexture();
      gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,trail);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,256,256,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,
        IslandEcology.pathMask(buildings['Landscape/Sand walking trails']));
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.activeTexture(gl.TEXTURE0);
      art=compile(gl,ART_V,ART_F,'uVP uImage uTint',programs);
      // After context restoration the old WebGL handles are invalid.
      for(const art of Object.values(artworks).flat()){
        art.texture=art.buffer=null;art.uploaded=false;
      }
      shadow=compile(gl,SHADOW_V,SHADOW_F,'uVP',programs);
      sky=compile(gl,SKY_V,SKY_F,'uForward uRight uUp uTime uNight uPixelAngle',programs);
      water=compile(gl,WATER_V,WATER_F,'uVP uTime uEye uNight uHull uReflection uReflect uScreen uSurf uBoat uSet uTide uWaves uWind',programs);
      waves=gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D,waves);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,128,128,0,gl.RGBA,gl.UNSIGNED_BYTE,waveTile());
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      gl.generateMipmap(gl.TEXTURE_2D);
      initReflection();
      if(vertices.lake)lake=compile(gl,LAKE_V,LAKE_F,'uVP uLight uTime uEye uShadow uHaveShadow uNight uShadowSize',programs);
      for(const pass of [main,sky,water,lake])if(pass){
        pass.uSun=gl.getUniformLocation(pass.program,'uSun');
        pass.uWeather=gl.getUniformLocation(pass.program,'uWeather');
        pass.uAir=gl.getUniformLocation(pass.program,'uAir');
      }
      actorTarget=depthTarget(actorSize);
      ({texture:shadowTex,depth:shadowDepth,fbo:shadowFbo,ready:haveShadow}=depthTarget(shadowSize));
      gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);
      for(const pass of [main,lake])if(pass){gl.useProgram(pass.program);gl.uniform1f(pass.uShadowSize,shadowSize)}
      shadowNight=null;
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    }
    // Static island shadows cost a single new depth pass when the chosen light changes.
    const atHome=name=>name==='Home'||name==='Lamps'||state.keepsakes.includes(name);
    let shadowGear,shadowHouse;
    function updateShadows(){
      // Sky and glints move continuously. Reuse the expensive island shadow
      // pass for half a game minute (a quarter second), and all night.
      const hour=state.world?.hour??8;
      sunDirection=IslandLife.sunAt(hour);
      const useMoon=night>=.5;
      const closeUp=state.duet||state.rest;
      const step=useMoon?-1:Math.round(hour*120);
      if(step!==solarStep){solarStep=step;shadowNight=null}
      if(!closeUp&&shadowNight===useMoon&&shadowGear===state.gear&&shadowHouse===state.keepsakes)return;
      shadowHouse=state.keepsakes;
      shadowGear=state.gear;
      shadowNight=closeUp?null:useMoon;
      if(useMoon)lightMatrix=nightMatrix;
      else if(!closeUp){
        const source=sunDirection.map((v,i)=>v*110-(i===2?9:0));
        lightMatrix=multiply(solarFrustum,lookAt(source,[0,0,-9]));
      }
      if(closeUp){
        // A small light volume resolves the gap between the hands and a paper fold.
        const point=transform(closeUp.root,0,.86,.2,1).slice(0,3);
        const source=(useMoon?moonDirection:sunDirection).map((v,i)=>v*3+point[i]);
        lightMatrix=multiply(ortho(3.9,3.9,.1,7),lookAt(source,point));
      }
      if(haveShadow){
        gl.bindFramebuffer(gl.FRAMEBUFFER,shadowFbo);
        gl.viewport(0,0,shadowSize,shadowSize);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.useProgram(shadow.program);breeze(shadow);gl.uniformMatrix4fv(shadow.uVP,false,lightMatrix);
        if(closeUp){
          for(const [name,model] of closeUp.draws){
            gl.uniformMatrix4fv(shadow.uVP,false,multiply(lightMatrix,model));
            gl.drawArrays(gl.TRIANGLES,0,useMesh(name,false));
          }
          gl.bindFramebuffer(gl.FRAMEBUFFER,null);return;
        }
        gl.drawArrays(gl.TRIANGLES,0,useMesh('palms',false));
        gl.drawArrays(gl.TRIANGLES,0,useMesh('world',false));
        for(const name of landscape)gl.drawArrays(gl.TRIANGLES,0,useMesh(name,false));
        for(const p of patches)gl.drawArrays(gl.TRIANGLES,0,useMesh(p.name,false));
        if(buffers.has(mechanismNames.boat))gl.drawArrays(gl.TRIANGLES,0,useMesh(mechanismNames.boat,false));
        if(buffers.has('model:bench'))for(const seat of seats){
          gl.uniformMatrix4fv(shadow.uVP,false,multiply(lightMatrix,seat.root));
          gl.drawArrays(gl.TRIANGLES,0,useMesh('model:bench',false));
        }
        if(buffers.has('Table/Furniture')){
          gl.uniformMatrix4fv(shadow.uVP,false,multiply(lightMatrix,trs(IslandDuet.tableOrigin)));
          gl.drawArrays(gl.TRIANGLES,0,useMesh('Table/Furniture',false));
        }
        if(buffers.has('home:Home')){
          gl.uniformMatrix4fv(shadow.uVP,false,multiply(lightMatrix,home));
          for(const name of ['Home','Lamps',...state.keepsakes]){
            if(buffers.has('home:'+name))gl.drawArrays(gl.TRIANGLES,0,useMesh('home:'+name,false));
          }
        }
        if(buffers.has('model:terrace')){
          gl.uniformMatrix4fv(shadow.uVP,false,multiply(lightMatrix,porch));
          gl.drawArrays(gl.TRIANGLES,0,useMesh('model:terrace',false));
        }
        if(buffers.has('beach:Rack')){
          gl.uniformMatrix4fv(shadow.uVP,false,multiply(lightMatrix,rack));
          for(const name of ['Rack','Board','Mask'])if(name!==kit[state.gear])
            gl.drawArrays(gl.TRIANGLES,0,useMesh('beach:'+name,false));
        }
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    }
    function refreshMesh(name,verts){
      if(name.startsWith('player:'))duetMeshes=null;
      if(lost||disposed)return;
      gl.bindBuffer(gl.ARRAY_BUFFER,buffers.get(name).buffer);
      gl.bufferSubData(gl.ARRAY_BUFFER,0,verts);
    }
    function setState(newState){
      if('visitor' in newState)wardrobe?.select(newState.visitor,vertices,refreshMesh);
      if(state.room&&'room' in newState&&newState.room!==state.room){
        artworks[state.room]?.forEach(releaseArtwork);
      }
      const wasWalking=walkingView(),arrival=state.arrival,wasAtSea=state.sea;
      for(const key of Object.keys(state))if(key in newState)state[key]=newState[key];
      if(wasAtSea&&!state.sea&&wasAtSea.wade!=null){
        walkYaw=0;walkPitch=-.16;freeLookUntil=0;
      }else if(arrival&&!arrival.replay&&!state.arrival&&walkingView()){
        walkYaw=arrival.yaw;walkPitch=arrival.pitch;
      }else if(!wasWalking&&walkingView()){
        walkYaw=Math.PI-state.heading;walkPitch=-.065;
      }
    }
    function galleryCamera(){
      const focused=Number.isInteger(state.focusExhibit);
      const x=focused?window.IslandAdventure.displays[state.room][state.focusExhibit]??0:0;
      tangent=Math.tan((focused?41:49)*Math.PI/360);
      if(focused){
        const halfWidth=state.room==='app'?1.58:state.room==='web'?3.48:3.82;
        const distance=Math.max(5.1,halfWidth/(aspect*tangent));
        target=[x,2.50,-3.12];
        eye=[x,2.50+.085*distance,-3.12+distance];
      }else{
        // Frame the rear exhibition wall and keep the explorer in shot even at the side of the room.
        const tilt=.235,c=Math.cos(tilt),s=Math.sin(tilt);
        target=[0,1.48,-.35];
        let distance=7.4;
        for(const [px,py,pz] of [[6.55,5,-3.96],[6.55,0,-3.96],
          [Math.abs(state.x)+.42,0,state.z+.38],[Math.abs(state.x)+.42,2,state.z]]){
          const y=py-target[1],z=pz-target[2],depth=y*s+z*c;
          distance=Math.max(distance,depth+Math.abs(px)/(.94*aspect*tangent),depth+Math.abs(y*c-z*s)/(.88*tangent));
        }
        eye=[0,target[1]+s*distance,target[2]+c*distance];
      }
    }
    function portraitCamera(){
      if(lastView!=='portrait')photoYaw=(state.cat?.heading||0)+.67;
      const {x,z}=state.photoTarget;
      tangent=Math.tan(41*Math.PI/360);
      const ground=footing(x,z);
      const range=Math.max(.98,.37/(aspect*tangent));
      target=[x,ground+.18,z];
      eye=[x+Math.sin(photoYaw)*range,ground+.35,z+Math.cos(photoYaw)*range];
    }
    function walkCamera(time){
      const floor=footing(state.x,state.z);
      const focus=time>=freeLookUntil&&state.beachLook;
      // Stay at Jingga’s level until the visitor walks away or picks another view.
      if(kneeling&&(focus||state.moving||!state.cat||!state.cat.ready||
          Math.hypot(state.cat.x-state.x,state.cat.z-state.z)>2.65)){
        kneeling=false;watchUntil=0;
      }
      const dt=previousTime===null?0:Math.max(0,Math.min(.1,time-previousTime));
      kneeBend=Math.max(0,Math.min(1,kneeBend+dt*(kneeling?1.85:-1.95)));
      eye=[state.x,floor+1.55-.91*ease(kneeBend),state.z];
      if(focus||time<watchUntil&&state.cat){
        const point=focus||state.cat;
        const dx=point.x-state.x,dz=point.z-state.z;
        const yaw=Math.atan2(dx,-dz),pitch=focus?focus.pitch:Math.atan2(footing(point.x,point.z)+.23-eye[1],Math.hypot(dx,dz));
        const mix=calm?1:1-Math.exp(-Math.min(.1,Math.max(0,time-(previousTime||time)))*5);
        walkYaw+=Math.atan2(Math.sin(yaw-walkYaw),Math.cos(yaw-walkYaw))*mix;
        walkPitch+=(Math.max(-1.21,Math.min(.68,pitch))-walkPitch)*mix;
      }
      const c=Math.cos(walkPitch);
      target=[eye[0]+Math.sin(walkYaw)*c,eye[1]+Math.sin(walkPitch),eye[2]-Math.cos(walkYaw)*c];
      const base=aspect<.92?73:65;
      tangent=Math.tan(base*Math.PI/360)*zoomDistance.walk;
      // Keep both pickup points visible on narrow phones. Ease back to the
      // normal lens as the player turns away from the rack.
      if(aspect<.75&&state.z<rackZ&&state.z>rackZ-5&&Math.abs(state.x-rackX)<1.9){
        const facing=Math.max(0,-Math.cos(walkYaw));
        const fit=Math.min(1.31,1.83/(Math.max(3.2,rackZ-state.z)*aspect));
        tangent+=Math.max(0,fit-tangent)*facing**3*Math.min(1,1.9-Math.abs(state.x-rackX));
      }
    }
    function visitorCamera(){
      // Camera at chest height on the open pier. The offset refers to the
      // usable portion of the canvas after controls and safe areas.
      const {x=.5,y=.5,height=.72}=state.tryOn;
      const size=Math.min(.91,Math.max(.2,height),aspect*1.55,Math.max(.22,1-94/ch));
      const depth=3.42;
      tangent=1.72/(2*size*depth);
      const right=(x-.5)*2*depth*tangent*aspect,up=(y-.5)*2*depth*tangent;
      target=[state.x+right,state.y+.84+up,state.z];
      eye=[target[0],target[1]+.42,target[2]-depth];
    }
    // The lens looks along the normal to the line joining the two people.
    // While a conversation is open, both people stand still. Reuse the unobstructed
    // viewpoint between gestures and recompute only the lens when the screen turns.
    function peopleCamera(){
      const p=state.portraitPerson,both=state.view==='pair',floor=footing(p.x,p.z);
      const dx=state.x-p.x,dz=state.z-p.z,d=Math.hypot(dx,dz);
      const focusY=both?(state.y+floor)*.5+1.03:floor+1.25;
      target=both?[(state.x+p.x)*.5,focusY,(state.z+p.z)*.5]:[p.x,focusY,p.z];
      const aim=Math.atan2(dx,dz)+(both?Math.PI/2:0);
      const distance=both?3.45:2.05;
      const framing=state.chatFraming;
      let best=-Infinity,position=framing?.eye;
      if(!position)for(const turn of both?[-.22,0,Math.PI,-.43,.43,Math.PI-.43,Math.PI+.43]:[.36,-.36,0,.85,-.85,1.55,-1.55,Math.PI]){
        const yaw=aim+turn;
        eye=[target[0]+Math.sin(yaw)*distance,focusY+(both?.62:.24),target[2]+Math.cos(yaw)*distance];
        let nearest=distance;
        for(const point of both?[p,state]:[p]){
          const head=[point.x,footing(point.x,point.z)+1.39,point.z],ray=V.sub(head,eye);
          const length=Math.hypot(...ray);
          const clearance=pickGeometry(V.unit(ray),length).distance;
          if(clearance<length-.11)nearest=Math.min(nearest,clearance);
          if(IslandEcology.obscured(eye,head,foliage))nearest=Math.min(nearest,distance*.36);
        }
        if(nearest>best){best=nearest;position=eye}
        if(nearest===distance)break;
      }
      if(framing)framing.eye=position;
      eye=position;
      const height=both?Math.max(2.58,(d+1.65)*.75,2.6+Math.abs(floor-state.y)):Math.max(1.65,1.12/aspect);
      tangent=height/(2*distance);
      p.heading=Math.atan2(eye[0]-p.x,eye[2]-p.z);
      if(both)state.heading=Math.atan2(eye[0]-state.x,eye[2]-state.z);
    }
    function camera(time,print=false){
      const rect=canvas.getBoundingClientRect();cw=Math.max(1,rect.width);ch=Math.max(1,rect.height);aspect=cw/ch;
      const quality=IslandControls.level;
      const cap=quality===2?1:quality===1?1.25:aspect<1.05?1.6:1.8;
      const pixels=quality===2?880000:quality===1?1550000:2600000;
      const dpr=Math.min(window.devicePixelRatio||1,cap,Math.sqrt(pixels/(cw*ch)));
      const still=print||state.view==='pair';
      if(still){cw=1024;ch=768;aspect=4/3}
      const w=still?cw:Math.round(cw*dpr),h=still?ch:Math.round(ch*dpr);
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
      const shot=state.tryOn?'visitor':state.sea?'sea':state.arrival?'arrival':state.room?'gallery':state.photoTarget?'portrait':state.view;
      if(shot!=='walk'&&shot!=='pair'){kneeling=false;kneeBend=0}
      const previousEye=eye,previousTarget=target,previousTangent=tangent;
      if(shot==='visitor')visitorCamera();
      else if(shot==='rest'){
        const {root,angle,pitch,zoom,panorama}=state.rest;
        const point=(x,y,z)=>transform(root,x,y,z,1).slice(0,3);
        if(panorama){
          // Lean forward for the western horizon, clear of a companion's hat.
          const x=state.rest.posed.visitor.x,z=state.rest.partner?.5:.14;
          eye=point(x,1.30,z);
          target=point(x+Math.sin(angle),1.30+Math.tan(pitch),z+Math.cos(angle));
          tangent=Math.tan((aspect<1?72:57)*Math.PI/360)*zoom;
        }else{
          const radius=3.17*zoom;
          const r=radius*Math.cos(pitch);
          // Keep the takeoff in frame on narrow screens, without steering a manual orbit.
          const {jingga,now,jump}=state.rest;
          const follow=calm||!jingga||aspect>=1?0:
            ease(Math.min(1,Math.max(0,(jingga.x-.42)/1.4)))*ease(Math.min(1,(now-jump)/.62));
          const x=.025+.33*follow;
          target=point(x,.81,.035);
          eye=point(x+r*Math.sin(angle),.81+radius*Math.sin(pitch),.035+r*Math.cos(angle));
          const friendX=state.rest.posed.partner?.x??-1.58;
          const approach=calm?0:ease(IslandRest.clamp((-friendX-.79)/.79,0,1));
          const room=state.rest.partner?.475+.105*follow+.11*approach:.438+.065*follow;
          tangent=Math.max(ch<460?.54:.445,room/Math.max(.43,aspect));
        }
      }
      else if(shot==='duet'){
        const {sample,root}=state.duet,framing=IslandDuet.camera(sample,aspect);
        eye=transform(root,...framing.eye,1).slice(0,3);
        target=transform(root,...framing.target,1).slice(0,3);
        tangent=framing.height/(2*Math.hypot(...V.sub(eye,target)));
      }
      else if(shot==='pair'||shot==='conversation')peopleCamera();
      else if(shot==='arrival'||shot==='sea'){
        const a=state.sea||state.arrival,c=Math.cos(a.pitch);
        eye=a.eye;
        target=[eye[0]+Math.sin(a.yaw)*c,eye[1]+Math.sin(a.pitch),eye[2]-Math.cos(a.yaw)*c];
        const vertical=state.sea?(aspect<.92?88:71):(aspect<.92?73:65);
        const seaAngle=Math.tan(vertical*Math.PI/360);
        const landAngle=Math.tan((aspect<.92?73:65)*Math.PI/360)*zoomDistance.walk;
        tangent=seaAngle+(landAngle-seaAngle)*(a.wade||0);
      }else if(shot==='gallery')galleryCamera();
      else if(state.catGame){
        const {cat,catGame}=state;
        if(!catGame.frame||catGame.aspect!==aspect){
          catGame.frame=catGameFrame(cat,footing(cat.x,cat.z),aspect,(point,look)=>{
            const ray=V.sub(point,look);
            return !pickGeometry(V.unit(ray),Math.hypot(...ray)+.09,selections.island,look).hit;
          },catGame.rect);
          catGame.aspect=aspect;
        }
        ({eye,target,tangent}=catGame.frame);
        cat.heading=catGame.frame.turn;
      }
      else if(shot==='portrait')portraitCamera();
      else if(shot==='walk')walkCamera(time);
      else outsideCamera(time);
      if(shot==='gallery'&&lastView===shot&&lastRoom===state.room&&previousTime!==null&&!calm){
        const dt=Math.min(1,Math.max(0,time-previousTime)),k=1-Math.exp(-dt*10);
        // On a viewport resize fit the new aspect immediately; looking closer uses a dolly.
        if(camera.aspect===aspect){
          eye=eye.map((n,i)=>previousEye[i]+(n-previousEye[i])*k);
          target=target.map((n,i)=>previousTarget[i]+(n-previousTarget[i])*k);
          tangent=previousTangent+(tangent-previousTangent)*k;
        }
      }
      camera.aspect=aspect;lastRoom=state.room;
      forward=V.unit(V.sub(target,eye));horizontal=V.unit(V.cross(forward,[0,1,0]));up=V.cross(horizontal,forward);
      // At chart scale the camera is far offshore. A longer near plane keeps
      // the thin paths above the terrain even on 16-bit mobile depth buffers.
      const near=shot==='map'?Math.max(.22,Math.min(12,distance*.08)):shot==='sea'?.055:shot==='walk'?.085:.2;
      viewProjection=multiply(perspective(tangent,aspect,near,shot==='walk'?450:1200),lookAt(eye,target));
      previousTime=time;lastView=shot;
    }
    let boomLength=Infinity;
    function avoidWalls(dt){
      // Cast outwards from the player. Pull in immediately, then release
      // gradually when a doorway or the edge of a roof clears the camera.
      const ray=V.sub(eye,target),length=Math.hypot(...ray),direction=V.unit(ray);
      const walls=selections.island.filter(s=>s.kind==='door'||s.kind==='terrace'||s.kind==='home');
      const hit=pickGeometry(direction,length+.23,walls,target).distance;
      const limit=Math.max(.12,hit-.23);
      if(lastView!=='follow'||calm||limit<boomLength)boomLength=limit;
      else boomLength+=(limit-boomLength)*(1-Math.exp(-dt*6));
      if(boomLength<length){
        eye=target.map((v,i)=>v+direction[i]*boomLength);
        // Tilt down close to a wall so the avatar stays visible.
        if(boomLength<2.1){
          const high=eye.slice();high[1]+=(2.1-boomLength)*1.05;
          const upRay=V.sub(high,target),len=Math.hypot(...upRay);
          if(!pickGeometry(V.unit(upRay),len+.15,walls,target).hit)eye=high;
        }
      }
    }
    function outsideCamera(time){
      const map=state.view==='map',wantYaw=.14+(Number(state.orbit)||0),pitch=map?(aspect<.95?.99:.82):.43;
      const delta=Math.atan2(Math.sin(wantYaw-orbitYaw),Math.cos(wantYaw-orbitYaw));
      const dt=previousTime===null?1:Math.min(.15,Math.max(0,time-previousTime));
      orbitYaw+=delta*(calm||lastView===null?1:1-Math.exp(-dt*13));
      if(Math.abs(delta)<.0005)orbitYaw=wantYaw;
      const yaw=orbitYaw;
      tangent=Math.tan((map?43:aspect<.9?58:52)*Math.PI/360);
      const goalDistance=map?mapDistanceFor(yaw,pitch)*zoomDistance.map:(aspect<.9?5.5:4.9)*zoomDistance.follow;
      const goalX=map?0:state.x,goalZ=map?-3:state.z;
      const previousOutside=lastView==='map'||lastView==='follow';
      const k=calm||!previousOutside?1:1-Math.exp(-dt*(map?11:9));
      focusX+=(goalX-focusX)*k;focusZ+=(goalZ-focusZ)*k;distance=distance===null?goalDistance:distance+(goalDistance-distance)*k;
      target=[focusX,map?.4:1.05+(state.y||0),focusZ];
      eye=[focusX+Math.sin(yaw)*Math.cos(pitch)*distance,target[1]+Math.sin(pitch)*distance,focusZ+Math.cos(yaw)*Math.cos(pitch)*distance];
      if(!map&&window.IslandPlay){
        const shore=state.x>=-35.9&&state.x<=-24.4&&state.z>=9;
        // Beyond the walkable edge groundHeight returns mainland zero.
        // The sea and the sloping sand are the actual camera obstructions here.
        function ground(x,z){
          if(shore&&z>9&&x>-40&&x< -22.4){
            const level=-1.85+tide(),sand=strand.sample(x,z);
            if(sand)return Math.max(level,sand.y);
            if(z>12)return level;
          }
          return window.IslandPlay.groundHeight(x,z);
        }
        for(const t of [.20,.35,.50,.65,.80,1]){
          const x=target[0]+t*(eye[0]-target[0]),z=target[2]+t*(eye[2]-target[2]);
          eye[1]=Math.max(eye[1],target[1]+(ground(x,z)+.42-target[1])/t);
        }
        avoidWalls(dt);
      }
    }
    function project(x,y,z){
      const p=transform(viewProjection,x,y,z,1),w=p[3],nx=p[0]/w,ny=p[1]/w;
      return {x:nx*.5+.5,y:.5-ny*.5,visible:w>0&&Math.abs(nx)<=1&&Math.abs(ny)<=1&&p[2]/w<1};
    }
    function axes(){const f=V.unit([forward[0],0,forward[2]]);return {right:{x:horizontal[0],z:horizontal[2]},forward:{x:f[0],z:f[2]}}}
    // Record the final joint transforms once. Both passes consume the same
    // pose, so a moving shoe and its shadow cannot advance on different ticks.
    function poseActors(seconds,showPlayer){
      actors.length=0;
      recording=true;
      try{
        if(!state.room){
          drawNeighbors(seconds);
          if(state.arrival||(state.cat&&rigs.cat&&!state.rest?.jingga))drawCat(seconds);
        }
        if(state.sea?.passenger&&rigs.player)drawPassenger(state.sea.passenger,seconds);
        if(showPlayer&&!state.rest&&!state.duet&&state.view!=='conversation')drawVisitor(seconds);
      }finally{recording=false}
    }
    const localFrustum=ortho(11,11,.1,28);
    function castActors(){
      const passenger=state.sea?.passenger;
      if(IslandControls.level===2||!actors.length||!actorTarget.ready||state.duet||state.rest||state.room||
        (!passenger&&(state.view==='map'||state.sea))||state.arrival||state.world?.rain>.94)return null;
      // A small independent depth map follows the player. No need to redraw
      // thousands of static triangles whenever a knee bends.
      const subject=passenger||state;
      const center=[subject.x,subject.y+.83,subject.z];
      const source=(night>=.5?moonDirection:sunDirection).map((v,k)=>center[k]+v*13);
      let vp=null;
      for(const [name,model] of actors){
        if(Math.abs(model[12]-center[0])>7||Math.abs(model[14]-center[2])>7)continue;
        if(!vp){
          vp=multiply(localFrustum,lookAt(source,center));
          gl.bindFramebuffer(gl.FRAMEBUFFER,actorTarget.fbo);
          gl.viewport(0,0,actorSize,actorSize);
          gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
          gl.useProgram(shadow.program);breeze(shadow);
        }
        gl.uniformMatrix4fv(shadow.uVP,false,multiply(vp,model));
        gl.drawArrays(gl.TRIANGLES,0,useMesh(name,false));
      }
      if(vp)gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      return vp;
    }
    function part(type,model,tint,emission=0,fixture=0){
      if(recording){actors.push([type,model,tint,emission,fixture]);return}
      gl.uniform1f(main.uFixture,fixture);
      gl.uniformMatrix4fv(main.uModel,false,model);gl.uniformMatrix3fv(main.uNormal,false,normalMatrix(model));
      gl.uniform3fv(main.uTint,tint);gl.uniform1f(main.uEmissive,emission);gl.drawArrays(gl.TRIANGLES,0,useMesh(type,true));
    }
    function complete(key){
      const d=state.done;return d instanceof Set?d.has(key):Array.isArray(d)?d.includes(key):Boolean(d?.[key]);
    }
    function gemPart(id,model,emission=0){
      const name='model:gem-'+id;
      if(buffers.has(name))part(name,model,WHITE,emission);
      else part('gem',model,sortedColors[id],emission);
    }
    let gateLift=0,lastMechanismTime=null;
    function drawTrailProps(seconds){
      for(const {name,pivot,cloth,index} of swaying){
        if(!inFrame(...pivot,1.7))continue;
        const age=seconds-(state.chimeTime??-Infinity)-.13*index-.012*index*index;
        const strike=age>0&&age<3?.15*Math.exp(-1.6*age)*Math.sin(age*(13-index)):0;
        const wind=cloth?.072*Math.sin(seconds*2.3):.019*Math.sin(seconds*2.1+index*.42);
        part(name,joint(basis,pivot,cloth?Y:X,calm?0:wind+(cloth?0:strike)),WHITE);
      }
      const {gate,flow,boat}=mechanismNames;
      const desired=state.sluiceOpen?1:0;
      const dt=lastMechanismTime===null?1:Math.min(.2,Math.max(0,seconds-lastMechanismTime));
      lastMechanismTime=seconds;
      gateLift+=Math.sign(desired-gateLift)*Math.min(Math.abs(desired-gateLift),calm?1:dt*1.9);
      if(buffers.has(gate))part(gate,trs([0,gateLift*.53,0]),WHITE);
      if(gateLift>.035&&buffers.has(flow))part(flow,trs([0,-.10*(1-gateLift),0]),WHITE);
      if(buffers.has(boat)){
        const float=calm?0:Math.sin(seconds*1.13)*.023;
        const heel=calm?0:Math.sin(seconds*.86)*.015;
        part(boat,joint(trs([0,float,0]),[14,.1,-35.6],Z,heel),WHITE);
      }
    }
    const X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
    const ease=x=>x*x*(3-2*x);
    const centres={surf:[.13,.87,0],snorkel:[-1.41,.96,-.18]};
    // The rack and the sea use the same board in two different local frames.
    // Rotate around its centre, then ease from hip height to the waterline.
    function carriedMesh(id,fraction){
      const board=id==='surf',centre=centres[id],sea=state.sea;
      const first=walkingView(),heading=sea?(sea.hull?.yaw??-sea.yaw):first?-walkYaw:state.heading-Math.PI;
      const right=board?(first?.36:.43):(first?.23:.36);
      const ahead=first?(board?.21:.58):.11;
      const sway=calm||sea?0:Math.sin(state.gait)*Math.min(state.speed,2)*.013;
      const foot=sea?sea.eye[1]-1.55:state.y;
      const origin=trs([sea?eye[0]:state.x,foot,sea?eye[2]:state.z],rotation(Y,heading));
      const hand=transform(origin,right,(board?.92:first?1.22:.72)+sway,-ahead,1);
      const wet=sea?ease(1-sea.wade):0;
      const end=board&&sea?[sea.hull.x,sea.hull.y,sea.hull.z]:sea?transform(origin,0,1.54,-.04,1):hand;
      const from=[rackX+centre[0],centre[1],rackZ+centre[2]];
      const at=from.map((v,i)=>v+fraction*(hand[i]+wet*(end[i]-hand[i])-v));
      at[1]+=.37*Math.sin(fraction*Math.PI)+.13*Math.sin(wet*Math.PI);
      // Do the pickup turn along the short arc. Keep the logo facing the viewer.
      const yaw=heading+(board?Math.PI/2:Math.PI);
      const turn=(fraction-1)*Math.atan2(Math.sin(yaw),Math.cos(yaw));
      const tilt=board?-.22+wet*(.22-Math.PI/2):-.19*(1-wet);
      const root=trs(at,rotation(Y,heading+turn));
      const grip=multiply(trs(undefined,rotation(Z,tilt*fraction)),trs(undefined,rotation(Y,board?Math.PI/2:Math.PI)));
      const centred=trs(centre.map(x=>-x));
      part('beach:'+kit[id],multiply(root,multiply(grip,centred)),WHITE);
    }
    function beachProps(seconds){
      if(!buffers.has('beach:Rack'))return;
      part('beach:Rack',rack,WHITE);
      const move=state.transfer;
      for(const id of ['surf','snorkel']){
        let fraction=state.gear===id?1:0;
        if(!calm&&move?.id===id&&!state.sea){
          const t=ease(Math.min(1,Math.max(0,(seconds-move.start)/.62)));
          fraction=move.putBack?1-t:t;
        }
        if(!fraction)part('beach:'+kit[id],rack,WHITE);
        else if(!state.photoTarget&&!state.arrival&&(!state.sea||state.sea.wade>0))carriedMesh(id,fraction);
      }
    }
    const landing=globalThis.IslandArrival?.sample(globalThis.IslandArrival.duration);
    const moored=globalThis.IslandBoarding?.berth||landing?.boat;
    let hostClock=null;
    function harbour(seconds){
      beachProps(seconds);
      if(!landing)return;
      const shot=state.arrival||landing;
      const waterline=-1.85+tide();
      const sea=state.sea;
      const nearBeach=Math.hypot(state.x-rackX,state.z-rackZ)<9;
      if(sea||nearBeach&&buffers.has('sea:Buoy')){
        for(const p of sea?.markers||IslandSea.markersFor(state.gear||'swim')){
          const size=p.scale,bob=calm?0:Math.sin(seconds*2.1+p.x)*.044;
          const base=trs([p.x,waterline+bob,p.z],rotation(Z,bob*1.45),[size,size,size]);
          part(p.active?'sea:NextBuoy':'sea:Buoy',base,p.wreck?[.92,.98,.92]:WHITE,p.wreck?.85:p.active?.68:.06);
          if(p.active){
            const rim=size*.99;
            part('ring',trs([p.x,waterline+.03,p.z],undefined,[rim,1,rim]),[1,.86,.46],.84);
          }
          const r=size*.115;
          part('round',trs([p.x-2.25*size*bob*1.45,waterline+bob+size*2.25,p.z],undefined,[r,r,r]),p.wreck?[.38,1,.88]:[1,.93,.45],1);
        }
      }
      if(sea){
        if(sea.mode==='surf'&&!(sea.wade>0&&state.gear==='surf'&&buffers.has('beach:Board'))){
          const b=sea.hull;
          const board=trs([b.x,b.y,b.z],rotation(Y,b.yaw));
          part('sea:Longboard',multiply(board,multiply(trs(undefined,rotation(X,b.pitch)),trs(undefined,rotation(Z,b.roll)))),WHITE);
          if(sea.paddling&&sea.speed>.01&&!calm&&buffers.has('model:stroke')){
            // Alternate strokes clear of the rails. The return stroke lifts
            // the wrist, and the hand dips under the surface during the pull.
            for(const side of [-1,1]){
              const reach=side*Math.sin(sea.stroke),lift=side*Math.cos(sea.stroke);
              const elbow=trs([side*(.37+.034*lift),.075+.039*lift,.207-.108*reach+.44*(1-sea.speed)],
                rotation(Y,-side*(.1+.1*lift)));
              const hand=trs(undefined,rotation(X,-.065+.45*lift),[side,1,1]);
              part('model:stroke',multiply(board,multiply(elbow,hand)),WHITE);
            }
          }
        }
      }
      if(buffers.has('model:launch')){
        const b=sea?.mode==='boat'||sea?.anchored?sea.hull:state.arrival?shot.boat:moored;
        const boat=trs([b.x,b.y+(b===moored?tide():0),b.z],rotation(Y,b.yaw));
        part('model:launch',multiply(boat,multiply(trs(undefined,rotation(X,b.pitch)),trs(undefined,rotation(Z,b.roll)))),WHITE);
      }
      if(!buffers.has('model:terrace'))return;
      part('model:terrace',porch,WHITE);
      if(state.arrival)hostClock=null;
      else if(hostClock===null)hostClock=seconds-landing.time;
      const t=state.arrival?shot.time:calm?landing.time:Math.max(landing.time,seconds-hostClock);
      const h=globalThis.IslandArrival.hostPose(t);
      part('terrace:Screen',joint(porch,[.411,.987,.68],X,h.lid),WHITE);
      if(buffers.has('terrace:Sleeve')){
        part('terrace:Sleeve',joint(porch,[.321,1.308,.108],X,h.upper),WHITE);
        const forearm=multiply(porch,trs([0,h.ey+.316,h.ez]));
        part('terrace:Lift',joint(forearm,[.321,.992,.108],X,h.lower),WHITE);
        const neck=[0,1.41,.111];
        const idle=state.arrival||calm?0:Math.sin(seconds*1.4)*.046;
        const head=joint(joint(porch,neck,Y,h.yaw+idle),neck,X,h.pitch+idle*.45);
        part('terrace:Head',head,WHITE);
        part('terrace:Eyes',multiply(head,trs([0,1.62*(1-h.blink),0],undefined,[1,h.blink,1])),WHITE);
        part('terrace:Glow',porch,WHITE,0,1);
      }
      const angle=calm?-.2:-.165-.124*Math.cos((t-11.3)*1.46);
      const elbow=joint(porch,[-.443,1.171,.293],Z,angle);
      part('terrace:Pour',elbow,WHITE);
      if(angle<-.18){
        const [x,y,z]=transform(elbow,-.18,1.43,.554,1);
        const drop=y-1.212,r=Math.min(.01,(-.18-angle)*.15);
        part('barrel',trs([x,y-drop*.5,z],undefined,[r,drop,r]),[.62,.77,.72],.35);
      }
    }
    // Reject a whole articulated character or bungalow outside the camera.
    // Include the umbrella and eaves so the edges never pop into view.
    function inFrame(x,y,z,radius){
      const offset=[x-eye[0],y-eye[1],z-eye[2]];
      const depth=V.dot(offset,forward),width=tangent*aspect;
      return depth>-radius&&
        Math.abs(V.dot(offset,horizontal))<=depth*width+radius*Math.sqrt(1+width*width)&&
        Math.abs(V.dot(offset,up))<=depth*tangent+radius*Math.sqrt(1+tangent*tangent);
    }
    const poseResident=IslandGestures.create({joint,trs,multiply,rotation});
    function drawLandscape(seconds){
      gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,soil);
      gl.uniform1i(main.uSoil,1);
      gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,trail);
      gl.uniform1i(main.uTrail,2);gl.activeTexture(gl.TEXTURE0);
      for(let i=0;i<landscape.length;i++){
        gl.uniform1f(main.uGroundDetail,i+1);part(landscape[i],basis,WHITE);
      }
      // The ramp is part of the static world. Its grain is confined to the timber deck.
      gl.uniform1f(main.uGroundDetail,4);part('world',basis,WHITE);gl.uniform1f(main.uGroundDetail,0);
      part('palms',basis,WHITE);
      if(!patches.length)return;
      gl.uniform2f(main.uBreeze,(seconds%6000)*1.67+windOffset,calm?0:.028+.092*(state.world?.wind||0));
      gl.uniform2f(main.uPasser,state.x,state.z);
      gl.enableVertexAttribArray(3);
      for(const p of patches){
        if(!inFrame(p.x,p.y,p.z,p.radius))continue;
        gl.bindBuffer(gl.ARRAY_BUFFER,p.weights);gl.vertexAttribPointer(3,1,gl.UNSIGNED_BYTE,true,1,0);
        part(p.name,basis,WHITE);
      }
      gl.disableVertexAttribArray(3);
    }
    const walkingPose=IslandGait.create({joint,trs,multiply,rotation});
    const visitorSteps={},neighborSteps={};
    let beachPose=null,trackPass=null;
    const tracks=IslandFootfalls.create(strand,(x,z,t)=>strand.water(x,z,tide(),calm?0:t,state.world?.wind??.23,eye),onStep,calm);
    function immersion(actor,world,time){
      return IslandDamp.depth(actor,state.sea,strand,world.tide,calm?0:time,world.wind,eye);
    }
    function stepOnSand(seconds){
      // A first-person player leaves the same trail even when their body is hidden.
      const {x,z}=state;
      const active=x>=-35.9&&x<=-24.4&&z>9&&z<16.2&&!state.sea&&!state.arrival&&
        !state.room&&!state.rest&&!state.duet&&!state.tryOn&&!state.photoTarget;
      beachPose=active?walkingPose(visitorSteps,state,seconds,footing,calm):null;
      tracks.step(state,visitorSteps,beachPose,seconds);
      if(tracks.prints.length||tracks.splashes.length)tracks.tick(seconds,state.world?.rain||0);
    }
    const galleryFloor=(x,z)=>Math.abs(x)<4.15&&z>-.27&&z<2.37?.047:0;
    function drawNeighbors(seconds){
      if(!rigs.residents)return;
      for(const p of state.residents){
        if(state.rest?.posed.partner&&p.id===state.rest.partner.id)continue;
        if(state.rest&&Math.hypot(p.x-state.x,p.z-state.z)<1.18)continue;
        if(state.duet&&(p.id==='bima'||Math.hypot(p.x-state.x,p.z-state.z)<1.7))continue;
        const y=footing(p.x,p.z);
        if(!inFrame(p.x,y+1.05,p.z,1.8))continue;
        const root=trs([p.x,y+.005,p.z],rotation(Y,p.heading));
        const hasCoffee=p.id==='bima'&&state.bimaCoffee&&buffers.has('Travel');
        // Keep the inexpensive standing rig for distant figures and posed photos.
        const view=p===state.portraitPerson?state.view:'world';
        const near=view==='world'&&Math.hypot(p.x-eye[0],p.z-eye[2])<16;
        const step=near&&walkingPose(neighborSteps[p.id]??={}, {...p,y},seconds,footing,calm);
        const pose=step?
          poseResident(multiply(root,step.Body),{...p,speed:0},seconds,view,calm,hasCoffee):
          poseResident(root,p,seconds,view,calm,hasCoffee);
        if(step){
          duetMeshes??=prepareDuet();
          for(const {key,limb} of duetMeshes.walker(p.id))part(key,multiply(root,step[limb]),WHITE);
          // A free arm swings opposite the advancing leg. The other hand
          // continues to support its umbrella, flask or work tool.
          for(const end of ['L','R']){
            if(end==='L'?(pose.Tool||pose.Umbrella):(hasCoffee||p.gesture))continue;
            for(const arm of ['Arm.','Forearm.'])pose[arm+end]=multiply(root,step[arm+end]);
          }
        }
        if(pose.Flask)part('Travel',pose.Flask,WHITE,.12);
        for(const {name,meshName} of rigs.residents){
          if(!name.startsWith(p.id+'/')||(step&&name.includes('/Leg.')))continue;
          const matrix=pose[name.slice(p.id.length+1)];
          if(matrix)part(meshName,matrix,WHITE);
        }
      }
    }
    function outsideProps(seconds){
      if(buffers.has('model:bench'))for(const seat of seats){
        if(state.rest?.id!==seat.id&&inFrame(seat.x,.48,seat.z,1.35))part('model:bench',seat.root,WHITE);
      }
      if(state.rest){
        for(const [name,matrix,tint,emission] of state.rest.draws)part(name,matrix,tint,emission);
      }
      if(buffers.has('Table/Furniture')&&state.duet?.sample.kind!=='table'&&inFrame(37,.7,-2.6,2)){
        drawDesk(trs(IslandDuet.tableOrigin),-Math.PI,Math.PI,part);
      }
      if(state.duet){
        for(const [name,matrix,tint,emission] of state.duet.draws)part(name,matrix,tint,emission);
      }
      if(buffers.has('home:Home')&&inFrame(homeX,2.2,homeZ,5.4)){
        part('home:Home',home,WHITE);
        part('home:Lamps',home,WHITE,0,1);
        // Older cached houses have no envelope. The read action still works.
        for(const name of state.keepsakes)if(buffers.has('home:'+name))part('home:'+name,home,WHITE);
      }
      harbour(seconds);
      if(state.arrival)return;
      for(const [id,[x,z]] of Object.entries(stops)){
        part('ring',trs([x,.052,z],undefined,[.88,1,.88]),sortedColors[id],.54);
      }
      const display=globalThis.ISLAND_MAP.samples;
      for(const [id,[x,z]] of Object.entries(display.stands)){
        if(complete(id)||state.carried===id||state.carried?.id===id)continue;
        gemPart(id,trs([x,display.shelf,z]));
      }
      if(buffers.has('model:toy'))for(const {x,z,y,yaw,roll} of state.toys){
        const base=trs([x,footing(x,z)+y,z],rotation(Y,yaw));
        part('model:toy',joint(base,[0,.03,0],X,roll),WHITE);
      }
    }
    function legacyAvatar(root,pace){
      const limb=(type,key,x,y,z,sx,sy,sz,rx=0)=>part(type,multiply(root,trs([x,y,z],rotation([1,0,0],rx),[sx,sy,sz])),sortedColors[key]);
      // Back pack, pockets, shoulder straps, hat and limbs are genuine solids in the same depth buffer as the island.
      for(const side of [-1,1]){
        limb('round','pants',side*.15,.38,side*pace*.1,.25,.55,.26,side*pace*.35);
        limb('barrel','boot',side*.15,.14,side*pace*.17+.035,.30,.20,.36,side*pace*.1);
      }
      limb('barrel','jacket',0,.88,0,.73,.70,.43);
      limb('barrel','jacketLight',0,.61,0,.68,.10,.45);
      limb('barrel','collar',0,1.19,0,.45,.15,.37);
      limb('round','bag',0,.89,-.25,.59,.61,.32);
      limb('box','pocket',0,.82,-.39,.37,.20,.09);
      for(const side of [-1,1]){
        limb('round','jacket',side*.37,.96,-side*pace*.13,.23,.38,.26,-side*pace*.6);
        limb('round','skinLight',side*.39,.73,-side*pace*.24,.17,.23,.18,-side*pace*.62);
        limb('box','bag',side*.21,1.0,.196,.075,.36,.06);
      }
      limb('round','skinLight',0,1.46,.01,.58,.56,.52);
      limb('round','hair',0,1.52,-.06,.59,.51,.43);
      for(const side of [-1,1])limb('round','eye',side*.11,1.47,.245,.05,.065,.035);
      limb('round','skin',0,1.39,.26,.085,.07,.06);
      limb('barrel','hat',0,1.71,.03,.77,.07,.66);
      limb('round','hat',0,1.77,-.01,.56,.33,.5);
      limb('barrel','band',0,1.74,-.01,.57,.065,.51);
    }
    function joint(root,pivot,axis,angle){
      return multiply(root,multiply(trs(pivot,rotation(axis,angle)),trs(pivot.map(n=>-n))));
    }
    function drawCat(seconds){
      const cat=state.cat,pace=Math.min(1,Math.max(0,cat.speed||0)/1.55);
      const phase=Number.isFinite(cat.gait)?cat.gait:0;
      const breathing=calm?0:.007*Math.sin(seconds*2.6);
      const {x,z}=cat,heading=rotation(Y,cat.heading||0),y=footing(x,z)+.001;
      let root=trs([x,y,z],heading);
      if(x>=-36&&x<=-24.4&&z>9&&z<16.2){
        // Average across a paw span to avoid snapping between sand triangles.
        const h=(u,v)=>strand.sample(u,v)?.y??y;
        const n=V.unit([h(x-.12,z)-h(x+.12,z),.24,h(x,z-.12)-h(x,z+.12)]);
        const s=Math.sqrt(2+2*n[1]);
        root=multiply(trs([x,y,z],[n[2]/s,0,-n[0]/s,s/2]),trs([0,0,0],heading));
      }
      const fur=cat.damp?[1-.23*cat.damp,1-.2*cat.damp,1-.16*cat.damp]:WHITE;
      if(state.catGame){
        const {cue,amount}=state.catGame;
        const posed=catGamePose(root,cue,amount,seconds,calm,catAtRest,joint);
        for(const {name,meshName} of rigs.cat)part(meshName,posed[name],name==='Cat/Eyes'?WHITE:fur);
        return;
      }
      const action=globalThis.IslandCatLife?.pose(cat,seconds,calm);
      if(action&&catAtRest){
        const posed=catAtRest(root,action);
        if(action.paw)posed['Cat/Leg.FR']=joint(posed['Cat/Leg.FR'],[.052,.220,.106],X,-action.paw);
        for(const {name,meshName} of rigs.cat)part(meshName,posed[name],name==='Cat/Eyes'?WHITE:fur);
        return;
      }
      const age=seconds-(state.petAt??-Infinity);
      const pet=calm||age<0||age>1.7?0:Math.sin(age*Math.PI/1.7);
      for(const {name,meshName} of rigs.cat){
        let model=root;
        if(name.includes('/Leg.')){
          const foot=name.split('.')[1],front=foot[0]==='F',left=foot[1]==='L';
          const swing=Math.sin(phase+(left?0:Math.PI)+(front?0:Math.PI+.27))*pace;
          const shoulder=front?.052:.058;
          const paw=front&&!left?(cat.nuzzle||0)*.40+.57*pet:0;
          model=joint(root,[left?-shoulder:shoulder,front?.220:.204,front?.106:-.126],X,.63*swing-paw);
        }else if(name.includes('tail')){
          const sweep=(calm?0:.19*Math.sin(seconds*2.1))+.09*Math.sin(phase)*pace;
          model=joint(root,[0,.210,-.196],Y,sweep+state.greeting*.48+pet*.63);
        }else if(name.includes('Head')||name==='Cat/Eyes'){
          const pivot=[0,.245,.132];
          const notice=state.arrival?Math.max(0,Math.min(1,(state.arrival.time-10.4)/1.45)):
            Math.max(0,Math.min(1,(4.7-Math.hypot(state.x-cat.x,state.z-cat.z))/1.35));
          model=joint(root,pivot,X,breathing+pace*.045*Math.cos(phase*2)+(cat.nuzzle||0)*.31-.19*notice-.20*pet);
          if(!calm)model=joint(model,pivot,Z,.08*notice*Math.cos(seconds*1.5)+.23*pet);
          if(name==='Cat/Eyes'){
            const blink=calm?1:1-.94*Math.max(pet,Math.max(0,1-Math.abs(seconds%4.6-2)/.13));
            model=multiply(model,trs([0,.281*(1-blink),0],undefined,[1,blink,1]));
          }
        }else{
          model=multiply(root,trs([0,0,0],undefined,[1,1+breathing,1]));
        }
        part(meshName,model,name==='Cat/Eyes'?WHITE:fur);
      }
    }
    const passengerSteps={};
    function drawPassenger(actor,seconds){
      let root=trs([actor.x,actor.y+.001,actor.z],rotation(Y,actor.heading));
      if(actor.diver)root=joint(root,[0,.718,0],X,actor.diver.tilt);
      const pose=walkingPose(passengerSteps,actor,seconds,()=>actor.y,calm);
      duetMeshes??=prepareDuet();
      for(const {limb,key} of duetMeshes.walker('player')){
        if(actor.diver&&/Topi pantai|Laptop sling/.test(key))continue;
        part(key,multiply(root,pose[limb]),WHITE);
      }
      if(actor.diver&&buffers.has('model:dive-mask'))part('model:dive-mask',multiply(root,pose.Head),WHITE);
    }
    function drawVisitor(seconds){
      const amount=Math.min(1,Math.max(0,state.speed||0)/2.25);
      const phase=state.gait||0,pace=Math.sin(phase)*amount;
      const root=trs([state.x,state.y+.001,state.z],rotation(Y,state.heading||0));
      let body=root;
      if(rigs.player&&!state.tryOn&&state.view!=='pair'){
        const pose=beachPose||walkingPose(visitorSteps,state,seconds,state.room?galleryFloor:footing,calm);
        body=multiply(root,pose.Body);
        duetMeshes??=prepareDuet();
        for(const {limb,key} of duetMeshes.walker('player')){
          part(key,multiply(root,pose[limb]),WHITE);
        }
        if(state.carryingCoffee&&buffers.has('Travel'))part('Travel',multiply(body,trs(DrippyScene.travel)),WHITE);
      }else if(rigs.player){
        for(const {name,meshName} of rigs.player){
          const side=name.endsWith('.L')?-1:1;
          let model=body;
          if(state.tryOn){
            if(name.includes('/Leg.'))model=joint(root,[side*.1606,.671,0],Y,side*.09);
            if(name.includes('/Arm.'))model=joint(body,[side*.275,1.133,0],X,.05*side);
            if(name.includes('/Glasses')||name.includes('/Topi'))model=joint(body,[0,1.225,0],Y,-.08);
          }
          part(meshName,model,WHITE,state.tryOn?.28:0);
        }
        if(state.carryingCoffee&&!state.tryOn&&buffers.has('Travel')){
          part('Travel',multiply(body,trs(DrippyScene.travel)),WHITE);
        }
      }else legacyAvatar(root,pace);
      const carried=typeof state.carried==='string'?state.carried:state.carried?.id;
      if(sortedColors[carried])gemPart(carried,multiply(body,trs([0,.946,-.385])));
    }
    const swimPose=IslandSwimRig.create({trs,rotation,multiply,transform});
    function drawSwim(){
      if(!buffers.has('model:stroke'))return;
      const arms=swimPose(state.sea,calm,aspect);
      if(!arms.length)return;
      swimPass??=IslandSwimRig.renderer(gl,compile,programs);
      swimPass(arms,useMesh('model:stroke',true),viewProjection,state.sea,sunDirection,night,-1.85+tide(),calm);
    }
    function drawReef(seconds,photo=false){
      if(!reef){
        const src=globalThis.ReefRender;
        ceiling=compile(gl,SKY_V,src.surface,'uForward uRight uUp uNight uEye uTime',programs);
        reef=compile(gl,src.vertex,src.fragment,'uVP uModel uStroke uNight uEye uTime uLamp',programs);
      }
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      function light(shader){
        gl.useProgram(shader.program);gl.uniform3fv(shader.uEye,eye);
        gl.uniform1f(shader.uNight,night);gl.uniform1f(shader.uTime,calm?0:seconds%6000);
      }
      light(reef);
      gl.uniform4f(reef.uLamp,forward[0],forward[1],forward[2],state.sea.torch?1:0);
      gl.uniformMatrix4fv(reef.uVP,false,viewProjection);
      function meshAt(name,matrix,phase=0,stroke=0){
        gl.uniformMatrix4fv(reef.uModel,false,matrix);
        gl.uniform2f(reef.uStroke,phase,stroke);
        gl.drawArrays(gl.TRIANGLES,0,useMesh('sea:'+name,true));
      }
      meshAt('reef',basis);
      if(eye[0]<1&&buffers.has('sea:wreck'))meshAt('wreck',basis);
      for(const a of state.sea.animals){
        const scale=[a.size,a.size,a.size];
        let model=trs([a.x,a.y,a.z],rotation(Y,a.yaw),scale);
        if(a.pitch)model=multiply(model,trs([0,0,0],rotation(X,a.pitch)));
        meshAt(a.kind,model,a.phase,a.stroke||(a.kind==='turtle'?2:1));
      }
      light(ceiling);
      gl.uniform3fv(ceiling.uForward,forward);
      gl.uniform3fv(ceiling.uRight,horizontal.map(n=>n*aspect*tangent));
      gl.uniform3fv(ceiling.uUp,up.map(n=>n*tangent));
      gl.drawArrays(gl.TRIANGLES,0,useMesh('sky',false));
      if(!calm)breathPass??=ReefBreath.create(gl,compile,programs);
      breathPass?.draw(state.sea,viewProjection,canvas.width,canvas.height,tangent,night,calm);
      if(!photo)drawSwim();
    }
    function photographReef(seconds){
      if(lost||disposed||state.sea?.mode!=='snorkel')return false;
      drawReef(seconds,true);
      return true;
    }
    // Never write a posed limb, camera or heading
    // back to the walking simulation, even if texture upload is interrupted.
    function drawPeople(time,person,player,pair,chatFraming=null){
      brewer?.release();
      const live=state,view=lastView,room=lastRoom,clock=previousTime;
      const lens={eye,target,tangent,forward,horizontal,up,viewProjection,aspect,cw,ch};
      const posed={...person,speaking:time-(chatFraming?.since??time),gesture:pair&&!person.umbrella?1.34:0,glance:0,nod:0,speed:0};
      state={...live,...player,y:footing(player.x,player.z),view:pair?'pair':'conversation',
        room:null,arrival:null,sea:null,tryOn:false,photoTarget:null,portraitPerson:posed,chatFraming,
        residents:live.residents.map(p=>p.id===person.id?posed:p),
        speed:0,gear:null,transfer:null,greeting:0,carried:null,destination:null};
      try{render(time)}
      finally{
        state=live;lastView=view;lastRoom=room;previousTime=clock;
        ({eye,target,tangent,forward,horizontal,up,viewProjection,aspect,cw,ch}=lens);
      }
    }
    // A stable subject keeps the same sight line throughout a round.
    let catGame=null;
    function drawCatGame(cat,cue,amount,time,rect){
      if(lost||disposed||!rigs.cat||!catAtRest)return false;
      if(catGame?.subject!==cat)catGame={subject:cat,rect};
      Object.assign(catGame,{cue,amount});
      const live=state,view=lastView,room=lastRoom,clock=previousTime;
      const lens={eye,target,tangent,forward,horizontal,up,viewProjection,aspect,cw,ch};
      state={...live,catGame,cat:{...cat,speed:0},photoTarget:cat,view:'portrait',
        moving:false,speed:0,sea:null,arrival:null,tryOn:false,room:null,rest:null,
        carried:null,gear:null,transfer:null,destination:null,focusExhibit:null};
      try{render(time);return true}
      finally{
        state=live;lastView=view;lastRoom=room;previousTime=clock;
        ({eye,target,tangent,forward,horizontal,up,viewProjection,aspect,cw,ch}=lens);
      }
    }
    function drawDesk(root,west,east,draw){
      const {hinge,hingeY}=IslandDuet;
      const paper=state.duet?.sample.kind==='table'?.24+night*.48:0;
      draw('Table/Furniture',root,WHITE,.13*night);
      draw('Table/Chart',root,WHITE,paper);
      draw('Table/West',joint(root,[-hinge,hingeY,0],Z,west),WHITE,paper);
      draw('Table/East',joint(root,[hinge,hingeY,0],Z,east),WHITE,paper);
    }
    const catAtRest=globalThis.IslandBenchCat?.create({trs,joint,multiply,rotation});
    function drawRest(time,rest,cat,print=false){
      if(disposed||lost)return;
      const {root}=seats.find(b=>b.id===rest.id);
      const draws=[['model:bench',root,WHITE,.08*night]];
      const posed=rest.partner?IslandRest.pair(rest,calm):{visitor:rest.actor,jingga:rest.jingga};
      const person=(actor,sample)=>{
        duetMeshes??=prepareDuet();
        const matrices=duetMeshes.pose(sample);
        for(const {key,limb} of duetMeshes.role(actor))
          draws.push([key,multiply(root,matrices[limb]),WHITE,.075+.19*night]);
      };
      if(!rest.panorama)person('player',posed.visitor);
      if(posed.partner)person(rest.partner.id,posed.partner);
      if(posed.jingga){
        const matrices=catAtRest(root,posed.jingga);
        for(const {name,meshName} of rigs.cat)draws.push([meshName,matrices[name],WHITE,.08+.23*night]);
      }
      Object.assign(rest,{root,draws,posed});
      setState({rest,cat,view:'rest',room:null,x:root[12],y:root[13],z:root[14],destination:null,
        photoTarget:null,moving:false,speed:0,greeting:0,gear:null,transfer:null,beachLook:null});
      if(print)render(time,true);
      else draw(time);
    }
    function prepareDuet(){
      // Split and upload each resident's joints only on their first appearance.
      const roles=new Map();
      function role(actor){
        if(roles.has(actor))return roles.get(actor);
        const parts=[],id=actor==='player'?'player':'residents';
        for(const {name,meshName} of rigs[id]){
          if(id==='residents'&&!name.startsWith(actor+'/'))continue;
          const src=vertices[meshName];
          for(const [limb,block] of Object.entries(IslandDuetRig.split(name,src))){
            const key=block===src?meshName:'duet:'+meshName+':'+limb;
            if(block!==src){
              vertices[key]=block;
              if(buffers.has(key))refreshMesh(key,block);
              else buffers.set(key,makeBuffer(block));
            }
            parts.push({limb,key});
          }
        }
        roles.set(actor,parts);
        return parts;
      }
      // Reuse the elbow and knee splits. Only the ankles need additional
      // buffers. The same wardrobe invalidation covers both seated and moving poses.
      const walkers=new Map();
      function walker(actor){
        if(walkers.has(actor))return walkers.get(actor);
        const parts=[];
        for(const segment of role(actor)){
          const {limb,key}=segment;
          if(!limb.startsWith('Shin.')){
            if(actor==='player'||limb.startsWith('Leg.'))parts.push(segment);
            continue;
          }
          const [calf,shoe]=IslandGait.splitShoe(vertices[key]);
          for(const [bone,block] of [[limb,calf],['Shoe.'+limb.at(-1),shoe]]){
            const name='walk:'+actor+':'+bone;
            vertices[name]=block;
            if(buffers.has(name))refreshMesh(name,block);
            else buffers.set(name,makeBuffer(block));
            parts.push({limb:bone,key:name});
          }
        }
        walkers.set(actor,parts);
        return parts;
      }
      return {role,walker,pose:IslandDuetRig.create({trs,joint,multiply,rotation})};
    }
    // Find an unobstructed two-shot near Bima without changing either walker's coordinates.
    function handoffRoot(person,player){
      const original=eye;
      try{
        const centerX=(person.x+player.x)*.5,centerZ=(person.z+player.z)*.5;
        // Flower beds are passable on the trail, but should not hide either person's feet.
        const beds=Object.entries(buildings).filter(([name])=>name.startsWith('Vegetation/Flower garden'))
          .flatMap(([,blocks])=>boundedBlocks(blocks)).filter(({lower,upper})=>
            centerX>lower[0]-2&&centerX<upper[0]+2&&centerZ>lower[2]-2&&centerZ<upper[2]+2);
        const yaw=Math.atan2(player.x-person.x,player.z-person.z)+Math.PI/2;
        let root,best=-Infinity;
        candidates:for(const shift of [[0,0],[.65,0],[-.65,0],[0,.66],[0,-.66],[1,0],[0,1]]){
          const x=centerX+shift[0],z=centerZ+shift[1];
          for(const turn of [0,Math.PI,.55,-.55,Math.PI+.55,Math.PI-.55,1.57,-1.57]){
          const a=yaw+turn,m=trs([x,footing(x,z)+.002,z],rotation(Y,a));
          eye=transform(m,0,1.48,2.75,1).slice(0,3);
          let score=1;
          for(const side of [-1,1]){
            const head=transform(m,.477*side,1.3,0,1);
            if(!IslandPlay.walkable(head[0],head[2]))score-=.36;
            if(beds.some(({lower,upper})=>head[0]>lower[0]-.27&&head[0]<upper[0]+.27&&
              head[2]>lower[2]-.27&&head[2]<upper[2]+.27))score-=.2;
            const ray=V.sub(head,eye),len=Math.hypot(...ray);
            score=Math.min(score,pickGeometry(V.unit(ray),len).distance/len);
          }
          if(score>best){best=score;root=m}
          if(score>.999)break candidates;
          }
        }
        return root;
      }finally{eye=original}
    }
    function drawDuet(time,person,player,sample,framing){
      if(disposed||lost||!rigs.player||!rigs.residents||!buffers.has('Travel'))return null;
      if(sample.kind==='table'&&!buffers.has('Table/Furniture'))return null;
      brewer?.release();
      duetMeshes??=prepareDuet();
      const {role,pose}=duetMeshes,draws=[];
      const root=sample.kind==='table'?trs(IslandDuet.tableOrigin):(framing.root??=handoffRoot(person,player));
      const live=state,view=lastView,room=lastRoom,clock=previousTime;
      const lens={eye,target,tangent,forward,horizontal,up,viewProjection,aspect,cw,ch};
      state={...live,duet:{sample,root,draws},x:root[12],y:root[13],z:root[14],view:'duet',
        room:null,arrival:null,sea:null,tryOn:false,photoTarget:null,destination:null,gear:null};
      try{
        if(sample.kind==='table')drawDesk(root,sample.west,sample.east,(...args)=>draws.push(args));
        for(const id of ['player','bima']){
          const actor=pose(sample[id]);
          for(const {key,limb} of role(id))draws.push([key,multiply(root,actor[limb]),WHITE,.085+.16*night]);
        }
        if(!buffers.has('duet:Vessel')){
          for(const [name,block] of Object.entries(IslandDuetRig.splitFlask(vertices.Travel))){
            vertices['duet:'+name]=block;
            buffers.set('duet:'+name,makeBuffer(block));
          }
        }
        const flask=IslandDuet.flask(sample,{trs,rotation,multiply,joint});
        for(const [name,matrix] of Object.entries(flask))
          draws.push(['duet:'+name,multiply(root,matrix),WHITE,.15+night*.2]);
        render(time);
        const corner=(x,z)=>project(...transform(root,x,.766,z,1));
        return {start:corner(-.48,.445),end:corner(.48,.889),spine:corner(0,.667)};
      }finally{
        state=live;lastView=view;lastRoom=room;previousTime=clock;
        ({eye,target,tangent,forward,horizontal,up,viewProjection,aspect,cw,ch}=lens);
      }
    }
    function drawBrew(target,sample={}){
      if(disposed||lost||!hasModel('drippy')||!target)return false;
      brewer??=DrippyScene.create({gl,compile:(v,f,names)=>compile(gl,v,f,names,programs),useMesh,
        shadow,shadowFbo,shadowTex,shadowSize,haveShadow,identity,joint,trs,multiply,lookAt,ortho});
      // The island shadow map is borrowed by the tabletop while the world is paused.
      try{return brewer.draw(target,sample,night,()=>render(previousTime??0))}
      finally{shadowNight=null}
    }
    function draw(time=0){
      calm=IslandControls.motion.matches;
      if(disposed||lost)return;
      brewer?.release();
      if(!state.tryOn){render(time);return}
      // A fitting is a view of the visitor at the landing. Leave the real
      // location, orientation, camera and ongoing activity completely intact.
      const live=state,view=lastView,room=lastRoom,clock=previousTime,oldEye=eye,oldTarget=target,oldTangent=tangent;
      const z=21.4;
      state={...live,x:0,y:footing(0,z),z,heading:Math.PI+live.turn,view:'visitor',
        speed:0,gait:0,greeting:0,room:null,photoTarget:null,sea:null,arrival:null,
        destination:null,gear:null,transfer:null,carried:null,cat:null,toys:[],residents:[]};
      try{render(time)}
      finally{
        state=live;lastView=view;lastRoom=room;previousTime=clock;
        eye=oldEye;target=oldTarget;tangent=oldTangent;
      }
    }
    function render(time,forPostcard=false){
      const seconds=Number.isFinite(time)?time:0;
      const goal=state.world?.night??(nightMode?1:0);
      const dt=previousTime===null?0:Math.min(.16,Math.max(0,seconds-previousTime));
      night=calm?goal:night+Math.sign(goal-night)*Math.min(Math.abs(goal-night),dt*1.45);
      camera(seconds,forPostcard);
      if(state.sea?.mode==='snorkel'){drawReef(seconds);return}
      gustTime=seconds%6000;
      gust=IslandWind.sample(gustTime,state.world?.wind??.23,calm||!!state.room);
      updateShadows();
      const showPlayer=!state.sea&&!state.arrival&&!walkingView()&&!state.photoTarget&&!(state.room&&Number.isInteger(state.focusExhibit));
      stepOnSand(seconds);
      poseActors(seconds,showPlayer);
      const actorLight=castActors();
      const mirrorStrength=reflectBay();
      gl.viewport(0,0,canvas.width,canvas.height);
      const indoor=!!state.room,background=backdrops[state.room]||[.65,.84,.85];
      const afterDark=indoor?[.18,.15,.14]:[.15,.21,.29];
      gl.clearColor(...background.map((c,i)=>c+(afterDark[i]-c)*night),1);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      if(!calm)windOffset+=dt*1.95*(state.world?.wind||0);
      useClimate(main);breeze(main);gl.uniformMatrix4fv(main.uVP,false,viewProjection);
      gl.uniformMatrix4fv(main.uLight,false,lightMatrix);gl.uniform3fv(main.uEye,eye);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shadowTex);
      gl.uniformMatrix4fv(main.uActorLight,false,actorLight||basis);
      gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,actorLight?actorTarget.texture:shadowTex);
      gl.uniform1i(main.uActors,3);gl.uniform1f(main.uActorSize,actorLight?actorSize:0);gl.activeTexture(gl.TEXTURE0);
      const absent=[0,-10,0];
      const contact=state.sea?.passenger||(showPlayer&&state.view!=='conversation'?state:null);
      gl.uniform3fv(main.uBoots,contact?[contact.x,contact.y,contact.z]:absent);
      gl.uniform1f(main.uTide,tide());
      const seated=state.rest?.posed;
      gl.uniform3fv(main.uLocals,state.residents.length===3?state.residents.flatMap(p=>
        seated?.partner&&p.id===state.rest.partner.id?
          transform(state.rest.root,seated.partner.x,0,seated.partner.z,1).slice(0,3):
          [p.x,footing(p.x,p.z),p.z]):[...absent,...absent,...absent]);
      gl.uniform3fv(main.uPaws,seated?.jingga?
        transform(state.rest.root,seated.jingga.x,seated.jingga.y,seated.jingga.z,1).slice(0,3):!indoor&&state.cat?[state.cat.x,footing(state.cat.x,state.cat.z),state.cat.z]:absent);
      gl.uniform1i(main.uShadow,0);gl.uniform1f(main.uHaveShadow,!indoor&&haveShadow?1:0);gl.uniform1f(main.uIndoor,indoor?1:0);
      if(indoor){
        if(buffers.has('model:'+state.room))part('model:'+state.room,basis,WHITE);
      }else{
        drawLandscape(seconds);
        drawTrailProps(seconds);outsideProps(seconds);
      }
      const scene=state.room||'world';
      if(buffers.has(scene+':window'))part(scene+':window',basis,WHITE,0,.34);
      if(buffers.has(scene+':lamp'))part(scene+':lamp',basis,WHITE,0,1);
      if(!state.arrival&&state.destination&&!state.photoTarget&&state.focusExhibit===null){
        const {x,z}=state.destination,cycle=calm?.5:(seconds*.95)%1,r=.27+.14*cycle;
        const y=state.room?0:(window.IslandPlay?.groundHeight(x,z)||0);
        part('ring',trs([x,y+.068,z],undefined,[r,1,r]),sortedColors.data,.65);
      }
      for(const draw of actors)part(...draw);
      if(indoor)drawArtwork(state.room);
      else drawAlbum();
      // Fill uncovered pixels last so opaque ground and boats reject expensive water fragments.
      if(!indoor){
        if(forward[1]+tangent*up[1]>-.12){
          useClimate(sky);gl.uniform1f(sky.uPixelAngle,2*tangent/canvas.height);gl.uniform3fv(sky.uForward,forward);
          gl.uniform3fv(sky.uRight,horizontal.map(n=>n*aspect*tangent));gl.uniform3fv(sky.uUp,up.map(n=>n*tangent));
          gl.uniform1f(sky.uTime,calm?0:seconds%6000);gl.drawArrays(gl.TRIANGLES,0,useMesh('sky',false));
        }
        useClimate(water);gl.uniform1f(water.uTide,tide());gl.uniformMatrix4fv(water.uVP,false,viewProjection);gl.uniform1f(water.uTime,calm?0:seconds%6000);gl.uniform3fv(water.uEye,eye);
        gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,canReflect?reflection:shadowTex);
        gl.uniform1i(water.uReflection,0);gl.uniform1f(water.uReflect,mirrorStrength);
        gl.uniform2f(water.uScreen,canvas.width,canvas.height);
        gl.uniform1f(water.uWind,state.world?.wind??.23);
        gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,waves);
        gl.uniform1i(water.uWaves,1);gl.activeTexture(gl.TEXTURE0);
        const hull=state.sea?.hull||state.arrival?.boat;
        gl.uniform1f(water.uBoat,hull&&state.sea?.mode!=='surf'?1:0);
        gl.uniform1f(water.uSurf,state.sea?.mode==='surf'?(state.sea.swell??1):0);
        const cycle=calm?.42:(state.sea?.time||0)%3.6/3.6;
        gl.uniform2f(water.uSet,2.8+cycle*6.2,(state.sea?.lineup||0)*Math.min(1,cycle*5,(1-cycle)*4));
        if(hull)gl.uniform4f(water.uHull,hull.x,hull.z,hull.yaw,hull.wake);
        else gl.uniform4f(water.uHull,0,0,0,0);
        // Keep the extra tessellation of the surf break off the first load.
        const surfing=state.sea?.mode==='surf';
        if(surfing&&!buffers.has('break')){
          vertices.break=seaMesh(true,shelf.edges);buffers.set('break',makeBuffer(vertices.break));
        }
        const count=useMesh(surfing?'break':'sea',false);
        gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,36,12);
        gl.drawArrays(gl.TRIANGLES,0,count);
        if(lake){
          useClimate(lake);gl.uniformMatrix4fv(lake.uVP,false,viewProjection);
          gl.uniformMatrix4fv(lake.uLight,false,lightMatrix);gl.uniform3fv(lake.uEye,eye);
          gl.uniform1f(lake.uTime,calm?0:seconds%6000);
          gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shadowTex);
          gl.uniform1i(lake.uShadow,0);gl.uniform1f(lake.uHaveShadow,haveShadow?1:0);
          gl.drawArrays(gl.TRIANGLES,0,useMesh('lake',true));
        }
        if(!calm){
          const cat=state.cat;
          let spray=state.sea?.spray;
          if(!spray?.length&&cat?.shake>0&&inFrame(cat.x,footing(cat.x,cat.z),cat.z,.85))
            spray=IslandCatLife.drops(cat,footing(cat.x,cat.z));
          if(spray?.length){
            trackPass??=IslandFootfalls.renderer(gl,compile,programs);
            trackPass.draw({prints:[],splashes:spray},viewProjection,night,horizontal,up,gust);
          }
        }
        if((tracks.prints.length||tracks.splashes.length)&&inFrame(-30,-1,13,7)){
          trackPass??=IslandFootfalls.renderer(gl,compile,programs);
          trackPass.draw(tracks,viewProjection,night,horizontal,up,gust);
        }
        if(state.sea?.mode==='swim')drawSwim();
        if(!state.duet?.sample.overhead)drawRain(seconds);
      }
    }
    // Only evaluate picking when the pointer is released, against the same Blender triangles shown onscreen.
    function hitBounds(ray,lower,upper,limit,origin){
      let near=.085,far=limit;
      for(let k=0;k<3;k++){
        if(Math.abs(ray[k])<1e-8){
          if(origin[k]<lower[k]||origin[k]>upper[k])return false;
        }else{
          const a=(lower[k]-origin[k])/ray[k],b=(upper[k]-origin[k])/ray[k];
          near=Math.max(near,Math.min(a,b));far=Math.min(far,Math.max(a,b));
          if(far<near)return false;
        }
      }
      return true;
    }
    function clearWater(animal){
      const delta=V.sub([animal.x,animal.y,animal.z],eye),d=Math.hypot(...delta);
      if(d<.15)return false;
      // The reticle first rejects animals outside its screen-space radius.
      const end=d-.04;
      return pickGeometry(V.unit(delta),end,reefObstacles).distance===end;
    }
    function pickGeometry(ray,limit,candidates=selections[state.room||'island'],origin=eye){
      let nearest=limit,result=null;
      for(const candidate of candidates){
        if(candidate.kind==='home'&&!atHome(candidate.id))continue;
        if(candidate.kind==='gear'&&candidate.id===state.gear)continue;
        for(const {vertices,lower,upper} of candidate.blocks){
          if(!hitBounds(ray,lower,upper,nearest,origin))continue;
          for(let i=0;i<vertices.length;i+=27){
            const a=vertices.subarray(i,i+3),b=vertices.subarray(i+9,i+12),c=vertices.subarray(i+18,i+21);
            const ab=V.sub(b,a),ac=V.sub(c,a),cross=V.cross(ray,ac),det=V.dot(ab,cross);
            if(Math.abs(det)<1e-7)continue;
            const offset=V.sub(origin,a),u=V.dot(offset,cross)/det;
            if(u<0||u>1)continue;
            const q=V.cross(offset,ab),v=V.dot(ray,q)/det;
            if(v<0||u+v>1)continue;
            const t=V.dot(ac,q)/det;
            if(t>.085&&t<nearest){nearest=t;result=candidate;}
          }
        }
      }
      return {distance:nearest,hit:result?.kind?{kind:result.kind,id:result.id}:null};
    }
    let tap=null,pinchDistance=0;
    const fingers=new Map();
    function span(){
      const [a,b]=fingers.values();
      return Math.max(4,Math.hypot(a.x-b.x,a.y-b.y));
    }
    const listeners=[];
    function listen(name,cb,options){canvas.addEventListener(name,cb,options);listeners.push(()=>canvas.removeEventListener(name,cb,options))}
    listen('pointerdown',e=>{
      if(state.tryOn||state.photoTarget||e.button!==0||fingers.size>=2)return;
      fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(fingers.size===2){
        tap=null;pinchDistance=span();canvas.setPointerCapture?.(e.pointerId);return;
      }
      tap={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,id:e.pointerId,moved:false};
      canvas.setPointerCapture?.(e.pointerId);
    });
    listen('pointermove',e=>{
      if(!fingers.has(e.pointerId))return;
      fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(fingers.size===2){
        const next=span();if(!state.arrival&&!state.sea)zoom(pinchDistance/next);pinchDistance=next;return;
      }
      if(!tap||tap.id!==e.pointerId)return;
      if(Math.hypot(tap.x-e.clientX,tap.y-e.clientY)>8)tap.moved=true;
      if(tap.moved&&!state.room&&!state.photoTarget){
        const gain=IslandControls.state.turn;
        const dx=(e.clientX-tap.lastX)*gain,dy=(e.clientY-tap.lastY)*gain;
        if(state.rest||state.arrival||state.sea)onLook(dx*.0055,-dy*.0055);
        else if(walkingView())look(dx*.0055,-dy*.0055);else onOrbit(-dx*.0085);
        tap.lastX=e.clientX;tap.lastY=e.clientY;
      }
    });
    function cancelTouch(e){
      fingers.delete(e.pointerId);
      if(tap?.id===e.pointerId)tap=null;
    }
    listen('pointercancel',cancelTouch);
    listen('lostpointercapture',cancelTouch);
    listen('wheel',e=>{
      if(state.tryOn||document.activeElement!==canvas||state.arrival||state.sea||state.room||state.photoTarget||e.ctrlKey||e.metaKey)return;
      e.preventDefault();
      const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?ch:1);
      zoom(Math.exp(Math.max(-.45,Math.min(.45,delta*.0015))));
    },{passive:false});
    listen('pointerup',e=>{
      fingers.delete(e.pointerId);
      if(!tap||tap.id!==e.pointerId)return;const moved=tap.moved||Math.hypot(tap.x-e.clientX,tap.y-e.clientY)>8;tap=null;
      if(moved||state.tryOn||state.arrival)return;
      if(state.rest){
        const {root,posed:{jingga}}=state.rest;
        if(jingga?.pettable&&!state.rest.panorama){
          const head=project(...transform(root,...jingga.head,1));
          const rect=canvas.getBoundingClientRect();
          if(head.visible&&Math.hypot(e.clientX-rect.x-head.x*rect.width,e.clientY-rect.y-head.y*rect.height)
            <Math.max(38,Math.min(cw,ch)*.145))onPick(0,0,{kind:'pet'});
        }
        return;
      }
      if(state.sea){
        const rect=canvas.getBoundingClientRect();
        onPick(e.clientX-rect.left,e.clientY-rect.top,{kind:'sea'});return;
      }
      const r=canvas.getBoundingClientRect(),u=((e.clientX-r.left)/r.width*2-1)*aspect*tangent,v=(1-(e.clientY-r.top)/r.height*2)*tangent;
      const ray=V.unit(forward.map((f,i)=>f+u*horizontal[i]+v*up[i]));
      const planeY=state.room?0:-1.85+tide();
      const floor=ray[1]<-.001?(planeY-eye[1])/ray[1]:Infinity;
      const {distance,hit}=pickGeometry(ray,floor);
      if(!state.room&&landing&&buffers.has('model:launch')){
        const b=moored,toBoat=V.sub([b.x,b.y+.3+tide(),b.z],eye),d=V.dot(ray,toBoat);
        if(d>0&&d<distance+1&&V.dot(toBoat,toBoat)-d*d<1.42){
          onPick(b.x,b.z,{kind:'boat'});return;
        }
      }
      if(!state.room&&!state.photoTarget&&state.cat&&state.cat.ready!==false&&lastView!=='map'){
        const c=state.cat,centre=[c.x,footing(c.x,c.z)+.18,c.z],toCat=V.sub(centre,eye);
        const depth=V.dot(ray,toCat),radius=Math.max(.27,depth*tangent*44/ch);
        if(depth>0&&depth<=Math.min(6,distance+radius)&&V.dot(toCat,toCat)-depth*depth<radius*radius){
          onPick(c.x,c.z,{kind:'cat'});return;
        }
      }
      if(!state.room&&!state.photoTarget&&rigs.residents){
        for(const p of state.residents){
          const floor=footing(p.x,p.z);
          for(const y of [.36,.86,1.34]){
            const offset=V.sub([p.x,floor+y,p.z],eye),depth=V.dot(ray,offset);
            const r=Math.max(.34,depth*tangent*38/ch);
            if(depth>.1&&depth<Math.min(19,distance+r)&&V.dot(offset,offset)-depth*depth<r*r){
              onPick(p.x,p.z,{kind:'resident',id:p.id});return;
            }
          }
        }
      }
      if(Number.isFinite(distance))onPick(eye[0]+distance*ray[0],eye[2]+distance*ray[2],hit);
    });
    function releasePointers(){tap=null;fingers.clear();pinchDistance=0}
    listen('islandrelease',releasePointers);
    listen('webglcontextlost',e=>{e.preventDefault();lost=true;releasePointers()});
    listen('webglcontextrestored',()=>{if(!disposed)try{init();draw(previousTime||0)}catch(err){onError(err.message)}});
    function destroy(){
      disposed=true;listeners.forEach(remove=>remove());
      Object.values(artworks).flat().forEach(releaseArtwork);
      if(lost)return;
      trackPass?.release();
      breathPass?.release();
      brewer?.release();
      for(const b of buffers.values()){gl.deleteBuffer(b.buffer);if(b.mask)gl.deleteBuffer(b.mask)}
      programs.forEach(p=>gl.deleteProgram(p));
      gl.deleteTexture(soil);gl.deleteTexture(trail);gl.deleteTexture(waves);
      gl.deleteBuffer(palmData.buffer);
      for(const p of patches)gl.deleteBuffer(p.weights);
      gl.deleteFramebuffer(actorTarget.fbo);gl.deleteRenderbuffer(actorTarget.depth);gl.deleteTexture(actorTarget.texture);
      gl.deleteFramebuffer(shadowFbo);gl.deleteRenderbuffer(shadowDepth);gl.deleteTexture(shadowTex);
      gl.deleteFramebuffer(reflectFbo);gl.deleteRenderbuffer(reflectDepth);gl.deleteTexture(reflection);
    }
    try{init();draw(0)}catch(error){onError(error.message);destroy();throw error}
    return {setState,project,clearWater,photographReef,footing,immersion,draw,drawRest,drawBrew,drawDuet,drawPeople,drawCatGame,setAlbum,axes,zoom,look,facePoint,watchCat,installModel,hasModel,destroy};
  }
  window.IslandEngine={mount,createContext,setNight,get night(){return nightMode}};
})();

;
// PKW2 for flat-shaded island models. See work/compact_world.py for the writer.
// The ordinary GLB loader is also used after expansion.
(() => {
  'use strict';
  function decode(bytes){
    function invalid(){throw Error('Invalid packed island model')}
    if(bytes.byteLength<32)invalid();
    const input=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    const length=input.getUint32(12,true),base=28+input.getUint32(16,true);
    if(input.getUint32(0,true)!==0x32574b50||input.getUint32(4,true)!==0x46546c67||
       input.getUint32(8,true)!==2||length>64*1024*1024||length%4||base%4||
       base>=length||base+16>bytes.length||input.getUint32(base,true)!==0x004e4942)invalid();
    // The topology stream and the three coordinate streams advance independently.
    const x=input.getUint32(base+4,true),y=input.getUint32(base+8,true),z=input.getUint32(base+12,true);
    if(x<=base+16||y<x||z<y||z>bytes.length)invalid();
    const stream={at:base+16,end:x};
    const axes=[{at:x,end:y},{at:y,end:z},{at:z,end:bytes.length}];
    const result=new Uint8Array(length);
    result.set(bytes.subarray(4,base+4));
    const words=new Int32Array(result.buffer,base),xyz=new Float32Array(result.buffer,base);
    const indices=new Uint16Array(result.buffer,base),normals=[];
    const last=new Int32Array(3);
    function uint(source=stream){
      let value=0,shift=0;
      while(true){
        if(source.at>=source.end)invalid();
        const b=bytes[source.at++];
        if(shift===28&&b>15)invalid();
        value|=(b&127)<<shift;
        if(b<128)return value>>>0;
        shift+=7;
      }
    }
    function delta(source){
      const v=uint(source);
      return (v>>>1)^-(v&1);
    }
    const limit=length-base;
    for(let offset=0;offset<limit;){
      const code=uint(),kind=code&3,count=code>>>2;
      const end=offset+count*(kind===0?1:kind===2?2:12);
      if(!count||end>limit||kind&&offset%4)invalid();
      if(kind===0){
        result.set(bytes.subarray(stream.at,stream.at+count),base+offset);stream.at+=count;
      }else if(kind===1){
        for(let i=offset/4;i<end/4;i+=3){
          const back=uint();
          if(back){
            if(back<3||back>i)invalid();
            words[i]=words[i-back];words[i+1]=words[i+1-back];words[i+2]=words[i+2-back];
          }else{
            for(let k=0;k<3;k++)words[i+k]=last[k]+=delta(axes[k]);
          }
        }
      }else if(kind===2){
        let index=0;
        for(let i=offset/2;i<end/2;i++){
          index+=delta();
          if(index<0||index>65535)invalid();
          indices[i]=index;
        }
      }else normals.push({start:offset/4,count});
      offset=end;
    }
    // Reconstruct face normals only after all position and index buffers exist.
    for(const {start,count} of normals){
      const points=uint()/4,n=uint(),idx=n?uint()/2:0,span=n||count;
      if(points%1||idx%1||span%3||points+3*count>xyz.length||idx+n>indices.length)invalid();
      for(let i=0;i<span;i+=3){
        const a=n?indices[idx+i]:i,b=n?indices[idx+i+1]:i+1,c=n?indices[idx+i+2]:i+2;
        if(a>=count||b>=count||c>=count)invalid();
        const p=points+3*a,q=points+3*b,r=points+3*c;
        const u=xyz[q]-xyz[p],v=xyz[q+1]-xyz[p+1],w=xyz[q+2]-xyz[p+2];
        const x=xyz[r]-xyz[p],y=xyz[r+1]-xyz[p+1],z=xyz[r+2]-xyz[p+2];
        const nx=v*z-w*y,ny=w*x-u*z,nz=u*y-v*x;
        const d=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;
        const A=start+3*a,B=start+3*b,C=start+3*c;
        xyz[A]=xyz[B]=xyz[C]=nx/d;
        xyz[A+1]=xyz[B+1]=xyz[C+1]=ny/d;
        xyz[A+2]=xyz[B+2]=xyz[C+2]=nz/d;
      }
      // Explicit corrections retain smooth shading and near-degenerate faces.
      const changes=uint();
      let vertex=-1;
      for(let i=0;i<changes;i++){
        vertex+=uint()+1;
        if(vertex>=count||stream.at+12>stream.end)invalid();
        result.set(bytes.subarray(stream.at,stream.at+12),base+4*(start+3*vertex));
        stream.at+=12;
      }
    }
    if(stream.at!==stream.end||axes.some(axis=>axis.at!==axis.end))invalid();
    return result;
  }
  globalThis.IslandCompactWorld={decode};
})();

;
// The web build supplies byte lengths and revisions. A source checkout uses
// plain GLBs and the single-file version never reaches the network.
(() => {
  'use strict';
  function meter(ids,files,display){
    const total=ids.reduce((sum,id)=>sum+(files[id]?.size||0),0);
    if(!total){display(null);return ()=>{}}
    const received=new Map();
    let bytes=0,percent=0;
    display(0);
    return (id,count)=>{
      if(!files[id])return;
      const previous=received.get(id)||0;
      const next=Math.min(count,files[id].size);
      if(next<=previous)return;
      received.set(id,next);bytes+=next-previous;
      const value=Math.floor(100*bytes/total);
      if(value>percent){percent=value;display(value)}
    };
  }

  async function unpack(response,info,decode,tick,expand){
    // Some servers already set Content-Encoding on a .gz file. In that case
    // fetch has decoded it. Otherwise decompress into a fixed size buffer.
    // Finish small responses before decoding. This keeps Chromium from
    // dropping their network handles while several short streams finish.
    // The much larger island stays streamed for incremental progress.
    const size=expand?info.compact.size:info.size;
    let stream=info.size<2**21?(await response.blob()).stream():response.body;
    if(!response.headers.get('Content-Encoding')?.includes('gzip')){
      stream=stream.pipeThrough(new decode('gzip'));
    }
    const reader=stream.getReader(),bytes=new Uint8Array(size);
    let at=0;
    try{
      while(true){
        const {value,done}=await reader.read();
        if(done)break;
        bytes.set(value,at);at+=value.length;
        if(at<size)tick(Math.floor(info.size*at/size));
      }
      if(at!==size)throw Error('Incomplete model');
      const model=expand?expand(bytes):bytes;
      if(model.byteLength!==info.size||new DataView(model.buffer,model.byteOffset).getUint32(0,true)!==0x46546c67)
        throw Error('Invalid GLB');
      tick(info.size);
      return model.byteOffset||model.byteLength!==model.buffer.byteLength?model.slice().buffer:model.buffer;
    }catch(error){
      await reader.cancel().catch(()=>{});
      throw error;
    }finally{
      reader.releaseLock();
    }
  }
  async function read(id,info,{signal,tick=()=>{},request:fetchModel=fetch,decode=globalThis.DecompressionStream,expand=globalThis.IslandCompactWorld?.decode}={}){
    // A reset during the first burst of downloads is safe to retry once.
    // Preserve the same URL and size. HTTP errors and aborts bypass this path.
    async function request(url,options){
      try{return await fetchModel(url,options)}
      catch(error){
        if(!(error instanceof TypeError)||signal?.aborted||globalThis.navigator?.onLine===false)throw error;
        await new Promise(resolve=>setTimeout(resolve,145+Math.random()*140));
        if(signal?.aborted)throw error;
        return fetchModel(url,options);
      }
    }
    const base='./'+id+'.glb',version=info?'?v='+info.version:'';
    if(info&&decode){
      if(info.compact&&expand){
        const small=await request(base+'.pkw.gz?v='+info.compact.version,{signal});
        if(small.ok){
          try{return await unpack(small,info,decode,tick,expand)}
          catch(error){if(signal?.aborted)throw error}
        }else if(small.status!==404)throw Error('Model gagal dimuat: '+id);
      }
      const bundle=await request(base+'.gz'+version,{signal});
      if(bundle.ok){
        try{return await unpack(bundle,info,decode,tick)}
        catch(error){if(signal?.aborted)throw error}
      }else if(bundle.status!==404){
        throw Error('Model gagal dimuat: '+id);
      }
    }
    const response=await request(base+version,{signal,cache:info?'default':'no-cache'});
    if(!response.ok)throw Error('Model gagal dimuat: '+id);
    const bytes=await response.arrayBuffer();
    tick(bytes.byteLength);
    return bytes;
  }
  const loader={meter,read};
  if(typeof module==='object'&&module.exports)module.exports=loader;
  else globalThis.IslandLoader=loader;
})();

;
// A cup can be brewed during any outing. Delivery is always the visitor's choice.
(() => {
  'use strict';
  const validCup=value=>[150,175,200].includes(value);
  const validPlot=value=>value==='A'||value==='B';
  const afterChoice=phase=>['route','return','done'].includes(phase);
  const duration=ms=>Number.isSafeInteger(ms)&&ms>0&&ms<86400000?{ms}:{};
  function create(saved){
    const restored=validCup(saved?.coffee)&&(['ready','carry','map'].includes(saved.phase)||
      (afterChoice(saved.phase)&&validPlot(saved.choice)));
    let phase=restored?saved.phase:'idle',coffee=restored?saved.coffee:null;
    let choice=afterChoice(phase)?saved.choice:null;
    let timing=restored?duration(saved.ms):{};
    const previous=saved?.last;
    let last=phase==='done'?{choice,coffee,...timing}:validCup(previous?.coffee)&&validPlot(previous.choice)?
      {choice:previous.choice,coffee:previous.coffee,...duration(previous.ms)}:null;
    return {
      get phase(){return phase},get coffee(){return coffee},get choice(){return choice},
      get last(){return last&&{...last}},
      get active(){return !['idle','ready','done'].includes(phase)},
      brew(volume,ms){
        if(this.active||!validCup(volume))return false;
        coffee=volume;timing=duration(ms);choice=null;phase='ready';return true;
      },
      pack(){
        if(phase!=='ready')return false;
        phase='carry';return true;
      },
      deliver(){
        if(phase!=='carry')return false;
        phase='map';return true;
      },
      recommend(key){
        if(!['map','route'].includes(phase)||!validPlot(key))return false;
        choice=key;phase='route';return true;
      },
      complete(key,steps){
        if(phase!=='route'||key!==choice||steps!==(choice==='A'?4:7))return false;
        phase='return';return true;
      },
      finish(){
        if(phase!=='return')return false;
        phase='done';last={choice,coffee,...timing};return true;
      },
      snapshot(){return {phase,coffee,choice,...timing,last:this.last}}
    };
  }
  globalThis.IslandCoffeeRun={create};
})();

;
// Dialogue is fiction set on the island. The two project links lead to the real exhibits.
(() => {
  'use strict';
  const lines={};
  function say(id,en){lines[id]=en;return id}
  const title=say('Kopi untuk Bima','Coffee for Bima');
  const next={
    idle:[say('Seduh bersama Dhika','Brew with Dhika'),say('Buatkan kopi dengan Drippy, lalu bantu Bima memilih rumah lewat Reloc.','Make coffee with Drippy, then help Bima pick a home with Reloc.')],
    ready:[say('Antar kopi ke Bima','Take the coffee to Bima'),say('Kopinya sudah siap. Bima masih menimbang dua tempat tinggal.','Coffee’s ready. Bima is still deciding between two homes.')],
    carry:[say('Cari Bima','Find Bima'),say('Kopi Bima ada di tasmu. Temui dia untuk melihat peta Reloc.','Bima’s coffee is in your bag. Find him to look at the Reloc map.')],
    map:[say('Ke meja bersama Bima','Walk with Bima'),say('Bandingkan waktu tempuh dan daerah banjir di kedua lokasi.','Compare the commute and flood zone around each home.')],
    route:[say('Lanjutkan rute Bima','Resume Bima’s route'),say('Susun jalan ke studio dari rumah pilihanmu.','Trace the path from your chosen home to the studio.')],
    return:[say('Ceritakan ke Dhika','Tell Dhika'),say('Dhika menunggu kabar darimu di teras.','Dhika is waiting to hear how it went at the pier.')],
    done:[say('Baca pesan Bima','Read Bima’s note'),say('Ada pesan untukmu di balik catatan seduh Drippy.','Bima left you a note on the back of the Drippy brew log.')]
  };
  const host={
    idle:say('Aku Dhika. Mau bantu bikin kopi untuk Bima? Dia mau pindah rumah dan minta ditemani melihat peta Reloc.',
      'I’m Dhika. Want to make coffee for Bima? He’s moving and could use another pair of eyes on the Reloc map.'),
    ready:say('Kopinya sudah siap. Tolong antar ke Bima, ya. Dia mau menunjukkan dua tempat tinggal di peta Reloc.',
      'The coffee’s ready. Could you take it to Bima? He has two places to show you on the Reloc map.'),
    carry:say('Tutup botolnya sudah rapat. Coba cari Bima sebelum kopinya dingin.',
      'The lid’s on tight. Let’s find Bima before the coffee gets cold.'),
    map:say('Bima tadi ragu. Satu rumah dekat studio, satu lagi jauh dari sungai. Sudah lihat petanya?',
      'Bima was torn. One home is near the studio, the other farther from the river. Have you seen the map?'),
    route:say('Bima masih perlu bantuanmu mencari jalan ke studio. Coba susuri simpangnya di meja peta.',
      'Bima still needs a hand finding his way to the studio. Try tracing it at the map table.')
  };
  const ending={
    A:say('Delapan menit dari Muara? Berarti Bima bisa mampir tiap pagi. Di Reloc, aku membuat arsiran banjir berhenti di batas area pilihanmu. Aku ingin kamu bisa melihat apa yang ada di dekat rumah itu.',
      'Eight minutes from the estuary? Bima can stop here every morning. In Reloc I made the flood shading stop at the edge of your selection, so you can see what’s near that home.'),
    B:say('Jadi Bima pilih Kebun. Enam menit lebih lama, tapi bagian yang kena arsiran lebih kecil. Aku menulis pengujian di Reloc supaya arsiran itu tetap di dalam lingkaran yang kamu pilih.',
      'So it’s the grove. Six extra minutes, but less of the area is shaded. I wrote tests in Reloc to make sure that shading stays inside the circle you choose.')
  };
  const thanks={
    A:say('Aku coba jalan dari Muara tadi pagi. Delapan menit, termasuk berhenti sebentar di dermaga. Besok aku yang bawakan kopi.',
      'I tried the walk from the estuary this morning. Eight minutes, even with a stop by the pier. Coffee’s on me tomorrow.'),
    B:say('Empat belas menit dari Kebun. Di tikungan kedua aku sudah bisa mencium wangi kopi dari kedai. Besok kita lewat sana bersama, ya.',
      'Fourteen minutes from the grove. By the second bend I could smell coffee from the stall. Let’s take that walk together tomorrow.')
  };
  const accept=say('Serahkan kopi ke Bima','Hand Bima the coffee');
  const bima=say('Wah, kopi dari teras! Sambil minum, boleh minta pendapatmu? Aku sedang memilih antara dua rumah.',
    'Is that coffee from the pier? Can I get your opinion while we drink it? I’m choosing between two homes.');
  const hint=say('Dhika · Timer Drippy membantuku mengingat tuangan berikutnya saat tanganku sibuk memegang ketel.',
    'Dhika · The Drippy timer reminds me when to pour while my hands are busy with the kettle.');
  const repeat=say('Seduh lagi bersama Dhika','Brew again with Dhika');
  const served=say('Tiga tuangan','Three pours');
  say('Seduhan','Brew log');
  say('Air','Water');say('Perjalanan ke studio','Walk to the studio');
  IslandI18n.addMessages(lines);
  function create({run,make,button,show,go,project}){
    function receipt(){
      const last=run.last;
      if(!last)return;
      const page=make('article','coffee-log');
      const line=(a,b)=>{
        const row=make('div','coffee-line');row.append(make('span','',a),make('strong','',b));return row;
      };
      const time=last.ms?' · '+(last.ms/1000).toFixed(1).replace('.',',')+' dtk':'';
      page.append(line('Drippy',served),line(last.ms?'Seduhan':'Air',last.coffee+' g'+time),
        line('Reloc',last.choice==='A'?'Muara':'Kebun'),line('Perjalanan ke studio',last.choice==='A'?'8 menit':'14 menit'),
        make('p','',thanks[last.choice]),make('b','','Bima'));
      const links=make('div','dlg-actions coffee-links');
      const ongoing=run.active||run.phase==='ready';
      const replay=button('primary',ongoing?next[run.phase][0]:repeat,ongoing?resume:()=>go('coffee'));replay.id='coffee-replay';
      links.append(replay,button('soft','Drippy',()=>project('drippy')),button('soft','Reloc',()=>project('reloc')));
      show('Drippy · Reloc',title,[page,links]);
    }
    function resume(){
      if(run.phase==='done')receipt();
      else go('errand');
    }
    return {
      get step(){return next[run.phase]},
      get phase(){return run.phase},
      get active(){return run.active},
      get hostLine(){return host[run.phase]||ending[run.choice]},
      get intro(){return host.idle},
      get title(){return title},
      get hint(){return hint},
      get logged(){return !!run.last},
      resume,receipt,
      // The coffee stays in the pack until the visitor chooses this line.
      bima(dialog){
        if(!['carry','map','route'].includes(run.phase))return;
        const action=button('primary coffee-handoff',run.phase==='carry'?accept:next[run.phase][0],()=>go('handoff'));
        action.id='coffee-hand';
        if(run.phase==='carry')IslandI18n.setText(dialog.querySelector('.friend-line'),bima);
        dialog.append(action);
      }
    };
  }
  globalThis.IslandCoffeeStory={create};
})();

;
// The scale and clock work even when the kettle preview is unavailable.
(() => {
  'use strict';
  const {addMessages,setText:text,setAttribute:label}=IslandI18n;
  addMessages({
    'Tahan untuk menuang':'Hold to pour','Tuang air':'Pour water','Lepas untuk jeda':'Release to pause',
    '{0} dtk':'{0} s','Waktu tuang':'Pour time','Tuangan terakhir':'Final pour','Takaran pas. Periksa timbangan.':'Right on target. Check the scale.',
    'Air terlalu banyak. Periksa timbangan untuk mengulang.':'Too much water. Check the scale to retry.',
    'Dhika · Basahi bubuknya dulu. Timer Drippy berjalan saat kamu menuang.':'Dhika · Wet the grounds first. Drippy times each pour.',
    'Dhika · Tuang pelan di tengah filter.':'Dhika · Aim for the center of the filter.',
    'Dhika · Tinggal satu tuangan lagi.':'Dhika · One last pour.',
    'Menyiapkan ketel…':'Getting the kettle ready…',
    'Model ketel belum tersedia. Timbangan tetap bisa digunakan.':'Kettle preview unavailable. You can still use the scale.',
    'Air {0} g':'Water {0} g',
    'Ketel dan kopi di teras':'Kettle and drip bag coffee',
    'Tiga tuangan selesai. Drippy mencatat waktu tuang {0} detik untuk {1} g air.':'Three pours. Drippy timed {0} seconds for {1} g of water.'
  });
  function mount({body,status,controls,ask,round,finish,loadBrew,b,element,mountButton}){
    const {signal}=round,quiet=IslandControls.motion;
    const picture=element('div','brew-view'),canvas=element('canvas'),loading=element('p','','Menyiapkan ketel…');
    label(canvas,'aria-label','Ketel dan kopi di teras');
    canvas.setAttribute('role','img');picture.append(canvas,loading);
    const panel=element('div','brew-measure'),read=element('div','ac-readout');
    const dose=element('div','ac-dose'),scale=element('strong'),target=element('span');
    const timer=element('time','brew-clock'),meter=element('progress','brew-progress');
    label(timer,'aria-label','Waktu tuang');label(meter,'aria-label','Tuang air');
    const head=element('div','brew-phase');
    head.append(read,timer);dose.append(scale,target);panel.append(head,dose,meter);body.append(picture,panel);
    const amounts=[5,10,25],pours=element('div','ac-pours');
    const hold=mountButton(pours,'Tahan untuk menuang',e=>{
      // Keyboard, switch controls and screen readers can activate the button without a pointer.
      if(e.detail===0&&!keyHeld)tap(5);
    },'brew-hold');
    hold.id='drippy-pour';
    const portion=amounts.map(n=>mountButton(pours,'+ '+n+' g',()=>tap(n),'ac-secondary'));
    controls.append(pours);
    const check=mountButton(controls,'Periksa timbangan',()=>{
      stop();
      const res=b.check();
      if(res==='lost'){finish(false,'Timbangan mencapai '+b.volume+' g. Resep meminta '+b.target()+' g pada tahap ini.');return}
      if(res==='won'){
        const ms=Math.round(b.pourTime(performance.now())),time=seconds(ms);
        finish(true,'Tiga tuangan selesai. Drippy mencatat waktu tuang '+time+' detik untuk '+b.volume+' g air.',{coffee:b.volume,ms});return;
      }
      if(res==='short'){text(status,'Masih kurang '+(b.target()-b.volume)+' g. Tambahkan air terlebih dahulu.');return}
      sync();
    },'ac-strong');
    ask(()=>{
      const left=b.target()-b.volume;
      if(left<=0)return [left?'Airnya sudah berlebih. Periksa takarannya lalu coba lagi.':'Pas. Sekarang periksa timbangannya.',check];
      const idx=amounts.findLastIndex(n=>n<=left);
      return ['Tambah '+left+' g lagi. Tuang '+amounts[idx]+' g dulu.',portion[idx]];
    });
    const seconds=ms=>(ms/1000).toFixed(1).replace('.',',');
    function tick(now){
      const n=(b.pourTime(now)/1000).toFixed(1);
      if(timer.dateTime==='PT'+n+'S')return;
      timer.dateTime='PT'+n+'S';
      text(timer,n.replace('.',',')+' dtk');
    }
    const prompts=['Dhika · Basahi bubuknya dulu. Timer Drippy berjalan saat kamu menuang.',
      'Dhika · Tuang pelan di tengah filter.','Dhika · Tinggal satu tuangan lagi.'];
    const phases=['Basahi bubuk','Tuang perlahan','Tuangan terakhir'];
    let frameId=0,held=false,keyHeld=false,pointer=null,drawing=null,previous=0,tilt=0,until=0;
    function sync(){
      const left=b.target()-b.volume;
      text(read,(b.stage+1)+' / 3 · '+phases[b.stage]);
      text(scale,b.volume+' g');text(target,'Target total '+b.target()+' g');
      meter.max=b.target();meter.value=b.volume;
      tick(performance.now());
      text(status,left===0?'Takaran pas. Periksa timbangan.':left<0?'Air terlalu banyak. Periksa timbangan untuk mengulang.':prompts[b.stage]);
      check.dataset.ready=String(left===0);
      hold.setAttribute('aria-disabled',String(left<=0));
      for(const item of portion)item.disabled=left<=0;
    }
    function request(){
      if(!frameId&&!document.hidden&&!signal.aborted)frameId=requestAnimationFrame(advance);
    }
    function tap(n){
      if(held||b.volume>=b.target()||!b.pour(n))return;
      const now=performance.now();
      b.timePour(now,390);until=now+390;sync();request();
    }
    function stop(){
      const now=performance.now();b.pausePour(now);tick(now);
      held=false;keyHeld=false;pointer=null;b.release();
      text(hold,'Tahan untuk menuang');hold.dataset.active='false';
      until=0;request();
    }
    function start(){
      if(held||b.volume>=b.target())return;
      tap(5);
      if(b.volume===b.target())return;
      held=true;previous=performance.now();b.timePour(previous);
      text(hold,'Lepas untuk jeda');hold.dataset.active='true';request();
    }
    function fallback(){
      if(signal.aborted)return;
      drawing=null;canvas.hidden=true;loading.hidden=false;
      text(loading,'Model ketel belum tersedia. Timbangan tetap bisa digunakan.');
    }
    function advance(now){
      frameId=0;
      if(signal.aborted||document.hidden||document.body.dataset.graphics==='lost')return;
      if(previous&&now-previous<1000/24){request();return}
      const dt=previous?Math.min(.1,(now-previous)/1000):.045;
      previous=now;
      if(held&&b.flow(dt)){
        sync();
        if(b.volume===b.target())stop();
      }
      tick(now);
      const goal=held||now<until?1:0;
      const change=Math.min(Math.abs(goal-tilt),dt/.22);
      tilt=quiet.matches?goal:tilt+Math.sign(goal-tilt)*change;
      if(drawing){
        const ratio=Math.min(devicePixelRatio||1,1.75);
        const width=Math.max(2,Math.round(picture.clientWidth*ratio)),height=Math.max(2,Math.round(picture.clientHeight*ratio));
        if(width!==canvas.width||height!==canvas.height){canvas.width=width;canvas.height=height}
        try{
          if(drawing(canvas,{pour:tilt,fill:b.volume/b.targets[2],time:quiet.matches?0:now/1000})){
            loading.hidden=true;canvas.hidden=false;
          }else fallback();
        }catch{fallback()}
      }
      if(held||goal||tilt>0)request();
      else previous=0;
    }
    const listen=(el,name,fn)=>el.addEventListener(name,fn,{signal});
    listen(hold,'pointerdown',e=>{
      if(e.button!==0||!e.isPrimary||held)return;
      hold.setPointerCapture?.(e.pointerId);pointer=e.pointerId;start();
    });
    for(const ev of ['pointerup','pointercancel','lostpointercapture'])listen(hold,ev,e=>{
      if(e.pointerId===pointer&&held)stop();
    });
    listen(hold,'keydown',e=>{
      if(e.key!==' '&&e.key!=='Enter')return;
      e.preventDefault();
      if(!e.repeat){keyHeld=true;start()}
    });
    listen(hold,'keyup',e=>{
      if(e.key===' '||e.key==='Enter'){e.preventDefault();if(keyHeld)stop()}
    });
    listen(hold,'contextmenu',e=>e.preventDefault());
    listen(hold,'blur',()=>{if(held)stop()});
    listen(window,'blur',stop);
    listen(window,'orientationchange',stop);
    listen(document,'islandgraphics',()=>{stop();previous=0;request()});
    listen(document,'visibilitychange',()=>{stop();previous=0});
    const sizing=new ResizeObserver(request);sizing.observe(picture);
    signal.addEventListener('abort',()=>{sizing.disconnect();cancelAnimationFrame(frameId);drawing=null},{once:true});
    canvas.hidden=true;sync();
    Promise.resolve(loadBrew?.()).then(render=>{
      if(signal.aborted)return;
      if(!render)throw new Error('No kettle');
      drawing=render;request();
    }).catch(fallback);
  }
  globalThis.IslandDrippy={mount};
})();

;
// The state machines are independent of the field instruments that display them.
(function(root){
  'use strict';
  const {setText:setWords,setAttribute:setLabel} = globalThis.IslandI18n || {
    setText(node, text){node.textContent=text},
    setAttribute(node, name, text){node.setAttribute(name,text)}
  };
  const sites={
    suar:{name:'Sandi mercusuar',shortName:'Sandi suar',label:'Baca sinyal',place:'Pantai Barat · Mercusuar',position:{x:-42,z:-1.6},color:'#f2b27a',description:'Perhatikan urutan kilatan tiga lampu di mercusuar, lalu kirim sinyal yang sama.'},
    pancing:{name:'Pancing pasang',shortName:'Pancing',label:'Pasang kail',place:'Pantai Barat · Dermaga',position:{x:-37,z:7.8},color:'#88cfcd',description:'Tunggu pelampung tenggelam. Gulung senar perlahan saat ikan mendekati dermaga.'},
    seduh:{name:'Seduh Drippy',shortName:'Seduh kopi',label:'Mulai seduh',project:'drippy',projectLabel:'Lihat aplikasi Drippy',place:'Kebun Kopi · Kedai',position:{x:0,z:-34.4},color:'#dcac84',description:'Di kedai kebun, timbang setiap tuangan air untuk menyeduh satu cangkir kopi.'},
    rute:{name:'Rute Reloc',shortName:'Rute Reloc',label:'Susun rute',project:'reloc',projectLabel:'Lihat aplikasi Reloc',place:'Tanjung Timur · Meja peta',position:{x:37,z:-1.6},color:'#99c69b',description:'Pada meja peta, cari jalan dari rumah ke kantor lewat simpang yang terbuka.'},
    bintang:{name:'Atlas bintang',shortName:'Atlas bintang',label:'Bidik rasi',place:'Tanjung Timur · Teleskop',position:{x:45,z:5.2},color:'#c0b0df',description:'Arahkan teleskop di ujung tanjung hingga bintang terlihat seperti pola di atlas.'},
    koneksi:{name:'Uji koneksi',shortName:'Uji koneksi',label:'Uji Wi-Fi',place:'Studio Selatan · Meja kerja',position:{x:12,z:29},color:'#a5c7b1',description:'Ukur jeda Wi-Fi di meja kerja. Pilih kanal dan waktu kirim untuk demo tim Reloc.'}
  };
  const choose=(list,random)=>list[Math.min(list.length-1,Math.floor(random()*list.length))];
  function signal(random=Math.random){
    const s={round:1,pattern:[],index:0,phase:'ready'};
    function newLamp(){
      let n=Math.floor(random()*3);
      if(s.pattern.at(-1)===n)n=(n+1+Math.floor(random()*2))%3;
      s.pattern.push(n);
    }
    for(let i=0;i<3;i++)newLamp();
    s.listen=()=>{if(['won','lost'].includes(s.phase))return;s.index=0;s.phase='listen'};
    s.answer=()=>{if(s.phase==='listen'){s.phase='answer';s.index=0}};
    s.choose=n=>{
      if(s.phase!=='answer')return 'wait';
      if(s.pattern[s.index]!==n)return s.phase='lost';
      if(++s.index<s.pattern.length)return 'next';
      if(s.round===3)return s.phase='won';
      s.round++;newLamp();s.phase='ready';return 'round';
    };
    return s;
  }
  function fishing(random=Math.random){
    const s={phase:'wait',time:0,biteAt:1.5+random()*1.4,tension:38,distance:9,stress:0};
    s.hook=()=>{
      if(s.phase==='wait')return 'early';
      if(s.phase!=='bite')return s.phase;
      s.phase='fish';s.time=0;return 'hooked';
    };
    s.tick=(seconds,pull=false)=>{
      if(!Number.isFinite(seconds)||seconds<=0)return;
      if(s.phase==='wait'){
        s.time+=seconds;
        if(s.time>=s.biteAt){s.phase='bite';s.time=0}
        return;
      }
      if(s.phase!=='fish')return;
      const dt=Math.min(seconds,.4);s.time+=dt;
      const tug=Math.sin(s.time*2.4)*3;
      s.tension=Math.max(0,Math.min(100,s.tension+((pull?25:-14)+tug)*dt));
      if(s.tension>=27&&s.tension<=76){
        s.distance=Math.max(0,s.distance-dt*(pull?2:.50));s.stress=Math.max(0,s.stress-dt);
      }else{
        s.stress+=dt;s.distance=Math.min(9,s.distance+dt*.12);
      }
      if(s.stress>2.2)s.phase='lost';else if(s.distance<=.01)s.phase='won';
    };
    return s;
  }
  function brew(random=Math.random){
    const targets=choose([[30,90,150],[35,105,175],[40,120,200]],random);
    const b={targets,dose:targets[2]/(targets[2]===175?17.5:targets[2]===200?16:15),stage:0,volume:0,phase:'brew'};
    b.target=()=>targets[b.stage];
    b.pour=amount=>{
      if(b.phase!=='brew'||![5,10,25].includes(amount)||b.volume>targets[2]+25)return false;
      b.volume+=amount;return true;
    };
    // Keep the wall clock independent from the rendering rate and grams on the scale.
    let total=0,since=0,until=0;
    b.pourTime=now=>total+Math.max(0,Math.min(now,until)-since);
    b.pausePour=now=>{total=b.pourTime(now);since=until=0};
    b.timePour=(now,duration=Infinity)=>{
      total=b.pourTime(now);since=now;until=Math.max(until,now+duration);
    };
    // Continuous pouring and the tap controls use the same 5 g scale.
    let elapsed=0;
    b.release=()=>{elapsed=0};
    b.flow=seconds=>{
      if(b.phase!=='brew'||b.volume>=b.target()||!Number.isFinite(seconds)||seconds<=0)return 0;
      elapsed+=Math.min(seconds,.25);
      const before=b.volume;
      while(elapsed>=.18&&b.volume<b.target()){
        elapsed-=.18;b.pour(5);
      }
      if(b.volume===b.target())b.release();
      return b.volume-before;
    };
    b.check=()=>{
      if(b.phase!=='brew')return b.phase;
      if(b.volume<b.target())return 'short';
      if(b.volume>b.target())return b.phase='lost';
      if(b.stage===2)return b.phase='won';
      b.stage++;return 'next';
    };
    return b;
  }
  const roads=[
    {start:15,end:4,closed:[1,6,7,13]},
    {start:19,end:0,closed:[2,6,12,13]},
    {start:16,end:9,closed:[1,6,13,18]}
  ];
  function route(random=Math.random,plot=null){
    // Both homes share one street plan. Each segment is two minutes on Bima's map.
    const map=plot==='A'||plot==='B'?{start:plot==='A'?1:4,end:15,closed:[16,12,5,9,2]}:choose(roads,random);
    const r={start:map.start,end:map.end,blocked:[...map.closed],trail:[map.start],phase:'walk'};
    const adjacent=(a,b)=>Math.abs(a%5-b%5)+Math.abs(Math.floor(a/5)-Math.floor(b/5))===1;
    r.at=()=>r.trail.at(-1);r.steps=()=>r.trail.length-1;
    r.solution=(from=r.start)=>{
      const queue=[[from]],seen=new Set([from]);
      for(let i=0;i<queue.length;i++){
        const path=queue[i],a=path.at(-1);
        if(a===r.end)return path;
        for(let b=0;b<20;b++)if(adjacent(a,b)&&!seen.has(b)&&!r.blocked.includes(b)){
          seen.add(b);queue.push([...path,b]);
        }
      }
      return [];
    };
    r.budget=r.solution().length-1;
    r.move=n=>{
      if(r.phase!=='walk')return 'wait';
      if(!Number.isInteger(n)||n<0||n>19||r.blocked.includes(n))return 'blocked';
      if(!adjacent(r.at(),n))return 'far';
      r.trail.push(n);
      if(n===r.end)return r.phase='won';
      if(r.steps()>=r.budget)return r.phase='lost';
      return 'step';
    };
    r.undo=()=>{if(r.phase!=='walk'||r.trail.length===1)return false;r.trail.pop();return true};
    return r;
  }
  const stars=[
    {x:13,y:19},{x:45,y:14},{x:81,y:21},{x:29,y:46},
    {x:65,y:49},{x:13,y:78},{x:45,y:82},{x:85,y:80}
  ];
  const plates=[
    {name:'Kapal layar',order:[5,0,1,4,6]}, {name:'Burung laut',order:[0,3,1,4,2]},
    {name:'Mata kail',order:[1,2,7,6,3]}
  ];
  function sky(random=Math.random){
    const plate=choose(plates,random),s={name:plate.name,order:plate.order,stars,index:0,misses:0,phase:'sky'};
    s.choose=n=>{
      if(s.phase!=='sky')return 'wait';
      if(n!==s.order[s.index]){s.misses++;return s.misses===3?s.phase='lost':'miss'}
      return ++s.index===s.order.length?s.phase='won':'next';
    };
    return s;
  }
  const channels=[1,6,11];
  const packets=[
    {name:'Pesan ke tim',verb:'Kirim pesan',slots:2,limit:80},
    {name:'Panggilan suara',verb:'Hubungkan suara',slots:3,limit:65},
    {name:'Demo layar Reloc',verb:'Bagikan layar',slots:3,limit:45}
  ];
  function connection(random=Math.random){
    const state={stage:0,phase:'scan',scanned:new Set(),misses:0};
    function prepare(){
      const job=packets[state.stage];
      state.job=job;
      state.scanned.clear();
      state.readings=channels.map(()=>Array.from({length:6},()=>Math.round(job.limit*(.65+random()*1.35))));
      // Reserve one quiet stretch even when every other sample is congested.
      const row=choose(state.readings,random),start=Math.floor(random()*(7-job.slots));
      for(let i=0;i<job.slots;i++)row[start+i]=Math.round(job.limit*(.45+.42*random()));
    }
    state.scan=channel=>{
      if(state.phase!=='scan'||!Number.isInteger(channel)||!channels.includes(channel))return null;
      state.scanned.add(channel);
      return state.readings[channels.indexOf(channel)].slice();
    };
    state.suggest=()=>{
      const {slots,limit}=state.job;
      for(const [index,row] of state.readings.entries()){
        for(let start=0;start+slots<=row.length;start++){
          if(row.slice(start,start+slots).every(ms=>ms<=limit))return {channel:channels[index],start};
        }
      }
      return null;
    };
    state.send=(channel,slot)=>{
      if(state.phase!=='scan'||!state.scanned.has(channel))return 'unscanned';
      const {slots,limit}=state.job;
      if(!Number.isInteger(slot)||slot<0||slot+slots>6)return 'range';
      const sample=state.readings[channels.indexOf(channel)].slice(slot,slot+slots);
      if(sample.some(ms=>ms>limit)){
        state.misses++;
        if(state.misses>=3)return state.phase='lost';
        return 'late';
      }
      if(state.stage===packets.length-1)return state.phase='won';
      state.stage++;prepare();return 'next';
    };
    prepare();return state;
  }
  const rules={signal,fishing,brew,route,sky,connection};
  const element=(tag,cls='',words)=>{const node=document.createElement(tag);node.className=cls;if(words!==undefined)setWords(node,words);return node};
  const mountButton=(parent,text,fn,cls='')=>{
    const b=element('button',cls,text);b.type='button';b.addEventListener('click',fn);parent.append(b);return b;
  };
  function diagram(parent,ratio,render){
    const c=element('canvas','ac-diagram');c.setAttribute('aria-hidden','true');c.width=720;c.height=Math.round(720*ratio);
    parent.append(c);const ctx=c.getContext('2d');
    return (...args)=>{if(!ctx)return;ctx.save();ctx.clearRect(0,0,c.width,c.height);ctx.scale(c.width/100,c.height/100);render(ctx,...args);ctx.restore()};
  }
  function line(ctx,points,color,width=1){
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineJoin='round';ctx.lineCap='round';
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
  }
  function rect(ctx,x,y,w,h,fill){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h)}
  function circle(ctx,x,y,r,color){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()}
  function polygon(ctx,points,color){
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=color;ctx.fill();
  }
  const sessions=new WeakMap();
  root.IslandI18n?.addMessages?.({
    'Minta petunjuk {0}':'Ask {0} for a hint',
    'Waktu habis sebelum sampai di studio. Coba hindari simpang bertanda silang.':'Time ran out before you reached the studio. Try avoiding the closed intersections.',
    'Kamu sampai di studio dalam {0} menit.':'You reached the studio in {0} minutes.',
    'Rumah':'Home','Kantor':'Office','Rumah Bima':'Bima’s home','Studio peta':'Map studio','studio peta':'map studio',
    'Muara · 8 menit':'Estuary · 8 min','Kebun · 14 menit':'Grove · 14 min',
    'Tiap ruas butuh 2 menit. Cari jalan ke studio dalam {0} menit.':'Each block takes 2 minutes. Reach the studio in {0} minutes.',
    'Dari Muara ke studio, 8 menit. Aku masih sempat mampir ke teras untuk minum kopi.':'Eight minutes from the estuary to my studio. I can stop for coffee at the pier.',
    'Dari Kebun ke studio, 14 menit. Aku bisa berangkat lebih awal dan tinggal lebih jauh dari sungai.':'Fourteen minutes from the grove to my studio. I can leave earlier and live farther from the river.',
    'Rute Bima sudah siap':'Bima’s route is ready','Kopi siap dibawa':'Coffee to go',
    'Kilatan selanjutnya berbentuk {0}.':'The next flash is a {0}.',
    'Tunggu sampai semua lampu padam.':'Wait until all the lights go out.',
    'Putar dulu pesan dari menara.':'Play the message from the tower first.',
    'Tambah {0} g lagi. Tuang {1} g dulu.':'You need another {0} g. Start with {1} g.',
    'Pas. Sekarang periksa timbangannya.':'Just right. Check the scale now.',
    'Airnya sudah berlebih. Periksa takarannya lalu coba lagi.':'That’s too much water. Check the scale and try again.',
    'Coba ke simpang {0}.':'Try intersection {0}.',
    'Jalan itu terlalu jauh. Mundur satu simpang.':'That road is too long. Go back one intersection.',
    'Aku melihat jeda di kanal {0}. Ukur dulu.':'I spotted a gap on channel {0}. Scan it first.',
    'Mulai dari slot {0} di kanal {1}.':'Start with slot {0} on channel {1}.',
    'Kirim sekarang, semua slotnya cukup cepat.':'Send now. Every slot is fast enough.',
    'Aku tandai bintang berikutnya di langit.':'I’ve marked the next star in the sky.',
    'Lempar kail di tepi dermaga.':'Cast your line from the edge of the pier.',
    'Pelampungnya masih di atas air.':'The float is still above water.',
    'Sekarang! Angkat kailnya.':'Now! Lift the hook.',
    'Ulur sebentar, senarnya mulai tegang.':'Let out some line. It’s getting tight.',
    'Gulung perlahan supaya ikan mendekat.':'Reel in gently to bring the fish closer.'
  });
  function open(id,{host,place,partner,plot=null,loadBrew,onComplete=()=>{},onClose=()=>{},onProject}){
    if(!Object.hasOwn(sites,id)||!host)throw Error('Pos permainan tidak ditemukan.');
    sessions.get(host)?.close();
    const site=sites[id],previous=document.activeElement;
    let closed=false,cleanup=()=>{};
    const lifetime=new AbortController();
    const top=element('header','ac-head'),info=element('div','ac-titles');
    const location=element('div','ac-port',place||site.place),heading=element('h2','ac-title',site.name);heading.id='activity-name';heading.tabIndex=-1;
    info.append(location,heading);
    if(partner)info.append(element('span','ac-partner','Bersama '+partner.name));
    top.append(info);
    if(globalThis.IslandI18n)top.append(globalThis.IslandI18n.dialogSwitch());
    const exit=mountButton(top,'×',()=>close(),'ac-close');setLabel(exit,'aria-label','Kembali ke peta');
    const content=element('section','ac-main');
    host.classList.add('field-activity');host.dataset.activity=id;
    host.setAttribute('aria-labelledby',heading.id);host.replaceChildren(top,content);
    function close(){
      if(closed)return;closed=true;lifetime.abort();cleanup();sessions.delete(host);
      if(host.open)host.close();
      host.replaceChildren();if(previous?.isConnected)previous.focus({preventScroll:true});
      onClose(id);
    }
    host.addEventListener('cancel',e=>{e.preventDefault();close()},{signal:lifetime.signal});
    host.addEventListener('close',()=>{if(!host.open)close()},{signal:lifetime.signal});
    function run(){
      cleanup();content.replaceChildren();
      const round=new AbortController(),pending=new Set();let settled=false;
      // Keep the remaining part of the current flash or fishing step.
      const suspended=()=>document.hidden||document.body.dataset.graphics==='lost';
      function schedule(task){
        if(suspended()||round.signal.aborted)return;
        task.at=performance.now();
        task.id=setTimeout(()=>{
          task.id=null;
          if(suspended()){task.remaining=0;return}
          pending.delete(task);
          if(!round.signal.aborted)task.fn();
        },task.remaining);
      }
      function later(fn,ms){
        const task={fn,remaining:ms,id:null};
        pending.add(task);schedule(task);
      }
      function syncTimers(){
        for(const task of pending){
          if(task.id===null){schedule(task);continue}
          if(suspended()){
            clearTimeout(task.id);task.id=null;
            task.remaining=Math.max(0,task.remaining-(performance.now()-task.at));
          }
        }
      }
      for(const type of ['visibilitychange','islandgraphics'])document.addEventListener(type,syncTimers,{signal:round.signal});
      cleanup=()=>{round.abort();for(const task of pending)clearTimeout(task.id);pending.clear()};
      function finish(won,words,result){
        if(settled||closed)return;settled=true;cleanup();
        const card=element('section','ac-result');
        const memory=won?onComplete(id,result):null;
        const title=element('h3','',won?(memory?.title||'Stempel didapat'):'Coba lagi?');title.tabIndex=-1;
        card.append(title,element('p','',words));
        const actions=element('div','ac-row');
        if(memory?.hint)card.append(element('p','brew-thought',memory.hint));
        if(memory?.next){
          const next=mountButton(actions,memory.label,()=>{close();memory.next()},'ac-continue');
          next.id='coffee-next';
        }
        const hasProject=won&&site.project&&onProject;
        if(hasProject)mountButton(actions,site.projectLabel,()=>{close();onProject(site.project)},'ac-strong');
        mountButton(actions,won?'Kembali ke peta':'Ulangi permainan',won?close:run,hasProject?'ac-secondary':'ac-strong');
        mountButton(actions,won?'Main lagi':'Kembali ke peta',won?run:close,'ac-secondary');card.append(actions);
        if(won){
          if(memory?.read){
            const reply=element('p','friend-reply',memory.line);
            reply.prepend(element('strong','',memory.name+' '));
            card.insertBefore(reply,actions);
            mountButton(actions,'Cerita Dhika',()=>{close();memory.read()},'ac-secondary');
          }
        }
        content.replaceChildren(card);title.focus({preventScroll:true});
      }
      const body=element('div','ac-instrument'),status=element('p','ac-status'),controls=element('div','ac-controls');
      status.setAttribute('role','status');status.setAttribute('aria-atomic','true');
      content.append(body,status,controls);
      const views={suar:signalView,pancing:fishView,seduh:brewView,rute:routeView,bintang:skyView,koneksi:connectionView};
      function ask(advice){
        if(!partner)return;
        const help=mountButton(content,'Minta petunjuk '+partner.name,()=>{
          const [words,control]=advice();
          setWords(status,partner.name+' · '+words);
          if(control&&!control.disabled){
            control.dataset.pointed='true';
            control.scrollIntoView({block:'nearest'});
          }
        },'ac-ask');
        help.dataset.assist=partner.id;
        const clear=()=>{for(const el of content.querySelectorAll('[data-pointed]'))delete el.dataset.pointed};
        content.addEventListener('click',clear,{capture:true,signal:round.signal});
        host.addEventListener('keydown',clear,{signal:round.signal});
      }
      views[id]({body,status,controls,finish,later,round,host,ask,plot,loadBrew});
    }
    const api={close};
    sessions.set(host,api);if(!host.open)host.showModal();run();heading.focus({preventScroll:true});return api;
  }
  const signals=[['●','Bulat'],['▲','Segitiga'],['▰','Garis']];
  function signalView({body,status,controls,ask,finish,later,round,host}){
    const s=signal(),caption=element('div','ac-readout'),rack=element('div','ac-lenses');
    body.append(caption,rack);
    const lenses=signals.map(([mark,name],i)=>{
      const b=mountButton(rack,'',()=>input(i),'ac-lens');
      b.append(element('span','ac-lamp',mark),element('span','',name));setLabel(b,'aria-label',name);return b;
    });
    const echo=element('div','ac-echo');echo.setAttribute('aria-hidden','true');body.append(echo);
    const starter=mountButton(controls,'Lihat sinyal',()=>play(false),'ac-strong');
    const manual=mountButton(controls,'Lihat per kilatan',()=>play(true),'ac-secondary');
    let index=0,stepMode=false;
    ask(()=>{
      if(s.phase==='listen')return ['Tunggu sampai semua lampu padam.'];
      if(s.phase!=='answer')return ['Putar dulu pesan dari menara.',starter];
      const index=s.pattern[s.index];
      return ['Kilatan selanjutnya berbentuk '+signals[index][1]+'.',lenses[index]];
    });
    function showStep(){
      for(const lamp of lenses)lamp.classList.remove('lit');
      if(index>=s.pattern.length){answer();return}
      const n=s.pattern[index++];lenses[n].classList.add('lit');
      setWords(status,'Kilatan '+index+' dari '+s.pattern.length+' · '+signals[n][1]);
      if(stepMode){setWords(manual,index===s.pattern.length?'Kirim balasan':'Kilatan berikut');return}
      later(()=>{lenses[n].classList.remove('lit');later(showStep,230)},650);
    }
    function answer(){
      s.answer();lenses.forEach(b=>{b.classList.remove('lit');b.disabled=false});
      starter.disabled=false;setWords(starter,'Putar ulang');manual.disabled=false;setWords(manual,'Lihat per kilatan');
      setWords(status,'Sekarang balas dengan urutan yang sama.');
    }
    function play(step){
      if(step&&stepMode&&s.phase==='listen'){showStep();return}
      stepMode=step;index=0;s.listen();setWords(echo,'');starter.disabled=true;manual.disabled=!step;
      lenses.forEach(b=>b.disabled=true);showStep();
    }
    function input(n){
      const res=s.choose(n);if(res==='wait')return;
      echo.textContent+=signals[n][0]+' ';
      if(res==='lost'){finish(false,'Urutan balasan berbeda dari kilatan mercusuar. Putar sinyal per kilatan kalau ingin mengamati lebih lama.');return}
      if(res==='won'){finish(true,'Tiga pesan terkirim. Penjaga mercusuar menerima balasanmu.');return}
      if(res==='round'){ready();return}
      setWords(status,s.index+' dari '+s.pattern.length+' kilatan dibalas.');
    }
    function ready(){
      stepMode=false;lenses.forEach(b=>b.disabled=true);setWords(caption,'Pesan '+s.round+' / 3');
      setWords(status,s.round===1?'Perhatikan bentuk yang menyala. Balas dengan menekan lensa dalam urutan yang sama.':'Balasan diterima. Pesan berikutnya memuat satu kilatan tambahan.');
      setWords(starter,s.round===1?'Lihat sinyal':'Pesan berikut');starter.disabled=false;manual.disabled=false;
      setWords(manual,'Lihat per kilatan');
    }
    host.addEventListener('keydown',e=>{if(!e.repeat&&s.phase==='answer'&&/^[1-3]$/.test(e.key)){e.preventDefault();input(Number(e.key)-1)}},{signal:round.signal});ready();
  }
  function fishView({body,status,controls,ask,finish,later,round,host}){
    const f=fishing(),reading=element('div','ac-readout','Dermaga · air pasang'),water=element('div','ac-water');
    body.append(reading,water);
    const paint=diagram(water,.32,(g)=>{
      rect(g,0,0,100,100,'#183d47');rect(g,0,32,100,68,'#28616a');
      for(const [x,y,w] of [[2,46,12],[24,57,9],[63,42,8],[73,58,14],[39,82,20],[8,89,9]])line(g,[[x,y],[x+w,y]],'#639291',.45);
      rect(g,0,20,23,8,'#b68755');rect(g,6,28,2.3,69,'#906849');rect(g,18,28,2.3,69,'#906849');
      const x=f.phase==='fish'?23+f.distance*5.4:72;
      const y=f.phase==='bite'?49:f.phase==='fish'?63+Math.sin(f.time*3)*2:31;
      line(g,[[8,20],[20,4],[x,y]],'#ecd8a3',.54);
      if(f.phase==='fish'){
        polygon(g,[[x,y],[x+3,y-5],[x+7,y-2],[x+9,y-6],[x+9,y+6],[x+7,y+2],[x+3,y+5]],'#e3b677');circle(g,x+2,y,.7,'#263f44');
      }else{rect(g,x-.7,y-7,1.4,11,'#f6e7bc');rect(g,x-.7,y-4,1.4,5,'#ed8761')}
    });
    const gauge=element('div','ac-tension');gauge.setAttribute('aria-hidden','true');
    const needle=element('i','ac-pointer');gauge.append(needle);body.append(gauge);
    const key=element('div','ac-scale');key.append(element('span','','Kendur'),element('span','','Pas'),element('span','','Tegang'));body.append(key);
    const action=mountButton(controls,'Lempar kail',use,'ac-strong'),step=mountButton(controls,'Main per langkah',setMode,'ac-secondary');
    let started=false,manual=false,hold=false,lastBand='',lastTime=0;
    function release(){
      lastTime=performance.now();
      if(!hold)return;
      hold=false;
      setWords(action,'Gulung senar');
      action.setAttribute('aria-pressed','false');
    }
    for(const name of ['visibilitychange','islandgraphics'])document.addEventListener(name,release,{signal:round.signal});
    for(const name of ['blur','orientationchange'])window.addEventListener(name,release,{signal:round.signal});
    ask(()=>{
      if(!started)return ['Lempar kail di tepi dermaga.',action];
      if(f.phase==='wait')return ['Pelampungnya masih di atas air.',manual? action:null];
      if(f.phase==='bite')return ['Sekarang! Angkat kailnya.',action];
      const reel=f.tension<54;
      return [reel?'Gulung perlahan supaya ikan mendekat.':'Ulur sebentar, senarnya mulai tegang.',
        manual?(reel?action:step):hold===reel?null:action];
    });
    function setMode(){
      if(started)return;manual=!manual;setWords(step,manual?'Pakai waktu nyata':'Main per langkah');
      setWords(status,manual?'Pilih Gulung atau Ulur untuk memajukan satu langkah.':'Ketuk untuk menggulung. Ketuk lagi untuk mengulur.');
    }
    function use(){
      if(!started){started=true;step.hidden=true;setWords(action,manual?'Periksa pelampung':'Angkat kail');setWords(status,'Kail sudah di air. Tunggu sampai pelampung tenggelam.');paint();
        if(!manual){lastTime=performance.now();later(frame,80)}return}
      if(manual&&f.phase==='wait'){f.tick(3);update();return}
      if(f.phase==='wait'){setWords(status,'Pelampung masih mengapung. Tunggu gigitan.');return}
      if(f.phase==='bite'){
        f.hook();hold=false;lastBand='';setWords(action,manual?'Gulung':'Mulai menggulung');
        if(manual){step.hidden=false;setWords(step,'Ulur');step.onclick=e=>{e.preventDefault();f.tick(.4,false);update()}}
        update();return;
      }
      if(f.phase==='fish'){
        if(manual)f.tick(.4,true);else{hold=!hold;setWords(action,hold?'Ulur senar':'Gulung senar');action.setAttribute('aria-pressed',String(hold))}
        update();
      }
    }
    function update(){
      if(f.phase==='lost'){finish(false,f.tension>76?'Tarikan terlalu kuat. Ulur saat penunjuk hampir melewati bidang tengah.':'Senar terlalu kendur dan ikan lepas. Gulung sebelum penunjuk mencapai ujung kiri.');return}
      if(f.phase==='won'){finish(true,'Ikan sudah di sisi dermaga. Kamu melepaskannya kembali ke teluk.');return}
      if(f.phase==='bite'){setWords(action,'Angkat kail');setWords(status,'Pelampung tenggelam. Angkat kail!')}
      if(f.phase==='fish'){
        const band=f.tension<27?'Kendur':f.tension>76?'Tegang':'Pas';
        if(band!==lastBand){lastBand=band;setWords(status,band==='Pas'?'Tarikan pas. Jaga penunjuk di bidang tengah sampai ikan mendekat.':band==='Kendur'?'Senar kendur. Gulung sekarang.':'Senar tegang. Ulur sekarang.')}
        setWords(reading,'Sisa '+f.distance.toFixed(1).replace('.',',')+' m · tarikan '+Math.round(f.tension)+'%');
      }
      needle.style.left=f.tension+'%';paint();
    }
    function frame(){
      if(round.signal.aborted)return;
      const now=performance.now();const dt=Math.min(.15,(now-lastTime)/1000);lastTime=now;
      if(!document.hidden){f.tick(dt,hold);update()}
      if(!round.signal.aborted)later(frame,80);
    }
    host.addEventListener('keydown',e=>{
      if(e.code==='Space'&&e.target!==action&&e.target.tagName!=='BUTTON'&&!e.repeat){e.preventDefault();use()}
    },{signal:round.signal});
    setWords(status,'Lempar kail, lalu angkat saat pelampung tenggelam. Setelah itu, gulung dan ulur bergantian.');paint();needle.style.left=f.tension+'%';
  }
  function brewView(context){
    root.IslandDrippy.mount({...context,b:brew(),element,mountButton});
  }
  function routeView({body,status,controls,ask,finish,host,round,plot}){
    const r=route(Math.random,plot),caption=element('div','ac-readout'),map=element('div','ac-streets');
    const key=element('div','ac-map-key');
    function legend(mark,name){
      const label=element('span');label.append(mark+' ',element('span','',name));return label;
    }
    if(plot){
      const detail=element('p','ac-commute',plot==='A'?'Muara · 8 menit':'Kebun · 14 menit');
      body.append(detail);map.dataset.plot=plot;
    }
    key.append(legend('⌂',plot?'Rumah Bima':'Rumah'),legend('▤',plot?'Studio peta':'Kantor'),element('span','','× Ditutup'));
    body.append(caption,map,key);
    const xy=i=>[10+(i%5)*20,12.5+Math.floor(i/5)*25];
    const paint=diagram(map,.65,g=>{
      rect(g,0,0,100,100,'#b6c49b');
      for(let y=0;y<3;y++)for(let x=0;x<4;x++){
        const a=x*20+12,b=y*25+15;
        rect(g,a+1,b+1,13.5,18,(x+y)%3===0?'#91ac83':'#d4c4a4');
        if((x+y)%3){rect(g,a+3,b+3,4.7,6,'#b18365');rect(g,a+8,b+10,4.2,6,'#bb9575')}
        else{circle(g,a+5,b+7,2.3,'#608668');circle(g,a+10,b+11,2.6,'#739572')}
      }
      for(let i=0;i<5;i++){const x=xy(i)[0];line(g,[[x,0],[x,100]],'#f4e6c8',3)}
      for(let i=0;i<4;i++){const y=xy(i*5)[1];line(g,[[0,y],[100,y]],'#f4e6c8',4.5)}
      if(r.trail.length>1)line(g,r.trail.map(xy),'#146457',1.8);
    });
    const cells=element('div','ac-crossings');map.append(cells);
    const buttons=[];for(let n=0;n<20;n++){
      const label=n===r.start?'⌂':n===r.end?'▤':r.blocked.includes(n)?'×':'';
      const b=mountButton(cells,'',()=>move(n),'ac-crossing');
      b.append(element('span','',label));b.dataset.land=n===r.start?'home':n===r.end?'work':r.blocked.includes(n)?'closed':'road';buttons.push(b);
    }
    const undo=mountButton(controls,'Mundur satu simpang',()=>{if(r.undo()){update();setWords(status,'Kembali ke '+street(r.at())+'.')}},'ac-secondary');
    ask(()=>{
      const path=r.solution(r.at());
      if(path.length-1>r.budget-r.steps())return ['Jalan itu terlalu jauh. Mundur satu simpang.',undo];
      return ['Coba ke simpang '+street(path[1])+'.',buttons[path[1]]];
    });
    function street(n){return String.fromCharCode(65+n%5)+(1+Math.floor(n/5))}
    function update(){
      paint();setWords(caption,'Langkah '+r.steps()+' / '+r.budget);
      buttons.forEach((b,n)=>{
        const isHere=n===r.at(),allowed=Math.abs(n%5-r.at()%5)+Math.abs(Math.floor(n/5)-Math.floor(r.at()/5))===1;
        b.dataset.here=String(isHere);b.dataset.near=String(allowed&&!r.blocked.includes(n));setLabel(b,'aria-label',[street(n),n===r.start?'rumah':n===r.end?(plot?'studio peta':'kantor'):r.blocked.includes(n)?'ditutup':'simpang',isHere?'posisimu':''].filter(Boolean).join(', '));
      });
      undo.disabled=!r.steps();
    }
    function move(n){
      const res=r.move(n);
      if(res==='lost'){finish(false,plot?'Waktu habis sebelum sampai di studio. Coba hindari simpang bertanda silang.':'Jatah '+r.budget+' langkah habis sebelum kantor. Ikuti jalan yang paling langsung dan hindari simpang bertanda silang.');return}
      if(res==='won'){
        finish(true,plot?'Kamu sampai di studio dalam '+(r.steps()*2)+' menit.':'Rute rumah ke kantor selesai dalam '+r.steps()+' langkah.',{plot,steps:r.steps()});
        return;
      }
      update();
      setWords(status,res==='blocked'?'Simpang ini ditutup untuk perbaikan. Pilih jalan lain.':res==='far'?'Pilih simpang yang bersebelahan dengan posisimu.':'Tiba di '+street(n)+'. Sisa '+(r.budget-r.steps())+' langkah.');
    }
    host.addEventListener('keydown',e=>{
      const step={ArrowUp:-5,ArrowDown:5,ArrowLeft:-1,ArrowRight:1}[e.key];
      if(step&&!e.repeat){e.preventDefault();move(r.at()+step)}
    },{signal:round.signal});
    update();setWords(status,plot?'Tiap ruas butuh 2 menit. Cari jalan ke studio dalam '+(r.budget*2)+' menit.':'Ketuk simpang tetangga atau gunakan tombol panah. Capai kantor dalam '+r.budget+' langkah.');
  }
  function connectionView({body,status,controls,ask,finish}){
    const network=connection();
    const caption=element('div','ac-readout'),spec=element('p','ac-net-spec');
    const tabs=element('div','ac-net-channels'),scope=element('div','ac-net-scope');
    const scale=element('div','ac-net-scale'),samples=element('div','ac-net-slots');
    scale.append(element('span','','Waktu respons per slot'),element('span','','ms'));
    scope.append(scale,samples);body.append(caption,spec,tabs,scope);
    let channel=null,start=null;
    const tabsByChannel=channels.map(value=>mountButton(tabs,'Ukur kanal '+value,()=>{
      network.scan(value);channel=value;start=null;update();
      setWords(status,'Kanal '+value+' terukur. Pilih slot awal untuk pengiriman atau ukur kanal lain.');
    },'ac-secondary'));
    const slots=Array.from({length:6},(_,i)=>{
      const b=mountButton(samples,'',()=>{start=i;update();setWords(status,'Kanal '+channel+', slot '+(i+1)+' sampai '+(i+network.job.slots)+'.');},'ac-net-slot');
      const time=element('strong'),label=element('small','','Slot '+(i+1)),bar=element('i');
      bar.setAttribute('aria-hidden','true');b.append(bar,time,label);return {b,time,bar};
    });
    const send=mountButton(controls,'',()=>{
      const result=network.send(channel,start);
      if(result==='won'){finish(true,'Pesan, suara, dan tampilan demo Reloc berhasil dikirim dari studio.');return}
      if(result==='lost'){finish(false,'Tiga kiriman terlambat. Saat mencoba lagi, lihat semua angka di rentang kirim. Setiap angka harus berada di bawah atau tepat pada batas.');return}
      if(result==='late'){
        setWords(status,'Kiriman terputus. Ada slot di atas '+network.job.limit+' ms. Pilih waktu atau kanal lain. Sisa percobaan '+(3-network.misses)+'.');
        start=null;update();return;
      }
      if(result==='next'){
        channel=null;start=null;update();tabsByChannel[0].focus();
        setWords(status,'Terkirim. Lalu lintas berubah. Ukur kembali kanal untuk '+network.job.name.toLowerCase()+'.');
      }
    },'ac-strong');
    function update(){
      const {name,verb,slots:need,limit}=network.job;
      const row=channel===null?null:network.readings[channels.indexOf(channel)];
      setWords(caption,'Kiriman '+(network.stage+1)+' / '+packets.length+' · '+name);
      setWords(spec,'Cari '+need+' slot berurutan dengan waktu respons masing-masing '+limit+' ms atau kurang.');
      setWords(send,verb);send.disabled=start===null;
      tabsByChannel.forEach((button,i)=>button.setAttribute('aria-pressed',String(channels[i]===channel)));
      slots.forEach(({b,time,bar},i)=>{
        const ms=row?.[i],chosen=start!==null&&i>=start&&i<start+need;
        b.disabled=!row||i+need>6;
        b.dataset.selected=String(chosen);b.dataset.late=String(ms>limit);
        b.setAttribute('aria-pressed',String(i===start));
        setLabel(b,'aria-label','Slot '+(i+1)+', '+(row?ms+' milidetik':'belum diukur')+(i+need>6?', terlalu dekat akhir':''));
        setWords(time,row?String(ms):'—');
        bar.style.height=row?Math.min(100,ms/(limit*2)*100)+'%':'0';
      });
    }
    ask(()=>{
      const best=network.suggest();
      if(best.channel!==channel)return ['Aku melihat jeda di kanal '+best.channel+'. Ukur dulu.',tabsByChannel[channels.indexOf(best.channel)]];
      if(start===best.start)return ['Kirim sekarang, semua slotnya cukup cepat.',send];
      return ['Mulai dari slot '+(best.start+1)+' di kanal '+channel+'.',slots[best.start].b];
    });
    update();setWords(status,'Ukur kanal untuk melihat enam sampel dari simulasi Wi-Fi studio.');
  }
  function skyView({body,status,controls,ask,finish,host,round}){
    const s=sky(),heading=element('div','ac-readout'),plate=element('div','ac-plate'),skyMap=element('div','ac-observation'),reference=element('div','ac-reference');
    const chart=element('div','ac-atlas-chart'),legend=element('div','ac-atlas-caption');
    legend.append(element('strong','',s.name),element('span','','Mulai dari lingkaran, ikuti angka.'));
    reference.append(chart,legend);plate.append(reference,skyMap);body.append(heading,plate);
    const sketch=diagram(chart,.75,g=>{
      rect(g,0,0,100,100,'#ddd8c0');
      const path=s.order.map(n=>[stars[n].x,stars[n].y]);line(g,path,'#5e665f',1.35);
      s.order.forEach((n,j)=>{const p=stars[n];circle(g,p.x,p.y,j?2.2:4,'#29433e');if(!j)circle(g,p.x,p.y,2.2,'#ddd8c0');
        g.font='bold 10px sans-serif';g.fillStyle='#273f3a';g.fillText(String(j+1),p.x+3,p.y-4)});
    });sketch();
    const chartSky=diagram(skyMap,.50,g=>{
      rect(g,0,0,100,100,'#233d47');
      for(let i=1;i<49;i++){const x=(i*31.27)%99,y=(i*41.3)%95;circle(g,x,y,.12+(i%3)*.10,'#83a19e')}
      if(s.index>1)line(g,s.order.slice(0,s.index).map(n=>[stars[n].x,stars[n].y]),'#e4bc78',.8);
    });
    const labels=['barat laut','utara','timur laut','tengah barat','tengah timur','barat daya','selatan','tenggara'];
    const buttons=stars.map((p,n)=>{
      const b=mountButton(skyMap,'',()=>pick(n),'ac-star');
      b.style.left=p.x+'%';b.style.top=p.y+'%';setLabel(b,'aria-label','Bintang '+labels[n]);
      b.append(element('span','','✦'));return b;
    });
    ask(()=>['Aku tandai bintang berikutnya di langit.',buttons[s.order[s.index]]]);
    const hint=mountButton(controls,'Petunjuk arah',()=>{
      const next=s.order[s.index];setWords(status,'Cari bintang di '+labels[next]+' bidang pengamatan.');
    },'ac-secondary');
    function update(){
      chartSky();setWords(heading,'Bintang '+s.index+' / '+s.order.length+' · Kesempatan '+(3-s.misses));
      buttons.forEach((b,n)=>{b.classList.toggle('connected',s.order.slice(0,s.index).includes(n));setWords(b.firstChild,s.order.slice(0,s.index).includes(n)?'✧':'✦')});
    }
    function pick(n){
      const res=s.choose(n);
      if(res==='lost'){finish(false,'Tiga bintang yang dipilih berada di luar pola. Gunakan petunjuk arah untuk menemukan titik atlas.');return}
      if(res==='won'){finish(true,'Rasi '+s.name+' berhasil kamu petakan dari tanjung.');return}
      update();setWords(status,res==='miss'?'Bintang itu di luar urutan atlas. Lihat posisi titik '+(s.index+1)+'.':'Titik tercatat. Temukan bintang nomor '+(s.index+1)+'.');
    }
    host.addEventListener('keydown',e=>{if(e.key==='?'&&!e.repeat){e.preventDefault();hint.click()}},{signal:round.signal});
    update();setWords(status,'Cocokkan posisi bintang di langit dengan urutan pada atlas. Gunakan Petunjuk arah bila perlu.');
  }
  const api={sites,open,rules};root.IslandActivities=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window==='undefined'?globalThis:window);

;
// The boat ride owns a short-lived audio context, unlocked by the sound button.
(() => {
  'use strict';
  const clamp = x => Math.min(1, Math.max(0, x));
  function smooth(x) {
    const u = clamp(x);
    return u * u * (3 - 2 * u);
  }
  function create() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return null;
    let ctx;
    try {
      ctx = new Context();
      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      const sources = [];
      let muted = false, done = false;
      function play(source, pan, offset = 0) {
        const level = ctx.createGain();
        level.gain.value = 0;
        if (ctx.createStereoPanner) {
          const panner = ctx.createStereoPanner();
          panner.pan.value = pan;
          level.connect(panner).connect(master);
        } else level.connect(master);
        sources.push(source);
        if (offset) source.start(0, offset);
        else source.start();
        return level;
      }
      // Different offsets and playback rates keep the layers of filtered noise independent.
      const noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 5.7), ctx.sampleRate);
      const samples = noise.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
      function water(lo, hi, pan, offset, rate) {
        const source = ctx.createBufferSource();
        source.buffer = noise;
        source.loop = true;
        source.playbackRate.value = rate;
        const highPass = ctx.createBiquadFilter();
        highPass.type = 'highpass';
        highPass.frequency.value = lo;
        const lowPass = ctx.createBiquadFilter();
        lowPass.type = 'lowpass';
        lowPass.frequency.value = hi;
        const level = play(source, pan, offset);
        source.connect(highPass).connect(lowPass).connect(level);
        return {gain:level.gain, cutoff:lowPass.frequency};
      }
      const swell = water(85, 650, -.22, 0, .84);
      const foam = water(730, 2600, .36, 2, .97);
      const wake = water(280, 1800, -.5, 4, 1.07);
      const pier = water(165, 1100, .52, 1, .78);
      const motor = [1, 2, 3, 5].map((harmonic, index) => {
        const source = ctx.createOscillator();
        source.frequency.value = harmonic * 55;
        const level = play(source, -.12);
        source.connect(level);
        return {frequency:source.frequency, gain:level.gain, harmonic, amplitude:[.12, .062, .028, .009][index]};
      });
      function update(seconds) {
        if (done || muted || document.hidden) return;
        const t = clamp(seconds / 12.5) * 12.5;
        const now = ctx.currentTime;
        const ease = (param, value) => param.setTargetAtTime(value, now, .055);
        const speed = 1 - smooth((t - 5.85) / 3.05);
        const rpm = 39 + speed * 16 + .62 * Math.sin(2.8 * t) + .24 * Math.sin(17 * t);
        const thrum = speed * (.9 + .1 * Math.sin(19 * t));
        for (const voice of motor) {
          ease(voice.frequency, rpm * voice.harmonic);
          ease(voice.gain, voice.amplitude * thrum);
        }
        const wave = .5 + .32 * Math.sin(1.85 * t) + .18 * Math.sin(2.73 * t + 1);
        const wash = .5 + .5 * Math.sin(1.85 * t - .8);
        ease(swell.gain, .17 + .2 * wave);
        ease(swell.cutoff, 440 + 470 * wave);
        ease(foam.gain, .026 + .054 * wash * wash);
        ease(foam.cutoff, 1750 + 1300 * wash);
        ease(wake.gain, speed * (.09 + .025 * Math.sin(t * 5.3)));
        // Short, uneven splashes along the dock as the wake reaches the pilings.
        const splash = at => {
          const age = Math.max(0, t - at);
          return smooth(age / .13) * Math.exp(-age / .46);
        };
        const lap = splash(7.6) + .76 * splash(8.47) + .55 * splash(10.15) + .37 * splash(11.72);
        ease(pier.gain, .32 * lap);
        ease(pier.cutoff, 740 + 2050 * lap);
      }
      function syncVolume() {
        if (done) return;
        const quiet = muted || document.hidden;
        master.gain.setTargetAtTime(quiet ? 0 : .72, ctx.currentTime, quiet ? .01 : .065);
        if (!quiet && ctx.state !== 'running') ctx.resume().catch(() => {});
      }
      function setMuted(value) {
        muted = Boolean(value);
        syncVolume();
      }
      function dispose() {
        if (done) return;
        done = true;
        document.removeEventListener('visibilitychange', syncVolume);
        const now = ctx.currentTime;
        master.gain.setTargetAtTime(0, now, .022);
        for (const source of sources) source.stop(now + .14);
        setTimeout(() => ctx.close().catch(() => {}), 175);
      }
      document.addEventListener('visibilitychange', syncVolume);
      syncVolume();
      return {update, setMuted, dispose};
    } catch {
      if (ctx) ctx.close().catch(() => {});
      return null;
    }
  }
  window.ArrivalAudio = {create};
})();

;
// Y-up, in metres. The launch noses up to the end of the existing south landing.
(function(root){
  'use strict';
  const duration=12.5, berth=[-1.93,25.38], pier={x:0,z:19.35};
  const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
  const mix=(a,b,u)=>a+(b-a)*u;
  function ease(a,b,t){
    const u=clamp((t-a)/(b-a));
    return u*u*(3-2*u);
  }
  function sample(seconds,tide=0){
    const time=clamp(seconds,0,duration);
    const remaining=Math.pow(1-clamp(time/7.8),1.48);
    const motion=1-ease(4.3,7.8,time);
    const boat={
      x:berth[0]-25*remaining,z:berth[1]+11.6*remaining,yaw:-Math.atan2(25,11.6),
      y:-1.85+tide+(.015+.029*motion)*Math.sin(time*2.2),
      pitch:(.005+.008*motion)*Math.cos(time*2.2),roll:.014*Math.sin(time*1.62),wake:motion
    };
    const stand=ease(6.45,8.4,time),step=ease(7.3,9.72,time),walk=ease(9.02,duration,time);
    const bob=.022*Math.sin(10.4*time)*Math.sin(Math.PI*walk);
    const x=mix(boat.x+.72*Math.sin(boat.yaw),pier.x,step);
    const z=mix(boat.z+.72*Math.cos(boat.yaw),23.5,step)-(23.5-pier.z)*walk;
    const deck=root.IslandPlay.groundHeight(pier.x,Math.min(23.5,z));
    const y=mix(boat.y+1.42+.62*stand,1.55+deck,step)+bob;
    const yaw=.86+.09*ease(1,5.8,time)-.91*ease(5.8,9.8,time)+.27*ease(9.5,11.9,time);
    const pitch=-.123+.116*ease(.8,5.3,time)-.205*ease(5.4,8.55,time)+.065*ease(10.8,12.5,time);
    // Jingga walks towards the guest. Stride is tied to distance, not frames.
    const approach=ease(7.25,12,time);
    const stride=clamp((time-7.25)/4.75),distance=Math.hypot(.31,2.75);
    const cat={x:-.18+.31*approach,z:13.35+2.75*approach,
      heading:Math.atan2(.31,2.75)-.15*ease(11.25,12.3,time),
      speed:distance*6*stride*(1-stride)/4.75,gait:distance*approach*4*Math.PI};
    return {time,boat,eye:[x,y,z],yaw,pitch,cat,progress:time/duration};
  }
  // Match the armature in work/arrival/terrace.py. Solve the elbow in the
  // shoulder's sagittal plane so both bones keep their length as the lid rises.
  function hostPose(time){
    const lid=.35+1.45*ease(8.85,10.70,time),release=ease(10.75,11.60,time);
    const dy=mix(1.022+.32*Math.sin(lid),1.045,release)-1.308;
    const dz=mix(.63-.32*Math.cos(lid),.377,release)-.108;
    const r=Math.sqrt(Math.max(0,.316**2/(dy*dy+dz*dz)-.25));
    const ey=dy*.5-dz*r,ez=dz*.5+dy*r;
    const greet=ease(10.51,11.37,time);
    const pitch=.23-.19*greet+.083*Math.sin(Math.PI*ease(11.43,12.19,time));
    const yaw=-.17+.37*ease(8.25,8.96,time)-.50*greet;
    const beat=time*24%301;
    const blink=.07+.93*ease(0,2,Math.min(...[54,136,208,264].map(n=>Math.abs(beat-n))));
    return {lid,ey,ez,upper:Math.atan2(-ez,-ey),lower:Math.atan2(ey-dy,dz-ez),pitch,yaw,blink};
  }
  function create({canvas,onFinish}){
    const section=document.querySelector('#arrival');
    const title=section.querySelector('.arrival-title'),hint=document.querySelector('#arrival-hint');
    const skip=document.querySelector('#skip-arrival'),sound=document.querySelector('#arrival-sound');
    const i18n=root.IslandI18n;
    i18n.addMessages({
      'Lihat sekeliling dengan menggeser layar':'Swipe to look around',
      'Seret untuk melihat sekeliling':'Drag to look around',
      'Suara aktif':'Sound on','Suara mati':'Sound off',
      'Ulangi perjalanan perahu':'Replay the boat ride',
      'Naik perahu menuju dermaga':'Approaching the pier by boat',
      'Jingga menyambut di dermaga. Dhika sedang menyeduh kopi di teras.':'Jingga greets you on the pier. Dhika is brewing coffee on the terrace.'
    });
    let visible=false,elapsed=0,audio=null,muted=true,pan=0,tilt=0,hold=0,lookX=0,lookY=0;
    const keys=new Set();
    const locale=i18n.dialogSwitch();
    // Use the existing time switch so labels and the saved preference stay in sync.
    const light=document.querySelector('#time-toggle'),settings=light.parentNode;
    section.querySelector('.arrival-tools').prepend(locale);
    const say=(node,words)=>i18n.setText(node,words);
    const cue=section.querySelector('[role=status]');
    const timebar=document.querySelector('#arrival-line');
    function voice(){
      say(sound.querySelector('span'),muted?'Suara mati':'Suara aktif');
      sound.setAttribute('aria-pressed',String(!muted));
    }
    sound.addEventListener('click',()=>{
      if(!audio)audio=root.ArrivalAudio?.create();
      if(!audio){sound.hidden=true;return}
      muted=!muted;IslandControls.set({sound:!muted});audio.setMuted(muted);audio.update(elapsed);voice();
    });
    function start(){
      if(visible)return;
      visible=true;elapsed=pan=tilt=hold=lookX=lookY=0;
      section.hidden=false;
      sound.before(light);
      document.body.classList.add('arriving');
      window.dispatchEvent(new Event('island-controls'));
      muted=!IslandControls.state.sound;
      if(!muted){audio=root.ArrivalAudio?.create();audio?.setMuted(false)}
      say(hint,matchMedia('(pointer:coarse)').matches?'Lihat sekeliling dengan menggeser layar':'Seret untuk melihat sekeliling');
      say(cue,'Naik perahu menuju dermaga');
      title.style.opacity='0';hint.style.opacity='0';timebar.style.transform='scaleX(0)';
      sound.hidden=!(root.AudioContext||root.webkitAudioContext);
      voice();
      canvas.focus({preventScroll:true});
    }
    function finish(pose=sample(duration)){
      if(!visible)return;
      visible=false;keys.clear();audio?.dispose();audio=null;muted=true;
      settings.insertBefore(light,document.querySelector('#preferences-open'));
      document.body.classList.remove('arriving');section.hidden=true;
      window.dispatchEvent(new Event('island-docked'));
      onFinish(pose);
    }
    skip.addEventListener('click',()=>finish());
    function look(dx,dy){
      pan=clamp(pan+dx,-1.85,1.85);tilt=clamp(tilt+dy,-.85,.75);hold=elapsed+1.5;
    }
    function key(event){
      if(!visible)return false;
      if(event.code==='Escape'&&event.type==='keydown'&&!event.repeat){event.preventDefault();finish();return true}
      if(event.code.startsWith('Arrow')){
        event.preventDefault();
        if(event.type==='keydown')keys.add(event.code);else keys.delete(event.code);
      }
      return true;
    }
    function tick(dt,tide=0){
      const before=elapsed;elapsed=Math.min(duration,elapsed+dt);
      if(before<8.5&&elapsed>=8.5)say(cue,'Jingga menyambut di dermaga. Dhika sedang menyeduh kopi di teras.');
      if(keys.size)look((keys.has('ArrowRight')-keys.has('ArrowLeft'))*dt*1.55,
        (keys.has('ArrowUp')-keys.has('ArrowDown'))*dt);
      if(elapsed>hold){const recenter=Math.exp(-dt*1.95);pan*=recenter;tilt*=recenter}
      const follow=1-Math.exp(-dt*14);
      lookX+=(pan-lookX)*follow;lookY+=(tilt-lookY)*follow;
      const pose=sample(elapsed,tide);
      pose.yaw+=lookX;pose.pitch+=lookY;
      title.style.opacity=String(ease(.45,1.7,elapsed)*(1-ease(4.3,5.7,elapsed)));
      hint.style.opacity=String(ease(.6,1.3,elapsed)*(1-ease(4,5,elapsed))*(hold===0?1:0));
      timebar.style.transform='scaleX('+pose.progress+')';
      audio?.update(elapsed);
      if(elapsed>=duration)finish(pose);
      return pose;
    }
    window.addEventListener('blur',()=>keys.clear());
    function pause(value){keys.clear();audio?.setMuted(value||muted)}
    return {start,finish,look,tick,key,pause,get active(){return visible}};
  }
  root.IslandArrival={sample,hostPose,create,duration,pier};
})(globalThis);

;
// One context per session, created by a user gesture. The game owns the sound switch and pause/visibility state.
(() => {
  'use strict';
  function create() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return null;
    let ctx;
    try {
      ctx = new Context();
      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      const loops = [];
      let done = false, muted = true, sleep;
      function loop(source, output, pan, offset = 0) {
        const gain = ctx.createGain();
        gain.gain.value = 0;
        output.connect(gain);
        if (pan && ctx.createStereoPanner) {
          const panner = ctx.createStereoPanner();
          panner.pan.value = pan;
          gain.connect(panner).connect(master);
        } else gain.connect(master);
        loops.push(source);
        if (offset) source.start(0, offset);
        else source.start();
        return gain.gain;
      }

      // Stagger three bands of a single noise buffer to avoid a repeating surf loop.
      const noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 3.7), ctx.sampleRate);
      const samples = noise.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = 2 * Math.random() - 1;
      function water(low, offset, rate, pan) {
        const source = ctx.createBufferSource();
        source.loop = true;
        source.buffer = noise;
        source.playbackRate.value = rate;
        const highpass = ctx.createBiquadFilter(), lowpass = ctx.createBiquadFilter();
        highpass.type = 'highpass';
        highpass.frequency.value = low;
        lowpass.type = 'lowpass';
        source.connect(highpass).connect(lowpass);
        return { gain: loop(source, lowpass, pan, offset), cutoff: lowpass.frequency };
      }
      const swell = water(74, 0, .81, 0);
      const left = water(285, 1.1, .96, -.64);
      const right = water(362, 2.3, 1.03, .64);
      const drizzle = water(440, .62, 1.14, -.25), drops = water(1050, 1.86, .94, .41);
      const motor = ctx.createOscillator(), overtone = ctx.createOscillator();
      motor.type = 'triangle';
      const engine = loop(motor, motor, 0), hum = loop(overtone, overtone, 0);

      // One-shot envelopes use the audio clock, independent of animation frame rate.
      function tone(at, from, to, volume, tail) {
        const osc = ctx.createOscillator(), level = ctx.createGain();
        osc.frequency.setValueAtTime(from, at);
        osc.frequency.exponentialRampToValueAtTime(to, at + tail * .55);
        level.gain.setValueAtTime(.0001, at);
        level.gain.exponentialRampToValueAtTime(volume, at + .012);
        level.gain.exponentialRampToValueAtTime(.0001, at + tail);
        osc.connect(level).connect(master);
        osc.start(at);
        osc.stop(at + tail + .01);
      }
      let lastCue = -1, submerged = 0, exhaled = -1, last = -1, previous;
      const bubbles = [[1,1.48,.038,.14],[1.47,1.96,.026,.12],[.82,1.15,.021,.15],
        [1.31,1.74,.014,.11],[1,1.34,.011,.16]];
      let lastPurr=-Infinity,lastChimes=-Infinity,purrBuffer;
      function purr() {
        const now=ctx.currentTime;
        if(done||muted||now-lastPurr<.9)return;
        lastPurr=now;
        if(!purrBuffer){
          purrBuffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*1.4),ctx.sampleRate);
          const samples=purrBuffer.getChannelData(0);
          let breath=0;
          for(let i=0;i<samples.length;i++){
            const t=i/ctx.sampleRate,phase=2*Math.PI*(26*t+.23*Math.sin(5*t));
            const pulse=.56+.44*Math.sin(phase);
            breath=.9*breath+.1*(Math.random()-.5);
            samples[i]=Math.sin(Math.PI*t/1.4)*pulse*(.11*Math.sin(phase*3)+.032*Math.sin(phase*6)+.33*breath);
          }
        }
        const cat=ctx.createBufferSource();
        cat.buffer=purrBuffer;cat.connect(master);cat.start(now);cat.stop(now+1.41);
      }
      function chimes() {
        const now=ctx.currentTime;
        if(done||muted||now-lastChimes<2)return;
        lastChimes=now;
        [784,659,587,494,392].forEach((hz,i)=>tone(now+.13*i+i*i*.012,hz,hz*.998,.055,i===4?1.7:.81));
      }
      function cue() {
        const now = ctx.currentTime;
        if (done || muted || now - lastCue < .42) return;
        lastCue = now;
        tone(now, 587, 587, .072, .56);
        tone(now + .095, 880, 880, .047, .69);
      }
      function update(mode, speed, t, world, armPhase, breath) {
        if (done || muted || (mode === previous && t - last < .04)) return;
        if (mode !== previous) { submerged = t; exhaled = -1; }
        last = t;
        previous = mode;
        const now = ctx.currentTime;
        const set = (param, value) => param.setTargetAtTime(value, now, .068);
        const v = Math.max(0, Math.min(1, speed));
        const wave = .5 + .31 * Math.sin(t * 1.71) + .19 * Math.sin(t * 2.37 + 1);
        const boat = mode === 'boat', surf = mode === 'surf', under = mode === 'snorkel';
        const rain = under ? 0 : world?.rain || 0;
        const roof = world?.sheltered || mode === 'house';
        const dryLand = mode === 'land' || mode === 'house';
        set(drizzle.gain, rain * (.093 + .012 * wave));
        set(drops.gain, rain * (.041 + .008 * Math.sin(t * 4.3)));
        set(drizzle.cutoff, roof ? 840 : 2350 + 520 * wave);
        set(drops.cutoff, roof ? 1670 : 4600);
        if (dryLand) {
          set(engine, 0);set(hum, 0);
          set(swell.gain, .038 * rain);set(swell.cutoff, 290);
          set(left.gain, 0);set(right.gain, 0);
          return;
        }
        const pulse = boat ? (.28 + .72 * v) * (.9 + .1 * Math.sin(19 * t)) : 0;
        if (boat) {
          const rpm = 39 + 30 * v + .56 * Math.sin(2.8 * t) + .24 * Math.sin(17 * t);
          set(motor.frequency, rpm);
          set(overtone.frequency, 2 * rpm);
        }
        set(engine, .103 * pulse);
        set(hum, .052 * pulse);
        set(swell.gain, under ? .24 + .08 * wave : .17 + .14 * wave + (surf ? .14 * v : 0));
        set(swell.cutoff, under ? 270 + 110 * wave : 430 + 410 * wave + 360 * v);

        // Arms alternate at the surface. A breaking wave roars on both sides.
        const stroke = Number.isFinite(armPhase)&&armPhase!==0 ? Math.cos(armPhase) : Math.sin(t * 3.7);
        const spray = under ? 0 : .025 + .035 * wave + (surf ? .18 * v * (.45 + wave) : boat ? .1 * v : 0);
        const paddling = mode === 'swim' ? .24 * v : 0;
        set(left.gain, spray + paddling * Math.max(0, stroke) ** 2);
        set(right.gain, spray + paddling * Math.max(0, -stroke) ** 2);
        set(left.cutoff, 1210 + 880 * wave + 1000 * v);
        set(right.cutoff, 1490 + 720 * wave + 1710 * v);
        if (under) {
          const index = ReefBreath.pulse(breath ?? t - submerged);
          if (index >= 0 && index !== exhaled) {
            const hz = 330 + Math.random() * 170;
            const [from,to,volume,tail] = bubbles[index];
            tone(now,hz*from,hz*to,volume,tail);
          }
          exhaled = index;
        }
      }
      function step(wet,run,plunge=false) {
        if(done||muted)return;
        const now=ctx.currentTime,tail=plunge?.66:wet?.21:.125;
        const burst=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),level=ctx.createGain();
        burst.buffer=noise;
        burst.playbackRate.value=plunge?.52:.86+.18*Math.random();
        filter.type='lowpass';
        filter.frequency.setValueAtTime(wet?4600:1390,now);
        filter.frequency.exponentialRampToValueAtTime(plunge?340:wet?1750:395,now+tail);
        level.gain.setValueAtTime(.0001,now);
        level.gain.exponentialRampToValueAtTime((plunge?.52:wet?.24:.18)*(.65+.35*run),now+.016);
        level.gain.exponentialRampToValueAtTime(.0001,now+tail);
        burst.connect(filter).connect(level).connect(master);
        burst.start(now,Math.random()*3);
        burst.stop(now+tail+.01);
      }
      function setMuted(value) {
        if (done || Boolean(value) === muted) return;
        muted = Boolean(value);
        clearTimeout(sleep);
        master.gain.setTargetAtTime(muted ? 0 : .68, ctx.currentTime, muted ? .012 : .055);
        if (muted) sleep = setTimeout(() => ctx.suspend().catch(() => {}), 100);
        else ctx.resume().catch(() => {});
      }
      function dispose() {
        if (done) return;
        done = true;
        clearTimeout(sleep);
        const now = ctx.currentTime;
        master.gain.setTargetAtTime(0, now, .012);
        for (const source of loops) source.stop(now + .085);
        setTimeout(() => ctx.close().catch(() => {}), 100);
      }
      setMuted(false);
      return { update, cue, purr, chimes, step, setMuted, dispose };
    } catch {
      if (ctx) ctx.close().catch(() => {});
      return null;
    }
  }
  window.IslandSeaAudio = { create };
})();

;
(function(root){
  'use strict';
  const {addMessages,setText:text,setAttribute:label,dialogSwitch}=root.IslandI18n;
  const {modes,totals}=root.IslandSea;
  const names={boat:'Perahu',swim:'Renang',snorkel:'Snorkel',surf:'Selancar'};
  const species={turtle:'Penyu hijau',clownfish:'Ikan badut',butterflyfish:'Ikan kepe-kepe',ray:'Pari elang',octopus:'Gurita karang'};
  const sites={fan:'Kipas merah',garden:'Kima biru',arch:'Gerbang karang',cave:'Sumur cahaya',west:'Kipas emas',east:'Anemon lentera'};
  const stops=Object.keys(sites);
  const bellStory='Di bawah lumut ada ukiran dua pelampung. Kata Nara, dulu anak-anak dermaga menghitung bunyi lonceng ini. Dua kali berarti kapal pos pulang. Aku membayangkan rasanya menunggu kabar selama satu musim. — Dhika';
  const clue='Kata Nara, kapal pos ada di dekat dua pelampung barat.';
  const reflections={
    fan:'Aku suka berhenti di sini. Kalau garis cabangnya diikuti pelan-pelan, kipas merah ini mirip pohon di jalur gunung.',
    garden:'Dari perahu, yang kelihatan cuma biru laut. Saat berenang mendekat, aku baru bisa melihat garis biru terang di tepi cangkang kima.',
    cave:'Aku suka berhenti di sini dan menengadah. Gelembung yang tadinya hampir tak terlihat jadi terang saat melewati celah batu. Coba ikuti satu sampai hilang.',
    west:'Aku suka menunggu di sini sampai ikannya muncul dari sela kipas. Kalau diam sebentar, aku bisa memotret warna jingga ikan dan emas karang dalam satu bingkai.',
    east:'Aku suka menunggu di sini saat malam. Pelan-pelan, ujung tentakel anemon terlihat seperti bintang di atas gunung.',
    arch:'Coba tunggu di depan gerbang ini. Aku suka melihat ikan lewat bergantian. Gerakan sekecil itu yang ingin kutangkap saat membuat dunia 3D.'
  };
  const tasks={boat:'Keliling pulau',swim:'Lintasan renang',snorkel:'Satwa terumbu',surf:'Gerbang ombak'};
  const $=s=>document.querySelector(s);
  addMessages({
    'Pilih titik tambat':'Choose a mooring',
    [clue]:'Nara saw a mail boat below the twin buoys out west.',
    [bellStory]:'Under the algae, I found two buoys engraved in the brass. Nara told me the children on the pier used to count the chimes. Two meant the mail boat was home. I tried to imagine waiting a whole season for news. — Dhika',
    'Lintasan di atas pasir':'Over the sand','Di balik kipas':'Behind the fan','Tepi kima biru':'Blue clam beds','Di barat dermaga':'West of the pier',
    'Satwa utama':'Reef trio','Kapal pos':'Mail boat','Kabin':'Cabin','Geladak':'Deck','Bangkai kapal':'Shipwreck',
    'Lonceng kuningan':'Brass bell','Tinggalkan kapal':'Leave wreck','Keluar':'Exit',
    'Cari lonceng':'Find bell','Cari di kabin':'Search cabin','Ke kapal':'To wreck',
    'Menuju laut lepas':'Open water','Dua pelampung':'Twin buoys','Tambatkan perahu':'Moor here',
    'Pilih Ke terumbu untuk mengikuti dua pelampung.':'Choose Sail to reef to follow the twin buoys.',
    'Selami dua pelampung di barat.':'Dive by the twin buoys to the west.',
    'Kisah kapal pos':'The mail boat’s story','Lonceng tercatat di Paspor.':'Bell logged in your passport.',
    'Pilih Keluar untuk berenang melalui pintu.':'Choose Exit to swim through the doorway.',
    'Masuk lewat geladak yang terbuka.':'Enter through the open deck.',
    'Lihat lonceng di ujung kabin.':'Look for the bell at the end of the cabin.',
    'Atap kabin. Ikuti bukaan yang terang.':'Cabin roof. Head for the sunlit opening.',
    'Senter':'Dive light','Nyala':'On','Mati':'Off','Senter menyala':'Dive light on','Senter mati':'Dive light off',
    'Dua pelampung, sebelah barat jalur penyu.':'Twin buoys, west of Turtle trail.',
    'Pilih Tambatkan perahu untuk menyelam.':'Choose Moor here to dive.',
    'Pegang arah ini sampai satwa melintas.':'Hold this view and watch for movement.',
    'Tiga satwa utama tercatat':'Three reef species logged',
    'Kipas emas':'Golden fans','Anemon lentera':'Lantern anemones',
    'Cabang':'Passages','Pilih lorong':'Choose a passage','Barat':'West','Timur':'East',
    'Kedua lorong bertemu di Sumur cahaya.':'Both passages lead back to the skylight.',
    'Jurnal satwa':'Wildlife journal','Ambil foto':'Take a photo','Lebih dalam':'Dive deeper','Lebih dangkal':'Rise',
    'Z naik, X turun. C untuk foto, J untuk jurnal.':'Z to rise, X to dive. C for photos, J for the journal.',
    'Tahan panah untuk mengatur kedalaman.':'Hold an arrow to change depth.',
    'Pilih Cabang atau berenang menuju cahaya di kiri dan kanan.':'Select Passages or swim toward the lights on either side.',
    'Menuju permukaan':'Ascending','Berenang ke permukaan.':'Swimming to the surface.',
    [reflections.west]:'I wait here for a clownfish to peek out between the fans. If I stay still, I can catch the orange of the fish and the gold of the coral in a single frame.',
    [reflections.east]:'I like to wait here at night. Little by little, the tips of the anemones start to look like stars over the mountains.',
    'Perahu akan menunggu di titik yang kamu pilih.':'The boat will wait for you at your chosen spot.',
    'Tetap di perahu':'Stay aboard','Kembali berlayar':'Back to sailing',
    'Jalur penyu':'Turtle trail','Ikuti penyu':'Follow turtle','Ikuti':'Follow',
    'Penyu berenang melintasi pasir terbuka.':'Watch a turtle glide over the sand.',
    'Cari ikan badut di balik kipas.':'Look for clownfish behind the fan.',
    'Amati garis biru di bibir kima.':'Find the blue rim of a clam.',
    'Gua':'Cave','Masuk gua':'Enter cave','Keluar gua':'Leave cave','Sumur cahaya':'Skylight',
    'Menuju mulut gua':'To the cave mouth','Lorong karang':'Reef passage',
    'Naik setelah keluar dari gua.':'You’ll surface once you clear the cave.',
    'Ikuti cahaya ke ujung lorong.':'Swim toward the light at the end of the passage.',
    'Berenang pelan, jaga jarak dari penyu.':'Swim slowly and give the turtle some room.',
    'Geser layar untuk melihat ke atas.':'Drag to look up through the skylight.',
    'Arus':'Current','Kedalaman':'Depth','Kembali ke tengah lorong.':'Swim back to the middle of the passage.',
    [reflections.cave]:'I like to stop here and look up. Those tiny bubbles catch the light as they pass the gap in the rock. Try following one until it disappears.',
    'Ke terumbu':'Sail to reef','Perahu tertambat':'Boat moored','Selam dari perahu':'Dive from boat',
    'Perahu menunggu di sini.':'The boat will wait here.','Berlayar':'Set sail',
    'Ke perahu':'To boat','Renang bebas':'Swim freely',
    'Berenang ke perahu':'Swim to boat','Naik perahu':'Climb aboard',
    'Dekati sisi perahu untuk naik.':'Swim alongside the boat to climb aboard.',
    'Kembali ke perahu':'Return to the boat','Batalkan rute':'Cancel course',
    'Jalur karang':'Reef trail','Catatan terumbu':'Reef notes','Catatan Dhika':'Dhika’s notes',
    'Kipas merah':'Red sea fan','Kima biru':'Blue clams','Gerbang karang':'Coral arch',
    'Baca catatan':'Read note','Catat':'Log it','Berhenti':'Stop','Berikutnya':'Next stop',
    'Pilih tujuan':'Choose a stop','Renangi jalur':'Swim there','Berenang lagi':'Keep swimming',
    'Lihat semua':'All stops',
    'Pilih satu tempat. Berenang ke sana dan bidik terumbunya untuk membuka catatan Dhika.':'Choose a stop. Swim over and frame the reef to open Dhika’s note.',
    'Berenang bebas untuk mengambil alih.':'Swim or drag to take control.',
    'Tepat di depanmu. Pilih Catat.':'In view. Select Log it.',
    'Baca lagi atau pilih perhentian berikutnya.':'Read again or choose another stop.',
    [reflections.fan]:'I like to stop here. Trace the branches of this red fan with your eyes and you’ll see a tree like the ones on the mountain trail.',
    [reflections.garden]:'From the boat I could only see the blue of the sea. I had to swim closer to notice that streak of bright blue along the lip of the clam.',
    [reflections.arch]:'Wait here for a moment. I love watching the fish take turns passing through the arch. It’s the little movements like that I want to capture when I build a 3D world.',
    'Peta laut':'Sea chart','Buka peta laut':'Open sea chart','Lanjutkan':'Continue',
    'Posisimu':'You','Pelampung berikutnya':'Next buoy','Rute kemudi otomatis':'Autopilot route',
    'Jelajahi laut':'Explore the sea','Kembali ke pulau':'Back to island','Pulau':'Island',
    'Pilih aktivitas laut':'Choose a sea activity','Perahu':'Boat','Renang':'Swim','Selancar':'Surf',
    'Keliling pulau':'Island circuit','Lintasan renang':'Swim course','Satwa terumbu':'Reef life','Gerbang ombak':'Wave gates',
    'Penyu hijau':'Green turtle','Ikan badut':'Clownfish','Ikan kepe-kepe':'Butterflyfish',
    'Ketuk satwa atau bidik lalu tekan Amati.':'Tap an animal or aim and press Observe.',
    'Klik satwa atau bidik dan tekan E. WASD untuk berenang.':'Click an animal or aim and press E. Swim with WASD.',
    'Bidik satwa dari dekat.':'Aim at a nearby animal.',
    'Amati':'Observe','Berselancar':'Ride wave','Ulangi ombak':'Ride again','Lewati celah di antara dua pelampung.':'Pass between each pair of buoys.',
    'A / D untuk melewati tiap gerbang.':'Steer through the gates with A / D.',
    'Geser stik ke kiri atau kanan.':'Move the stick left or right.',
    'Gunakan stik untuk menuju pelampung jingga.':'Use the stick to reach the orange buoy.',
    'W / S untuk maju dan mundur. A / D untuk berbelok.':'W / S to move. A / D to turn.',
    'Kemudi otomatis aktif. Belok untuk mengambil alih.':'Autopilot on. Steer to take over.',
    'Mengikuti lintasan. Belok untuk berenang bebas.':'Following the course. Turn to swim freely.',
    'Ikuti rute':'Follow route','Kendali manual':'Take control','Ulangi rute':'Repeat route',
    'Ke perairan dalam':'Rejoin course','Air dangkal. Ubah arah.':'Shallow water. Turn away.',
    'Kembali ke tengah terumbu.':'Turn back toward the reef.',
    'Gerbang terlewati':'Through the gate','Gerbang terlewat':'Missed the gate','Pelampung tercapai':'Buoy reached',
    'Gerbang {0} dari {1}':'Gates {0} of {1}','Rekor {0}/{1}':'Best {0}/{1}',
    'Semua satwa tercatat':'All species logged','Rute selesai':'Course complete','Tersimpan di Paspor':'Saved in Passport',
    'Menyiapkan laut…':'Loading the sea…','Model laut gagal dimuat. Coba lagi.':'Sea models could not load. Try again.',
    'Laut':'At sea','Kemudikan perahu, berenang, snorkeling atau berselancar.':'Pilot a boat, swim, snorkel or surf.',
    'Suara alam':'Nature sounds','Seret untuk melihat sekeliling.':'Drag to look around.',
    'Pantai':'Beach','Kembali ke pantai':'Return to the beach','Ke pantai':'To shore',
    'Menuju ombak':'Paddling out','Menuju terumbu':'To the reef','Ombak datang':'Wave ready',
    'Di atas terumbu':'Above the reef','Selam':'Dive','Naik':'Surface','Naik ke permukaan':'Swim to the surface',
    'Otomatis':'Auto','Manual':'Manual','Dayung lagi':'Paddle out again',
    'Belok untuk mengambil alih.':'Steer to take control.',
    'Arahkan stik mengikuti panah.':'Steer with the stick. Follow the arrow.',
    'Menyelam untuk mengamati satwa.':'Dive to spot reef animals.',
    'Dayung lagi atau kembali ke pantai.':'Paddle out again or head to shore.',
    'Ketuk satwa atau tekan Amati.':'Tap an animal or press Observe.',
    'Tekan E untuk mengamati satwa.':'Press E to observe an animal.',
    'Laut. Tekan Escape untuk kembali ke pulau.':'At sea. Press Escape to return to the island.'
  });
  function chart(canvas,state,large){
    const ctx=canvas.getContext('2d');
    if(!ctx)return;
    const {pos,yaw,course,log,mode,leg}=state;
    const current=log[mode],scale=canvas.width/207;
    // Zoom the swim course, but include the full island when swimming offshore.
    const close=mode==='swim'&&Math.hypot(pos.x+14,pos.z-28)<17;
    const zoom=close?3.05:1;
    const x0=close?-14:0,z0=close?27:-5;
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.setTransform(scale*zoom,0,0,scale*zoom,scale*(103.5-x0*zoom),scale*(79-z0*zoom));
    ctx.lineJoin='round';ctx.lineCap='round';
    function line(points){
      ctx.beginPath();
      for(const [x,z] of points)ctx.lineTo(x,z);
    }
    line(root.ISLAND_MAP.coast);ctx.closePath();ctx.fillStyle='#a6c694';ctx.fill();
    ctx.lineWidth=2/zoom;ctx.strokeStyle='#ffe3ae';ctx.stroke();
    for(const r of root.ISLAND_MAP.rivers){
      line(r.path);ctx.lineWidth=.87;ctx.strokeStyle='#518983';ctx.stroke();
    }
    const [x,z,rx,rz]=root.ISLAND_MAP.lake;
    ctx.beginPath();ctx.ellipse(x,z,rx,rz,0,0,Math.PI*2);ctx.fillStyle='#407b78';ctx.fill();
    for(const h of root.ISLAND_MAP.hills){
      line([[h[0]-3,h[1]+1.5],[h[0],h[1]-2.1],[h[0]+3,h[1]+1.5]]);
      ctx.lineWidth=1;ctx.strokeStyle='#61916b';ctx.stroke();
    }
    if(leg.length){
      line([[pos.x,pos.z],...leg.map(p=>[p.x,p.z])]);ctx.strokeStyle='#d9ef99';
      ctx.setLineDash([3/zoom,3/zoom]);ctx.lineWidth=1.65/zoom;ctx.stroke();ctx.setLineDash([]);
    }
    if(mode==='boat'){
      for(const buoy of IslandDive.twinBuoys){
        ctx.beginPath();ctx.arc(buoy.x,buoy.z,2.15,0,Math.PI*2);
        ctx.fillStyle='#82f2d6';ctx.fill();ctx.strokeStyle='#163633';ctx.lineWidth=.95;ctx.stroke();
      }
    }
    course.forEach(([x,z],i)=>{
      ctx.beginPath();ctx.arc(x,z,(current===i?4:large?2:2.45)/zoom,0,Math.PI*2);
      ctx.fillStyle=i===current?'#ff874a':i<current?'#d9ef99':'#a0c3bf';ctx.fill();
      if(current===i){ctx.strokeStyle='#fff8e5';ctx.lineWidth=1.6/zoom;ctx.stroke()}
    });
    ctx.save();ctx.translate(pos.x,pos.z);ctx.rotate(yaw);ctx.scale(1/zoom,1/zoom);
    line([[0,-7],[4.6,5],[0,3],[-4.6,5]]);ctx.closePath();
    ctx.fillStyle='#fffceb';ctx.strokeStyle='#102f2b';ctx.lineWidth=1.3;ctx.fill();ctx.stroke();ctx.restore();
  }
  // A saved outing needs the same models at startup as entering it from land.
  function modelsFor(mode,launch){
    const excursion=(launch?.launch??launch)?.kind==='boat';
    const required=excursion?['watersports','launch','stroke','reef','dive-mask']:
      launch?['watersports','stroke']:mode==='snorkel'?['reef','stroke']:mode==='boat'?['watersports','launch']:
      mode==='swim'?['watersports','stroke']:['watersports'];
    if(!excursion&&launch&&mode==='snorkel')required.push('reef');
    if(required.includes('reef'))required.push('wreck','rare');
    return required;
  }
  function create({trip,canvas,icon,load,save,leave,notify,enter,focus,paused,endWalk,getWorld,setHour}){
    const shell=$('#ocean'),bar=$('#sea-tools'),options=$('#sea-modes'),time=$('#time-toggle');
    const sound=$('#arrival-sound').cloneNode(true),switcher=dialogSwitch();
    const arc=$('#sea-bearing'),tip=$('#sea-tip'),count=$('#sea-count'),goal=$('#sea-goal'),action=$('#sea-action');
    const msg=$('#sea-msg'),aim=$('#sea-aim'),open=$('#open-sea');
    const reefButton=$('#boat-reef');
    text(reefButton,'Ke terumbu');
    reefButton.setAttribute('aria-haspopup','dialog');
    reefButton.addEventListener('click',()=>{
      if(loading||crossing)return;
      if(trip.status().nearWreck)start('boat',{kind:'boat',site:'wreck'});
      else chooseMooring();
    });
    const back=$('#sea-leave'),surface=document.createElement('button');
    surface.id='sea-surface';surface.type='button';surface.hidden=true;
    text(surface,'Naik');label(surface,'aria-label','Naik ke permukaan');
    action.before(surface);
    action.setAttribute('aria-keyshortcuts','E');
    action.setAttribute('aria-describedby','sea-tip');
    goal.setAttribute('aria-live','polite');
    const chartButton=$('#sea-chart'),smallMap=chartButton.querySelector('canvas');
    const sheet=$('#chart-sheet'),largeMap=sheet.querySelector('canvas');
    const book=document.createElement('section'),returnButton=sheet.querySelector('button');
    book.id='reef-book';book.hidden=true;returnButton.before(book);
    const trail=document.createElement('div');
    trail.id='reef-trail';trail.hidden=true;shell.append(trail);
    const guideButton=document.createElement('button'),notesButton=document.createElement('button');
    guideButton.id='reef-guide';notesButton.id='reef-notes';guideButton.type=notesButton.type='button';
    const guideText=document.createElement('span'),notesText=document.createElement('span');
    guideButton.append(icon('pin'),guideText);notesButton.append(icon('passport'),notesText);
    notesButton.setAttribute('aria-haspopup','dialog');label(notesButton,'aria-label','Catatan terumbu');
    const turtle=document.createElement('button'),cave=document.createElement('button');
    turtle.type=cave.type='button';
    turtle.id='reef-turtle';cave.id='reef-cave';
    text(turtle,'Ikuti penyu');text(cave,'Gua');
    turtle.addEventListener('click',()=>follow(trip.status().atWreck?'cave':'turtle'));
    cave.addEventListener('click',()=>{
      const s=trip.status();
      follow(s.atWreck?'out':s.cave?'exit':'cave');
    });
    const fork=document.createElement('button');fork.type='button';fork.id='reef-fork';
    fork.setAttribute('aria-haspopup','dialog');text(fork,'Cabang');
    fork.addEventListener('click',()=>openBook(null,true));
    trail.append(guideButton,notesButton,turtle,fork,cave);
    const album=root.IslandReefAlbum.create({canvas,isDiving:trip.isDiving,onGuide(kind){
      if(!trip.isDiving())return;
      if(kind==='octopus'&&!trip.status().torch)trip.toggleTorch();
      setHour(kind==='octopus'?21:10);
      follow(kind);
    },focus(){if(!paused())focus()},cue:()=>audio?.cue(),notify});
    album.sync(trip.status().seen);
    const gauge=document.createElement('div'),cameraKit=document.createElement('div');
    gauge.id='reef-gauge';cameraKit.id='reef-camera-kit';
    gauge.hidden=cameraKit.hidden=true;shell.append(gauge,cameraKit);
    function tool(parent,id,title,symbol,shortcut){
      const button=document.createElement('button');
      button.type='button';button.id='reef-'+id;
      label(button,'aria-label',title);label(button,'title',title);
      if(shortcut)button.setAttribute('aria-keyshortcuts',shortcut);
      button.append(icon(symbol));parent.append(button);
      return button;
    }
    const up=tool(gauge,'up','Lebih dangkal','rise','Z');
    const meter=document.createElement('span');meter.id='reef-depth';
    label(meter,'title','Kedalaman');gauge.append(meter);
    const down=tool(gauge,'down','Lebih dalam','rise','X');
    const lamp=tool(cameraKit,'torch','Senter','torch','L');
    const lampText=document.createElement('span');lamp.append(lampText);
    function syncLamp(on){
      if(lamp.getAttribute('aria-pressed')===String(on))return;
      lamp.setAttribute('aria-pressed',String(on));
      text(lampText,on?'Nyala':'Mati');
      label(lamp,'title',on?'Senter menyala':'Senter mati');
    }
    function toggleTorch(){
      if(!trip.isDiving()||paused()||loading)return;
      syncLamp(trip.toggleTorch());save();
    }
    lamp.addEventListener('click',toggleTorch);
    const camera=tool(cameraKit,'camera','Ambil foto','camera','C');
    const journal=tool(cameraKit,'journal','Jurnal satwa','passport','J');
    journal.setAttribute('aria-haspopup','dialog');
    const progress=document.createElement('span');journal.append(progress);
    journal.addEventListener('click',()=>album.open());
    let diveAxis=0,divePointer=null,nudge=0,photoFrame;
    function releaseDepth(){diveAxis=nudge=0;divePointer=null}
    for(const [control,value] of [[up,-1],[down,1]]){
      control.addEventListener('pointerdown',e=>{
        if(divePointer!==null||e.button!==0)return;
        e.preventDefault();control.setPointerCapture(e.pointerId);
        divePointer=e.pointerId;diveAxis=value;nudge=.15;
      });
      for(const name of ['pointerup','lostpointercapture','pointercancel']){
        control.addEventListener(name,e=>{
          if(e.pointerId!==divePointer)return;
          divePointer=null;
          if(name==='pointercancel')releaseDepth();
        });
      }
      control.addEventListener('click',e=>{
        if(e.detail===0){diveAxis=value;nudge=.265}
      });
    }
    function vertical(dt){
      if(gauge.hidden)return 0;
      if(divePointer===null&&nudge<=0)diveAxis=0;
      nudge=Math.max(0,nudge-dt);
      return diveAxis;
    }
    window.addEventListener('blur',releaseDepth);
    window.addEventListener('orientationchange',releaseDepth);
    window.screen.orientation?.addEventListener?.('change',releaseDepth);
    document.addEventListener('islandgraphics',releaseDepth);
    document.addEventListener('visibilitychange',releaseDepth);
    const flow=document.createElement('div'),needle=document.createElement('i'),rate=document.createElement('small');
    flow.id='reef-current';flow.hidden=true;
    const currentLabel=document.createElement('span');
    text(currentLabel,'Arus');
    needle.append(icon('north'));needle.setAttribute('aria-hidden','true');flow.append(needle,currentLabel,rate);
    count.after(flow);label(flow,'title','Arus');
    const moorings={turtle:'Jalur penyu',fan:sites.fan,garden:sites.garden,wreck:'Bangkai kapal'};
    function chooseMooring(){
      book.hidden=false;book.replaceChildren();sheet.classList.add('reading-reef','moorings');
      text($('#chart-title'),'Pilih titik tambat');
      text($('#chart-note'),clue);
      text(returnButton,'Tetap di perahu');
      const hints={turtle:'Lintasan di atas pasir',fan:'Di balik kipas',garden:'Tepi kima biru',wreck:'Di barat dermaga'};
      const {pos}=trip.status();
      for(const {id,anchor} of IslandDive.sites){
        const button=document.createElement('button'),name=document.createElement('strong');
        const distance=document.createElement('small'),hint=document.createElement('span');
        button.type='button';button.dataset.mooring=id;
        text(name,moorings[id]);text(hint,hints[id]);
        distance.textContent=Math.ceil(Math.hypot(pos.x-anchor.x,pos.z-anchor.z))+' m';
        const sketch=$('#mooring-sketches').content.querySelector('[data-site="'+id+'"]');
        button.append(sketch.cloneNode(true),name,hint,distance);
        button.addEventListener('click',()=>{sheet.close();start('boat',{kind:'boat',site:id})});
        book.append(button);
      }
      sheet.showModal();sheet.scrollTop=0;book.firstChild.focus({preventScroll:true});mute();
    }
    const nextStop=s=>stops.find(id=>!s.reefNotes.has(id));
    function follow(id){
      releaseDepth();
      if(!trip.guideReef(id))return;
      if(sheet.open)sheet.close();
      save();focus();render(trip.status());
    }
    function openBook(id,paths=false){
      const s=trip.status();
      if(s.mode!=='snorkel'||(s.phase&&s.phase!=='dive'))return;
      const current=id==='wreck'&&s.bellLogged?'wreck':id&&s.reefNotes.has(id)?id:null;
      book.hidden=false;sheet.classList.add('reading-reef');
      text($('#chart-title'),current==='wreck'?'Lonceng kuningan':current?sites[current]:'Catatan terumbu');
      text($('#chart-note'),current?'Catatan Dhika':'Pilih satu tempat. Berenang ke sana dan bidik terumbunya untuk membuka catatan Dhika.');
      text(returnButton,'Berenang lagi');book.replaceChildren();
      function row(title,detail,click){
        const button=document.createElement('button');
        button.type='button';
        const name=document.createElement('strong'),hint=document.createElement('span');
        text(name,title);text(hint,detail);button.append(name,hint);
        button.addEventListener('click',click);book.append(button);
        return button;
      }
      if(paths){
        text($('#chart-title'),'Pilih lorong');
        text($('#chart-note'),'Kedua lorong bertemu di Sumur cahaya.');
        row(sites.west,'Barat',()=>follow('west')).id='reef-west';
        row(sites.east,'Timur',()=>follow('east')).id='reef-east';
        row(sites.cave,'Renangi jalur',()=>follow('cave')).id='reef-well';
      }else if(current==='wreck'){
        const note=document.createElement('p');
        text($('#chart-note'),'Lonceng tercatat di Paspor.');text(note,bellStory);book.append(note);
        if(s.atWreck)row('Tinggalkan kapal','Menuju laut lepas',()=>follow('out')).id='wreck-out';
        else row('Bangkai kapal','Renangi jalur',()=>follow('wreck')).id='wreck-go';
        row('Lihat semua','Catatan terumbu',()=>openBook()).id='reef-index';
      }else if(current){
        const note=document.createElement('p');
        text(note,reflections[current]);book.append(note);
        const next=nextStop(s);
        if(next)row(sites[next],'Berikutnya',()=>follow(next)).id='reef-next';
        if(s.reefFocus!==current)row(sites[current],'Renangi jalur',()=>follow(current));
        row('Lihat semua',s.reefNotes.size+'/'+stops.length,()=>openBook()).id='reef-index';
      }else{
        const wreck=row('Bangkai kapal',s.bellLogged?'Kisah kapal pos':'Cari lonceng',
          ()=>s.bellLogged?openBook('wreck'):follow('wreck'));
        wreck.id='wreck-route';
        for(const key of stops){
          const read=s.reefNotes.has(key);
          const item=row(sites[key],read?'Baca catatan':'Renangi jalur',()=>read?openBook(key):follow(key));
          item.dataset.reefSite=key;
        }
      }
      if(!sheet.open)sheet.showModal();
      sheet.scrollTop=0;returnButton.focus({preventScroll:true});mute();
    }
    guideButton.addEventListener('click',()=>{
      const s=trip.status();
      if(s.reefGuide)follow(null);
      else if(s.atWreck)follow('wreck');
      else if(nextStop(s))follow(nextStop(s));
      else follow(stops[(stops.indexOf(s.reefFocus)+1)%stops.length]);
    });
    notesButton.addEventListener('click',()=>openBook());
    let chartAt=-1;
    label(chartButton,'aria-label','Buka peta laut');
    text($('#chart-title'),'Peta laut');
    text($('#chart-sheet button'),'Lanjutkan');
    text($('#chart-self'),'Posisimu');text($('#chart-next'),'Pelampung berikutnya');
    text($('#chart-route'),'Rute kemudi otomatis');
    chartButton.addEventListener('click',()=>{
      const s=trip.status();
      if(!s.course)return;
      sheet.classList.remove('reading-reef');book.hidden=true;
      text($('#chart-title'),'Peta laut');text(returnButton,'Lanjutkan');
      chart(largeMap,s,true);
      $('#chart-next').hidden=!s.target;$('#chart-route').hidden=!s.leg.length;
      text($('#chart-note'),s.mode==='boat'?clue:tasks[s.mode]+' · '+s.log[s.mode]+'/'+totals[s.mode]+(s.target?' · '+s.meters+' m':''));
      sheet.showModal();chartButton.setAttribute('aria-expanded','true');mute();
    });
    returnButton.addEventListener('click',()=>sheet.close());
    sheet.addEventListener('close',()=>{
      book.replaceChildren();book.hidden=true;sheet.classList.remove('reading-reef','moorings');
      chartButton.setAttribute('aria-expanded','false');mute();
      if(trip.mode)focus();
    });
    const landLabel='Peta Pulau Karya. Bergerak dengan WASD atau tombol panah. Tekan E untuk berinteraksi.';
    let version=0,loading=false,audio=null,muted=true,targets=[],chosen=null,saveAt=0,failedUntil=0;
    const buttons={};
    sound.id='sea-sound';
    label(sound,'aria-label','Suara alam');
    text(sound.querySelector('span'),'Suara alam');
    text(open.querySelector('span'),'Jelajahi laut');
    label(options,'aria-label','Pilih aktivitas laut');
    label(shell,'aria-label','Jelajahi laut');
    bar.append(switcher,sound);
    for(const mode of modes){
      const b=document.createElement('button');b.type='button';b.dataset.mode=mode;
      const word=document.createElement('span');text(word,names[mode]);
      b.append(icon(mode),word);b.addEventListener('click',()=>start(mode));options.append(b);buttons[mode]=b;
    }
    let blurred=false;
    function mute(){
      if(paused())releaseDepth();
      audio?.setMuted(muted||document.hidden||blurred||paused()||document.body.classList.contains('arriving'));
      sound.setAttribute('aria-pressed',String(!muted));
    }
    function soundPreference(){
      muted=!IslandControls.state.sound;
      if(!muted&&!audio&&!document.body.classList.contains('arriving')){
        audio=root.IslandSeaAudio.create();
        if(!audio){sound.hidden=true;muted=true}
      }
      mute();
    }
    sound.addEventListener('click',()=>IslandControls.set({sound:muted}));
    window.addEventListener('island-controls',soundPreference);
    // Restoring an audio preference still needs a trusted gesture.
    for(const name of ['pointerdown','keydown'])window.addEventListener(name,soundPreference,{once:true,capture:true});
    window.addEventListener('island-docked',soundPreference);
    muted=!IslandControls.state.sound;mute();
    document.addEventListener('visibilitychange',mute);
    window.addEventListener('blur',()=>{blurred=true;mute()});
    window.addEventListener('focus',()=>{blurred=false;mute()});
    window.addEventListener('pagehide',()=>audio?.setMuted(true));
    window.addEventListener('pageshow',mute);
    for(const el of document.querySelectorAll('dialog')){
      new MutationObserver(mute).observe(el,{attributes:true,attributeFilter:['open']});
    }
    new MutationObserver(mute).observe(document.body,{attributes:true,attributeFilter:['class']});
    // Keep the same viewport, settings and audio context across the waterline.
    function walk(active){
      if(trip.mode||document.body.classList.contains('on-beach')===active)return;
      document.body.classList.toggle('on-beach',active);
      shell.hidden=!active;
      if(active){
        sound.before(time);
        back.disabled=false;
        text(back.lastElementChild,'Pulau');
        label(back,'aria-label','Kembali ke pulau');
        mute();
      }else{
        $('.world-settings').insertBefore(time,$('#preferences-open'));
        mute();
      }
    }
    const reduced=IslandControls.motion;
    let crossing=null;
    function embark(land){
      crossing={time:0,land};
      shell.dataset.crossing=land?'land':'board';
      back.disabled=false;
      text(back.lastElementChild,'Lewati');label(back,'aria-label','Lewati');
    }
    function clearCrossing(){
      crossing=null;delete shell.dataset.crossing;
      text(back.lastElementChild,'Pulau');label(back,'aria-label','Kembali ke pulau');
    }
    function skip(){
      if(!crossing)return;
      const {land}=crossing;
      clearCrossing();
      if(land)stop();
      else{canvas.focus({preventScroll:true});render(trip.status())}
    }
    function cross(dt){
      if(!crossing)return;
      crossing.time+=dt;
      if(crossing.time>=IslandBoarding.duration||reduced.matches)skip();
    }
    async function start(mode='boat',launch=null,resuming=false){
      if(crossing||loading)return;
      const boarding=!trip.mode&&mode==='boat'&&!resuming;
      if(!modes.includes(mode))return;
      const token=++version;
      failedUntil=0;
      if(mode===trip.mode&&!launch&&!trip.status().phase){
        loading=false;msg.hidden=true;focus();return;
      }
      loading=true;
      if(!trip.mode){open.disabled=true;text(open.querySelector('span'),'Menyiapkan laut…')}
      else{msg.hidden=false;text(msg,'Menyiapkan laut…')}
      try{
        await Promise.all(modelsFor(mode,launch).map(load));
        if(token!==version||paused())return;
        if(!trip.mode){
          enter();
          shell.hidden=false;document.body.classList.remove('on-beach');document.body.classList.add('at-sea');
          sound.before(time);
          label(canvas,'aria-label','Laut. Tekan Escape untuk kembali ke pulau.');
        }
        targets=[];chosen=null;trip.select(mode,launch);chartAt=-1;
        const state=trip.status();
        navKey='';
        if(boarding&&!reduced.matches)embark(false);
        loading=false;mute();focus();save();render(state);
      }catch(error){
        if(token!==version)return;
        if(trip.mode){failedUntil=performance.now()+4000;msg.hidden=false;text(msg,'Model laut gagal dimuat. Coba lagi.')}
        else notify('Model laut gagal dimuat. Coba lagi.');
      }finally{
        if(token===version){
          loading=false;open.disabled=false;text(open.querySelector('span'),'Jelajahi laut');
        }
      }
    }
    function stop(animated=false){
      if(animated&&crossing){skip();return}
      if(animated&&trip.status().launch?.kind==='boat'){
        trip.backToBoat();focus();save();render(trip.status());return;
      }
      if(animated&&trip.mode==='boat'&&!reduced.matches&&!loading){
        if(sheet.open)sheet.close();
        embark(true);focus();return;
      }
      if(crossing)clearCrossing();
      ++version;loading=false;open.disabled=false;text(open.querySelector('span'),'Jelajahi laut');
      if(!trip.mode)return;
      if(sheet.open)sheet.close();
      const state=trip.status();
      gauge.hidden=cameraKit.hidden=true;releaseDepth();photoFrame=null;
      trip.select(null);shell.hidden=true;
      delete shell.dataset.mode;delete shell.dataset.transfer;trail.hidden=true;
      setPhase(null);
      document.body.classList.remove('at-sea');
      if(state.phase&&state.launch?.kind!=='boat')walk(true);
      else $('.world-settings').insertBefore(time,$('#preferences-open'));
      label(canvas,'aria-label',landLabel);
      leave(state);save();
    }
    open.addEventListener('click',()=>start());
    back.addEventListener('click',()=>{
      if(!trip.mode){endWalk();return}
      if(!trip.status().phase||trip.status().launch?.kind==='boat'){stop(true);return}
      trip.returnToBeach();
      focus();save();render(trip.status());
    });
    surface.addEventListener('click',()=>{
      if(trip.status().phase!=='dive')return;
      trip.surface();
      focus();save();render(trip.status());
    });
    function pick(x=canvas.clientWidth/2,y=canvas.clientHeight/2){
      return IslandControls.selectSubject(targets,x,y,animal=>photoFrame?.engine.clearWater(animal));
    }
    function logAnimal(target){
      if(!target||!photoFrame?.engine.clearWater(target.animal))return false;
      const fresh=trip.discover(target.kind);
      if(fresh){album.record(target.kind,photoFrame.info);save()}
      return true;
    }
    function shoot(){
      if(!photoFrame||gauge.hidden||paused()||loading)return;
      const {engine,now,info}=photoFrame;
      // WebGL's backbuffer is transient. Paint the same pose once and copy
      // synchronously, before the compositor clears it for the next frame.
      if(!engine.photographReef(now))return;
      const subject=chosen&&logAnimal(chosen)?chosen.kind:null;
      if(trip.noteReef('wreck'))save();
      if(album.capture({...info,kind:subject}))releaseDepth();
    }
    camera.addEventListener('click',shoot);
    function observe(x,y){
      const a=pick(x,y);
      if(logAnimal(a))audio?.cue();
      else trip.miss();
    }
    function act(){
      if(crossing){skip();return}
      const {mode,phase}=trip.status();
      if(!mode||phase==='ride'||phase==='landed')return;
      if(mode==='snorkel'&&(!phase||phase==='dive')){
        const id=trip.status().reefFocus;
        if(id){
          if(trip.noteReef(id)){audio?.cue();save()}
          openBook(id);return;
        }
        observe();
      }
      else trip.action();
      focus();save();render(trip.status());
    }
    action.addEventListener('click',act);
    function tap(x,y){
      const {mode,phase,riding}=trip.status();
      if(mode==='snorkel'&&(!phase||phase==='dive'))observe(x,y);
      else if(mode==='surf'&&(phase==='ready'||(!phase&&!riding)))act();
      focus();
    }
    function setPhase(phase){
      const previous=shell.dataset.phase;
      if(previous===phase||(!previous&&!phase))return;
      if(phase)shell.dataset.phase=phase;
      else delete shell.dataset.phase;
      surface.hidden=phase!=='dive';
      if(previous&&phase==='dive')shell.dataset.splash='dive';
      else if(previous==='dive'&&phase)shell.dataset.splash='surface';
      else delete shell.dataset.splash;
      // A surfacing player must never be able to tap a fish from the last frame.
      targets=[];chosen=null;photoFrame=null;
    }
    function diveHint(touch){
      if(chosen)return touch?'Ketuk satwa atau tekan Amati.':'Tekan E untuk mengamati satwa.';
      return touch?'Tahan panah untuk mengatur kedalaman.':'Z naik, X turun. C untuk foto, J untuk jurnal.';
    }
    function journey(s,touch,done){
      const {mode,phase,auto,meters}=s;
      const surf=mode==='surf',swim=mode==='swim';
      const steering=touch?'Arahkan stik mengikuti panah.':'W / S untuk maju dan mundur. A / D untuk berbelok.';
      const gates=s.score+'/'+totals.surf+' · Rekor '+s.log.surf+'/'+totals.surf;
      const recorded=s.log[mode]+'/'+totals[mode];
      switch(phase){
        case 'cruise':return [moorings[s.launch.site],meters+' m','Belok untuk mengambil alih.','Kendali manual'];
        case 'moored':return ['Perahu tertambat',moorings[s.launch.site],'Perahu menunggu di sini.','Selam dari perahu'];
        case 'plunge':return ['Selam dari perahu','','',null];
        case 'climb':return ['Naik perahu','','',null];
        case 'pickup':return ['Ke perahu',meters+' m',auto?'Berenang bebas untuk mengambil alih.':'Dekati sisi perahu untuk naik.',
          auto?'Renang bebas':'Berenang ke perahu'];
        case 'outbound':
        case 'return':{
          const returning=phase==='return';
          const name=returning?'Ke pantai':surf?'Menuju ombak':swim?tasks.swim:'Menuju terumbu';
          const detail=swim&&!returning?recorded:auto?'Otomatis':'Manual';
          return [name,meters+' m · '+detail,auto?'Belok untuk mengambil alih.':steering,auto?'Kendali manual':'Ikuti rute'];
        }
        case 'ready':
          return surf?['Ombak datang',gates,'Lewati celah di antara dua pelampung.','Berselancar']:
            ['Di atas terumbu',recorded,'Menyelam untuk mengamati satwa.','Selam'];
        case 'ride':
          return [tasks.surf,gates,touch?'Geser stik ke kiri atau kanan.':'A / D untuk melewati tiap gerbang.',null];
        case 'finished':
          return surf?[tasks.surf,gates,'Dayung lagi atau kembali ke pantai.','Dayung lagi']:
            [tasks.swim,recorded,'Tersimpan di Paspor','Ulangi rute'];
        case 'dive':
          return ['Satwa utama',recorded+(s.target?' · '+meters+' m':done?' ✓':''),
            diveHint(touch),'Amati'];
        case 'landed':
          return ['Pantai','','',null];
      }
    }
    let navKey='',splashed=false;
    function navigation(s){
      const {mode,phase,launch}=s,boat=launch?.kind==='boat',film=phase==='climb'||phase==='plunge';
      const key=[mode,phase,boat,s.nearWreck,!!crossing].join('/');
      if(key===navKey)return;
      navKey=key;
      shell.dataset.mode=mode;
      for(const id of modes)buttons[id].setAttribute('aria-pressed',String(id===mode));
      options.hidden=!!phase;
      reefButton.hidden=mode!=='boat'||!!phase;
      text(reefButton,s.nearWreck?'Tambatkan perahu':'Ke terumbu');
      reefButton.setAttribute('aria-haspopup',s.nearWreck?'false':'dialog');
      shell.toggleAttribute('data-transfer',film);
      if(crossing)return;
      const caption=film?'Lewati':boat?(phase==='cruise'?'Batalkan rute':phase==='moored'?'Berlayar':'Ke perahu'):
        phase?'Pantai':'Pulau';
      text(back.lastElementChild,caption);
      label(back,'aria-label',boat?(caption==='Ke perahu'?'Kembali ke perahu':caption):phase?'Kembali ke pantai':'Kembali ke pulau');
    }
    function render(s){
      navigation(s);
      const {mode,log,auto,flash,phase}=s,touch=matchMedia('(pointer:coarse)').matches;
      const dive=mode==='snorkel'&&(!phase||phase==='dive'),surf=mode==='surf',done=log[mode]===totals[mode];
      setPhase(phase);
      const headingHome=phase==='landed'||(phase==='return'&&auto);
      if(back.disabled!==headingHome)back.disabled=headingHome;
      const hideChart=!s.course||s.launch?.kind==='boat'||phase==='return'||phase==='landed';
      if(chartButton.hidden!==hideChart)chartButton.hidden=hideChart;
      arc.hidden=!s.target;
      if(s.target)arc.firstElementChild.style.transform='rotate('+s.angle+'rad)';
      const alerts={...species,reefEdge:'Kembali ke tengah terumbu.',shallows:'Air dangkal. Ubah arah.',mark:'Pelampung tercapai',miss:'Gerbang terlewat',
        gate:'Gerbang terlewati',aim:'Bidik satwa dari dekat.'};
      if(!loading&&performance.now()>=failedUntil){
        const note=alerts[flash]||(dive&&s.blocked?'Kembali ke tengah terumbu.':
          surf&&s.over&&(!phase||phase==='finished')?'Gerbang '+s.score+' dari '+totals.surf:
          done&&dive?(s.seen.size===IslandSea.wildlife.length?'Semua satwa tercatat':'Tiga satwa utama tercatat'):done&&!surf&&(!phase||phase==='finished')?'Rute selesai':'');
        msg.hidden=!note;if(note)text(msg,note);
      }
      aim.hidden=!dive;
      flow.hidden=!dive;
      if(trail.hidden===dive){
        trail.hidden=gauge.hidden=cameraKit.hidden=!dive;
        if(!dive){photoFrame=null;releaseDepth()}
      }
      aim.classList.toggle('in-range',!!chosen);
      aim.classList.toggle('at-site',!!s.reefFocus&&!chosen);
      if(dive){
        syncLamp(s.torch);
        const guided=s.reefGuide,site=s.reefFocus,found=site==='wreck'?s.bellLogged:s.reefNotes.has(site);
        text(meter,s.depth.toFixed(1)+' m');
        text(progress,s.seen.size+'/'+IslandSea.wildlife.length);
        camera.classList.toggle('has-subject',!!chosen);
        const subject=chosen?.kind||'';
        if(camera.dataset.subject!==subject){
          camera.dataset.subject=subject;
          label(camera,'aria-label',subject?'Ambil foto · '+species[subject]:'Ambil foto');
        }
        const countText=s.reefNotes.size+'/'+stops.length;
        const exiting=['surface','shore','exit'].includes(guided);
        turtle.hidden=s.cave||!!guided;
        fork.hidden=!s.cave||exiting;
        cave.hidden=!!guided&&!s.cave||exiting;
        text(turtle,s.atWreck?'Gua':'Ikuti penyu');
        text(cave,s.atWreck?'Keluar':s.cave?'Keluar gua':'Gua');
        label(cave,'aria-label',s.atWreck?'Tinggalkan kapal':s.cave?'Keluar gua':'Masuk gua');
        cave.classList.toggle('inside',s.cave);
        text(guideText,guided?'Berhenti':s.atWreck?'Cari lonceng':nextStop(s)?'Jalur karang':'Berikutnya');
        text(notesText,countText);
        if(s.atWreck||guided==='wreck'||guided==='out'||guided==='octopus'||guided==='ray'){
          const wild=guided==='octopus'||guided==='ray';
          const leaving=guided==='out'||s.atWreck&&guided&&guided!=='wreck'&&guided!=='octopus';
          text(goal,wild?species[guided]:leaving?'Menuju laut lepas':s.inCabin?'Kabin':'Kapal pos');
          text(count,s.verticalTarget?(s.verticalTarget>s.depth?'↓ ':'↑ ')+s.verticalTarget.toFixed(1)+' m':
            s.target?s.meters+' m':site?'Lonceng kuningan':s.inCabin?'Kapal pos':'Bangkai kapal');
          text(tip,guided?'Berenang bebas untuk mengambil alih.':site?(found?'Pilih Keluar untuk berenang melalui pintu.':'Tepat di depanmu. Pilih Catat.'):
            chosen?diveHint(touch):s.inCabin?'Lihat lonceng di ujung kabin.':'Masuk lewat geladak yang terbuka.');
          text(action,site?(found?'Baca catatan':'Catat'):'Amati');action.hidden=false;
          if(!loading&&!flash&&performance.now()>=failedUntil){
            msg.hidden=!s.blocked;
            if(s.blocked)text(msg,s.inCabin?'Pilih Keluar untuk berenang melalui pintu.':'Atap kabin. Ikuti bukaan yang terang.');
          }
          if(!guided)arc.hidden=true;
          return;
        }
        if(guided==='turtle'||guided==='cave'||exiting||s.cave&&!guided&&!site){
          text(goal,exiting?(s.cave?'Menuju mulut gua':'Menuju permukaan'):guided==='turtle'?'Penyu hijau':sites[s.branch]||'Lorong karang');
          text(count,s.target?s.meters+' m':countText);
          text(tip,guided==='surface'||guided==='shore'?(s.cave?'Naik setelah keluar dari gua.':'Berenang ke permukaan.'):
            guided==='turtle'?'Berenang pelan, jaga jarak dari penyu.':
            guided?'Berenang bebas untuk mengambil alih.':s.depth>=2.5?'Geser layar untuk melihat ke atas.':'Ikuti cahaya ke ujung lorong.');
          text(action,'Amati');action.hidden=false;
          if(!flash&&!loading&&performance.now()>=failedUntil){
            msg.hidden=!s.blocked;if(s.blocked)text(msg,'Kembali ke tengah lorong.');
          }
          return;
        }
        if(guided||site){
          text(goal,sites[guided||site]);text(count,guided?s.meters+' m':countText);
          text(tip,guided?'Berenang bebas untuk mengambil alih.':site==='cave'&&found?'Pilih Cabang atau berenang menuju cahaya di kiri dan kanan.':found?'Baca lagi atau pilih perhentian berikutnya.':'Tepat di depanmu. Pilih Catat.');
          text(action,site?(found?'Baca catatan':'Catat'):'Amati');action.hidden=false;
          if(!guided)arc.hidden=true;
          if(!flash&&!loading&&performance.now()>=failedUntil)msg.hidden=true;
          return;
        }
      }
      if(phase){
        const [name,detail,instruction,verb]=journey(s,touch,done);
        text(goal,name);text(count,detail);text(tip,instruction);
        action.hidden=!verb;
        if(verb)text(action,verb);
        return;
      }
      text(goal,dive?'Satwa utama':tasks[mode]);
      const status=surf?s.score+'/'+totals.surf+' · Rekor '+log.surf+'/'+totals.surf:
        log[mode]+'/'+totals[mode]+(s.target?' · '+s.meters+' m':done?' ✓':'');
      text(count,status);
      const instruction=dive?diveHint(touch):
        surf?(!s.riding?'Lewati celah di antara dua pelampung.':touch?'Geser stik ke kiri atau kanan.':'A / D untuk melewati tiap gerbang.'):
        done?'Tersimpan di Paspor':auto?(mode==='boat'?'Kemudi otomatis aktif. Belok untuk mengambil alih.':'Mengikuti lintasan. Belok untuk berenang bebas.'):
        touch?'Gunakan stik untuk menuju pelampung jingga.':'W / S untuk maju dan mundur. A / D untuk berbelok.';
      text(tip,s.nearWreck?'Pilih Tambatkan perahu untuk menyelam.':instruction);
      action.hidden=surf&&s.riding;
      text(action,dive?'Amati':surf?(s.over?'Ulangi ombak':'Berselancar'):done?'Ulangi rute':auto?'Kendali manual':s.stranded?'Ke perairan dalam':'Ikuti rute');
    }
    function draw(engine,pose,now){
      if(pose.spray?.length&&!splashed){audio?.step(true,1,true);splashed=true}
      if(!pose.spray?.length)splashed=false;
      if(crossing)pose=IslandBoarding.sample(crossing.time,crossing.land,pose,getWorld().tide);
      audio?.update(pose.anchored&&pose.mode==='boat'?'shore':pose.mode,pose.speed,now,getWorld(),pose.stroke,pose.breath);
      engine.setState({sea:pose,arrival:null,room:null,destination:null,photoTarget:null});
      engine.draw(now);
      const state=trip.status();
      if(pose.mode==='snorkel'){
        const width=canvas.clientWidth,height=canvas.clientHeight;
        const {x:cx,z:cz}=pose.current;
        const strength=Math.hypot(cx,cz);
        const bearing=Math.atan2(cx,-cz)-pose.yaw;
        needle.style.transform='rotate('+bearing.toFixed(2)+'rad)';
        text(rate,strength.toFixed(2)+' m/s');
        const [x,,z]=pose.eye;
        const site=state.atWreck?'wreck':IslandReefChannel.branch({x,z})||(z<-9?'cave':z<-3?'arch':
          Math.hypot(x+3.22,z-3.24)<2.6?'fan':Math.hypot(x-4.54,z-1.51)<2.6?'garden':'reef');
        photoFrame={engine,now,info:{site,night:getWorld().night>.5,depth:state.depth}};
        targets=[];
        for(const a of pose.animals){
          // Looking out through the cave mouth can reveal open-water fish.
          // Depth and the actual mesh decide visibility on either side.
          const p=engine.project(a.x,a.y,a.z);
          const depth=Math.hypot(a.x-pose.eye[0],a.y-pose.eye[1],a.z-pose.eye[2]);
          if(!p.visible||depth>5.8||a.size<.15)continue;
          targets.push({kind:a.kind,animal:a,depth,x:p.x*width,y:p.y*height,radius:Math.max(29,(a.kind==='ray'?.36:a.kind==='turtle'?.31:.14)*height/depth)});
        }
        chosen=pick();
      }
      render(state);
      if(!chartButton.hidden&&now>chartAt){chart(smallMap,state,false);chartAt=now+.12}
      if(now>saveAt){saveAt=now+2;save()}
    }
    function interrupt(){
      releaseDepth();
      if(loading)stopLoading();
    }
    function stopLoading(){
      ++version;loading=false;open.disabled=false;
      text(open.querySelector('span'),'Jelajahi laut');msg.hidden=true;
    }
    return {start,stop,draw,tap,act,mute,walk,cross,vertical,album,shoot,toggleTorch,interrupt,get crossing(){return !!crossing},ambience(now,home){
        const mode=document.body.classList.contains('on-beach')?'shore':home?'house':'land';
        audio?.update(mode,0,now,getWorld());
      },
      step:(wet,run)=>audio?.step(wet,run),cue:()=>audio?.cue(),purr:()=>audio?.purr(),chimes:()=>audio?.chimes(),get loading(){return loading}};
  }
  root.SeaUI={create,modelsFor,names,tasks,species,sites,bellStory};
})(globalThis);

;
// One saved island clock. Simulation advances only while the world is playing.
(() => {
  'use strict';
  const modes=['auto','sun','rain','mist'];
  const secondsPerHour=30;
  const clamp=x=>Math.min(1,Math.max(0,x));
  const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
  const band=(h,mid,radius)=>smooth(1-Math.abs(h-mid)/radius);
  // Island coordinates are east +X, south +Z. The arc passes just south of
  // the zenith, so a shadow camera looking along the beam never flips at noon.
  function sunAt(hours){
    const angle=(hours%24-12)*Math.PI/12,c=Math.cos(angle);
    const x=-.761*Math.sin(angle),y=c+.08,z=.649-.37*c;
    const length=Math.hypot(x,y,z);
    return [x/length,y/length,z/length];
  }
  const tideAt=hour=>.34*Math.cos((hour-6)*Math.PI/6);
  const timeText=h=>{
    const m=Math.floor(h*60+1e-7)%1440;
    return [Math.floor(m/60),m%60].map(v=>String(v).padStart(2,'0')).join(':');
  };
  function forecast(hours,mode='auto'){
    const hour=hours%24,day=Math.floor(hours/24);
    const night=1-smooth((hour-5)/1.8)*smooth((19.4-hour)/1.8);
    const dusk=band(hour,6.1,1.25)+band(hour,18,1.25);
    // A morning shower and a smaller late squall drift a little each day.
    const early=hour-11.65-1.6*Math.sin(day*2.31);
    const late=hour-16.25-1.25*Math.sin(day*1.26);
    const storm=Math.max(band(early,0,1.55),band(late,0,1.12)*.78);
    const rain=mode==='auto'?smooth(storm*1.28-.14):Number(mode==='rain');
    const fog=mode==='auto'?Math.max(band(hour,5.75,2.6),.58*band(hour,18.9,2.3),rain*.26):
      mode==='mist'?1:.24*rain;
    const cloud=mode==='auto'?Math.max(.09,.88*band(early,0,2.6),.76*band(late,0,1.75),fog*.48,rain):
      mode==='mist'?.62:rain;
    const wind=.18+.12*Math.sin(hours*1.44)+cloud*.29+rain*.4;
    const tide=tideAt(hour);
    const tideName=tide>.31?'Pasang tinggi':tide<-.31?'Surut terendah':tideAt(hour+.01)>tide?'Air naik':'Air turun';
    const weather=rain>.09?'Hujan':fog>.38?'Berkabut':cloud>.4?'Berawan':night>.5?'Malam cerah':'Cerah';
    return {hour,night,dusk,cloud,rain,fog,wind,tide,tideName,weather};
  }
  function create(saved,legacyNight=false){
    let hours=Number.isFinite(saved?.hours)&&saved.hours>=0&&saved.hours<1e8?saved.hours:legacyNight?21:8;
    let mode=modes.includes(saved?.mode)?saved.mode:'auto',running=saved?.running!==false;
    const world=forecast(hours,mode);
    function step(dt){
      if(running)hours+=dt/secondsPerHour;
      const target=forecast(hours,mode);
      // Ease manual jumps in the waterline and atmospheric density. The clock
      // and readings change immediately so paused weather selection stays useful.
      for(const k of ['rain','cloud','fog','wind','tide','dusk']){
        const a=1-Math.exp(-dt*(k==='tide'?1.65:2.2));
        target[k]=world[k]+(target[k]-world[k])*a;
      }
      return Object.assign(world,target);
    }
    return {world,step,reading:()=>forecast(hours,mode),
      snapshot:()=>({hours,mode,running}),
      setTime(h){if(Number.isFinite(h)&&h>=0&&h<24)hours=Math.floor(hours/24)*24+h;step(0)},
      setWeather(m){if(modes.includes(m))mode=m;step(0)},
      setRunning(v){running=!!v}
    };
  }
  // Unlock once per kind of experience, including entries from earlier saves.
  function keepsakes({journal,hunt,discoveries,trip,viewed,done}){
    const items=[];
    if(journal.has('seduh'))items.push('Coffee');
    if(hunt.petted||hunt.album.length)items.push('Cat');
    if(discoveries.has('punggung')||discoveries.has('awan'))items.push('Trail');
    if(trip.record('surf')>0)items.push('Surf');
    if(viewed||done.length)items.push('Studio');
    return items;
  }
  globalThis.IslandLife={create,keepsakes,modes,timeText,tideAt,sunAt,forecast};
})();

;
// The clock chooses destinations. Residents walk there on the same terrain as the player.
(function(root){
  'use strict';
  const nav=root.IslandPlay;
  const messages={};
  function say(id,en){messages[id]=en;return id;}
  const together=say('Jalan bersamamu','Walking with you');
  const waiting=say('Menunggumu','Waiting for you');
  const visiting=say('Bertamu ke rumahmu','Visiting your home');
  const walk=say('Di perjalanan','On the way');
  const cover=say('Mencari tempat berteduh','Heading for shelter');
  const pierRoof=say('Berteduh di Dermaga Aplikasi','Taking shelter at the app pier');
  const workshopRoof=say('Berteduh di Bengkel Web','Taking shelter at the workshop');
  const drizzle=say('Menunggu tetes terakhir','Waiting for the last drops');
  const pierLow=say('Air surut. Dari sisi kolam ini, batu-batu di dasarnya kelihatan.','Low tide. You can see the stones on the bottom from this side of the pool.');
  const pierHigh=say('Air pasang. Tunggu sampai pelampung merah itu tenggelam, baru tarik.','High tide. Wait till that red float goes under before you pull.');
  const people=[
    {
      id:'nara',name:'Nara',role:say('Nelayan','Fisherman'),pace:1.36,stride:1.42,
      traveling:say('Kalau mau ikut mancing, cari joran di dekat mercusuar barat.','Want to fish with me? Look for the rod near the western lighthouse.'),
      wet:say('Jaringku sudah aman. Kita tunggu hujannya reda dulu, ya.','My nets are stowed away. Let’s wait out the rain here.'),
      shower:say('Aku mau ke atap belang di dermaga. Ikut, yuk.','I’m heading for the striped awning at the pier. Come along.'),
      shelter:{x:-12.54,z:3.66,heading:-.08,label:pierRoof},
      day:[
        {at:5,tip:'pancing',nod:.19,x:-34.65,z:7.12,heading:-2.23,activity:say('Memeriksa pancing','Checking the line'),
          line:say('Coba pancingku. Kalau pelampungnya baru goyang sedikit, tunggu dulu.','Try my rod. If the float only bobs a little, give it another moment.')},
        {at:8.25,tip:'jingga',x:-2.98,z:9.5,heading:1.1,activity:say('Mengantar ikan','Delivering fish'),
          line:say('Tadi Jingga mengikutiku dari dermaga. Pasti karena ikan ini.','Jingga followed me all the way from the pier. Must be the fish.')},
        {at:11.75,tip:'beach',x:-11,z:4.72,heading:.32,activity:say('Istirahat di dermaga','Taking a break at the pier'),
          line:say('Kalau mau ke pantai, seberangi jembatan barat. Papannya ada di rak.','Cross the west bridge for the beach. The boards are on the rack.')},
        {at:15.5,tip:'subak',x:-28.96,z:5.04,heading:2.39,activity:say('Menengok pintu air','Checking the sluice'),
          line:say('Lihat pintu kayu di sana? Air untuk sawah lewat situ.','See that wooden gate? That’s where the water flows into the rice fields.')},
        {at:18.75,tip:'suar',x:-39.75,z:-3.05,heading:-1.98,activity:say('Jaga mercusuar','Lighthouse watch'),
          line:say('Lihat kilatan suar? Ingat urutannya, lalu balas dengan pola yang sama.','See the lighthouse flashes? Remember their order and signal it back.')}
      ]
    },
    {
      id:'sari',name:'Sari',role:say('Peracik kopi','Barista'),pace:1.52,stride:1.36,
      traveling:say('Aku sering lewat jembatan utara. Kedai kopiku ada di ujung jalan itu.','I often take the north bridge. My coffee stall is at the end of that trail.'),
      wet:say('Kalau hujan begini, aroma kopi yang baru digiling lebih terasa.','I love the smell of freshly ground coffee on a rainy day.'),
      shower:say('Kita ke Bengkel Web, yuk. Biji kopiku harus tetap kering.','Let’s head to the web workshop. I need to keep these beans dry.'),
      shelter:{x:.43,z:-7.13,heading:.38,label:workshopRoof},
      day:[
        {at:5.5,tip:'seduh',x:-4.18,z:-36.39,heading:-2.58,activity:say('Memilih buah kopi','Picking coffee cherries'),
          line:say('Aku petik yang merah saja. Yang masih hijau kubiarkan matang dulu.','I only pick the red cherries. The green ones need a little longer.')},
        {at:7,tip:'seduh',x:3,z:11.94,heading:-.92,activity:say('Mengantar kopi pagi','Morning coffee delivery'),
          line:say('Kopi Dhika sudah siap. Mau seduh sendiri? Coba alat Drippy di kebun utara.','Dhika’s coffee is ready. Want to brew your own? Try Drippy in the northern grove.')},
        {at:10.5,tip:'seduh',nod:.21,x:-1.94,z:-35.03,heading:.65,activity:say('Meracik kopi','Brewing coffee'),
          line:say('Tuang airnya sedikit demi sedikit. Lihat timbangan setiap kali menuang.','Pour a little water at a time. Watch the scale as you pour.')},
        {at:16,tip:'danau',x:11.36,z:-32.56,heading:2.1,activity:say('Jalan sore di danau','Lakeside walk'),
          line:say('Dari sini aku bisa lihat dua cadik bambu di sisi jukung.','From here I can see the two bamboo outriggers on the boat.')},
        {at:19.25,tip:'web',x:3,z:-6.98,heading:-.3,activity:say('Pulang lewat bengkel','Heading home past the workshop'),
          line:say('Aku lewat bengkel tiap malam. Besok pagi aku kembali ke kebun kopi.','I pass the workshop every night. I’ll be back at the coffee grove in the morning.')}
      ]
    },
    {
      id:'bima',name:'Bima',role:say('Juru ukur','Surveyor'),pace:1.62,stride:1.55,
      traveling:say('Aku sedang memetakan jalur di timur. Coba cari meja peta Reloc.','I’m mapping the eastern trails. Look for the Reloc map table.'),
      wet:say('Petaku sudah kusimpan. Kalau hujan begini, punggungan susah terlihat.','I’ve packed away my maps. It’s hard to see the ridge in this rain.'),
      shower:say('Tadi awan sudah menutupi bukit. Aku mau berteduh di Bengkel Web.','Clouds have covered the hill. I’m heading for the web workshop.'),
      shelter:{x:1.57,z:-7.13,heading:-.38,label:workshopRoof},
      day:[
        {at:6,tip:'data',nod:.16,x:11.1,z:4.68,heading:-.38,activity:say('Mencatat hasil ukur','Logging measurements'),
          line:say('Aku mulai dari observatorium. Di dalamnya ada dasbor data karya Dhika.','I start at the observatory. Dhika’s data dashboard is on display inside.')},
        {at:9.75,tip:'rute',x:35.03,z:-2.1,heading:1.99,activity:say('Memeriksa peta Reloc','Checking the Reloc map'),
          line:say('Coba cari jalan dari rumah ke kantor di meja Reloc. Perhatikan simpangnya.','Try tracing a route from home to work on the Reloc table. Watch the junctions.')},
        {at:14.5,tip:'punggung',x:33.3,z:-6.57,heading:2.67,activity:say('Menandai jalur pendakian','Marking the summit trail'),
          line:say('Ikuti patok batu sampai punggungan. Dari atas, sawahnya terlihat jelas.','Follow the stone markers to the ridge. You can see the rice fields from up there.')},
        {at:17.5,tip:'bintang',x:43.42,z:4.66,heading:1.97,activity:say('Menyiapkan teleskop','Setting up the telescope'),
          line:say('Begitu bintang muncul, cocokkan polanya dengan atlas di teleskop.','When the stars come out, match their patterns to the atlas at the telescope.')},
        {at:22,tip:'bintang',nod:-.26,x:16.9,z:1.35,heading:.74,activity:say('Membaca langit malam','Studying the night sky'),
          line:say('Kalau langit cerah, coba teleskop di ujung tanjung timur.','If the sky is clear, try the telescope on the eastern headland.')}
      ]
    }
  ];
  root.IslandI18n?.addMessages(messages);

  const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
  const [homeX,homeZ]=root.ISLAND_MAP.home.center;
  const inside=p=>p&&Math.abs(p.x-homeX)<1.1&&p.z>homeZ-.9&&p.z<homeZ+2.1;
  // Stand at the four corners of the woven mat, clear of the central sightline
  // to the postcard, letter and desk even when the house is fully furnished.
  const corners=[-.70,1.5].flatMap(z=>[.94,-.94].map(x=>({x:homeX+x,z:homeZ+z,guest:true})));

  function visitHome(local,player){
    const {pose,motor}=local;
    const old=local.goal?.guest?local.goal:null;
    const dx=player.x-(local.px??player.x),dz=player.z-(local.pz??player.z);
    local.px=player.x;local.pz=player.z;
    const approach=pose.guestReady&&distance(old,player)<1.65&&
      (pose.x-player.x)*dx+(pose.z-player.z)*dz>.84*distance(old,player)*Math.hypot(dx,dz);
    if(old&&!approach&&distance(old,player)>1.02)return;
    // Keep the same side on reload. When the host walks into this spot,
    // move along one edge of the rug rather than crossing the whole room.
    const room=corners.filter(p=>p!==old&&distance(p,player)>1.15);
    const beside=room.find(p=>old&&(Math.abs(dx)>Math.abs(dz)?p.x===old.x:p.z===old.z));
    const spot=room.find(p=>distance(pose,p)<.05)||beside||room.find(p=>
      (player.x>homeX+.08)===(p.x<homeX))||room[0];
    const route=[];
    function via(to){
      route.push(...nav.outdoorRoute(route.at(-1)||pose,to));
    }
    if(!inside(pose)){
      // Line up with the steps while the guest is still on the grass.
      const x=homeX+.8*Math.sign(spot.x-homeX);
      if(Math.abs(pose.x-homeX)>.86||pose.z>homeZ+3.25||pose.z<homeZ)via({x,z:homeZ+3.25});
      via({x,z:homeZ+1.54});
    }
    via(spot);
    local.goal=spot;
    motor.follow(route);
  }

  // Enter each awning from the front. A diagonal shortcut would cut through
  // the wooden support at the pier or the other resident at the workshop.
  function shelterRoute(from,to,entering){
    const place=entering?to:from;
    const step={x:place.x,z:place.z+1.7};
    if(entering&&Math.abs(from.x-to.x)<.34&&distance(from,to)<1.7)return nav.outdoorRoute(from,to);
    const first=nav.outdoorRoute(from,step),last=nav.outdoorRoute(step,to);
    return first.length&&last.length?first.concat(last):nav.outdoorRoute(from,to);
  }

  // Close before the rim hits a low eave. This follows the actual position,
  // including a companion walking through a doorway with the player.
  function nearEaves({x,z}){
    const [hx,hz]=root.ISLAND_MAP.home.center;
    return (Math.abs(x+13)<2.65&&z>3&&z<6.05)||
      (Math.abs(x-1)<2.48&&z>-7.8&&z<-4.93)||
      (Math.abs(x-hx)<3.1&&Math.abs(z-hz)<2.9)||
      (Math.abs(x)<3.2&&Math.abs(z+37)<2.05);
  }

  // Stop at speaking distance along the actual path. A straight offset from
  // the player can put the last footstep in the water at a bridge entrance.
  function stopShort(start,route,gap){
    while(route.length){
      const a=route.at(-2)||start,b=route.at(-1),length=distance(a,b);
      if(length>gap){
        route[route.length-1]={x:b.x+(a.x-b.x)*gap/length,z:b.z+(a.z-b.z)*gap/length};
        break;
      }
      route.pop();gap-=length;
    }
  }

  // Step to the side when the visitor turns back. Use actual displacement:
  // the avatar's shoulders take a moment to turn after a change of direction.
  function makeRoom(pose,player,dx,dz){
    const step=Math.hypot(dx,dz);
    if(step<.001)return null;
    const x=dx/step,z=dz/step;
    const forward=(pose.x-player.x)*x+(pose.z-player.z)*z;
    const side=(pose.x-player.x)*z-(pose.z-player.z)*x;
    if(forward<=0||forward>2.2||Math.abs(side)>.83)return null;
    const preferred=side<0?-.96:.96;
    for(const offset of [preferred-side,-preferred-side]){
      const point={x:pose.x+z*offset+x*.26,z:pose.z-x*offset+z*.26};
      if(nav.outdoorRoute(pose,point).length===1)return point;
    }
    return null;
  }

  function guidePartner(local,dt,player,target){
    const {pose,motor}=local;
    if(!player){
      if(local.goal){motor.halt();local.goal=null}
      local.px=local.pz=null;
      return;
    }
    const dx=player.x-(local.px??player.x),dz=player.z-(local.pz??player.z);
    local.px=player.x;local.pz=player.z;
    local.cooldown-=dt;
    if(local.goal?.aside&&local.cooldown>0)return;
    const aside=makeRoom(pose,player,dx,dz);
    if(aside){
      motor.follow([aside]);
      local.goal={...aside,aside:true};local.cooldown=.65;
      return;
    }
    // Stay on this side when the preferred spot is beyond the visitor.
    const sameSide=target&&(pose.x-player.x)*(target.x-player.x)+(pose.z-player.z)*(target.z-player.z)>=0;
    // An assigned spot at the other end of a bench has a walkable route around it.
    const waypoint=target&&(target.bench||sameSide)&&distance(target,player)>=1.1&&nav.walkable(target.x,target.z);
    const point=waypoint?target:player;
    if(local.goal&&(local.cooldown>0||distance(point,local.goal)<.16))return;
    // Never pass the live player object into a route. The motor retains the
    // last point until the next replan, even when the player turns a corner.
    local.goal={x:point.x,z:point.z};
    local.cooldown=.16;
    const route=nav.outdoorRoute(pose,local.goal);
    if(!waypoint){
      stopShort(pose,route,1.45);
      // A restored visitor may already occupy the resident's position.
      // Try a short step back, then to either side on narrow decks.
      if(!route.length&&distance(player,pose)<.86&&!player.moving){
        const away=Math.atan2(pose.x-player.x,pose.z-player.z);
        for(const turn of [0,Math.PI/2,-Math.PI/2,Math.PI]){
          const spot={x:player.x+1.45*Math.sin(away+turn),z:player.z+1.45*Math.cos(away+turn)};
          if(nav.outdoorRoute(pose,spot).length===1){route.push(spot);break}
        }
      }
    }
    motor.follow(route);
  }

  function movement(pose,{pace,stride}){
    return nav.motion(pose,pose.accompanying
      ?{pace:3.95,stride:1.79,turnRate:7.7,acceleration:8,braking:12}
      :{pace,stride,turnRate:5.2,acceleration:3.4,braking:4.8});
  }

  function create(saved){
    const locals=people.map((person,i)=>{
      const {id,name,role}=person;
      const pose={id,name,role,gesture:0,glance:0,umbrella:false,accompanying:false,guestReady:false};
      const prior=saved?.[id];
      if(prior&&nav.walkable(prior.x,prior.z)&&Number.isFinite(prior.heading)){
        pose.x=prior.x;pose.z=prior.z;pose.heading=prior.heading;
      }
      return {pose,motor:movement(pose,person),
        phase:i*2.13,near:false,wave:0,pause:0,rate:1,departure:0};
    });
    const poses=locals.map(local=>local.pose);
    let raining=!!saved?.raining;
    function accompany(id){
      for(const [i,local] of locals.entries()){
        const {pose}=local;
        const joining=pose.id===id;
        if(pose.accompanying===joining)continue;
        pose.accompanying=joining;
        pose.guestReady=false;local.visitTime=null;
        const gait=pose.gait;
        local.motor=movement(pose,people[i]);
        pose.gait=gait;
        local.goal=null;local.cooldown=0;local.px=local.pz=null;
        local.pause=0;local.rate=1;local.departure=0;
      }
    }
    function hail(id){
      const local=locals.find(entry=>entry.pose.id===id);
      if(!local)return;
      if(!local.pose.accompanying)local.pause=4.5;
      if(!local.wave)local.wave=1.6;
    }
    function step(dt,world,player,target){
      dt=Number.isFinite(dt)?Math.min(.12,Math.max(0,dt)):0;
      const hour=world.hour%24;
      // Hysteresis keeps people from reversing at every small change in rainfall.
      const wasRaining=raining;
      raining=world.rain>(raining ? .23 : .46);
      for(let i=0;i<locals.length;i++){
        const local=locals[i],person=people[i],{pose,motor}=local;
        const post=person.day.findLast(p=>p.at<=hour)||person.day[person.day.length-1];
        // Pause for the last drips and leave at different times, even with a paused clock.
        if(raining||pose.accompanying)local.departure=0;
        // Bima clears the eastern step before Sari heads home on that side.
        else if(wasRaining&&pose.sheltered)local.departure=.85+(2-i)*.76;
        local.departure=Math.max(0,local.departure-dt);
        const seeking=!pose.accompanying&&(raining||local.departure>0);
        const goal=seeking?person.shelter:post;
        if(pose.x===undefined)Object.assign(pose,{x:goal.x,z:goal.z,heading:goal.heading});
        const guest=pose.accompanying&&target?.home&&inside(player);
        if(guest)visitHome(local,player);
        else if(pose.accompanying){
          if(local.goal?.guest){motor.halt();local.goal=null;local.cooldown=0;local.px=local.pz=null}
          local.visitTime=null;
          guidePartner(local,dt,player,target?.home?null:target);
        }
        else if(goal!==local.goal){
          const leaving=local.goal===person.shelter&&pose.sheltered;
          local.goal=goal;
          motor.follow(seeking||leaving?shelterRoute(pose,goal,seeking):nav.outdoorRoute(pose,goal));
        }
        // Slow to a stop when hailed. Keep the motor's route and stride to
        // resume the walk without replanning, even on narrow bridges.
        local.pause=Math.max(0,local.pause-dt);
        const porch=guest&&Math.abs(pose.x-homeX)<3.3&&Math.abs(pose.z-homeZ)<4.3;
        const rate=local.pause>0?0:porch&&local.visitTime==null?.38:1;
        local.rate+=Math.max(-3*dt,Math.min(2.2*dt,rate-local.rate));
        if(dt>0&&(motor.hasRoute()||pose.moving)){
          motor.step(dt*local.rate);
          pose.speed*=local.rate;
          pose.moving=pose.speed>.012;
        }
        const traveling=motor.hasRoute();
        pose.walking=traveling&&local.rate>0;
        pose.guestReady=!!guest&&!traveling&&distance(pose,local.goal)<.03;
        if(pose.guestReady){
          if(local.visitTime==null){local.visitTime=0;local.wave=1.6}
          local.visitTime+=dt;
        }
        pose.sheltered=seeking&&!traveling&&distance(goal,pose)<.03;
        pose.umbrella=raining&&!porch&&!nearEaves(pose);
        const open=Number(pose.umbrella),prior=pose.canopy??(dt?0:open);
        const canopy=prior+Math.max(-dt*1.42,Math.min(dt*1.18,open-prior));
        // A value of zero means a folded umbrella in hand. Omit it in dry weather.
        pose.canopy=raining||canopy>0?canopy:undefined;
        if(pose.accompanying){
          pose.activity=pose.guestReady?visiting:traveling?together:waiting;
          pose.tip=null;
          pose.line=person.traveling;
        }else if(seeking){
          pose.activity=local.departure?drizzle:pose.sheltered?goal.label:cover;
          pose.tip=null;
          pose.line=pose.sheltered?person.wet:person.shower;
        }else{
          pose.activity=traveling?walk:post.activity;
          pose.tip=traveling?({nara:'pancing',sari:'seduh',bima:'rute'})[person.id]:post.tip;
          pose.line=traveling?person.traveling:post.line;
          if(!traveling&&person.id==='nara'&&post===person.day[0]){
            if(world.tide<-.14)pose.line=pierLow;
            if(world.tide>.14)pose.line=pierHigh;
          }
        }
        local.phase+=dt;
        const nearby=player!=null&&distance(player,pose)<(local.near?3.6:2.9);
        if(nearby&&!local.near&&!pose.walking&&!pose.accompanying)local.wave=1.6;
        local.near=nearby;
        local.wave=Math.max(0,local.wave-dt);
        pose.gesture=Math.min(1,local.wave*2,(1.6-local.wave)*2);
        const look=nearby?Math.atan2(player.x-pose.x,player.z-pose.z):pose.accompanying?pose.heading:goal.heading;
        if(!pose.walking)pose.heading=nav.turnToward(pose.heading,look,dt*2.7);
        // Scan the horizon at work, glance at passing visitors, then turn back.
        let glance=nearby?nav.turnToward(pose.heading,look,.62)-pose.heading:
          pose.walking?0:Math.sin(local.phase*.89)*.23+.11*Math.sin(local.phase*1.7);
        // After greeting the host, briefly look up at the picture above the desk.
        const glanceTime=pose.guestReady?local.visitTime%9:0;
        const interest=Math.max(0,Math.min(1,(glanceTime-2)*1.6,(4.7-glanceTime)*1.6));
        if(interest){
          const picture=Math.atan2(homeX-pose.x,homeZ-1.67-pose.z);
          glance+=interest*(nav.turnToward(pose.heading,picture,.68)-pose.heading);
        }
        pose.glance=nav.turnToward(pose.glance,glance,dt*1.9);
        const nod=interest?-.18*interest:nearby||traveling||seeking||pose.accompanying?0:post.nod||0;
        pose.nod=nav.turnToward(pose.nod||0,nod,dt*.7);
      }
      return poses;
    }
    function snapshot(){
      const result={raining};
      for(const {id,x,z,heading} of poses)if(x!==undefined)result[id]={x,z,heading};
      return result;
    }
    return {step,snapshot,hail,accompany};
  }
  root.IslandResidents={create};
})(globalThis);

;
(() => {
  'use strict';
  const {setText,setAttribute,addMessages}=IslandI18n;
  const {timeText,tideAt}=IslandLife;
  const tabNames={sky:'Cuaca',people:'Penghuni',home:'Rumahku'};
  const titles={sky:'Waktu & cuaca',people:'Penghuni pulau',home:'Rumahku'};
  const weather={auto:'Otomatis',sun:'Cerah',rain:'Hujan',mist:'Kabut'};
  const objects={
    Studio:['Laptop','Lihat satu karya di dalam galeri.',0,1.15,-1.49],
    Coffee:['Peralatan kopi','Seduh kopi bersama Dhika.',-1.9,1.3,.23],
    Cat:['Keranjang Jingga','Elus atau potret Jingga.',1.85,.4,1.42],
    Trail:['Ransel gunung','Catat punggungan atau lihat kompas di Bukit Awan.',-1.85,.8,1.1],
    Surf:['Papan selancar','Lewati satu gerbang saat berselancar.',1.21,1.57,-1.4]
  };
  const paths={
    'Cerah':'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
    'Malam cerah':'M21 14a9 9 0 0 1-11-11 9 9 0 1 0 11 11',
    'Berawan':'M6 18a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7z',
    'Hujan':'M5 14a4 4 0 0 1 1-8 6 6 0 0 1 11 2 3.5 3.5 0 0 1 1 7M9 13l-2 5m7-5-3 8m6-3-1 3',
    'Berkabut':'M3 9h18M6 13h12M2 17h20M9 5h6'
  };
  addMessages({
    'Cuaca':'Weather','Waktu & cuaca':'Time & weather','Penghuni':'Residents','Penghuni pulau':'Island residents',
    'Rumahku':'My home','Otomatis':'Auto','Cerah':'Clear','Malam cerah':'Clear night','Hujan':'Rain',
    'Berkabut':'Misty','Berawan':'Cloudy','Kabut':'Mist','Jam pulau':'Island time','Lanjutkan jam':'Resume clock',
    'Jeda jam':'Pause clock','Air turun':'Falling tide','Air naik':'Rising tide','Pasang tinggi':'High tide',
    'Surut terendah':'Low tide','Satu hari di pulau berlangsung 12 menit.':'A day on the island lasts 12 minutes.',
    'Waktu berhenti. Penghuni tetap berjalan.':'Time is paused. People still move around.',
    'Kembali bermain':'Back to game','Berjalan pulang':'Walk home','Masuk rumah':'Step inside',
    'Kenanganku':'My keepsakes','Di seberang jembatan timur':'Across the east bridge','Keluar rumah':'Step outside',
    'Peralatan kopi':'Coffee set','Keranjang Jingga':'Jingga’s basket','Ransel gunung':'Hiking pack',
    'Lihat satu karya di dalam galeri.':'Examine a project inside a gallery.',
    'Seduh kopi bersama Dhika.':'Brew coffee with Dhika.','Elus atau potret Jingga.':'Pet or photograph Jingga.',
    'Catat punggungan atau lihat kompas di Bukit Awan.':'Log the ridge or check the compass on Cloud Hill.',
    'Lewati satu gerbang saat berselancar.':'Surf through one gate.',
    'Lihat di rumah':'Look closer','Ada di rumah':'At home','Di rumah sekarang ada {0}.':'Now at home · {0}','Pilih benda untuk melihatnya di rumah.':'Choose an object to see it at home.',
    'Pilih penghuni untuk berjalan menemuinya.':'Choose a resident to walk over and meet them.',
    'Sapa {0}':'Greet {0}','Pilih kenangan untuk memulai perjalanan.':'Choose a keepsake to start a trip.',
    'Pilih benda untuk melihatnya dari dekat.':'Choose an object to look at it.',
    'Suara alam':'Nature sounds','Aktif':'On','Nonaktif':'Off'
  });
  function svg(tag,attrs){
    const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
    return el;
  }
  function tideChart(){
    const plot=svg('svg',{viewBox:'0 0 336 72',class:'tide-chart','aria-hidden':'true'});
    const y=h=>26-50*tideAt(h);
    const line=Array.from({length:97},(_,i)=>(i?'L':'M')+(i*3.5)+' '+y(i/4).toFixed(2)).join(' ');
    plot.append(svg('path',{d:line+'V50H0Z',fill:'#d6e9df'}),svg('path',{d:line,stroke:'#24796d','stroke-width':2,fill:'none'}));
    for(let h=0;h<=24;h+=6){
      const label=svg('text',{x:h*14,y:68,'text-anchor':h===0?'start':h===24?'end':'middle'});
      label.textContent=String(h).padStart(2,'0')+':00';plot.append(label);
    }
    const mark=svg('path',{stroke:'#925529','stroke-width':1.5});
    const dot=svg('circle',{r:5,fill:'#a54c20',stroke:'#fff','stroke-width':2});
    plot.append(mark,dot);
    return {plot,update(h){
      const x=Math.max(5,Math.min(331,h*14));
      mark.setAttribute('d','M'+x+' 0V50');dot.setAttribute('cx',x);dot.setAttribute('cy',y(h));
    }};
  }
  function create({life,residents,earned,insideHome,nearHome,show,make,button,travelButton,walkHome,visitResident,lookAt,explore,change,leave,hasPhoto,viewPhoto,arrangePhotos}){
    const sky=document.querySelector('#life-open'),house=document.querySelector('#home-open');
    const clock=document.querySelector('#island-time'),symbol=document.querySelector('#sky-icon');
    for(const [control,title,tab] of [[sky,titles.sky,'sky'],[house,titles.home,'home']]){
      for(const attr of ['title','aria-label'])setAttribute(control,attr,title);
      control.addEventListener('click',()=>open(tab));
    }
    const atSea=button('',null,()=>show('Pulau Karya',titles.sky,skyPanel()));
    atSea.id='sea-clock';atSea.setAttribute('aria-haspopup','dialog');
    document.querySelector('#sea-tools').prepend(atSea);
    const readout=make('time'),water=make('span');water.setAttribute('aria-hidden','true');
    atSea.append(readout,water);
    let lastTime='',lastWeather='',lastTide='';
    function refresh(){
      const w=life.world,time=timeText(w.hour);
      if(time!==lastTime||w.tideName!==lastTide){
        setText(clock,time);setText(readout,time);clock.dateTime=readout.dateTime=time;
        setText(water,{'Air naik':'↗','Air turun':'↘','Pasang tinggi':'↑','Surut terendah':'↓'}[w.tideName]);
        const label=titles.sky+' · '+time+' · '+w.tideName;
        setAttribute(atSea,'aria-label',label);setAttribute(atSea,'title',label);
        setAttribute(sky,'aria-label',label);
        lastTime=time;lastTide=w.tideName;
      }
      if(w.weather!==lastWeather){symbol.setAttribute('d',paths[w.weather]);lastWeather=w.weather}
    }
    function skyPanel(){
      const top=make('div','clock-row'),time=make('time'),pause=button('clock-pause',null,()=>{
        life.setRunning(!life.snapshot().running);update();
      });
      pause.id='clock-pause';
      const description=make('p','clock-note'),slider=make('input','hour-selector');
      slider.type='range';slider.min=0;slider.max=95;slider.step=1;slider.id='clock-hour';
      setAttribute(slider,'aria-label','Jam pulau');
      const chart=tideChart(),tide=make('strong','tide-reading'),forecast=make('span');
      const summary=make('div','conditions');
      top.append(time,pause);summary.append(tide,forecast);
      const choices=make('div','weather-choices');
      for(const [mode,label] of Object.entries(weather)){
        const opt=button('',label,()=>{life.setWeather(mode);update()});
        opt.dataset.weather=mode;choices.append(opt);
      }
      function update(){
        const {mode,running}=life.snapshot(),w=life.reading(),text=timeText(w.hour);
        setText(time,text);time.dateTime=text;
        setText(pause,running?'Jeda jam':'Lanjutkan jam');
        setText(description,running?'Satu hari di pulau berlangsung 12 menit.':'Waktu berhenti. Penghuni tetap berjalan.');
        slider.value=Math.floor(w.hour*4+1e-7);slider.setAttribute('aria-valuetext',text);
        for(const opt of choices.children)opt.setAttribute('aria-pressed',String(mode===opt.dataset.weather));
        setText(tide,w.tideName);setText(forecast,w.weather);chart.update(w.hour);
      }
      slider.addEventListener('input',()=>{life.setTime(+slider.value/4);update();change()});
      pause.addEventListener('click',change);choices.addEventListener('click',change);
      const toggle=document.querySelector('#sea-sound');
      const sound=button('nature-switch',null,()=>{toggle.click();syncSound()});
      const status=make('span');
      sound.append(make('span','','Suara alam'),status);
      function syncSound(){
        const enabled=toggle.getAttribute('aria-pressed')==='true';
        sound.setAttribute('aria-pressed',String(enabled));
        setText(status,enabled?'Aktif':'Nonaktif');
        sound.hidden=toggle.hidden||!(window.AudioContext||window.webkitAudioContext);
      }
      syncSound();update();
      return [top,description,chart.plot,slider,summary,choices,sound,button('primary life-back','Kembali bermain',leave)];
    }
    function peoplePanel(){
      const nodes=[make('p','dlg-copy','Pilih penghuni untuk berjalan menemuinya.')];
      for(const p of residents){
        const row=travelButton('directory-entry local',null,()=>visitResident(p.id));
        row.dataset.resident=p.id;
        const text=make('span');text.append(make('strong','',p.name),make('small','',p.role));
        row.append(text,make('span','doing',p.activity),make('span','route-arrow','↗'));nodes.push(row);
      }
      return nodes;
    }
    function homePanel(selected){
      house.classList.remove('new-keepsake');setAttribute(house,'title','Rumahku');setAttribute(house,'aria-label','Rumahku');
      const items=earned(),inside=insideHome(),close=nearHome();
      const go=travelButton('primary life-back',inside?'Keluar rumah':close?'Masuk rumah':'Berjalan pulang',()=>walkHome(!inside&&close?'inside':'porch'));
      go.id='go-home';
      const nodes=[go,make('p','clock-note',inside&&items.length?'Pilih benda untuk melihatnya dari dekat.':
        items.length===5?'Pilih benda untuk melihatnya di rumah.':'Pilih kenangan untuk memulai perjalanan.')];
      const gallery=button('directory-entry',null,arrangePhotos);
      gallery.id='arrange-photos';
      gallery.append(make('strong','','Atur dinding foto'),make('span','route-arrow','↗'));nodes.push(gallery);
      const photo=travelButton('directory-entry',null,viewPhoto);
      photo.id='show-print';photo.hidden=!hasPhoto();
      photo.append(make('strong','','Lihat foto di rumah'),make('span','route-arrow','↗'));nodes.push(photo);
      for(const [key,[label,hint,...xyz]] of Object.entries(objects)){
        const unlocked=items.includes(key);
        const row=travelButton('directory-entry keepsake',null,()=>{
          if(!unlocked)explore(key);
          else if(inside)lookAt(...xyz);
          else walkHome('inside',xyz);
        });
        row.dataset.item=key;row.dataset.earned=String(unlocked);
        if(selected===key)row.classList.add('chosen');
        const text=make('span');
        text.append(make('strong','',label),make('small','',unlocked?(inside?'Lihat di rumah':'Ada di rumah'):hint));
        row.append(text,make('span','route-arrow',unlocked?'✓':'↗'));nodes.push(row);
      }
      return nodes;
    }
    function open(tab,selected){
      const nav=make('div','almanac-nav');
      for(const [key,title] of Object.entries(tabNames)){
        const control=button('',title,()=>open(key));
        control.dataset.book=key;control.setAttribute('aria-pressed',String(tab===key));nav.append(control);
      }
      const nodes=tab==='sky'?skyPanel():tab==='people'?peoplePanel():homePanel(selected);
      show('Pulau Karya',titles[tab],[nav,...nodes]);
    }
    function unlock(item){
      house.classList.add('new-keepsake');
      const title='Di rumah sekarang ada '+objects[item][0]+'.';
      setAttribute(house,'title',title);setAttribute(house,'aria-label',title);
      return title;
    }
    return {open,refresh,unlock};
  }
  globalThis.IslandAlmanac={create};
})();

;
// A visitor is separate from Dhika, the host on the pier. Only local saves
// contain a nickname. Journal pages derive from the passport, in any order.
(() => {
  'use strict';
  function nickname(raw){
    if(typeof raw!=='string')return '';
    return Array.from(raw.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,'').trim().replace(/\s+/g,' ')).slice(0,20).join('');
  }
  function restore(saved){
    const v=saved?.visitor;
    return {...IslandAppearance.normalize(v),name:nickname(v?.name),
      introduced:v?.introduced===true,met:v?.met===true,compared:v?.compared===true,
      letter:v?.letter===true,settled:v?.settled===true,
      plan:['hill','reef','jingga'].includes(v?.plan)?v.plan:null,
      topic:['coffee','reloc','cat','trail','water','gallery','play'].includes(v?.topic)?v.topic:null,
      // Do not take over an existing player's fragment or trail objective.
      free:v?v.free===true:!!saved?.player};
  }
  function recall(v,{hunt,summit,reef}){
    const done={hill:summit.includes('arah'),reef:reef.length>0,jingga:hunt.petted};
    const plan=v.plan||Object.keys(done).find(key=>done[key]);
    return plan?(done[plan]?plan+'Done':plan):null;
  }
  function memories(v,{journal,discoveries,hunt,trip,viewed,done,summit=[]}){
    const entries=[];
    if(journal.has('seduh'))entries.push('coffee');
    if(v.compared||journal.has('rute'))entries.push('reloc');
    if(hunt.petted||hunt.album.length)entries.push('cat');
    if(discoveries.size||summit.length)entries.push('trail');
    if(trip.status?.().reefNotes?.size||['surf','boat','swim','snorkel'].some(m=>trip.record(m)>0))entries.push('water');
    if(viewed||done.length)entries.push('gallery');
    if(!entries.length&&journal.size)entries.push('play');
    return entries;
  }
  function rememberFirst(v,entries){
    // Older saves have no timestamps. Keep their existing category order
    // once, then retain that choice even if the player completes more outings.
    if(!v.topic&&entries.length)v.topic=entries[0];
  }
  function next(v,entries){
    if(v.letter)return 'complete';
    if(!v.met)return v.introduced?'meet':'create';
    if(!entries.length)return 'choose';
    if(!v.settled)return 'home';
    return 'letter';
  }
  globalThis.IslandVisitor={restore,nickname,memories,rememberFirst,next,recall};
})();

;
// The same map canvas is visible behind both dialogs. No second WebGL context.
(() => {
  'use strict';
  const {addMessages,setText,setAttribute,dialogSwitch}=IslandI18n;
  const parts={
    shirt:['Kemeja','Daun','Bata','Laut dalam','Madu'],
    bag:['Tas selempang','Kulit kayu','Pinus','Merah tua','Arang'],
    skin:['Warna kulit','Sawo matang','Terang','Cokelat','Cokelat tua']
  };
  const steps={
    create:['Buat karakter','Baru berlabuh? Pilih penampilanmu atau langsung jelajahi pulau.'],
    meet:['Temui Dhika','Dhika sedang menyeduh kopi di teras dermaga.'],
    choose:['Pilih kegiatan','Coba satu hal yang disukai Dhika, lalu bawa ceritanya pulang.'],
    home:['Pulang ke rumah','Rumah kayumu ada di seberang jembatan timur.'],
    letter:['Baca surat Dhika','Ada surat untukmu di rumah.']
  };
  addMessages({'Buka Drippy':'Open Drippy','Buka Reloc':'Open Reloc','Buka Aether Drift':'Open Aether Drift',
    'Lanjut menjelajah':'Keep exploring','Baca lagi nanti':'Read again later',
    'Surat ini bisa dibaca lagi di Jurnal perjalanan.':'You can read this letter again in your travel journal.'});
  const letters={
    coffee:'Kalau sedang menunggu air menetes, aku suka membuka laptop dan merapikan Drippy. Lain kali, giliranmu memilih kopi.',
    reloc:'Di Reloc, aku membuat arsiran risiko berhenti tepat di batas wilayah yang kamu pilih. Aku juga menulis pengujian supaya arsiran itu tetap di dalam garis.',
    cat:'Jingga biasanya datang sendiri kalau aku duduk sebentar. Kalau dia mampir ke rumahmu, sisakan tempat di dekat jendela.',
    trail:'Aku suka melihat pulau dari atas, lalu mencari jalan kecil yang tadi kulewati. Besok kita bisa menjelajah lebih jauh.',
    water:'Setelah seharian di depan layar, aku paling suka kembali ke laut. Kapan-kapan kita cari ombak bareng.',
    gallery:'Aku senang kamu mampir ke galeri. Kalau penasaran bagaimana salah satu karya itu dibuat, temui aku lagi di teras.',
    play:'Kalau kamu menemukan tempat favorit di pulau ini, ceritakan padaku saat kita minum kopi lagi.'
  };
  const planText={};
  function line(id,en){planText[id]=en;return id}
  const plans={
    hill:{
      icon:'mountain',
      choice:line('Aku mau naik bukit.','I’d like to hike.'),
      title:line('Mendaki Bukit Awan','Climb Cloud Hill'),
      hint:line('Ikuti patok biru dari kebun kopi.','Follow the blue markers from the coffee grove.'),
      reply:line('Kalau aku naik Bukit Awan, biasanya aku berhenti dulu di lonceng bambu. Di puncak, coba cari teras kita dari kompas kuningan.',
        'On my way up Cloud Hill, I always stop at the bamboo chimes. When you reach the brass compass, see if you can spot our terrace.'),
      again:line('Masih mau mendaki? Jalurnya mulai di sebelah barat kedai kopi. Cari patok biru pertama.',
        'Still up for a hike? Look for the first blue marker just west of the coffee stall.'),
      done:line('Tadi di puncak, jarumnya mengarah ke sini, kan? Waktu bikin pulau ini, aku sering bolak-balik dari teras ke sana untuk mengecek arahnya.',
        'That compass points right back here. I went up and down the hill so many times getting the needle to line up with this pier.')
    },
    reef:{
      icon:'snorkel',
      choice:line('Aku mau snorkeling.','I’d love to snorkel.'),
      title:line('Menyusuri terumbu','Explore the reef'),
      hint:line('Selami jalur karang di Pantai Barat.','Dive along the reef off West Beach.'),
      reply:line('Aku suka mengapung diam di depan gerbang karang. Coba tunggu sebentar di sana. Biasanya ada ikan lewat satu per satu.',
        'I like to float in front of the coral arch. Hold still for a moment and watch the fish slip through one by one.'),
      again:line('Masih mau lihat terumbu? Bawa masker dari pantai barat. Di bawah air, ikuti jalur karang.',
        'Still curious about the reef? Grab a mask at West Beach and follow the reef trail underwater.'),
      done:line('Kamu sudah menyelam! Bagian mana yang paling kamu suka? Aku sering ingat gerakan ikan saat lagi mengerjakan animasi.',
        'You went diving! What caught your eye? When I’m working on an animation, I often think about how the fish move.')
    },
    jingga:{
      icon:'friends',
      choice:line('Aku mau kenalan sama Jingga.','I’d like to meet Jingga.'),
      title:line('Bermain dengan Jingga','Play with Jingga'),
      hint:line('Usap kepala Jingga atau pilih Elus Jingga.','Stroke Jingga’s head or choose Pet Jingga.'),
      reply:line('Kalau lagi menulis kode, aku suka lupa waktu. Begitu Jingga datang, aku tutup laptop sebentar. Coba usap kepalanya. Lihat apa yang terjadi dengan ekornya.',
        'I lose track of time when I’m coding. When Jingga comes over, I close the laptop for a bit. Give his head a scratch. Watch what he does with his tail.'),
      again:line('Sudah ketemu Jingga? Coba panggil sekali saja. Dia suka menentukan sendiri kapan mau mendekat.',
        'Found Jingga yet? Try calling him once. He likes to come over in his own time.'),
      done:line('Jingga sudah mau kamu elus, ya? Kalau dia kembali ke sini, biasanya dia tidur dekat kakiku sampai kopiku dingin.',
        'So Jingga let you pet him? When he comes back here, he usually naps by my feet until my coffee goes cold.')
    }
  };
  addMessages({
    ...planText,
    'Kalau kamu, hari ini mau ke mana?':'Where would you go today?',
    'Tergantung suasana hati. Hari ini kamu ingin apa?':'It depends on my mood. What do you feel like doing?',
    'Kembali mengobrol':'Back to our chat','Pilih yang lain':'Choose another',
    'Pilihan Dhika':'Dhika’s picks',
    'Berhenti berjalan':'Stop walking','Menuju teras Dhika.':'Walking to Dhika’s terrace.',
    'Menuju rumah di jembatan timur.':'Walking to your house by the east bridge.',
    'Hari pertamaku':'My first day','Penjelajah':'Explorer','Buat karakter':'Create character',
    'Baru berlabuh? Pilih penampilanmu atau langsung jelajahi pulau.':'Just arrived? Pick your look or head straight out.',
    'Temui Dhika':'Meet Dhika','Dhika sedang menyeduh kopi di teras dermaga.':'Dhika is brewing coffee on the terrace by the pier.',
    'Pilih kegiatan':'Pick an outing','Coba satu hal yang disukai Dhika, lalu bawa ceritanya pulang.':'Try one of Dhika’s favorite things, then head home with a story.',
    'Pulang ke rumah':'Walk home','Rumah kayumu ada di seberang jembatan timur.':'Your wooden house is just across the east bridge.',
    'Baca surat Dhika':'Read Dhika’s letter','Ada surat untukmu di rumah.':'There’s a letter for you at home.',
    'Kemeja':'Shirt','Daun':'Leaf','Bata':'Brick','Laut dalam':'Deep sea','Madu':'Honey',
    'Tas selempang':'Sling bag','Kulit kayu':'Bark','Pinus':'Pine','Merah tua':'Burgundy','Arang':'Charcoal',
    'Warna kulit':'Skin tone','Sawo matang':'Tan','Terang':'Light','Cokelat':'Brown','Cokelat tua':'Deep brown',
    'Nama panggilan (opsional)':'Nickname (optional)','Karaktermu':'Your character',
    'Putar karakter':'Turn around','Simpan karakter':'Save character','Ubah karakter':'Edit character',
    'Tersimpan di browser ini. Kamu bisa mengubahnya lagi di Paspor.':'Saved in this browser. You can edit this in your Passport.',
    'Lanjut tanpa mengubah':'Keep default look','Tutup':'Close','Teman Dhika':'Dhika’s friend',
    'Teras dermaga':'Pier terrace','Halo,':'Hi,','Senang bertemu lagi,':'Good to see you,',
    'Aku Dhika. Rumahmu ada di seberang jembatan timur. Mau menyeduh kopi dulu? Aku bisa tunjukkan cara pakai Drippy.':'I’m Dhika. Your place is across the east bridge. Coffee first? I can show you how I use Drippy.',
    'Aku baru menutup laptop. Mau bikin kopi lagi atau lihat peta yang kukerjakan bersama tim Reloc?':'I just closed my laptop. Want another cup or a look at the map I worked on with the Reloc team?',
    'Kopinya masih hangat. Kamu sudah lihat suratku di rumah?':'The coffee is still warm. Did you find my letter at your place?',
    'Seduh bersama':'Brew together','Lihat kegiatan lain':'Other outings',
    'Jalan-jalan sendiri':'Explore on my own','Lanjutkan cerita':'Resume story',
    'Di rumahmu':'At your house','Untuk':'For','Dari Dhika':'From Dhika','Untukmu dari Dhika':'A letter from Dhika',
    'Sampai ketemu di dermaga.':'See you on the pier.',
    'Pilih kegiatan mana pun. Satu pengalaman cukup untuk membuka surat Dhika di rumah.':'Pick any outing. One experience is enough to find a letter from Dhika at home.',
    'Kamu bisa memulai dari mana saja. Sapa Dhika di teras saat kamu siap.':'Start anywhere. Say hello to Dhika on the terrace when you’re ready.',
    'Mampir ke teras':'Visit the terrace','Jurnal perjalanan':'Travel journal','Kegiatan pilihan':'Outings',
    'Coba peta Reloc':'Try the Reloc map','Coba peta risiko':'Try the risk map',
    'Bandingkan dua tempat tinggal di peta interaktif.':'Compare two places to live on an interactive map.',
    'Kopi bersama Dhika':'Coffee with Dhika','Takar tiga tuangan dengan Drippy.':'Measure three pours with Drippy.',
    'Potret Jingga':'Photograph Jingga','Cari teman kecil Dhika di sekitar galeri.':'Find Dhika’s little friend near the galleries.',
    'Main di pantai':'A day at the beach','Pilih papan atau masker di rak tepi pantai.':'Pick a board or a mask at the beach rack.',
    'Jelajahi galeri':'Visit the gallery','Lihat karya Dhika di ruang pamer aplikasi.':'Explore Dhika’s work in the app gallery.',
    'Sudah dicoba':'Tried','Lihat kenangan':'See keepsakes','Kembali ke jurnal':'Back to journal',
    [letters.coffee]:'While the coffee drips, I like to open my laptop and tinker with Drippy. Next time, you pick the beans.',
    [letters.reloc]:'On the Reloc map, I made the risk shading stop at the edge of the area you select. I also wrote tests to make sure it stays inside the line.',
    [letters.cat]:'Jingga usually comes over if I sit still for a while. If he visits your house, save him a spot by the window.',
    [letters.trail]:'I love looking down at the island and tracing the little paths I took to get there. We can go farther next time.',
    [letters.water]:'After a day in front of a screen, I love getting back in the water. Let’s catch a wave together sometime.',
    [letters.gallery]:'I’m glad you stopped by the gallery. If you’re curious about how I built something, come find me on the terrace.',
    [letters.play]:'Tell me about your favorite spot on the island next time we have coffee.'
  });
  const $=selector=>document.querySelector(selector);
  function create({v,make,button,icon,show,save,paint,resume,pause,entries,go,ready,friends,coffee,followup=()=>null,openNote,recall=()=>null}){
    const edit=$('#visitor-edit'),talk=$('#host-talk'),stage=$('#stage');
    let redraw=0;
    function nameTag(){
      const name=make('bdi');
      // Never interpolate player input into a translation template or markup.
      if(v.name)name.textContent=v.name;
      else setText(name,'Penjelajah');
      return name;
    }
    function identity(){
      const row=make('div','visitor-id'),person=make('div'),badge=make('span','visitor-mark');
      badge.style.setProperty('--shirt',IslandAppearance.options.shirt[v.shirt]);
      badge.append(icon('person'));person.append(nameTag());
      if(v.name||v.letter)person.append(make('small','',v.letter?'Teman Dhika':'Penjelajah'));
      const change=button('soft','Ubah karakter',editor);
      change.id='edit-visitor';change.disabled=!ready();
      row.append(badge,person,change);
      return row;
    }
    function view(dialog,space,render){
      pause();
      if($('#panel').open)$('#panel').close();
      document.body.classList.add('visitor-view');
      dialog.showModal();
      function resize(){
        const box=space.getBoundingClientRect();
        stage.style.setProperty('--scene-width',box.width+'px');
        stage.style.setProperty('--scene-height',box.height+'px');
        render();
      }
      const observer=new ResizeObserver(resize);
      observer.observe(space);resize();
      dialog.addEventListener('close',()=>{
        observer.disconnect();cancelAnimationFrame(redraw);
        document.body.classList.remove('visitor-view');
        for(const key of ['--scene-width','--scene-height'])stage.style.removeProperty(key);
        dialog.replaceChildren();resume();
      },{once:true});
    }
    function closeButton(dialog){
      const close=button('visitor-close',null,()=>dialog.close());
      setAttribute(close,'aria-label','Tutup');close.append(icon('x'));return close;
    }
    function editor(){
      if(!ready()||edit.open)return;
      const draft=IslandAppearance.normalize(v);
      let turn=0;
      const render=()=>paint(draft,turn);
      const scene=make('div','outfit-preview'),rotate=button('turn-visitor',null,()=>{
        turn+=Math.PI;render();
      });
      rotate.id='visitor-turn';rotate.append(icon('rotate-right'),make('span','','Putar karakter'));
      scene.append(rotate);
      let drag=null;
      scene.addEventListener('pointerdown',e=>{
        if(e.target.closest('button')||drag)return;
        drag={x:e.clientX,angle:turn};scene.setPointerCapture(e.pointerId);
      });
      scene.addEventListener('pointermove',e=>{
        if(!drag)return;
        turn=drag.angle+(e.clientX-drag.x)*Math.PI*2/Math.max(240,scene.clientWidth);
        cancelAnimationFrame(redraw);redraw=requestAnimationFrame(()=>{if(edit.open)render()});
      });
      scene.addEventListener('lostpointercapture',()=>{drag=null});
      const form=make('form','outfit-form'),header=make('header','outfit-head');
      const title=make('h2','','Karaktermu');title.id='visitor-title';title.tabIndex=-1;
      header.append(title,dialogSwitch(),closeButton(edit));
      const label=make('label','nickname','Nama panggilan (opsional)'),input=make('input');
      input.id='visitor-name';input.maxLength=20;input.autocomplete='off';input.value=v.name;input.dir='auto';
      setAttribute(input,'placeholder','Penjelajah');label.append(input);form.append(header,label);
      for(const [key,colors] of Object.entries(IslandAppearance.options)){
        const group=make('fieldset'),[part,...names]=parts[key];
        group.append(make('legend','',part));
        const row=make('div','swatches');
        colors.forEach((color,i)=>{
          const choice=button('swatch',null,()=>{
            draft[key]=i;
            for(const el of row.children)el.setAttribute('aria-pressed',String(el===choice));
            render();
          });
          choice.dataset.part=key;choice.dataset.index=i;
          choice.style.setProperty('--paint',color);
          setAttribute(choice,'aria-label',names[i]);setAttribute(choice,'title',names[i]);
          choice.setAttribute('aria-pressed',String(i===draft[key]));
          choice.append(icon('check'));row.append(choice);
        });
        group.append(row);form.append(group);
      }
      form.append(make('p','outfit-note','Tersimpan di browser ini. Kamu bisa mengubahnya lagi di Paspor.'));
      const actions=make('div','outfit-actions');
      const submit=make('button','primary','Simpan karakter');submit.id='visitor-save';submit.type='submit';
      form.addEventListener('submit',e=>{
        e.preventDefault();
        Object.assign(v,draft,{introduced:true,name:IslandVisitor.nickname(input.value)});
        save();edit.close();
      });
      actions.append(submit);
      if(!v.introduced){
        const skip=button('','Lanjut tanpa mengubah',()=>{v.introduced=true;save();edit.close()});
        skip.id='visitor-skip';actions.append(skip);
      }
      form.append(actions);edit.replaceChildren(scene,form);
      view(edit,scene,render);title.focus({preventScroll:true});
    }
    function startPlan(key){
      v.plan=key;save();
      if(talk.open)talk.close();
      go(key);
    }
    function hostView(scene){
      // Keep the island clock paused. Only the host's animation advances.
      const motion=IslandControls.motion;
      let elapsed=0,previous=0,animation=0;
      const draw=()=>paint(null,0,elapsed);
      function animate(now){
        if(!talk.open||document.hidden||document.body.dataset.graphics==='lost'||motion.matches)return;
        if(!previous)previous=now;
        if(now-previous>=1000/22){
          elapsed+=Math.min(.12,(now-previous)/1000);
          previous=now;draw();
        }
        animation=requestAnimationFrame(animate);
      }
      function refreshMotion(){
        cancelAnimationFrame(animation);previous=0;
        if(!document.hidden&&!motion.matches&&talk.open)animation=requestAnimationFrame(animate);
      }
      view(talk,scene,draw);
      document.addEventListener('visibilitychange',refreshMotion);
      document.addEventListener('islandgraphics',refreshMotion);
      motion.addEventListener('change',refreshMotion);
      talk.addEventListener('close',()=>{
        cancelAnimationFrame(animation);
        document.removeEventListener('visibilitychange',refreshMotion);
        document.removeEventListener('islandgraphics',refreshMotion);
        motion.removeEventListener('change',refreshMotion);
      },{once:true});
      refreshMotion();
    }
    function greeting(finished=false){
      if(talk.open||!ready())return;
      const first=!v.met,memory=recall();
      v.met=v.introduced=true;save();
      const scene=make('div','host-scene'),card=make('div','host-card'),head=make('header','host-head');
      const title=make('h2','','Dhika');title.id='host-name';title.tabIndex=-1;
      head.append(title,make('span','','Teras dermaga'),dialogSwitch(),closeButton(talk));
      const text=make('p','host-words'),actions=make('div','host-actions');
      text.tabIndex=-1;
      card.append(head,text,actions);talk.replaceChildren(scene,card);
      function present(...controls){
        actions.replaceChildren(...controls);
        card.scrollTop=0;
        if(talk.open)text.focus({preventScroll:true});
      }
      function hello(){
        const remembered=memory&&plans[memory.replace(/Done$/,'')];
        const inStory=finished||coffee.active||coffee.phase==='ready';
        const line=inStory?coffee.hostLine:first?coffee.intro:
          remembered?remembered[memory.endsWith('Done')?'done':'again']:
          v.settled&&!v.letter?'Kopinya masih hangat. Kamu sudah lihat suratku di rumah?':'Aku baru menutup laptop. Mau bikin kopi lagi atau lihat peta yang kukerjakan bersama tim Reloc?';
        text.replaceChildren(make('span','',first?'Halo,':'Senang bertemu lagi,'),' ',nameTag(),'! ',make('span','',line));
        const brew=button('primary',inStory?coffee.step[0]:'Seduh bersama',()=>{
          talk.close();
          if(inStory)coffee.resume();
          else go('coffee');
        });
        brew.id=finished?'dhika-receipt':'dhika-brew';
        const other=button('soft','Lihat kegiatan lain',()=>{talk.close();book()});other.id='dhika-choices';
        const ask=button('friend-link','Tanya Dhika',()=>{talk.close();friends.tales()});ask.id='ask-dhika';
        const day=button('friend-link','Kalau kamu, hari ini mau ke mana?',choose);day.id='dhika-day';
        const latest=followup();
        if(latest){
          const note=button('friend-link',IslandMoments.notes[latest][0][0],()=>{
            talk.close();openNote(latest);
          });
          note.id='dhika-followup';present(brew,other,note,day,ask);
        }else present(brew,other,day,ask);
      }
      function choose(){
        setText(text,'Tergantung suasana hati. Hari ini kamu ingin apa?');
        const paths=Object.entries(plans).map(([key,plan])=>{
          const option=button('host-plan',null,()=>{
            setText(text,plan.reply);
            const start=button('primary',plan.title,()=>startPlan(key));start.id='plan-go';
            const back=button('soft','Pilih yang lain',choose);back.id='plan-back';
            present(start,back);
          });
          option.dataset.plan=key;
          option.append(icon(plan.icon),make('span','',plan.choice));
          return option;
        });
        present(...paths,button('friend-link','Kembali mengobrol',hello));
      }
      hello();hostView(scene);title.focus({preventScroll:true});
    }
    function letter(){
      const memories=entries();
      if(!v.letter){IslandVisitor.rememberFirst(v,memories);v.letter=true;save()}
      const paper=make('article','home-letter'),to=make('p','letter-to','Untuk');
      to.append(' ',nameTag(),',');
      paper.append(to,make('p','',letters[v.topic]||letters[memories[0]]||letters.play),
        make('p','','Sampai ketemu di dermaga.'),make('strong','','Dhika'));
      const actions=make('div','dlg-actions');
      const title=({coffee:'Buka Drippy',reloc:'Buka Reloc',play:'Buka Aether Drift'})[v.topic];
      const project=button('soft',title||'Lihat karya',()=>go(title?'project':'portfolio'));
      project.id='letter-project';
      paper.append(make('small','letter-return','Surat ini bisa dibaca lagi di Jurnal perjalanan.'));
      actions.append(button('primary','Lanjut menjelajah',()=>go('later')),project,
        button('soft','Lihat kenangan',()=>go('shelf')),button('soft','Baca lagi nanti',book));
      show('Di rumahmu','Untukmu dari Dhika',[paper,actions]);
    }
    function book(){
      const memories=entries(),step=IslandVisitor.next(v,memories);
      const nodes=[identity()];
      if(step==='create'||step==='meet'||step==='choose')nodes.push(make('p','dlg-copy',v.met?
        'Pilih kegiatan mana pun. Satu pengalaman cukup untuk membuka surat Dhika di rumah.':
        'Kamu bisa memulai dari mana saja. Sapa Dhika di teras saat kamu siap.'));
      const row=(key,title,hint,action,done=false)=>{
        const el=button('directory-entry story-entry',null,action);
        el.dataset.story=key;
        const copy=make('span');copy.append(make('strong','',title));
        if(hint)copy.append(make('small','',hint));
        el.append(copy,icon(done?'check':'link'));return el;
      };
      if(step==='home'||step==='letter'||step==='complete'){
        nodes.push(row('home',step==='home'?'Pulang ke rumah':'Baca surat Dhika',
          step==='home'?steps.home[1]:'Di rumahmu',step==='home'?()=>go('home'):letter,v.letter));
      }
      const errand=row('errand',coffee.title,coffee.phase==='idle'?coffee.step[1]:coffee.step[0],coffee.resume,coffee.phase==='done');
      nodes.push(errand);
      if(coffee.logged&&coffee.phase!=='done')nodes.push(row('receipt','Baca pesan Bima',null,coffee.receipt,true));
      nodes.push(row('meet',v.met?'Mampir ke teras':'Temui Dhika',null,()=>go('meet'),v.met));
      nodes.push(row('friends','Teman di pulau',null,friends.hub));
      nodes.push(make('h3','journal-heading','Pilihan Dhika'));
      for(const [key,plan] of Object.entries(plans)){
        nodes.push(row(key,plan.title,plan.hint,()=>startPlan(key),recall(key)===key+'Done'));
      }
      nodes.push(make('h3','journal-heading','Kegiatan pilihan'));
      for(const [key,title,description] of [
        ['coffee','Kopi bersama Dhika','Takar tiga tuangan dengan Drippy.'],
        ['reloc','Coba peta Reloc','Bandingkan dua tempat tinggal di peta interaktif.'],
        ['cat','Potret Jingga','Cari teman kecil Dhika di sekitar galeri.'],
        ['water','Main di pantai','Pilih papan atau masker di rak tepi pantai.'],
        ['gallery','Jelajahi galeri','Lihat karya Dhika di ruang pamer aplikasi.']
      ])nodes.push(row(key,title,description,()=>go(key),memories.includes(key)));
      if(step!=='complete')nodes.push(button('story-free',v.free?'Lanjutkan cerita':'Jalan-jalan sendiri',()=>{
        v.free=!v.free;save();$('#panel').close();
      }));
      show('Pulau Karya',v.letter?'Jurnal perjalanan':'Hari pertamaku',nodes);
    }
    function refresh(enabled){
      const link=$('#story-open');
      link.hidden=!enabled;setText(link.querySelector('span'),v.letter?'Jurnal perjalanan':'Hari pertamaku');
      link.querySelector('bdi').textContent=v.name;
    }
    function primary(step){
      if(step==='create')editor();
      else if(step==='choose')book();
      else if(step==='letter')letter();
      else go(step);
    }
    return {book,editor,greeting,letter,identity,refresh,steps,primary};
  }
  window.IslandVisitorUI={create};
})();

;
// A small, fictional floodplain. The same coordinates drive the drawing and the area readout.
(() => {
  'use strict';
  const {addMessages,setText,setAttribute}=globalThis.IslandI18n;
  const bimaLines={
    intro:'Makasih kopinya! Aku mau tinggal dekat studio peta. Peta kertasku kusimpan di rumah. Coba cek zona banjir di A dan B.',
    inspectedA:'Dari sini cuma delapan menit ke studio. Tapi lihat luas arsirannya. Coba cek B juga.',
    inspectedB:'Di sini zona banjirnya kecil. Kalau dari A, seberapa cepat aku bisa sampai ke studio?',
    ask:'Muara lebih cepat enam menit. Di Kebun, zona banjirnya lebih kecil. Menurutmu aku pilih yang mana?',
    A:'Muara, ya. Aku punya enam menit lagi buat menikmati kopi. Peta kertasku nanti kusimpan di lantai atas.',
    B:'Aku pilih Kebun. Jalan enam menit lebih lama rasanya sepadan kalau aku bisa lebih tenang saat hujan.'
  };
  const seated={
    intro:'Coba pilih A dan B di peta. Seberapa luas zona banjir di sekitar tiap rumah?',
    inspectedA:'Delapan menit ke studio. Bagaimana dengan rumah B di seberang sungai?',
    inspectedB:'Kebun lebih jauh dari sungai. Coba cek rumah A dekat studio.',
    ask:'Kalau kamu jadi aku, pilih jalan lebih singkat atau jauh dari sungai?',
    A:'Muara, ya. Aku punya enam menit lagi buat ngopi sebelum ke studio.',
    B:'Aku pilih Kebun. Jalan sedikit lebih jauh, tapi lebih tenang kalau hujan.'
  };
  addMessages({
    'Reloc · Simulasi':'Reloc · Demo',
    'Dua calon rumah':'Two possible homes',
    'Zona banjir fiktif':'Fictional flood zone',
    'Seluruh peta':'Whole map',
    'Ke kantor':'Commute',
    'Zona banjir':'In flood zone',
    'Muara':'Estuary','Kebun':'Grove',
    'A · Muara':'A · Estuary','B · Kebun':'B · Grove',
    '8 menit':'8 min','14 menit':'14 min',
    'Pilih A dan B. Amati arsiran banjir di dalam tiap lingkaran.':'Choose A and B to see the flood zone inside each circle.',
    'Sekarang pilih B untuk memeriksa wilayah Kebun.':'Now choose B to check the area around the grove.',
    'Sekarang pilih A untuk memeriksa wilayah Muara.':'Now choose A to check the area around the estuary.',
    'Dari Muara lebih cepat 6 menit. Zona banjir di Kebun lebih kecil.':'The estuary saves 6 minutes. Less of the grove is in the flood zone.',
    'Kembali ke Reloc':'Back to Reloc','Tentang Reloc':'About Reloc',
    'Rumah Bima':'Bima’s home',
    'Perbandingan lingkungan rumah':'Neighborhood comparison',
    'Ke studio':'To studio',
    'Susun rute ke studio':'Trace the route',
    [seated.intro]:'Pick A and B on the map. How much land around each home is in the flood zone?',
    [seated.inspectedA]:'Eight minutes to my studio. What about home B across the river?',
    [seated.inspectedB]:'The grove is farther from the river. Check home A near the studio.',
    [seated.ask]:'Would you take the shorter walk or live farther from the river?',
    [seated.A]:'The estuary it is. Six more minutes for coffee before I head to the studio.',
    [seated.B]:'I’ll take the grove. A longer walk, but less worry when it rains.',
    [bimaLines.intro]:'Thanks for the coffee! I want to live near my map studio. I keep paper maps at home. Could you check A and B for flooding?',
    [bimaLines.inspectedA]:'Only eight minutes to the studio. But look how much land is hatched. Could you check B too?',
    [bimaLines.inspectedB]:'The flood zone here is small. How quickly could I get to the studio from A?',
    [bimaLines.ask]:'The estuary saves me six minutes. Less of the grove is in the flood zone. Which would you pick for me?',
    [bimaLines.A]:'The estuary it is. Six more minutes to enjoy my coffee. I’ll keep my paper maps upstairs.',
    [bimaLines.B]:'I’ll take the grove. Walking six minutes longer feels worth it if I can worry a little less when it rains.',
    'Sarankan Muara':'Suggest Estuary','Sarankan Kebun':'Suggest Grove',
    'Kalau berangkat sekarang, kita batal ke teleskop.':'If we leave now, we’ll skip our trip to the telescope.',
    'Ganti pilihan':'Change choice','Ke meja peta':'Walk to map table'
  });
  const plots=[
    {key:'A',name:'Muara',x:130,y:115,time:'8 menit'},
    {key:'B',name:'Kebun',x:357,y:93,time:'14 menit'}
  ];
  const radius=78;
  // Each cross-section specifies y, then left and right edges of the floodplain.
  const banks=[[0,189,302],[28,182,310],[50,170,309],[72,172,303],[95,154,314],
    [122,145,284],[141,125,285],[164,134,278],[184,93,296],[222,50,318]];
  function coverage({x,y}){
    let covered=0;
    for(let j=1;j<banks.length;j++){
      const [from,left,right]=banks[j-1],[to,l,r]=banks[j];
      // Midpoint rule over one-unit horizontal strips through the circle.
      for(let row=from+.5;row<to;row++){
        if(Math.abs(y-row)>=radius)continue;
        const w=Math.sqrt(radius*radius-(y-row)**2),t=(row-from)/(to-from);
        const a=Math.max(x-w,left+(l-left)*t),b=Math.min(x+w,right+(r-right)*t);
        covered+=Math.max(0,b-a);
      }
    }
    return Math.round(100*covered/(Math.PI*radius**2))+'%';
  }

  function svg(tag,attrs){
    const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
    return el;
  }
  const shape=(d,fill,attrs={})=>svg('path',{d,fill,...attrs});
  const line=(d,stroke,width)=>shape(d,'none',{stroke,'stroke-width':width});
  function drawTerrain(map){
    const mask=svg('clipPath',{id:'reloc-boundary'});
    const stripes=svg('pattern',{id:'reloc-hatch',width:8,height:8,patternUnits:'userSpaceOnUse'});
    stripes.append(shape('M0 0H8V8H0Z','#ffb660',{opacity:.48}),line('M-1 1 1 -1M-1 9 9 -1M7 9 9 7','#a54019',1.6));
    const defs=svg('defs',{});defs.append(mask,stripes);map.append(defs);
    map.append(shape('M0 0H480V222H0Z','#e3e8c6'));
    const hills=['#c9dba9','#b3cd98','#99bc89','#85af81'];
    for(const [index,color] of hills.entries()){
      map.append(shape('M275 -12C270 44 341 10 340 68S407 105 401 147Q394 188 489 151V-12Z',color,
        {transform:'translate('+index*27+' '+(-index*15)+')',stroke:'#739d74','stroke-width':.6}));
      map.append(shape('M-5 -5V171Q64 151 44 106C26 53 117 94 147 -5Z',color,
        {transform:'translate('+(-index*18)+' '+(-index*17)+')',stroke:'#739d74','stroke-width':.6}));
    }
    // Terraces, orchard rows, roof ridges and a coastal road across a timber bridge.
    map.append(shape('M6 175 64 157 96 207 14 213ZM288 146 370 153 366 190 286 191Z','#afc877'));
    for(let i=0;i<5;i++)map.append(line('M'+(14+i*11)+' '+(174-i*3)+'l14 35M'+(299+i*15)+' '+(148+i)+'l-4 36','#eef0c1',2));
    for(const [x,y] of [[12,17],[47,44],[402,29],[440,112],[337,36],[65,82],[164,37],[98,134],[299,116],[380,171]]){
      for(let row=0;row<2;row++)for(let k=0;k<3;k++){
        const cx=x+k*11+row*3,cy=y+row*11-k*2;
        map.append(svg('circle',{cx,cy,r:4.3,fill:'#568959'}),svg('circle',{cx:cx-1,cy:cy-1,r:3,fill:'#78a266'}));
      }
    }
    for(const [x,y,r] of [[25,119,-22],[45,109,-20],[99,61,6],[124,64,7],[101,94,-16],[159,73,-14],[158,119,-15],[182,161,19],[107,177,19],[312,48,22],[321,78,14],[380,76,-22],[398,70,-22],[398,120,-34],[414,109,-34],[456,172,12]]){
      const roof=svg('g',{transform:'translate('+x+' '+y+') rotate('+r+')'});
      roof.append(shape('M0 1H14V12H0Z','#96654b'),shape('M-1 0H13V5H-1Z','#dc9364'));
      map.append(roof);
    }
    const river='M263 -8C264 45 200 54 229 107S186 176 200 223';
    const roads='M0 148Q98 109 188 84L275 76Q349 110 480 45M83 -4Q73 119 141 209M371 -4Q328 90 389 213M31 64L177 84M108 157L178 181M484 170L379 138L280 139';
    map.append(line(roads,'#b8ab82',8),line(roads,'#fffae6',5));
    const edges=banks.map(([y,a])=>[a,y]).concat([...banks].reverse().map(([y,,b])=>[b,y]));
    const flood=shape('M'+edges.join('L')+'Z','url(#reloc-hatch)');
    map.append(flood,line(river,'#689f96',30),line(river,'#77c3c2',25),line(river,'#bce8d6',1.4),
      line('M193 84L266 77','#7f7152',11),line('M193 84L266 77','#f5d39a',7));
    const shore='M-2 206Q45 190 118 201T204 195Q249 175 321 193T482 185V225H-2Z';
    map.append(line(shore,'#f0d6a1',9),shape(shore,'#77c3c2'),line(shore,'#fff8e5',2));
    return {flood,mask};
  }

  function drawMap(withWorkshop,physical){
    const map=svg('svg',{viewBox:'0 0 480 222','aria-hidden':'true'});
    // On the table, the river, floodplain and studio are part of the folded GLB.
    const terrain=physical?null:drawTerrain(map);
    const focus=physical?shape('','#fff8df',{'fill-rule':'evenodd',opacity:.42}):null;
    if(physical){
      map.setAttribute('preserveAspectRatio','none');
      map.append(focus);
    }
    const areas=plots.map(({x,y})=>svg('circle',{cx:x,cy:y,r:radius,fill:'none',stroke:'#234d3c'}));
    map.append(...areas);
    // Both commutes follow the coastal road. The grove route crosses the bridge.
    const commutes=[];
    if(withWorkshop){
      for(const origin of ['M130 115L124 103','M357 93L347 75 277 76 188 84 124 103']){
        const d=origin+'L96 115 108 160 60 171 39 184';
        const route=svg('g',{display:'none'});
        route.append(line(d,'#fffdf1',8),line(d,'#153e36',4,{'stroke-dasharray':'8 4'}));
        commutes.push(route);map.append(route);
      }
    }
    if(withWorkshop&&!physical){
      const studio=svg('g',{transform:'translate(39 184)'});
      studio.append(svg('circle',{r:20,fill:'#153e36',stroke:'#fffdf1','stroke-width':3}),
        shape('M-12 -2L-9 -11H9L12 -2ZM-10 0H10V10H2V3H-3V10H-10Z','#fffdf1'));
      map.append(studio);
    }
    function select(key){
      terrain?.mask.replaceChildren();
      if(focus){
        const p=plots.find(p=>p.key===key);
        // Leave a circular window in the translucent paper outside the selected radius.
        focus.setAttribute('d',p?'M0 0H480V222H0Z M'+(p.x-radius)+' '+p.y+
          'a78 78 0 1 0 156 0a78 78 0 1 0 -156 0Z':'');
      }
      plots.forEach((p,i)=>{
        const selected=p.key===key;
        if(commutes[i])commutes[i].setAttribute('display',selected?'inline':'none');
        areas[i].setAttribute('stroke-dasharray',selected?'none':'7 6');
        areas[i].setAttribute('stroke-width',selected?4:2.3);
        if(selected)terrain?.mask.append(svg('circle',{cx:p.x,cy:p.y,r:radius}));
      });
      if(key)terrain?.flood.setAttribute('clip-path','url(#reloc-boundary)');
      else terrain?.flood.removeAttribute('clip-path');
    }
    return {map,select};
  }

  function open({show,make,button,finish,back,home,fromJournal,bima}){
    const physical=!!bima?.physical,lines=physical?seated:bimaLines;
    const exhibit=make('section',physical?'reloc-demo reloc-bima reloc-physical':bima?'reloc-demo reloc-bima':'reloc-demo');
    const sheet=make('div','reloc-sheet'),chart=drawMap(!!bima,physical),seen=new Set();
    let choice=plots.some(p=>p.key===bima?.choice)?bima.choice:null;
    if(choice)plots.forEach(p=>seen.add(p.key));
    const prompt=make('p','reloc-prompt'),legend=make('div','reloc-legend');
    const reset=button('','Seluruh peta',()=>select(null));
    const table=make('table','reloc-data'),thead=make('thead'),tbody=make('tbody');
    table.append(make('caption','reloc-caption','Perbandingan lingkungan rumah'),thead,tbody);
    const rows=['',bima?'Ke studio':'Ke kantor','Zona banjir'].map(label=>{
      const tr=make('tr'),cell=make(label?'th':'td','',label);
      if(label){cell.scope='row';cell.id=label==='Zona banjir'?'reloc-risk':'reloc-commute'}
      tr.append(cell);(label?tbody:thead).append(tr);return tr;
    });
    sheet.append(chart.map);
    legend.append(make('span','','Zona banjir fiktif'),reset);
    const controls=plots.map(plot=>{
      const {x,y,key,name,time}=plot;
      const marker=button('reloc-pin',null,()=>select(key));
      // Keep B literal. In the compass glossary it means west.
      marker.textContent=key;
      marker.dataset.plot=key;
      setAttribute(marker,'aria-label',key+' · '+name);
      marker.style.left=x/480*100+'%';marker.style.top=y/222*100+'%';
      sheet.append(marker);
      const head=make('th','',key+' · '+name),share=make('td'),duration=make('td','',time);
      duration.id='reloc-time-'+key;share.id='reloc-share-'+key;
      marker.setAttribute('aria-describedby','reloc-commute '+duration.id+' reloc-risk '+share.id);
      head.scope='col';rows[0].append(head);rows[1].append(duration);rows[2].append(share);
      return {marker,share,plot,portion:coverage(plot)};
    });
    prompt.setAttribute('role','status');
    rows[2].setAttribute('aria-live','polite');rows[2].setAttribute('aria-atomic','true');
    const actions=make('div','reloc-actions');
    const next=!bima&&home?button('primary','Pulang ke rumah',home):null;
    if(next){next.id='reloc-home';next.hidden=true;actions.append(next)}
    const recommendations=[];
    let walk,change,warning;
    if(bima){
      walk=button('primary',physical||bima.atDesk?'Susun rute ke studio':'Ke meja peta',()=>{if(choice)bima.walk(choice)});
      walk.id='reloc-walk';
      change=button('soft','Ganti pilihan',()=>{
        if(!choice)return;
        const previous=choice;
        choice=null;
        select(previous);
        recommendations.find(el=>el.dataset.recommend===previous).focus();
      });
      change.id='reloc-change';
      for(const {key,name} of plots){
        const option=button('soft','Sarankan '+name,()=>{
          if(seen.size!==plots.length||choice)return;
          bima.recommend(key);
          choice=key;select(key);walk.focus();
        });
        option.dataset.recommend=key;
        recommendations.push(option);
      }
      if(!physical&&bima.switching){
        warning=make('p','reloc-warning',bima.switching==='bima'?'Kalau berangkat sekarang, kita batal ke teleskop.':
          'Kamu sudah berjalan dengan '+bima.switching+'. Kalau berangkat sekarang, ia akan kembali ke kegiatannya.');
        warning.id='reloc-warning';walk.setAttribute('aria-describedby',warning.id);
        actions.append(warning);
      }
      actions.append(...recommendations,walk,change);
    }
    function reply(){
      for(const option of recommendations){
        option.hidden=!!choice;
        option.disabled=seen.size!==plots.length;
      }
      walk.hidden=change.hidden=!choice;
      if(warning)warning.hidden=!choice;
      const line=choice?lines[choice]:seen.size===plots.length?lines.ask:
        seen.has('A')?lines.inspectedA:seen.has('B')?lines.inspectedB:lines.intro;
      setText(prompt,line);
    }
    function select(key){
      const before=seen.size;
      if(key)seen.add(key);
      chart.select(key);
      reset.setAttribute('aria-pressed',String(!key));
      controls.forEach(({marker,share,plot,portion})=>{
        marker.setAttribute('aria-pressed',String(plot.key===key));
        setText(share,seen.has(plot.key)?portion:'—');
      });
      if(bima)reply();
      else setText(prompt,seen.size===2?'Dari Muara lebih cepat 6 menit. Zona banjir di Kebun lebih kecil.':
        seen.has('A')?'Sekarang pilih B untuk memeriksa wilayah Kebun.':
        seen.has('B')?'Sekarang pilih A untuk memeriksa wilayah Muara.':
        'Pilih A dan B. Amati arsiran banjir di dalam tiap lingkaran.');
      if(before<2&&seen.size===2){
        finish();
        if(next)next.hidden=false;
      }
    }
    select(choice);
    const returnLink=button(bima?'reloc-about':'soft',bima||fromJournal?'Tentang Reloc':'Kembali ke Reloc',back);
    returnLink.id='reloc-back';
    if(!bima)actions.append(returnLink);
    exhibit.append(prompt,sheet,legend,table,actions);
    show('Reloc · Simulasi',bima?'Rumah Bima':'Dua calon rumah',bima?[returnLink,exhibit]:[exhibit]);
  }
  globalThis.IslandReloc={open};
})();

;
// A shared memory records a finished outing. Solo scores remain in the passport.
(() => {
  'use strict';
  const options={nara:['pancing','suar'],sari:['seduh','koneksi'],bima:['rute','bintang']};
  const unique=(values,valid)=>new Set(Array.isArray(values)?values.filter(valid):[]);
  function create(data){
    const met=unique(data?.met,id=>typeof id==='string'&&Object.hasOwn(options,id));
    // Preferences never start an outing or grant credit. Keep only one
    // choice for each person the visitor has actually met.
    const answers=new Map();
    for(const id of met){
      if(Object.hasOwn(data?.answers??{},id)&&options[id].includes(data.answers[id])){
        answers.set(id,data.answers[id]);
      }
    }
    const pictures=unique(data?.pictures,id=>met.has(id));
    const eligible=[...met].flatMap(id=>options[id]);
    const wins=unique(data?.wins,id=>eligible.includes(id));
    const heard=unique(data?.heard,id=>wins.has(id));
    let partner=met.has(data?.partner)?data.partner:null;
    let pending=options[partner]?.includes(data?.pending)?data.pending:null;
    return {
      get partner(){return partner},get pending(){return pending},
      meet(id){if(Object.hasOwn(options,id))met.add(id)},
      knows:id=>met.has(id),
      answer(id,plan){
        if(!met.has(id)||!options[id].includes(plan)||answers.get(id)===plan)return false;
        answers.set(id,plan);return true;
      },
      answerOf:id=>answers.get(id)??null,
      accompany(id){
        if(!met.has(id))return false;
        if(partner!==id)pending=null;
        partner=id;return true;
      },
      join(id,plan){
        if(!met.has(id)||!options[id].includes(plan))return false;
        partner=id;pending=plan;return true;
      },
      leave(){partner=pending=null},
      shared:id=>[...wins].filter(k=>options[id]?.includes(k)),
      available:()=>[...wins],
      win(activity,distance){
        if(!partner||pending!==activity||!Number.isFinite(distance)||distance<0||distance>3.1)return false;
        // Dialogue refers to the latest outing, including repeat visits.
        pending=null;wins.delete(activity);wins.add(activity);return true;
      },
      portrait(id){if(met.has(id))pictures.add(id)},
      pictured:id=>pictures.has(id),
      hear(id){if(!wins.has(id))return false;heard.add(id);return true},
      heard:id=>heard.has(id),
      snapshot:()=>({partner,pending,met:[...met],pictures:[...pictures],wins:[...wins],heard:[...heard],answers:Object.fromEntries(answers)})
    };
  }
  globalThis.IslandFriends={create,options};
})();

;
// A visit is remembered on arrival, never on accepting an invitation.
(() => {
  'use strict';
  const words={};
  function say(id,en){words[id]=en;return id}
  const recollection={
    rain:say('Masih ingat bunyi hujan di bangku {0}? Sampai sekarang aku bisa mendengarnya.','Remember the rain tapping on our bench at {0}? I can still hear it.'),
    sunset:say('Masih ingat senja di {0}? Sebentar saja, warna airnya sudah berubah.','Remember the sunset at {0}? The water changed color in a matter of minutes.'),
    night:say('Malam itu di {0}, aku baru sadar betapa ramainya suara jangkrik.','That night at {0} I realized just how loud the crickets are.'),
    day:say('Bangku di {0} itu enak sekali. Kapan kita ke sana lagi?','I liked our spot at {0}. When can we go back?')
  };
  const objects={
    Album:say('Foto di dinding rumahmu itu bikin aku ingin jalan lagi.','That photo on your wall makes me want to head out again.'),
    Cat:say('Aku masih ingat keranjang Jingga di rumahmu. Dia sudah mau tidur di situ?','I remember Jingga’s basket at your place. Has he slept in it yet?'),
    Coffee:say('Aku masih ingat alat seduh di rumahmu. Besok coba gilingan sedikit lebih kasar, ya?','I remember your coffee setup. Shall we try a coarser grind tomorrow?'),
    Surf:say('Papan yang kulihat di rumahmu itu cocok buat ombak kecil.','That board I saw at your place would be good for small waves.'),
    Studio:say('Waktu mampir, aku lihat meja kerjamu. Pantas kamu betah di rumah.','I saw your desk when I came over. I can see why you like working from home.'),
    Trail:say('Ransel di rumahmu masih mengingatkanku pada jalan setapak di utara.','That backpack at your place reminds me of the northern trail.'),
    house:say('Jembatan ke rumahmu itu ternyata tempat yang pas untuk melihat air pasang.','That bridge to your house is a good spot to watch the tide come in.')
  };
  const lines={
    nara:{
      home:say('Dari sini kelihatan ujung jembatan. Kalau air surut, coba lihat kepiting di tiangnya.','You can see the end of the bridge from here. Look for crabs on the posts at low tide.'),
      seat:say('Dari perahu aku selalu mencari garis pantai. Dari bangku ini malah perahunya yang kucari.','On the boat I always look for the shore. Sitting here, I look for the boat.'),
      sunset:say('Kalau cahaya di air sudah sepanjang ini, biasanya aku mulai mendayung pulang.','When the light stretches this far across the water, I usually start rowing home.')
    },
    sari:{
      home:say('Kalau kamu yang seduh, aku yang cuci cangkirnya. Sepakat?','You brew, I’ll wash the cups. Deal?'),
      seat:say('Dhika suka membuka laptop sambil menunggu kopi dingin. Lalu kopinya lupa diminum.','Dhika opens his laptop while his coffee cools. Then he forgets to drink it.'),
      sunset:say('Warnanya seperti madu di dasar gelas. Besok coba kita campur ke kopi, ya?','It looks like honey at the bottom of a glass. Should we try some in our coffee tomorrow?')
    },
    bima:{
      home:say('Di peta, rumah ini cuma sebuah titik. Aku lebih suka melihatnya dari jembatan tadi.','Your house is just a dot on my map. I like the view from the bridge better.'),
      seat:say('Waktu menggambar rute, aku sering lupa menandai tempat untuk berhenti. Yang ini akan kutandai.','When I draw routes I forget to mark places to stop. I’ll mark this one.'),
      sunset:say('Nanti lihat ke atas. Bintang pertama biasanya muncul sebelum warna jingganya hilang.','Look up in a bit. The first stars often appear while the sky is still orange.')
    }
  };
  const invitations={
    pancing:say('Ikut memancing di kolam barat? Aku bawa umpannya.','Come fish at the west pool? I’ve got the bait.'),
    suar:say('Mau ikut ke menara? Coba balas kilatan lampuku.','Come up to the lighthouse? Try answering my flashes.'),
    seduh:say('Ada biji kopi baru di kebun. Mau menyeduhnya bareng?','I have fresh beans at the grove. Want to brew some together?'),
    koneksi:say('Temani aku cek Wi-Fi di studio tepi laut?','Want to help me test the Wi-Fi at the seaside studio?'),
    rute:say('Aku bawa peta Reloc. Mau pilih jalan ke studio bersama?','I brought the Reloc map. Want to find a route to the studio?'),
    bintang:say('Mau ke teleskop? Aku punya satu rasi untuk kita cari.','Join me at the telescope? I’ve got a constellation for us to find.')
  };
  const seats=ISLAND_MAP.benches;
  const portraits={
    sari:say('Itu foto kita di {0}! Besok bawa dua cangkir, ya. Aku yang seduh.','That’s us at {0}! Bring two cups tomorrow. I’ll make the coffee.'),
    nara:say('Itu kita di {0}. Kalau ke sana lagi, mau lewat laut?','That’s us at {0}. Want to go by boat next time?'),
    bima:say('Foto kita di {0} sudah dipajang! Aku mau tandai bangkunya di peta.','You put up our photo from {0}! I’ll mark that bench on my map.')
  };
  function homeLine(person,photo){
    if(photo?.person===person.name&&seats.some(b=>b.name===photo.place))
      return portraits[person.id].replace('{0}',photo.place);
    return lines[person.id].home;
  }
  function sky({hour,rain}){
    return rain>.32?'rain':hour>=17.2&&hour<18.8?'sunset':hour<5.8||hour>=18.8?'night':'day';
  }
  function create(book,saved){
    const people=new Map();
    for(const id of Object.keys(lines)){
      if(!book.knows(id))continue;
      const old=saved?.people?.[id];
      if(!old)continue;
      const entry={};
      if(seats.some(b=>b.id===old.seat)&&typeof old.sky==='string'&&Object.hasOwn(recollection,old.sky)){
        entry.seat=old.seat;entry.sky=old.sky;
      }
      if(typeof old.item==='string'&&Object.hasOwn(objects,old.item))entry.item=old.item;
      if(entry.item||entry.seat){
        entry.last=entry.item&&(!entry.seat||old.last==='home')?'home':'seat';
        people.set(id,entry);
      }
    }
    let silent=saved?.quiet===true,guest=book.partner&&book.partner===saved?.guest?book.partner:null;
    function memory(id){return people.get(id)||null}
    function recall(id){
      const entry=memory(id);
      if(!entry)return null;
      if(entry.last==='home')return objects[entry.item];
      return recollection[entry.sky].replace('{0}',seats.find(b=>b.id===entry.seat).name);
    }
    function seated(place,world){
      const id=book.partner;
      if(!id||!seats.some(b=>b.id===place))return false;
      const old=memory(id),color=sky(world);
      if(old?.seat===place&&old.sky===color&&old.last==='seat')return false;
      people.set(id,{...old,seat:place,sky:color,last:'seat'});return true;
    }
    function atHome(items){
      if(!guest||book.partner!==guest)return false;
      const old=memory(guest);
      const item=Object.keys(objects).find(key=>items.includes(key))||'house';
      if(old?.last==='home'&&old.item===item)return false;
      people.set(guest,{...old,item,last:'home'});return true;
    }
    function offer(world){
      const id=book.partner;
      if(!id||silent||book.pending||world.rain>.32)return null;
      const options=IslandFriends.options[id].slice();
      if(sky(world)!=='day')options.reverse();
      const played=book.shared(id);
      return options.find(key=>!played.includes(key))||null;
    }
    return {memory,recall,seated,atHome,offer,
      inviteHome(){guest=book.partner},endVisit(){guest=null},
      get guest(){return book.partner===guest?guest:null},
      quiet(value){silent=!!value},get silent(){return silent},
      snapshot(){return {people:Object.fromEntries(people),guest:this.guest,quiet:silent}}
    };
  }
  globalThis.IslandI18n?.addMessages(words);
  globalThis.IslandCompany={create,sky,lines,invitations,homeLine};
})();

;
// Conversations are set on the fictional island. Project links point back to the exhibits.
(() => {
  'use strict';
  const words={};
  function text(id,en){words[id]=en;return id}
  const outings={
    pancing:[
      text('Kapan senarnya ditarik?','When do I pull the line?'),
      text('Coba di kolam barat. Biarkan pelampungnya hilang dulu. Nanti aku yang pegang keranjangnya.','Let’s try the west pool. Wait for the float to disappear. I’ll hold the basket.'),
      text('Kamu sabar menunggu pelampung tenggelam. Lihat, ikannya sudah berenang lagi ke tengah teluk.','You waited for the float to go under. Look, the fish is swimming back into the bay.'),
      text('Menunggu ombak','Waiting for a wave'),
      text('Nara bilang kamu pandai menunggu. Itu bagian yang kusuka saat berselancar. Sambil duduk di atas papan, aku bisa melihat dari mana ombak berikutnya datang.','Nara says you know how to wait. That’s my favorite part of surfing. Sitting on the board, I can see where the next wave is coming from.'),
      'beach'],
    suar:[
      text('Apa arti kilatan itu?','What are those flashes?'),
      text('Dari laut, kita mengenali suar dari iramanya. Kita ke menara, ya. Aku menyalakan lampu, kamu membalas urutannya.','From the water, you can tell a lighthouse by its rhythm. Let’s go to the tower. I’ll flash the lights and you echo the pattern.'),
      text('Waktu kamu membalas kilatan terakhir, aku bisa membayangkan dermaga dari tengah laut.','When you answered that last flash, I could picture the pier from out at sea.'),
      text('Garis pantai','The coastline'),
      text('Aku suka naik perahu karena pulau yang sama kelihatan berbeda dari air. Coba lihat cahaya di teras saat kamu berlayar malam nanti.','I love boat rides because the same island looks different from the water. Look for the terrace lights next time you sail at night.'),
      'boat'],
    seduh:[
      text('Bagaimana cara menyeduhnya?','How do you brew it?'),
      text('Kita ke kebun utara. Aku siapkan bubuk kopinya, kamu tuang air dalam tiga tahap. Bawa Drippy, ya.','Let’s go to the northern grove. I’ll grind the beans and you pour in three stages. Bring Drippy.'),
      text('Tiga tuangan, pas sampai gram terakhir. Besok kita buatkan satu lagi untuk Dhika.','Three pours, right down to the last gram. Let’s make another cup for Dhika tomorrow.'),
      text('Di sela tuangan','Between pours'),
      text('Saat memegang ketel, aku ingin tahu kapan harus berhenti tanpa menyentuh layar. Di Drippy, timer membantuku mengikuti tiap tuangan.','With a kettle in hand, I want to know when to stop without touching the screen. In Drippy, the timer helps me follow each pour.'),
      'drippy'],
    koneksi:[
      text('Ada tempat untuk kerja?','Where can I work?'),
      text('Di studio selatan ada meja dekat air. Bawa kopimu. Kita ukur jeda Wi-Fi dan pilih kanal untuk panggilan video.','There’s a desk by the water at the south studio. Bring your coffee. Let’s test the Wi-Fi and choose a channel for a video call.'),
      text('Tadi suara dari studio sudah jernih. Kopi di sebelah laptopmu hampir dingin.','The call from the studio sounded clear. Your coffee by the laptop is getting cold.'),
      text('Meja dekat air','The waterside desk'),
      text('Kadang aku membuka laptop untuk satu tugas kecil, lalu teringat tiga hal lain. Di OmniFlow, aku bisa mencatatnya di agenda dan kembali ke timer fokus.','Sometimes I open my laptop for one small task and remember three more. In OmniFlow I can put those in the agenda and go back to my focus timer.'),
      'omni'],
    rute:[
      text('Kita lewat jalan mana?','Which way should we go?'),
      text('Ayo ke meja peta di timur. Aku tandai rumah dan kantor, kamu sambungkan jalannya. Perhatikan belokan terakhir.','Meet me at the map table in the east. I’ll mark home and work. You connect the roads. Watch that last turn.'),
      text('Sekarang garis dari rumah ke kantor tersambung. Coba tanyakan pada Dhika apa lagi yang ia cari di peta.','Now there’s a route from home to work. Ask Dhika what else he looks for on the map.'),
      text('Di dalam garis','Inside the line'),
      text('Rute ke kantor hanya satu pertimbangan saat mencari rumah. Di Reloc, aku juga mengerjakan arsiran risiko di iOS agar berhenti tepat di batas area pilihan.','A commute is only part of choosing a home. On Reloc for iOS, I also worked on keeping the risk shading inside the selected area.'),
      'reloc'],
    bintang:[
      text('Bagaimana membaca rasi?','How do I read the stars?'),
      text('Teleskop di ujung tanjung punya atlas. Aku pilihkan rasi. Kamu cocokkan posisi bintangnya di bidikan.','The telescope on the headland has an atlas. I’ll pick a constellation. You match its stars in the viewfinder.'),
      text('Titik-titik yang tadi terpencar akhirnya membentuk rasi. Kini kamu tahu ke arah mana harus melihat.','Those scattered points finally formed a constellation. Now you know where to look.'),
      text('Membaca pola','Reading a pattern'),
      text('Aku juga suka mencari pola di data. Di proyek dasbor gaji, tim kami membandingkan pekerjaan di bidang data untuk membantu pencari kerja membaca perbedaannya.','I like finding patterns in data too. For our salary dashboard, my team compared data roles to help job seekers see how they differ.'),
      'salary']
  };
  // The two answers lead to the existing outings. A player can change their
  // mind without changing plans or losing the memory of their last outing.
  const chats={
    nara:{
      ask:text('Apa yang kamu tunggu di dermaga?', 'What do you wait for on the pier?'),
      prompt:({bell})=>bell?naraBell:naraPier,
      pancing:{
        answer:text('Pelampung yang bergerak.', 'The bob of a float.'),
        first:text('Aku juga. Kadang cuma daun yang menyenggol senar. Mau duduk di ujung dermaga bersamaku?', 'Me too. Sometimes it’s just a leaf brushing the line. Want to sit at the end of the pier with me?'),
        pancing:text('Waktu pelampung kita tenggelam, aku hampir ikut menarik senarnya. Padahal aku cuma kebagian pegang keranjang.', 'When our float went under I nearly grabbed the line. And all I had to do was hold the basket.'),
        suar:text('Kamu suka menunggu pelampung bergerak. Setelah jaga suar bareng, aku penasaran apa kamu juga menghitung jeda di antara riak air.', 'You like watching the float. After our lighthouse shift, I wonder if you count the beats between ripples too.')
      },
      suar:{
        answer:text('Kilatan pertama dari menara.', 'The first flash from the tower.'),
        first:text('Kalau dari perahu, aku suka menebak kapan kilatan kedua muncul. Kamu mau coba dari menara?', 'From the boat I like to guess when the next flash will come. Want to try from the tower?'),
        pancing:text('Kamu tadi pilih cahaya menara. Ingat kilau di air waktu kita melepas ikan itu? Cuma sebentar, seperti satu kedipan suar.', 'You picked the tower light. Remember that glint when we let the fish go? It lasted about as long as a single flash.'),
        suar:text('Sekarang tiap melihat kilatan pertama, jariku mengetuk urutan yang kita kirim dari menara.', 'Now when I see that first flash my fingers tap out the signal we sent from the tower.')
      }
    },
    sari:{
      ask:text('Kamu istirahat di mana?', 'Where do you take a break?'),
      prompt:({cat})=>cat?sariCat:sariCoffee,
      seduh:{
        answer:text('Di kedai, dekat ketel.', 'By the kettle at the coffee stall.'),
        first:text('Di dekat ketel ada bangku kecil. Duduk di situ, ya. Begitu air menyentuh kopi, aromanya sampai ke sana duluan.', 'There’s a little stool by the kettle. Sit there. You’ll be the first to smell the coffee when the water hits it.'),
        seduh:text('Masih ingat wangi kopi waktu kita menuang air pertama kali? Itu sebabnya aku selalu menyisakan bangku di dekat ketel untukmu.', 'Remember the smell of that first pour we made? That’s why I always save you the stool by the kettle.'),
        koneksi:text('Setelah kita bereskan Wi-Fi di studio, aku jadi ingat tempat pilihanmu. Di dekat ketel, bunyi paling nyaring cuma air mendidih.', 'Fixing the studio Wi-Fi made me think of your spot by the kettle. The loudest thing there is the water coming to a boil.')
      },
      koneksi:{
        answer:text('Di meja studio, menghadap air.', 'At the studio desk facing the water.'),
        first:text('Kalau aku duduk di meja itu, layar laptop sering kuredupkan sedikit. Biar pantulan ombaknya kelihatan.', 'When I sit there I dim the laptop screen a little. That way I can see the waves reflected in it.'),
        seduh:text('Kopi yang kita seduh cocok dibawa ke meja pilihanmu. Hati-hati, kalau asyik lihat ombak, tahu-tahu kopinya sudah dingin.', 'Our brew would go well with that view from your desk. Mind the waves, though. I always forget to drink my coffee.'),
        koneksi:text('Sejak kita memilih kanal Wi-Fi di studio, aku bisa dengar suara teman di ujung sana. Dia malah minta dengar ombak di dekat mejamu.', 'Since we picked that Wi-Fi channel I can hear my friend clearly. All she wants to hear is the water by your desk.')
      }
    },
    bima:{
      ask:text('Kalau tersesat, kamu cari apa?', 'What do you look for when you’re lost?'),
      prompt:({summit})=>summit?bimaRidge:bimaTrail,
      rute:{
        answer:text('Simpang yang kukenal.', 'A junction I recognize.'),
        first:text('Aku biasa menggambar simpang dulu, baru jalan di antaranya. Coba bantu aku mencari rute dari rumah ke studio.', 'I draw the junctions first and fill in the roads later. Help me trace a route from home to the studio?'),
        rute:text('Simpang terakhir di rute kita masih kuberi tanda pensil. Itu tempat yang akan kucari kalau kita terpisah.', 'I kept the pencil mark at the last junction on our route. That’s where I’ll look for you if we get separated.'),
        bintang:text('Kamu pernah memilih simpang. Rasi yang kita bidik juga mirip percabangan jalan kalau atlasnya diputar sedikit.', 'You picked a junction. Turn the atlas a little and the constellation we found looks like a fork in the road.')
      },
      bintang:{
        answer:text('Rasi yang kuingat.', 'A constellation I remember.'),
        first:text('Kalau begitu, tunggu aku di teleskop. Aku suka mencari satu bintang dulu, baru menggambar garis di kepalaku.', 'Meet me at the telescope, then. I like to find one star first and draw the lines in my head.'),
        rute:text('Kamu suka mencari rasi. Waktu kita menyusun rute ke studio, aku juga membayangkan tiap simpang sebagai bintang.', 'You like finding constellations. When we traced that route to the studio, I imagined each junction as a star.'),
        bintang:text('Aku coba mencari rasi kita tanpa atlas. Begitu ketemu bintang pertama, aku ingat ke mana kamu mengarahkan teleskop.', 'I tried finding our constellation without the atlas. The first star reminded me which way you aimed the telescope.')
      }
    }
  };
  const naraPier=text('Biasanya aku menunggu kapal pulang. Kalau kamu duduk di sini, apa yang kamu tunggu?', 'I usually wait for the boats to come home. What would you wait for here?');
  const naraBell=text('Kamu menemukan lonceng kapal pos itu, ya? Dulu aku menunggu dua dentangnya. Apa yang kamu tunggu di dermaga?', 'You found the mail boat bell! I used to wait for its two chimes. What would you wait for on the pier?');
  const sariCoffee=text('Aku suka duduk sebentar sebelum kedai buka. Kalau kubawakan kopi, kamu pilih tempat yang mana?', 'I sit down for a moment before the stall opens. If I brought you coffee, where would you sit?');
  const sariCat=text('Sudah kenal Jingga, ya? Dia suka merebut kursiku begitu aku berdiri. Kalau kubawakan kopi, kamu mau duduk di mana?', 'So you’ve met Jingga! He steals my seat the moment I get up. Where should I bring your coffee?');
  const bimaTrail=text('Aku pernah salah belok karena dua jembatan kelihatan sama. Kalau kamu kehilangan arah, apa yang kamu cari?', 'I once took a wrong turn because two bridges looked alike. What do you look for when you lose your way?');
  const bimaRidge=text('Aku lihat catatan pendakianmu. Kalau kabut di bukit sudah terangkat, apa yang kamu cari untuk menentukan arah?', 'I saw your notes from the mountain. What would you look for to get your bearings once the mist lifts?');
  const connections={
    suar:{aether:text('Getaran pesawat di Aether Drift bikin aku penasaran. Bisa nggak ya, sandi suar kita dibaca lewat sentuhan?', 'Those plane vibrations in Aether Drift got me thinking. Could we read a lighthouse signal by touch?')},
    seduh:{drippy:text('Kamu sudah baca tentang Drippy, ya? Saat kedua tangan sibuk, getarannya memberi tahu kapan harus berhenti menuang.', 'You read about Drippy, right? When both hands are busy, a vibration tells you when to stop pouring.')},
    koneksi:{omni:text('Kalau pakai timer OmniFlow, sisihkan sebentar untuk minum kopi sebelum dingin, ya.', 'If you use the OmniFlow timer, leave a moment to drink your coffee while it’s hot.')},
    rute:{
      reloc:text('Ingat arsiran di peta Reloc? Aku suka melihatnya berhenti tepat di batas wilayah yang kupilih.', 'Remember the shading in Reloc? I like how it stops right at the edge of the area I picked.'),
      'reloc-web':text('Menelusuri situs Reloc mirip mengikuti penunjuk jalan. Aku selalu ingin tahu langkah berikutnya sebelum berbelok.', 'Finding my way around the Reloc site feels like reading signposts. I want to know what’s next before I turn.')
    },
    bintang:{salary:text('Di dasbor gaji, kamu bisa membandingkan beberapa tahun. Aku suka mencari pola di sana seperti saat membaca atlas bintang.', 'The salary dashboard lets you compare years. I like looking for patterns there as much as in the star atlas.')}
  };
  Object.assign(words,{
    'Ganti jawaban':'Change my answer','Lanjutkan obrolan kita':'Pick up our conversation',
    'Tiru Jingga':'Copy Jingga','Main lagi dengan Jingga':'Play with Jingga again',
    'Ajak Jingga berjalan. Saat dia sudah dekat, buka lagi menu ini untuk bermain Tiru Jingga.':'Invite Jingga for a walk. When he gets close, come back here to play Copy Jingga.',
    'Tunggu Jingga menyusul, lalu buka lagi menu ini untuk bermain Tiru Jingga.':'Wait for Jingga to catch up, then come back here to play Copy Jingga.',
    'Teman di pulau':'Island friends','Teman jalan':'Walking companion','Jalan bersama':'Walk together',
    'Sedang berjalan bersama':'Walking together','Ajak berjalan':'Invite for a walk',
    'Berpisah di sini':'Say goodbye','Ganti rencana':'Change plans','Lanjutkan perjalanan':'Continue the walk',
    'Ambil foto bersama':'Take a photo together','Ambil kartu pos':'Take a postcard',
    'Tunggu sebentar, temanmu sedang menyusul.':'Give your friend a moment to catch up.',
    'Pilih teman untuk disapa. Kalian bisa jalan bersama dan mencoba satu kegiatan.':'Choose someone to meet. You can walk together and try an activity.',
    'Sudah bertemu':'Met','Pernah berfoto bersama':'Photographed together','Jalan-jalan':'Take a walk',
    'Mau ke mana?':'Where to?','Ayo berangkat':'Let’s go','Kembali mengobrol':'Back to our chat',
    'Tokoh fiksi':'Fictional character','Perjalanan bersama':'Shared outings','Cerita Dhika':'Dhika’s stories','Tanya Dhika':'Ask Dhika',
    'Ceritakan lagi':'Tell me again','Cerita baru':'New story','Kembali ke teman':'Back to friends',
    'Kamu sudah berjalan dengan {0}. Kalau berangkat sekarang, ia akan kembali ke kegiatannya.':'You’re walking with {0}. If you leave now, they’ll go back to their day.',
    'Selesaikan kegiatan bersama teman untuk mendengar cerita Dhika di baliknya.':'Finish an outing with a friend to hear the story behind it from Dhika.',
    'Pilih cerita dari perjalananmu.':'Choose a story from your travels.',
    'Tentang pulau ini':'About the island','Kenapa membuat pulau?':'Why build an island?',
    'Apa yang kamu kerjakan?':'What do you work on?',
    'Aku suka membuat aplikasi dan bermain dengan dunia 3D. Di sini aku bisa mengajakmu menyeduh kopi, menemui Jingga, lalu melihat aplikasi yang pernah kukerjakan.':'I like making apps and experimenting with 3D worlds. Here we can brew coffee, meet Jingga, and look at the apps I’ve worked on.',
    'Aku mengembangkan aplikasi iOS. Saat ini aku dan tim masih mengembangkan Reloc, aplikasi untuk membandingkan calon tempat tinggal. Mau mencoba petanya?':'I build iOS apps. My team and I are still developing Reloc, an app for comparing places to live. Want to try the map?',
    'Buka karya':'View project','Ke pantai':'Go to the beach','Naik perahu':'Go boating',
    'Coba pilihan lain':'Try something else','Kembali ke cerita':'Back to stories',
    'Baru saja bersama {0}':'Just finished with {0}','Temui {0}':'Meet {0}',
    'Berjalan bersama {0}':'Walking with {0}','{0} sedang menyusul.':'{0} is catching up.',
    'Berjalan bersama {0} · {1}':'Walking with {0} · {1}',
    'Kembali ke kegiatan':'Resume activity','Lihat foto di rumah':'See photo at home',
    'Berhenti di sini':'Stop here','Ke album':'Open album',
    'Duduk bersama':'Sit together','Ajak ke rumah':'Invite home','Temani aku':'Come with me',
    'Ajakan saat duduk':'Bench invitations','Ajakan aktif':'Invitations on','Ajakan nonaktif':'Invitations off',
    'Ikut berjalan':'Walking with you','Ajak jalan':'Invite for a walk','Pulang, Jingga':'Head back, Jingga',
    'Ajak main':'Play together','Temui Jingga':'Find Jingga','Jingga sedang menyusul…':'Jingga is catching up…',
    'Jingga akan menyusul lewat jalan setapak. Kamu bisa berhenti untuk bermain kapan saja.':'Jingga will follow the paths to you. Stop for a game whenever you like.',
    'Jingga ikut berjalan. Kalau kamu berhenti sebentar, dia bisa tertidur.':'Jingga is walking with you. Stay still a little while and he might doze off.',
    'Pilih bangku untuk kalian berdua. Jingga akan menyusul.':'Pick a bench for the two of you. Jingga will follow.',
    'Lanjut bersama {0}':'Go with {0}','Kembali ke obrolan':'Back to our conversation',
    'Bertamu':'Visiting','Lihat foto kita':'See our photo'
  });
  const mailRoute=text('Kenapa ada dua pelampung di barat?','Why are there two buoys out west?');
  const naraStory=text('Di bawah sana ada kapal pos. Dulu aku menunggu dua bunyi loncengnya dari dermaga. Cari lonceng kuningan di balik pintu kabin. Masuk dari geladak yang terbuka, ya.',
    'There’s a mail boat down there. I used to wait on the pier for its bell to ring twice. Look past the cabin door for the brass bell. Swim in from the open deck.');
  IslandI18n.addMessages(words);
  function create({book,residents,sites,make,button,icon,show,meet,join,leave,photo,album,travel,save,scene,coffee,company,companyWalk,cat,framedPhoto,viewPrint,experiences=()=>({})}){
    const who=id=>residents.find(p=>p.id===id);
    function row(label,hint,click,done=false){
      const node=button('directory-entry friend-row',null,click),copy=make('span');
      copy.append(make('strong','',label));
      if(hint)copy.append(make('small','',hint));
      node.append(copy,icon(done?'check':'link'));
      return node;
    }
    function together(p){
      const buttons=make('div','company-actions');
      const actions=[['bench','Duduk bersama','bench']];
      if(p.guestReady&&company?.guest===p.id){
        if(framedPhoto()?.person===p.name)actions.push(['print','Lihat foto kita','camera']);
      }else actions.push(['home','Ajak ke rumah','home']);
      for(const [mode,label,key] of actions){
        const go=mode==='print'?viewPrint:()=>companyWalk(p,mode);
        const opt=button('soft',null,()=>{
          if(book.partner&&p.id!==book.partner){
            const note=make('p','dlg-copy','Kamu sudah berjalan dengan '+who(book.partner).name+'. Kalau berangkat sekarang, ia akan kembali ke kegiatannya.');
            const ok=button('primary','Lanjut bersama '+p.name,go);
            ok.id='company-confirm';
            show(p.name,label,[note,ok,button('friend-link','Kembali ke obrolan',()=>meet(p.id))]);
          }else go();
        });
        opt.id='friend-'+mode;opt.append(icon(key),make('span','',label));buttons.append(opt);
      }
      return buttons;
    }
    function jingga(){
      const following=cat.following(),near=following&&cat.close();
      const line=make('p','dlg-copy',following?'Jingga ikut berjalan. Kalau kamu berhenti sebentar, dia bisa tertidur.':
        'Jingga akan menyusul lewat jalan setapak. Kamu bisa berhenti untuk bermain kapan saja.');
      const controls=make('div','friend-options');
      const toggle=button(following?'soft':'primary',following?'Pulang, Jingga':'Temani aku',()=>cat.follow(!following));
      toggle.id='cat-follow';
      if(near){
        const play=button('primary',cat.asleep()?'Bangunkan Jingga':'Ajak main',cat.play);
        play.id='cat-play';controls.append(play);
        if(cat.echo){
          const echo=button('soft',cat.played?.()?'Main lagi dengan Jingga':'Tiru Jingga',cat.echo);
          echo.id='cat-echo';controls.append(echo);
        }
      }else if(cat.echo){
        const tip=following?'Tunggu Jingga menyusul, lalu buka lagi menu ini untuk bermain Tiru Jingga.':
          'Ajak Jingga berjalan. Saat dia sudah dekat, buka lagi menu ini untuk bermain Tiru Jingga.';
        controls.append(make('p','cat-play-tip',tip));
      }
      controls.append(toggle);
      const safari=row('Safari foto Jingga',null,cat.safari);
      safari.id='cat-photos';
      show('Teman di pulau','Jingga',[line,controls,safari,button('friend-link','Kembali ke teman',hub)]);
    }
    function hub(){
      const nodes=[],partner=who(book.partner);
      if(partner){
        const line=make('div','walking-now');
        line.append(make('h3','journal-heading','Berjalan bersama '+partner.name));
        if(book.pending){
          const next=button('primary','Lanjutkan perjalanan',()=>join(partner.id,book.pending));
          next.id='friend-resume';line.append(make('p','dlg-copy',sites[book.pending].place),next);
        }
        if(companyWalk)line.append(together(partner));
        const end=button('soft','Berpisah di sini',leave);
        end.id='friend-leave';line.append(end);nodes.push(line);
      }else nodes.push(make('p','dlg-copy','Pilih teman untuk disapa. Kalian bisa jalan bersama dan mencoba satu kegiatan.'));
      for(const p of residents){
        const desc=[p.role,p.guestReady?'Bertamu':book.pictured(p.id)&&!p.sheltered?'Pernah berfoto bersama':p.activity].join(' · ');
        const el=row(p.name,desc,()=>meet(p.id),book.knows(p.id));
        el.dataset.friend=p.id;
        nodes.push(el);
      }
      if(cat){
        const entry=row('Jingga',cat.following()?'Ikut berjalan':'Ajak jalan',jingga);
        entry.id='friend-cat';entry.lastChild.replaceWith(icon('paw'));nodes.push(entry);
      }
      const fresh=book.available().some(k=>!book.heard(k));
      const stories=row('Cerita Dhika',fresh?'Cerita baru':null,tales);
      stories.id='friend-stories';nodes.push(stories);
      const link=row('Album kartu pos',null,album);link.id='friend-album';nodes.push(link);
      if(company){
        const opt=button('company-switch',null,()=>{company.quiet(!company.silent);update();save()});
        const word=make('span');opt.id='friend-quiet';opt.setAttribute('role','switch');
        opt.append(make('span','','Ajakan saat duduk'),word);
        function update(){
          opt.setAttribute('aria-checked',String(!company.silent));
          IslandI18n.setText(word,company.silent?'Ajakan nonaktif':'Ajakan aktif');
        }
        update();nodes.push(opt);
      }
      show('Pulau Karya','Teman di pulau',nodes);
    }
    function conversation(p,tip,change=false){
      const script=chats[p.id],plan=book.answerOf(p.id),context=experiences();
      const dialog=make('section','friend-chat friend-conversation');
      const controls=make('div','friend-options');
      if(plan&&!change){
        const answer=script[plan];
        const last=book.shared(p.id).at(-1);
        const reply=make('p','friend-line',answer[last||'first']);
        reply.id='friend-recall';
        dialog.append(make('p','friend-quote',answer.answer),reply);
        const project=Object.entries(connections[plan]||{}).find(([id])=>context.read?.(id));
        if(project){
          const clue=make('p','friend-project',project[1]);
          clue.id='friend-project';dialog.append(clue);
        }
        // Keep the normal invitation and its companion-switch warning.
        const invite=button('primary',sites[plan].name,()=>talk(p,tip,plan));
        invite.id='friend-outing';
        const edit=button('friend-link','Ganti jawaban',()=>conversation(p,tip,true));
        edit.id='friend-change';controls.append(invite,edit);
      }else{
        const question=make('p','friend-line',script.prompt(context));
        question.id='friend-question';dialog.append(question);
        for(const key of IslandFriends.options[p.id]){
          const option=button('friend-answer',script[key].answer,()=>{
            if(book.answer(p.id,key))save();
            conversation(p,tip);
          });
          option.dataset.answer=key;dialog.append(option);
        }
      }
      const back=button('friend-link','Kembali ke obrolan',()=>talk(p,tip));
      back.id='friend-back';controls.append(back);dialog.append(controls);
      show(p.role+' · Tokoh fiksi',p.name,[dialog]);scene(p);
    }
    function talk(p,tip,choice=null){
      const latest=book.shared(p.id).at(-1),active=book.partner===p.id;
      const dialog=make('section','friend-chat');
      const visit=p.guestReady&&active&&company?.guest===p.id;
      const memory=company?.recall(p.id);
      const reply=choice?outings[choice][1]:visit?IslandCompany.homeLine(p,framedPhoto()):p.sheltered?p.line:
        memory||(latest?outings[latest][2]:p.line);
      dialog.append(make('p','friend-line',reply));
      if(choice){
        if(book.partner&&!active)dialog.append(make('p','clock-note','Kamu sudah berjalan dengan '+who(book.partner).name+'. Kalau berangkat sekarang, ia akan kembali ke kegiatannya.'));
        const start=button('primary','Ayo berangkat',()=>join(p.id,choice));
        start.id='friend-join';
        const controls=make('div','friend-options');
        controls.append(start,button('soft','Kembali mengobrol',()=>talk(p,tip)));
        dialog.append(make('p','friend-location',sites[choice].place),controls);
      }else{
        const ask=button('friend-link',book.answerOf(p.id)?'Lanjutkan obrolan kita':chats[p.id].ask,()=>conversation(p,tip));
        ask.id='friend-talk';dialog.append(ask);
        if(p.id==='bima')coffee?.bima(dialog);
        if(p.id==='nara'){
          const hint=make('details','ship-log');hint.id='nara-wreck';
          hint.append(make('summary','',mailRoute),make('p','dlg-copy',naraStory));
          dialog.append(hint);
        }
        if(companyWalk)dialog.append(together(p));
        for(const key of IslandFriends.options[p.id]){
          const item=row(outings[key][0],sites[key].shortName,()=>talk(p,tip,key),book.shared(p.id).includes(key));
          item.dataset.invite=key;dialog.append(item);
        }
        const controls=make('div','friend-options');
        const pic=button('soft',null,()=>photo(p));pic.id='friend-photo';
        pic.append(icon('camera'),make('span','','Ambil foto bersama'));controls.append(pic);
        if(active)controls.append(button('friend-link','Berpisah di sini',leave));
        else if(tip)controls.append(button('friend-link',tip.name,tip.visit));
        if(latest)controls.append(button('friend-link','Tanya Dhika',()=>tale(latest)));
        dialog.append(controls);
      }
      show(p.role+' · Tokoh fiksi',p.name,[dialog]);scene(p);
    }
    function tales(){
      const nodes=[
        row('Kenapa membuat pulau?',null,()=>tale('island')),
        row('Apa yang kamu kerjakan?',null,()=>tale('work')),
        make('h3','journal-heading','Perjalanan bersama')
      ];
      const keys=book.available();
      if(!keys.length)nodes.push(make('p','dlg-copy','Selesaikan kegiatan bersama teman untuk mendengar cerita Dhika di baliknya.'));
      for(const key of keys){
        const p=residents.find(r=>IslandFriends.options[r.id].includes(key));
        const el=row(outings[key][3],p.name+' · '+(book.heard(key)?sites[key].shortName:'Cerita baru'),()=>tale(key),book.heard(key));
        el.dataset.tale=key;nodes.push(el);
      }
      nodes.push(button('friend-link','Kembali ke teman',hub));
      show('Dhika','Cerita Dhika',nodes);
    }
    function tale(key){
      let heading,body,link;
      if(key==='island'){
        heading='Kenapa membuat pulau?';link='coffee';
        body='Aku suka membuat aplikasi dan bermain dengan dunia 3D. Di sini aku bisa mengajakmu menyeduh kopi, menemui Jingga, lalu melihat aplikasi yang pernah kukerjakan.';
      }else if(key==='work'){
        heading='Apa yang kamu kerjakan?';link='map';
        body='Aku mengembangkan aplikasi iOS. Saat ini aku dan tim masih mengembangkan Reloc, aplikasi untuk membandingkan calon tempat tinggal. Mau mencoba petanya?';
      }else{
        if(!book.hear(key))return;
        save();[,,,heading,body,link]=outings[key];
      }
      const story=make('article','home-letter friend-tale');
      story.append(make('p','',body),make('strong','','Dhika'));
      const follow=button('primary',({beach:'Ke pantai',boat:'Naik perahu',coffee:'Kopi bersama Dhika',map:'Coba peta Reloc'})[link]||'Buka karya',()=>travel(link));
      follow.id='tale-go';
      const actions=make('div','dlg-actions');
      actions.append(follow,button('soft','Kembali ke cerita',tales));
      show('Cerita Dhika',heading,[story,actions]);
    }
    return {hub,talk,tales,tale,jingga,reply:key=>outings[key][2]};
  }
  globalThis.IslandFriendsUI={create};
})();

;
// Capture the game framebuffer once. Keep the photograph free of text so that
// its original island time and caption can be printed in either language later.
(() => {
  'use strict';
  const {t,addMessages,setText,setAttribute,dialogSwitch}=globalThis.IslandI18n;
  const limit=5, maxLength=90000, jpeg='data:image/jpeg;base64,';
  addMessages({
    'Kartu pos':'Postcard','Album kartu pos':'Postcard album','Kartu pos tersimpan':'Postcard saved',
    'Kembali ke album':'Back to album','Kembali ke pratinjau':'Back to preview',
    'Simpan di album':'Save to album','Unduh JPG':'Download JPG','Hapus foto':'Delete photo',
    'Hapus foto ini?':'Delete this photo?','Batalkan':'Cancel',
    'Foto ini akan dihapus dari album di browser ini.':'This removes the photo from this browser’s album.',
    'Album penuh. Unduh foto ini atau hapus satu foto dari album.':'Album full. Download this photo or delete one from your album.',
    'Belum ada kartu pos. Saat menjelajah, pilih kamera untuk memotret pemandangan.':'No postcards yet. Use the camera while you explore to capture a view.',
    'Foto belum tersimpan. Periksa ruang penyimpanan browser atau unduh foto ini.':'Photo not saved. Check your browser storage or download this photo.',
    'Foto belum terhapus. Periksa izin penyimpanan browser.':'Could not delete this photo. Check your browser storage permissions.',
    'Pemandangan belum bisa dipotret. Kembali ke permainan dan coba lagi.':'Could not capture this view. Return to the game and try again.',
    'Foto tidak bisa dibuka.':'Unable to open this photo.',
    'Pajang di rumah':'Hang at home','Dipajang di rumah':'On display at home',
    'Foto belum dipajang. Periksa izin penyimpanan browser.':'Photo not displayed. Check your browser storage permissions.',
    'Gagal mengunduh. Coba lagi.':'Could not download this postcard. Try again.',
    'Hari ke-{0}':'Day {0}','Bersama {0}':'With {0}',
    'Kartu pos dari {0}':'Postcard from {0}','{0} dari {1} foto di browser ini':'{0} of {1} photos in this browser'
  });

  function validImage(image){
    if(typeof image!=='string'||image.length>maxLength||!image.startsWith(jpeg+'/9j/'))return false;
    try{
      const bytes=atob(image.slice(jpeg.length));
      if(!bytes.endsWith('\xff\xd9'))return false;
      // Read the browser encoder's frame dimensions before decoding the
      // image into the album or the 3D frame. Skip EXIF and colour tables.
      const word=i=>bytes.charCodeAt(i)*256+bytes.charCodeAt(i+1);
      let at=2;
      while(at+10<bytes.length&&bytes.charCodeAt(at)===255){
        const marker=bytes.charCodeAt(at+1),length=word(at+2);
        if(length<2||at+length+2>bytes.length)return false;
        if(marker===0xc0||marker===0xc2){
          const h=word(at+5),w=word(at+7);
          return length>=11&&w>0&&w<=1080&&w*3===h*4&&bytes.includes('\xff\xda',at+length+2);
        }
        at+=2+length;
      }
      return false;
    }catch{return false}
  }
  function validLabel(v){
    return typeof v==='string'&&v.length<=60&&!/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(v);
  }
  function restore(saved){
    const photos=[];
    if(Array.isArray(saved))for(const photo of saved){
      if(photos.length>=limit)break;
      if(!photo)continue;
      const {image,person,place,hour,weather,day}=photo;
      if(!validLabel(person)||!validLabel(place)||!place.trim()||!validLabel(weather)||!weather.trim())continue;
      if(!Number.isFinite(hour)||hour<0||hour>=24||!Number.isSafeInteger(day)||day<1)continue;
      if(validImage(image)){
        const restored={image,person,place,hour,weather,day};
        if(typeof photo.id==='string'&&/^\d{1,16}-\d{1,12}$/.test(photo.id))restored.id=photo.id;
        photos.push(restored);
      }
    }
    return photos;
  }
  function capture(canvas,paint){
    const still=document.createElement('canvas'),ctx=still.getContext('2d',{alpha:false});
    paint();
    if(!ctx||!canvas.width||!canvas.height)throw Error('No frame');
    // The album and the frame in the player's home both use a 4:3 print.
    const unit=Math.min(canvas.width/4,canvas.height/3);
    const size=Math.max(1,Math.min(270,Math.round(unit)));
    still.width=4*size;still.height=3*size;
    ctx.drawImage(canvas,(canvas.width-4*unit)/2,(canvas.height-3*unit)/2,4*unit,3*unit,0,0,still.width,still.height);
    // Slow devices do no continuous readback. A particularly busy scene
    // gets a smaller print, never an unbounded entry in the player's save.
    let frame=still;
    for(const quality of [.88,.76,.68,.62,.56]){
      const image=frame.toDataURL('image/jpeg',quality);
      if(validImage(image))return image;
      const small=document.createElement('canvas');
      const next=Math.max(1,Math.round(frame.width*.2));
      small.width=next*4;small.height=next*3;
      small.getContext('2d').drawImage(frame,0,0,small.width,small.height);
      frame=small;
    }
    throw Error('Unable to encode photograph');
  }

  const withPerson=p=>p.person?'Bersama '+p.person:'';
  const reading=p=>'Hari ke-'+p.day+' · '+IslandLife.timeText(p.hour)+' · '+p.weather;
  // A small hand-stamped sun and sea, like the pin on the visitor’s hat.
  function postmark(ctx,x,y,size){
    ctx.save();ctx.translate(x,y);ctx.scale(size/100,size/100);
    ctx.strokeStyle='#a33d28';ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(0,0,45,0,2*Math.PI);ctx.stroke();
    ctx.beginPath();ctx.arc(0,-6,17,Math.PI,2*Math.PI);ctx.stroke();
    for(const h of [-2,9,20]){
      ctx.beginPath();ctx.moveTo(-26,h);
      ctx.bezierCurveTo(-6,h-11,6,h+11,26,h);ctx.stroke();
    }
    ctx.restore();
  }
  function download(photo,img){
    const paper=document.createElement('canvas');
    const width=1120,height=Math.round((width-64)*img.naturalHeight/img.naturalWidth);
    if(!height||height>4096)throw Error('Invalid dimensions');
    paper.width=width;paper.height=height+221;
    const ctx=paper.getContext('2d',{alpha:false});
    ctx.fillStyle='#faf7e9';ctx.fillRect(0,0,width,paper.height);
    ctx.drawImage(img,32,32,width-64,height);
    ctx.fillStyle='#122c28';ctx.font='54px Georgia, serif';
    ctx.fillText(t(photo.place),36,height+104,660);
    ctx.font='italic 35px Georgia, serif';
    ctx.fillText('Pulau Karya',738,height+101,204);
    ctx.fillStyle='#36574b';ctx.font='28px system-ui, sans-serif';
    ctx.fillText([withPerson(photo),reading(photo)].filter(Boolean).map(t).join('  ·  '),38,height+163,901);
    postmark(ctx,1020,height+127,126);
    const link=document.createElement('a');
    link.href=paper.toDataURL('image/jpeg',.93);
    if(!link.href.startsWith(jpeg))throw Error('Export failed');
    link.download='pulau-karya-'+photo.day+'-'+IslandLife.timeText(photo.hour).replace(':','')+'.jpg';
    link.click();
  }

  function create({canvas,make,button,icon,pause,resume,paint,save,photos,onSaved,displayed}){
    const dialog=make('dialog'),head=make('header','post-head'),title=make('h2');
    const content=make('div','post-body'),status=make('p','post-status');
    const close=button('post-close',null,()=>dialog.close());
    dialog.id='postcard-dialog';dialog.setAttribute('aria-labelledby','postcard-title');
    title.id='postcard-title';title.tabIndex=-1;
    close.id='postcard-close';setAttribute(close,'aria-label','Tutup');close.append(icon('x'));
    status.setAttribute('role','status');
    head.append(title,dialogSwitch(),close);
    dialog.append(head,content,status);document.body.append(dialog);
    let draft=null,trigger=null;
    dialog.addEventListener('close',()=>{
      if(dialog.open)return;
      draft=null;content.replaceChildren();
      if(trigger?.isConnected)trigger.focus({preventScroll:true});
      trigger=null;resume();
    });
    function enter(){
      trigger=document.activeElement;
      pause();
    }
    function show(heading,...children){
      setText(title,heading);setText(status,'');
      content.replaceChildren(...children);
      if(!dialog.open)dialog.showModal();
      dialog.scrollTop=0;title.focus({preventScroll:true});
    }
    function action(id,cls,label,handler){
      const b=button(cls,label,handler);b.id='postcard-'+id;return b;
    }
    function albumButton(label='Album kartu pos'){
      return action('album','post-link',label,album);
    }
    function count(){return photos.length+' dari '+limit+' foto di browser ini'}
    function commit(op,next,message){
      const previous=photos.slice();
      photos.splice(0,photos.length,...next);
      try{if(save(op)!==false)return true}catch{}
      photos.splice(0,photos.length,...previous);
      setText(status,message);return false;
    }
    function store(){
      if(!draft||photos.length>=limit)return;
      if(commit('store',[...photos,draft],'Foto belum tersimpan. Periksa ruang penyimpanan browser atau unduh foto ini.')){
        const saved=draft;draft=null;detail(saved,true);onSaved?.(saved);
      }
    }
    function hang(photo){
      if(!photos.includes(photo))return;
      if(commit('hang',[...photos.filter(p=>p!==photo),photo],'Foto belum dipajang. Periksa izin penyimpanan browser.')){
        detail(photo);
      }
    }
    function remove(photo){
      if(!photos.includes(photo))return;
      if(commit('delete',photos.filter(p=>p!==photo),'Foto belum terhapus. Periksa izin penyimpanan browser.'))album();
    }
    function detail(photo,saved=false,confirm=false){
      const pending=photo===draft;
      const card=make('figure','post-print'),img=make('img'),caption=make('figcaption');
      const words=make('div','post-words'),stamp=make('canvas','post-stamp');
      stamp.width=stamp.height=140;stamp.setAttribute('aria-hidden','true');
      postmark(stamp.getContext('2d'),70,70,132);
      words.append(make('strong','',photo.place));
      if(photo.person)words.append(make('span','',withPerson(photo)));
      words.append(make('small','',reading(photo)));
      caption.append(words,stamp);card.append(img,caption);
      const tools=make('div','post-tools');
      const note=make('p','post-note',count());
      const titleText=confirm?'Hapus foto ini?':saved?'Kartu pos tersimpan':'Kartu pos';
      const file=action('download',pending?'soft':'primary','Unduh JPG',()=>{
        try{download(photo,img)}catch{setText(status,'Gagal mengunduh. Coba lagi.')}
      });
      file.disabled=true;
      img.onload=()=>{file.disabled=false};
      img.onerror=()=>{if(img.isConnected)setText(status,'Foto tidak bisa dibuka.')};
      setAttribute(img,'alt','Kartu pos dari '+photo.place);img.src=photo.image;
      if(confirm){
        setText(note,'Foto ini akan dihapus dari album di browser ini.');
        tools.append(action('cancel','soft','Batalkan',()=>detail(photo)),
          action('confirm','post-danger','Hapus foto',()=>remove(photo)));
      }else if(pending){
        if(photos.length<limit)tools.append(action('save','primary','Simpan di album',store));
        else setText(note,'Album penuh. Unduh foto ini atau hapus satu foto dari album.');
        tools.append(file,albumButton());
      }else{
        if(displayed(photo))setText(note,'Dipajang di rumah');
        else tools.append(action('hang','soft','Pajang di rumah',()=>hang(photo)));
        tools.append(file,albumButton('Kembali ke album'),action('delete','post-link post-remove','Hapus foto',()=>detail(photo,false,true)));
      }
      if(!confirm)tools.append(action('return','post-link','Kembali bermain',()=>dialog.close()));
      const options=make('div','post-options');
      options.append(note,tools);
      if(!confirm)options.append(make('p','post-note',IslandControlPanel.photoPrivacy));
      const body=make('div','post-detail');body.append(card,options);
      show(titleText,body);
    }
    function album(){
      if(!dialog.open)enter();
      const withPhotos=photos.length>0;
      const list=make('ol','post-list');
      for(const [i,p] of [...photos].reverse().entries()){
        const row=make('li'),thumb=button('post-thumb',null,()=>detail(p));
        thumb.dataset.postcard=i;
        const img=make('img'),words=make('span','post-words');
        img.alt='';img.src=p.image;img.loading='lazy';
        words.append(make('strong','',p.place));
        if(p.person)words.append(make('span','',withPerson(p)));
        words.append(make('small','',reading(p)));
        if(displayed(p))words.append(make('span','post-featured','Dipajang di rumah'));
        thumb.append(img,words);row.append(thumb);list.append(row);
      }
      const note=make('p','post-note',withPhotos?count():
        'Belum ada kartu pos. Saat menjelajah, pilih kamera untuk memotret pemandangan.');
      const back=draft?action('preview','primary','Kembali ke pratinjau',()=>detail(draft)):
        action('return','primary','Kembali bermain',()=>dialog.close());
      show('Album kartu pos',note,back,...(withPhotos?[list]:[]));
    }
    function open({person,place,hour,weather,day}){
      if(dialog.open)return;
      enter();
      try{
        const image=capture(canvas,paint);
        draft={image,person:person?.name||'',place,hour,weather,day};
        detail(draft);
      }catch{
        draft=null;
        show('Kartu pos',make('p','post-note','Pemandangan belum bisa dipotret. Kembali ke permainan dan coba lagi.'),
          action('return','primary','Kembali bermain',()=>dialog.close()),albumButton());
      }
    }
    return {open,album,busy:()=>dialog.open};
  }
  globalThis.IslandPostcard={create,restore,limit,postmark};
})();

;
// A contact sheet of the player's actual prints. No second copy in either store.
(function(root){
  'use strict';
  const width=1200,margin=56,gutter=18,inside=width-2*margin;
  function layout(ratios){
    if(!ratios.length||ratios.length>3||ratios.some(r=>!Number.isFinite(r)||r<=0))
      throw Error('Invalid print dimensions');
    // Justified rows preserve the whole frame, including portrait dives.
    // Try each natural row break and keep the spread nearest a square.
    const rows=parts=>{
      let y=182;
      const boxes=[];
      for(const row of parts){
        const gap=gutter*(row.length-1),sum=row.reduce((a,b)=>a+b,0);
        const h=Math.min(1360,(inside-gap)/sum);
        let x=(width-(h*sum+gap))/2;
        for(const ratio of row){
          const w=ratio*h;
          boxes.push({x,y,w,h});x+=w+gutter;
        }
        y+=h+gutter;
      }
      return {width,height:Math.ceil(y+126+ratios.length*48),boxes};
    };
    let best=rows([ratios]);
    for(let i=1;i<ratios.length;i++){
      const candidate=rows([ratios.slice(0,i),ratios.slice(i)]);
      if(candidate.height<=2048&&Math.abs(candidate.height-1450)<Math.abs(best.height-1450))best=candidate;
    }
    return best;
  }
  if(typeof module==='object'&&module.exports){module.exports={layout};return}

  const {t,addMessages}=root.IslandI18n;
  addMessages({
    'Lembar perjalanan':'Travel print',
    'Buat lembar perjalanan':'Make a travel print',
    'Ganti foto pertama':'Change first photo',
    'Menyiapkan foto…':'Preparing photos…',
    'Satu JPG dari foto di dindingmu. Foto asli tetap di album.':'One JPG of your wall photos. The originals stay in your albums.',
    'Ada foto yang belum bisa dibuka. Coba lagi atau ganti foto di dinding.':'A photo could not be opened. Try again or replace it on the wall.',
    'Catatan perjalanan':'Travel journal'
  });
  function draw(items){
    const {width,height,boxes}=layout(items.map(({image})=>image.naturalWidth/image.naturalHeight));
    const paper=document.createElement('canvas');
    paper.width=width;paper.height=height;
    const c=paper.getContext('2d',{alpha:false});
    if(!c)throw Error('Canvas unavailable');
    c.fillStyle='#faf7e9';c.fillRect(0,0,width,height);
    const ink='#142f29',rust='#973f20',mono='ui-monospace,Menlo,monospace';
    function line(y){
      c.fillStyle=ink;c.fillRect(margin,y,inside,2);
    }
    c.fillStyle=ink;c.font='86px Georgia,serif';c.fillText('Pulau Karya',margin,116);
    c.fillStyle=rust;c.font='bold 24px '+mono;
    c.textAlign='right';c.fillText(t('Catatan perjalanan').toUpperCase(),width-200,103);
    root.IslandPostcard.postmark(c,width-116,89,122);
    c.textAlign='left';line(156);
    for(const [i,{x,y,w,h}] of boxes.entries()){
      c.drawImage(items[i].image,x,y,w,h);
      c.fillStyle='#faf7e9';c.fillRect(x,y,60,42);
      c.fillStyle=ink;c.font='bold 25px '+mono;c.fillText('0'+(i+1),x+10,y+29);
    }
    const start=height-92-items.length*48;
    for(const [i,entry] of items.entries()){
      const y=start+48*i+24;
      c.fillStyle=rust;c.font='bold 25px '+mono;c.fillText('0'+(i+1),margin,y);
      c.fillStyle=ink;c.font='31px Georgia,serif';
      c.fillText(t(entry.caption),margin+74,y,inside-78);
    }
    line(height-86);
    c.fillStyle=ink;c.font='24px '+mono;c.fillText('dhikasat.github.io',margin,height-36);
    c.textAlign='right';c.font='italic 30px Georgia,serif';c.fillText('Andhika Satria',width-margin,height-36);
    return paper;
  }
  async function render(items){
    const loaded=await Promise.all(items.map(async item=>{
      const image=new Image();
      image.src=item.src;
      await image.decode();
      return {image,caption:item.caption};
    }));
    const canvas=draw(loaded);
    try{
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.94));
      if(!blob||blob.type!=='image/jpeg')throw Error('JPEG unavailable');
      return blob;
    }finally{canvas.width=canvas.height=0}
  }
  root.IslandTravelPrint={render};
})(globalThis);

;
// The house stores three references in the passport, never a second JPEG.
// The photo surfaces match the paper in work/arrival/home.py in metres.
(function(root){
  'use strict';
  const slots=[
    {id:'Album',label:'Meja tulis',x:0,y:2.04,z:-1.67,w:.96,h:.72},
    {id:'PrintUpper',label:'Kiri atas',x:-1.343,y:2.274,z:-1.741,w:.368,h:.510},
    {id:'PrintLower',label:'Kiri bawah',x:-1.343,y:1.634,z:-1.741,w:.462,h:.3465}
  ];
  function fit({w,h},ratio){
    return ratio>w/h?[w,w/ratio]:[h*ratio,h];
  }
  function wall(saved,photos,portraits){
    const frames=[null,null,null];
    // Only a print from a previous visit can be waiting for the first database read.
    const pending=new Set();
    let sea=null;
    function tagCards(){
      const ids=new Set();
      for(const photo of photos){
        if(typeof photo.id!=='string'||!/^\d{1,16}-\d{1,12}$/.test(photo.id)||ids.has(photo.id)){
          photo.id=Date.now()+'-'+Math.floor(Math.random()*1e10);
        }
        ids.add(photo.id);
      }
    }
    function lookup(key){
      if(!key)return null;
      const [type,id]=key.split(':');
      if(type==='card')return photos.find(p=>p.id===id);
      // Jingga's three numbered stops are append-only in the Safari album.
      if(type==='cat'&&portraits[id])return {image:portraits[id]};
      if(type==='sea')return sea?.photos.find(p=>p.id===id);
    }
    function reconcile(sources){
      if(sources)sea=sources;
      tagCards();
      if(sea?.online)pending.clear();
      for(const [i,key] of frames.entries()){
        if(key&&!lookup(key)&&!pending.has(key))frames[i]=null;
      }
    }
    function move(from,to){
      if(!slots[from]||!slots[to]||!frames[from])return;
      [frames[to],frames[from]]=[frames[from],frames[to]];
    }
    function pin(index,key){
      if(!slots[index]||key!==null&&!lookup(key))return;
      const other=frames.indexOf(key);
      if(key&&other!==-1)move(other,index);
      else frames[index]=key;
    }
    function snapshot(){
      return frames.map(key=>{
        if(!key?.startsWith('sea:')||pending.has(key))return key;
        const shot=lookup(key);
        return shot&&!sea.temporary.has(shot)?key:null;
      });
    }
    tagCards();
    if(Array.isArray(saved)){
      for(const [i,key] of saved.slice(0,slots.length).entries()){
        if(typeof key==='string'&&/^(?:cat:[012]|(?:card|sea):\d{1,16}-\d{1,12})$/.test(key)&&!frames.includes(key))frames[i]=key;
      }
      for(const key of frames)if(key?.startsWith('sea:'))pending.add(key);
    }else if(photos.length)frames[0]='card:'+photos.at(-1).id;
    reconcile();
    return {frames,reconcile,lookup,move,pin,snapshot};
  }
  if(typeof module==='object'&&module.exports){module.exports={wall,slots,fit};return}
  const {setText:text,setAttribute:label,dialogSwitch,addMessages}=root.IslandI18n;
  addMessages({
    'Dinding foto':'Photo wall','Atur dinding foto':'Arrange photo wall','Meja tulis':'Writing desk',
    'Kiri atas':'Upper left','Kiri bawah':'Lower left','Pilih foto':'Choose a photo',
    'Pilih bingkai':'Choose a frame','Bingkai kosong':'Empty frame','Pindah':'Move',
    'Tukar dengan':'Swap with','Pindah ke':'Move to','Lepas foto':'Take down',
    'Ganti foto':'Replace photo','Perbesar foto':'Enlarge photo','Kembali ke dinding':'Back to wall',
    'Ketuk bingkai untuk memajang atau melihat foto.':'Select a frame to hang or view a photo.',
    'Ambil kartu pos, potret Jingga, atau bawa pulang foto dari laut.':'Take a postcard, photograph Jingga, or bring a photo back from a dive.',
    'Memuat foto…':'Loading photos…','Foto tidak tersedia':'Photo unavailable',
    'Album selam belum bisa dibuka.':'The dive album is unavailable.',
    'Foto selam belum bisa disertakan. Buka kembali dinding setelah album tersedia.':'Dive photos could not be included. Reopen the wall when the album is available.',
    'Hanya sesi ini':'This session only','Pajangan berubah untuk sesi ini saja.':'Wall updated for this session only.',
    'Foto dilepas. Foto asli tetap ada di album.':'Taken down. The original is still in your album.',
    'Foto dipindahkan.':'Photo moved.','Foto dipajang.':'Photo hung.',
    'Foto ditukar.':'Photos swapped.','Kembali ke bingkai':'Back to frame',
    'Sudah di dinding':'Already on the wall',
    'Pilih foto yang sudah dipajang untuk menukar tempat.':'Select a photo already on the wall to swap places.'
  });

  function create({saved,photos,hunt,stops,album,make,button,icon,save,temporary,render,pause,resume}){
    const model=wall(saved,photos,hunt.album);
    const {frames,lookup}=model;
    let managed=Array.isArray(saved),sea=null,trigger=null,visit=0;
    const dialog=make('dialog'),head=make('header','post-head'),title=make('h2');
    dialog.id='home-gallery';title.id='wall-title';title.tabIndex=-1;
    dialog.setAttribute('aria-labelledby',title.id);
    const close=button('post-close',null,()=>dialog.close());
    close.id='wall-close';label(close,'aria-label','Tutup');close.append(icon('x'));
    const status=make('p','wall-note'),body=make('div','wall-body');
    status.setAttribute('role','status');
    head.append(title,dialogSwitch(),close);dialog.append(head,status,body);
    document.body.append(dialog);
    const urls=new Map();
    const sources=()=>frames.map(key=>lookup(key)?.image||null);
    const refresh=()=>render(sources());
    function commitCards(op){
      const before=frames.slice(),manual=managed;
      model.reconcile();
      if(op==='hang'||op==='store'&&!managed)model.pin(0,'card:'+photos.at(-1).id);
      if(op!=='store')managed=true;
      if(save()){refresh();return true}
      frames.splice(0,3,...before);managed=manual;return false;
    }
    function release(){
      for(const url of urls.values())URL.revokeObjectURL(url);
      urls.clear();
    }
    function load(data){
      const before=frames.slice();
      sea=data;model.reconcile(sea);
      if(before.some((key,i)=>key!==frames[i]))save();
      refresh();
    }
    // Avoid opening IndexedDB on a cold visit or the direct portfolio path.
    if(frames.some(key=>key?.startsWith('sea:')))album.sources().then(load);
    album.watch(()=>album.sources().then(data=>{
      load(data);
      if(dialog.open)overview();
    }));
    dialog.addEventListener('close',()=>{
      if(dialog.open)return;
      ++visit;discardPrint();body.replaceChildren();release();
      if(trigger?.isConnected)trigger.focus({preventScroll:true});
      trigger=null;resume();
    });
    let printJob=0,printURL=null,redraw=null;
    function discardPrint(){
      ++printJob;redraw=null;
      if(printURL)URL.revokeObjectURL(printURL);
      printURL=null;
    }
    root.addEventListener('island-languagechange',()=>redraw?.());
    function page(name,...children){
      discardPrint();
      text(title,name);text(status,'');body.replaceChildren(...children);
      dialog.scrollTop=0;title.focus({preventScroll:true});
    }
    function action(id,name,fn,cls='wall-action'){
      const b=button(cls,name,fn);b.id='wall-'+id;return b;
    }
    function description(key){
      const photo=lookup(key);
      if(!photo)return key?'Foto tidak tersedia':'Bingkai kosong';
      if(key.startsWith('card:'))return [photo.place,photo.person,'Hari ke-'+photo.day,IslandLife.timeText(photo.hour)].filter(Boolean).join(' · ');
      if(key.startsWith('cat:'))return 'Jingga · '+stops[Number(key.slice(4))].title;
      return [IslandReefAlbum.names[photo.kind],IslandReefAlbum.sites[photo.site],
        photo.depth==null?'':photo.depth.toFixed(1)+' m',photo.night?'Malam':'Siang'].filter(Boolean).join(' · ');
    }
    function src(key){
      const image=lookup(key)?.image;
      if(!image||typeof image==='string')return image;
      if(!urls.has(image))urls.set(image,URL.createObjectURL(image));
      return urls.get(image);
    }
    function caption(el,key){
      const p=lookup(key);
      const line=make('span','wall-caption');
      for(const value of description(key).split(' · ')){
        if(line.childElementCount)line.append(' · ');
        line.append(make('span','',value));
      }
      el.append(line);
      if(p&&(sea?.temporary.has(p)||!key.startsWith('sea:')&&temporary()))el.append(make('small','wall-temp','Hanya sesi ini'));
    }
    function photo(key,large=false){
      const img=make('img');
      label(img,'alt',large?description(key):'');
      img.onerror=()=>{if(img.isConnected)img.replaceWith(make('span','wall-temp','Foto tidak tersedia'))};
      img.src=src(key);return img;
    }
    function tools(...actions){
      const area=make('div','wall-tools');area.append(...actions);return area;
    }
    function travelPrint(){
      const items=frames.filter(key=>lookup(key)?.image).map(key=>({src:src(key),caption:description(key)}));
      if(!items.length)return;
      const sheet=make('div','print-sheet'),preview=make('img','print-preview');
      const index=make('ol','print-index'),controls=make('div','print-actions');
      preview.alt='';preview.hidden=true;
      index.id='print-photos';
      const download=make('a','wall-action','Unduh JPG');
      download.id='print-download';
      const rotate=button('wall-action','Ganti foto pertama',()=>{
        items.push(items.shift());redraw();
      });
      rotate.id='print-next';
      const back=action('back','Kembali ke dinding',()=>{
        overview();dialog.querySelector('#wall-print')?.focus();
      });
      const retry=action('print-retry','Coba lagi',()=>{title.focus();redraw()});
      const missingDive=frames.some(key=>key?.startsWith('sea:')&&!lookup(key)?.image);
      const intro=missingDive?'Foto selam belum bisa disertakan. Buka kembali dinding setelah album tersedia.'
        :'Satu JPG dari foto di dindingmu. Foto asli tetap di album.';
      controls.append(make('p','wall-intro',intro),index,download,retry);
      if(items.length>1)controls.append(rotate);
      controls.append(back);
      sheet.append(preview,controls);
      page('Lembar perjalanan',sheet);
      redraw=async()=>{
        const job=++printJob;
        retry.hidden=preview.hidden=download.hidden=true;
        preview.removeAttribute('src');download.removeAttribute('href');
        if(printURL)URL.revokeObjectURL(printURL);
        printURL=null;
        text(status,'Menyiapkan foto…');
        index.replaceChildren(...items.map(item=>make('li','',item.caption)));
        try{
          const jpg=await root.IslandTravelPrint.render(items);
          if(job!==printJob||!dialog.open)return;
          printURL=URL.createObjectURL(jpg);
          preview.src=download.href=printURL;
          download.download='pulau-karya-'+items.length+'-'+root.IslandI18n.language+'.jpg';
          preview.hidden=download.hidden=false;
          text(status,'');
        }catch{
          if(job!==printJob||!dialog.open)return;
          retry.hidden=false;
          text(status,'Ada foto yang belum bisa dibuka. Coba lagi atau ganti foto di dinding.');
        }
      };
      redraw();
    }
    function overview(){
      release();
      const layout=make('div','wall-layout');
      for(const [i,slot] of slots.entries()){
        const key=frames[i],b=action('slot-'+i,null,()=>key?detail(i):pick(i),'wall-slot');
        const mount=make('span','wall-mount');
        if(lookup(key))mount.append(photo(key));
        else{mount.textContent='+';mount.setAttribute('aria-hidden','true')}
        b.append(mount,make('strong','',slot.label));caption(b,key);layout.append(b);
      }
      const intro=make('div','wall-heading');
      intro.append(make('p','wall-intro','Ketuk bingkai untuk memajang atau melihat foto.'));
      if(frames.some(key=>lookup(key)?.image))intro.append(action('print','Buat lembar perjalanan',travelPrint));
      page('Dinding foto',intro,layout);
      if(!sea?.online)body.append(make('p','wall-temp','Album selam belum bisa dibuka.'));
    }
    function update(index,notice){
      managed=true;const ok=save();refresh();
      overview();dialog.querySelector('#wall-slot-'+index).focus();
      text(status,ok?notice:'Pajangan berubah untuk sesi ini saja.');
    }
    function move(i){
      const options=make('div','wall-list');
      for(const [j,slot] of slots.entries()){
        if(i===j)continue;
        const swap=!!frames[j];
        const b=action('to-'+j,null,()=>{
          model.move(i,j);update(j,swap?'Foto ditukar.':'Foto dipindahkan.');
        },'wall-slot');
        b.append(make('strong','',(swap?'Tukar dengan':'Pindah ke')+' · '+slot.label));
        if(lookup(frames[j]))b.append(photo(frames[j]));
        caption(b,frames[j]);options.append(b);
      }
      page('Pilih bingkai',options,tools(action('back','Batalkan',()=>detail(i))));
    }
    function pick(i){
      const list=make('div','wall-list');
      const keys=[...photos.slice().reverse().map(p=>'card:'+p.id),...hunt.album.map((_,j)=>'cat:'+j),
        ...sea.photos.map(p=>'sea:'+p.id)];
      for(const key of keys){
        if(!lookup(key)||key===frames[i])continue;
        const swap=frames.includes(key);
        const b=button('wall-slot',null,()=>{
          const changed=swap?frames[i]?'Foto ditukar.':'Foto dipindahkan.':'Foto dipajang.';
          model.pin(i,key);update(i,changed);
        });
        b.dataset.wallPhoto=key;
        const thumb=photo(key);thumb.loading='lazy';thumb.decoding='async';b.append(thumb);
        b.append(make('strong','',key.startsWith('cat:')?'Jingga':key.startsWith('card:')?'Kartu pos':'Foto selam'));
        caption(b,key);
        if(swap)b.append(make('small','','Sudah di dinding'));
        list.append(b);
      }
      page('Pilih foto',make('p','wall-intro',list.childElementCount?'Pilih foto yang sudah dipajang untuk menukar tempat.':
        'Ambil kartu pos, potret Jingga, atau bawa pulang foto dari laut.'),list,tools(action('back','Kembali ke dinding',overview)));
    }
    function file(key){
      const a=make('a','wall-action','Unduh JPG');
      a.href=src(key);a.id='wall-download';a.download='pulau-karya-'+key.replace(':','-')+'.jpg';
      return a;
    }
    function detail(i,large=false){
      const key=frames[i],row=make('div',large?'wall-large':'wall-detail');
      const options=tools();
      if(lookup(key)){
        const figure=make('figure'),line=make('figcaption');
        caption(line,key);figure.append(photo(key,true),line);row.append(figure);
        options.append(action('zoom',large?'Kembali ke bingkai':'Perbesar foto',()=>detail(i,!large)),file(key));
      }
      if(!large){
        options.append(action('replace','Ganti foto',()=>pick(i)),action('move','Pindah',()=>move(i)),
          action('remove','Lepas foto',()=>{model.pin(i,null);update(i,'Foto dilepas. Foto asli tetap ada di album.')}));
      }
      options.append(action('back','Kembali ke dinding',overview));
      row.append(options);
      page(slots[i].label,row);
    }
    async function open(index,origin){
      if(dialog.open)return;
      const token=++visit;
      trigger=origin?.isConnected?origin:document.activeElement;pause();
      dialog.showModal();page('Dinding foto',make('p','','Memuat foto…'));
      load(await album.sources());
      if(!dialog.open||token!==visit)return;
      if(Number.isInteger(index)&&frames[index])detail(index);
      else overview();
    }
    return {open,commitCards,refresh,
      snapshot:()=>managed?model.snapshot():undefined,
      displayed:p=>frames.includes('card:'+p.id),
      framed:()=>photos.find(p=>frames.includes('card:'+p.id)),
      busy:()=>dialog.open,
      click(id){
        const index=slots.findIndex(s=>s.id===id);
        if(index<0||!managed&&index===0)return false;
        open(index);return true;
      }
    };
  }
  root.IslandHomeGallery={create,slots,fit};
})(globalThis);

;
// The journal stores topic IDs, never translated text or another copy of a photo.
(function(root){
  'use strict';
  const notes={
    drippy:[
      ['Saat kedua tangan sibuk','Both hands busy'],
      ['Coba pegang ketel dan lihat aliran airnya. Kapan sempat melirik ponsel? Itu gunanya getaran di Drippy. Aku bisa tetap memperhatikan kopi.','Hold the kettle and watch the stream. When would you look at your phone? That’s where Drippy’s haptics come in. I can keep my eyes on the coffee.']],
    reloc:[
      ['Seberang jalan','Across the street'],
      ['Bayangkan rumahmu tepat di tepi area pilihan. Kalau arsirannya menyeberang jalan sedikit saja, rumah di sebelah bisa ikut tertandai. Itu batas yang kuperiksa di Reloc.','Imagine living at the edge of the area you picked. If the shading slips across the street, it could mark the house next door. That’s the boundary I tested in Reloc.']],
    'reloc-web':[
      ['Mencari jalan masuk','Finding a way in'],
      ['Kalau kamu datang dari tautan teman, mungkin kamu ingin tahu siapa yang mengerjakan Reloc. Di situs tim kami, kamu bisa mengikuti tautan ke halaman tim. Di sana ada namaku juga.','If a friend sent you the Reloc link, you might wonder who made it. Follow the link to our team page. You’ll find my name there too.']],
    omni:[
      ['Sebelum membuka laptop','Before opening the laptop'],
      ['Kalau mau naik gunung sore nanti, aku ingin tahu berapa lama aku bisa bekerja pagi ini. Di OmniFlow, tugas dan jadwal dari kalender bisa kulihat bersamaan.','If I’m going hiking this afternoon, I want to know how much time I have to work this morning. OmniFlow puts my tasks and calendar events in the same view.']],
    aether:[
      ['Nyaris kena','A close call'],
      ['Di Aether Drift, coba bedakan getaran saat pesawat melaju dan saat nyaris tertabrak. Aku suka bagian ini dari membuat game. Satu gerakan kecil bisa terasa sampai ke tangan.','In Aether Drift, feel how flying and a near miss produce different vibrations. That’s something I love about making games. A small movement on screen can reach your hand.']],
    salary:[
      ['Dua batang yang bertukar tempat','Two bars trade places'],
      ['Di dasbor gaji, ikuti perusahaan menengah dan besar dari 2021 ke 2022. Lihat kapan urutannya berubah? Itu ceritanya di sampel kami. Coba bandingkan lagi dengan 2023.','On the salary dashboard, follow medium and large companies from 2021 to 2022. See when they switch places? That’s what happened in our sample. Take another look at 2023.']],
    jingga:[
      ['Kedipan Jingga','Jingga’s slow blink'],
      ['Tadi aku lihat kamu meniru Jingga. Dia paling lama diam kalau aku ikut diam. Kadang aku sengaja menutup laptop sebentar dan duduk di dekatnya.','I saw you copying Jingga earlier. He stays still longest when I do too. Sometimes I close the laptop for a while and sit beside him.']]
  };
  const cues=Object.freeze(['paw','tilt','blink']);
  function sequence(random=Math.random){
    const pattern=[...cues];
    for(let i=pattern.length-1;i>0;i--){
      const j=Math.floor(random()*(i+1));
      [pattern[i],pattern[j]]=[pattern[j],pattern[i]];
    }
    return pattern;
  }
  function checkpoint(value){
    if(![2,3].includes(value?.level)||!Array.isArray(value.pattern)||value.pattern.length!==3||
       !cues.every(cue=>value.pattern.includes(cue)))return null;
    return {level:value.level,pattern:[...value.pattern]};
  }
  function create(data){
    const recent=[];
    if(Array.isArray(data?.recent)){
      for(const id of data.recent){
        if(typeof id==='string'&&Object.hasOwn(notes,id)&&!recent.includes(id))recent.push(id);
      }
    }
    let pending=checkpoint(data?.pending);
    function remember(id){
      if(recent[0]===id)return false;
      const index=recent.indexOf(id);
      if(index>=0)recent.splice(index,1);
      recent.unshift(id);
      return true;
    }
    function play(random){
      const level=pending?.level||1;
      const pattern=Object.freeze(pending?[...pending.pattern]:sequence(random));
      let index=0;
      function pick(cue){
        if(index>=level)return 'locked';
        if(cue!==pattern[index])return 'retry';
        if(++index<level)return 'match';
        if(level<pattern.length){
          pending={level:level+1,pattern};
          return 'next';
        }
        pending=null;
        remember('jingga');
        return 'finish';
      }
      return {level,pattern,moves:()=>pattern.slice(0,level),get index(){return index},pick};
    }
    return {play,played:()=>recent.includes('jingga'),has:id=>recent.includes(id),
      recent:()=>[...recent],snapshot:()=>({recent:[...recent],pending:checkpoint(pending)}),
      read:id=>typeof id==='string'&&id!=='jingga'&&Object.hasOwn(notes,id)&&remember(id)};
  }
  const api={create,sequence,cues,notes};
  if(typeof module==='object'&&module.exports){module.exports=api;return}
  for(const pairs of Object.values(notes))root.IslandI18n.addMessages(Object.fromEntries(pairs));
  root.IslandMoments=api;
})(globalThis);

;
// Copy Jingga in the world. Each round is untimed once the demonstration ends.
(function(root){
  'use strict';
  const {addMessages}=root.IslandI18n;
  addMessages({
    'Tiru Jingga':'Copy Jingga','Angkat kaki':'Raise a paw','Miringkan kepala':'Tilt your head',
    'Kedip pelan':'Slow blink','Perhatikan Jingga.':'Watch Jingga.',
    'Sekarang tirukan urutannya.':'Now copy the sequence.',
    'Coba lagi. Langkah yang benar tetap tersimpan.':'Try again. Your correct steps still count.',
    'Lanjut ronde':'Next round','Main lagi':'Play again','Lihat ulang':'Watch again',
    'Langkah berikutnya':'Next gesture','Petunjuk urutan':'Show sequence',
    'Kembali ke Jingga':'Back to Jingga','Ronde selesai!':'Round complete!',
    'Kalian sudah selesai.':'You finished together.',
    'Gerakan ditampilkan satu per satu. Pilih Langkah berikutnya saat siap.':'Gestures appear one at a time. Choose Next gesture when ready.',
    'Gerakan 3D belum tersedia. Gunakan petunjuk urutan untuk tetap bermain.':'The 3D view is unavailable. Use Show sequence to keep playing.',
    'Pilih gerakan yang sama, mulai dari awal urutan.':'Choose the same gestures, starting with the first.',
    'Gerakan cocok.':'That matches.','Ronde':'Round','Urutan':'Sequence'
  });
  const names={paw:'Angkat kaki',tilt:'Miringkan kepala',blink:'Kedip pelan'};
  const strength=u=>{const v=Math.min(1,Math.max(0,u));return v*v*(3-2*v)};
  function create({stage,panel,make,button,show,reduced,moments,save,paint,purr,back,note}){
    let active=null;
    function stop(){
      if(!active)return;
      const a=active;active=null;
      cancelAnimationFrame(a.frame);a.observer.disconnect();reduced.removeEventListener('change',a.onMotion);
      document.body.classList.remove('visitor-view','echo-view');
      for(const p of ['--scene-width','--scene-height'])stage.style.removeProperty(p);
    }
    function start(cat){
      const round=moments.play();
      const box=make('section','echo-game'),status=make('p','echo-status'),actions=make('div','echo-actions');
      status.id='echo-status';status.setAttribute('role','status');
      const sequence=make('ol','echo-sequence');sequence.id='echo-sequence';sequence.hidden=true;
      for(const cue of round.moves())sequence.append(make('li','',names[cue]));
      const choices=make('div','echo-choices');
      const demo=button('soft','Lihat ulang',()=>watch());
      demo.id='echo-playback';
      const hint=button('soft','Petunjuk urutan',()=>{sequence.hidden=!sequence.hidden;hint.setAttribute('aria-expanded',String(!sequence.hidden))});
      hint.id='echo-hint';hint.setAttribute('aria-expanded','false');hint.setAttribute('aria-controls',sequence.id);
      const step=button('primary','Langkah berikutnya',()=>advance());
      step.id='echo-step';
      const next=button('primary','Lanjut ronde',()=>{stop();start(cat)});
      next.id='echo-next';
      const again=button('primary','Main lagi',()=>{stop();start(cat)});
      again.id='echo-again';
      const exit=button('soft','Kembali ke Jingga',()=>{stop();back()});
      for(const cue of ['paw','tilt','blink']){
        const b=button('soft',names[cue],()=>pick(cue));b.dataset.gesture=cue;choices.append(b);
      }
      box.append(status,choices,step,sequence,actions);
      actions.append(demo,hint,next,again,exit);
      show('Jingga','Tiru Jingga',[box]);
      const a=active={frame:0,observer:null,phase:'watch',index:0,cat,start:0,elapsed:0};
      document.body.classList.add('visitor-view','echo-view');
      function resize(){
        if(active!==a)return;
        const r=panel.getBoundingClientRect(),wide=r.left>1;
        stage.style.setProperty('--scene-width',(wide?r.left:innerWidth)+'px');
        stage.style.setProperty('--scene-height',(wide?innerHeight:Math.max(1,r.top))+'px');
        if(reduced.matches)draw(a.cue||'',1,0);
      }
      function draw(cue,amount,time){
        if(active!==a)return;
        box.dataset.cue=cue;
        let ok=false;
        try{ok=paint(cat,cue,amount,time)}catch(e){console.warn('Jingga view unavailable',e)}
        if(!ok)sequence.hidden=false;
      }
      function layout(phase){
        a.phase=phase;box.dataset.phase=phase;box.dataset.round=round.level;
        choices.hidden=phase!=='guess';step.hidden=phase!=='watch'||!reduced.matches;
        demo.hidden=phase==='watch'||phase==='done';hint.hidden=phase==='done';
        next.hidden=phase!=='next';again.hidden=phase!=='done';
        status.textContent='';
        root.IslandI18n.setText(status,phase==='watch'?'Perhatikan Jingga.':phase==='guess'?'Sekarang tirukan urutannya.':phase==='done'?'Kalian sudah selesai.':'Ronde selesai!');
      }
      function guess(){
        cancelAnimationFrame(a.frame);a.cue='';draw('',0,0);layout('guess');
        if(panel.open)choices.querySelector('button')?.focus({preventScroll:true});
      }
      function advance(){
        if(a.phase!=='watch')return;
        a.index++;
        if(a.index>=round.level){guess();return}
        a.cue=round.moves()[a.index];draw(a.cue,1,0);
        root.IslandI18n.setText(status,names[a.cue]);
      }
      function watch(){
        cancelAnimationFrame(a.frame);a.index=0;layout('watch');
        if(reduced.matches){
          a.cue=round.moves()[0];draw(a.cue,1,0);
          root.IslandI18n.setText(status,names[a.cue]);return;
        }
        a.start=performance.now();
        function animateEcho(now){
          if(active!==a)return;
          const elapsed=(now-a.start)/1000,slot=1.65,i=Math.floor(elapsed/slot);
          if(i>=round.level){guess();return}
          const t=elapsed-i*slot;
          a.cue=round.moves()[i];
          const amount=strength(t/.42)*(1-strength((t-1.13)/.4));
          draw(a.cue,amount,elapsed);a.frame=requestAnimationFrame(animateEcho);
        }
        a.frame=requestAnimationFrame(animateEcho);
      }
      function pick(cue){
        if(a.phase!=='guess')return;
        const result=round.pick(cue);
        if(result==='retry'){root.IslandI18n.setText(status,'Coba lagi. Langkah yang benar tetap tersimpan.');return}
        if(result==='match'){root.IslandI18n.setText(status,'Gerakan cocok.');return}
        if(result==='next'||result==='finish'){
          save();purr();layout(result==='next'?'next':'done');
          (result==='next'?next:again).focus({preventScroll:true});
        }
      }
      a.onMotion=()=>{if(active===a&&a.phase==='watch')watch()};
      reduced.addEventListener('change',a.onMotion);
      a.observer=new ResizeObserver(resize);a.observer.observe(panel);a.observer.observe(document.documentElement);
      resize();watch();
    }
    return {start,stop};
  }
  root.IslandEcho={create};
})(globalThis);

;
// One settings sheet for walking, the beach and diving. The same native
// controls work with keyboard, touch and screen readers.
(function(root){
  'use strict';
  const prefs=root.IslandControls;
  const {setText:text,setAttribute:label,setLanguage,addMessages}=IslandI18n;
  const photoPrivacy='Game tidak mengunggah foto. Unduh salinannya sebelum menghapus data situs.';
  const storage='Kamera hanya memotret dunia game. Paspor dan album tersimpan di browser ini untuk situs ini. Setelah data situs dihapus, game tidak bisa memulihkannya.';
  const erase='Untuk menghapus semua foto dan progres, buka Paspor lalu pilih Mulai ulang ekspedisi.';
  addMessages({
    [photoPrivacy]:'The game never uploads photos. Download a copy before clearing site data.',
    [storage]:'The camera only captures the game world. Your passport and albums stay in this browser for this site. The game can’t recover them after you clear site data.',
    [erase]:'To erase all photos and progress, open your passport and choose Restart expedition.',
    'Foto dan privasi':'Photos and privacy',
    'Pengaturan permainan':'Game settings','Bantuan di laut':'Sea controls',
    'Gerakan':'Motion','Ikuti perangkat':'Use device setting','Kurangi gerakan':'Reduce motion',
    'Gerakan penuh':'Full motion','Detail grafis':'Graphics','Sesuaikan otomatis':'Adaptive',
    'Hemat daya':'Power saver','Detail tinggi':'High detail','Kecepatan kamera':'Camera speed',
    'Bahasa':'Language','Suara alam':'Nature sounds','Malam hari':'Nighttime',
    'Pulihkan pengaturan':'Reset settings','Pengaturan awal dipulihkan. Paspor tetap tersimpan.':'Default settings restored. Your passport is unchanged.',
    'Pengaturan hanya berlaku sampai tab ditutup.':'Settings will only last for this session.',
    'Bantuan selam':'Dive controls','Kembali menyelam':'Resume dive','Lanjut bermain':'Resume play',
    'Naik perlahan · tahan panah atas':'Ascend · hold the up arrow',
    'Turun · tahan panah bawah':'Descend · hold the down arrow',
    'Potret · ketuk kamera':'Take a photo · tap the camera',
    'Senter · ketuk lampu':'Dive light · tap the torch',
    'Jurnal satwa · ketuk buku':'Wildlife journal · tap the book',
    'Amati satwa atau periksa lokasi · ketuk Amati':'Observe wildlife or inspect a site · tap Observe',
    'Lepas panah untuk melayang. Seret layar untuk melihat sekeliling. Jika tidak ada satwa dalam bidikan, foto masuk ke Pemandangan.':'Release the arrow to hover. Drag to look around. If no animal is in focus, the photo goes under Scenery.',
    'Gerakkan stik atau gunakan WASD. Pilih aktivitas di bawah layar. Tombol kiri atas mengembalikanmu ke pulau.':'Move with the stick or WASD. Select an activity at the bottom. Use the top left button to return to the island.',
    'Tombol ? atau H membuka panduan ini.':'Use ? or H to reopen this guide.',
    'Atur tampilan dan suara':'Display and sound','Suara aktif setelah interaksi pertama.':'Sound starts after your first interaction.',
    'Mengatur ulang kontrol tidak menghapus Paspor atau foto.':'Resetting controls keeps your passport and photos.'
  });
  function setup({make,button,show,icon,trip,life,save,close,remember,directory}){
    const byId=id=>document.getElementById(id);
    function open(){
      const fields=make('div','pref-fields');
      const note=make('p','pref-note');note.setAttribute('role','status');
      function row(title,name,choices,fn){
        const line=make('label','pref-row'),caption=make('span','',title);
        const field=make(Array.isArray(choices)?'select':'input');
        if(Array.isArray(choices)){
          for(const [value,words] of choices){
            const item=make('option','',words);item.value=value;field.append(item);
          }
        }else field.type=choices;
        field.id='pref-'+name;
        field.addEventListener('change',()=>{fn(field.type==='checkbox'?field.checked:field.value);sync()});
        line.append(caption,field);fields.append(line);return field;
      }
      const lang=row('Bahasa','language',[['en','English'],['id','Bahasa Indonesia']],setLanguage);
      const sound=row('Suara alam','sound','checkbox',v=>prefs.set({sound:v}));
      const night=row('Malam hari','night','checkbox',()=>byId('time-toggle').click());
      const motion=row('Gerakan','motion',[['device','Ikuti perangkat'],['reduce','Kurangi gerakan'],['full','Gerakan penuh']],motion=>prefs.set({motion}));
      const quality=row('Detail grafis','quality',[['auto','Sesuaikan otomatis'],['lite','Hemat daya'],['fine','Detail tinggi']],quality=>prefs.set({quality}));
      const speed=row('Kecepatan kamera','turn','range',v=>prefs.set({turn:Number(v)}));
      Object.assign(speed,{min:'.5',max:'2',step:'.1'});
      const value=make('output');value.htmlFor.add(speed.id);
      speed.previousElementSibling.append(' ',value);
      const meter=()=>{value.value=Number(speed.value).toFixed(1)+'×';speed.setAttribute('aria-valuetext',value.value)};
      speed.addEventListener('input',meter);
      function sync(reset=false){
        const s=prefs.state;
        lang.value=IslandI18n.language;
        sound.checked=s.sound;sound.disabled=!(root.AudioContext||root.webkitAudioContext);
        night.checked=life.world.night>=.5;
        motion.value=s.motion;quality.value=s.quality;speed.value=s.turn;meter();
        text(note,prefs.temporary||IslandI18n.temporary?'Pengaturan hanya berlaku sampai tab ditutup.':reset?
          'Pengaturan awal dipulihkan. Paspor tetap tersimpan.':'Mengatur ulang kontrol tidak menghapus Paspor atau foto.');
      }
      const reset=button('soft','Pulihkan pengaturan',()=>{
        prefs.reset();setLanguage('en');life.setTime(8);save();sync(true);
      });reset.id='pref-reset';
      const tools=make('div','dlg-actions');
      tools.append(button('primary','Lanjut bermain',close),reset);
      sync();
      show('Pulau Karya','Pengaturan permainan',[fields,note,tools,make('h3','journal-heading','Foto dan privasi'),
        make('p','dlg-copy',storage),make('p','dlg-copy',photoPrivacy),make('p','dlg-copy',erase)]);
    }
    root.addEventListener('island-languagechange',()=>{
      const select=byId('pref-language');if(select)select.value=IslandI18n.language;
    });
    function guide(){
      const dive=trip.isDiving();
      const nodes=[];
      if(dive){
        const keys=make('dl','game-keys');keys.id='dive-keys';
        for(const [key,caption] of [['Z','Naik perlahan · tahan panah atas'],['X','Turun · tahan panah bawah'],
          ['E','Amati satwa atau periksa lokasi · ketuk Amati'],['C','Potret · ketuk kamera'],['J','Jurnal satwa · ketuk buku'],['L','Senter · ketuk lampu']]){
          const term=make('dt');term.append(make('kbd','',key));keys.append(term,make('dd','',caption));
        }
        nodes.push(keys,make('p','dlg-copy','Lepas panah untuk melayang. Seret layar untuk melihat sekeliling. Jika tidak ada satwa dalam bidikan, foto masuk ke Pemandangan.'));
      }else nodes.push(make('p','dlg-copy','Gerakkan stik atau gunakan WASD. Pilih aktivitas di bawah layar. Tombol kiri atas mengembalikanmu ke pulau.'));
      nodes.push(make('p','pref-note','Tombol ? atau H membuka panduan ini.'));
      const tools=make('div','dlg-actions');
      tools.append(button('primary',dive?'Kembali menyelam':'Lanjut bermain',close),button('soft','Atur tampilan dan suara',open));
      if(!trip.mode)tools.prepend(button('soft','Pilih tujuan',()=>directory()));
      show('Pulau Karya',dive?'Bantuan selam':'Bantuan di laut',[...nodes,tools]);
    }
    function trigger(id,action,title,symbol,parent){
      const b=button('controls-trigger',null,()=>{action();remember(b)});
      b.id=id;b.append(icon(symbol));b.setAttribute('aria-haspopup','dialog');
      label(b,'aria-label',title);label(b,'title',title);parent.append(b);
    }
    trigger('preferences-open',open,'Pengaturan permainan','adjust',document.querySelector('.world-settings'));
    trigger('sea-help',guide,'Bantuan di laut','help',byId('sea-tools'));
    return {open,guide};
  }
  root.IslandControlPanel={setup,photoPrivacy};
})(globalThis);

;
(() => {
  'use strict';
  const {setText:setWords,setAttribute:setLabel} = globalThis.IslandI18n || {
    setText(node, text){node.textContent=text},
    setAttribute(node, name, text){node.setAttribute(name,text)}
  };
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  IslandI18n.addMessages({
    'Obrolan di teras':'Terrace conversations',
    'Kembali ke Paspor':'Back to passport',
    'Pilih obrolan untuk dibaca lagi.':'Choose a conversation to read again.',
    'Buka pertanyaan di bawah karya atau main Tiru Jingga. Dhika akan punya cerita untukmu saat kamu mampir ke teras.':'Open a question beneath a project or play Copy Jingga. Dhika will have a story for you next time you stop by the terrace.',
    'Fragmen aplikasi':'App fragment','Fragmen web':'Web fragment','Fragmen data':'Data fragment',
    'Lanjut di darat':'Continue on land',
    'Lokasi terakhir belum bisa dimuat. Coba lagi atau lanjutkan dari darat.':'Your last location could not load. Try again or continue on land.',
    'Cari fragmen aplikasi':'Find app fragment','Cari fragmen web':'Find web fragment','Cari fragmen data':'Find data fragment',
    'Pilih patokan':'Find your bearings','Dermaga kedatangan':'Arrival pier',
    'Di ujung jembatan timur, cari rumah kayu.':'Look for the wooden house beyond the east bridge.',
    'Tiga paviliun mengelilingi halaman ini.':'Three pavilions face this courtyard.',
    'Ikuti titian kayu ke perahu di dekat teras Dhika.':'Follow the boardwalk to the boat by Dhika’s terrace.',
    'Kamu tiba di dermaga.':'You’re at the pier.','Kamu tiba di halaman galeri.':'You’re in the gallery courtyard.',
    'Stempel perjalanan':'Expedition stamps','Catatan terumbu':'Reef notes',
    'Bidik di antara dua garis.':'Shoot between the two marks.',
    'Fokus otomatis':'Auto focus','Fokus terkunci. Jepret kapan saja.':'Focus locked. Take your time.',
    'Belum fokus. Tunggu jarum di antara dua garis.':'Wait for the needle to move between the two marks.',
    'Jingga ikut berjalan.':'Jingga is coming along.','Jingga kembali ke tempatnya.':'Jingga is heading back.',
    'Main dengan Jingga':'Play with Jingga','Bangunkan Jingga':'Wake Jingga','Jingga masih menyusul.':'Jingga is still on the way.',
    '{0} sudah sampai di rumahmu.':'{0} has arrived at your place.',
    'Elus Jingga':'Pet Jingga','Jingga memejamkan mata dan mendengkur.':'Jingga closes his eyes and purrs.',
    'Usap kepala Jingga.':'Stroke Jingga’s head.','Kembali ke teras':'Back to the terrace',
    'Lanjut mendaki':'Keep climbing','Duduk bersama Jingga':'Sit with Jingga',
    'Tetap di sini':'Stay here','Ikuti patok biru.':'Follow the blue markers.',
    'Aktifkan suara dan dengarkan':'Turn on sound and listen',
    'Bunyikan lagi':'Play again','Ikuti arah jarum jingga.':'Follow the orange needle.'
  });
  const places = window.IslandPlay.stations;
  const ids = Object.keys(places);
  const iconPaths = {
    home:'M2 12 10.8 3.6q1.2-1.2 2.4 0L22 12M5 10v11h5v-7h4v7h5V10',
    chat:'M20 15c0 2-2 3-4 3H9l-5 3v-5q-2-1-2-4V8c0-3 2-5 5-5h10c3 0 5 2 5 5v4q0 2-2 3ZM7 10h.2M12 10h.2M17 10h.2',
    sunset:'M2 16h20M5 20h14M7 15a5 5 0 1 1 10 0M12 3v3M4 7l2 2M20 7l-2 2',
    bench:'M4 4h16v6H4z M6 10v4m12-4v4 M2 14h20v3H2z M5 17v4m14-4v4',
    paw:'M12 11c-2 0-7 5-7 7.3S8 21 10 20q2-1 4 0c2 1 5 0 5-1.7S14 11 12 11ZM5.7 10c0 3-3.5 3-3.5 0s3.5-3 3.5 0ZM21.8 10c0 3-3.5 3-3.5 0s3.5-3 3.5 0ZM11 5.7c0 3.8-4 3.8-4 0s4-3.8 4 0ZM17 5.7c0 3.8-4 3.8-4 0s4-3.8 4 0Z',
    rise:'M5 9l7-6 7 6m-7-6v14M4 21h16',
    adjust:'M3 7h5m4 0h9M3 17h9m4 0h5M8 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0m4 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
    sound:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
    moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
    friends:'M9 4a3.5 3.5 0 1 0 .01 0M2 20v-1a7 7 0 0 1 14 0v1M16 4.4a3.5 3.5 0 0 1 0 6.4 M17 13a6 6 0 0 1 5 6v1',
    boat:'M3 13l9-3 9 3-3 6H6zM7 11V6h10v5M12 6V3M2 21q2 1 5 0t5 0 5 0 5 0M12 11v6',
    swim:'M2 16q2-2 5 0t5 0 5 0 5 0M2 20q2-2 5 0t5 0 5 0 5 0M5 14l8-6-3-3-6 2m16 3a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 1 1 4.8 0',
    snorkel:'M3 9q0-2 3-2h9q3 0 3 2v5c0 3-4 4-6 1l-1.5-2-2 2C6 18 3 17 3 14zM21 3v13q0 5-5 5h-3M8 20h5',
    surf:'M4 20C2 14 11 3 20 3c1 8-9 18-16 17zM5 19L18 5M7 12l5 5',
    mountain:'M2 18 9.5 5.5l4 6.5 2.8-4.1L22 18H2z M7.5 9l2 2.2 1.9-2',
    map:'M2.5 5.5 9 3l6 2.5L21.5 3v15.5L15 21l-6-2.5L2.5 21z M9 3v15.5 M15 5.5V21',
    grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    passport:'M5 3h13a1 1 0 0 1 1 1v17H5z M8 17h7 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0z M9 10h6',
    play:'M7 3.8 19.5 12 7 20.2z',controller:'M8 7h8q3 .2 4 3.5l1.2 5.4q.6 4-2.5 2.5L15.5 16h-7l-3.2 2.4q-3.2 1.3-2.5-2.4l1.3-5.5Q5 7 8 7z M8 9.5v4 M6 11.5h4 M16 11h.5 M18 13h.5',
    person:'M15.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0z M4.5 21v-2a7.5 7.5 0 0 1 15 0v2',
    'rotate-left':'M3.5 8.5A8.3 8.3 0 1 1 5 18 M3.5 4v5h5','rotate-right':'M20.5 8.5A8.3 8.3 0 1 0 19 18 M20.5 4v5h-5',
    torch:'M5 3h14v3l-3.5 5v10h-7V11L5 6z M5 6h14 M8.5 11h7 M12 14v2',
    camera:'M3 7h4l2-3h6l2 3h4v13H3z M15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0z',
    north:'M12 2 20 21l-8-4.4L4 21z M12 2v14.6',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0z M9 9a3 3 0 1 1 5.6 1.4c-.6 1.1-2.6 1.7-2.6 3.6 M12 17h.01',
    pin:'M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 1 1 14 0z M14 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z',
    x:'M6 6l12 12 M18 6 6 18',app:'M6.5 2.5h11v19h-11z M10 5h4 M11 18.5h2',
    web:'M2 4h20v16H2z M2 8h20 M5 6h1 M8 6h1',data:'M3 3v18h18 M7 16v-5 M12 16V7 M17 16V4',
    gem:'M3 8 7 3h10l4 5-9 13z M3 8h18 M7 3l5 18 5-18',check:'m4 12 5 5L20 6',link:'M13 4h7v7 M20 4l-9 9 M10 6H5v13h13v-5'
  };
  function make(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!=null)setWords(node,text);return node}
  function icon(name){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','ui-icon');s.setAttribute('aria-hidden','true');const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',iconPaths[name]);s.append(p);return s}
  $$('[data-icon]').forEach(n=>n.append(icon(n.dataset.icon)));
  function button(cls,label,fn){const n=make('button',cls,label);n.type='button';n.addEventListener('click',fn);return n}
  function external(label,url){const n=make('a','primary',label);n.href=url;n.target='_blank';n.rel='noopener noreferrer';n.append(icon('link'));return n}
  const {works:collection,byId:projects}=IslandMuseum;
  IslandI18n.addMessages({
    'Karya ini sudah berpindah. Pilih salah satu dari koleksi.':'This project has moved. Choose a work from the collection.',
    'Profil dan CV':'Profile and résumé','Kontak':'Contact','Profil':'Profile',
    'Foto tidak dapat dimuat. Coba lagi atau buka tautan proyek.':'Image unavailable. Try again or follow the project link.',
    'Lihat gambar penuh':'Open full image',
    'Gambar ini bisa diperbesar.':'Tap the image to enlarge.'
  });
  for(const node of $$('#arrival-projects,#loading-projects'))setWords(node,'Lihat karya');
  const cvLink='https://drive.google.com/file/d/142ll2k3D8eXeQbnjfdX9bsaHqZmn4X6k/view?usp=sharing';
  const passportStore=IslandPassport.open();
  const stored=passportStore.data;
  IslandI18n.addMessages({
    'Sesi sementara · Coba simpan':'Session only · Retry save',
    'Paspor berubah · Lihat pilihan':'Passport changed · See options',
    'Periksa penyimpanan':'Check storage',
    'Penyimpanan di browser':'Browser storage',
    'Perjalanan dan potret Jingga hanya tersedia selama sesi ini. Unduh foto sebelum menutup tab.':'Your progress and Jingga portraits are only available in this session. Download photos before closing this tab.',
    'Versi lain telah memperbarui Paspor. Muat ulang untuk menggunakan simpanan terbaru. Perubahan di tab ini akan hilang.':'Another version updated this passport. Reload to use the latest save. Unsaved changes in this tab will be lost.',
    'Jurnal laut belum terhapus. Paspor masih ada. Coba lagi setelah mengizinkan penyimpanan.':'The reef journal could not be cleared. Your passport is intact. Allow storage and try again.',
    'Jurnal laut sudah terhapus. Penghapusan Paspor belum selesai. Coba lagi.':'The reef journal was cleared. Passport removal is incomplete. Try again.',
    'Paspor dan jurnal belum dihapus. Periksa izin penyimpanan lalu coba lagi.':'The passport and journal were not cleared. Check storage permissions and try again.',
    'Paspor tersimpan.':'Passport saved.',
    'Paspor dipulihkan dari salinan terbaru.':'Restored your latest passport.',
    'Unduh potret':'Download portrait',
    'Unduh potret Jingga':'Download Jingga portraits',
    'Kamera gagal mengambil foto. Coba lagi.':'The camera could not capture a photo. Try again.',
    'Potret hanya tersedia selama sesi ini. Unduh di album Jingga.':'Session only. Download this portrait from Jingga’s album.',
    'Muat ulang':'Reload',
    'Lanjut tanpa menyimpan':'Keep playing without saving'
  });
  const moments=IslandMoments.create(stored.moments);
  const visitor=IslandVisitor.restore(stored);
  const run=IslandCoffeeRun.create(stored.coffeeRun);
  const friendships=IslandFriends.create(stored.friends);
  const company=IslandCompany.create(friendships,stored.company);
  let guestGreeted=false,guestArrived=false;
  const photos=IslandPostcard.restore(stored.photos);
  let cards=null,gallery=null,photoPartner=null,chatObserver=null;
  const trip=window.IslandSea.create(stored.sea);
  const life=IslandLife.create(stored.life,IslandEngine.night);
  const damp=IslandDamp.create(stored.damp);
  const villagers=IslandResidents.create(stored.residents);
  villagers.accompany(friendships.partner);
  const residents=villagers.step(0,life.world);
  const resident=id=>residents.find(person=>person.id===id);
  const home=ISLAND_MAP.home;
  const insideHome=()=>Math.abs(play.state.x-home.center[0])<2.55&&Math.abs(play.state.z-home.center[1])<2.1;
  const nearHome=()=>Math.abs(play.state.x-home.center[0])<2.4&&play.state.z>=home.center[1]+2&&play.state.z<=home.porch[1]+.55;
  let viewed=stored.viewed===true,focus=null,nextPlan=0,nextSave=12;
  const beach=ISLAND_MAP.beach;
  let gear=['surf','snorkel'].includes(stored.gear)?stored.gear:null;
  let transfer=null,rackFocus=0,launching=null;
  window.IslandI18n.addMessages({
    'Jalan ke pantai':'Walk to beach','Rak selancar':'Surf rack','Kembali ke rak':'Back to rack',
    'Ambil papan':'Take board','Ambil masker':'Take mask',
    'Kembalikan papan':'Return board','Kembalikan masker':'Return mask',
    'Berenang dari sini':'Swim from here','Ke laut':'Into the water','Jalan ke air':'Walk into water',
    'Ambil papan selancar atau masker snorkel, lalu berjalan ke air.':'Pick up a surfboard or snorkel mask, then walk into the water.',
    'Rak belum siap. Coba lagi.':'Couldn’t load the rack. Try again.',
    'Papan selancar':'Surfboard','Masker snorkel':'Snorkel mask',
    'Ikuti pasir menuju laut atau pilih Jalan ke air.':'Follow the sand to the sea or choose Walk into water.'
  });
  const adventure=window.IslandAdventure.create(stored.hunt,life.world);
  const indoor=adventure.state, hunt=adventure.hunt, stops=window.IslandAdventure.stops;
  const sites=window.IslandActivities.sites,activityHost=$('#activity-board');
  const journal=new Set((Array.isArray(stored.fieldNotes)?stored.fieldNotes:[]).filter(id=>Object.hasOwn(sites,id)));
  const fragment={app:'aplikasi',web:'web',data:'data'};
  const trails=globalThis.ISLAND_MAP.trails||[];
  const trailById=new Map(trails.map(t=>[t.id,t]));
  // Earlier passports saved the lake and ridge under their original route IDs.
  const previousTrailIds=new Map([['batur','danau'],['agung','punggung']]);
  const restoreTrailId=id=>previousTrailIds.get(id)??id;
  const discoveries=new Set((Array.isArray(stored.discoveries)?stored.discoveries:[]).map(restoreTrailId).filter(id=>trailById.has(id)));
  const summitNotes=new Set(IslandSummit.stops.filter(s=>Array.isArray(stored.summit)&&stored.summit.includes(s.id)).map(s=>s.id));
  const hillStop=id=>IslandSummit.stops.find(s=>s.id===id);
  let sluiceOpen=stored.sluiceOpen===true;
  let guide=trailById.get(restoreTrailId(stored.guide?.id))||null;
  const savedDestination=stored.destination;
  let destination=null;
  if(!guide){
    if(ids.includes(savedDestination)||Object.hasOwn(sites,savedDestination))destination=savedDestination;
    else if((savedDestination==='jingga'||savedDestination===undefined)&&hunt.started&&hunt.album.length<stops.length)destination='jingga';
  }
  let waypoint=guide?Math.min(guide.path.length-1,Math.max(0,Math.floor(Number(stored.guide?.waypoint)||0))):0;
  let approach=[],approachStep=0;
  let travelView='walk';
  const regions={
    tengah:{name:'Galeri Tengah',x:0,z:4,games:[]},
    barat:{name:'Pantai Barat',x:-40,z:0,games:['suar','pancing']},
    utara:{name:'Kebun Kopi',x:0,z:-35,games:['seduh']},
    timur:{name:'Tanjung Timur',x:40,z:0,games:['rute','bintang']},
    selatan:{name:'Studio Selatan',x:12,z:29,games:['koneksi']}
  };
  function regionAt(x,z){
    if(z<-21&&x<-4&&x>-25.5&&z>-39)return IslandSummit.trail;
    if(z>=20&&x>0&&x<24)return regions.selatan;
    if(x<-24)return regions.barat;
    if(x>24)return regions.timur;
    return z<-19?regions.utara:regions.tengah;
  }
  const regionPins={},galleryPins=[];let routeReadout='',lastChart=0;
  const chartSheet=$('#chart-sheet');
  let graphicsLost=false;
  function isPaused(){return graphicsLost||!!cards?.busy()||!!gallery?.busy()||panel.open||activityHost.open||chartSheet.open||$('#reef-album')?.open||$('#visitor-edit').open||$('#host-talk').open}
  const reduced=IslandControls.motion;
  let simTime=0, cameraOpened=0, portrait=null, intent=null;
  let doorGrace=0,greetUntil=0;
  function passage(){
    if(reduced.matches)return;
    $('#doorway').animate([{opacity:.6},{opacity:0}],{duration:290,easing:'ease-out'});
  }
  let resetPending=false;
  let active=false,view='map',orbit=0,tracked=ids.includes(stored.tracked)?stored.tracked:'app',engine=null,timer=0,lastTrigger=null,filter='all';
  let anim=0,previous=0,painted=0,lastAction='',joyX=0,joyZ=0,joyId=null,failed=false;
  const keys=new Set(),rows={},panel=$('#panel'),canvas=$('#map-canvas');
  const saveStatus=$('#save-status');
  const changed=()=>['conflict','future'].includes(passportStore.problem);
  function storageNotice(){
    saveStatus.hidden=!passportStore.problem;
    if(!saveStatus.hidden)setWords(saveStatus,changed()?'Paspor berubah · Lihat pilihan':
      passportStore.problem==='partial'?'Periksa penyimpanan':'Sesi sementara · Coba simpan');
  }
  function persist(state){
    if(resetPending)return false;
    const ok=passportStore.write({...state,moments:moments.snapshot()});
    storageNotice();
    return ok;
  }
  function save(state){
    if(!visitor.topic)IslandVisitor.rememberFirst(visitor,memories());
    return persist({
      player:state,room:indoor.room?{id:indoor.room,x:indoor.x,z:indoor.z,heading:indoor.heading}:null,
      visitor,coffeeRun:run.snapshot(),life:life.snapshot(),damp:damp.snapshot(),residents:villagers.snapshot(),friends:friendships.snapshot(),company:company.snapshot(),photos,photoWall:gallery?.snapshot(),
      walkingGuestHome:!!company.guest&&intent?.kind==='home'&&intent.id==='inside',
      viewed,tracked,hunt,destination,fieldNotes:[...journal],summit:[...summitNotes],discoveries:[...discoveries],
      sluiceOpen,guide:guide?{id:guide.id,waypoint}:null,sea:trip.snapshot(),gear
    });
  }
  window.addEventListener('storage',event=>{
    if(!resetPending&&[IslandPassport.primary,IslandPassport.guard,null].includes(event.key)){
      passportStore.check();storageNotice();
    }
  });
  saveStatus.addEventListener('click',()=>{
    if(passportStore.problem==='partial'){confirmReset();return}
    const actions=make('div','dlg-actions');
    if(changed())actions.append(button('primary','Muat ulang',()=>location.reload()));
    else actions.append(button('primary','Coba lagi',()=>{
      if(active?save(play.snapshot()):persist({...passportStore.data,visitor,arrivalSeen:true})){
        panel.close();notify('Paspor tersimpan.');
      }else saveStatus.click();
    }));
    if(hunt.album.some(Boolean))actions.append(button('soft','Unduh potret Jingga',album));
    actions.append(button('soft','Lanjut tanpa menyimpan',()=>panel.close()));
    show('Penyimpanan di browser','Periksa penyimpanan',[make('p','dlg-copy',changed()?
      'Versi lain telah memperbarui Paspor. Muat ulang untuk menggunakan simpanan terbaru. Perubahan di tab ini akan hilang.':
      'Perjalanan dan potret Jingga hanya tersedia selama sesi ini. Unduh foto sebelum menutup tab.'),actions]);
  });
  storageNotice();
  const play=window.IslandPlay.create({initial:stored.player,onChange:save,onEvent:gameEvent,getTide:()=>life.world.tide});
  const memories=()=>IslandVisitor.memories(visitor,{summit:[...summitNotes],journal,hunt,discoveries,trip,viewed,done:play.state.done});
  const earned=()=>IslandLife.keepsakes({journal,hunt,discoveries,trip,viewed:viewed||visitor.compared,done:play.state.done});
  let keepsakes=earned(),newAtHome='';
  let houseItems=keepsakes,houseBase=keepsakes;
  let mountedPrints=[],shownPrints=null;
  function photoSpot(){
    const slot=IslandHomeGallery.slots.find(s=>mountedPrints.includes(s.id))||IslandHomeGallery.slots[0];
    return [slot.x,slot.y,slot.z];
  }
  const ocean=window.SeaUI.create({trip,canvas,icon,notify,paused:isPaused,getWorld:()=>life.world,load:loadExtra,save:saveSession,
    setHour(hour){life.setTime(hour);syncClock();saveSession()},
    endWalk,
    enter(){
      if(!active)begin();
      if(indoor.room)leaveRoom();
      if(indoor.aiming)cancelPhoto();
      pauseInput();play.cancelRoute();intent=null;syncUI();
    },
    focus(){
      pauseInput();previous=painted=0;canvas.focus({preventScroll:true});restartLoop();
    },
    leave(status){
      pauseInput();previous=painted=0;engine?.setState({sea:null});
      if(status.mode==='boat'&&!failed&&Math.hypot(play.state.x,play.state.z-IslandBoarding.pier.z)<.18){
        play.state.heading=Math.PI;
        engine.facePoint({x:0,z:16,pitch:-.17});
      }
      if(status.phase&&status.launch?.kind!=='boat'&&!failed){
        play.state.heading=Math.PI;
        view='walk';
        if(status.phase==='landed')walkBeach('beach');
      }
      syncUI();
      canvas.focus({preventScroll:true});restartLoop();
    }
  });
  gallery=IslandHomeGallery.create({saved:stored.photoWall,photos,hunt,stops,album:ocean.album,make,button,icon,
    // A missing print can be removed before the island opens, even while
    // reading a shared project. Nothing else has been restored yet.
    save:()=>active?save(play.snapshot()):persist({...passportStore.data,photos,photoWall:gallery.snapshot()}),
    temporary:()=>!!passportStore.problem,
    render(sources){
      mountedPrints=IslandHomeGallery.slots.filter((_,i)=>sources[i]).map(slot=>slot.id);
      engine?.setAlbum(sources);
      // These panels stay open under the wall dialog. Reflect any edits
      // immediately without rebuilding the panel or losing its focus target.
      const display=$('#show-print'),count=$('#passport-wall span:last-child');
      if(display)display.hidden=!mountedPrints.length;
      if(count)setWords(count,mountedPrints.length+'/3 ↗');
    },
    pause:pauseInput,
    resume(){previous=painted=0;restartLoop()}
  });
  function syncClock(){
    IslandEngine.setNight(life.world.night>=.5);
    almanac.refresh();
  }
  const almanac=IslandAlmanac.create({life,residents,earned,insideHome,nearHome,show,make,button,travelButton,
    walkHome,visitResident,hasPhoto:()=>mountedPrints.length>0,arrangePhotos:e=>gallery.open(undefined,e.currentTarget),
    viewPhoto(){if(insideHome())lookAtKeepsake(...photoSpot());else walkHome('inside',photoSpot())},
    explore(item){
      if(item==='Coffee'){prepareVisit();visitDhika()}
      if(item==='Trail')chooseTrail(trailById.get('punggung'));
      if(item==='Surf')walkBeach('beach','surf');
      if(item==='Cat')visitCat();
      if(item==='Studio')stationChoice('app');
    },
    lookAt:lookAtKeepsake,
    change(){syncClock();saveSession()},
    leave(){lastTrigger=canvas;panel.close()}});
  function saveVisitor(){
    if(active)saveSession();
    else persist({...passportStore.data,visitor});
  }
  function openComparison(){
    const fromJournal=!portfolioVisible;
    IslandReloc.open({show,make,button,fromJournal,
      home:fromJournal&&visitor.met&&!visitor.settled?()=>storyAction('home'):null,
      finish(){visitor.compared=true;saveVisitor()},
      back(){openPortfolio('#karya/reloc')}});
  }
  const coffee=IslandCoffeeStory.create({run,make,button,show,go:storyAction,
    project:id=>openPortfolio('#karya/'+id)});
  function switchingFriend(){
    if(friendships.partner&&friendships.partner!=='bima')return resident(friendships.partner).name;
    return friendships.pending==='bintang'?'bima':null;
  }
  function goToDesk(){
    exitSheet();
    const who=resident('bima');
    if(!friendships.knows('bima')||Math.hypot(who.x-play.state.x,who.z-play.state.z)>3.1){
      visitResident('bima','join');return;
    }
    joinFriend('bima','rute');
  }
  const duet=IslandDuetUI.create({stage:$('#stage'),panel,show,make,button,reduced,
    load:hand=>Promise.all((hand?['drippy']:['drippy','map-table']).map(loadExtra)),
    paint:(sample,framing,elapsed)=>engine.drawDuet(simTime+elapsed,resident('bima'),play.state,sample,framing),
    walk:goToDesk,compare:compareWithBima});
  function atDesk(){
    const p=sites.rute.position;
    return !indoor.room&&friendships.partner==='bima'&&friendships.pending==='rute'&&partnerDistance()<=3.1&&
      Math.hypot(play.state.x-p.x,play.state.z-p.z)<1.7;
  }
  function visitDesk(){
    if(atDesk()){duet.start('table',null,!!run.choice);return}
    if(switchingFriend()||run.choice){compareWithBima();return}
    goToDesk();
  }
  function compareWithBima(physical=false){
    endChat();
    IslandReloc.open({show,make,button,fromJournal:true,
      finish(){visitor.compared=true;saveVisitor()},
      back(){openPortfolio('#karya/reloc')},
      bima:{choice:run.choice,physical,atDesk:atDesk(),switching:switchingFriend(),
        recommend(key){if(run.recommend(key))saveVisitor()},
        walk(key){
          if(run.phase!=='route'||key!==run.choice)return;
          if(atDesk()){exitSheet();openActivity('rute',true)}
          else goToDesk();
        }
      }});
  }
  function continueCoffee(){
    if(run.phase==='idle'){storyAction('coffee');return}
    if(run.phase==='return'){exitSheet();meetHost();return}
    if(run.phase==='ready'){run.pack();saveSession()}
    if(run.phase==='carry'){
      exitSheet();loadExtra('drippy').catch(()=>{});
      visitResident('bima',true);return;
    }
    if(run.phase==='map'||run.phase==='route')visitDesk();
  }
  function greetHost(){
    play.cancelRoute();intent=null;view='walk';
    const p=play.state;
    engine.setState({...p,view:'walk',room:null,arrival:null,photoTarget:null,destination:null,moving:false,speed:0,y:engine.footing(p.x,p.z)});
    engine.facePoint({x:2.94,z:13.66,pitch:-.14});
    const finished=run.finish();
    if(finished)saveSession();
    story.greeting(finished);
  }
  function meetHost(){
    prepareVisit();visitor.free=false;
    if(atTerrace()||!engine.hasModel('terrace')){greetHost();return}
    if(!routeTo(coffeeTable,'host'))notify('Pilih tanah yang dapat dilalui.');
    else if(!visitor.met&&!reduced.matches)view='follow';
    syncUI();
  }
  function storyAction(key){
    if(key==='portfolio'){openPortfolio('#koleksi');return}
    if(key==='project'){openPortfolio('#karya/'+(visitor.topic==='coffee'?'drippy':visitor.topic==='reloc'?'reloc':'aether'));return}
    if(key==='later'){panel.close();return}
    if(key==='shelf'){almanac.open('home');return}
    visitor.free=false;saveVisitor();
    if(key==='reloc'){openComparison();return}
    if(key==='errand'){continueCoffee();return}
    if(key==='handoff'){
      if(run.phase==='carry'){
        run.deliver();saveSession();
        loadExtra('map-table').catch(()=>{});
        duet.start('handoff',switchingFriend());
      }else if(run.phase==='map'||run.phase==='route')visitDesk();
      return;
    }
    if(panel.open){lastTrigger=canvas;panel.close()}
    if(key==='meet')meetHost();
    if(key==='coffee'){prepareVisit();visitDhika()}
    if(key==='cat'||key==='jingga')visitCat();
    if(key==='hill')chooseTrail(IslandSummit.trail);
    if(key==='reef'){
      if(gear==='snorkel')walkBeach('wade');
      else walkBeach('beach','snorkel');
    }
    if(key==='water')walkBeach();
    if(key==='gallery')stationChoice('app');
    if(key==='home')walkHome('inside');
  }
  const partnerDistance=()=>{
    const who=resident(friendships.partner);
    return who?Math.hypot(play.state.x-who.x,play.state.z-who.z):Infinity;
  };
  let chatFrame=0;
  function endChat(){
    cancelAnimationFrame(chatFrame);chatFrame=0;
    if(!chatObserver)return;
    chatObserver.disconnect();chatObserver=null;
    document.body.classList.remove('visitor-view','friend-view');
    for(const prop of ['--scene-width','--scene-height'])$('#stage').style.removeProperty(prop);
  }
  function frameChat(who){
    document.body.classList.add('visitor-view','friend-view');
    const stage=$('#stage'),framing={since:simTime};
    const resize=()=>{
      if(!panel.open||!document.body.classList.contains('friend-view'))return;
      const box=panel.getBoundingClientRect();
      const wide=box.left>1;
      stage.style.setProperty('--scene-width',(wide?box.left:innerWidth)+'px');
      stage.style.setProperty('--scene-height',(wide?innerHeight:box.top)+'px');
      engine.drawPeople(simTime,who,play.state,false,framing);
    };
    const started=performance.now();
    let last=started;
    function animate(now){
      if(!panel.open||!chatObserver)return;
      if(!document.hidden&&!reduced.matches&&now-last>1000/22){
        engine.drawPeople(simTime+(now-started)/1000,who,play.state,false,framing);
        last=now;
      }
      chatFrame=requestAnimationFrame(animate);
    }
    if(!reduced.matches)chatFrame=requestAnimationFrame(animate);
    chatObserver=new ResizeObserver(resize);
    chatObserver.observe(panel);chatObserver.observe(document.documentElement);
    resize();
  }
  function exitSheet(){
    echo.stop();duet.stop();endChat();lastTrigger=canvas;
    if(panel.open)panel.close();
  }
  cards=IslandPostcard.create({canvas,make,button,icon,photos,
    pause(){
      pauseInput();exitSheet();
      if(anim)cancelAnimationFrame(anim);
      anim=0;previous=painted=0;
    },
    paint(){
      if(rest.active)engine.drawRest(simTime,rest.frame,adventure.cat(simTime,play.state),true);
      else if(photoPartner)engine.drawPeople(simTime,photoPartner,play.state,true);
      else engine.draw(simTime);
    },
    save:gallery.commitCards,displayed:gallery.displayed,
    onSaved(){
      if(photoPartner){friendships.portrait(photoPartner.id);saveSession()}
    },
    resume(){
      photoPartner=null;previous=painted=0;
      if(!engine||failed)return;
      syncUI();canvas.focus({preventScroll:true});restartLoop();
    }});
  function takePostcard(person,bench=null){
    if(!engine||failed||!active||trip.mode||indoor.room||arrival.active||indoor.aiming)return;
    photoPartner=person||null;
    const {x,z}=play.state;
    const place=bench?.name||(insideHome()?'Rumahku':atTerrace()?'Teras dermaga':regionAt(x,z).name);
    const {weather,hour}=life.world;
    cards.open({person,place,weather,hour,day:Math.floor(life.snapshot().hours/24)+1});
  }
  function joinFriend(id,key){
    exitSheet();prepareVisit();
    if(!friendships.join(id,key))return;
    company.endVisit();
    villagers.accompany(id);saveSession();
    if(!reduced.matches)view='follow';
    const goal=sites[key].position;
    if(Math.hypot(goal.x-play.state.x,goal.z-play.state.z)<.3)markDestination(goal,'outing',key);
    else if(!routeTo(goal,'outing',key))notify('Pilih tanah yang dapat dilalui.');
    syncUI();restartLoop();
  }
  function leaveFriend(){
    exitSheet();
    if(intent?.kind==='outing'){play.cancelRoute();intent=null}
    company.endVisit();friendships.leave();villagers.accompany(null);saveSession();syncUI();restartLoop();
  }
  function bringFriend(p){
    if(!friendships.accompany(p.id))return false;
    villagers.accompany(p.id);company.endVisit();return true;
  }
  function companyWalk(p,mode){
    if(mode==='bench'){rest.list(null,p);return}
    exitSheet();
    if(!bringFriend(p))return;
    guestArrived=guestGreeted=false;
    company.inviteHome();walkHome('inside');saveSession();
  }
  function playWithCat(){
    exitSheet();
    if(adventure.playCat(play.state,simTime)){
      play.cancelRoute();intent=null;view=travelView='walk';
      focus=null;engine.setState({view});engine.watchCat(2.4,true);ocean.purr();
    }else notify('Jingga masih menyusul.');
    syncUI();restartLoop();
  }
  const echo=IslandEcho.create({stage:$('#stage'),panel,make,button,show,reduced,moments,save:saveSession,
    paint:(cat,cue,amount,time)=>engine.drawCatGame(cat,cue,amount,simTime+time,{x:0,y:0,width:1,height:1}),
    purr:()=>ocean.purr(),back:()=>friends.jingga(),note:()=>openNote('jingga')});
  const friends=IslandFriendsUI.create({book:friendships,residents,sites,coffee,make,button,icon,show,company,companyWalk,
    cat:{
      following:()=>hunt.following,
      close:()=>adventure.canPlayCat(play.state),
      asleep:()=>adventure.cat(simTime,play.state).sleep>.8,
      play:playWithCat,played:moments.played,
      echo(){
        if(hunt.following&&adventure.canPlayCat(play.state))echo.start(adventure.cat(simTime,play.state));
      },
      follow(value){
        exitSheet();
        if(value){
          if(destination==='jingga')selectDestination(null);
          if(view==='map')view=travelView='walk';
          adventure.followCat(play.state,simTime);
        }else adventure.releaseCat(simTime);
        notify(hunt.following?'Jingga ikut berjalan.':'Jingga kembali ke tempatnya.');
        saveSession();syncUI();restartLoop();
      },
      safari(){exitSheet();startHunt()}
    },
    experiences:()=>({bell:trip.status().bellLogged,cat:hunt.album.some(Boolean)||moments.played(),summit:summitNotes.size>0,read:moments.has}),
    framedPhoto:gallery.framed,
    viewPrint(){exitSheet();lookAtKeepsake(...photoSpot());syncUI();restartLoop()},
    meet(id){exitSheet();visitResident(id)},
    join:joinFriend,leave:leaveFriend,photo:takePostcard,album:()=>cards.album(),save:saveSession,
    scene:frameChat,travel(link){
      if(link==='map'){openComparison();return}
      if(link==='coffee'||link==='beach'){storyAction(link==='coffee'?'coffee':'water');return}
      if(link==='boat'){exitSheet();ocean.start('boat');return}
      openPortfolio('#karya/'+link);
    }});
  const story=IslandVisitorUI.create({v:visitor,friends,coffee,
    followup:()=>moments.recent()[0],openNote,make,button,icon,show,save:saveVisitor,entries:memories,go:storyAction,
    recall:(plan=visitor.plan)=>IslandVisitor.recall({plan},{hunt,summit:[...summitNotes],reef:[...trip.status().reefNotes]}),
    ready:()=>!!engine&&!failed&&!arrival.active&&!launching,
    pause(){pauseInput();if(anim)cancelAnimationFrame(anim);anim=0;previous=painted=0},
    paint(draft,turn,elapsed=0){
      engine.setState({visitor:draft||visitor,tryOn:draft?{x:.5,y:.45,height:.67}:false,turn});
      engine.draw(simTime+elapsed);
    },
    resume(){
      engine.setState({visitor,tryOn:false,turn:0});
      previous=painted=0;syncUI();
      if(!isPaused()){canvas.focus({preventScroll:true});restartLoop()}
    }});
  let meetingCat=false;
  function walkToBench(b,withFriend=null){
    if(!engine?.hasModel('bench')){
      loadExtra('bench').then(()=>{if(!isPaused()&&!trip.mode&&!rest.active)walkToBench(b,withFriend)})
        .catch(()=>notify('Bangku belum termuat. Coba lagi.'));
      return;
    }
    prepareVisit();
    const goal=IslandRest.front(b);
    if(Math.hypot(play.state.x-goal.x,play.state.z-goal.z)<.025)markDestination(goal,'bench',b.id);
    else if(!routeTo(goal,'bench',b.id)){notify('Pilih tanah yang dapat dilalui.');return}
    if(withFriend)bringFriend(withFriend);
    company.endVisit();
    intent.beside=IslandRest.beside(b);
    meetingCat=adventure.visitBench(IslandRest.landing(b),simTime);
    saveSession();syncUI();
  }
  const rest=IslandRestUI.create({make,button,travelButton,icon,show,canvas,position:play.state,
    companion:()=>resident(friendships.partner)||null,company,join:joinFriend,
    photo(s){takePostcard(!s.panorama&&s.partnerSince!==null?s.partner:null,IslandRest.find(s.id))},
    sunset(){life.setTime(17.75);syncClock();saveSession()},
    canInvite:()=>!run.active&&!friendships.pending,
    walk:walkToBench,adventure,calm:reduced,purr:()=>ocean.purr(),save:saveSession,clock:()=>life.world,
    done(){
      meetingCat=false;
      engine.setState({rest:null,view,heading:play.state.heading,x:play.state.x,z:play.state.z});
      pauseInput();painted=0;syncUI();saveSession();
      canvas.focus({preventScroll:true});restartLoop();
    }});
  function takeSeat(id){
    const seat=IslandRest.find(id);
    play.cancelRoute();pauseInput();intent=null;focus=null;
    play.state.heading=seat.face===1?0:Math.PI;
    rest.start(seat,simTime);saveSession();painted=0;
  }
  function storyTravel(){
    return intent?.kind==='boat'||intent?.kind==='bench'||intent?.kind==='hill'||intent?.kind==='host'||intent?.kind==='home'||intent?.kind==='outing'||intent?.kind==='resident';
  }
  function resumeOuting(){
    return friendships.pending&&!guide&&!gear&&!destination&&!indoor.room&&!indoor.aiming&&
      !play.state.carried&&(!intent||intent.kind==='ground');
  }
  function storyStep(){
    if(active&&visitor.settled&&!visitor.letter&&!intent&&!indoor.room&&!trip.mode&&insideHome())return 'letter';
    if(!active||IslandSummit.near(play.state)||friendships.pending||visitor.free||indoor.room||indoor.aiming||guide||destination||gear||play.state.carried||trip.mode)return null;
    if(intent&&intent.kind!=='ground')return null;
    if(run.active)return 'coffee';
    if(visitor.letter)return null;
    return IslandVisitor.next(visitor,memories());
  }
  function settleHome(){
    if(!visitor.settled&&!indoor.room&&!trip.mode&&insideHome()&&!intent&&memories().length){
      visitor.settled=true;
      saveSession();syncUI();
    }
  }
  $('#time-toggle').addEventListener('click',()=>{
    life.setTime(IslandEngine.night?9:21);syncClock();saveSession();
  });
  syncClock();
  function updateLife(dt){
    if(meetingCat&&!rest.active&&intent?.kind!=='bench'){
      adventure.leaveBench(simTime);meetingCat=false;
    }
    const world=life.step(active?dt:0);
    world.sheltered=!!indoor.room;
    if(active){
      const {x,z}=play.state;
      const roof=world.sheltered||(!trip.mode&&IslandDamp.covered(x,z));
      const depth=world.sheltered?0:engine.immersion(play.state,world,simTime);
      damp.step(dt,world,depth,roof);
    }
    const atBench=intent?.kind==='bench'&&play.distanceLeft()<7;
    const beside=atBench?intent.beside:rest.beside;
    const visiting=company.guest&&(insideHome()||nearHome()||intent?.kind==='home')&&!indoor.room&&!trip.mode&&!beside;
    if(company.guest&&!visiting)company.endVisit();
    villagers.step(dt,world,indoor.room||trip.mode?null:play.state,visiting?{home:true}:beside);
    if(simTime>=nextSave){nextSave=simTime+12;saveSession()}
    syncClock();
    const now=earned();
    if(now.length!==keepsakes.length){
      const item=now.find(key=>!keepsakes.includes(key));
      keepsakes=now;
      if(item)newAtHome=almanac.unlock(item);
    }
    if(newAtHome&&!rest.active&&!trip.mode&&!indoor.room&&!indoor.aiming&&!intent&&!isPaused()&&$('#toast').hidden){
      if($('#home-open').classList.contains('new-keepsake'))notify(newAtHome);
      newAtHome='';
    }
    // The engine reuses static shadows while this array stays the same.
    // The envelope is interactive, but does not count as a sixth keepsake.
    if(houseBase!==keepsakes||houseItems.includes('Letter')!==visitor.settled||shownPrints!==mountedPrints){
      houseBase=keepsakes;
      houseItems=[...keepsakes];
      if(visitor.settled)houseItems.push('Letter');
      shownPrints=mountedPrints;houseItems.push(...mountedPrints);
    }
    // Restored guests can reach the door on frame zero. Include the album and letter first.
    const guest=visiting&&resident(company.guest);
    if(guest?.guestReady&&insideHome()&&!intent){
      if(!guestArrived){
        guestArrived=true;
        if(!reduced.matches)focus={...guest,pitch:-.14,until:simTime+1.65};
        notify(guest.name+' sudah sampai di rumahmu.');
        company.atHome(houseItems);saveSession();
      }
    }else if(!visiting)guestArrived=guestGreeted=false;
    engine.setState({world,residents,keepsakes:houseItems,visitor,damp:damp.bands});
  }
  const sharedProject=location.hash==='#koleksi'||location.hash.startsWith('#karya/');
  let replaying=false;
  function stepAshore(landing){
    engine.setState({arrival:landing});
    Object.assign(play.state,window.IslandArrival.pier,{heading:Math.PI-landing.yaw});
    adventure.meetAtPier(landing.cat,simTime);
    save(play.snapshot());
    begin();
  }
  const arrival=window.IslandArrival.create({canvas,onFinish(landing){
    previous=0;painted=0;
    ocean.mute();
    if(failed)return;
    if(!replaying)stepAshore(landing);
    else{
      replaying=false;
      syncUI();canvas.focus({preventScroll:true});restartLoop();
    }
  }});
  const finished=id=>play.state.done.includes(id);
  const next=()=>ids.find(id=>!finished(id))||ids[0];
  if(finished(tracked))tracked=next();
  function notify(text){const t=$('#toast');clearTimeout(timer);setWords(t,text);t.hidden=false;timer=setTimeout(()=>{t.hidden=true},2800)}
  function pauseInput(){canvas.dispatchEvent(new Event('islandrelease'));keys.clear();joyX=joyZ=0;joyId=null;$('#joystick .joystick-knob').style.transform='';}
  function positionGoal(){
    if(destination==='jingga'){
      const cat=adventure.cat(simTime,play.state);
      const point=cat.ready===false?stops[Math.min(hunt.album.length,stops.length-1)]:cat;
      return {kind:'cat',id:destination,name:'Jingga',x:point.x,z:point.z};
    }
    if(Object.hasOwn(sites,destination)){
      const site=sites[destination];
      return {kind:'activity',id:destination,name:site.name,...site.position};
    }
    if(ids.includes(destination))return {kind:'door',id:destination,name:places[destination].name,...places[destination].door};
    const id=play.state.carried||tracked;
    if(play.state.carried===id||finished(id))return {kind:'door',id,name:places[id].name,...places[id].door};
    return {kind:'shard',id,name:'Fragmen '+fragment[id],...places[id].shard};
  }
  function markDestination(point,kind='ground',id=null){
    if(focus?.greet)focus=null;
    intent={x:point.x,z:point.z,kind,id,room:indoor.room};
  }
  function routeTo(point,kind,id=null){
    if(!play.walkTo(point.x,point.z))return false;
    markDestination(point,kind,id);return true;
  }
  function stopGuide(){
    guide=null;waypoint=0;approach=[];approachStep=0;
  }
  function selectDestination(id){
    if(id)ocean.walk(false);
    stopGuide();play.cancelRoute();intent=null;destination=id;
  }
  function endWalk(){
    if(launching){ocean.stop();launching=null}
    selectDestination(null);ocean.walk(false);syncUI();
    canvas.focus({preventScroll:true});saveSession();
  }
  function atRack(){
    const {x,z}=play.state;
    return Math.abs(x-beach.rack[0])<=2.15&&z<beach.rack[1]&&z>=beach.rack[1]-3.65;
  }
  function nearWater(){
    const {x,z}=play.state;
    return z>=9&&z<=beach.edge[1]&&Math.abs(x-beach.edge[0])<1.35;
  }
  function shoreRoute(){return intent?.kind==='beach'||intent?.kind==='wade'}
  function preloadSea(){
    for(const name of ['watersports','stroke',...(gear==='snorkel'?['reef']:[])])loadExtra(name).catch(()=>{});
  }
  function changeGear(next){
    if(!atRack()||launching||!engine?.hasModel('beach'))return;
    selectDestination(null);
    transfer={id:next||gear,putBack:!next,start:simTime};
    gear=next;
    if(gear&&view==='walk')ocean.walk(true);
    rackFocus=simTime+1.1;
    if(gear)preloadSea();
    saveSession();syncUI();canvas.focus({preventScroll:true});
  }
  // Picking the launch on the map walks to the first animated footstep.
  // The sea menu remains a shortcut, keeping the previous land position.
  function approachBoat(){
    if(launching||trip.mode||ocean.loading)return;
    if(!active)begin();
    selectDestination(null);ocean.walk(false);
    const {pier}=IslandBoarding;
    if(Math.hypot(play.state.x-pier.x,play.state.z-pier.z)<.075){ocean.start();return}
    if(view==='map')view='follow';
    if(!routeTo(pier,'boat'))notify('Pilih tanah yang dapat dilalui.');
    syncUI();canvas.focus({preventScroll:true});restartLoop();
  }
  function walkBeach(kind='beach',pickup=null){
    if(!engine||failed||launching||trip.mode||arrival.active)return;
    if(!active)begin();
    if(indoor.room)leaveRoom();
    if(indoor.aiming)cancelPhoto();
    selectDestination(null);
    if(kind!=='wade'||view!=='follow')view='walk';
    rackFocus=0;
    if(kind==='beach'&&!engine.hasModel('beach')){
      loadExtra('beach').then(()=>{if(!intent&&!isPaused())walkBeach(kind,pickup)}).catch(()=>notify('Rak belum siap. Coba lagi.'));
      return;
    }
    if(kind==='wade'){
      if(nearWater()&&play.state.z>=15.55){launch();return}
      preloadSea();
    }
    ocean.walk(true);
    // Step back a little on a tall screen so both ends of the board stay in frame.
    const aspect=canvas.clientWidth/Math.max(1,canvas.clientHeight);
    const space=Math.max(2.18,Math.min(3.55,2.48/aspect));
    const [x,z]=kind==='wade'?beach.edge:[beach.rack[0],beach.rack[1]-space];
    if(Math.hypot(x-play.state.x,z-play.state.z)<.12)reachRack(pickup);
    else if(!routeTo({x,z},kind,pickup))notify('Pilih tanah yang dapat dilalui.');
    syncUI();canvas.focus({preventScroll:true});saveSession();restartLoop();
  }
  function reachRack(pickup){
    rackFocus=simTime+2;
    if(pickup==='return')changeGear(null);
    else if(pickup&&pickup!==gear)changeGear(pickup);
    else syncUI();
  }
  async function launch(){
    if(launching||ocean.loading||trip.mode||!nearWater())return;
    pauseInput();selectDestination(null);ocean.walk(true);
    const {x,z}=play.state,forward=engine.axes().forward;
    const yaw=view==='walk'?Math.atan2(forward.x,-forward.z):Math.PI;
    const entry={x,z,yaw,eyeY:engine.footing(x,z)+1.55};
    launching=entry;
    view='walk';
    engine.setState({gear,transfer:null,view});
    const loadingCue=setTimeout(()=>{
      if(launching===entry){
        $('#route-strip').hidden=false;
        setWords($('#route-name'),'Menyiapkan laut…');
        setWords($('#route-metres'),'');
      }
    },400);
    try{
      await ocean.start(gear||'swim',entry);
    }finally{
      clearTimeout(loadingCue);
      if(launching===entry){
        launching=null;
        if(!trip.mode)syncUI();
      }
    }
  }
  function residentNearby(){
    const p=play.state;
    const near=r=>Math.hypot(p.x-r.x,p.z-r.z)<2.15;
    const selected=focus?.id&&(focus.greet||focus.until>simTime)&&resident(focus.id);
    if(selected&&near(selected))return selected;
    return residents.find(r=>!r.accompanying&&near(r));
  }
  function prepareVisit(){
    if(indoor.room)leaveRoom();
    cancelPhoto();selectDestination(null);ocean.walk(false);
    if(!active)begin();
    view=travelView='walk';focus=null;
    canvas.focus({preventScroll:true});restartLoop();
  }
  function lookAtKeepsake(x,y,z){
    const p=play.state;
    view=travelView='walk';play.cancelRoute();intent=null;
    focus={x:x+home.center[0],z:z+home.center[1],until:simTime+1.8};
    focus.pitch=Math.atan2(y-engine.footing(p.x,p.z)-1.55,Math.hypot(focus.x-p.x,focus.z-p.z));
  }
  function walkHome(part='porch',item=null){
    if(!engine)return;
    if(!engine.hasModel('home')){
      const note=make('p','dlg-copy','Mengunduh rumah…');
      show('Pulau Karya','Rumah',[note,button('soft','Kembali ke peta',closePanel)]);
      loadExtra('home').then(()=>{
        if(!panel.open||!note.isConnected)return;
        panel.close();walkHome(part,item);
      }).catch(()=>{
        if(!panel.open||!note.isConnected)return;
        setWords(note,'Unduhan peta terhenti. Periksa koneksimu, lalu coba lagi.');
        note.after(button('primary','Coba lagi',()=>walkHome(part,item)));
      });
      return;
    }
    prepareVisit();
    const [x,z]=home[part];
    if(routeTo({x,z},'home',part))intent.item=item;
    else notify('Pilih tanah yang dapat dilalui.');
    syncUI();
  }
  function faceHome(){
    focus={x:home.center[0],z:home.center[1]-1.5,pitch:insideHome()?-.26:.025,until:simTime+1.65};
  }
  function visitResident(id,delivery=false){
    const who=resident(id);if(!who)return;
    prepareVisit();
    if(Math.hypot(who.x-play.state.x,who.z-play.state.z)<2.15)meetResident(who,delivery);
    else if(routeTo(who,'resident',id)){
      nextPlan=simTime+.65;intent.delivery=delivery;
      if(delivery&&!reduced.matches)view='follow';
    }
    else notify('Pilih tanah yang dapat dilalui.');
    syncUI();
  }
  function meetResident(who,delivery){
    if(delivery==='join'&&who.id==='bima'&&['map','route'].includes(run.phase)){
      friendships.meet('bima');joinFriend('bima','rute');
    }else talk(who);
  }
  function talk(who){
    if(company.guest===who.id&&who.guestReady)guestGreeted=true;
    villagers.hail(who.id);
    selectDestination(null);
    focus={...who,pitch:-.13,until:simTime+1.1};
    const id=who.tip;
    let tip=null;
    if(ids.includes(id))tip={name:places[id].name,visit:()=>stationChoice(id)};
    else if(sites[id])tip={name:sites[id].name,visit:()=>activityChoice(id)};
    else if(trailById.has(id))tip={name:trailById.get(id).name,visit:()=>chooseTrail(trailById.get(id))};
    else if(id==='beach')tip={name:'Jalan ke pantai',visit:()=>walkBeach()};
    else if(id==='jingga')tip={name:'Safari foto Jingga',visit:startHunt};
    friendships.meet(who.id);saveSession();
    const shortcut=tip&&{name:tip.name,visit(){exitSheet();tip.visit()}};
    friends.talk(who,shortcut);
  }
  function followResident(){
    const who=resident(intent.id),d=Math.hypot(who.x-play.state.x,who.z-play.state.z);
    const delivery=intent.delivery;
    if(d<1.65&&play.distanceLeft()<2.65){
      villagers.hail(who.id);
      // The camera can relax before the player decides to talk, especially by a doorway.
      play.cancelRoute();intent=null;focus={...who,greet:true,pitch:-.13,until:simTime+4.5};
      saveSession();syncUI();if(delivery)meetResident(who,delivery);return;
    }
    if(simTime>=nextPlan||play.distanceLeft()<.25){
      nextPlan=simTime+.65;
      if(!routeTo(who,'resident',who.id))endWalk();
      else intent.delivery=delivery;
    }
  }
  function travelLook(){
    if(view!=='walk'||indoor.room||indoor.aiming)return null;
    const p=play.state;
    if(!intent&&focus?.until>simTime)return focus;
    if(intent?.kind==='home'&&play.distanceLeft()<1.5){
      return {x:home.center[0],z:home.center[1]-1.5,pitch:intent.id==='inside'?-.26:.025};
    }
    if((intent?.kind==='beach'&&play.distanceLeft()<1.8)||(simTime<rackFocus&&atRack()&&!intent)){
      const [x,z]=beach.rack;
      return {x,z,pitch:Math.atan2(.78-engine.footing(p.x,p.z)-1.55,Math.hypot(x-p.x,z-p.z))};
    }
    if(intent?.kind==='boat'&&play.distanceLeft()<2.3)return {...IslandBoarding.berth,pitch:-.47};
    if(intent?.kind==='host'&&play.distanceLeft()<2.5)return {x:2.94,z:13.66,pitch:-.14};
    if(!shoreRoute()&&!storyTravel())return null;
    // Follow a point ahead on the footpath instead of every tiny navigation vertex.
    const path=play.routeAhead();
    const ahead=path.find(q=>Math.hypot(q.x-p.x,q.z-p.z)>1.15)||path.at(-1);
    if(!ahead)return null;
    if(intent.kind==='wade'&&p.z>11){
      return {x:beach.water[0],z:beach.water[1],pitch:-.13-.105*Math.max(0,15.55-p.z)};
    }
    return {...ahead,pitch:intent.kind==='wade'?-.43:-.13};
  }
  function planApproach(){
    approach=[];approachStep=0;
    if(!guide)return;
    const [x,z]=guide.path[waypoint];
    if(Math.hypot(x-play.state.x,z-play.state.z)<=3.25)return;
    // Use the same bridges and clearances as walking, even before reaching the signed trail.
    approach=window.IslandPlay.outdoorRoute(play.state,{x,z}).map(p=>[p.x,p.z]);
  }
  function guidePoint(){
    return approach[approachStep]||guide.path[waypoint];
  }
  function advanceGuide(){
    if(!guide||indoor.room||indoor.aiming)return;
    while(approachStep<approach.length){
      const [x,z]=guidePoint();
      if(Math.hypot(x-play.state.x,z-play.state.z)>1.15)return;
      approachStep++;
    }
    while(waypoint<guide.path.length-1){
      const [x,z]=guidePoint();
      const [nx,nz]=guide.path[waypoint+1];
      const reach=Math.min(1.5,Math.max(.42,Math.hypot(nx-x,nz-z)*.48));
      if(Math.hypot(x-play.state.x,z-play.state.z)>reach)break;
      waypoint++;save(play.snapshot());
    }
  }
  const ridgeNote=$('#ridge-note');
  function walkHill(id){
    const {trail,stops}=IslandSummit;
    const stop=hillStop(id)||stops.find(s=>!summitNotes.has(s.id))||stops[0];
    prepareVisit();
    if(IslandSummit.near(play.state)===stop){inspectStop(stop);return}
    // Join at the nearest bend when returning to the path from an overlook.
    const route=trail.path.slice(0,stop.waypoint+1);
    let start=0,nearest=2.2;
    route.forEach(([x,z],i)=>{
      const d=Math.hypot(x-play.state.x,z-play.state.z);
      if(d<nearest){nearest=d;start=i}
    });
    if(!play.hike(route.slice(start))){notify('Pilih tanah yang dapat dilalui.');return}
    const [x,z]=stop.position;
    markDestination({x,z},'hill',stop.id);
    saveSession();syncUI();
  }
  function faceStop(stop){
    view=travelView='walk';
    play.cancelRoute();intent=null;
    focus={...stop.look,until:simTime+2.5};
    engine.setState({x:play.state.x,z:play.state.z});
    if(reduced.matches)engine.facePoint(stop.look);
  }
  function inspectStop(stop){
    faceStop(stop);
    summitNotes.add(stop.id);
    if(stop.id==='arah')discoveries.add('awan');
    const sound=$('#sea-sound'),listen=$('#ridge-replay');
    listen.hidden=stop.id!=='bambu'||sound.hidden||!(window.AudioContext||window.webkitAudioContext);
    if(stop.id==='bambu'){
      engine.setState({chimeTime:simTime});ocean.chimes();
      setWords(listen,sound.getAttribute('aria-pressed')==='true'?'Bunyikan lagi':'Aktifkan suara dan dengarkan');
    }
    const next=IslandSummit.stops[IslandSummit.stops.indexOf(stop)+1];
    setWords(ridgeNote.querySelector('strong'),stop.name);
    setWords(ridgeNote.querySelector('p'),stop.note);
    setWords($('#ridge-next'),next?next.name:'Kembali ke teras');
    setWords($('#ridge-close'),'Tetap di sini');
    ridgeNote.dataset.stop=stop.id;ridgeNote.hidden=false;
    saveSession();syncUI();
    $('#ridge-next').focus({preventScroll:true});
  }
  function onward(stop){
    ridgeNote.hidden=true;
    const next=IslandSummit.stops[IslandSummit.stops.indexOf(stop)+1];
    if(next)walkHill(next.id);
    else meetHost();
  }
  $('#ridge-replay').addEventListener('click',()=>{
    const sound=$('#sea-sound');
    if(sound.getAttribute('aria-pressed')!=='true')sound.click();
    if(sound.hidden){$('#ridge-replay').hidden=true;return}
    setWords($('#ridge-replay'),'Bunyikan lagi');
    engine.setState({chimeTime:simTime});ocean.chimes();
  });
  $('#ridge-next').addEventListener('click',()=>onward(hillStop(ridgeNote.dataset.stop)));
  $('#ridge-close').addEventListener('click',()=>{ridgeNote.hidden=true;canvas.focus({preventScroll:true})});
  function chooseTrail(trail){
    if(!engine||failed)return;
    if(trail.id==='awan'){walkHill();return}
    if(indoor.room)leaveRoom();
    cancelPhoto();selectDestination(null);
    if(!active)begin();
    view=travelView;guide=trail;waypoint=0;
    // Visitors who join a signed trail halfway can continue towards its lookout.
    let nearest=3.25;
    trail.path.forEach(([x,z],i)=>{
      const d=Math.hypot(x-play.state.x,z-play.state.z);
      if(d<nearest){nearest=d;waypoint=i}
    });
    planApproach();advanceGuide();save(play.snapshot());syncUI();canvas.focus({preventScroll:true});restartLoop();
  }
  function trailMenu(){
    const list=make('div','directory-list');
    for(const t of trails){
      const entry=travelButton('directory-entry',null,()=>chooseTrail(t));
      const words=make('span');
      words.append(make('strong','',t.name),make('small','',t.clue));
      entry.append(words,make('span','route-arrow',discoveries.has(t.id)?'✓':'↗'));list.append(entry);
    }
    show('Peta pulau','Jalur jalan kaki',[list]);
  }
  function begin(){
    if(!engine||failed)return;
    if(indoor.room){if(indoor.focus!==null){closeExhibit();return}adventure.approachDisplay(0);return}
    if(indoor.aiming){shoot();return}
    if(active){
      if(guide){trailMenu();return}
      if(destination==='jingga'){approachCat();return}
      const goal=positionGoal();
      if(routeTo(goal,goal.kind,goal.id)){
        syncUI();notify('Mengikuti jalur menuju '+goal.name+'.');
        canvas.focus({preventScroll:true});
      }
      return;
    }
    active=true;view=travelView;planApproach();document.body.classList.add('playing');syncUI();canvas.focus({preventScroll:true});restartLoop();
  }
  function stationChoice(id){
    if(!engine||failed)return;
    loadExtra(id).catch(()=>{}); // Walking gives the selected gallery a head start.
    if(indoor.room)leaveRoom();
    cancelPhoto();
    selectDestination(id);tracked=id;save(play.snapshot());
    if(!active)begin();
    if(routeTo(places[id].door,'door',id))notify('Berjalan masuk ke '+places[id].name+'.');
    view=travelView;syncUI();canvas.focus({preventScroll:true});
  }
  function activityChoice(id){
    if(!engine||failed)return;
    if(indoor.room)leaveRoom();cancelPhoto();
    if(!active)begin();
    selectDestination(id);save(play.snapshot());view=travelView;const site=sites[id];
    if(Math.hypot(play.state.x-site.position.x,play.state.z-site.position.z)<1.7){openActivity(id);return}
    if(!routeTo(site.position,'activity',id)){syncUI();notify('Jalur ke tempat ini belum ditemukan. Ketuk jalan terdekat, lalu pilih kembali tujuanmu.');return}
    syncUI();canvas.focus({preventScroll:true});restartLoop();
  }
  const coffeeTable={x:2.75,z:15.57};
  function atTerrace(){
    return engine?.hasModel('terrace')&&Math.hypot(play.state.x-coffeeTable.x,play.state.z-coffeeTable.z)<1.42;
  }
  function visitDhika(){
    if(atTerrace()){openActivity('seduh');return}
    selectDestination(null);
    if(routeTo(coffeeTable,'activity','seduh')){syncUI();canvas.focus({preventScroll:true});restartLoop()}
    else notify('Jalur ke tempat ini belum ditemukan. Ketuk jalan terdekat, lalu pilih kembali tujuanmu.');
  }
  function openActivity(id,tracing=false){
    if(!tracing&&id==='rute'&&atDesk()&&['map','route'].includes(run.phase)){
      selectDestination(null);saveSession();pauseInput();
      duet.start('table',null,!!run.choice);return;
    }
    selectDestination(null);save(play.snapshot());pauseInput();
    $('#route-strip').hidden=true;$('#interact').hidden=true;
    const place=id==='seduh'&&atTerrace()?'Dermaga · Teras Dhika':undefined;
    if(place){visitor.met=visitor.introduced=true;saveVisitor()}
    const pair=!place&&friendships.pending===id&&partnerDistance()<=3.1?resident(friendships.partner):null;
    const plot=id==='rute'&&pair?.id==='bima'&&run.phase==='route'?run.choice:null;
    window.IslandActivities.open(id,{host:activityHost,place,partner:pair,plot,
      async loadBrew(){await loadExtra('drippy');return engine.drawBrew},
      onComplete:(won,score)=>{
      journal.add(won);
      const shared=pair&&friendships.win(won,partnerDistance());
      if(shared)visitor.introduced=true;
      const memory=shared?{name:pair.name,line:friends.reply(won),read:()=>friends.tale(won)}:{};
      if(won==='seduh'&&run.brew(score.coffee,score.ms)){
        Object.assign(memory,{title:'Kopi siap dibawa',label:coffee.step[0],hint:coffee.hint,next:coffee.resume});
      }
      if(shared&&plot&&run.complete(score.plot,score.steps)){
        Object.assign(memory,{title:'Rute Bima sudah siap',label:coffee.step[0],next:coffee.resume,
          line:plot==='A'?'Dari Muara ke studio, 8 menit. Aku masih sempat mampir ke teras untuk minum kopi.':
            'Dari Kebun ke studio, 14 menit. Aku bisa berangkat lebih awal dan tinggal lebih jauh dari sungai.'});
      }
      save(play.snapshot());return memory;
    },onProject:project=>openPortfolio('#karya/'+project),onClose:()=>{
      previous=0;syncUI();canvas.focus({preventScroll:true});restartLoop();
    }});
  }
  const landmarks={
    home:['Rumahku','Di ujung jembatan timur, cari rumah kayu.'],
    museum:['Galeri Tengah','Tiga paviliun mengelilingi halaman ini.',{x:0,z:4}],
    pier:['Dermaga kedatangan','Ikuti titian kayu ke perahu di dekat teras Dhika.',{x:0,z:20}]
  };
  function walkLandmark(id){
    if(id==='home'){walkHome('inside');return}
    prepareVisit();
    if(!routeTo(landmarks[id][2],'landmark',id))notify('Pilih tanah yang dapat dilalui.');
    syncUI();
  }
  function directory(region){
    const list=make('div','directory-list');
    if(!region){
      const shortcuts=make('section','directory-group landmarks');
      shortcuts.append(make('h3','','Pilih patokan'));
      for(const [id,[title,hint]] of Object.entries(landmarks)){
        const link=travelButton('directory-entry',null,()=>walkLandmark(id));
        link.dataset.landmark=id;
        const info=make('span');
        info.append(make('strong','',title),make('small','',hint));
        link.append(info,make('span','route-arrow','↗'));shortcuts.append(link);
      }
      list.append(shortcuts);
    }
    list.append(rest.entry(region));
    for(const [key,area] of Object.entries(regions)){
      if(region&&key!==region)continue;
      const group=make('section','directory-group');
      if(!region)group.append(make('h3','',area.name));
      const add=(name,description,action,played=false)=>{
        const entry=travelButton('directory-entry',null,action);
        const t=make('span');t.append(make('strong','',name),make('small','',description));
        entry.append(t,make('span','route-arrow',played?'✓':'↗'));group.append(entry);
      };
      if(region&&key==='timur')add('Rumahku','Di seberang jembatan timur',()=>walkHome());
      if(key==='barat')add('Rak selancar','Ambil papan selancar atau masker snorkel, lalu berjalan ke air.',()=>walkBeach());
      if(key==='tengah'){
        add('Jelajahi laut','Kemudikan perahu, berenang, snorkeling atau berselancar.',()=>ocean.start());
        for(const id of ids)add(places[id].name,collection.filter(w=>w.room===id).map(w=>w.title).join(' · '),()=>stationChoice(id),finished(id));
        add('Safari foto Jingga','Potret Jingga di tiga lokasi sekitar galeri.',startHunt,hunt.album.length===3);
      }else for(const id of area.games){const site=sites[id];add(site.name,site.description,()=>activityChoice(id),journal.has(id))}
      for(const t of trails)if(t.region===key)add(t.name,t.clue,()=>chooseTrail(t),discoveries.has(t.id));
      list.append(group);
    }
    const body=[list];if(region)body.push(button('soft','Semua tujuan',()=>directory()));
    show('Peta pulau',region?regions[region].name:'Pilih tujuan',body);
  }
  function openMap(){
    if(indoor.room)leaveRoom();cancelPhoto();view='map';syncUI();restartLoop();
  }
  function roomWorks(){return IslandAdventure.ids[indoor.room].map(id=>projects.get(id))}
  function enterRoom(id){
    if(!engine.hasModel(id)){
      intent=null;play.cancelRoute();pauseInput();
      const message=make('p','dlg-copy','Menyiapkan ruangan 3D…');
      show('Galeri',places[id].name,[message,button('soft','Kembali ke peta',()=>panel.close())]);
      const stillWaiting=()=>panel.open&&message.isConnected;
      loadExtra(id).then(()=>{
        if(!stillWaiting())return;
        lastTrigger=canvas;panel.close();enterRoom(id);
      }).catch(()=>{
        if(!stillWaiting())return;
        show('Galeri',places[id].name,[
          make('p','dlg-copy','Ruangan belum berhasil dimuat. Coba lagi atau lihat karya di koleksi.'),
          button('primary','Coba lagi',()=>enterRoom(id)),button('soft','Buka koleksi karya',catalog)
        ]);
      });
      return;
    }
    selectDestination(null);pauseInput();adventure.enter(id);saveSession();passage();doorGrace=.42;
    $('#gallery-pins').replaceChildren();galleryPins.length=0;
    roomWorks().forEach((p,i)=>{
      const pin=button('pos-pin gallery-pin',p.title,()=>adventure.approachDisplay(i));
      setLabel(pin,'aria-label','Dekati pajangan '+p.title);$('#gallery-pins').append(pin);galleryPins.push(pin);
    });
    syncUI();canvas.focus({preventScroll:true});restartLoop();
  }
  function leaveRoom(){
    intent=null;adventure.leave();saveSession();passage();doorGrace=.6;play.state.heading=0;$('#exhibit-card').hidden=true;$('#gallery-pins').replaceChildren();galleryPins.length=0;
    pauseInput();view=travelView;syncUI();canvas.focus({preventScroll:true});restartLoop();
  }
  function inspect(index){
    const p=roomWorks()[index];if(!p)return;
    if(!viewed){viewed=true;saveSession()}
    indoor.focus=index;indoor.moving=false;pauseInput();
    setWords($('#exhibit-type'),p.type);setWords($('#exhibit-title'),p.title);setWords($('#exhibit-copy'),p.description);
    $('#exhibit-actions').replaceChildren(portfolioLink('primary','Lihat detail karya','#karya/'+p.id),button('soft','Kembali ke ruangan',closeExhibit));
    $('#exhibit-card').hidden=false;$('#exhibit-title').focus({preventScroll:true});syncUI();
  }
  function closeExhibit(){
    indoor.focus=null;$('#exhibit-card').hidden=true;canvas.focus({preventScroll:true});syncUI();
  }
  function startHunt(){
    if(!engine||failed)return;
    if(hunt.album.length===stops.length){album();return}
    if(indoor.room)leaveRoom();if(!active)begin();
    if(hunt.following)adventure.releaseCat(simTime);
    selectDestination('jingga');adventure.start();view=travelView;
    save(play.snapshot());syncUI();
    if(!indoor.aiming)approachCat();
  }
  function album(){
    const grid=make('div','photo-grid');stops.forEach((spot,i)=>{
      const f=make('figure'),photo=hunt.album[i];
      if(photo){const img=make('img');img.src=photo;setLabel(img,'alt','Jingga '+spot.title.toLowerCase());const file=make('a','','Unduh potret');
        file.href=photo;file.download='jingga-'+(i+1)+'.jpg';f.append(img,file)}
      else f.append(make('span','waiting',i<hunt.album.length?'Foto tercatat':'Belum ditemukan'));
      f.append(make('figcaption','',i<hunt.album.length?spot.title:'Potret '+(i+1)));grid.append(f);
    });
    const complete=hunt.album.length===stops.length;
    const actions=make('div','dlg-actions');
    actions.append(complete?button('primary','Kembali bermain',closePanel):
      travelButton('primary',hunt.started?'Lihat petunjuk':'Mulai safari',startHunt));
    show('Safari foto Jingga','Album penjelajah',[...(passportStore.problem?[make('p','save-note','Potret hanya tersedia selama sesi ini. Unduh di album Jingga.')]:[]),make('p','dlg-copy',complete?'Ketiga potret Jingga sudah terkumpul.':hunt.album.length+' dari 3 potret terkumpul.'),grid,actions,make('p','dlg-copy',IslandControlPanel.photoPrivacy)]);
  }
  function greet(){
    greetUntil=simTime+1.4;
    aim();
  }
  function visitCat(){
    if(hunt.album.length<stops.length){startHunt();return}
    prepareVisit();
    selectDestination('jingga');approachCat();
  }
  function approachCat(){
    const cat=adventure.cat(simTime,play.state);
    if(Math.hypot(play.state.x-cat.x,play.state.z-cat.z)<2.45&&cat.ready!==false){
      if(hunt.album.length===stops.length)greet();else aim();
      return;
    }
    if(routeTo(positionGoal(),'cat','jingga'))notify('Menghampiri Jingga.');
    else notify('Jalur ke tempat ini belum ditemukan. Ketuk jalan terdekat, lalu pilih kembali tujuanmu.');
    syncUI();canvas.focus({preventScroll:true});
  }
  function aim(){
    adventure.start();
    if(!adventure.beginPhoto(play.state,simTime,true))return;
    $('#toast').hidden=true;
    intent=null;portrait={...adventure.cat(simTime,play.state)};cameraOpened=simTime;play.cancelRoute();pauseInput();syncUI();
    $(hunt.album.length===stops.length?'#pet-cat':'#shutter').focus({preventScroll:true});
  }
  let petAt=-Infinity,petMessage=false,autoFocus=false;
  const focusHelp=button('soft','Fokus otomatis',()=>{
    autoFocus=!autoFocus;syncUI();
  });
  focusHelp.id='focus-lock';$('#shutter').after(focusHelp);
  const aimValue=()=>adventure.meter(simTime-cameraOpened,reduced.matches||autoFocus);
  const aimHint=()=>reduced.matches||autoFocus?'Fokus terkunci. Jepret kapan saja.':'Bidik di antara dua garis.';
  function cancelPhoto(){
    indoor.aiming=false;portrait=null;petAt=-Infinity;petMessage=false;
    if(hunt.album.length===stops.length&&destination==='jingga')destination=null;
  }
  function petCat(){
    if(!adventure.pet(simTime))return;
    petAt=simTime;petMessage=true;ocean.purr();saveSession();
    setWords($('#cat-message'),'Jingga memejamkan mata dan mendengkur.');
  }
  function strokeCat(e){
    if(!portrait||!e.isPrimary||e.type==='pointermove'&&!e.buttons)return;
    const box=canvas.getBoundingClientRect(),{x,z}=portrait;
    const head=engine.project(x,engine.footing(x,z)+.24,z);
    const dx=e.clientX-box.left-head.x*box.width,dy=e.clientY-box.top-head.y*box.height;
    if(head.visible&&Math.hypot(dx,dy)<.31*Math.min(box.width,box.height))petCat();
  }
  canvas.addEventListener('pointerdown',strokeCat);
  canvas.addEventListener('pointermove',strokeCat);
  $('#pet-cat').addEventListener('click',petCat);
  function shoot(){
    if(!indoor.aiming||simTime-cameraOpened<.35)return;
    if(hunt.album.length===stops.length){petCat();return}
    const value=aimValue();
    if(value<.3||value>.7){notify('Belum fokus. Tunggu jarum di antara dua garis.');return}
    let photo='';
    try{
      engine.draw(simTime);
      const c=make('canvas');c.width=300;c.height=200;
      const w=Math.min(canvas.width,canvas.height*1.5),h=w/1.5;
      c.getContext('2d').drawImage(canvas,(canvas.width-w)/2,(canvas.height-h)/2,w,h,0,0,300,200);
      photo=c.toDataURL('image/jpeg',.72);
    }catch{}
    if(!photo.startsWith('data:image/jpeg;base64,/9j/')||!adventure.shoot(value,photo)){
      notify('Kamera gagal mengambil foto. Coba lagi.');return;
    }
    if(hunt.album.length===stops.length)destination=null;
    cancelPhoto();const ok=save(play.snapshot());syncUI();canvas.focus({preventScroll:true});
    if(!ok||hunt.album.length===stops.length)album();else notify('Potret tersimpan. '+stops[hunt.album.length].clue);
  }
  function stampCount(){
    const total=ids.length+Object.keys(sites).length+1+IslandSea.modes.length;
    const earned=play.state.done.length+journal.size+Number(hunt.album.length===stops.length)+
      IslandSea.modes.filter(m=>trip.record(m)===IslandSea.totals[m]).length;
    return [earned,total];
  }
  function syncUI(){
    const state=play.state,n=state.done.length;
    setWords($('#route-count'),n+' / 3');
    setWords($('#header-count'),stampCount().join('/'));
    setWords($('#mode-label'),view==='map'?'Peta pulau':'Kamera penjelajah');
    const viewName={map:'Peta',walk:'Mata',follow:'Ikuti'}[view];
    const viewNext={map:'pandangan mata',walk:'kamera pengikut',follow:'peta pulau'}[view];
    setWords($('#view-word'),viewName);
    setWords($('#beach-camera span'),view==='follow'?'Mata':'Ikuti');
    setLabel($('#beach-camera'),'title','Ganti ke '+(view==='follow'?'pandangan mata':'kamera pengikut'));
    setLabel($('#view-switch'),'aria-label','Kamera '+viewName+'. Ganti ke '+viewNext);
    setLabel($('#view-switch'),'title','Ganti ke '+viewNext);
    $('#trail-button').hidden=!trails.length||failed;
    $('#open-sea').hidden=!!indoor.room||indoor.aiming||failed;
    $('#beach-walk').hidden=$('#open-sea').hidden;
    setWords($('#beach-walk span'),gear?'Kembali ke rak':'Jalan ke pantai');
    setWords($('#start span'),active?(n===3?'Kembali ke pos pilihan':'Berjalan ke tujuan'):(stored.player?'Lanjut bermain':'Mulai bermain'));
    if(active){
      const id=state.carried||tracked;
      const hint=n===3?'Tiga stempel galeri terkumpul. Pilih kawasan untuk melanjutkan perjalanan.':
        state.carried?'Antar fragmen '+places[id].color+' ke '+places[id].name+'.':
        n===0?'Semua galeri sudah terbuka. Kumpulkan fragmen untuk mendapat stempel.':
        'Cari fragmen '+places[id].color+' untuk '+places[id].name+'.';
      setWords($('#lead'),hint);
      setWords($('#start span'),state.carried||finished(id)?'Jalan ke '+places[id].name:'Cari fragmen '+fragment[id]);
    }
    setWords($('#instruction'),active?(matchMedia('(pointer:coarse)').matches?'Ketuk tanah untuk berjalan.':'Klik tanah atau gunakan WASD.'):'Pilih bangunan atau nama pos untuk masuk.');
    setWords($('#foot-state'),active?(state.carried?'Membawa fragmen '+places[state.carried].color:'Menjelajahi pulau'):'Pulau Karya');
    setWords($('#foot-controls'),matchMedia('(pointer:coarse)').matches?'Stik sentuh · Gerak  /  Ketuk · Interaksi':'WASD / panah · Gerak    E · Interaksi');
    $('#joystick').hidden=!active||!matchMedia('(pointer:coarse)').matches;
    for(const id of ids){
      const row=rows[id];
      setWords(row.status,finished(id)?'Stempel didapat':state.carried===id?'Sedang dibawa':'Fragmen '+places[id].color);
      row.button.setAttribute('aria-pressed',String(id===(state.carried||tracked)));
    }
    $('#north').style.transform='rotate('+(-(orbit+.14))+'rad)';
    const inside=!!indoor.room,photo=indoor.aiming;
    document.body.classList.toggle('indoors',inside);document.body.classList.toggle('photographing',photo);
    $('#room-exit').hidden=!inside;$('#photo-panel').hidden=!photo;$('#finder').hidden=!photo;
    if(photo){
      const complete=hunt.album.length===stops.length;
      $('#shutter').hidden=$('#photo-panel .meter').hidden=$('#finder').hidden=complete;
      $('#shutter').disabled=simTime-cameraOpened<.35;
      setWords($('#photo-panel strong'),complete?'Duduk bersama Jingga':'Potret Jingga');
      setWords($('#pet-cat'),'Elus Jingga');
      focusHelp.hidden=complete||reduced.matches;focusHelp.setAttribute('aria-pressed',String(autoFocus));
      setWords($('#cat-message'),complete?'Usap kepala Jingga.':aimHint());
    }
    setWords($('#album-count'),hunt.album.length+'/3');
    setWords($('#hunt-button span'),hunt.album.length===3?'Sahabat Jingga':hunt.started?'Petunjuk Jingga':'Safari foto Jingga');
    if(inside){
      setWords($('#mode-label'),places[indoor.room].name);
      setWords($('#start span'),indoor.focus===null?'Dekati pajangan pertama':'Kembali ke ruangan');
      setWords($('#lead'),'Di dalam '+places[indoor.room].name+'. '+roomWorks().map(p=>p.title).join(' · '));
      setWords($('#instruction'),'Dekati pajangan atau ketuk namanya.');
      setWords($('#foot-state'),'Galeri / '+places[indoor.room].name);
    }else if(photo){
      setWords($('#lead'),'Usap kepala Jingga.');
      setWords($('#start span'),hunt.album.length===stops.length?'Elus Jingga':'Jepret Jingga');
      setWords($('#mode-label'),hunt.album.length===stops.length?'Jingga':'Kamera safari');
    }
    else if(active&&destination==='jingga'){
      setWords($('#start span'),'Hampiri Jingga');
      setWords($('#lead'),hunt.album.length<stops.length?stops[hunt.album.length].clue:'Ketiga potret Jingga sudah terkumpul.');
    }
    if(!inside&&!photo&&view==='map'){
      setWords($('#mode-label'),'Peta pulau');
      setWords($('#instruction'),'Pilih kawasan untuk melihat galeri atau permainan.');
    }else if(!inside&&!photo&&active){
      setWords($('#mode-label'),regionAt(state.x,state.z).name);
    }
    if(!inside&&!photo&&view==='walk'){
      setWords($('#instruction'),matchMedia('(pointer:coarse)').matches?'Stik untuk jalan · geser untuk menoleh':'WASD untuk jalan · seret untuk menoleh');
    }
    if(active&&!inside&&!photo&&guide){
      setWords($('#lead'),guide.clue);
      setWords($('#start span'),'Ganti jalur');
      $('#trail-button').hidden=true;
    }
    if(active&&!inside&&!photo&&Object.hasOwn(sites,destination)){
      setWords($('#lead'),sites[destination].description);setWords($('#start span'),'Jalan ke '+sites[destination].shortName);
    }
    if(active&&!inside&&!photo&&ids.includes(destination)){
      setWords($('#lead'),'Berjalan masuk ke '+places[destination].name+'.');setWords($('#start span'),'Jalan ke '+places[destination].name);
    }
    if(inside||photo){
      ocean.walk(false);
      $('#joystick').hidden=indoor.focus!==null||photo||!matchMedia('(pointer:coarse)').matches;
      $('#trail-button').hidden=true;
    }
    if(active&&!inside&&!photo&&(shoreRoute()||(!destination&&!guide&&gear))){
      setWords($('#lead'),gear?'Ikuti pasir menuju laut atau pilih Jalan ke air.':'Ambil papan selancar atau masker snorkel, lalu berjalan ke air.');
      if(gear)setWords($('#foot-state'),gear==='surf'?'Papan selancar':'Masker snorkel');
    }
    const tools=active&&!!engine&&!failed&&!inside&&!photo&&!trip.mode;
    story.refresh(tools);
    $('#travel-tools').hidden=!tools;
    if(tools){
      const who=resident(friendships.partner);
      const label=who?'Berjalan bersama '+who.name:'Teman di pulau';
      $('#friends-open').classList.toggle('has-friend',!!who);
      for(const attr of ['title','aria-label']){
        setLabel($('#friends-open'),attr,label);
        setLabel($('#postcard-open'),attr,'Ambil kartu pos');
      }
    }
    const step=storyStep();
    const stop=active&&!inside&&!photo&&!intent&&IslandSummit.near(state);
    if(!stop||stop.id!==ridgeNote.dataset.stop)ridgeNote.hidden=true;
    if(stop){
      setWords($('#lead'),stop.name);
      setWords($('#instruction'),stop.id==='arah'?'Ikuti arah jarum jingga.':'Ikuti patok biru.');
      setWords($('#start span'),stop.id==='arah'?'Kembali ke teras':'Lanjut mendaki');
    }else if(step){
      const [label,hint]=step==='coffee'?coffee.step:story.steps[step];
      setWords($('#start span'),label);setWords($('#lead'),hint);
    }else if(storyTravel()){
      setWords($('#start span'),'Berhenti berjalan');
      const label=intent.kind==='bench'?IslandRest.find(intent.id).name:intent.kind==='hill'?hillStop(intent.id).name:intent.kind==='outing'?'Berjalan bersama '+resident(friendships.partner).name+' · '+sites[intent.id].place:
        intent.kind==='resident'?'Temui '+resident(intent.id).name:
        intent.kind==='boat'?'Jelajahi laut':intent.kind==='host'?'Menuju teras Dhika.':'Menuju rumah di jembatan timur.';
      setWords($('#lead'),label);
    }else if(resumeOuting()){
      setWords($('#start span'),'Lanjutkan perjalanan');
      setWords($('#lead'),'Berjalan bersama '+resident(friendships.partner).name+' · '+sites[friendships.pending].place);
    }
    $('#instruction').hidden=inside&&indoor.focus!==null;
    if(failed)setWords($('#start span'),'Peta belum siap');
    lastAction='';contextAction();
  }
  function currentAction(){
    if(!active||isPaused()||indoor.aiming||indoor.focus!==null)return null;
    if(indoor.room){
      const i=adventure.closest();
      if(i!==null)return {type:'exhibit',id:i,label:'Lihat '+roomWorks()[i].title};
      if(Math.abs(indoor.x)<1.2&&indoor.z>3.32)return {type:'exit',id:indoor.room,label:'Keluar pos'};
      return null;
    }
    if(play.state.z>21&&play.state.z<24.5&&Math.abs(play.state.x)<1.3)return {type:'sea',id:'boat',label:'Jelajahi laut'};
    if(shoreRoute()||launching||storyTravel())return null;
    const stop=!intent&&IslandSummit.near(play.state);
    if(stop)return {type:'summit',id:stop.id,label:stop.label};
    const seat=!intent&&!guide&&engine?.hasModel('bench')&&IslandRest.near(play.state);
    if(seat)return {type:'bench',id:seat.id,label:'Duduk di bangku'};
    if(insideHome()&&!intent){
      const guest=company.guest&&resident(company.guest);
      if(guest?.guestReady&&!guestGreeted)return {type:'resident',id:guest.id,label:'Sapa '+guest.name};
      if(visitor.settled&&!visitor.letter)return {type:'letter',id:'dhika',label:'Baca surat Dhika'};
      return {type:'home',id:'shelf',label:'Kenanganku'};
    }
    if(nearHome())return {type:'home',id:'inside',label:'Masuk rumah'};
    const person=!intent&&!guide&&residentNearby();
    if(person&&focus?.id===person.id&&(focus.greet||focus.until>simTime))return {type:'resident',id:person.id,label:'Sapa '+person.name};
    if(!intent&&!guide&&engine?.hasModel('beach')&&atRack()&&!gear)
      return {type:'take',id:'surf',label:'Ambil papan',alt:'Ambil masker'};
    if(!intent&&!guide&&(nearWater()||gear&&Math.hypot(play.state.x-beach.rack[0],play.state.z-beach.rack[1])<7))
      return {type:'wade',id:gear,label:gear?'Jalan ke air':'Berenang dari sini',
        alt:gear?(gear==='surf'?'Kembalikan papan':'Kembalikan masker'):null};
    for(const t of trails){
      const [x,z]=t.position;
      if(t.id==='awan')continue;
      const nearSpot=Math.hypot(play.state.x-x,play.state.z-z)<=1.85;
      const atGate=t.id==='subak'&&Math.hypot(play.state.x+28.5,play.state.z-2.7)<=1.72;
      const atShore=t.id==='danau'&&Math.hypot(play.state.x-14,play.state.z+35.6)<=5.1;
      if(nearSpot||atGate||atShore){
        const label=t.id==='subak'?(sluiceOpen?'Tutup pintu air':'Buka pintu air'):
          discoveries.has(t.id)?'Baca catatan':'Catat '+t.name;
        return {type:'discovery',id:t.id,label};
      }
    }
    for(const [id,site] of Object.entries(sites)){
      if(Math.hypot(play.state.x-site.position.x,play.state.z-site.position.z)<=1.75)
        return {type:'activity',id,label:site.name};
    }
    if(atTerrace())return {type:'host',id:'dhika',label:'Temui Dhika'};
    const target=play.target();
    if(target&&placeDoor(target))return target.type==='deliver'?{...target,label:'Serahkan & masuk'}:{type:'enter',id:target.id,label:'Masuk pos'};
    const cat=adventure.cat(simTime,play.state);
    if(target?.type==='collect'&&target.d<.85)return target;
    if(!hunt.following&&cat.ready!==false&&hunt.album.length===stops.length&&Math.hypot(play.state.x-cat.x,play.state.z-cat.z)<2.55)return {type:'greet',id:'jingga',label:'Sapa Jingga'};
    if(!hunt.following&&cat.ready!==false&&hunt.album.length<stops.length&&Math.hypot(play.state.x-cat.x,play.state.z-cat.z)<2.55)
      return {type:'cat',id:'jingga',label:hunt.started?'Bidik Jingga':'Mulai safari Jingga'};
    if(person)return {type:'resident',id:person.id,label:'Sapa '+person.name};
    if(!target&&hunt.following&&!intent&&!guide&&adventure.canPlayCat(play.state))
      return {type:'cat-play',id:'jingga',label:cat.sleep>.8?'Bangunkan Jingga':'Main dengan Jingga'};
    if(!target&&!hunt.following&&adventure.canCall(play.state))return {type:'call',id:'jingga',label:'Panggil Jingga'};
    return target;
  }
  function placeDoor(target){
    const door=places[target.id]?.door;return door&&target.x===door.x&&target.z===door.z;
  }
  function contextAction(){
    const a=currentAction();
    $('#toy-play').hidden=!!a?.alt||shoreRoute()||!active||!engine?.hasModel('toy')||isPaused()||view==='map'||!adventure.canRoll(play.state);
    const code=a?a.type+a.id+(a.type==='cat-play'?a.label:''):'away';if(lastAction===code)return;
    const before=lastAction;lastAction=code;
    if(before&&(before.startsWith('summit')||a?.type==='summit')){syncUI();return}
    $('#gear-alt').hidden=!a?.alt;if(a?.alt)setWords($('#gear-alt span'),a.alt);
    $('#interact').hidden=!a;if(a)setWords($('#act-word'),a.label);
  }
  function rollToy(){
    if(!active||!engine?.hasModel('toy')||isPaused()||view==='map'||!adventure.rollToy(play.state,simTime))return;
    engine.watchCat();
    intent=null;play.cancelRoute();notify('Jingga mengejar ikan kain.');contextAction();
    canvas.focus({preventScroll:true});
  }
  function interact(){
    if(indoor.aiming){shoot();return}
    const a=currentAction();if(!a)return;
    if(a.type==='summit'){inspectStop(hillStop(a.id));return}
    if(a.type==='bench'){walkToBench(IslandRest.find(a.id));return}
    if(a.type==='letter'){story.letter();return}
    if(a.type==='host'){meetHost();return}
    if(a.type==='home'){if(a.id==='inside')walkHome('inside');else almanac.open('home');return}
    if(a.type==='resident'){talk(resident(a.id));return}
    if(a.type==='sea'){approachBoat();return}
    if(a.type==='take'){changeGear('surf');return}
    if(a.type==='wade'){walkBeach('wade');return}
    if(a.type==='discovery'){
      const t=trailById.get(a.id);
      intent=null;play.cancelRoute();discoveries.add(t.id);
      if(guide?.id===t.id)stopGuide();
      if(t.id==='subak')sluiceOpen=!sluiceOpen;
      save(play.snapshot());syncUI();
      if(t.id==='subak')notify(sluiceOpen?'Pintu air terbuka. Catatan subak tersimpan.':'Pintu air tertutup.');
      else show('Catatan lapangan',t.name,[make('p','dlg-copy',t.note),button('primary','Lanjut berjalan',()=>panel.close())]);
      return;
    }
    if(a.type==='activity'){openActivity(a.id);return}
    if(a.type==='exit'){leaveRoom();return}
    intent=null;
    if(a.type==='enter'||a.type==='deliver'){
      const door=places[a.id].door;
      if(Math.hypot(play.state.x-door.x,play.state.z-door.z)>.24){routeTo(door,'door',a.id);return}
      if(a.type==='deliver')play.interact();else enterRoom(a.id);return;
    }
    if(a.type==='exhibit'){inspect(a.id);return}
    if(a.type==='call'){
      if(adventure.callCat(play.state,simTime)){
        engine.watchCat(3.2);
        play.cancelRoute();notify('Jingga mendengarmu dan mulai mendekat.');contextAction();
      }
      return;
    }
    if(a.type==='greet'){greet();return}
    if(a.type==='cat-play'){playWithCat();return}
    if(a.type==='cat'){startHunt();return}
    play.cancelRoute();play.interact();
  }
  function gameEvent(event){
    if(event.type==='collect'){tracked=event.id;selectDestination(null);}
    if(event.type==='deliver'){tracked=next();selectDestination(null);}
    save(play.snapshot());syncUI();
    if(event.type==='deliver'||event.type==='inspect'){enterRoom(event.id);notify(event.message);return}
    notify(event.message);
  }
  function travelButton(cls,label,travel){
    const control=button(cls,label,()=>{
      lastTrigger=canvas;panel.close();travel();
    });
    control.dataset.requiresMap='';
    return control;
  }
  function show(kicker,heading,nodes){
    echo.stop();
    if(!nodes.some(n=>n.classList?.contains('reloc-physical')))duet.stop();
    endChat();
    if(!panel.open)lastTrigger=document.activeElement;
    pauseInput();setWords($('#dialog-kicker'),kicker);
    const title=make('h2','dlg-title',heading);title.id='dialog-title';title.tabIndex=-1;
    $('#dialog-content').replaceChildren(title,...nodes);
    if(panel.querySelector('[data-requires-map]')){
      const status=make('p','dlg-copy');
      status.id='travel-status';status.setAttribute('role','status');
      title.after(status);
      syncTravelControls(!!engine&&!failed);
    }
    if(!panel.open)panel.showModal();
    arrival.pause(true);
    title.focus({preventScroll:true});panel.scrollTop=0;
  }
  function row(label,desc,room,end,b){
    const mark=make('span','mark'),text=make('span');
    b.style.setProperty('--mark','var(--'+room+')');mark.append(icon(room));text.append(make('strong','',label),make('small','',desc));b.append(mark,text,make('span','end',end));return b;
  }
  function portfolioLink(cls,label,hash){
    const link=make('a',cls,label);
    link.href=hash;
    link.addEventListener('click',event=>{
      if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();openPortfolio(hash);
    });
    return link;
  }
  function works(list){
    const out=make('div','book-list');
    for(const p of list)out.append(row(p.title,p.type,p.room,'Detail',portfolioLink('book-item',null,'#karya/'+p.id)));
    return out;
  }
  function detail(p){
    const content=make('div','project-content');
    const copy=make('div','project-copy');
    content.append(copy);
    copy.append(make('p','dlg-copy',p.description));
    content.dataset.project=p.id;
    const credit=make('p','project-credit');
    credit.append(make('span','',p.credit),' · '+p.year);copy.prepend(credit);
    copy.append(make('h3','journal-heading','Bagian yang kukerjakan'),make('p','dlg-copy',p.contribution));
    const figure=make('figure','work-figure'),image=make('img','work-screenshot');
    [image.width,image.height]=p.size;
    image.src=window.PULAU_ART?.[p.src]||(p.id==='reloc'&&window.PULAU_RELOC_SCREEN)||p.src;
    setLabel(image,'alt',p.alt);
    const enlarge=button('work-enlarge',null,()=>{
      const view=make('dialog','proof-view');
      setLabel(view,'aria-label',p.title);
      const close=button('soft','Tutup',()=>view.close());
      const picture=make('img');
      picture.src=image.src;setLabel(picture,'alt',p.alt);
      view.append(close,picture);document.body.append(view);
      view.addEventListener('close',()=>{view.remove();if(enlarge.isConnected)enlarge.focus({preventScroll:true})},{once:true});
      view.showModal();
    });
    setLabel(enlarge,'aria-label','Lihat gambar penuh');
    const caption=make('figcaption','',p.caption);
    const retry=button('soft','Coba lagi',()=>{retry.hidden=true;image.src=image.src});
    retry.hidden=true;
    image.addEventListener('error',()=>{
      retry.hidden=false;enlarge.hidden=true;
      setWords(caption,'Foto tidak dapat dimuat. Coba lagi atau buka tautan proyek.');
    });
    image.addEventListener('load',()=>{retry.hidden=true;enlarge.hidden=false;setWords(caption,p.caption)});
    enlarge.append(image);figure.append(enlarge,caption,retry);
    content.append(figure);
    const actions=make('div','dlg-actions');
    if(p.id==='reloc'){
      const demo=button('primary','Coba peta risiko',openComparison);
      demo.id='reloc-try';actions.append(demo);
    }
    actions.append(external(p.label,p.url));
    if(p.extra)actions.append(external(...p.extra));
    const footer=make('div','work-footer');
    for(const [label,url] of [['Profil',$('#portfolio-site').href],['CV',cvLink],['Kontak',$('#portfolio-site').href+'#contact']]){
      const link=external(label,url);link.className='work-profile';footer.append(link);
    }
    if(p.id==='reloc'||p.id==='reloc-web'){
      const other=projects.get(p.id==='reloc'?'reloc-web':'reloc');
      footer.append(portfolioLink('work-other',other.title,'#karya/'+other.id));
    }
    if(history.state?.portfolioFrom==='#koleksi'){
      actions.append(button('soft','Kembali ke koleksi',()=>history.back()));
    }else if(history.state?.portfolioDepth){
      actions.append(button('soft','Kembali bermain',closePanel));
    }else{
      actions.append(portfolioLink('soft','Koleksi karya','#koleksi'));
    }
    copy.append(actions,footer,IslandMuseum.story(p.id,make,id=>{
      // Direct links can be opened before the map or a saved dive is loaded.
      if(moments.read(id))persist(passportStore.data);
    }));
    show(p.type,p.title,[content]);
  }
  function renderCatalog(missing=false){
    const bar=make('div','filters');
    for(const [id,label] of [['all','Semua'],['app','Aplikasi'],['web','Web'],['data','Data']]){
      const b=button('',label,()=>{
        filter=id;
        history.replaceState({...history.state,filter,selected:null,scroll:0},'');
        renderCatalog();barFocus();
      });
      b.setAttribute('aria-pressed',String(filter===id));bar.append(b);
    }
    const list=works(collection.filter(p=>filter==='all'||p.room===filter));
    const profile=external('Profil dan CV',$('#portfolio-site').href);
    profile.className='work-profile';
    show('Portofolio Andhika Satria','Koleksi karya',[
      ...(missing?[make('p','dlg-copy','Karya ini sudah berpindah. Pilih salah satu dari koleksi.')]:[]),
      bar,list,profile
    ]);
    const selection=history.state?.selected;
    if(projects.has(selection)){
      const returnTo=list.querySelector('[href="#karya/'+selection+'"]');
      panel.scrollTop=history.state.scroll||0;
      returnTo?.focus({preventScroll:true});
      if(returnTo&&returnTo.getBoundingClientRect().bottom>panel.getBoundingClientRect().bottom)returnTo.scrollIntoView({block:'nearest'});
    }
    function barFocus(){panel.querySelector('.filters [aria-pressed="true"]').focus({preventScroll:true})}
  }
  let portfolioVisible=false;
  function renderPortfolio(){
    $('dialog.proof-view[open]')?.close();
    const route=location.hash;
    const project=route.startsWith('#karya/')?projects.get(route.slice(7)):null;
    const missing=route.startsWith('#karya/')&&!project;
    if(missing)history.replaceState({...history.state,filter:'all',selected:null},'','#koleksi');
    if(project||location.hash==='#koleksi'){
      portfolioVisible=true;
      if(activityHost.open)activityHost.close();
      if(project)detail(project);
      else{
        filter=['app','web','data'].includes(history.state?.filter)?history.state.filter:'all';
        renderCatalog(missing);
      }
    }else if(portfolioVisible){
      portfolioVisible=false;
      if(panel.open)panel.close();
    }
  }
  function openPortfolio(hash){
    if(location.hash!==hash){
      if(location.hash==='#koleksi'&&hash.startsWith('#karya/')){
        history.replaceState({...history.state,filter,selected:hash.slice(7),scroll:panel.scrollTop},'');
      }
      const depth=portfolioVisible?history.state?.portfolioDepth:0;
      history.pushState({portfolioDepth:Number.isInteger(depth)?depth+1:null,portfolioFrom:location.hash},'',hash);
    }
    renderPortfolio();
  }
  function closePanel(){
    if(!portfolioVisible){panel.close();return}
    const depth=history.state?.portfolioDepth;
    if(depth){history.go(-depth);return}
    history.replaceState(null,'','#peta');
    renderPortfolio();
  }
  function catalog(){openPortfolio('#koleksi')}
  function passport(){
    const seaList=make('div','journal-lines');
    for(const m of IslandSea.modes){
      const line=travelButton('journal-entry',null,()=>ocean.start(m));
      const total=IslandSea.totals[m];
      const best=trip.record(m);
      line.append(make('span','',SeaUI.tasks[m]),make('span','',best+'/'+total+(best===total?' ✓':' ↗')));
      seaList.append(line);
      if(m==='snorkel'&&best)seaList.append(make('p','sea-species',[...trip.status().seen].map(k=>SeaUI.species[k]).join(' · ')));
    }
    const wildlife=button('journal-entry',null,()=>ocean.album.open());
    wildlife.id='passport-reef-journal';
    wildlife.append(make('span','','Jurnal satwa'),make('span','',trip.status().seen.size+'/'+IslandSea.wildlife.length+' ↗'));
    const tally=make('div','stamp-tally'),stamps=make('strong','',stampCount().join(' / '));
    stamps.id='stamp-total';tally.append(make('span','','Stempel perjalanan'),stamps);
    const reef=make('div','stamp-tally'),notesCount=make('strong','',trip.status().reefNotes.size+' / '+Object.keys(SeaUI.sites).length);
    notesCount.id='reef-count';reef.append(make('span','','Catatan terumbu'),notesCount);
    seaList.append(wildlife,reef);
    if(trip.status().bellLogged){
      const log=make('details','ship-log');
      log.append(make('summary','','Lonceng kuningan'),make('p','dlg-copy',SeaUI.bellStory));
      seaList.append(log);
    }
    const list=make('div','book-list');
    for(const id of ids){
      const progress=finished(id)?'Stempel didapat':'Antar fragmen '+places[id].color;
      list.append(row(places[id].name,progress,id,'Kunjungi',travelButton('book-item',null,()=>stationChoice(id))));
    }
    const field=make('div','journal-lines');
    for(const [id,site] of Object.entries(sites)){
      const line=travelButton('journal-entry',null,()=>activityChoice(id));
      line.append(make('span','',site.name),make('span','',journal.has(id)?'Selesai ✓':'Kunjungi ↗'));field.append(line);
    }
    const notes=make('div','field-notes');
    for(const t of trails){
      const entry=make('section');
      entry.append(make('strong','',t.name));
      if(t.id==='awan'&&summitNotes.size){
        for(const spot of IslandSummit.stops){
          if(!summitNotes.has(spot.id))continue;
          const item=make('details');
          item.append(make('summary','',spot.name),make('p','',spot.note));entry.append(item);
        }
      }else entry.append(make('p','',discoveries.has(t.id)?t.note:t.clue));
      if(!discoveries.has(t.id)||t.id==='awan'&&summitNotes.size<3)entry.append(travelButton('soft','Ikuti jalur',()=>chooseTrail(t)));
      notes.append(entry);
    }
    const a=make('div','dlg-actions');a.append(button('soft','Mulai ulang ekspedisi',confirmReset));
    const count=play.state.done.length;
    const shared=make('div','journal-lines');
    const stories=button('journal-entry',null,friends.tales);
    stories.id='passport-stories';stories.dataset.requiresMap='';
    const total=Object.values(IslandFriends.options).flat().length;
    stories.append(make('span','','Cerita Dhika'),make('span','',friendships.available().length+'/'+total+' ↗'));
    const postcards=button('journal-entry',null,cards.album);
    postcards.id='passport-photos';
    postcards.append(make('span','','Album kartu pos'),make('span','',photos.length+'/'+IslandPostcard.limit+' ↗'));
    const wall=button('journal-entry',null,e=>gallery.open(undefined,e.currentTarget));
    wall.id='passport-wall';wall.append(make('span','','Dinding foto'),make('span','',mountedPrints.length+'/3 ↗'));
    shared.append(stories,postcards,wall);
    const notebook=button('journal-entry',null,openNotes);
    notebook.id='passport-moments';
    notebook.append(make('span','','Obrolan di teras'),make('span','',moments.recent().length+' ↗'));
    shared.append(notebook);
    const safari=button('journal-entry',null,album);
    safari.append(make('span','','Safari foto Jingga'),make('span','',hunt.album.length+'/'+stops.length+' foto'));
    const diary=button('visitor-journal soft','Jurnal perjalanan',story.book);diary.disabled=!engine||failed;
    show('Pulau Karya','Paspor penjelajah',[story.identity(),tally,diary,make('h3','journal-heading','Perjalanan bersama'),shared,make('h3','journal-heading','Galeri · '+count+'/'+ids.length),list,make('h3','journal-heading','Laut'),seaList,make('h3','journal-heading','Permainan · '+journal.size+'/'+Object.keys(sites).length),field,make('h3','journal-heading','Lencana Sahabat Jingga'),safari,make('h3','journal-heading','Catatan lapangan · '+discoveries.size+'/'+trails.length),notes,a]);
  }
  function openNotes(){
    const list=make('div','journal-lines');
    for(const id of moments.recent()){
      const item=button('journal-entry',null,()=>openNote(id));
      item.dataset.memory=id;
      item.append(make('span','',IslandMoments.notes[id][0][0]),make('span','',projects.get(id)?.title||'Jingga'));
      list.append(item);
    }
    const hint=make('p','dlg-copy',list.childElementCount?'Pilih obrolan untuk dibaca lagi.':
      'Buka pertanyaan di bawah karya atau main Tiru Jingga. Dhika akan punya cerita untukmu saat kamu mampir ke teras.');
    const visit=button('soft','Kembali ke Paspor',passport);
    const actions=make('div','dlg-actions');actions.append(button('primary','Lihat karya',catalog),visit);
    show('Dhika','Obrolan di teras',[hint,list,actions]);
  }
  function openNote(id){
    if(!moments.has(id))return;
    const [[title],[line]]=IslandMoments.notes[id];
    const letter=make('article','home-letter');letter.dataset.note=id;
    letter.append(make('p','',line),make('strong','','Dhika'));
    const actions=make('div','dlg-actions');
    if(id==='jingga')actions.append(travelButton('primary','Temui Jingga',friends.jingga));
    else actions.append(portfolioLink('primary','Buka karya','#karya/'+id));
    actions.append(button('soft','Obrolan di teras',openNotes));
    show(projects.get(id)?.title||'Jingga',title,[letter,actions]);
  }
  function confirmReset(){
    const a=make('div','dlg-actions'),status=make('p','save-note');
    status.setAttribute('role','status');
    const retry=button('primary','Hapus progres lokal',async()=>{
      if(resetPending)return;
      resetPending=true;retry.disabled=true;
      const issue=await passportStore.reset(()=>ocean.album.clear());
      if(!issue){location.reload();return}
      resetPending=false;retry.disabled=false;storageNotice();
      setWords(status,changed()?'Versi lain telah memperbarui Paspor. Muat ulang untuk menggunakan simpanan terbaru. Perubahan di tab ini akan hilang.':
        issue==='album'?'Jurnal laut belum terhapus. Paspor masih ada. Coba lagi setelah mengizinkan penyimpanan.':
        passportStore.problem==='partial'?'Jurnal laut sudah terhapus. Penghapusan Paspor belum selesai. Coba lagi.':
        'Paspor dan jurnal belum dihapus. Periksa izin penyimpanan lalu coba lagi.');
      setWords(retry,'Coba lagi');
    });
    retry.id='reset-confirm';
    a.append(button('soft','Batal',passport),retry);
    show('Progres permainan','Ulangi dari awal?',[make('p','dlg-copy','Semua progres di browser ini akan dihapus, termasuk karakter, stempel, cerita, foto Jingga, kartu pos, dan jurnal satwa. Unduh foto laut dan kartu pos yang ingin kamu simpan.'),status,a]);
  }
  const controlsPanel=IslandControlPanel.setup({make,button,show,icon,trip,life,
    save(){syncClock();saveSession()},directory,close:()=>panel.close(),remember:b=>lastTrigger=b});
  function help(){
    const ul=make('ul','keys');
    for(const s of ['Gunakan WASD atau tombol panah. Tahan Shift untuk berjalan pelan. Di layar sentuh, geser stik sedikit untuk berjalan atau lebih jauh untuk berlari. Ketuk tanah untuk menuju ke sana.','Dekati fragmen di atas baki. Tekan E atau tombol Ambil fragmen. Kamu bisa membawa satu fragmen sekali jalan.','Semua pintu galeri dapat dimasuki sejak awal. Tekan E di pintu, lalu dekati karya di dalam. Mengantar fragmen sewarna juga memberimu stempel.', 'Pilih Safari foto Jingga, ikuti petunjuk, dan dekati kucing. Bidik lalu jepret ketika jarum berada di antara dua garis.','Geser peta ke samping untuk memutar kamera. Ketuk bangunan untuk berjalan masuk, atau jalan sendiri melewati pintunya. Di dalam galeri, ketuk nama pajangan untuk menghampirinya.'])ul.append(make('li','',s));
    ul.append(make('li','','Pilih ikon dua orang di samping jurnal untuk menemui teman. Sapa mereka, lalu pilih kegiatan atau ajak berfoto. Buka Paspor untuk melihat cerita dan kartu pos.'));
    ul.append(make('li','','Pilih kawasan pada peta, lalu pilih tempat yang ingin dikunjungi. Ketuk peta kecil untuk melihat seluruh pulau.'));
    ul.append(make('li','','Di dekat Jingga, dekati ikan kain. Tekan F atau pilih Gulirkan mainan untuk mengajaknya bermain.'),
      make('li','','Di kamera Mata, geser untuk melihat sekeliling. Q dan R menoleh ke kiri dan kanan, Page Up dan Page Down menengadah dan menunduk. Tombol kamera beralih antara Mata, Ikuti, dan Peta.'),
      make('li','','Pilih Jalur jalan kaki. Ikuti penunjuk ke patok berikutnya atau ambil jalan sendiri. Dekati lokasi lalu tekan E untuk mencatatnya di Paspor.'));
    const controls=make('div','dlg-actions');
    if(!indoor.room&&!indoor.aiming&&engine){
      ul.append(make('li','','Cubit dengan dua jari untuk mengubah jarak kamera. Di laptop, fokuskan peta lalu gunakan roda tetikus atau tombol + dan −.'));
      for(const [label,factor] of [['Perbesar peta',.8],['Perkecil peta',1.25]]){
        controls.append(button('soft',label,()=>{engine.zoom(factor);lastTrigger=canvas;panel.close()}));
      }
    }
    if(!indoor.room&&!indoor.aiming&&engine?.hasModel('launch')&&engine.hasModel('terrace')){
      controls.append(button('soft','Ulangi perjalanan perahu',()=>{
        lastTrigger=canvas;panel.close();pauseInput();replaying=true;arrival.start();restartLoop();
      }));
    }
    controls.prepend(button('soft','Pengaturan permainan',controlsPanel.open));
    controls.append(button('primary','Mengerti',()=>panel.close()));
    show('Panduan penjelajah','Cara bermain',[ul,controls]);
  }
  function profile(){
    const actions=make('div','dlg-actions profile-links');
    actions.append(
      external('Portofolio',$('#portfolio-site').href),
      external('CV',cvLink),
      external('Kontak',$('#portfolio-site').href+'#contact'),
      external('LinkedIn','https://www.linkedin.com/in/dhikasat/')
    );
    show('Tentang pembuat karya','Andhika Satria Pangestu',[
      make('p','dlg-copy','Aku mengembangkan aplikasi iOS dengan Swift dan SwiftUI. Bersama tim Reloc, aku membantu orang membandingkan tempat tinggal. Aku terbuka untuk posisi iOS Engineer, termasuk kerja remote.'),
      make('p','dlg-copy','LinkedIn mungkin meminta kamu masuk. Kamu juga bisa menghubungiku lewat tombol Kontak.'),
      actions
    ]);
  }
  $('#beach-camera').addEventListener('click',()=>{
    if(launching||trip.mode)return;
    view=view==='walk'?'follow':'walk';
    syncUI();canvas.focus({preventScroll:true});restartLoop();
  });
  function toggleView(){if(!engine)return;if(!active){begin();return}view={walk:'follow',follow:'map',map:'walk'}[view];if(view!=='map')travelView=view;syncUI();restartLoop()}
  function turnCamera(delta){
    if(view==='walk')engine?.look(delta,0);else orbit+=delta;
    syncUI();restartLoop();
  }
  const actions={map:openMap,trails:trailMenu,directory:()=>directory(),catalog,passport,help,profile,close:closePanel,view:toggleView,'turn-left':()=>turnCamera(-Math.PI/8),'turn-right':()=>turnCamera(Math.PI/8)};
  $$('[data-action]').forEach(b=>b.addEventListener('click',()=>actions[b.dataset.action]()));
  const leaders=make('canvas');
  leaders.setAttribute('aria-hidden','true');
  Object.assign(leaders.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none'});
  $('#island-pins').hidden=true;
  $('#island-pins').append(leaders);
  for(const [id,area] of Object.entries(regions)){
    const b=button('island-pin',area.name,()=>directory(id));
    b.dataset.region=id;
    b.setAttribute('aria-haspopup','dialog');
    setLabel(b,'aria-label',area.name+' · pilih tujuan');$('#island-pins').append(b);regionPins[id]=b;
  }
  $('#route-stop').addEventListener('click',endWalk);
  $('#mini-chart').addEventListener('click',openMap);
  $('#start').addEventListener('click',()=>{
    const step=storyStep();
    const stop=active&&!indoor.room&&!indoor.aiming&&!intent&&IslandSummit.near(play.state);
    if(stop)onward(stop);
    else if(storyTravel())endWalk();
    else if(resumeOuting())joinFriend(friendships.partner,friendships.pending);
    else if(step==='coffee')coffee.resume();
    else if(step)story.primary(step);
    else begin();
  });
  $('#story-open').addEventListener('click',story.book);
  $('#friends-open').addEventListener('click',friends.hub);
  $('#postcard-open').addEventListener('click',()=>takePostcard(partnerDistance()<=3.1?resident(friendships.partner):null));
  $('#interact').addEventListener('click',interact);
  $('#beach-walk').addEventListener('click',()=>walkBeach());
  $('#gear-alt').addEventListener('click',()=>{
    if(atRack())changeGear(gear?null:'snorkel');
    else if(gear)walkBeach('beach','return');
  });
  $('#toy-play').addEventListener('click',rollToy);
  $('#room-exit').addEventListener('click',leaveRoom);$('#hunt-button').addEventListener('click',startHunt);
  $('#cat-pin').addEventListener('click',()=>hunt.following?friends.jingga():visitCat());
  $('#terrace-pin').addEventListener('click',visitDhika);
  $('#album-button').addEventListener('click',album);$('#shutter').addEventListener('click',shoot);
  $('#camera-close').addEventListener('click',()=>{cancelPhoto();syncUI();canvas.focus({preventScroll:true})});
  panel.addEventListener('close',()=>{
    if(panel.open)return;
    echo.stop();duet.stop();endChat();
    if(isPaused())return;
    previous=0;arrival.pause(false);syncUI();
    // Native dialogs restore focus before the queued close event. A quick
    // Tab to the next control must survive that event.
    const current=document.activeElement;
    if(lastTrigger?.isConnected&&(current===document.body||current===canvas||lastTrigger===canvas||panel.contains(current))){
      lastTrigger.focus({preventScroll:true});
    }
    restartLoop();
  });
  panel.addEventListener('cancel',event=>{if(portfolioVisible){event.preventDefault();closePanel()}});
  panel.addEventListener('click',e=>{const r=panel.getBoundingClientRect();if(e.target===panel&&!panel.querySelector('.reloc-physical,.duet-dialog,.echo-game')&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))closePanel()});
  window.addEventListener('hashchange',renderPortfolio);
  renderPortfolio();
  for(const id of ids){
    const b=button('station-row',null,()=>stationChoice(id));b.style.setProperty('--mark','var(--'+id+')');
    const mark=make('span','route-mark');mark.append(icon(id));const lab=make('span'),status=make('small');lab.append(make('strong','',places[id].name),status);b.append(mark,lab);$('#station-list').append(b);rows[id]={button:b,status};
  }
  const stick=$('#joystick'),knob=stick.firstElementChild;
  function joystickInput(e){const r=stick.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/28,z=(e.clientY-r.top-r.height/2)/28,len=Math.max(1,Math.hypot(x,z));joyX=x/len;joyZ=-z/len;knob.style.transform='translate('+joyX*21+'px,'+(-joyZ*21)+'px)'}
  stick.addEventListener('pointerdown',e=>{if(joyId!==null)return;joyId=e.pointerId;stick.setPointerCapture(e.pointerId);joystickInput(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===joyId)joystickInput(e)});
  for(const evt of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(evt,e=>{if(e.pointerId===joyId){joyId=null;joyX=joyZ=0;knob.style.transform=''}});
  const moveKeys=new Set(['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']);
  window.addEventListener('keydown',e=>{
    if(isPaused()||e.altKey||e.ctrlKey||e.metaKey)return;
    if(arrival.key(e))return;
    if(!e.repeat&&(e.key==='?'||e.code==='KeyH')&&!rest.active){
      e.preventDefault();
      if(trip.mode||document.body.classList.contains('on-beach'))controlsPanel.guide();
      else help();
      return;
    }
    if(rest.active){
      if(moveKeys.has(e.code)){e.preventDefault();keys.add(e.code)}
      else if(!e.repeat){
        if(e.code==='Escape'){e.preventDefault();rest.escape()}
        if(e.code==='KeyV'){e.preventDefault();rest.toggle()}
        if(e.code==='KeyE'){e.preventDefault();rest.petCat()}
      }
      return;
    }
    if(trip.mode){
      if(e.code==='Escape'){e.preventDefault();ocean.stop(true);return}
      const diving=trip.isDiving();
      if(diving&&e.code==='KeyL'){
        e.preventDefault();if(!e.repeat)ocean.toggleTorch();return;
      }
      if(diving&&(e.code==='KeyC'||e.code==='KeyJ')){
        e.preventDefault();
        if(!e.repeat){if(e.code==='KeyC')ocean.shoot();else ocean.album.open()}
        return;
      }
      if(moveKeys.has(e.code)||['KeyQ','KeyR','PageUp','PageDown'].includes(e.code)||
          diving&&(e.code==='KeyZ'||e.code==='KeyX')){
        e.preventDefault();keys.add(e.code);
      }else if(e.code==='KeyE'||(e.code==='Space'&&document.activeElement===canvas)){
        e.preventDefault();if(!e.repeat)ocean.act();
      }
      return;
    }
    if(document.activeElement===canvas&&engine&&!indoor.room&&!indoor.aiming&&['+','=','-','−'].includes(e.key)){
      e.preventDefault();engine.zoom(e.key==='+'||e.key==='='?.8:1.25);return;
    }
    if(!active)return;
    if(e.code==='Escape'&&!ridgeNote.hidden){e.preventDefault();$('#ridge-close').click();return}
    if(e.code==='Escape'&&document.body.classList.contains('on-beach')){e.preventDefault();endWalk();return}
    if(e.code==='Escape'){if(indoor.aiming){cancelPhoto();syncUI()}else if(indoor.focus!==null)closeExhibit();else if(indoor.room)leaveRoom();return}
    // Settings keep their own Tab/Enter focus. Movement and equipment keys
    // stay available while the shoreline occupies the whole screen.
    if(document.activeElement!==canvas&&!document.body.classList.contains('on-beach'))return;
    if(view==='walk'&&!indoor.room&&!indoor.aiming&&['KeyQ','KeyR','PageUp','PageDown'].includes(e.code)){
      e.preventDefault();keys.add(e.code);return;
    }
    if(e.code==='ShiftLeft'||e.code==='ShiftRight'){keys.add(e.code);return}
    if(moveKeys.has(e.code)){e.preventDefault();keys.add(e.code);return}
    if(e.code==='KeyF'&&!e.repeat&&!$('#gear-alt').hidden){e.preventDefault();$('#gear-alt').click();return}
    if(e.code==='KeyF'&&!e.repeat&&!$('#toy-play').hidden){e.preventDefault();rollToy();return}
    if(e.code==='KeyE'&&!e.repeat){e.preventDefault();interact()}
  });
  canvas.addEventListener('blur',()=>keys.clear());
  window.addEventListener('keyup',e=>{keys.delete(e.code);arrival.key(e)});window.addEventListener('blur',pauseInput);
  // Reading a shared project or opening the portfolio does not start an expedition.
  function saveSession(){if(active)save(play.snapshot())}
  window.addEventListener('pagehide',saveSession);
  function assignPos(n,pt,enabled){n.hidden=!enabled||!pt.visible||pt.x<.045||pt.x>.955||pt.y<.07||pt.y>.93;if(!n.hidden){n.style.left=(100*pt.x)+'%';n.style.top=(100*pt.y)+'%'}}
  function updateRouteReadout(){
    if(launching)return;
    const trackedRoute=intent&&!indoor.room&&!indoor.aiming&&['door','shard','activity','cat','beach','wade','home','resident','host','outing','hill','bench','boat','landmark'].includes(intent.kind);
    const strip=$('#route-strip');
    const guiding=guide&&active&&!indoor.room&&!indoor.aiming&&!activityHost.open;
    strip.hidden=(!trackedRoute&&!guiding)||activityHost.open;
    if(strip.hidden){routeReadout='';return}
    if(intent?.waitingForCat){
      if(routeReadout!=='waiting'){
        routeReadout='waiting';
        setWords($('#route-name'),'Jingga sedang menyusul…');
        setWords($('#route-metres'),'');
      }
      return;
    }
    if(guiding){
      advanceGuide();
      const [x,z]=guidePoint();
      const dx=x-play.state.x,dz=z-play.state.z,m=Math.ceil(Math.hypot(dx,dz));
      const dir=['U','TL','T','TG','S','BD','B','BL'][(8+Math.round(Math.atan2(dx,-dz)*4/Math.PI))%8];
      const marker=approachStep<approach.length?'Ke jalur':waypoint===guide.path.length-1?'Tujuan':'Patok '+(waypoint+1);
      const label=guide.id+'/'+marker+'/'+m+'/'+dir;
      if(label!==routeReadout){
        routeReadout=label;
        setWords($('#route-name'),guide.name);
        setWords($('#route-metres'),marker+' · '+dir+' '+m+' m');
      }
      return;
    }
    const name=intent.kind==='landmark'?landmarks[intent.id][0]:intent.kind==='bench'?IslandRest.find(intent.id).name:intent.kind==='hill'?hillStop(intent.id).name:intent.kind==='host'?'Dhika':intent.kind==='home'?'Rumahku':intent.kind==='resident'?resident(intent.id).name:intent.kind==='beach'?'Rak selancar':intent.kind==='boat'?'Perahu':intent.kind==='wade'?'Ke laut':
      intent.kind==='outing'?(intent.waiting?resident(friendships.partner).name+' sedang menyusul.':sites[intent.id].shortName):
      intent.kind==='activity'?sites[intent.id].name:intent.kind==='door'?places[intent.id].name:
      intent.kind==='shard'?'Fragmen '+fragment[intent.id]:'Jingga';
    const metres=Math.ceil(play.distanceLeft());
    const label=name+' '+metres;if(label===routeReadout)return;routeReadout=label;
    setWords($('#route-name'),name);setWords($('#route-metres'),metres+' m');
  }
  function drawChart(){
    const c=$('#mini-chart canvas'),g=c.getContext('2d');if(!g)return;
    const map=globalThis.ISLAND_MAP;
    // Keep north at the top. The same coastline, lake, and stream paths shape the 3D terrain.
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);
    const scale=Math.min(c.width/140,c.height/98);
    g.setTransform(scale,0,0,scale,c.width/2,c.height/2+5*scale);
    const path=points=>{
      g.beginPath();g.moveTo(points[0][0],points[0][1]);
      for(let i=1;i<points.length;i++)g.lineTo(points[i][0],points[i][1]);
    };
    path(map.coast);g.closePath();g.fillStyle='#bfcb9e';g.fill();
    g.strokeStyle='#ead7aa';g.lineWidth=1.45;g.stroke();
    g.fillStyle='#486f66';g.strokeStyle='#486f66';g.lineWidth=1.05;
    for(const river of map.rivers){path(river.path);g.stroke()}
    const [lx,lz,rx,rz]=map.lake;g.beginPath();g.ellipse(lx,lz,rx,rz,0,0,2*Math.PI);g.fill();
    g.fillStyle='#5e6852';
    for(const area of Object.values(regions)){g.beginPath();g.arc(area.x,area.z,1.5,0,2*Math.PI);g.fill()}
    const [hx,hz]=home.center;
    path([[hx-3,hz+2],[hx-3,hz-1],[hx,hz-4],[hx+3,hz-1],[hx+3,hz+2]]);
    g.closePath();g.fillStyle='#984222';g.fill();g.strokeStyle='#fff8dd';g.lineWidth=.8;g.stroke();
    if(guide){
      if(approachStep<approach.length){
        path([[play.state.x,play.state.z],...approach.slice(approachStep)]);g.strokeStyle='#914329';g.lineWidth=1.4;g.stroke();
      }
      path(guide.path);g.strokeStyle='#914329';g.lineWidth=1.7;g.stroke();
      const [x,z]=guidePoint();g.beginPath();g.arc(x,z,2.5,0,Math.PI*2);
      g.fillStyle='#fff1d0';g.fill();g.stroke();
    }
    if(intent){
      g.beginPath();g.moveTo(play.state.x,play.state.z);
      for(const point of play.routeAhead())g.lineTo(point.x,point.z);
      g.lineWidth=1.65;g.strokeStyle='#843d26';g.stroke();
      g.beginPath();g.arc(intent.x,intent.z,2.9,0,Math.PI*2);g.stroke();
    }
    const ahead=engine.axes().forward;
    const facing=view==='walk'?Math.atan2(ahead.x,ahead.z):play.state.heading;
    g.translate(play.state.x,play.state.z);g.rotate(-facing);
    g.beginPath();g.moveTo(0,4);g.lineTo(-2.9,-2.7);g.lineTo(2.9,-2.7);g.closePath();
    g.fillStyle='#252c25';g.fill();g.lineWidth=1;g.strokeStyle='#fff8dd';g.stroke();
  }
  // Reserve each label's touch area and choose the closest clear position.
  // Projection changes with zoom and orbit, even when the viewport stays the same size.
  let lastPinFrame='';
  function placeRegionPins(){
    const width=canvas.clientWidth,height=canvas.clientHeight;
    const anchors=Object.entries(regions).map(([id,area])=>{
      const p=engine.project(area.x,window.IslandPlay.groundHeight(area.x,area.z)+3,area.z);
      return {id,x:Math.round(p.x*width),y:Math.round(p.y*height)};
    });
    const frameKey=[document.documentElement.lang,width,height,...anchors.map(p=>p.x+','+p.y)].join('/');
    if(frameKey===lastPinFrame)return;
    lastPinFrame=frameKey;
    const placed=[];
    const clamp=(n,lo,hi)=>Math.min(Math.max(n,lo),hi);
    const dpr=Math.min(window.devicePixelRatio||1,2);
    if(leaders.width!==Math.round(width*dpr)||leaders.height!==Math.round(height*dpr)){
      leaders.width=Math.round(width*dpr);leaders.height=Math.round(height*dpr);
    }
    const ink=leaders.getContext('2d');
    if(ink){
      ink.setTransform(dpr,0,0,dpr,0,0);ink.clearRect(0,0,width,height);
      ink.strokeStyle='#426050';ink.lineWidth=1;ink.beginPath();
    }
    for(const anchor of anchors){
      const pin=regionPins[anchor.id];pin.hidden=false;
      const w=pin.offsetWidth,h=pin.offsetHeight;
      const minX=7+w/2,maxX=width-7-w/2,minY=52+h,maxY=height-48;
      const x0=clamp(anchor.x,minX,maxX),y0=clamp(anchor.y,minY,maxY);
      // Candidate edges include the invisible hit areas above and beside each button.
      const xs=[x0],ys=[y0];
      for(const b of placed){
        xs.push(b.x-(w+b.w)/2-9,b.x+(w+b.w)/2+9);
        ys.push(b.y-b.h-25,b.y+h+25);
      }
      let left=x0,top=y0,best=Infinity;
      for(const x of xs)for(const y of ys){
        if(x<minX||x>maxX||y<minY||y>maxY)continue;
        const cost=(x-x0)**2+(y-y0)**2;
        if(cost>=best||placed.some(b=>Math.abs(x-b.x)<(w+b.w)/2+8&&y+12>b.y-b.h-12&&y-h-12<b.y+12))continue;
        left=x;top=y;best=cost;
      }
      pin.style.left=left+'px';pin.style.top=top+'px';
      placed.push({x:left,y:top,w,h});
      const shifted=Math.hypot(left-anchor.x,top-anchor.y)>9;
      pin.toggleAttribute('data-shifted',shifted);
      if(shifted&&ink){
        ink.moveTo(left,top-h/2);
        ink.lineTo(clamp(anchor.x,3,width-3),clamp(anchor.y+8,3,height-3));
      }
    }
    ink?.stroke();
  }
  function placeLabels(){
    const cat=adventure.cat(simTime,play.state);
    const distanceToCat=Math.hypot(play.state.x-cat.x,play.state.z-cat.z);
    const besideCat=hunt.following&&view==='walk'&&distanceToCat<2.55;
    const visibleCat=active&&!storyTravel()&&!indoor.room&&!indoor.aiming&&cat.ready!==false&&!besideCat&&distanceToCat<5;
    assignPos($('#cat-pin'),engine.project(cat.x,engine.footing(cat.x,cat.z)+.49,cat.z),visibleCat);
    const overview=!indoor.room&&!indoor.aiming&&view==='map';
    const atPier=active&&!storyTravel()&&!indoor.room&&!indoor.aiming&&!overview&&play.state.z>15.6&&play.state.z<22&&Math.abs(play.state.x)<1.2;
    assignPos($('#terrace-pin'),engine.project(2.94,2.02,13.66),atPier&&engine.hasModel('terrace'));
    $('#island-pins').hidden=!overview;
    if(overview)placeRegionPins();
    if(active&&!indoor.room&&!indoor.aiming&&!overview){
      const name=insideHome()?'Rumahku':regionAt(play.state.x,play.state.z).name;
      setWords($('#mode-label'),name);
    }
    $('#mini-chart').hidden=!active||!!indoor.room||indoor.aiming||overview;
    if(!$('#mini-chart').hidden&&(simTime-lastChart>.15||lastChart===0)){drawChart();lastChart=simTime;}
    updateRouteReadout();

    $('#gallery-pins').hidden=!indoor.room||indoor.focus!==null;
    if(indoor.room||indoor.aiming){
      $('#goal-tag').hidden=true;
      if(indoor.room&&indoor.focus===null)galleryPins.forEach((pin,i)=>assignPos(pin,engine.project(window.IslandAdventure.displays[indoor.room][i],3.7,-2.6),true));
      return;
    }
    const tag=$('#goal-tag');
    if(IslandSummit.near(play.state)||storyStep()||resumeOuting()||insideHome()||nearHome()||storyTravel()||shoreRoute()||!guide&&!destination&&(atRack()||nearWater())){
      tag.hidden=true;return;
    }
    if(guide){
      const [x,z]=guidePoint();
      assignPos(tag,engine.project(x,window.IslandPlay.groundHeight(x,z)+1.2,z),active&&!overview);
      const name=approachStep<approach.length?'Ke jalur':waypoint===guide.path.length-1?guide.name:'Patok '+(waypoint+1);
      setWords(tag,name);
      return;
    }
    const g=positionGoal();
    const height=engine.footing(g.x,g.z)+(g.kind==='cat'?.65:g.kind==='door'?1.25:2.15);
    const show=active&&(destination||!finished(g.id))&&(g.kind!=='cat'||!besideCat&&$('#cat-pin').hidden);
    assignPos(tag,engine.project(g.x,height,g.z),show);
    setWords(tag,g.kind==='door'&&g.id===play.state.carried?'Antar di sini':g.name);
  }
  function syncTravelControls(ready){
    for(const el of panel.querySelectorAll('#edit-visitor,.visitor-journal'))el.disabled=!ready;
    const status=$('#travel-status');
    if(!status)return;
    for(const control of panel.querySelectorAll('[data-requires-map]'))control.disabled=!ready;
    status.hidden=ready;
    if(!ready)setWords(status,$('#loading').hidden?'Peta belum siap':'Membuka peta 3D…');
  }
  function enableWorldControls(ready){
    for(const control of $$('#start,.directory-open,#open-sea,#beach-walk,#trail-button,#hunt-button,.station-row,.map-tools button'))control.disabled=!ready;
    syncTravelControls(ready);
  }
  const continueOnLand=button('primary','Lanjut di darat',()=>openWorld(true));
  continueOnLand.id='resume-on-land';continueOnLand.hidden=true;
  $('#retry-map').after(continueOnLand);
  function onError(message,retry=false,locationFailed=false){
    failed=true;
    if(rest.active)rest.finish();
    if(trip.mode)ocean.stop();
    ocean.walk(false);
    if(arrival.active)arrival.finish();
    for(const selector of ['#trail-button','#island-pins','#mini-chart','#loading','#cat-pin','#terrace-pin','#goal-tag','.hud-top','.hud-bottom'])$(selector).hidden=true;
    enableWorldControls(false);
    $('#compat').hidden=false;$('#retry-map').hidden=!retry;
    continueOnLand.hidden=!locationFailed;
    setWords($('#compat-detail'),message);setWords($('#start span'),'Peta belum siap');
  }
  IslandI18n.addMessages({
    'Tampilan 3D terhenti. Permainan dijeda sampai gambar kembali.':'3D view interrupted. Play will resume when the picture returns.',
    'Mengunduh rumah…':'Loading the house…','Rumah':'Home'
  });
  const recovery=make('dialog','graphics-recovery');
  recovery.setAttribute('aria-labelledby','graphics-message');
  const recoveryMessage=make('p','dlg-copy','Tampilan 3D terhenti. Permainan dijeda sampai gambar kembali.');
  recoveryMessage.id='graphics-message';
  const reload=button('soft','Muat ulang',()=>{saveSession();location.reload()});
  recovery.append(recoveryMessage,reload);
  recovery.addEventListener('cancel',event=>event.preventDefault());
  document.body.append(recovery);
  function graphicsPause(lost){
    if(graphicsLost===lost)return;
    graphicsLost=lost;
    if(lost){
      document.body.dataset.graphics='lost';
      pauseInput();ocean.interrupt();saveSession();
      if(anim)cancelAnimationFrame(anim);
      anim=0;recovery.showModal();
    }else{
      delete document.body.dataset.graphics;
      recovery.close();
    }
    previous=painted=0;
    document.dispatchEvent(new Event('islandgraphics'));
    ocean.mute();arrival.pause(isPaused());
    if(!lost)restartLoop();
  }
  function frame(ms){
    anim=0;if(!engine||failed||document.hidden||isPaused())return;
    const elapsed=previous?Math.max(0,(ms-previous)/1000):0;previous=ms;
    IslandControls.tick(elapsed*1000);
    if(arrival.active){
      simTime+=elapsed;
      engine.setState({world:life.world,keepsakes});
      const pose=arrival.tick(elapsed,life.world.tide);
      pose.replay=replaying;
      if(arrival.active){
        if(ms-painted>=1000/36||!painted){
          engine.setState({arrival:pose,cat:pose.cat,room:null,photoTarget:null});
          engine.draw(simTime);painted=ms;
        }
        anim=requestAnimationFrame(frame);
      }
      return;
    }
    const dt=Math.min(elapsed,.08);
    updateLife(Math.min(elapsed,.5));
    if(rest.active){
      simTime+=dt;
      const cat=adventure.cat(simTime,play.state);
      const shot=rest.step(simTime,dt,keys);
      if(!shot)return;
      if(ms-painted>=1000/32||!painted){
        ocean.ambience(simTime,false);
        engine.drawRest(simTime,shot,cat);painted=ms;
      }
      anim=requestAnimationFrame(frame);return;
    }
    if(trip.mode){
      simTime+=dt;
      const down=code=>Number(keys.has(code));
      const side=joyX+down('KeyD')+down('ArrowRight')-down('KeyA')-down('ArrowLeft');
      const front=joyZ+down('KeyW')+down('ArrowUp')-down('KeyS')-down('ArrowDown');
      const pan=down('KeyR')-down('KeyQ'),tilt=down('PageUp')-down('PageDown');
      if(ocean.crossing){
        ocean.cross(dt);
        if(!trip.mode)return;
      }else if(pan||tilt)trip.look(pan*dt*1.7,tilt*dt);
      const depthInput=trip.isDiving()?(ocean.vertical(dt)||down('KeyX')-down('KeyZ')):0;
      if(!ocean.crossing&&trip.advance(dt,Math.max(-1,Math.min(1,side)),Math.max(-1,Math.min(1,front)),
          life.world.tide,reduced.matches,depthInput)){
        if(trip.status().phase==='landed'){ocean.stop();return}
        ocean.cue();saveSession();
      }
      if(ms-painted>=1000/34||!painted){
        engine.setState({cat:adventure.cat(simTime,play.state)});
        if(reduced.matches&&trip.filming()){
          trip.action();saveSession();
        }
        ocean.draw(engine,trip.pose(reduced.matches,life.world.tide,life.world.night>.5),simTime);painted=ms;
      }
      anim=requestAnimationFrame(frame);return;
    }
    simTime+=dt;doorGrace=Math.max(0,doorGrace-dt);
    if(active&&!launching&&!indoor.aiming&&indoor.focus===null){
      if(view==='walk'&&!indoor.room){
        const yaw=Number(keys.has('KeyR'))-Number(keys.has('KeyQ'));
        const pitch=Number(keys.has('PageUp'))-Number(keys.has('PageDown'));
        if(yaw||pitch)engine.look(yaw*dt*1.6,pitch*dt*1.1);
      }
      const a=engine.axes();
      const side=joyX+Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'));
      const front=joyZ+Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'));
      // Half stick and Shift + direction both select a walking pace.
      const gain=(keys.has('ShiftLeft')||keys.has('ShiftRight'))?.45/Math.max(1,Math.hypot(side,front)):1;
      const dx=(side*a.right.x+front*a.forward.x)*gain,dz=(side*a.right.z+front*a.forward.z)*gain;
      if(Math.hypot(side,front)>.035){
        rackFocus=0;focus=null;
        if(intent){intent=null;syncUI()}
      }
      const beforeZ=play.state.z;
      if(indoor.room){const found=adventure.move(dt,dx,dz);if(found!==null)inspect(found)}
      else play.move(dt,dx,dz);
      if(!shoreRoute()&&!nearWater()&&Math.hypot(play.state.x-beach.rack[0],play.state.z-beach.rack[1])>7)ocean.walk(false);
      if(!indoor.room&&nearWater()&&beforeZ<15.6&&play.state.z>=15.6)launch();
      // Door intent follows the direction of travel, independent of stride
      // speed. Ignore small stick drift before normalising.
      const magnitude=Math.hypot(side,front);
      if(!doorGrace&&magnitude>.2){
        const towardDoor=dz/(magnitude*gain);
        if(indoor.room&&towardDoor>.45&&indoor.z>=3.45&&Math.abs(indoor.x)<1.05)leaveRoom();
        else if(!indoor.room&&towardDoor<-.45){
          const entry=ids.find(id=>Math.abs(play.state.x-places[id].door.x)<.72&&Math.abs(play.state.z-places[id].door.z)<.36);
          if(entry){if(play.state.carried===entry)play.interact();else enterRoom(entry)}
        }
      }
      if(intent?.kind==='resident'){
        followResident();
        if(panel.open||anim)return; // Meeting Bima can start a new walk and queue its own frame.
      }
      if(intent&&intent.kind!=='resident'){
        const actor=indoor.room?indoor:play.state;
        if(Math.hypot(actor.x-intent.x,actor.z-intent.z)<(['beach','bench','boat'].includes(intent.kind)?.025:.2)){
          const dest=intent;intent=null;
          if(dest.kind==='landmark'){
            play.cancelRoute();play.state.heading=dest.id==='pier'?0:Math.PI;
            engine.facePoint({x:0,z:dest.id==='pier'?24:-4,pitch:-.12});
            notify(dest.id==='pier'?'Kamu tiba di dermaga.':'Kamu tiba di halaman galeri.');saveSession();syncUI();
          }
          if(dest.kind==='boat'){play.cancelRoute();play.state.heading=0;ocean.start()}
          if(dest.kind==='bench'){takeSeat(dest.id);restartLoop();return}
          if(dest.kind==='outing'){
            // Wait on the last few steps so the game starts with both walkers present.
            const gap=partnerDistance();
            dest.waiting=(dest.waiting||0)+dt;
            if(gap<=2.05||(gap<=3.1&&dest.waiting>.6)){openActivity(dest.id);return}
            if(dest.waiting<9)intent=dest;
            else {syncUI();notify('Tunggu sebentar, temanmu sedang menyusul.')}
          }
          if(dest.kind==='hill'){faceStop(hillStop(dest.id));saveSession();syncUI()}
          if(dest.kind==='host'){greetHost();return}
          if(dest.kind==='home'){
            if(dest.item)lookAtKeepsake(...dest.item);
            else faceHome();
            syncUI();
          }
          if(dest.kind==='beach')reachRack(dest.id);
          if(dest.kind==='wade')launch();
          if(dest.kind==='activity'){openActivity(dest.id);return}
          if(dest.kind==='door'){if(play.state.carried===dest.id)play.interact();else enterRoom(dest.id)}
          else if(dest.kind==='cat'){
            if(!adventure.cat(simTime,play.state).ready){
              dest.waitingForCat=true;
              intent=dest;
            }else if(hunt.album.length===stops.length)greet();
            else aim();
          }
        }
      }
      if(!indoor.room)settleHome();
      contextAction();
    }
    if(ms-painted>=1000/(active?32:16)||painted===0){
      ocean.ambience(simTime,insideHome());
      const actor=indoor.room?indoor:play.state,cat=portrait||adventure.cat(simTime,play.state);
      if(adventure.takeCatch()&&!indoor.room)notify('Sudah tertangkap. Gulirkan lagi untuk bermain.');
      engine.setState({...play.state,carryingCoffee:run.phase==='carry',bimaCoffee:['map','route'].includes(run.phase),gear,transfer,beachLook:travelLook(),arrival:null,x:actor.x,z:actor.z,heading:actor.heading,moving:actor.moving&&!indoor.aiming,
        sluiceOpen,y:indoor.room?(Math.abs(actor.x)<4.15&&actor.z>-.27&&actor.z<2.37?.047:0):engine.footing(actor.x,actor.z),view,orbit,room:indoor.room,focusExhibit:indoor.focus,
        speed:actor.speed||0,gait:actor.gait||0,cat,toys:stops.map((_,i)=>adventure.toy(simTime,i)),photoTarget:portrait,petAt,destination:intent,greeting:greetUntil>simTime?Math.sin(Math.PI*(greetUntil-simTime)/1.4):0});
      engine.draw(simTime);
      if(view==='walk'&&!indoor.room&&!indoor.aiming){
        const f=engine.axes().forward;
        $('#north').style.transform='rotate('+(-Math.atan2(f.x,-f.z))+'rad)';
      }
      placeLabels();painted=ms;
      if(indoor.aiming){
        $('#shutter').disabled=simTime-cameraOpened<.35;
        if(petMessage&&simTime-petAt>=2){
          petMessage=false;
          setWords($('#cat-message'),hunt.album.length===stops.length?'Usap kepala Jingga.':aimHint());
        }
        const position=aimValue();
        $('#needle').style.left=(100*position)+'%';
        $('#photo-panel').classList.toggle('focused',position>=.3&&position<=.7);
      }
    }
    anim=requestAnimationFrame(frame);
  }
  function restartLoop(){if(!anim&&!document.hidden&&!isPaused()&&!failed&&engine)anim=requestAnimationFrame(frame)}
  function releaseControls(){
    pauseInput();arrival.pause(document.hidden||isPaused());
  }
  window.addEventListener('orientationchange',releaseControls);
  window.screen.orientation?.addEventListener?.('change',releaseControls);
  document.addEventListener('visibilitychange',()=>{previous=painted=0;pauseInput();arrival.pause(document.hidden||isPaused());if(document.hidden){saveSession();if(anim)cancelAnimationFrame(anim);anim=0}else restartLoop()});
  const bundles=JSON.parse($('#model-files')?.textContent||'{}');
  async function model(id,signal,progress){
    const encoded=id==='world'?window.PULAU_GLB:window.PULAU_EXTRAS?.[id];
    if(encoded)return Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)).buffer;
    const timeout=new AbortController();
    const abort=()=>timeout.abort();
    if(signal?.aborted)abort();
    signal?.addEventListener('abort',abort,{once:true});
    let timer=setTimeout(abort,22000);
    try{
      return await IslandLoader.read(id,bundles[id],{signal:timeout.signal,tick:n=>{
        clearTimeout(timer);timer=setTimeout(abort,22000);progress?.(id,n);
      }});
    }finally{clearTimeout(timer);signal?.removeEventListener('abort',abort)}
  }
  const pendingModels=new Map();
  function loadExtra(id){
    if(engine.hasModel(id))return Promise.resolve();
    if(!pendingModels.has(id)){
      const request=model(id).then(source=>{
        engine.installModel(id,source);
        if(window.PULAU_EXTRAS)delete window.PULAU_EXTRAS[id];
      }).finally(()=>pendingModels.delete(id));
      pendingModels.set(id,request);
    }
    return pendingModels.get(id);
  }
  async function mount(onLand){
    $('#compat').hidden=true;$('#loading').hidden=false;enableWorldControls(false);
    setWords($('#start span'),stored.player?'Lanjut bermain':'Mulai bermain');
    const gl=window.IslandEngine.createContext(canvas);
    if(!gl){onError('Perangkat ini memerlukan WebGL untuk memainkan Pulau Karya.');return}
    const names=['cat','player','gem-app','gem-web','gem-data','launch','terrace','pier','coast','residents','summit','botany','pavilions'];
    // A visitor on the launch is a walk away from the house and surf rack.
    // Returning players may already be inside either area on their first frame.
    if(stored.player)names.push('home','beach');
    // Keep controls and autosaves inactive until the location is ready.
    // A pagehide during a slow dive download must not save an empty sea.
    const previousRoom=stored.room;
    const resumeSea=!onLand&&stored.player&&IslandSea.modes.includes(stored.sea?.mode);
    const resumeRoom=!onLand&&stored.player&&!resumeSea&&ids.includes(previousRoom?.id);
    const locationModels=resumeSea?SeaUI.modelsFor(stored.sea.mode,stored.sea.journey):resumeRoom?[previousRoom.id]:[];
    for(const id of locationModels)if(!names.includes(id))names.push(id);
    const controller=new AbortController();
    const bar=$('#landing-progress'),percent=$('#landing-pct');
    const progress=IslandLoader.meter(['world',...names],bundles,value=>{
      if(controller.signal.aborted)return;
      if(value===null)bar.removeAttribute('value');
      else bar.value=value;
      percent.textContent=value===null?'':value+'%';
    });
    let asset,entries,locationFailed=false;
    try{
      [asset,entries]=await Promise.all([
        model('world',controller.signal,progress),
        Promise.all(names.map(async id=>{
          try{return [id,await model(id,controller.signal,progress)]}
          catch(error){
            if(locationModels.includes(id)){locationFailed=true;throw error}
            // An interrupted download of the boat or porch must not lock out the galleries.
            if(id==='launch'||id==='terrace'||id==='coast'||id==='beach'||id==='botany'||id==='pavilions'){
              if(bundles[id])progress(id,bundles[id].size);
              return [id,null];
            }
            throw error;
          }
        }))
      ]);
    }catch{
      controller.abort();
      onError(locationFailed?'Lokasi terakhir belum bisa dimuat. Coba lagi atau lanjutkan dari darat.':
        'Unduhan peta terhenti. Periksa koneksimu, lalu coba lagi.',true,locationFailed);return;
    }
    engine=window.IslandEngine.mount(canvas,{gl,asset,onStep:ocean.step,extras:Object.fromEntries(entries),onLook:(x,y)=>rest.active?rest.look(x,y):trip.mode?(!ocean.crossing&&trip.look(x,y)):arrival.look(x,y),onError:()=>onError('Browser kesulitan menampilkan peta. Muat ulang halaman untuk mencoba kembali.'),onOrbit:delta=>{if(!indoor.room&&!indoor.aiming){orbit+=delta;$('#north').style.transform='rotate('+(-(orbit+.14))+'rad)';restartLoop()}},onPick:(x,z,hit)=>{
      if(arrival.active||launching)return;
      if(rest.active){if(hit?.kind==='pet')rest.petCat();return}
      if(hit?.kind==='bench'){walkToBench(IslandRest.find(hit.id));return}
      if(trip.mode){ocean.tap(x,z);return}
      if(hit?.kind==='boat'){approachBoat();return}
      if(!active)begin();if(indoor.focus!==null||indoor.aiming)return;
      if(hit?.kind==='summit'){walkHill(hit.id);return}
      if(hit?.kind==='resident'){visitResident(hit.id);return}
      if(hit?.kind==='home'){
        if(insideHome()&&gallery.click(hit.id))return;
        if(insideHome()&&hit.id==='Album')cards.album();
        else if(insideHome()&&hit.id==='Letter')story.letter();
        else if(insideHome())almanac.open('home',hit.id);
        else walkHome(nearHome()?'inside':'porch');
        return;
      }
      if(hit?.kind==='gear'){
        const next=hit.id==='rack'?null:hit.id;
        if(atRack()&&(!gear||next))changeGear(next||'surf');
        else if(atRack()&&gear)changeGear(null);
        else walkBeach('beach',gear?'return':next);
        return;
      }
      if(hit?.kind==='sample'){
        const stands=globalThis.ISLAND_MAP.samples.stands;
        const id=ids.reduce((best,key)=>Math.hypot(x-stands[key][0],z-stands[key][1])<
          Math.hypot(x-stands[best][0],z-stands[best][1])?key:best);
        if(finished(id)||play.state.carried===id){notify('Baki ini sudah kosong.');return}
        const action=currentAction();
        if(action?.type==='collect'&&action.id===id)interact();
        else routeTo(places[id].shard,'shard',id);
        return;
      }
      if(hit?.kind==='landmark'){
        const action=currentAction();
        if(action?.type==='discovery'&&action.id===hit.id)interact();
        else chooseTrail(trailById.get(hit.id));
        return;
      }
      if(hit?.kind==='terrace'){meetHost();return}
      if(hit?.kind==='cat'){if(hunt.following)friends.jingga();else visitCat();return}
      if(hit?.kind==='activity'){activityChoice(hit.id);return}
      if(hit?.kind==='door'){stationChoice(hit.id);return}
      if(hit?.kind==='exhibit'){adventure.approachDisplay(hit.id);return}
      if(indoor.room){
        const i=window.IslandAdventure.displays[indoor.room].findIndex(u=>Math.abs(x-u)<1.2&&z<-1.8);
        if(i>=0){adventure.approachDisplay(i);return}
        adventure.walk(x,z);markDestination({x:Math.max(-5.42,Math.min(5.42,x)),z:Math.max(-1.62,Math.min(3.55,z))});return;
      }
      if(z>=14.3&&!window.IslandPlay.walkable(x,z)&&Math.abs(x-beach.edge[0])<6&&(gear||nearWater()||atRack())){walkBeach('wade');return}
      const id=ids.find(k=>{const a=places[k].bounds;return x>a[0]-.25&&x<a[1]+.25&&z>a[2]-.25&&z<a[3]+.25||Math.hypot(x-places[k].door.x,z-places[k].door.z)<1.05});
      if(id){stationChoice(id);return}
      if(!routeTo({x,z},'ground'))notify('Pilih tanah yang dapat dilalui.');
      else syncUI();
    }});
    canvas.addEventListener('webglcontextlost',()=>graphicsPause(true));
    canvas.addEventListener('webglcontextrestored',()=>graphicsPause(false));
    if(['map','route','carry'].includes(run.phase))loadExtra('drippy').catch(()=>{});
    engine.setState({visitor,residents,carryingCoffee:run.phase==='carry',bimaCoffee:['map','route'].includes(run.phase)});gallery.refresh();
    delete window.PULAU_GLB;
    if(window.PULAU_EXTRAS)for(const id of names)delete window.PULAU_EXTRAS[id];
    failed=false;enableWorldControls(true);$('.hud-top').hidden=false;$('.hud-bottom').hidden=false;
    $('#loading').hidden=true;syncUI();placeLabels();
    function startJourney(){
      if(active||arrival.active||failed||sharedProject&&!stored.player)return;
      if(stored.player){
        if(passportStore.recovered)notify('Paspor dipulihkan dari salinan terbaru.');
        if(atRack())rackFocus=simTime+1.4;
        if(nearHome()||insideHome())faceHome();
        begin();
        if(gear&&(atRack()||nearWater()))ocean.walk(true);
        if(onLand){
          trip.select(null);saveSession();
        }else if(resumeSea){
          engine.setState({view,gear});
          ocean.start(stored.sea.mode,stored.sea.journey,true);
        }else if(resumeRoom){
          enterRoom(previousRoom.id);
          const {x,z,heading}=previousRoom;
          if([x,z,heading].every(Number.isFinite)&&Math.abs(x)<=5.42&&z>=-1.62&&z<=3.55){
            Object.assign(indoor,{x,z,heading});saveSession();
          }
        }else if(company.guest&&stored.walkingGuestHome===true&&!insideHome()){
          walkHome('inside');
        }
      }
      else if(stored.arrivalSeen||reduced.matches||!engine.hasModel('launch')||!engine.hasModel('terrace')){
        stepAshore(window.IslandArrival.sample(window.IslandArrival.duration));
      }else{
        // Closing the tab before docking should not force another crossing.
        persist({...passportStore.data,arrivalSeen:true});
        arrival.start();
      }
    }
    if(panel.open)panel.addEventListener('close',startJourney,{once:true});
    else startJourney();
    restartLoop();
    for(const id of ['home','beach'])loadExtra(id).catch(()=>{});
    loadExtra('toy').catch(()=>{});
    loadExtra('bench').catch(()=>{});
    loadExtra('map-table').catch(()=>{});
  }
  let mounting=false;
  function openWorld(onLand=false){
    if(mounting||engine)return;
    mounting=true;
    mount(onLand).catch(err=>{
      console.error(err);
      onError('Browser kesulitan menampilkan peta. Muat ulang halaman untuk mencoba kembali.');
    }).finally(()=>{mounting=false});
  }
  $('#retry-map').addEventListener('click',()=>openWorld());
  window.addEventListener('online',()=>{
    if(engine&&!failed)for(const id of ['home','beach','toy'])loadExtra(id).catch(()=>{});
  });
  syncUI();
  // A shared project URL can be read without downloading the island.
  if(portfolioVisible){
    enableWorldControls(false);
    panel.addEventListener('close',()=>openWorld(),{once:true});
  }else openWorld();
})();
