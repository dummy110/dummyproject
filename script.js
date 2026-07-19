// ================= GENERATOR ALAM =================
const starsContainer = document.getElementById('stars-container');
const hill = document.getElementById('hill');
const grassContainer = document.getElementById('grass-container');
const leavesContainer = document.getElementById('leaves-container');

for (let i = 0; i < 80; i++) {
    let star = document.createElement('div');
    star.className = 'star';
    star.style.top = Math.random() * 60 + '%'; 
    star.style.left = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 2 + 's';
    starsContainer.appendChild(star);
}
for (let i = 0; i < 3; i++) {
    let meteor = document.createElement('div');
    meteor.className = 'shooting-star';
    meteor.style.top = Math.random() * 20 + '%';
    meteor.style.right = Math.random() * 50 + '%';
    meteor.style.animationDelay = Math.random() * 5 + 's';
    starsContainer.appendChild(meteor);
}
for (let i = 0; i < 15; i++) {
    let firefly = document.createElement('div');
    firefly.className = 'firefly';
    firefly.style.top = Math.random() * 100 + '%';
    firefly.style.left = Math.random() * 100 + '%';
    hill.appendChild(firefly);
}
for (let i = 0; i < 150; i++) {
    let grass = document.createElement('div');
    grass.className = 'grass-blade';
    grass.style.left = Math.random() * 100 + '%';
    grass.style.height = (15 + Math.random() * 25) + 'px';
    grass.style.animationDelay = Math.random() * 3 + 's';
    grass.style.bottom = (85 + Math.random() * 15) + '%';
    grassContainer.appendChild(grass);
}

// ================= GENERATOR DAUN (REVISI 4: LEBIH RIMBUN) =================
const branchTips = [
    {x: 40, y: 310}, {x: 50, y: 210}, {x: 40, y: 240}, {x: 100, y: 200}, {x: 30, y: 120},
    {x: 150, y: 90}, {x: 150, y: 20}, {x: 300, y: 40}, {x: 330, y: 0}, {x: 450, y: 70},
    {x: 450, y: 20}, {x: 560, y: 300}, {x: 550, y: 200}, {x: 570, y: 110}, {x: 560, y: 230},
    {x: 500, y: 190}, {x: 120, y: 290}, {x: 480, y: 280}, {x: 300, y: 180}, {x: 200, y: 150},
    {x: 400, y: 150}
];

const leafColors = [
    { c1: '#4caf50', c2: '#2e7d32' },
    { c1: '#66bb6a', c2: '#388e3c' },
    { c1: '#81c784', c2: '#43a047' },
    { c1: '#aed581', c2: '#689f38' },
    { c1: '#558b2f', c2: '#33691e' }
];

function generateLeaves() {
    branchTips.forEach(tip => {
        for (let i = 0; i < 75; i++) {
            let leaf = document.createElement('div');
            leaf.className = 'realistic-leaf';
            
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * 75;
            const x = tip.x + Math.cos(angle) * radius;
            const y = tip.y + Math.sin(angle) * radius;
            
            leaf.style.left = x + 'px';
            leaf.style.top = y + 'px';

            const width = 18 + Math.random() * 14;
            const height = width * 0.6; 
            leaf.style.width = width + 'px';
            leaf.style.height = height + 'px';

            const color = leafColors[Math.floor(Math.random() * leafColors.length)];
            const rot = Math.random() * 360;
            const scale = 0.7 + Math.random() * 0.7; 
            
            leaf.style.setProperty('--leaf-c1', color.c1);
            leaf.style.setProperty('--leaf-c2', color.c2);
            leaf.style.setProperty('--rot', rot + 'deg');
            leaf.style.setProperty('--s', scale);

            leavesContainer.appendChild(leaf);
        }
    });
}
generateLeaves();

// ================= LOGIKA TIRAI & JEDA POP UP (REVISI 1) =================
document.getElementById('startBtn').addEventListener('click', function() {
    const curtainContainer = document.getElementById('curtainContainer');
    curtainContainer.classList.add('opened');
    
    setTimeout(() => {
        document.getElementById('popup1').style.display = 'block';
        document.getElementById('wateringCanWrapper').style.display = 'block';
    }, 5000);
});

// ================= LOGIKA INTERAKSI ALAT PENYIRAM =================
const wrapper = document.getElementById('wateringCanWrapper');
const wateringCan = document.getElementById('wateringCan');
const treeWrapper = document.getElementById('treeWrapper');

const popup1 = document.getElementById('popup1');
const popup2 = document.getElementById('popup2');
const popup3 = document.getElementById('popup3');
const siramBtn = document.getElementById('siramBtn');

let isDragging = false;
let offsetX, offsetY;

function startDrag(e) {
    isDragging = true;
    let clientX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
    let clientY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
    let rect = wrapper.getBoundingClientRect();
    offsetX = clientX - rect.left;
    offsetY = clientY - rect.top;
}

