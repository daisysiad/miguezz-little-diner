/**
 * MIGUEZZ'S LITTLE DINER - EDITABLE PERSONAL CONTENT
 * Semua teks personal disimpan di sini supaya gampang diedit kapan saja tanpa ubah layout.
 * Aturan penulisan: tanpa em-dash, tanpa tanda hubung pada kata ulang Indonesia (hati hati, sama sama, dll).
 */
window.DINER_CONTENT = {
  entrance: {
    title: "Miguezz's Little Diner",
    greeting: "Sugeng Rawuh Bubu",
    personalNote: "bubu abis kerja seharian pasti capek ya? masuk dulu sini bubu dan duduk bentar ga usah buru buru kan ngga lagi lomba lari hehehe",
    buttonLabel: "Come on in, Bubu!"
  },

  welcome: {
    heading: "Sugeng Rawuh di Dapur Kecilnya Bubu",
    subheading: "tempat kecil yang dd siapin khusus buat bubu mampir kalo lagi capek kerja atau lagi pengen istirahat sebentar",
    paragraphs: [
      "hai bubu ganteng manis sayangnya dd, dd bikin tempat kecil ini khusus buat bubu soalnya tiap hari bubu udah sibuk ngurusin pelayanan di tempat kerja, ngadepin macem macem orang, kadang pulang malem juga",
      "anggep aja ini dapur rumahan kecil punya bubu sendiri, di sini bubu ga perlu grasak grusuk ngepel lantai, ga perlu lari lari ngejar jam masuk, dan ga perlu mikirin pesenan ratusan nasi box dulu",
      "pelan pelan aja liatnya ya ok bubu, tinggal klik sudut mana aja yang mau bubu buka"
    ],
    signoff: "dari dede yang sayang bubu banyak banyak",
    kitchenCaption: "suasana dapur kecil buat bubu istirahat abis kerja seharian"
  },

  dishes: {
    heading: "Hidangan Istimewa dari Dapur",
    intro: "beberapa sajian rumahan yang identik sama keseharian bubu, klik tiap hidangan kalo mau baca catatan kecil dari dd",
    items: [
      {
        id: "tumpeng-kuning",
        category: "catering",
        title: "Tumpeng Nasi Kuning Komplit",
        subtitle: "nasi kuning gurih santan, ayam goreng lengkuas, telur balado, perkedel kentang, sama urap sayur",
        remark: "ini kalo kata dd cocok banget buat ngerayain tiap kali bubu berhasil ngelewatin minggu kerja yang padet banget, porsinya rame tapi tetep harus bubu yang makan duluan",
        servingNote: "disajiin di atas tampah anyaman bambu beralas daun pisang",
        sideDishes: ["Nasi kuning", "Ayam goreng", "Telur balado", "Perkedel", "Urap sayur", "Sambal terasi"],
        illustrationType: "tumpeng"
      },
      {
        id: "nasi-kotak-dinas",
        category: "catering",
        title: "Nasi Kotak Spesial 200 Box",
        subtitle: "nasi putih pulen, ayam bumbu, orek tempe tahu, lalapan, dan sambal dalam kotak",
        remark: "inget banget bubu cerita pernah ngerjain pesenan nasi box sampe 140 box, 50 box, terus besoknya 200 box sampe kaki mleyot, semoga bonusnya beneran 50x lipat ya bubu aamiinn",
        servingNote: "dikemas rapi pake mika sekat dan daun pisang",
        sideDishes: ["Ayam bumbu", "Tempe dan tahu bacem", "Sambal", "Lalapan timun"],
        illustrationType: "nasikotak"
      },
      {
        id: "soto-hangat",
        category: "rumahan",
        title: "Soto Ayam Kuah Bening Hangat",
        subtitle: "kuah kaldu hangat dengan suwiran ayam, soun, kol, seledri, bawang goreng, dan perasan jeruk nipis",
        remark: "waktu itu bubu pernah bilang perutnya kembung dari pagi terus malemnya makan soto, di sini dd siapin semangkuk yang masih hangat biar perut bubu langsung enakan dan ngga mual lagi",
        servingNote: "disajiin di mangkuk lengkap sama sambal terpisah",
        sideDishes: ["Kuah kaldu hangat", "Suwiran ayam", "Perkedel kentang", "Kerupuk udang"],
        illustrationType: "soto"
      },
      {
        id: "lemper-abon",
        category: "jajan",
        title: "Lemper Ketan Isi Abon",
        subtitle: "ketan gurih santan dibungkus daun pisang dengan isian abon",
        remark: "bener bener kita gatau isi tas orang lain, ternyata bubu suka nyimpen lemper isi abon di tas buat ganjel perut di jalan, dd baru tau ada lemper isi abon gara gara bubu loh",
        servingNote: "dibungkus daun pisang buat dimakan pas perjalanan pulang",
        sideDishes: ["Ketan kukus santan", "Abon gurih", "Daun pisang bakar"],
        illustrationType: "lemper"
      },
      {
        id: "lauk-rumahan",
        category: "rumahan",
        title: "Sepiring Lauk Rumahan Komplit",
        subtitle: "telur balado merah, tempe goreng garing, sayur bening bayam, dan sambal ulek cobek",
        remark: "bubu jangan makan telur ceplok pake kecap doang dong, minimal ada sayur sama lauk yang bener biar bubu tetep kuat dan ngga gampang sakit",
        servingNote: "piring putih motif vintage",
        sideDishes: ["Telur balado", "Tempe dan tahu", "Sayur bayam", "Sambal ulek"],
        illustrationType: "rumahan"
      },
      {
        id: "titipan-brownies",
        category: "jajan",
        title: "Brownies & Cheesecake",
        subtitle: "potongan brownies coklat dan cheesecake buat naikin mood bubu",
        remark: "masih dd tagih ya bubu brownies buatan mamah bubu yang waktu itu ketunda gara gara coklatnya abis sama ovennya mau dibersihin dulu, cheesecake nya juga jangan diabisin sendirian ya dd mau",
        servingNote: "disajiin di piring kecil",
        sideDishes: ["Brownies cokelat", "Cheesecake dingin", "Teh hangat"],
        illustrationType: "brownies"
      }
    ]
  },

  notes: {
    heading: "Catatan Kecil dari Dapur",
    intro: "kumpulan tempelan catatan kecil soal bubu, klik masing masing kertasnya buat baca isinya",
    items: [
      {
        id: "note-1",
        pinColor: "terracotta",
        label: "CATATAN #01",
        title: "Soal Bubu yang Soft Spoken",
        preview: "kalo baca chat dari bubu tuh bawaannya tenang...",
        fullText: "bubu tuh soft spoken banget ya jadi tiap kali baca balasan dari bubu tuh bawaannya langsung tenang gitu padahal dd kadang suka overthinking sendiri takut ganggu atau takut nyepam tapi bubu selalu nenangin dengan sabar",
        footerTag: "dari dd"
      },
      {
        id: "note-2",
        pinColor: "olive",
        label: "CATATAN #02",
        title: "Jangan Lupa Makan Banyak",
        preview: "awas kalo cuma makan ceplok pake kecap doang...",
        fullText: "bubu kalo di tempat kerja rame banget suka ga nafsu makan atau makannya mepet gantian sholat, pokoknya bubu harus makan yang bener biar ngga masuk angin, ngga kembung, sama kaki bubu ngga mleyot terus ok",
        footerTag: "pengingat harian buat bubu"
      },
      {
        id: "note-3",
        pinColor: "gold",
        label: "CATATAN #03",
        title: "Bubu Ntik Ganteng Keren Duren",
        preview: "my ntik nteng ku yang selalu keren tiap hari...",
        fullText: "di mata dd bubu tetep bubu cantik ganteng manis paling keren sedunianya dd, titik ga pake koma",
        footerTag: "fakta mutlak dari dede"
      },
      {
        id: "note-4",
        pinColor: "terracotta",
        label: "CATATAN #04",
        title: "Makasih Udah Jadi Tempat Cerita",
        preview: "dari urusan skripsi dd sampe hal hal random...",
        fullText: "makasih ya bubu udah selalu nyimak cerita dd mulai dari urusan revisi skripsi yang bikin sebel sampe hal hal random yang bahkan ngga penting, dd seneng banget bisa kenal dan jadi anaknya bubu",
        footerTag: "dede love bubu celalu celamanya"
      },
      {
        id: "note-5",
        pinColor: "olive",
        label: "CATATAN #05",
        title: "Tim Balsem & Koyo",
        preview: "abis ngerjain pesenan ratusan nasi box langsung pasang koyo...",
        fullText: "lucu banget bubu pas ditanya apa pake hotcream jawabnya pake balsem, terus malemnya minta dipasangin koyo sama dipijet dikit gara gara badan remuk, semoga abis istirahat pegel pegel bubu langsung ilang semua aamiinn",
        footerTag: "catatan penting"
      },
      {
        id: "note-6",
        pinColor: "gold",
        label: "CATATAN #06",
        title: "Awas Kalo Minta Maaf Terus",
        preview: "inget kata bubu: jangan minta maaf kalo ngga salah...",
        fullText: "bubu sering banget ngajarin dd biar ngga jadi orang ga enakan terus tapi bubunya sendiri kadang masih suka minta maaf kalo telat bales chat padahal lagi kerja, bubu juga ngga perlu minta maaf ya, dd selalu ngerti kok",
        footerTag: "balikkin nasihat bubu"
      }
    ]
  },

  receipt: {
    heading: "Nota Pesenan Khusus Buat Bubu",
    intro: "biasanya bubu yang ngurusin nota dan pesenan orang lain di dapur, sekarang gantian bubu yang dapet slip pesenan khusus dari dd, klik tiap baris item di nota samping buat liat pesan di baliknya ya bubu",
    slipTitle: "One Special Order for Bubu.",
    items: [
      {
        code: "01",
        name: "1x Paket Istirahat Tanpa Alarm",
        qty: "1 Porsi",
        note: "khusus buat bubu yang bangun jam 4.30 pagi berangkat kerja dengan muka bantal, hari ini jatahnya bubu istirahat yang nyenyak",
        annotation: "catatan: semoga hari minggu libur beneran"
      },
      {
        code: "02",
        name: "1x Porsi Makan Siang Tepat Waktu",
        qty: "Wajib",
        note: "ngga boleh telat makan lagi pas jam rame pengunjung, kalo bubu sehat dan kenyang dd juga ikut seneng dengernya",
        annotation: "catatan: minum air putih yang banyak juga bubu"
      },
      {
        code: "03",
        name: "2x Lemper Abon & Jajan Pulang Kerja",
        qty: "Bekal Tas",
        note: "buat nemenin bubu jalan dari halte bis atau stasiun sebelum pulang ke rumah biar perjalanan pulang bubu selalu ada manis manisnya",
        annotation: "catatan: jangan bawa roti o di krl nanti jadi roti i ya"
      },
      {
        code: "04",
        name: "1x Loyang Brownies & Cheesecake",
        qty: "Moodbooster",
        note: "buat naikin mood bubu kalo di tempat kerja ketemu pelanggan yang bikin kesel, kalo batre sosial bubu abis tinggal duduk manis dan makan yang manis manis",
        annotation: "catatan: bagian dd jangan lupa disisain"
      },
      {
        code: "05",
        name: "1001x Doa & Semangat dari Dede",
        qty: "Unlimited",
        note: "meskipun ketikan dd kadang cuma bisa nemenin dari jauh, dd selalu doain bubu kuat terus kerjanya, dilancarin rezekinya, dan dijauhin dari orang orang yang nyebelin",
        annotation: "catatan: lunas dibayar pake sayang dd"
      }
    ]
  },

  letterSection: {
    heading: "A Table Reserved Just for You.",
    intro: "meja kecil di sudut dapur ini udah dd siapin khusus buat bubu, klik segel di amplopnya buat buka surat dari dd",
    date: "Desember 2026",
    salutation: "halo bubu sayang,",
    paragraphs: [
      "makasih banyak ya bubu udah mau nerima dd jadi anak bubu, padahal awalnya dd sempet sungkan banget takut ganggu atau takut bikin posisi abang berubah, ternyata bubu baik banget, sabar banget, dan selalu bikin dd ngerasa diterima",
      "dd tau bubu tiap hari capek kerja dari pagi sampe sore, kadang malem juga masih belum pulang, belum lagi kalo lagi ada ratusan pesenan nasi box, tapi bubu tetep sempetin balesin chat dd yang kadang panjang banget atau random banget ini",
      "bubu inget ya, bubu ngga perlu selalu keliatan kuat sendirian, kalo bubu lagi capek, lagi kesel sama orang di tempat kerja, atau lagi badmood, bubu boleh banget cerita ke dd kapan aja, dd siap dengerin kok",
      "jaga kesehatan terus ya bubu cantik ganteng keren manis kesayangan dd, jangan telat makan, jangan sampe sakit lagi, dan semoga semua hal baik selalu balik ke bubu berkali kali lipat"
    ],
    closing: "sayang bubu selalu, Dede Eina."
  },

  farewell: {
    title: "Thank you for stopping by, Bubu",
    subtitle: "there's always a little place for you here",
    personalNote: "kalo bubu lagi capek abis kerja atau lagi butuh tempat mampir sebentar, pintu dapur kecil ini selalu kebuka buat bubu"
  }
};
