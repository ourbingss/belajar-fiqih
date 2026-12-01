
/* =====================================
   E-FIQIH - KUIS JAVASCRIPT
   40 SOAL PEMBELAJARAN FIQIH
===================================== */

// =====================================
// 1. DATA SOAL KUIS
// =====================================

const questions = [

    // BAB 1 - THAHARAH

    {
        chapter: "Thaharah",
        q: "Apa yang dimaksud dengan thaharah?",
        options: [
            "Membersihkan pakaian saja",
            "Bersuci dari hadas dan najis",
            "Melaksanakan ibadah puasa",
            "Membaca Al-Qur'an"
        ],
        answer: 1,
        explanation: "Thaharah adalah bersuci dari hadas dan najis sebagai salah satu syarat dalam ibadah tertentu."
    },
    {
        chapter: "Thaharah",
        q: "Apa tujuan utama melakukan thaharah?",
        options: [
            "Agar terlihat lebih menarik",
            "Agar pakaian menjadi baru",
            "Menjaga kesucian sebelum beribadah",
            "Menghindari kegiatan sehari-hari"
        ],
        answer: 2,
        explanation: "Thaharah bertujuan menjaga kesucian agar seseorang dapat melaksanakan ibadah dengan benar."
    },
    {
        chapter: "Thaharah",
        q: "Berikut ini yang termasuk contoh najis adalah ...",
        options: [
            "Air hujan",
            "Air sumur",
            "Air laut",
            "Air kencing"
        ],
        answer: 3,
        explanation: "Air kencing termasuk najis yang harus dibersihkan."
    },
    {
        chapter: "Thaharah",
        q: "Air yang dapat digunakan untuk bersuci disebut ...",
        options: [
            "Air mutlak",
            "Air kopi",
            "Air teh",
            "Air sirup"
        ],
        answer: 0,
        explanation: "Air mutlak adalah air suci dan menyucikan yang dapat digunakan untuk bersuci."
    },
    {
        chapter: "Thaharah",
        q: "Membersihkan najis dari tubuh atau pakaian merupakan bagian dari ...",
        options: [
            "Perdagangan",
            "Thaharah",
            "Muamalah",
            "Puasa"
        ],
        answer: 1,
        explanation: "Membersihkan najis merupakan bagian dari thaharah atau bersuci."
    },

    // BAB 2 - WUDU DAN TAYAMUM

    {
        chapter: "Wudu dan Tayamum",
        q: "Wudu dilakukan untuk menghilangkan ...",
        options: [
            "Hadas kecil",
            "Hadas besar",
            "Semua jenis penyakit",
            "Rasa lapar"
        ],
        answer: 0,
        explanation: "Wudu merupakan salah satu cara bersuci untuk menghilangkan hadas kecil."
    },
    {
        chapter: "Wudu dan Tayamum",
        q: "Berapa kali membasuh wajah dalam wudu?",
        options: [
            "Satu kali wajib",
            "Dua kali wajib",
            "Tiga kali wajib",
            "Empat kali wajib"
        ],
        answer: 0,
        explanation: "Dalam mazhab Syafi'i, membasuh wajah satu kali termasuk rukun wudu. Tiga kali merupakan sunah."
    },
    {
        chapter: "Wudu dan Tayamum",
        q: "Apa yang digunakan untuk melakukan tayamum?",
        options: [
            "Minyak wangi",
            "Debu atau tanah yang suci",
            "Air laut",
            "Daun kering"
        ],
        answer: 1,
        explanation: "Tayamum dilakukan menggunakan debu atau permukaan tanah yang suci sesuai ketentuan."
    },
    {
        chapter: "Wudu dan Tayamum",
        q: "Tayamum diperbolehkan ketika ...",
        options: [
            "Ingin menghemat waktu saja",
            "Tidak ingin mandi",
            "Tidak menemukan air atau ada uzur menggunakan air",
            "Sedang merasa bosan"
        ],
        answer: 2,
        explanation: "Tayamum merupakan keringanan ketika tidak tersedia air atau terdapat uzur syar'i untuk menggunakannya."
    },
    {
        chapter: "Wudu dan Tayamum",
        q: "Salah satu rukun wudu menurut mazhab Syafi'i adalah ...",
        options: [
            "Membaca doa setelah wudu",
            "Mengeringkan rambut",
            "Menyikat gigi",
            "Membasuh kedua kaki sampai mata kaki"
        ],
        answer: 3,
        explanation: "Membasuh kedua kaki sampai mata kaki termasuk rukun wudu menurut mazhab Syafi'i."
    },

    // BAB 3 - SALAT FARDU

    {
        chapter: "Salat Fardu",
        q: "Berapa jumlah salat fardu dalam sehari semalam?",
        options: [
            "Tiga waktu",
            "Lima waktu",
            "Enam waktu",
            "Tujuh waktu"
        ],
        answer: 1,
        explanation: "Salat fardu yang wajib dilaksanakan setiap hari berjumlah lima waktu."
    },
    {
        chapter: "Salat Fardu",
        q: "Salat Subuh terdiri dari ...",
        options: [
            "Dua rakaat",
            "Tiga rakaat",
            "Empat rakaat",
            "Lima rakaat"
        ],
        answer: 0,
        explanation: "Salat Subuh terdiri dari dua rakaat."
    },
    {
        chapter: "Salat Fardu",
        q: "Salat Magrib terdiri dari ...",
        options: [
            "Dua rakaat",
            "Empat rakaat",
            "Tiga rakaat",
            "Lima rakaat"
        ],
        answer: 2,
        explanation: "Salat Magrib terdiri dari tiga rakaat."
    },
    {
        chapter: "Salat Fardu",
        q: "Menghadap kiblat merupakan salah satu ...",
        options: [
            "Sunah salat",
            "Pembatal salat",
            "Larangan salat",
            "Syarat sah salat"
        ],
        answer: 3,
        explanation: "Menghadap kiblat termasuk syarat sah salat bagi orang yang mampu dan tidak memiliki uzur."
    },
    {
        chapter: "Salat Fardu",
        q: "Gerakan salat yang dilakukan setelah rukuk adalah ...",
        options: [
            "Sujud",
            "Iktidal",
            "Duduk tahiyat",
            "Salam"
        ],
        answer: 1,
        explanation: "Setelah rukuk, seseorang melakukan iktidal sebelum turun untuk sujud."
    },

    // BAB 4 - PUASA

    {
        chapter: "Puasa",
        q: "Puasa Ramadan dilaksanakan selama ...",
        options: [
            "Satu bulan Ramadan",
            "Dua bulan",
            "Satu minggu",
            "Sepuluh hari"
        ],
        answer: 0,
        explanation: "Puasa Ramadan dilaksanakan selama bulan Ramadan."
    },
    {
        chapter: "Puasa",
        q: "Puasa dimulai sejak ...",
        options: [
            "Matahari terbit",
            "Waktu Zuhur",
            "Terbit fajar sampai terbenam matahari",
            "Waktu Asar"
        ],
        answer: 2,
        explanation: "Puasa wajib dimulai sejak terbit fajar hingga terbenam matahari."
    },
    {
        chapter: "Puasa",
        q: "Makan sebelum waktu Subuh saat berpuasa disebut ...",
        options: [
            "Berbuka",
            "Sahur",
            "Sedekah",
            "Zakat"
        ],
        answer: 1,
        explanation: "Sahur adalah makan sebelum terbit fajar sebagai persiapan menjalankan puasa."
    },
    {
        chapter: "Puasa",
        q: "Orang yang sedang berpuasa wajib menghindari ...",
        options: [
            "Membaca buku",
            "Belajar",
            "Berolahraga ringan",
            "Makan dan minum dengan sengaja pada siang hari"
        ],
        answer: 3,
        explanation: "Makan dan minum dengan sengaja pada siang hari membatalkan puasa."
    },
    {
        chapter: "Puasa",
        q: "Waktu berbuka puasa adalah ketika ...",
        options: [
            "Matahari terbenam",
            "Matahari terbit",
            "Waktu Zuhur",
            "Waktu Subuh"
        ],
        answer: 0,
        explanation: "Waktu berbuka dimulai ketika matahari telah terbenam."
    },

    // BAB 5 - ZAKAT

    {
        chapter: "Zakat",
        q: "Apa pengertian zakat?",
        options: [
            "Pinjaman kepada teman",
            "Hadiah kepada keluarga",
            "Mengeluarkan sebagian harta sesuai ketentuan syariat",
            "Membeli kebutuhan sehari-hari"
        ],
        answer: 2,
        explanation: "Zakat adalah mengeluarkan bagian tertentu dari harta atau kewajiban tertentu sesuai ketentuan syariat."
    },
    {
        chapter: "Zakat",
        q: "Zakat fitrah wajib ditunaikan pada bulan ...",
        options: [
            "Muharam",
            "Ramadan",
            "Safar",
            "Rajab"
        ],
        answer: 1,
        explanation: "Zakat fitrah berkaitan dengan bulan Ramadan dan ditunaikan sebelum salat Idulfitri."
    },
    {
        chapter: "Zakat",
        q: "Orang yang berhak menerima zakat disebut ...",
        options: [
            "Muzakki",
            "Pedagang",
            "Musafir saja",
            "Mustahik"
        ],
        answer: 3,
        explanation: "Mustahik adalah orang atau golongan yang berhak menerima zakat."
    },
    {
        chapter: "Zakat",
        q: "Orang yang mengeluarkan zakat disebut ...",
        options: [
            "Muzakki",
            "Mustahik",
            "Amil",
            "Musafir"
        ],
        answer: 0,
        explanation: "Muzakki adalah orang yang wajib atau menunaikan zakat."
    },
    {
        chapter: "Zakat",
        q: "Berikut ini yang termasuk golongan penerima zakat adalah ...",
        options: [
            "Orang kaya",
            "Pedagang besar",
            "Fakir",
            "Orang yang tidak membutuhkan bantuan"
        ],
        answer: 2,
        explanation: "Fakir termasuk salah satu dari delapan golongan penerima zakat."
    },

    // BAB 6 - JUAL BELI

    {
        chapter: "Jual Beli",
        q: "Apa tujuan utama kegiatan jual beli?",
        options: [
            "Mendapatkan keuntungan dengan cara yang dibenarkan",
            "Merugikan pembeli",
            "Menipu orang lain",
            "Mengambil barang tanpa izin"
        ],
        answer: 0,
        explanation: "Jual beli merupakan kegiatan pertukaran barang atau jasa dengan cara yang dibenarkan."
    },
    {
        chapter: "Jual Beli",
        q: "Hukum asal jual beli dalam Islam adalah ...",
        options: [
            "Haram",
            "Makruh",
            "Wajib",
            "Mubah"
        ],
        answer: 3,
        explanation: "Hukum asal jual beli adalah mubah selama tidak mengandung unsur yang dilarang syariat."
    },
    {
        chapter: "Jual Beli",
        q: "Salah satu unsur yang dilarang dalam jual beli adalah ...",
        options: [
            "Kejujuran",
            "Penipuan",
            "Kerelaan kedua pihak",
            "Kejelasan barang"
        ],
        answer: 1,
        explanation: "Penipuan atau tadlis dilarang karena merugikan dan menyesatkan pihak lain."
    },
    {
        chapter: "Jual Beli",
        q: "Dalam transaksi jual beli, kedua pihak sebaiknya memiliki ...",
        options: [
            "Paksaan",
            "Permusuhan",
            "Kerelaan",
            "Kecurangan"
        ],
        answer: 2,
        explanation: "Kerelaan kedua pihak merupakan prinsip penting dalam transaksi jual beli."
    },
    {
        chapter: "Jual Beli",
        q: "Menjelaskan kondisi barang dengan jujur merupakan contoh ...",
        options: [
            "Perilaku terpuji dalam jual beli",
            "Kecurangan perdagangan",
            "Penipuan pembeli",
            "Perbuatan yang merugikan"
        ],
        answer: 0,
        explanation: "Kejujuran dalam menjelaskan kondisi barang merupakan perilaku terpuji dalam jual beli."
    },

    // BAB 7 - HUKUM WARIS

    {
        chapter: "Hukum Waris",
        q: "Ilmu yang mempelajari pembagian harta peninggalan disebut ...",
        options: [
            "Tajwid",
            "Faraid",
            "Tarikh",
            "Akhlak"
        ],
        answer: 1,
        explanation: "Faraid adalah ilmu yang membahas ketentuan pembagian warisan."
    },
    {
        chapter: "Hukum Waris",
        q: "Harta yang ditinggalkan seseorang setelah meninggal dunia disebut ...",
        options: [
            "Hibah",
            "Hadiah",
            "Wakaf",
            "Harta warisan"
        ],
        answer: 3,
        explanation: "Harta warisan adalah harta peninggalan orang yang meninggal setelah memperhatikan kewajiban terkait."
    },
    {
        chapter: "Hukum Waris",
        q: "Salah satu ahli waris yang dapat menerima warisan adalah ...",
        options: [
            "Anak kandung",
            "Tetangga jauh",
            "Teman sekolah",
            "Rekan kerja"
        ],
        answer: 0,
        explanation: "Anak kandung termasuk ahli waris berdasarkan ketentuan hukum waris Islam."
    },
    {
        chapter: "Hukum Waris",
        q: "Pembagian warisan dalam Islam harus berdasarkan ...",
        options: [
            "Keinginan orang terkuat",
            "Keputusan sepihak",
            "Ketentuan syariat",
            "Kedekatan pertemanan"
        ],
        answer: 2,
        explanation: "Pembagian warisan harus mengikuti ketentuan syariat Islam."
    },
    {
        chapter: "Hukum Waris",
        q: "Sebelum harta warisan dibagikan, salah satu kewajiban yang perlu diperhatikan adalah ...",
        options: [
            "Membeli kendaraan",
            "Menyelesaikan utang pewaris",
            "Membagikan semua harta tanpa perhitungan",
            "Memberikan seluruh harta kepada tetangga"
        ],
        answer: 1,
        explanation: "Utang pewaris perlu diselesaikan dari harta peninggalan sebelum pembagian warisan kepada ahli waris."
    },

    // BAB 8 - ADAB KEHIDUPAN SEHARI-HARI

    {
        chapter: "Adab",
        q: "Apa yang dimaksud dengan adab dalam Islam?",
        options: [
            "Aturan dalam perdagangan saja",
            "Kegiatan olahraga",
            "Cara berpakaian saja",
            "Tata krama dan perilaku baik sesuai ajaran Islam"
        ],
        answer: 3,
        explanation: "Adab merupakan tata krama dan perilaku baik yang sesuai dengan ajaran Islam."
    },
    {
        chapter: "Adab",
        q: "Bagaimana sikap yang baik ketika bertemu orang lain?",
        options: [
            "Mengucapkan salam",
            "Berpaling tanpa alasan",
            "Berteriak",
            "Mengejek"
        ],
        answer: 0,
        explanation: "Mengucapkan salam merupakan salah satu adab baik ketika bertemu sesama Muslim."
    },
    {
        chapter: "Adab",
        q: "Ketika orang tua sedang berbicara, sebaiknya kita ...",
        options: [
            "Memotong pembicaraan",
            "Mengabaikannya",
            "Mendengarkan dengan sopan",
            "Berteriak"
        ],
        answer: 2,
        explanation: "Mendengarkan dengan sopan merupakan bentuk penghormatan kepada orang tua."
    },
    {
        chapter: "Adab",
        q: "Sikap yang baik ketika menggunakan media sosial adalah ...",
        options: [
            "Menyebarkan berita palsu",
            "Memeriksa kebenaran informasi sebelum membagikannya",
            "Menghina orang lain",
            "Menyebarkan rahasia orang"
        ],
        answer: 1,
        explanation: "Memeriksa kebenaran informasi merupakan bentuk tanggung jawab dan adab dalam menggunakan media sosial."
    },
    {
        chapter: "Adab",
        q: "Menjaga kebersihan lingkungan merupakan ...",
        options: [
            "Perbuatan yang tidak penting",
            "Tugas orang lain saja",
            "Kegiatan yang harus dihindari",
            "Perilaku terpuji"
        ],
        answer: 3,
        explanation: "Menjaga kebersihan lingkungan merupakan perilaku terpuji yang mencerminkan kepedulian dan tanggung jawab."
    }

];