function onDrag(e) {
    if (!isDragging) return;
    e.preventDefault(); 
    let clientX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
    let clientY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
    wrapper.style.left = (clientX - offsetX) + 'px';
    wrapper.style.top = (clientY - offsetY) + 'px';
    wrapper.style.bottom = 'auto'; wrapper.style.right = 'auto';
    checkCollision();
}
function endDrag() { isDragging = false; }

wateringCan.addEventListener('mousedown', startDrag);
document.addEventListener('mousemove', onDrag); document.addEventListener('mouseup', endDrag);
wateringCan.addEventListener('touchstart', startDrag, {passive: false});
document.addEventListener('touchmove', onDrag, {passive: false}); document.addEventListener('touchend', endDrag);

let hasCollided = false;
function checkCollision() {
    if (hasCollided) return;
    const canRect = wateringCan.getBoundingClientRect();
    const treeRect = treeWrapper.getBoundingClientRect();
    
    const isOverlapping = !(
        canRect.right < treeRect.left || canRect.left > treeRect.right || 
        canRect.bottom < treeRect.top || canRect.top > treeRect.bottom
    );
    
    if (isOverlapping) {
        hasCollided = true; isDragging = false; 
        popup1.style.display = 'none'; popup2.style.display = 'block';
    }
}

// ================= LOGIKA MENYIRAM & PERTUMBUHAN =================
let waterInterval;
let fireworkInterval;

siramBtn.addEventListener('click', function() {
    const input = document.getElementById('userInput').value;
    if(input.trim() === '') { alert('Ceritakan sedikit usahamu sebelum menyiram pohon ini!'); return; }
    
    popup2.style.display = 'none';
    
    const treeRect = treeWrapper.getBoundingClientRect();
    
    wrapper.style.left = (treeRect.left + (treeRect.width / 2) + 35) + 'px';
    wrapper.style.top = (treeRect.top + treeRect.height - 150) + 'px';
    wrapper.style.right = 'auto'; wrapper.style.bottom = 'auto';
    wrapper.classList.add('pouring');
    
    waterInterval = setInterval(() => {
        let drop = document.createElement('div');
        drop.className = 'water-drop';
        drop.style.left = (Math.random() * 6 - 3) + 'px';
        const waterStream = document.getElementById('waterStream');
        if(waterStream) {
            waterStream.appendChild(drop);
            setTimeout(() => drop.remove(), 800);
        }
    }, 100);

    treeWrapper.classList.add('growing');

    setTimeout(() => {
        clearInterval(waterInterval);
        wrapper.style.display = 'none';
        popup3.style.display = 'block';
        startLoopingFireworks(); 
    }, 10000); 
});

// ================= LOGIKA REVISI 4: SETELAH POP UP 3 & PETI HARTA =================
const selesaiBtn = document.getElementById('selesaiBtn');
const popup4 = document.getElementById('popup4');
const claimBtn = document.getElementById('claimBtn');
const treasureChestWrapper = document.getElementById('treasureChestWrapper');

selesaiBtn.addEventListener('click', () => { 
    popup3.style.display = 'none'; 
    setTimeout(() => {
        popup4.style.display = 'block';
    }, 3000);
});

claimBtn.addEventListener('click', () => {
    popup4.style.display = 'none';
    treasureChestWrapper.style.display = 'block';
    setTimeout(() => {
        treasureChestWrapper.classList.add('chest-appear');
    }, 50);
    setTimeout(() => {
        treasureChestWrapper.classList.add('chest-shaking');
    }, 3000);
});

// ================= KEMBANG API LEBIH BESAR & LOOPING TERUS =================
function startLoopingFireworks() {
    const fireworksContainer = document.getElementById('fireworks-container');
    const colors = ['#ff769f', '#a3de3b', '#fff880', '#74b9ff', '#ffb3d1', '#ff9f43', '#00d2d3'];

    fireworkInterval = setInterval(() => {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * (window.innerHeight * 0.45);
        
        for (let i = 0; i < 40; i++) {
            let spark = document.createElement('div');
            spark.className = 'firework-spark';
            spark.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            spark.style.left = x + 'px'; 
            spark.style.top = y + 'px';
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 190 + 60; 
            
            spark.style.setProperty('--tx', `${Math.cos(angle) * velocity}px`);
            spark.style.setProperty('--ty', `${Math.sin(angle) * velocity}px`);
            
            fireworksContainer.appendChild(spark);
            setTimeout(() => spark.remove(), 2000); 
        }
    }, 600); 
}

// ================= LOGIKA NAVIGASI PAGE 01, PAGE 02 & HELP =================

