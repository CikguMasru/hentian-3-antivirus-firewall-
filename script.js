// =======================================================
// SKSTP2 CYBER ANTIVIRUS FIREWALL
// HENTIAN 3 - FULL SYSTEM SCAN
// COMPLETE 100%
// =======================================================


// =======================================================
// DATA SOALAN FULL SYSTEM SCAN
// =======================================================

const soalanFullSystemScan = [

    // ---------------------------------------------------
    // SOALAN 1
    // ---------------------------------------------------

    {
        soalan:
        "Mengapa DARVIH dianggap musuh utama negara?",

        jawapan: [

            "A. Hanya menjejaskan individu",

            "B. Menjejaskan kesihatan dan masa depan negara",

            "C. Hanya masalah disiplin",

            "D. Tidak memberi kesan kepada negara"

        ],

        betul: 1
    },


    // ---------------------------------------------------
    // SOALAN 2
    // ---------------------------------------------------

    {
        soalan:
        "Apakah kesan penyalahgunaan bahan terlarang terhadap masa depan seseorang?",

        jawapan: [

            "A. Membantu mencapai kejayaan dengan lebih cepat",

            "B. Boleh menjejaskan kesihatan, pelajaran, hubungan dan masa depan",

            "C. Menjadikan seseorang lebih berani",

            "D. Tidak memberi sebarang kesan"

        ],

        betul: 1
    },


    // ---------------------------------------------------
    // SOALAN 3
    // ---------------------------------------------------

    {
        soalan:
        "Apakah tindakan terbaik untuk membantu rakan yang terlibat dengan penyalahgunaan bahan?",

        jawapan: [

            "A. Membiarkannya supaya dia menyelesaikan sendiri",

            "B. Menyembunyikan perkara tersebut daripada semua orang",

            "C. Memberikan sokongan dan mendapatkan bantuan daripada orang dewasa yang dipercayai",

            "D. Mengikutinya supaya dia tidak bersendirian"

        ],

        betul: 2
    }

];


// =======================================================
// PEMBOLEH UBAH
// =======================================================

let soalanSekarang = 0;

let jawapanBetulCount = 0;

let sedangMenjawab = false;

let audioSekarang = null;


// =======================================================
// TUKAR HALAMAN
// =======================================================

function showPage(id) {

    document
        .querySelectorAll(".page")
        .forEach(function(page) {

            page.classList.remove("active");

        });


    const page =
        document.getElementById(id);


    if (page) {

        page.classList.add("active");

    }

}


// =======================================================
// HENTIKAN SEMUA AUDIO
// =======================================================

function stopAudio() {

    document
        .querySelectorAll("audio")
        .forEach(function(audio) {

            audio.pause();

            audio.currentTime = 0;

        });


    audioSekarang = null;

}


// =======================================================
// MAIN AUDIO
// =======================================================
// Audio dimainkan satu demi satu.
// Audio sebelumnya tidak akan memotong audio seterusnya.
// =======================================================

function playAudio(id) {

    return new Promise(function(resolve) {

        const audio =
            document.getElementById(id);


        if (!audio) {

            console.warn(
                "Audio tidak dijumpai:",
                id
            );

            resolve();

            return;

        }


        audio.pause();

        audio.currentTime = 0;

        audioSekarang = audio;


        let selesai = false;


        function selesaiAudio() {

            if (selesai) {

                return;

            }


            selesai = true;


            audio.removeEventListener(
                "ended",
                selesaiAudio
            );


            audio.removeEventListener(
                "error",
                ralatAudio
            );


            if (
                audioSekarang === audio
            ) {

                audioSekarang = null;

            }


            resolve();

        }


        function ralatAudio() {

            console.warn(
                "Gagal memainkan audio:",
                id
            );


            selesaiAudio();

        }


        audio.addEventListener(
            "ended",
            selesaiAudio
        );


        audio.addEventListener(
            "error",
            ralatAudio
        );


        const playPromise =
            audio.play();


        if (
            playPromise !== undefined
        ) {

            playPromise.catch(
                function(error) {

                    console.warn(
                        "Audio play error:",
                        id,
                        error
                    );


                    selesaiAudio();

                }
            );

        }

    });

}


// =======================================================
// MULAKAN FULL SYSTEM SCAN
// =======================================================

function mulaFullSystemScan() {

    stopAudio();


    soalanSekarang = 0;

    jawapanBetulCount = 0;

    sedangMenjawab = false;


    // Threat bermula 100%
    kemaskiniThreat(100);


    const status =
        document.getElementById(
            "scanStatus"
        );


    if (status) {

        status.innerHTML =
            "READY";

    }


    showPage(
        "pageScan"
    );

}


// =======================================================
// MULAKAN IMBASAN PENUH
// =======================================================

function bukaSoalan() {

    stopAudio();


    soalanSekarang = 0;

    jawapanBetulCount = 0;

    sedangMenjawab = false;


    kemaskiniThreat(100);


    showPage(
        "pageQuestion"
    );


    paparkanSoalan();

}


// =======================================================
// PAPARKAN SOALAN
// =======================================================

