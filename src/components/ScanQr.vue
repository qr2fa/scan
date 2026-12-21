<template>
  <div class="scanqr" :lang="lang">
    <!-- ===== TOAST NOTIFIKASI ===== -->
    <div class="toast-stack">
      <transition-group name="toast-fade">
        <div v-for="t in toasts" :key="t.id" class="toast" :class="t.type">
          <i :class="t.icon"></i>
          <span>{{ t.message }}</span>
        </div>
      </transition-group>
    </div>

    <!-- ===== HERO: gambar (kiri di desktop, di atas di tablet/mobile) + konten ===== -->
    <div class="sq-hero">
      <!-- Slide: gambar bergantian tiap 6 detik (crossfade halus). Pause saat
           kursor mouse berada di atasnya atau fokus keyboard masuk ke dalamnya. -->
      <figure
        class="sq-hero-media"
        @pointerenter="onMediaPointerEnter"
        @pointerleave="onMediaPointerLeave"
        @focusin="onMediaFocusIn"
        @focusout="onMediaFocusOut"
      >
        <div class="sq-slides">
          <img
            v-for="(slide, i) in slides"
            :key="slide.src"
            class="sq-slide"
            :class="{ active: i === activeSlide }"
            :src="slide.src"
            :alt="t('slide.' + slide.key + '.alt')"
            :aria-hidden="i === activeSlide ? null : 'true'"
            width="1672"
            height="941"
            decoding="async"
          />

          <div class="sq-dots" v-if="slides.length > 1">
            <button
              v-for="(slide, i) in slides"
              :key="'dot-' + i"
              type="button"
              class="sq-dot"
              :class="{ active: i === activeSlide }"
              :aria-label="t('slide.dot', { i: i + 1, n: slides.length })"
              :aria-current="i === activeSlide ? 'true' : null"
              @click="goToSlide(i)"
            ></button>
          </div>
        </div>

        <!-- Semua caption ditumpuk di satu sel grid, jadi tinggi kotak selalu
             mengikuti caption terpanjang dan tidak melompat saat berganti. -->
        <figcaption class="sq-captions">
          <p
            v-for="(slide, i) in slides"
            :key="'cap-' + i"
            class="sq-caption"
            :class="{ active: i === activeSlide }"
            :aria-hidden="i === activeSlide ? null : 'true'"
          >
            <i class="fas fa-triangle-exclamation"></i>
            <span>{{ t('slide.' + slide.key + '.caption') }}</span>
          </p>
        </figcaption>
      </figure>

      <div class="sq-hero-main">
        <header class="sq-header">
          <div class="sq-header-top">
            <h1>
              <img src="@/assets/qrifs-icon.svg" alt="QRIFS" class="fab-brand-logo" />
              QR 2FA
            </h1>

            <!-- Pemilih bahasa. Pilihan manual disimpan dan mengalahkan deteksi otomatis. -->
            <label class="lang-select">
              <i class="fas fa-globe" aria-hidden="true"></i>
              <select v-model="lang" :aria-label="t('lang.label')">
                <option v-for="l in languages" :key="l.code" :value="l.code">{{ l.label }}</option>
              </select>
            </label>
          </div>
          <p>
            <template v-for="(seg, i) in rich('header.desc')" :key="i">
              <strong v-if="seg.bold">{{ seg.text }}</strong>
              <template v-else>{{ seg.text }}</template>
            </template>
          </p>
        </header>

        <!-- ===== TOGGLE MODE ===== -->
        <!-- Upload File ditaruh sebagai opsi pertama/default saat halaman dimuat,
             Scan Kamera jadi opsi kedua yang dipilih manual oleh user. -->
        <div class="mode-toggle">
          <button
            type="button"
            class="mode-btn"
            :class="{ active: mode === 'upload' }"
            @click="switchMode('upload')"
          >
            <i class="fas fa-upload"></i> {{ t('mode.upload') }}
          </button>
          <button
            type="button"
            class="mode-btn"
            :class="{ active: mode === 'camera' }"
            @click="switchMode('camera')"
          >
            <i class="fas fa-camera"></i> {{ t('mode.camera') }}
          </button>
        </div>

        <div class="sq-grid">
          <!-- ===== MODE: SCAN KAMERA ===== -->
          <section class="sq-card" v-if="mode === 'camera'">
            <h2><i class="fas fa-camera"></i> {{ t('mode.camera') }}</h2>
            <div class="video-container">
              <video ref="videoElement" autoplay playsinline muted></video>

              <div class="scan-overlay" v-if="cameraOn">
                <div class="scan-frame">
                  <div class="corner tl"></div>
                  <div class="corner tr"></div>
                  <div class="corner bl"></div>
                  <div class="corner br"></div>
                </div>
                <p class="scan-hint"><i class="fas fa-qrcode"></i> {{ t('camera.hint') }}</p>
              </div>

              <div class="camera-off-state" v-if="!cameraOn">
                <i class="fas fa-video-slash"></i>
                <p>{{ t('camera.off') }}</p>
              </div>

              <button
                v-if="cameraOn"
                @click="toggleFlash"
                class="control-btn flash-btn"
                :class="{ active: flashOn }"
                :title="t('camera.flashTitle')"
              >
                <i :class="flashOn ? 'fas fa-lightbulb' : 'fas fa-bolt'"></i>
              </button>
            </div>

            <div class="bottom-controls">
              <button v-if="!cameraOn" @click="startCamera" class="btn-primary">
                <i class="fas fa-video"></i> {{ t('camera.start') }}
              </button>
              <button v-else @click="stopCamera" class="btn-secondary">
                <i class="fas fa-video-slash"></i> {{ t('camera.stop') }}
              </button>
              <p class="info-text-small" v-if="cameraOn && !hasFlash">
                <i class="fas fa-exclamation-triangle"></i> {{ t('camera.noFlash') }}
              </p>
              <p class="info-text-small ok" v-if="cameraOn">
                <i class="fas fa-circle-check"></i> {{ t('camera.on') }}
              </p>
            </div>
          </section>

          <!-- ===== MODE: UPLOAD FILE ===== -->
          <section class="sq-card" v-if="mode === 'upload'">
            <h2><i class="fas fa-upload"></i> {{ t('upload.title') }}</h2>
            <p class="hint-text">
              {{ t('upload.hint') }}
            </p>

            <label class="upload-box" :class="{ 'upload-box--busy': isProcessingUpload }">
              <input
                ref="fileInput"
                type="file"
                accept="image/*,application/pdf"
                multiple
                @change="onFileChange"
              />
              <span v-if="!isProcessingUpload">
                <i class="fas fa-cloud-arrow-up"></i><br />
                {{ uploadFileNames || t('upload.drop') }}
              </span>
              <span v-else><i class="fas fa-spinner fa-spin"></i> {{ t('upload.processing') }}</span>
            </label>

            <div class="upload-progress" v-if="isProcessingUpload && uploadTotal">
              <div class="upload-progress-bar">
                <div class="upload-progress-fill" :style="{ width: uploadProgressPct + '%' }"></div>
              </div>
              <p class="upload-progress-text">{{ t('upload.progress', { done: uploadProcessed, total: uploadTotal }) }}</p>
            </div>
          </section>
        </div>
      </div>
    </div>

    <!-- ===== DAFTAR HASIL SCAN ===== -->
    <!-- Disembunyikan sepenuhnya sampai ada minimal 1 hasil scan/upload yang
         berhasil masuk daftar (tidak ada empty-state yang tampil duluan). -->
    <section class="sq-card result-card" v-if="results.length">
      <div class="list-header">
        <h2>
          <i class="fas fa-list-check"></i> {{ t('results.title') }}
          <span class="count-badge">{{ results.length }}</span>
        </h2>
        <div class="list-actions">
          <button @click="copyAllCodes" class="btn-download-sm">
            <i class="fas fa-copy"></i> {{ t('results.copyAll') }}
          </button>
          <button @click="downloadCsv" class="btn-download-sm">
            <i class="fas fa-file-csv"></i> {{ t('results.csv') }}
          </button>
          <button @click="downloadJson" class="btn-download-sm">
            <i class="fas fa-file-code"></i> {{ t('results.json') }}
          </button>
          <button @click="clearResults" class="btn-danger-sm">
            <i class="fas fa-trash-alt"></i> {{ t('results.clear') }}
          </button>
        </div>
      </div>

      <!-- ===== PENCARIAN DALAM DAFTAR HASIL ===== -->
      <!-- Mengecek kemiripan/kecocokan teks terhadap kode & keterangan yang
           sudah tercatat, supaya bisa cek cepat apakah suatu kode/kata sudah
           pernah discan sebelumnya. -->
      <div class="search-box">
        <i class="fas fa-magnifying-glass search-icon"></i>
        <input
          v-model="searchQuery"
          type="text"
          class="search-input"
          :placeholder="t('search.placeholder')"
        />
        <button v-if="searchQuery" @click="searchQuery = ''" class="search-clear" :title="t('search.clear')">
          <i class="fas fa-circle-xmark"></i>
        </button>
      </div>
      <p class="search-status" v-if="searchQuery">
        <template v-if="filteredResults.length">
          <i class="fas fa-circle-check"></i>
          <span>
            <template v-for="(seg, i) in rich('search.found', { found: filteredResults.length, total: results.length, q: searchQuery })" :key="i">
              <strong v-if="seg.bold">{{ seg.text }}</strong>
              <template v-else>{{ seg.text }}</template>
            </template>
          </span>
        </template>
        <template v-else>
          <i class="fas fa-circle-exclamation"></i>
          <span>
            <template v-for="(seg, i) in rich('search.none', { q: searchQuery })" :key="i">
              <strong v-if="seg.bold">{{ seg.text }}</strong>
              <template v-else>{{ seg.text }}</template>
            </template>
          </span>
        </template>
      </p>

      <div class="sq-table-wrap" v-if="filteredResults.length">
        <table class="sq-table">
          <thead>
            <tr>
              <th>#</th>
              <th>{{ t('table.code') }}</th>
              <th>{{ t('table.source') }}</th>
              <th>{{ t('table.time') }}</th>
              <th>{{ t('table.note') }}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, idx) in filteredResults" :key="item.id">
              <td>{{ idx + 1 }}</td>
              <td class="code-cell" v-html="highlightMatch(item.code)"></td>
              <td><span class="src-badge" :class="'src-' + item.source">{{ sourceLabel(item.source) }}</span></td>
              <td>{{ item.date }}</td>
              <td v-html="item.meta ? highlightMatch(item.meta) : '-'"></td>
              <td>
                <button @click="removeResultById(item.id)" class="btn-icon-danger" :title="t('table.delete')">
                  <i class="fas fa-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="empty-state" v-else>
        <i class="fas fa-magnifying-glass empty-icon"></i>
        <p>{{ t('empty.title') }}</p>
        <p class="empty-hint">{{ t('empty.hint') }}</p>
      </div>
    </section>
  </div>