const treasureChest = document.getElementById('treasureChestWrapper');
if (treasureChest) {
    treasureChest.removeAttribute('href');
    treasureChest.addEventListener('click', (e) => {
        e.preventDefault();
        switchToPage01();
    });
}

const skipBtn = document.getElementById('skipBtn');
if (skipBtn) {
    skipBtn.addEventListener('click', () => {
        if(typeof waterInterval !== 'undefined') clearInterval(waterInterval);
        if(typeof fireworkInterval !== 'undefined') clearInterval(fireworkInterval);
        
        const canWrap = document.getElementById('wateringCanWrapper');
        if (canWrap) canWrap.style.display = 'none';
        document.querySelectorAll('.popup-container').forEach(pop => pop.style.display = 'none');
        
        switchToPage01();
    });
}

function switchToPage01() {
    const scene = document.querySelector('.scene-container');
    if(scene) scene.style.display = 'none';
    
    document.getElementById('page01').style.display = 'flex';
    document.getElementById('page02').style.display = 'none';
}

// ================= DATABASE SURAT =================
const letterData = {
    'maba': [
        { id: '01', content: 'Hi maba UNHAS! sekali lagi selamat yaa udah berhasil jadi maba! gak kerasa bgt ya, tiba-tiba lu udh lolos SNBT aja pdhl kemarin msh bbrp kali gue temenin bljr di tomoro. Perjuangan lu ga berasa buat gue sih wkwk, tpi buat lu mungkin satu tahun kemarin bener-bener melelahkan ya? hamdallahnya perjuangan lu ga sia-sia yah. Jujurly gue bangga bgt bisa liat lu msk top ptn. Pas tau lu masuk unhas gue pgn bgt ngucapin langsung, tpi saat itu gue terlalu hancur dan gada tenaga buat chat lu, maaf yaa. Btw gimana rasanya ngurus daful, cari kos, dll wkwk seru ga? impian lu buat ngerantau akhirnya ke sampean ya wkwk. Semangat deh menjalani hari-hari menjadi anak kos itu, semoga dijauhkan dari hantu-hantu dan dijauhkan dari drama anak kos-kosan aowkwk.<br><br>Gue rasa lu pasti masih blm sepenuhnya move on dari UGM yah? tpi percaya aja put sama takdir Allah dan jangan pernah ada rasa gak bersyukur sedikit pun atas apa yang udh diberikan-NYA, karena takdir Allah ga mungkin salah kan? dan kalau lu ga bersyukur dgn yg skrng bisa aja Allah ambil lagi. Dan inget kalau ada org yg bilang pencapaian lu ini biasa aja, gausah dengerin anyingg. Selalu pake prinsip stoicism okehh! Surat ini gue peruntukkan untuk lu baca sebelum lu flight sih. Jadi surat yg 02 lu baca pas udh sampe sana aja ye. Intinya congrastt ya udh berhasil masuk  top ptn!  :D' },
        { id: '02', content: 'Haloo, lu udh mau ospek yah? udh dpt temen blm? klo blm ya bergaul anjr. Bercanda, semangat yh menjalani masa-masa ospek yang menguras tenaga itu. Di masa-masa ini penting bgt buat lu dapet kenalan temen dan kating sebanyak-banyaknya. Catet nomor meraka, percaya deh itu bakal ngebantu bgt smt 1 lu. Adaptasi di sana susah ga? gue harap lu bisa langsung punya banyak temen. Tapi kalau belum juga gpp bgt, klo lu ketemu anomali-anomali ngeselin pls bgt gausah diladenin apalagi dipikirin krn cmn buang waktu aja. Menurut gue smt 1 ini masa krusial dan gue bnyk penyesalan di sini. Lu harus bisa jaga pikiran lu dari orang-orang negatif, masalah sepele bener-bener gausah dipikirin deh.<br><br>Gue tau lu anaknya aktif dan itu bagus, tpi jgn sampe terlena ya. Ikut UKM itu bagus tpi jgn terlalu banyak krn bakal merugi. Emang bnr bisa dpt kenalan, tpi caranya ga cmn dari itu aja. Jadi pinter-pinter yaa. Oh iya, pinter-pinter cari teman-teman deket yah, sebisa mungkin cari yg lbh pinter dri lu. Jangan merasa senang klo lu lbh pinter dripada tmn-tmn lu. Artinya lu salah sirkel dan bisa aja itu jadi boomerang buat lu kedepannya. Bukan berarti ngejauhin yg lain tpi selektif aja dan lainnya jadiin temen yg sekedar kenal aja. Perluas pertemanan bakal sangat berguna ketika lu udh mau UTS/UAS, percaya gueh. Semangattt yah pokoknya menjalani masa ospek ini!  :D' }
    ],
    'dokum': [
        { id: '01', content: 'wa lu sempet ke riset kan? ini gue kasih link gdrive foto, video kt<br><br><a href="https://drive.google.com/drive/folders/1E5E0a2WEwGfCCRrwfl5QK9eE4KWwUPk7?usp=drive_link" target="_blank" class="gdrive-link">📂 BUKA FOLDER GOOGLE DRIVE</a><br><br>' }
    ],
    'semdih': [
        { id: '01', content: 'Halooo, lu kenapa jir bisa semdih juga? kenapasi masalah apa? ada anomali kampus? atau ada kesulitan apa? Gue juga bingung yak, jujur klo curhat ke manusia cmn bikin hati tenang sesaat jadi gue sngt merekomendasikan curhat ke Allah aja.<br><br>Gue bakal bantu sebisa gwa. Menurut gue smt 1 & smt 2 emang masa-masa paling sulit, dan klo lu udh baca ini berarti mungkin lu udh nemuin kesulitan itu ya? lu mau sedih nangis luapin ajah gpp jir. Cuman, gue mau peringatin lu klo misalnya masa-masa ini lu ga blh lemah kalau mau berhasil. Kalau alasan lu semdih krn orang, gausah dipikirin. Dan kalau alasan lu sedih karena perkuliahan, coba tenangin diri lu dulu dan ambil beberapa langkah ke belakang. Lihat pake sudut pandang lain, semua hal pasti punya solusi dan gue yakin lu pasti bisa lewatin ini. Inget ya plin plan lebih buruk daripada salah langkah. Jadi jgn sampe terpuruk dalam kesedihan. Lagian sebelumnya aja kan lu bisa lewatin gap year masa gini aja agak bisa? semangatt deh, inget "fa inna ma al-usri yusrâ" !' },
        { id: '02', content: 'Haloo lu kenapa lagi anjr, home sick kah? alay lu. Udahh gausah semdih pokok e jalan terus ajaa. Ingin surat 01 dan selalu amalin al-insyirah ajaa<br><br>semangatt yh, jujur gue cape ngetik :D' }
    ],
    'semnang': [
        { id: '01', content: 'Haloo ciee lu lgi semneng yah? kenapa tuch? apapun itu gwa ikut seneng deh. Kalau lu misalnya berhasil mencapai sesuatu congrastt yahh<br><br>Tapi inget yahh, jangan takkabur! selalu libatin Allah, karena kita gatau kpn rezeki itu akan diambil lagi sm Allah.' },
        { id: '02', content: 'HALOOOOO ciee lu semneg yh? jujurly gwa cape ngetik. Apapun itu gwa ikut seneng yach dan ingett jangan takkabur.<br><br>XOXO' }
    ],
    'bokek': [
        { id: '01', content: 'KOMCAK lu bokek? boros sih ya lu? msh bisa makan gak? kalau gak bisa, coba cari "makan darurat sulawesi" di tik tok siapa tau dpt berkat aowkwk.<br><br>XOXO.' }
    ]
};

