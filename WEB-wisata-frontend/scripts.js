const dataWisata = [
 { id: 'bromo', nama: 'Gunung Bromo', lokasi: 'Probolinggo', kategori: 'alam', img: 'Bromo Mountain 🌄🇮🇩.jpeg', desc: 'Ikon wisata Jawa Timur dengan panorama sunrise dan lautan pasir. Cocok untuk fotografi dan trekking ringan.'},
 { id: 'ijen', nama: 'Kawah Ijen', lokasi: 'Banyuwangi', kategori: 'alam', img: 'Blue Fire, Ijen Crater.jpeg', desc: 'Dikenal dengan fenomena blue fire dan danau kawah berwarna toska. Pengalaman malam hari yang menantang.'},
 { id: 'tumpak', nama: 'Air Terjun Tumpak Sewu', lokasi: 'Lumajang', kategori: 'alam', img: 'Thousand Waterfall, East Java_ Indonesia.jpeg', desc: 'Air terjun spektakuler dengan formasi melingkar. Populer untuk trekking dan foto panorama.'},
 { id: 'papuma', nama: 'Pantai Papuma', lokasi: 'Jember', kategori: 'alam', img: 'Pantai Tanjung Papuma Jember.jpeg', desc: 'Pasir putih, batu karang besar, dan sunrise memukau. Suasana tenang untuk bersantai.'},
 { id: 'jatim3', nama: 'Jatim Park 3', lokasi: 'Batu', kategori: 'modern', img: '🦖🦖.jpg', desc: 'Taman hiburan modern dengan wahana edukatif dan teknologi tinggi — cocok untuk keluarga.'},
 { id: 'bns', nama: 'Batu Night Spectacular', lokasi: 'Batu', kategori: 'modern', img: 'Batu Night Spectacular.jpg', desc: 'Destinasi malam dengan lampu warna-warni, wahana dan area kuliner.'},
 { id: 'museum', nama: 'Museum Angkut', lokasi: 'Batu', kategori: 'modern', img: 'Paket Wisata Museum Angkut Malang.jpg', desc: 'Museum transportasi tematik, spot foto populer, edukasi sejarah kendaraan.'},
 { id: 'ekopark', nama: 'Batu Ekonomis Park', lokasi: 'Batu', kategori: 'modern', img: 'batu ekonomis park.jpeg', desc: 'Perpaduan wisata alam, edukasi, dan pasar kreatif UMKM lokal.'},
 { id: 'semeru', nama: 'Pendakian Gunung Semeru', lokasi: 'Lumajang', kategori: 'adventure', img: 'at semeru mountain.jpg', desc: 'Gunung tertinggi di Jawa dengan pemandangan Ranu Kumbolo — pendakian menantang.'},
 { id: 'pekalen', nama: 'Rafting Sungai Pekalen', lokasi: 'Probolinggo', kategori: 'adventure', img: '116e095dddb980642b99fa238bc3ac37.jpg', desc: 'Arung jeram menantang di sungai dengan pemandangan tebing dan gua.'},
 { id: 'kaliandra', nama: 'Kaliandra Batu Adventure', lokasi: 'Pasuruan', kategori: 'adventure', img: 'kaliandra batu.webp', desc: 'Outbound, camping dan pelatihan di hutan pinus sejuk.'},
 { id: 'ecogreen', nama: 'Eco Green Park', lokasi: 'Batu', kategori: 'edukasi', img: 'Tempat-Tempat Menarik di Eco Green Park Malang.jpg', desc: 'Wisata edukasi bertema lingkungan dan konservasi.'},
 { id: 'kbs', nama: 'Kebun Binatang Surabaya', lokasi: 'Surabaya', kategori: 'edukasi', img: 'zoo.jpg', desc: 'Koleksi ratusan spesies dengan suasana teduh dan edukatif.'},
 { id: 'jatim2', nama: 'Jatim Park 2', lokasi: 'Batu', kategori: 'edukasi', img: 'download (1).jpg', desc: 'Museum Satwa dan Batu Secret Zoo dengan konsep belajar sambil bermain.'}
];

let favorites = JSON.parse(localStorage.getItem('fav_wisata') || '[]');

