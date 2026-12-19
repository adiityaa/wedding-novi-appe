"use client";

import { ChevronDown } from "lucide-react";

interface StoryProps {
  onNext: () => void;
}

const storyContent = (
  <>
    <br />
    Circa 2014, kami dipertemukan oleh sebuah sekolah menengah kejuruan—padahal
    tempat tinggal kami sangat berdekatan. Dari situ kami mulai menyadari
    keberadaan satu sama lain. Kemudian rasa kami bertumbuh di sebuah organisasi
    yang dibentuk pada zaman orde lama.
    <br />
    <br />
    Di tahun yang sama, entah kapan tepatnya, kami sepertinya mulai menjalin
    hubungan yang lebih dari kakak kelas dan adik kelas.
    <br />
    <em>“Teman dekat?” Sepertinya lebih.</em>
    <br />
    <em>“Sahabat? Bestie?” Hmmm sepertinya juga lebih.</em>
    <br />
    <em>“Pacar?” Mungkin, kami pun kurang tahu.</em>
    <br />
    <br />
    Awal 2016 kami menjalin hubungan jarak jauh. Beda kota. Tidak hanya beda
    kota, tapi juga beda selera. Mulai dari makanan, hiburan, hingga keyakinan.
    Semua berbeda.
    <br />
    <br />
    <em>“Tidak jadi masalah?” Ya pasti masalah.</em> Tapi selama masih seru dan
    menyenangkan, kami jalani saja prosesnya. Saking serunya, sampai sekarang
    sudah tahun ke-11 kurang lebih kami gedebag-gedebug, heboh sendiri.
    <br />
    <br />
    Kata teman-teman, <em>“Ngapain sampai 11 tahun pacaran?”</em>
    <em> Ya ngapa-ngapain lah, masak nggak ngapa-ngapain. </em>
    Selama ini kami berproses. Mulai mengusahakan kehidupan yang kami anggap
    ideal, hingga berusaha berdamai dengan masa lalu yang penuh kubangan.
    <br />
    <br />
    Desember 2025—yang dulu berbeda kini mulai seirama. Menaggalkan ego, memilih
    untuk terus bersama. Kami sudah mantap dengan keputusan yang kami ambil—kami
    lamaran. Sederhana, tanpa dekorasi dan hiasan warna-warni, cukup orang tua
    serta doa yang ikut mengiringi.
    <br />
    <br />
    18 Januari 2027—hari Senin—kami akan mengucapkan janji untuk saling memiliki
    dan menjaga, dari sekarang sampai selama-lamanya. Pada waktu susah maupun
    senang, pada waktu kelimpahan maupun kekurangan, pada waktu sehat maupun
    sakit, untuk saling mengasihi dan menghargai, sampai maut memisahkan.
    <br />
    <br />
    Terima kasih untuk orang tua, saudara, keluarga, sahabat, dan orang-orang
    yang telah menemani dan menjadi <em>support system</em> yang luar biasa
    menyenangkan. Terima kasih atas doa baik kalian.
    <br />
    <br />
    <br />
  </>
);

export default function Story({ onNext }: StoryProps) {
  return (
    <section className="story section-panel" aria-labelledby="story-title">
      <div className="story-inner">
        <span className="story-signature">Jalan Saja</span>
        <div className="story-scroll" data-no-page-swipe>
          <p className="story-credits-text">{storyContent}</p>
        </div>
      </div>
      <button className="next-cue" onClick={onNext} aria-label="Next section">
        <span>02</span>
        <ChevronDown size={18} />
      </button>
    </section>
  );
}
