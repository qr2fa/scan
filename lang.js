// src/utils/lang.js
//
// Bahasa tampilan, dipilih otomatis saat halaman dibuka. Tidak ada bahasa
// "bawaan" yang dipaksakan; urutan penentuannya:
//
//   1. Pilihan manual pengunjung (tersimpan di localStorage)
//   2. Bahasa browser (navigator.languages), urutan preferensi dihormati
//   3. Negara pengunjung dari Cloudflare (/api/geo), hanya jika langkah 1-2
//      tidak menemukan bahasa yang didukung
//   4. English, sebagai pilihan terakhir bila semuanya tidak cocok
//
// Modul ini sengaja tidak bergantung pada halaman mana pun. Komponen lain
// (App.vue, PricingView, dll.) nanti cukup memakai langState + translate()
// dengan file terjemahannya sendiri, sehingga pilihan bahasa pengunjung
// berlaku di seluruh situs.

import { reactive } from 'vue'

// Daftar bahasa. `label` = nama bahasa dalam bahasanya sendiri (yang tampil di
// dropdown); `name` = nama bahasa Inggris, hanya dipakai untuk mengurutkan.
// Urutan di dropdown otomatis A-Z menurut `name` (lihat .sort di bawah), jadi
// bahasa baru cukup ditambahkan di mana saja dalam daftar.
export const SUPPORTED_LANGS = [
  { code: 'id', name: 'Indonesian', label: 'Bahasa Indonesia', locale: 'id-ID' },
  { code: 'en', name: 'English', label: 'English', locale: 'en-US' },
  { code: 'zh', name: 'Chinese', label: '中文', locale: 'zh-CN' },
  { code: 'th', name: 'Thai', label: 'ไทย', locale: 'th-TH' },
  { code: 'vi', name: 'Vietnamese', label: 'Tiếng Việt', locale: 'vi-VN' },
  { code: 'ru', name: 'Russian', label: 'Русский', locale: 'ru-RU' }
].sort((a, b) => a.name.localeCompare(b.name, 'en'))

const STORAGE_KEY = 'qrifs_lang'
const LAST_RESORT = 'en'

// Negara -> bahasa untuk langkah 3 (cadangan lewat Cloudflare).
const COUNTRY_TO_LANG = { ID: 'id', TH: 'th', VN: 'vi', CN: 'zh', RU: 'ru' }

function isSupported (code) {
  return SUPPORTED_LANGS.some(l => l.code === code)
}

function readSaved () {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return isSupported(v) ? v : null
  } catch (e) {
    return null
  }
}

function fromBrowser () {
  if (typeof navigator === 'undefined') return null
  const list = navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language]
  for (const tag of list) {
    const primary = String(tag || '').toLowerCase().split('-')[0]
    // "in" adalah kode lama untuk bahasa Indonesia di sebagian browser/Android.
    const code = primary === 'in' ? 'id' : primary
    if (isSupported(code)) return code
  }
  return null
}

function detect () {
  const saved = readSaved()
  if (saved) return { lang: saved, source: 'saved' }
  const browser = fromBrowser()
  if (browser) return { lang: browser, source: 'browser' }
  return { lang: LAST_RESORT, source: 'fallback' }
}

// Status bahasa yang dipakai bersama (reaktif).
// source: 'saved' | 'browser' | 'country' | 'fallback'
export const langState = reactive(detect())

// Dipanggil saat user memilih bahasa sendiri. Pilihan ini disimpan dan
// mengalahkan semua deteksi otomatis di kunjungan berikutnya.
export function setLang (code) {
  if (!isSupported(code)) return
  langState.lang = code
  langState.source = 'saved'
  try {
    localStorage.setItem(STORAGE_KEY, code)
  } catch (e) {
    // localStorage bisa diblokir (mode privat, dll.); abaikan.
  }
}

// Langkah 3: hanya berjalan bila bahasa browser tidak cocok dengan salah
// satu bahasa yang didukung. Gagal/timeout/404 tidak masalah: tampilan tetap
// memakai English.
export async function detectLangFromCountry () {
  if (langState.source !== 'fallback') return
  let timer = null
  try {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null
    if (ctrl) timer = setTimeout(() => ctrl.abort(), 2000)
    const res = await fetch('/api/geo', {
      cache: 'no-store',
      signal: ctrl ? ctrl.signal : undefined
    })
    if (!res.ok) return
    const data = await res.json()
    const code = COUNTRY_TO_LANG[String((data && data.country) || '').toUpperCase()]
    // Terapkan hanya jika selama menunggu user belum memilih bahasa sendiri.
    if (code && langState.source === 'fallback') {
      langState.lang = code
      langState.source = 'country'
    }
  } catch (e) {
    // diam: tetap English
  } finally {
    if (timer) clearTimeout(timer)
  }
}

export function localeOf (code) {
  const found = SUPPORTED_LANGS.find(l => l.code === code)
  return found ? found.locale : 'en-US'
}

function interpolate (text, params) {
  if (!params) return text
  return text.replace(/\{(\w+)\}/g, (m, k) => (params[k] !== undefined ? String(params[k]) : m))
}

function lookup (messages, key) {
  const lang = langState.lang
  if (messages[lang] && messages[lang][key] !== undefined) return messages[lang][key]
  if (messages[LAST_RESORT] && messages[LAST_RESORT][key] !== undefined) return messages[LAST_RESORT][key]
  if (messages.id && messages.id[key] !== undefined) return messages.id[key]
  return undefined
}

// Teks biasa. Placeholder {nama} diisi dari params.
export function translate (messages, key, params) {
  const msg = lookup(messages, key)
  return msg === undefined ? key : interpolate(msg, params)
}

// Teks dengan sorotan tebal: bagian di antara tanda ** menjadi tebal.
// Dikembalikan sebagai potongan [{ text, bold }] untuk dirender dengan
// <strong>, tanpa v-html. params diisi SETELAH dipecah, jadi isi params
// (mis. kata pencarian dari user) tidak bisa memengaruhi pemecahan.
export function richParts (messages, key, params) {
  const msg = lookup(messages, key)
  if (msg === undefined) return [{ text: key, bold: false }]
  return msg
    .split('**')
    .map((seg, i) => ({ text: interpolate(seg, params), bold: i % 2 === 1 }))
    .filter(s => s.text)
}