function paparkanSoalan() {

    const data =
        soalanFullSystemScan[
            soalanSekarang
        ];


    if (!data) {

        tamatFullSystemScan();

        return;

    }


    sedangMenjawab = false;


    // ---------------------------------------------------
    // NOMBOR SOALAN
    // ---------------------------------------------------

    const number =
        document.getElementById(
            "questionNumber"
        );


    if (number) {

        number.innerHTML =
            "SOALAN " +
            (soalanSekarang + 1) +
            " DARIPADA 3";

    }


    // ---------------------------------------------------
    // SOALAN
    // ---------------------------------------------------

    const question =
        document.getElementById(
            "questionBox"
        );


    if (question) {

        question.innerHTML =
            data.soalan;

    }


    // ---------------------------------------------------
    // STATUS
    // ---------------------------------------------------

    const status =
        document.getElementById(
            "questionStatus"
        );


    if (status) {

        status.innerHTML = "";

        status.style.color = "";

    }


    // ---------------------------------------------------
    // JAWAPAN
    // ---------------------------------------------------

    const area =
        document.getElementById(
            "answerArea"
        );


    if (!area) {

        return;

    }


    area.innerHTML = "";


    data.jawapan.forEach(
        function(
            jawapan,
            index
        ) {

            const button =
                document.createElement(
                    "button"
                );


            button.className =
                "answer";


            button.innerHTML =
                jawapan;


            button.onclick =
                function() {

                    jawapanFullSystemScan(
                        index
                    );

                };


            area.appendChild(
                button
            );

        }
    );


    kemaskiniQuestionThreat();

}


// =======================================================
// JAWAPAN FULL SYSTEM SCAN
// =======================================================

async function jawapanFullSystemScan(index) {

    if (sedangMenjawab) {

        return;

    }


    sedangMenjawab = true;


    const data =
        soalanFullSystemScan[
            soalanSekarang
        ];


    const buttons =
        document.querySelectorAll(
            "#answerArea .answer"
        );


    buttons.forEach(
        function(button) {

            button.disabled = true;

        }
    );


    // ===================================================
    // JAWAPAN BETUL
    // ===================================================

    if (index === data.betul) {


        jawapanBetulCount++;


        const status =
            document.getElementById(
                "questionStatus"
            );


        if (status) {

            status.style.color =
                "#00ff88";


            status.innerHTML =
                "✓ JAWAPAN TEPAT";

        }


        // ------------------------------------------------
        // SOALAN 1
        // ------------------------------------------------

        if (soalanSekarang === 0) {

            // 100% -> 67%
            kemaskiniThreat(67);


            // AUDIO BETUL
            await playAudio(
                "audioBetul"
            );

        }


        // ------------------------------------------------
        // SOALAN 2
        // ------------------------------------------------

        else if (soalanSekarang === 1) {

            // 67% -> 33%
            kemaskiniThreat(33);


            // AUDIO BETUL
            await playAudio(
                "audioBetul"
            );

        }


        // ------------------------------------------------
        // SOALAN 3
        // ------------------------------------------------

        else if (soalanSekarang === 2) {

            // 33% -> 0%
            kemaskiniThreat(0);


            // AUDIO BETUL KETIGA
            await playAudio(
                "audioBetul"
            );

        }


        // Sedikit masa sebelum soalan seterusnya
        await delay(900);


        // ------------------------------------------------
        // SOALAN SETERUSNYA
        // ------------------------------------------------

        if (
            soalanSekarang <
            soalanFullSystemScan.length - 1
        ) {

            soalanSekarang++;


            paparkanSoalan();

        }

        else {

            // Semua 3 soalan selesai
            await tamatFullSystemScan();

        }

    }


    // ===================================================
    // JAWAPAN SALAH
    // ===================================================

    else {


        const status =
            document.getElementById(
                "questionStatus"
            );


        if (status) {

            status.style.color =
                "#ff4444";


            status.innerHTML =
                "❌ JAWAPAN BELUM TEPAT";

        }


        // AUDIO JAWAPAN SALAH
        await playAudio(
            "audioSalah"
        );


        // AUDIO CUBA LAGI
        await playAudio(
            "audioCubaLagi"
        );


        await delay(500);


        // Benarkan cubaan semula
        sedangMenjawab = false;


        buttons.forEach(
            function(button) {

                button.disabled = false;

            }
        );

    }

}


// =======================================================
// KEMASKINI THREAT LEVEL
// =======================================================

function kemaskiniThreat(value) {


    // ---------------------------------------------------
    // HALAMAN PERMULAAN
    // ---------------------------------------------------

    const percent =
        document.getElementById(
            "threatPercent"
        );


    const bar =
        document.getElementById(
            "threatBarFill"
        );


    if (percent) {

        percent.innerHTML =
            value + "%";

    }


    if (bar) {

        bar.style.width =
            value + "%";

    }


    // ---------------------------------------------------
    // HALAMAN SCAN
    // ---------------------------------------------------

    const scanPercent =
        document.getElementById(
            "scanThreatPercent"
        );


    const scanBar =
        document.getElementById(
            "scanThreatBarFill"
        );


    if (scanPercent) {

        scanPercent.innerHTML =
            value + "%";

    }


    if (scanBar) {

        scanBar.style.width =
            value + "%";

    }


    // ---------------------------------------------------
    // HALAMAN SOALAN
    // ---------------------------------------------------

    const questionThreat =
        document.getElementById(
            "questionThreat"
        );


    const questionBar =
        document.getElementById(
            "questionThreatBar"
        );


    if (questionThreat) {

        questionThreat.innerHTML =
            value + "%";

    }


    if (questionBar) {

        questionBar.style.width =
            value + "%";

    }

}


