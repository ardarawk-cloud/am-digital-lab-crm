/* NADMO STUDIO | Central Marketing & Project Catalog v1.0
   Public promotion data; do not store credentials, client data, private report URLs.
   To add/change an advertisement for the NADMO ecosystem, edit CAMPAIGNS here.
   Websites can embed <div data-nadmo-ad-slot></div> with this script from nadmo.id. */
(function () {
  "use strict";
  const base = "https://nadmo.id";
  const projects = [
    {name:"PAPA SAUCE LAB", type:"Business System", status:"Operasional · iterasi", filter:"systems", image:"/portfolio/apk-papa-sauce-lab.svg", desc:"Sistem internal operasional kuliner: stok bahan baku, pengeluaran, pembagian kategori biaya, laporan outlet dan dashboard manajemen. Data laporan bersifat privat."},
    {name:"PPS KERTHA WISESA", type:"Community Platform", status:"Pengembangan aktif", filter:"systems", symbol:"KW", url:"https://kerthawisesa.nadmo.id/", desc:"Website organisasi, membership digital E-KTA/E-KTPG, profil anggota dan aplikasi laporan kas untuk perguruan di Pemecutan, Denpasar."},
    {name:"BALI WEDDING DJ", type:"Business Website", status:"Migrasi booking", filter:"websites", image:"/portfolio/business-bwd.png", url:"https://bookbwd.nadmo.id/", desc:"Website layanan DJ profesional dan alur inquiry/booking acara, dengan migrasi infrastruktur Cloudflare."},
    {name:"NADMO LIVE", type:"Digital Platform", status:"Beta", filter:"platforms", symbol:"LIVE", url:"https://live.nadmo.id/app/", desc:"Platform livestreaming independen berbasis web dan Android; sejumlah fitur komersial masih dalam pengembangan."},
    {name:"AM STUDIO COMICS", type:"Publishing Platform", status:"Pengembangan aktif", filter:"platforms", image:"/portfolio/apk-am-studio-comic.svg", url:"https://comics.nadmo.id/", desc:"Publisher komik digital dengan katalog serial, pembaca web/PWA, serta workflow produksi dan publikasi."},
    {name:"MILLENNIUM ERA", type:"Digital Archive", status:"Arsip publik", filter:"platforms", symbol:"ME", url:"https://millennium.nadmo.id/", desc:"RAVE ARCHIVE: dokumentasi musik, flyer, klub, dan kultur rave era 1990–2000-an."},
    {name:"AM SOUND RENTAL", type:"Business Website", status:"Layanan", filter:"websites", image:"/portfolio/business-amsound.png", url:"https://amsound.nadmo.id/", desc:"Presentasi jasa rental sound system dan kebutuhan audio event melalui website bisnis."},
    {name:"BRUSH BY YUDA", type:"Client Website", status:"Portofolio klien", filter:"websites", image:"/portfolio/work-brush-by-yuda.png", url:"https://brushbyyuda.nadmo.id/", desc:"Website makeup artist dan hair stylist: layanan, portfolio dan akses pemesanan pelanggan."},
    {name:"BROW LASH", type:"Client Website", status:"Portofolio klien", filter:"websites", image:"/portfolio/work-browlash.svg", url:"https://browlash.nadmo.id/", desc:"Website layanan brow, lash dan nail dengan katalog layanan dan kontak pelanggan."},
    {name:"ZUZU FAMILY HOUSE", type:"Website Showcase", status:"Preview", filter:"websites", image:"/portfolio/work-zuzu.png", desc:"Konsep website hospitality dan akomodasi; preview pekerjaan, bukan klaim reservasi produksi."},
    {name:"BALI NIGHTLIFE CONNECT", type:"Digital Platform", status:"Pengembangan", filter:"platforms", image:"/portfolio/business-balinightlifeconnect.png", url:"https://balinightlifeconnect.nadmo.id/", desc:"Platform layanan nightlife dan penyedia jasa dengan rancangan sistem berlangganan."},
    {name:"STAYINK", type:"Digital Platform", status:"Pengembangan", filter:"platforms", image:"/portfolio/business-stayink.png", url:"https://stayink.nadmo.id/", desc:"Produk hospitality dan travel yang dikembangkan bertahap; tidak diklaim sudah menerima pembayaran otomatis."},
    {name:"ROAMINK", type:"eSIM Platform", status:"Integrasi / prarilis", filter:"platforms", image:"/portfolio/business-roamink.png", url:"https://roamink.nadmo.id/", desc:"Platform eSIM perjalanan dengan integrasi produk dan transaksi yang masih dalam proses pengujian."},
    {name:"BIDIGI", type:"Digital Commerce", status:"Integrasi / prarilis", filter:"systems", symbol:"BD", desc:"Sistem penjualan produk digital terhubung ke Digiflazz; pengujian transaksi dan deposit masih menjadi prasyarat."}
  ];
  const campaigns = [
    {name:"NADMO STUDIO", type:"WEBSITE · APPS · SYSTEMS · AI", title:"Bangun bisnis digital lebih profesional", desc:"Satu studio untuk website bisnis, Android, sistem operasional dan automasi.", href:base+"/#start", label:"Konsultasi di NADMO STUDIO", symbol:"N"},
    {name:"PAPA SAUCE LAB", type:"STUDI KASUS · SISTEM F&B", title:"Dari stok ke laporan operasional", desc:"Contoh sistem bisnis yang dibangun mengikuti kebutuhan lapangan.", href:base+"/#project-hub", label:"Lihat Hasil Project", image:"/portfolio/apk-papa-sauce-lab.svg"},
    {name:"BALI WEDDING DJ", type:"ENTERTAINMENT · WEDDING", title:"Bali Wedding DJ", desc:"Layanan DJ event dan wedding dengan website inquiry dan booking.", href:"https://bookbwd.nadmo.id/", label:"Lihat Layanan", image:"/portfolio/business-bwd.png"},
    {name:"AM SOUND RENTAL", type:"EVENT · AUDIO SERVICE", title:"AM Sound Rental", desc:"Kebutuhan sound system dan audio event di Bali.", href:"https://amsound.nadmo.id/", label:"Lihat Layanan", image:"/portfolio/business-amsound.png"},
    {name:"PPS KERTHA WISESA", type:"COMMUNITY · DIGITAL MEMBERSHIP", title:"Digitalisasi Organisasi", desc:"Website perguruan, membership digital, dan sistem transparansi kas.", href:"https://kerthawisesa.nadmo.id/", label:"Lihat Website", symbol:"KW"},
    {name:"MILLENNIUM ERA", type:"ARCHIVE · MUSIC CULTURE", title:"RAVE ARCHIVE", desc:"The Sound. The Scene. The Memory. Arsip digital kultur rave.", href:"https://millennium.nadmo.id/", label:"Buka Arsip", symbol:"ME"},
    {name:"AM STUDIO COMICS", type:"COMICS · DIGITAL PUBLISHING", title:"Komik Digital AM STUDIO", desc:"Jelajahi katalog dan cerita original di platform komik digital.", href:"https://comics.nadmo.id/", label:"Jelajahi Komik", image:"/portfolio/apk-am-studio-comic.svg"},
    {name:"NADMO LIVE", type:"BETA · LIVESTREAMING", title:"Platform Live Independen", desc:"Ekosistem web dan Android dalam tahap beta. Tidak semua fitur komersial aktif.", href:"https://live.nadmo.id/app/", label:"Lihat Versi Beta", symbol:"LIVE"}
  ];
  window.NADMO_MARKETING = Object.freeze({projects, campaigns, version:"2026-11-30"});
  const e = s => String(s||"").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const asset = path => path && path.startsWith("/") ? base+path : path;
  const icon = item => item.image
    ? '<img src="'+e(asset(item.image))+'" alt="'+e(item.name)+' preview" loading="lazy">'
    : '<span class="marketing-symbol" aria-hidden="true">'+e(item.symbol||item.name.slice(0,2))+'</span>';
  const target = href => /^https?:/.test(href) && !href.startsWith(base) ? ' target="_blank" rel="noopener noreferrer"' : "";
  const grid = document.getElementById("marketingProjectGrid");
  if (grid) {
    const filters = document.getElementById("marketingProjectFilters");
    if(filters) {
      filters.addEventListener("click", evt => {
        const btn=evt.target.closest("button[data-filter]");
        if(!btn)return;
        filters.querySelectorAll("button").forEach(b=>{b.classList.toggle("active", b===btn);b.setAttribute("aria-pressed",b===btn?"true":"false")});
        const filter=btn.dataset.filter;
        grid.querySelectorAll(".marketing-card").forEach(card=>{card.hidden=filter!=="all" && card.dataset.filter!==filter});
      });
    }
    grid.innerHTML=projects.map(p=>'<article class="marketing-card" data-filter="'+e(p.filter)+'">'
      +'<div class="marketing-card-visual">'+icon(p)+'</div>'
      +'<div class="marketing-card-body"><div class="marketing-card-meta"><span>'+e(p.type)+'</span><small>'+e(p.status)+'</small></div>'
      +'<h3>'+e(p.name)+'</h3><p>'+e(p.desc)+'</p>'
      +(p.url?'<a href="'+e(p.url)+'"'+target(p.url)+'>Lihat Project ↗</a>':'<span class="marketing-private">Detail tersedia saat konsultasi</span>')
      +'</div></article>').join("");
  }
  const track=document.querySelector("#businessSlider .business-slider-track");
  if(track)track.innerHTML=campaigns.map((p,i)=>'<a class="business-slide'+(i===0?' is-active':'')+'" href="'+e(p.href)+'"'+target(p.href)+' data-brand="'+e(p.name)+'">'
    +'<div class="business-slide-copy"><span class="business-slide-type">'+e(p.type)+'</span><h3>'+e(p.title)+'</h3><p>'+e(p.desc)+'</p><b>'+e(p.label)+' ↗</b></div>'
    +(p.image?'<div class="business-slide-preview">'+icon(p)+'</div>':'<div class="business-slide-mark">'+e(p.symbol||"N")+'</div>')
    +'</a>').join("");
  // Optional portable brand advertisement block, reused on other NADMO websites via the same script.
  document.querySelectorAll("[data-nadmo-ad-slot]").forEach((slot,idx)=>{
    const chosen=slot.dataset.nadmoAdBrand && campaigns.find(p=>p.name.toLowerCase()===slot.dataset.nadmoAdBrand.toLowerCase());
    const p=chosen || campaigns[idx%campaigns.length];
    slot.innerHTML='<a class="nadmo-external-ad" href="'+e(p.href)+'"'+target(p.href)+'><span class="nadmo-external-ad-tag">NADMO STUDIO · FEATURED</span><strong>'+e(p.title)+'</strong><small>'+e(p.desc)+'</small><b>'+e(p.label)+' ↗</b></a>';
  });
  if(document.querySelector("[data-nadmo-ad-slot]")) {
    const style=document.createElement("style");
    style.textContent=".nadmo-external-ad{display:flex;flex-direction:column;gap:9px;box-sizing:border-box;max-width:100%;padding:23px;border:1px solid #2b79b1;border-radius:18px;background:linear-gradient(130deg,#07111f,#102c48);color:#eff8ff;text-decoration:none;font-family:system-ui,sans-serif}.nadmo-external-ad-tag{color:#64ccff;font-weight:800;letter-spacing:.12em;font-size:10px}.nadmo-external-ad strong{font-size:20px;line-height:1.2}.nadmo-external-ad small{font-size:13px;line-height:1.6;color:#bed2e4}.nadmo-external-ad b{font-size:12px;color:#61dcff}";
    document.head.appendChild(style);
  }
})();