</template>

<script>
import jsQR from 'jsqr'
import * as PDFJS from 'pdfjs-dist'
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.entry'
import esPukpuk from '@/assets/es-pukpuk.webp'
import wifiPalsu from '@/assets/wifi-palsu.webp'
import cekPaket from '@/assets/cek-paket.webp'
import dataBocor from '@/assets/data-bocor.webp'
import {
  langState,
  SUPPORTED_LANGS,
  setLang,
  localeOf,
  translate,
  richParts,
  detectLangFromCountry
} from '@/utils/lang'
import { scanqrMessages } from '@/utils/scanqrMessages'

PDFJS.GlobalWorkerOptions.workerSrc = pdfjsWorker

// Jeda antar gambar pada slide hero (milidetik).
const SLIDE_INTERVAL_MS = 6000

export default {
  name: 'ScanQr',

  data () {
    return {
      // 'camera' | 'upload' — default 'upload' saat halaman pertama kali dimuat/refresh.
      mode: 'upload',

      // Satu daftar hasil gabungan dari kedua mode, supaya multi-scan
      // kamera dan multi-upload file bisa saling melengkapi tanpa duplikat.
      results: [],

      // Kata kunci pencarian di dalam Daftar Hasil Scan (cek kode/keterangan
      // yang sudah tercatat, tidak memengaruhi proses scan/upload itu sendiri).
      searchQuery: '',

      toasts: [],

      // ---- state kamera ----
      cameraOn: false,
      flashOn: false,
      hasFlash: false,
      mediaStream: null,
      videoTrack: null,
      scanInterval: null,
      lastCameraCode: null,
      lastCameraCodeAt: 0,

      // ---- state upload ----
      uploadFileNames: '',
      isProcessingUpload: false,
      uploadTotal: 0,
      uploadProcessed: 0,

      // ---- slide gambar hero ----
      // Untuk menambah gambar: taruh file di src/assets, import di atas, tambahkan
      // satu objek { src, key } di sini, lalu isi 'slide.<key>.caption' dan
      // 'slide.<key>.alt' di src/utils/scanqrMessages.js untuk semua bahasa.
      slides: [
        { src: esPukpuk, key: 'esPukpuk' },
        { src: wifiPalsu, key: 'wifiPalsu' },
        { src: cekPaket, key: 'cekPaket' },
        { src: dataBocor, key: 'dataBocor' }
      ],
      activeSlide: 0,
      slideTimer: null,
      slideHover: false,
      slideFocus: false
    }
  },

  computed: {
    // Bahasa tampilan (dibagi lewat src/utils/lang.js). Memilih di dropdown
    // menyimpan pilihan tersebut untuk kunjungan berikutnya.
    lang: {
      get () { return langState.lang },
      set (code) { setLang(code) }
    },

    languages () {
      return SUPPORTED_LANGS
    },

    uploadProgressPct () {
      if (!this.uploadTotal) return 0
      return Math.round((this.uploadProcessed / this.uploadTotal) * 100)
    },

    // Hasil yang cocok dengan kata kunci pencarian — dicek terhadap kode QR
    // maupun keterangan (nama file/halaman), case-insensitive & tanpa peduli
    // spasi berlebih, supaya gampang cek "kata/teks ini sudah pernah discan
    // apa belum" tanpa harus scroll manual satu per satu.
    filteredResults () {
      const q = this.searchQuery.trim().toLowerCase()
      if (!q) return this.results
      return this.results.filter(item => {
        const haystack = `${item.code} ${item.meta || ''}`.toLowerCase()
        return haystack.includes(q)
      })
    }
  },

  mounted () {
    // Mode default adalah 'upload', jadi kamera TIDAK diaktifkan otomatis di sini.
    // Kamera baru dinyalakan saat user memilih toggle "Scan Kamera" (lihat switchMode).

    // Slide hero jalan otomatis; berhenti saat tab disembunyikan.
    this.startSlides()
    document.addEventListener('visibilitychange', this.onVisibilityChange)

    // Bila bahasa browser tidak cocok dengan bahasa yang didukung, coba
    // tentukan dari negara pengunjung (opsional; gagal = tetap English).
    detectLangFromCountry()
  },

  beforeUnmount () {
    this.stopSlides()
    document.removeEventListener('visibilitychange', this.onVisibilityChange)
    this.teardownCamera()
    this.toasts.forEach(t => { if (t.timeout) clearTimeout(t.timeout) })
  },

  methods: {
    // ============================================================
    // TERJEMAHAN
    // t()    : teks biasa, placeholder {nama} diisi dari params
    // rich() : teks dengan bagian tebal (**teks**) -> [{ text, bold }]
    // ============================================================
    t (key, params) {
      return translate(scanqrMessages, key, params)
    },

    rich (key, params) {
      return richParts(scanqrMessages, key, params)
    },

    // ============================================================
    // SLIDE GAMBAR HERO
    // Pindah otomatis tiap SLIDE_INTERVAL_MS. Berhenti sementara saat mouse
    // di atas gambar atau fokus keyboard ada di dalamnya, dan saat tab
    // tidak terlihat. Klik titik indikator memindah gambar dan menghitung
    // ulang jeda 6 detik dari saat itu.
    // ============================================================
    startSlides () {
      this.stopSlides()
      if (this.slides.length < 2) return
      if (this.slideHover || this.slideFocus) return
      this.slideTimer = setInterval(() => this.nextSlide(), SLIDE_INTERVAL_MS)
    },

    stopSlides () {
      if (this.slideTimer) {
        clearInterval(this.slideTimer)
        this.slideTimer = null
      }
    },

    nextSlide () {
      this.activeSlide = (this.activeSlide + 1) % this.slides.length
    },

    goToSlide (idx) {
      this.activeSlide = idx
      this.startSlides()
    },

    // Hanya mouse yang menjeda lewat hover. Pada layar sentuh, "hover" bisa
    // menempel setelah ketukan dan slide akan macet, jadi diabaikan.
    onMediaPointerEnter (e) {
      if (e.pointerType !== 'mouse') return
      this.slideHover = true
      this.stopSlides()
    },

    onMediaPointerLeave (e) {
      if (e.pointerType !== 'mouse') return
      this.slideHover = false
      this.startSlides()
    },

    // Fokus yang menjeda hanya fokus keyboard (:focus-visible), bukan fokus
    // sisa dari ketukan/klik pada titik indikator.
    onMediaFocusIn (e) {
      if (e.target && e.target.matches && e.target.matches(':focus-visible')) {
        this.slideFocus = true
        this.stopSlides()
      }
    },

    onMediaFocusOut () {
      this.slideFocus = false
      this.startSlides()
    },

    onVisibilityChange () {
      if (document.hidden) {
        this.stopSlides()
      } else {
        this.startSlides()
      }
    },

    // ============================================================
    // UTIL
    // ============================================================
    genId (prefix = 'id') {
      return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
    },

    dateSlug () {
      const d = new Date()
      const pad = n => String(n).padStart(2, '0')
      return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`
    },

    formatNow () {
      return new Date().toLocaleString(localeOf(langState.lang), {
        day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
      })
    },

    sourceLabel (src) {
      const known = ['kamera', 'upload-gambar', 'upload-pdf']
      return known.includes(src) ? this.t(`source.${src}`) : src
    },

    truncateFilename (name, maxLength = 40) {
      const str = (name || '').toString()
      if (str.length <= maxLength) return str
      const dotIdx = str.lastIndexOf('.')
      const ext = dotIdx > -1 && str.length - dotIdx <= 8 ? str.slice(dotIdx) : ''
      const base = ext ? str.slice(0, dotIdx) : str
      const keep = maxLength - ext.length - 1
      if (keep <= 0) return str.slice(0, maxLength - 1) + '…'
      return base.slice(0, keep) + '…' + ext
    },

    // Normalisasi kode supaya perbandingan antar hasil scan tidak gagal
    // hanya karena beda spasi/kapitalisasi (kamera vs upload vs beda file).
    normalizeCode (code) {
      return (code || '').toString().trim().toUpperCase().replace(/\s+/g, '')
    },

    // ============================================================
    // TOAST NOTIFIKASI
    // ============================================================
    showToast (message, type = 'success') {
      const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle',
        warning: 'fas fa-exclamation-triangle'
      }
      const id = this.genId('toast')
      const toast = { id, message, type, icon: icons[type] || icons.info }
      toast.timeout = setTimeout(() => {
        this.toasts = this.toasts.filter(t => t.id !== id)
      }, 3200)
      this.toasts.push(toast)
    },

    // ============================================================
    // TOGGLE MODE: kamera <-> upload
    // Kamera otomatis dimatikan saat pindah ke mode upload (hemat resource
    // & melepas izin kamera), dan dinyalakan lagi saat balik ke mode kamera.
    // ============================================================
    switchMode (next) {
      if (this.mode === next) return
      this.mode = next
      if (next === 'camera') {
        this.startCamera()
      } else {
        this.teardownCamera()
      }
    },

    // ============================================================
    // DETEKSI DUPLIKAT
    // Dicek lintas SEMUA hasil yang sudah ada di daftar, apa pun sumbernya
    // (kamera, upload gambar, upload pdf) — supaya kode yang sama tidak
    // tercatat dua kali walau berasal dari mode atau file yang berbeda.
    // ============================================================
    findDuplicateResult (code) {
      const target = this.normalizeCode(code)
      if (!target) return null
      return this.results.find(r => this.normalizeCode(r.code) === target) || null
    },

    addResult (code, source, meta) {
      const cleanCode = (code || '').toString().trim()
      if (!cleanCode) return false

      const dup = this.findDuplicateResult(cleanCode)
      if (dup) {
        this.showToast(
          this.t('toast.dup', { code: cleanCode, source: this.sourceLabel(dup.source) }),
          'warning'
        )
        return false
      }

      this.results.unshift({
        id: this.genId('scan'),
        code: cleanCode,
        source,
        meta: meta || '',
        date: this.formatNow()
      })
      return true
    },

    removeResult (idx) {
      this.results.splice(idx, 1)
    },

    // Dipakai oleh tabel hasil pencarian (filteredResults), karena indeksnya
    // tidak selalu sama dengan indeks asli di this.results saat sedang difilter.
    removeResultById (id) {
      const idx = this.results.findIndex(r => r.id === id)
      if (idx > -1) this.results.splice(idx, 1)
    },

    // Escape karakter HTML dulu sebelum teks ditampilkan via v-html, supaya
    // isi kode QR (yang berasal dari sumber luar/tidak tepercaya) tidak bisa
    // menyuntikkan HTML/script ke halaman.
    escapeHtml (str) {
      return (str || '')
        .toString()
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
    },

    // Bungkus bagian teks yang cocok dengan kata kunci pencarian pakai <mark>,
    // supaya kecocokan kata/teks terlihat jelas di tabel hasil. Pencocokan
    // case-insensitive, pencarian aktual tetap pakai includes() biasa
    // (lihat computed filteredResults), ini hanya untuk tampilan highlight-nya.
    highlightMatch (text) {
      const safe = this.escapeHtml(text)
      const q = this.searchQuery.trim()
      if (!q) return safe

      const safeQuery = this.escapeHtml(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const regex = new RegExp(`(${safeQuery})`, 'ig')
      return safe.replace(regex, '<mark class="search-hit">$1</mark>')
    },

    clearResults () {
      if (!this.results.length) return
      if (!confirm(this.t('confirm.clear', { n: this.results.length }))) return
      this.results = []
      this.showToast(this.t('toast.cleared'), 'info')
    },

    // ============================================================
    // KAMERA & SCANNER QR (live, terus-menerus -> multi-scan)
    // ============================================================
    async startCamera () {
      try {
        if (this.mediaStream) {
          this.mediaStream.getTracks().forEach(track => track.stop())
          this.mediaStream = null
        }

        this.mediaStream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'environment',
            width: { ideal: 1920 },
            height: { ideal: 1080 }
          }
        })

        if (this.$refs.videoElement) {
          this.$refs.videoElement.muted = true
          this.$refs.videoElement.srcObject = this.mediaStream
          await this.$refs.videoElement.play()
        }

        this.videoTrack = this.mediaStream.getVideoTracks()[0]
        if (this.videoTrack && this.videoTrack.getCapabilities) {
          const caps = this.videoTrack.getCapabilities()
          this.hasFlash = !!caps.torch
        }

        this.cameraOn = true
        setTimeout(() => this.startScanner(), 400)
      } catch (error) {
        console.error('Camera error:', error)
        this.showToast(this.t('toast.cameraDenied'), 'error')
      }
    },

    stopCamera () {
      this.teardownCamera()
      this.cameraOn = false
      this.flashOn = false
    },

    teardownCamera () {
      this.stopScanner()
      if (this.mediaStream) {
        this.mediaStream.getTracks().forEach(track => track.stop())
        this.mediaStream = null
      }
      this.videoTrack = null
    },

    startScanner () {
      this.stopScanner()
      this.scanInterval = setInterval(() => {
        if (!this.$refs.videoElement) return
        const video = this.$refs.videoElement
        if (video.readyState !== video.HAVE_ENOUGH_DATA) return

        try {
          const canvas = document.createElement('canvas')
          canvas.width = video.videoWidth
          canvas.height = video.videoHeight
          if (canvas.width === 0 || canvas.height === 0) return

          const ctx = canvas.getContext('2d')
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

          const code = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: 'dontInvert'
          })

          if (code && code.data) {
            this.handleScannedCode(code.data)
          }
        } catch (error) {
          console.error('Scan error:', error)
        }
      }, 300)
    },

    stopScanner () {
      if (this.scanInterval) {
        clearInterval(this.scanInterval)
        this.scanInterval = null
      }
    },

    // Scanner kamera jalan terus-menerus (multi-scan tanpa perlu klik ulang).
    // Debounce sederhana dipakai supaya QR yang sama yang masih ada di
    // depan kamera tidak membanjiri toast/daftar berkali-kali per detik.
    handleScannedCode (rawCode) {
      const normalized = this.normalizeCode(rawCode)
      const now = Date.now()
      if (normalized === this.lastCameraCode && now - this.lastCameraCodeAt < 2000) {
        return
      }
      this.lastCameraCode = normalized
      this.lastCameraCodeAt = now

      const added = this.addResult(rawCode, 'kamera', '')
      if (added) {
        this.showToast(this.t('toast.scanned', { code: rawCode.toString().trim() }), 'success')
        if (navigator.vibrate) navigator.vibrate(100)
      } else {
        if (navigator.vibrate) navigator.vibrate([60, 60, 60])
      }
      // Scanner tetap jalan, tidak ada popup -> lanjut scan kode berikutnya.
    },

    toggleFlash () {
      this.flashOn = !this.flashOn
      if (this.hasFlash && this.videoTrack) {
        this.videoTrack.applyConstraints({ advanced: [{ torch: this.flashOn }] }).catch(() => {
          this.flashOn = false
        })
      } else if (this.$refs.videoElement) {
        this.$refs.videoElement.style.filter = this.flashOn
          ? 'brightness(2) saturate(0)'
          : 'brightness(1) saturate(1)'
      }
    },

    // ============================================================
    // UPLOAD FILE (GAMBAR / PDF) -> MULTI SCAN
    // Mendukung banyak file berbeda dalam satu kali pilih, dan juga bisa
    // dipanggil berkali-kali (upload tambahan) tanpa menghapus hasil lama.
    // ============================================================
    async onFileChange (evt) {
      const files = evt.target.files
      if (!files || !files.length) return

      const fileList = Array.from(files)
      this.uploadFileNames = fileList.length === 1
        ? this.truncateFilename(fileList[0].name)
        : this.t('upload.more', { name: this.truncateFilename(fileList[0].name, 28), n: fileList.length - 1 })

      this.isProcessingUpload = true
      this.uploadTotal = fileList.length
      this.uploadProcessed = 0

      try {
        for (const file of fileList) {
          if (file.type === 'application/pdf') {
            await this.processPdfFile(file)
          } else if (file.type.startsWith('image/')) {
            await this.processImageFile(file)
          } else {
            this.showToast(this.t('toast.badFormat', { name: file.name }), 'error')
          }
          this.uploadProcessed++
        }
      } catch (error) {
        console.error('Upload error:', error)
        this.showToast(this.t('toast.uploadFail'), 'error')
      } finally {
        this.isProcessingUpload = false
        this.uploadTotal = 0
        this.uploadProcessed = 0
        if (this.$refs.fileInput) this.$refs.fileInput.value = ''
      }
    },

    processImageFile (file) {
      return new Promise(resolve => {
        const reader = new FileReader()
        reader.onload = e => {
          const img = new Image()
          img.onload = () => {
            try {
              const canvas = document.createElement('canvas')
              canvas.width = img.width
              canvas.height = img.height
              const ctx = canvas.getContext('2d')
              ctx.drawImage(img, 0, 0)
              const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
              const code = jsQR(imageData.data, imageData.width, imageData.height, {
                inversionAttempts: 'attemptBoth'
              })

              if (code && code.data) {
                const added = this.addResult(code.data, 'upload-gambar', file.name)
                if (added) {
                  this.showToast(this.t('toast.qrRead', { name: file.name }), 'success')
                }
              } else {
                this.showToast(this.t('toast.imageNoQr', { name: file.name }), 'warning')
              }
            } catch (error) {
              console.error(error)
              this.showToast(this.t('toast.imageFail', { name: file.name }), 'error')
            }
            resolve()
          }
          img.onerror = () => {
            this.showToast(this.t('toast.imageLoadFail', { name: file.name }), 'error')
            resolve()
          }
          img.src = e.target.result
        }
        reader.onerror = () => {
          this.showToast(this.t('toast.fileReadFail', { name: file.name }), 'error')
          resolve()
        }
        reader.readAsDataURL(file)
      })
    },

    async processPdfFile (file) {
      try {
        const buffer = await file.arrayBuffer()
        const pdf = await PDFJS.getDocument({ data: buffer }).promise

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const page = await pdf.getPage(pageNum)
          const viewport = page.getViewport({ scale: 2 })
          const canvas = document.createElement('canvas')
          canvas.width = viewport.width
          canvas.height = viewport.height
          const ctx = canvas.getContext('2d')
          await page.render({ canvasContext: ctx, viewport }).promise

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
          const code = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: 'attemptBoth'
          })

          const pageMeta = pdf.numPages > 1 ? this.t('pdf.pageMeta', { name: file.name, n: pageNum }) : file.name

          if (code && code.data) {
            const added = this.addResult(code.data, 'upload-pdf', pageMeta)
            if (added) {
              this.showToast(this.t('toast.qrRead', { name: pageMeta }), 'success')
            }
          } else {
            this.showToast(this.t('toast.pdfNoQr', { name: pageMeta }), 'warning')
          }
        }
      } catch (error) {
        console.error('PDF error:', error)
        this.showToast(this.t('toast.pdfFail', { name: file.name }), 'error')
      }
    },

    // ============================================================
    // AKSI DAFTAR HASIL: salin & unduh
    // ============================================================
    async copyAllCodes () {
      if (!this.results.length) return
      const text = this.results.map(r => r.code).join('\n')
      try {
        await navigator.clipboard.writeText(text)
        this.showToast(this.t('toast.copied', { n: this.results.length }), 'success')
      } catch (error) {
        console.error('Copy error:', error)
        this.showToast(this.t('toast.copyFail'), 'error')
      }
    },

    triggerDownload (blob, filename) {
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    },

    downloadCsv () {
      if (!this.results.length) return
      const header = [
        this.t('csv.no'),
        this.t('csv.code'),
        this.t('table.source'),
        this.t('table.time'),
        this.t('table.note')
      ]
      const rows = this.results.map((item, idx) => [
        idx + 1,
        item.code,
        this.sourceLabel(item.source),
        item.date,
        item.meta || ''
      ])
      const csvLines = [header, ...rows]
        .map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
        .join('\r\n')
      const blob = new Blob(['\ufeff' + csvLines], { type: 'text/csv;charset=utf-8;' })
      this.triggerDownload(blob, `hasil-scan-qr-${this.dateSlug()}.csv`)
    },

    downloadJson () {
      if (!this.results.length) return
      const data = { totalHasil: this.results.length, items: this.results }
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      this.triggerDownload(blob, `hasil-scan-qr-${this.dateSlug()}.json`)
    }
  }
}
</script>

<style scoped>
@import '@fortawesome/fontawesome-free/css/all.min.css';

/* =========================================================
   WARNA — terang (bawaan), gelap otomatis mengikuti sistem.
   Semua warna komponen lewat variabel --sq-* di bawah ini,
   jadi mode gelap cukup mengganti nilainya di satu tempat.
   ========================================================= */
.scanqr {
  --sq-text: #2e3436;
  --sq-text-muted: #6b6f73;
  --sq-surface: #ffffff;
  --sq-surface-2: #f1f1f1;
  --sq-surface-3: #fafcfe;
  --sq-input-bg: #fafafa;
  --sq-border: #e5e7eb;
  --sq-border-strong: #d3d7cf;
  --sq-row-border: #eeeeee;
  --sq-dashed: #b8c4d4;
  --sq-accent: #3465a4;
  --sq-accent-text: #3465a4;
  --sq-accent-soft: #eef4fb;
  --sq-toggle-active: #ffffff;
  --sq-danger: #cc0000;
  --sq-danger-soft: #fbeaea;
  --sq-warn: #d69e2e;
  --sq-mark: #fff3a3;
  --sq-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  --sq-badge-cam-bg: #e6f4ea;
  --sq-badge-cam: #2e7d32;
  --sq-badge-img-bg: #fdf0e6;
  --sq-badge-img: #b35c00;
  --sq-badge-pdf-bg: #f3e8fd;
  --sq-badge-pdf: #7b2ff7;

  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 24px 20px;
  color: var(--sq-text);
  color-scheme: light dark;
}

@media (prefers-color-scheme: dark) {
  .scanqr {
    --sq-text: #e8eaed;
    --sq-text-muted: #a3a8b0;
    --sq-surface: #23262f;
    --sq-surface-2: #2d313c;
    --sq-surface-3: #1c1f27;
    --sq-input-bg: #1c1f27;
    --sq-border: rgba(255, 255, 255, 0.10);
    --sq-border-strong: rgba(255, 255, 255, 0.16);
    --sq-row-border: rgba(255, 255, 255, 0.08);
    --sq-dashed: #4a5160;
    --sq-accent: #3d73bd;
    --sq-accent-text: #8ab4f8;
    --sq-accent-soft: rgba(138, 180, 248, 0.14);
    --sq-toggle-active: #3b4150;
    --sq-danger: #ff8a80;
    --sq-danger-soft: rgba(229, 62, 62, 0.20);
    --sq-warn: #e6b84a;
    --sq-mark: rgba(255, 214, 10, 0.30);
    --sq-shadow: 0 2px 10px rgba(0, 0, 0, 0.30);
    --sq-badge-cam-bg: rgba(72, 187, 120, 0.18);
    --sq-badge-cam: #81c995;
    --sq-badge-img-bg: rgba(237, 137, 54, 0.20);
    --sq-badge-img: #ffb870;
    --sq-badge-pdf-bg: rgba(159, 122, 234, 0.22);
    --sq-badge-pdf: #cfb0ff;
  }
}

/* =========================================================
   HERO: gambar + konten
   Desktop (>= 1024px): gambar di kiri, konten di kanan.
   Tablet & mobile: gambar di atas, konten di bawahnya.
   ========================================================= */
.sq-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px;
  align-items: start;
  margin-bottom: 18px;
}

.sq-hero-main {
  min-width: 0;
}

.sq-hero-media {
  margin: 0;
  background: var(--sq-surface);
  border: 1px solid var(--sq-border);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--sq-shadow);
}

.sq-slides {
  position: relative;
  width: 100%;
  aspect-ratio: 1672 / 941;
  overflow: hidden;
  background: var(--sq-surface-2);
}

/* Crossfade tanpa "celah": gambar yang tampil naik (fade in, di atas) selama
   1 detik, sedangkan gambar lama tetap utuh di bawahnya dan baru dilepas
   setelah fade selesai, jadi latar tidak pernah ikut terlihat. */
.sq-slide {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  z-index: 0;
  transition: opacity 0s linear 1s;
}

.sq-slide.active {
  opacity: 1;
  z-index: 1;
  transition: opacity 1s ease-in-out;
}

/* Titik indikator (juga tombol pindah manual) */
.sq-dots {
  position: absolute;
  left: 50%;
  bottom: 10px;
  z-index: 2;
  display: flex;
  gap: 2px;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.35);
  transform: translateX(-50%);
}

.sq-dot {
  width: 20px;
  height: 20px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.sq-dot::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.55);
  transition: width 0.3s ease, background 0.3s ease;
}

.sq-dot.active::before {
  width: 18px;
  background: #ffffff;
}

.sq-dot:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 1px;
}

/* Caption ditumpuk di satu sel grid; yang tidak aktif memudar lebih cepat,
   yang baru muncul sesudahnya. */
.sq-captions {
  display: grid;
  padding: 12px 16px;
  border-top: 1px solid var(--sq-border);
  color: var(--sq-text-muted);
  font-size: 13px;
  line-height: 1.5;
}

.sq-caption {
  grid-area: 1 / 1;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 0;
  opacity: 0;
  transition: opacity 0.35s ease;
}

.sq-caption.active {
  opacity: 1;
  transition: opacity 0.6s ease 0.3s;
}

.sq-caption i {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--sq-warn);
}

@media (prefers-reduced-motion: reduce) {
  .sq-slide,
  .sq-slide.active,
  .sq-caption,
  .sq-caption.active,
  .sq-dot::before {
    transition-duration: 0s;
    transition-delay: 0s;
  }
}

@media (min-width: 1024px) {
  .sq-hero {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 28px;
  }
}

/* Tablet & mobile: satu kolom, dibatasi supaya tidak terlalu lebar */
@media (max-width: 1023px) {
  .scanqr {
    max-width: 760px;
  }
}

@media (prefers-color-scheme: dark) {
  .sq-slide {
    filter: brightness(0.92);
  }
}

/* ===== HEADER ===== */
.sq-header { margin-bottom: 18px; }
.sq-header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
}
.sq-header h1 {
  font-size: clamp(22px, 2.3vw, 28px);
  line-height: 1.2;
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  min-width: 0;
}

/* Pemilih bahasa: dropdown bawaan browser (aksesibel, ramah layar sentuh),
   dibungkus tampilan pil. */
.lang-select {
  position: relative;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 30px 0 12px;
  border-radius: 999px;
  background: var(--sq-surface);
  border: 1px solid var(--sq-border-strong);
  color: var(--sq-text);
  font-size: 13px;
}
.lang-select:focus-within {
  outline: 2px solid var(--sq-accent-text);
  outline-offset: 2px;
}
.lang-select i {
  font-size: 14px;
  color: var(--sq-accent-text);
}
.lang-select::after {
  content: '';
  position: absolute;
  right: 13px;
  top: 50%;
  width: 6px;
  height: 6px;
  margin-top: -5px;
  border-right: 2px solid var(--sq-text-muted);
  border-bottom: 2px solid var(--sq-text-muted);
  transform: rotate(45deg);
  pointer-events: none;
}
.lang-select select {
  appearance: none;
  -webkit-appearance: none;
  border: none;
  background: transparent;
  color: var(--sq-text);
  font: inherit;
  font-weight: 600;
  padding: 0;
  cursor: pointer;
  outline: none;
}
.lang-select select option {
  background: var(--sq-surface);
  color: var(--sq-text);
}
/* Logo memakai kelas .fab-brand-logo dari App.vue; ukurannya di sini
   mengikuti tinggi judul supaya tetap pas di desktop maupun mobile. */
.sq-header h1 .fab-brand-logo {
  flex-shrink: 0;
  height: 1.1em;
}
.sq-header p {
  color: var(--sq-text-muted);
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
}

/* ===== TOAST ===== */
.toast-stack {
  position: fixed;
  top: 16px;
  right: 16px;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 320px;
}
.toast {
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 500;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.18);
}
.toast.success { background: #38a169; }
.toast.error { background: #e53e3e; }
.toast.info { background: #3465a4; }
.toast.warning { background: #d69e2e; }
.toast-fade-enter-active, .toast-fade-leave-active { transition: all 0.25s ease; }
/* Vue 3: kelas awal transisi masuk adalah -enter-from (bukan -enter). */
.toast-fade-enter-from, .toast-fade-leave-to { opacity: 0; transform: translateX(20px); }

/* ===== TOGGLE MODE ===== */
.mode-toggle {
  display: flex;
  gap: 8px;
  background: var(--sq-surface-2);
  padding: 3px;
  border-radius: 24px;
  margin-bottom: 18px;
}
.mode-btn {
  flex: 1;
  border: none;
  background: transparent;
  color: var(--sq-text-muted);
  padding: 11px 14px;
  border-radius: 24px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: inherit;
  transition: background 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}
.mode-btn.active {
  background: var(--sq-toggle-active);
  color: var(--sq-accent-text);
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

/* Fokus keyboard terlihat jelas di kedua tema */
.mode-btn:focus-visible,
.btn-primary:focus-visible,
.btn-secondary:focus-visible,
.btn-danger-sm:focus-visible,
.btn-download-sm:focus-visible,
.btn-icon-danger:focus-visible,
.search-clear:focus-visible {
  outline: 2px solid var(--sq-accent-text);
  outline-offset: 2px;
}

/* ===== GRID / CARD ===== */
.sq-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
}
.sq-card {
  background: var(--sq-surface);
  border: 1px solid var(--sq-border);
  border-radius: 20px;
  padding: 18px;
  margin-bottom: 0;
  box-shadow: var(--sq-shadow);
}
.sq-card h2 {
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 12px;
}
.hint-text {
  font-size: 12.5px;
  color: var(--sq-text-muted);
  margin: 0 0 12px;
  line-height: 1.5;
}

/* ===== BUTTONS ===== */
.btn-primary, .btn-secondary, .btn-danger-sm, .btn-download-sm, .btn-icon-danger {
  border: none;
  border-radius: 24px;
  cursor: pointer;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: transform 0.15s ease, background 0.15s ease;
  font-family: inherit;
}
.btn-primary:hover, .btn-secondary:hover, .btn-download-sm:hover { transform: scale(1.02); }
.btn-primary {
  background: var(--sq-accent);
  color: #fff;
  padding: 11px 18px;
  font-size: 14px;
  width: 100%;
}
.btn-secondary {
  background: var(--sq-surface-2);
  color: var(--sq-text-muted);
  padding: 11px 18px;
  font-size: 14px;
  width: 100%;
}
.btn-danger-sm {
  background: var(--sq-danger-soft);
  color: var(--sq-danger);
  padding: 9px 14px;
  font-size: 13px;
}
.btn-download-sm {
  background: var(--sq-accent-soft);
  color: var(--sq-accent-text);
  padding: 8px 12px;
  font-size: 12.5px;
}
.btn-icon-danger {
  background: transparent;
  color: var(--sq-danger);
  padding: 6px 8px;
  font-size: 13px;
}

/* ===== VIDEO / CAMERA (tetap gelap di kedua tema) ===== */
.video-container {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: #1a1a1a;
  border-radius: 14px;
  overflow: hidden;
  margin-bottom: 12px;
}
.video-container video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.camera-off-state {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #babdb6;
  gap: 8px;
}
.camera-off-state i { font-size: 32px; }
.scan-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.scan-frame {
  width: 60%;
  max-width: 220px;
  aspect-ratio: 1;
  position: relative;
}
.corner {
  position: absolute;
  width: 28px;
  height: 28px;
  border: 3px solid #73d216;
}
.corner.tl { top: 0; left: 0; border-right: none; border-bottom: none; }
.corner.tr { top: 0; right: 0; border-left: none; border-bottom: none; }
.corner.bl { bottom: 0; left: 0; border-right: none; border-top: none; }
.corner.br { bottom: 0; right: 0; border-left: none; border-top: none; }
.scan-hint {
  margin-top: 14px;
  color: #fff;
  background: rgba(0,0,0,0.55);
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 13px;
}
.control-btn {
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: none;
  background: rgba(0,0,0,0.55);
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.control-btn.active { background: #d69e2e; }
.bottom-controls {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: stretch;
}
.info-text-small {
  font-size: 11.5px;
  color: var(--sq-warn);
  margin: 0;
  text-align: center;
}
.info-text-small.ok { color: #38a169; }

/* ===== UPLOAD BOX ===== */
.upload-box {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 36px 16px;
  border: 2px dashed var(--sq-dashed);
  border-radius: 12px;
  cursor: pointer;
  font-size: 13.5px;
  color: var(--sq-text-muted);
  position: relative;
  background: var(--sq-surface-3);
  transition: border-color 0.15s ease, background 0.15s ease;
}
.upload-box:hover { border-color: var(--sq-accent-text); background: var(--sq-accent-soft); }
.upload-box:focus-within { border-color: var(--sq-accent-text); }
.upload-box--busy { pointer-events: none; opacity: 0.75; }
.upload-box i { font-size: 26px; color: var(--sq-dashed); margin-bottom: 8px; }
.upload-box > span {
  max-width: 100%;
  min-width: 0;
  overflow-wrap: break-word;
  word-break: break-word;
  line-height: 1.6;
}
.upload-box input[type='file'] {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}
.upload-progress { margin-top: 12px; }
.upload-progress-bar {
  width: 100%;
  height: 8px;
  background: var(--sq-surface-2);
  border-radius: 20px;
  overflow: hidden;
}
.upload-progress-fill {
  height: 100%;
  background: var(--sq-accent);
  transition: width 0.2s ease;
}
.upload-progress-text {
  font-size: 11.5px;
  color: var(--sq-text-muted);
  margin: 6px 0 0;
  text-align: center;
}

/* ===== BADGE SUMBER ===== */
.src-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
}
.src-kamera { background: var(--sq-badge-cam-bg); color: var(--sq-badge-cam); }
.src-upload-gambar { background: var(--sq-badge-img-bg); color: var(--sq-badge-img); }
.src-upload-pdf { background: var(--sq-badge-pdf-bg); color: var(--sq-badge-pdf); }

/* ===== DAFTAR HASIL (lebar penuh di bawah hero) ===== */
.result-card { border: 1.5px solid var(--sq-border-strong); }
.list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 12px;
}
.list-header h2 { margin: 0; }
.count-badge {
  background: var(--sq-accent);
  color: #fff;
  border-radius: 20px;
  padding: 1px 10px;
  font-size: 12px;
  margin-left: 6px;
}
.list-actions { display: flex; gap: 8px; flex-wrap: wrap; }

/* ===== PENCARIAN DI DALAM DAFTAR HASIL ===== */
.search-box {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--sq-border-strong);
  border-radius: 24px;
  padding: 9px 12px;
  background: var(--sq-input-bg);
  margin-bottom: 10px;
}
.search-icon { color: var(--sq-text-muted); font-size: 13px; }
.search-input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 13.5px;
  font-family: inherit;
  color: var(--sq-text);
  min-width: 0;
}
.search-input::placeholder { color: var(--sq-text-muted); opacity: 0.8; }
.search-clear {
  border: none;
  background: transparent;
  color: var(--sq-text-muted);
  cursor: pointer;
  font-size: 14px;
  padding: 2px;
  display: flex;
  align-items: center;
}
.search-clear:hover { color: var(--sq-danger); }
.search-status {
  font-size: 12px;
  color: var(--sq-text-muted);
  margin: 0 0 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
:deep(mark.search-hit) {
  background: var(--sq-mark);
  color: inherit;
  padding: 0 2px;
  border-radius: 3px;
}

.empty-state {
  text-align: center;
  padding: 30px 10px;
  color: var(--sq-text-muted);
}
.empty-icon { font-size: 30px; margin-bottom: 8px; }
.empty-hint { font-size: 12px; }

.sq-table-wrap { overflow-x: auto; }
.sq-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.sq-table th, .sq-table td {
  padding: 9px 10px;
  border-bottom: 1px solid var(--sq-row-border);
  text-align: left;
  white-space: nowrap;
}
.sq-table th { color: var(--sq-text-muted); font-weight: 600; font-size: 12px; }
.code-cell { font-family: 'Monaco', 'Courier New', monospace; white-space: normal; word-break: break-all; }

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .scanqr { padding: 12px 10px; }
  .sq-hero { gap: 14px; margin-bottom: 14px; }
  .sq-hero-media { border-radius: 16px; }
  .sq-card { padding: 14px; }
  .mode-btn { font-size: 13px; padding: 10px 8px; }
}
</style>
