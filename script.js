(function () {
  "use strict";

  const cfg = SAVE_THE_DATE;
  const fullNames = cfg.namaSatu + " & " + cfg.namaDua;

  /* ---------- cover / machine ---------- */
  document.getElementById("coverEyebrow").textContent = "We Are Getting Married!";
  document.getElementById("coverNames").textContent = fullNames;
  document.getElementById("coverDate").textContent = cfg.tanggalTeks;

  const machineStripImg = document.getElementById("machineStripImg");
  machineStripImg.src = "images/machine-strip.jpg";
  machineStripImg.alt = "Strip foto photobooth " + fullNames;

  const stripOuter = document.getElementById("machineStripOuter");
  stripOuter.addEventListener("animationend", function (e) {
    if (e.animationName === "strip-emerge") {
      // lock the fully-printed height in place before switching animations,
      // otherwise swapping to the sway animation would reset it to 0
      stripOuter.style.height = "395px";
      stripOuter.classList.add("is-settling");
    }
  });

  const displayText = document.getElementById("machineDisplayText");
  setTimeout(() => {
    displayText.textContent = "READY ♥";
  }, 5100);

  /* ---------- hero ---------- */
  document.getElementById("eyebrow").textContent = cfg.eyebrow;
  document.getElementById("heroDate").textContent =
    cfg.hariTeks + ", " + cfg.tanggalTeks;
  document.getElementById("cardNames").textContent = fullNames;
  document.getElementById("cardPolaroid").src = cfg.fotoStrip[0];
  document.getElementById("cardPolaroid").alt = "Foto " + fullNames;

  /* ---------- our story (kisah kita) ---------- */
  document.getElementById("storyTitle").textContent = cfg.kisahJudul || "Kisah Kita";
  document.getElementById("storySub").textContent = cfg.kisahSub || "";

  const storyTimeline = document.getElementById("storyTimeline");
  (cfg.kisahList || []).forEach((chapter) => {
    const item = document.createElement("div");
    item.className = "story__item";

    const date = document.createElement("p");
    date.className = "story__item-date";
    date.textContent = chapter.tanggal || "";

    const title = document.createElement("p");
    title.className = "story__item-title";
    title.textContent = chapter.judul || "";

    const body = document.createElement("div");
    body.className = "story__item-body";

    if (chapter.foto) {
      const photoWrap = document.createElement("div");
      photoWrap.className = "story__item-photo";
      const img = document.createElement("img");
      img.src = chapter.foto;
      img.alt = chapter.judul || "";
      img.loading = "lazy";
      photoWrap.appendChild(img);
      body.appendChild(photoWrap);
    }

    const text = document.createElement("p");
    text.className = "story__item-text";
    text.textContent = chapter.teks || "";
    body.appendChild(text);

    item.appendChild(date);
    item.appendChild(title);
    item.appendChild(body);
    storyTimeline.appendChild(item);
  });

  /* ---------- detail card ---------- */
  document.getElementById("detailDate").textContent =
    cfg.hariTeks + ", " + cfg.tanggalTeks;
  document.getElementById("detailLocation").textContent = cfg.lokasi
    ? cfg.lokasi
    : "";
  document.getElementById("detailMessage").textContent = cfg.pesanDetail;
  document.getElementById("detailSign").textContent = "xx " + cfg.tandaTangan;

  const miniFrames = document.getElementById("miniStripFrames");
  cfg.fotoStrip.slice(0, 2).forEach((src, i) => {
    const wrap = document.createElement("div");
    wrap.className = "mini-strip__frame";
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Foto photobooth " + fullNames + " #" + (i + 1);
    img.loading = "lazy";
    wrap.appendChild(img);
    miniFrames.appendChild(wrap);
  });

  /* ---------- location card ---------- */
  document.getElementById("locationTitle").textContent = cfg.lokasiJudul;
  document.getElementById("locationName").textContent = cfg.lokasiNama;
  document.getElementById("locationAddress").textContent = cfg.lokasiAlamat;
  document.getElementById("locationNote").textContent = cfg.lokasiCatatan || "";
  const mapsBtn = document.getElementById("locationMapsBtn");
  mapsBtn.href = cfg.lokasiMapsUrl || "#";
  mapsBtn.textContent = cfg.lokasiTombol || "Buka Google Maps";

  /* ---------- countdown copy ---------- */
  document.getElementById("countdownTitle").textContent = cfg.countdownJudul;
  document.getElementById("countdownNote").textContent = cfg.countdownCatatan;
  document.getElementById("addressButton").textContent = cfg.tombolAlamat;

  /* ---------- closing photo ---------- */
  const closingPhoto = document.getElementById("closingPhoto");
  closingPhoto.style.backgroundImage = "url('" + cfg.fotoPenutup + "')";
  document.getElementById("closingNames").textContent = fullNames;
  document.getElementById("closingQTitle").textContent = cfg.pertanyaanJudul;
  document.getElementById("closingQText").textContent = cfg.pertanyaanTeks;

  const emailEl = document.getElementById("closingEmail");
  const emailLink = document.createElement("a");
  emailLink.href = "mailto:" + cfg.kontakEmail;
  emailLink.textContent = cfg.kontakEmail;
  emailEl.appendChild(emailLink);

  /* ---------- rsvp form ---------- */
  document.getElementById("rsvpTitle").textContent = cfg.formJudul;
  document.getElementById("rsvpDeadline").textContent = cfg.formBatasWaktu;

  const rsvpForm = document.getElementById("rsvpForm");
  const rsvpStatus = document.getElementById("rsvpStatus");

  rsvpForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("fullName").value.trim();
    const address = document.getElementById("mailingAddress").value.trim();
    const extra = document.getElementById("extraDetails").value.trim();

    if (!name || !address) {
      rsvpStatus.textContent = "Mohon isi nama dan alamat terlebih dahulu.";
      return;
    }

    const subject = "Alamat untuk undangan — " + name;
    const body =
      "Nama: " + name + "\nAlamat: " + address + (extra ? "\nCatatan: " + extra : "");
    const mailto =
      "mailto:" +
      encodeURIComponent(cfg.emailTujuan) +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    window.location.href = mailto;
    rsvpStatus.textContent =
      "Aplikasi email kamu akan terbuka untuk mengirim data ke " +
      cfg.emailTujuan +
      ".";
  });

  /* ---------- wishes ---------- */
  document.getElementById("wishesTitle").textContent = cfg.wishesJudul;
  document.getElementById("wishesSub").textContent = cfg.wishesSub;

  const counts = cfg.wishesCounts || { hadir: 0, tidakHadir: 0, raguRagu: 0 };
  document.getElementById("countHadir").textContent = counts.hadir;
  document.getElementById("countTidakHadir").textContent = counts.tidakHadir;
  document.getElementById("countRagu").textContent = counts.raguRagu;

  const wishesListEl = document.getElementById("wishesList");
  (cfg.wishesDaftar || []).forEach((w) => {
    const item = document.createElement("div");
    item.className = "wishes__item";
    const name = document.createElement("p");
    name.className = "wishes__item-name";
    name.textContent = w.nama;
    const text = document.createElement("p");
    text.className = "wishes__item-text";
    text.textContent = w.ucapan;
    item.appendChild(name);
    item.appendChild(text);
    wishesListEl.appendChild(item);
  });

  const wishesForm = document.getElementById("wishesForm");
  const wishesStatus = document.getElementById("wishesStatus");

  wishesForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("wishName").value.trim();
    const message = document.getElementById("wishMessage").value.trim();
    const status = document.getElementById("wishStatus").value;

    if (!name || !message) {
      wishesStatus.textContent = "Mohon isi nama dan ucapan terlebih dahulu.";
      return;
    }

    const subject = "Ucapan & konfirmasi kehadiran — " + name;
    const body =
      "Nama: " + name + "\nKonfirmasi: " + status + "\nUcapan: " + message;
    const mailto =
      "mailto:" +
      encodeURIComponent(cfg.emailTujuan) +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    window.location.href = mailto;
    wishesStatus.textContent =
      "Aplikasi email kamu akan terbuka untuk mengirim ucapan ke " +
      cfg.emailTujuan +
      ". Catatan: karena situs ini statis, ucapanmu belum otomatis tampil di daftar — pasangan bisa menambahkannya manual lewat config.js.";
  });

  /* ---------- background music ---------- */
  const bgMusic = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");
  const musicToggleIcon = document.getElementById("musicToggleIcon");
  const openInvitationBtn = document.getElementById("openInvitationBtn");

  if (cfg.musikAktif && cfg.musikSrc) {
    bgMusic.src = cfg.musikSrc;
    bgMusic.volume = 0.55;

    function setPlayingUI(isPlaying) {
      musicToggle.classList.toggle("is-playing", isPlaying);
      musicToggle.setAttribute(
        "aria-label",
        isPlaying ? "Hentikan musik latar" : "Putar musik latar"
      );
    }

    function tryPlay() {
      const p = bgMusic.play();
      if (p && p.catch) {
        p.then(() => setPlayingUI(true)).catch(() => setPlayingUI(false));
      } else {
        setPlayingUI(true);
      }
    }

    // starting playback from the "Open Invitation" tap counts as a real user
    // gesture, so browsers allow audio here even though true autoplay is blocked
    openInvitationBtn.addEventListener(
      "click",
      function () {
        if (bgMusic.paused) tryPlay();
      },
      { once: true }
    );

    musicToggle.addEventListener("click", function () {
      if (bgMusic.paused) {
        tryPlay();
      } else {
        bgMusic.pause();
        setPlayingUI(false);
      }
    });
  } else {
    musicToggle.style.display = "none";
  }

  /* ---------- countdown timer (with months) ---------- */
  const target = new Date(
    cfg.tanggalAcara.tahun,
    cfg.tanggalAcara.bulan - 1,
    cfg.tanggalAcara.tanggal,
    cfg.tanggalAcara.jam || 0,
    cfg.tanggalAcara.menit || 0
  );

  const els = {
    mo: document.getElementById("cdMonths"),
    d: document.getElementById("cdDays"),
    h: document.getElementById("cdHours"),
    m: document.getElementById("cdMinutes"),
    s: document.getElementById("cdSeconds"),
  };

  function diffInParts(now, then) {
    if (then <= now) {
      return { months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    let months =
      (then.getFullYear() - now.getFullYear()) * 12 +
      (then.getMonth() - now.getMonth());

    // roll back a month if the day-of-month hasn't been reached yet
    let cursor = new Date(now);
    cursor.setMonth(cursor.getMonth() + months);
    if (cursor > then) {
      months -= 1;
      cursor = new Date(now);
      cursor.setMonth(cursor.getMonth() + months);
    }

    let remainderMs = then - cursor;
    const days = Math.floor(remainderMs / 86400000);
    remainderMs -= days * 86400000;
    const hours = Math.floor(remainderMs / 3600000);
    remainderMs -= hours * 3600000;
    const minutes = Math.floor(remainderMs / 60000);
    remainderMs -= minutes * 60000;
    const seconds = Math.floor(remainderMs / 1000);

    return { months, days, hours, minutes, seconds };
  }

  function tick() {
    const now = new Date();
    const p = diffInParts(now, target);
    els.mo.textContent = String(p.months).padStart(2, "0");
    els.d.textContent = String(p.days).padStart(2, "0");
    els.h.textContent = String(p.hours).padStart(2, "0");
    els.m.textContent = String(p.minutes).padStart(2, "0");
    els.s.textContent = String(p.seconds).padStart(2, "0");
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- camera flash easter egg ---------- */
  const flashOverlay = document.getElementById("flashOverlay");
  const mainCard = document.getElementById("mainCard");
  const machine = document.getElementById("machine");

  function doFlash() {
    flashOverlay.classList.remove("is-flashing");
    void flashOverlay.offsetWidth;
    flashOverlay.classList.add("is-flashing");
  }

  [mainCard, machine].forEach((el) => {
    el.addEventListener("click", doFlash);
    el.addEventListener("keypress", function (e) {
      if (e.key === "Enter" || e.key === " ") doFlash();
    });
  });

  /* ---------- scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    ".story, .detail-wrap, .location-wrap, .countdown-section, .rsvp, .wishes"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }
})();
