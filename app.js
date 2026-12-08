// Urutan data = urutan gambar saat compile targets.mind (index 0, 1, 2, ...)
const KOMPONEN = [
  {nama:"Motherboard", model:"models/motherboard.glb", warna:"#2e7d4f", fungsi:"Papan sirkuit utama yang menghubungkan semua komponen agar bisa saling berkomunikasi.", spek:"Contoh: ATX, soket AM5/LGA1700, 4 slot RAM"},
  {nama:"Processor (CPU)", model:"models/cpu.glb", warna:"#c9a227", fungsi:"Otak komputer. Menjalankan instruksi program dan memproses data.", spek:"Contoh: 6 core / 12 thread, 3.6 GHz"},
  {nama:"RAM", model:"models/ram.glb", warna:"#3b6fd4", fungsi:"Memori sementara yang menyimpan data program yang sedang berjalan agar akses cepat.", spek:"Contoh: DDR4/DDR5, 16 GB"},
  {nama:"VGA / GPU", model:"models/gpu.glb", warna:"#b23a48", fungsi:"Memproses grafis dan mengirim gambar ke monitor. Penting untuk game dan desain.", spek:"Contoh: 8 GB GDDR6"},
  {nama:"Power Supply (PSU)", model:"models/psu.glb", warna:"#555555", fungsi:"Mengubah listrik AC dari stopkontak menjadi DC dan membagikannya ke semua komponen.", spek:"Contoh: 550 W, 80+ Bronze"},
  {nama:"SSD / HDD", model:"models/storage.glb", warna:"#7a4fb5", fungsi:"Penyimpanan permanen untuk sistem operasi, aplikasi, dan file. Data tetap ada saat PC mati.", spek:"Contoh: SSD NVMe 512 GB"},
  {nama:"Cooling Fan", model:"models/fan.glb", warna:"#1fa3b8", fungsi:"Mengalirkan udara untuk membuang panas dari prosesor dan casing supaya tidak overheat.", spek:"Contoh: 120 mm, 1500 RPM"},
  {nama:"Casing", model:"models/casing.glb", warna:"#8a8f98", fungsi:"Rangka pelindung yang menampung semua komponen dan mengatur aliran udara.", spek:"Contoh: Mid Tower ATX"}
];

const scene = document.getElementById("scene");
const info = document.getElementById("info");
const statusEl = document.getElementById("status");
let aktif = null; // entitas model yang sedang terlihat

KOMPONEN.forEach((k, i) => {
  const target = document.createElement("a-entity");
  target.setAttribute("mindar-image-target", "targetIndex: " + i);

  const wrap = document.createElement("a-entity");
  wrap.setAttribute("position", "0 0 0.1");
  wrap.setAttribute("scale", "1 1 1");
  wrap.setAttribute("animation", "property: rotation; to: 0 360 0; dur: 12000; easing: linear; loop: true");

  const model = document.createElement("a-entity");
  model.classList.add("clickable");
  model.setAttribute("gltf-model", "url(" + k.model + ")");
  model.setAttribute("scale", "0.6 0.6 0.6");
  // Jika file .glb belum ada, tampilkan kotak berwarna sebagai pengganti
  model.addEventListener("model-error", () => {
    model.removeAttribute("gltf-model");
    model.setAttribute("geometry", "primitive: box; width: 1; height: 0.25; depth: 1");
    model.setAttribute("material", "color: " + k.warna + "; metalness: 0.3; roughness: 0.6");
  });
  model.addEventListener("click", () => tampilInfo(k));

  const label = document.createElement("a-text");
  label.setAttribute("value", k.nama);
  label.setAttribute("align", "center");
  label.setAttribute("position", "0 0.9 0");
  label.setAttribute("width", "2.2");
  label.setAttribute("color", "#ffffff");

  wrap.appendChild(model);
  target.appendChild(wrap);
  target.appendChild(label);
  target.addEventListener("targetFound", () => { aktif = wrap; statusEl.style.display = "none"; });
  target.addEventListener("targetLost", () => {
    if (aktif === wrap) aktif = null;
    info.classList.add("hidden");
    statusEl.style.display = "block";
  });
  scene.appendChild(target);
});

function tampilInfo(k) {
  document.getElementById("i-name").textContent = k.nama;
  document.getElementById("i-func").textContent = k.fungsi;
  document.getElementById("i-spec").textContent = k.spek;
  info.classList.remove("hidden");
}
document.getElementById("close").onclick = () => info.classList.add("hidden");

// Mulai AR setelah user menekan tombol (butuh interaksi user untuk izin kamera)
document.getElementById("start").onclick = async () => {
  document.getElementById("intro").style.display = "none";
  try {
    await scene.systems["mindar-image-system"].start();
    statusEl.style.display = "block";
    document.getElementById("help-btn").style.display = "block";
  } catch (e) {
    alert("Kamera tidak bisa dibuka. Pastikan izin kamera aktif dan halaman dibuka lewat HTTPS.");
    document.getElementById("intro").style.display = "flex";
  }
};
document.getElementById("help-btn").onclick = () => { document.getElementById("intro").style.display = "flex"; };

// Zoom: cubit dua jari
let jarakAwal = 0, skalaAwal = 1;
const jarak = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
window.addEventListener("touchstart", e => {
  if (e.touches.length === 2 && aktif) { jarakAwal = jarak(e.touches); skalaAwal = aktif.object3D.scale.x; }
}, {passive:true});
window.addEventListener("touchmove", e => {
  if (e.touches.length === 2 && aktif && jarakAwal) {
    const s = Math.min(3, Math.max(0.4, skalaAwal * jarak(e.touches) / jarakAwal));
    aktif.object3D.scale.set(s, s, s);
  }
}, {passive:true});
window.addEventListener("touchend", () => { jarakAwal = 0; });