// ================= LOGIKA NAVIGASI PAGE 01, PAGE 02 & POP-UP SURAT =================
const subEnvelopeContainer = document.getElementById('subEnvelopeContainer');
const letterModal = document.getElementById('letterModal');
const letterTitle = document.getElementById('letterTitle');
const letterBody = document.getElementById('letterBody');
const closeLetterBtn = document.getElementById('closeLetterBtn');

document.querySelectorAll('.envelope-grid-p1 .envelope-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const targetCategory = e.currentTarget.getAttribute('data-target');
        if(subEnvelopeContainer) subEnvelopeContainer.innerHTML = '';
        
        const letters = letterData[targetCategory];
        if (letters && subEnvelopeContainer) {
            letters.forEach(letter => {
                const btn = document.createElement('button');
                btn.className = 'envelope-btn sub-letter';
                btn.innerHTML = `<div class="envelope-graphic"></div><span>${letter.id}</span>`;
                
                btn.addEventListener('click', () => {
                    letterTitle.innerText = `SURAT ${letter.id} - ${targetCategory.toUpperCase()}`;
                    letterBody.innerHTML = letter.content;
                    letterModal.style.display = 'flex';
                });
                subEnvelopeContainer.appendChild(btn);
            });
        }
        document.getElementById('page01').style.display = 'none';
        document.getElementById('page02').style.display = 'flex';
    });
});

if (closeLetterBtn) {
    closeLetterBtn.addEventListener('click', () => {
        letterModal.style.display = 'none';
    });
}

document.getElementById('undoBtn').addEventListener('click', () => {
    document.getElementById('page02').style.display = 'none';
    document.getElementById('page01').style.display = 'flex';
});

// ================= FUNGSI MODAL HELP (DIPERBAIKI) =================
function showHelp(id) {
    const modal = document.getElementById(`helpModal${id}`);
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeHelp(id) {
    const modal = document.getElementById(`helpModal${id}`);
    if (modal) {
        modal.style.display = 'none';
    }
}