// =======================================================
// KEMASKINI THREAT MENGIKUT SOALAN
// =======================================================

function kemaskiniQuestionThreat() {

    let value = 100;


    if (soalanSekarang === 0) {

        value = 100;

    }

    else if (soalanSekarang === 1) {

        value = 67;

    }

    else if (soalanSekarang === 2) {

        value = 33;

    }


    kemaskiniThreat(
        value
    );

}


// =======================================================
// TAMAT FULL SYSTEM SCAN
// =======================================================

async function tamatFullSystemScan() {


    // ===================================================
    // THREAT LEVEL = 0%
    // ===================================================

    kemaskiniThreat(0);


    // ===================================================
    // STATUS SCAN
    // ===================================================

    const status =
        document.getElementById(
            "scanStatus"
        );


    if (status) {

        status.innerHTML =
            "SCAN COMPLETE";

    }


    // ===================================================
    // PAPAR HALAMAN TAHNIAH
    // ===================================================

    showPage(
        "pageComplete"
    );


    // ===================================================
    // AUDIO 1
    // FULL SYSTEM SCAN COMPLETE
    // ===================================================

    await playAudio(
        "audioFullSystemScanComplete"
    );

    // ===================================================
    // SELESAI
    // ===================================================

    console.log(
        "=========================================="
    );


    console.log(
        "FULL SYSTEM SCAN COMPLETE"
    );


    console.log(
        "THREAT LEVEL: 0%"
    );


    console.log(
        "NEXT: ANTIVIRUS UPDATE"
    );


    console.log(
        "=========================================="

    );

}


// =======================================================
// KEMBALI KE SOALAN
// =======================================================

function kembaliKeSoalan() {

    stopAudio();


    showPage(
        "pageQuestion"
    );


    paparkanSoalan();

}


// =======================================================
// TERUSKAN KE ANTIVIRUS UPDATE
// =======================================================

function teruskanAntivirusUpdate() {

    stopAudio();


    /*
       HENTIAN 4 BELUM DISAMBUNG.

       Selepas Hentian 4 siap,
       fungsi ini akan membuka
       ANTIVIRUS UPDATE.
    */


    alert(
        "HENTIAN 4 — ANTIVIRUS UPDATE akan dibina selepas Hentian 3 disahkan siap."
    );

}


// =======================================================
// IMBAS EJEN BAHARU
// =======================================================

function imbasEjenBaharu() {

    stopAudio();


    soalanSekarang = 0;

    jawapanBetulCount = 0;

    sedangMenjawab = false;


    kemaskiniThreat(100);


    const status =
        document.getElementById(
            "scanStatus"
        );


    if (status) {

        status.innerHTML =
            "READY";

    }


    showPage(
        "pageStart"
    );

}


// =======================================================
// DELAY
// =======================================================

function delay(ms) {

    return new Promise(
        function(resolve) {

            setTimeout(
                resolve,
                ms
            );

        }
    );

}


// =======================================================
// WINDOW LOAD
// =======================================================

window.addEventListener(
    "load",
    function() {


        // ------------------------------------------------
        // THREAT AWAL
        // ------------------------------------------------

        kemaskiniThreat(100);


        // ------------------------------------------------
        // CONSOLE
        // ------------------------------------------------

        console.log(
            "=========================================="
        );


        console.log(
            "SKSTP2 CYBER ANTIVIRUS FIREWALL"
        );


        console.log(
            "HENTIAN 3 - FULL SYSTEM SCAN"
        );


        console.log(
            "COMPLETE 100%"
        );


        console.log(
            "=========================================="
        );


        console.log(
            "SOALAN:"
        );


        console.log(
            "1. MENGAPA DARVIH DIANGGAP MUSUH UTAMA NEGARA?"
        );


        console.log(
            "2. KESAN PENYALAHGUNAAN BAHAN TERLARANG"
        );


        console.log(
            "3. TINDAKAN MEMBANTU RAKAN"
        );


        console.log(
            "=========================================="
        );


        console.log(
            "THREAT LEVEL:"
        );


        console.log(
            "100% -> 67% -> 33% -> 0%"
        );


        console.log(
            "=========================================="
        );


        console.log(
            "AUDIO SEQUENCE:"
        );


        console.log(
            "1. BETUL"
        );


        console.log(
            "2. FULL SYSTEM SCAN COMPLETE"
        );


        console.log(
            "3. TAHNIAH - TERUSKAN KE ANTIVIRUS UPDATE"
        );


        console.log(
            "=========================================="
        );


        console.log(
            "SYSTEM READY"
        );


        console.log(
            "=========================================="

        );

    }
);