const listEl = document.getElementById('list');
const countEl = document.getElementById('count');
const notfoundEl = document.getElementById('notfound');
const favEl = document.getElementById('favorites');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalLok = document.getElementById('modal-lokasi');
const modalDesc = document.getElementById('modal-desc');
const modalFavBtn = document.getElementById('modal-fav');

let currentModalId = null;

function saveFav(){
 localStorage.setItem('fav_wisata', JSON.stringify(favorites));
}

function renderCount(n){
 countEl.textContent = n;
}

function createCard(item){
 const card = document.createElement('article');
 card.className = 'card';
 card.innerHTML = `
   <div class="media"><img src="${item.img}" alt="${item.nama}"></div>
   <div class="body">
     <h3>${item.nama}</h3>
     <p class="loc">${item.lokasi}</p>
     <div class="meta">
       <div><button class="btn detail" data-id="${item.id}">Detail</button></div>
       <div><button class="btn fav" data-id="${item.id}">Tambah Favorite</button></div>
     </div>
   </div>`;
 return card;
}

function renderList(items){
 listEl.innerHTML = '';
 if(!items || items.length === 0){
   notfoundEl.style.display = 'block';
   renderCount(0);
   return;
 }
 notfoundEl.style.display = 'none';
 const frag = document.createDocumentFragment();
 items.forEach(it=>frag.appendChild(createCard(it)));
 listEl.appendChild(frag);
 renderCount(items.length);
}

function openModal(id){
 const item = dataWisata.find(d=>d.id === id);
 if(!item) return;
 currentModalId = id;
 modalImg.src = item.img;
 modalTitle.textContent = item.nama;
 modalLok.textContent = item.lokasi;
 modalDesc.textContent = item.desc;
 modal.style.display = 'flex';
}

function closeModal(){
 modal.style.display = 'none';
 currentModalId = null;
}

function addFavoriteById(id){
 const item = dataWisata.find(d=>d.id === id);
 if(!item) return;
 if(favorites.some(f=>f.id === id)) return;
 favorites.push(item);
 saveFav();
 renderFavs();
}

function removeFavoriteById(id){
 favorites = favorites.filter(f=>f.id !== id);
 saveFav();
 renderFavs();
}

function renderFavs(){
 favEl.innerHTML = '';
 if(favorites.length === 0){
   favEl.innerHTML = '<p class="empty">Belum ada favorite</p>';
   return;
 }
 favorites.forEach(f=>{
   const el = document.createElement('div');
   el.className = 'fav-item';
   el.innerHTML = `<img src="${f.img}" alt="${f.nama}"><div><strong>${f.nama}</strong><small style="color:var(--muted)">${f.lokasi}</small></div><button class="btn fav" data-remove="${f.id}">Hapus</button>`;
   favEl.appendChild(el);
 });
}

document.addEventListener('click', function(e){
 const det = e.target.closest('button.detail');
 if(det){
   openModal(det.getAttribute('data-id'));
   return;
 }
 const favBtn = e.target.closest('button.fav');
 if(favBtn && favBtn.hasAttribute('data-id')){
   addFavoriteById(favBtn.getAttribute('data-id'));
   return;
 }
 if(favBtn && favBtn.hasAttribute('data-remove')){
   removeFavoriteById(favBtn.getAttribute('data-remove'));
   return;
 }
});

document.getElementById('close').addEventListener('click', closeModal);

modal.addEventListener('click', function(e){
 if(e.target === modal) closeModal();
});

modalFavBtn.addEventListener('click', function(){
 if(currentModalId) addFavoriteById(currentModalId);
});

const searchInput = document.getElementById('search');
const kategori = document.getElementById('kategori');

function applyFilters(){
 const q = searchInput.value.trim().toLowerCase();
 const k = kategori.value;
 let result = dataWisata.slice();
 if(k !== 'all') result = result.filter(d=>d.kategori === k);
 if(q) result = result.filter(d=>d.nama.toLowerCase().includes(q));
 renderList(result);
}

searchInput.addEventListener('input', applyFilters);
kategori.addEventListener('change', applyFilters);

renderList(dataWisata);
renderFavs();