// =====================================
// 2. VARIABEL KUIS
// =====================================

let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);
let timeLeft = 40 * 60;
let timerInterval = null;
let quizFinished = false;

// =====================================
// 3. MENGAMBIL ELEMEN HTML
// =====================================

const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const answeredCount = document.getElementById("answeredCount");
const timerElement = document.getElementById("timer");

const questionNavigation = document.getElementById("questionNavigation");

const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");
const finishBtn = document.getElementById("finishBtn");

const quizContent = document.getElementById("quizContent");
const resultContainer = document.getElementById("resultContainer");

// =====================================
// 4. VALIDASI ELEMEN HTML
// =====================================

if (
    !questionNumber ||
    !questionText ||
    !optionsContainer ||
    !progressFill ||
    !progressText ||
    !answeredCount ||
    !timerElement ||
    !questionNavigation ||
    !previousBtn ||
    !nextBtn ||
    !finishBtn ||
    !quizContent ||
    !resultContainer
) {
    console.error(
        "Elemen HTML kuis tidak lengkap. Periksa kembali ID pada kuis.html."
    );
} else {

    // =====================================
    // 5. MENAMPILKAN PERTANYAAN
    // =====================================

    function showQuestion() {

        if (quizFinished) return;

        const question = questions[currentQuestion];

        questionNumber.textContent =
            "SOAL " + (currentQuestion + 1) + " DARI " + questions.length;

        questionText.textContent = question.q;

        optionsContainer.innerHTML = "";

        question.options.forEach(function (option, index) {

            const optionElement = document.createElement("button");

            optionElement.type = "button";
            optionElement.className = "option";

            if (userAnswers[currentQuestion] === index) {
                optionElement.classList.add("selected");
            }

            optionElement.innerHTML = `
                <span class="option-letter">
                    ${String.fromCharCode(65 + index)}
                </span>
                <span class="option-text"></span>
            `;

            optionElement.querySelector(".option-text").textContent = option;

            optionElement.addEventListener("click", function () {
                selectAnswer(index);
            });

            optionsContainer.appendChild(optionElement);

        });

        previousBtn.disabled = currentQuestion === 0;

        previousBtn.style.opacity =
            currentQuestion === 0 ? "0.5" : "1";

        nextBtn.textContent =
            currentQuestion === questions.length - 1
                ? "Soal Terakhir"
                : "Soal Berikutnya →";

        updateProgress();
        updateQuestionNavigation();

    }

    // =====================================
    // 6. MEMILIH JAWABAN
    // =====================================

    function selectAnswer(index) {

        if (quizFinished) return;

        userAnswers[currentQuestion] = index;

        showQuestion();

    }

    // =====================================
    // 7. PROGRESS KUIS
    // =====================================

    function updateProgress() {

        const answered = userAnswers.filter(
            answer => answer !== null
        ).length;

        const percentage =
            (answered / questions.length) * 100;

        progressFill.style.width = percentage + "%";

        progressText.textContent =
            Math.round(percentage) + "% selesai";

        answeredCount.textContent =
            answered + " / " + questions.length + " terjawab";

    }

    // =====================================
    // 8. NAVIGASI NOMOR SOAL
    // =====================================

    function createQuestionNavigation() {

        questionNavigation.innerHTML = "";

        questions.forEach(function (_, index) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "question-nav-btn";
            button.textContent = index + 1;

            button.addEventListener("click", function () {

                currentQuestion = index;
                showQuestion();

            });

            questionNavigation.appendChild(button);

        });

        updateQuestionNavigation();

    }

    function updateQuestionNavigation() {

        const buttons =
            questionNavigation.querySelectorAll(".question-nav-btn");

        buttons.forEach(function (button, index) {

            button.classList.toggle(
                "active",
                index === currentQuestion
            );

            button.classList.toggle(
                "answered",
                userAnswers[index] !== null
            );

        });

    }

    // =====================================
    // 9. SOAL SEBELUMNYA
    // =====================================

    function previousQuestion() {

        if (currentQuestion > 0 && !quizFinished) {

            currentQuestion--;
            showQuestion();

        }

    }

    // =====================================
    // 10. SOAL BERIKUTNYA
    // =====================================

    function nextQuestion() {

        if (currentQuestion < questions.length - 1 && !quizFinished) {

            currentQuestion++;
            showQuestion();

        }

    }

    // =====================================
    // 11. TIMER KUIS 40 MENIT
    // =====================================

    function startTimer() {

        timerInterval = setInterval(function () {

            if (quizFinished) {
                clearInterval(timerInterval);
                return;
            }

            timeLeft--;

            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;

            timerElement.textContent =
                String(minutes).padStart(2, "0") +
                ":" +
                String(seconds).padStart(2, "0");

            if (timeLeft <= 300) {
                timerElement.style.color = "#d94b4b";
            }

            if (timeLeft <= 0) {

                clearInterval(timerInterval);

                alert("Waktu pengerjaan telah habis!");

                finishQuiz();

            }

        }, 1000);

    }

    // =====================================
    // 12. MENYELESAIKAN KUIS
    // =====================================

    function finishQuiz() {

        if (quizFinished) return;

        const unanswered = userAnswers.filter(
            answer => answer === null
        ).length;

        if (
            unanswered > 0 &&
            timeLeft > 0 &&
            !confirm(
                "Masih ada " + unanswered +
                " soal yang belum dijawab. Yakin ingin menyelesaikan kuis?"
            )
        ) {
            return;
        }

        quizFinished = true;

        clearInterval(timerInterval);

        let correct = 0;
        let wrong = 0;

        questions.forEach(function (question, index) {

            if (userAnswers[index] === question.answer) {
                correct++;
            } else if (userAnswers[index] !== null) {
                wrong++;
            }

        });

        const empty = questions.length - correct - wrong;

        const score = Math.round(
            (correct / questions.length) * 100
        );

        showResult(correct, wrong, empty, score);

    }

    // =====================================
    // 13. MENAMPILKAN HASIL AKHIR
    // =====================================

    function showResult(correct, wrong, empty, score) {

        quizContent.style.display = "none";
        resultContainer.style.display = "block";

        let message = "";
        let emoji = "";

        if (score >= 90) {
            emoji = "🏆";
            message = "Luar biasa! Pemahaman Fiqih kamu sangat baik.";
        } else if (score >= 80) {
            emoji = "🌟";
            message = "Bagus sekali! Kamu sudah memahami sebagian besar materi.";
        } else if (score >= 70) {
            emoji = "👏";
            message = "Bagus! Terus tingkatkan pemahamanmu.";
        } else if (score >= 60) {
            emoji = "📚";
            message = "Cukup baik. Pelajari kembali beberapa materi.";
        } else {
            emoji = "💪";
            message = "Jangan menyerah! Pelajari kembali materi dan coba lagi.";
        }

        resultContainer.innerHTML = `
            <div class="result-icon">${emoji}</div>

            <h2>Kuis Selesai!</h2>

            <p>${message}</p>

            <div class="result-score">${score}</div>

            <p>Nilai Akhir Kamu</p>

            <div class="result-stats">

                <div class="result-stat">
                    <strong class="correct">${correct}</strong>
                    <span>Jawaban Benar</span>
                </div>

                <div class="result-stat">
                    <strong class="wrong">${wrong}</strong>
                    <span>Jawaban Salah</span>
                </div>

                <div class="result-stat">
                    <strong>${empty}</strong>
                    <span>Tidak Dijawab</span>
                </div>

            </div>

            <div class="review-container">
                <h3>Pembahasan Jawaban</h3>
                <div id="reviewList"></div>
            </div>

            <div style="margin-top:30px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">

                <button class="btn btn-primary" id="retryBtn">
                    Ulangi Kuis
                </button>

                <a href="materi.html" class="btn btn-secondary">
                    Pelajari Materi
                </a>

                <a href="index.html" class="btn btn-secondary">
                    Kembali ke Beranda
                </a>

            </div>
        `;

        createReview();

        document.getElementById("retryBtn").addEventListener(
            "click",
            restartQuiz
        );

        resultContainer.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

    // =====================================
    // 14. PEMBAHASAN JAWABAN
    // =====================================

    function createReview() {

        const reviewList = document.getElementById("reviewList");

        reviewList.innerHTML = "";

        questions.forEach(function (question, index) {

            const userAnswer = userAnswers[index];

            const correctAnswer = question.answer;

            const isCorrect = userAnswer === correctAnswer;

            let status = "";

            if (userAnswer === null) {
                status = "Tidak dijawab";
            } else if (isCorrect) {
                status = "Jawaban benar";
            } else {
                status = "Jawaban salah";
            }

            const reviewItem = document.createElement("div");

            reviewItem.className = "review-item";

            const heading = document.createElement("h4");
            heading.textContent =
                "Soal " + (index + 1) + " - " + question.chapter;

            const statusText = document.createElement("p");
            statusText.className = isCorrect
                ? "review-correct"
                : "review-wrong";

            statusText.textContent = status;

            const userText = document.createElement("p");

            userText.textContent =
                "Jawaban kamu: " +
                (
                    userAnswer === null
                        ? "Tidak dijawab"
                        : question.options[userAnswer]
                );

            const correctText = document.createElement("p");

            correctText.textContent =
                "Jawaban benar: " + question.options[correctAnswer];

            const explanation = document.createElement("p");

            explanation.textContent =
                "Pembahasan: " + question.explanation;

            reviewItem.appendChild(heading);
            reviewItem.appendChild(statusText);
            reviewItem.appendChild(userText);
            reviewItem.appendChild(correctText);
            reviewItem.appendChild(explanation);

            reviewList.appendChild(reviewItem);

        });

    }

    // =====================================
    // 15. MENGULANGI KUIS
    // =====================================

    function restartQuiz() {

        if (timerInterval) {
            clearInterval(timerInterval);
        }

        currentQuestion = 0;
        userAnswers = new Array(questions.length).fill(null);
        timeLeft = 40 * 60;
        quizFinished = false;

        timerElement.style.color = "";

        resultContainer.style.display = "none";
        quizContent.style.display = "block";

        createQuestionNavigation();
        showQuestion();
        startTimer();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    // =====================================
    // 16. EVENT TOMBOL
    // =====================================

    previousBtn.addEventListener("click", previousQuestion);

    nextBtn.addEventListener("click", nextQuestion);

    finishBtn.addEventListener("click", finishQuiz);

    // =====================================
    // 17. MEMULAI KUIS
    // =====================================

    createQuestionNavigation();
    showQuestion();
    startTimer();

}
