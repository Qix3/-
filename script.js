// Все вопросы по узбекскому языку (149 штук)
const allUzbekQuestions = [
    {
        question: "Oʻzbek tiliga Davlat tili maqomi qachon berilgan?",
        options: [
            "1989-yil 21-oktabr",
            "1992-yil 2-iyul",
            "1991-yil 18-noyabr",
            "1992-yil 10-dekabr"
        ],
        correctAnswer: 0
    },
    {
        question: "Quyida berilgan so‘zlardan to‘g‘ri yozilgan qatorni toping.",
        options: [
            "chehra, muxtoj, sayxon, hovuz",
            "Barcha so‘zlar to‘g‘ri yozilgan",
            "xasis, jarroh, tomosha, toyifa, musobaqa, tomasha",
            "hasis, musoboqa, maxsulot, toifa, avf, doyir"
        ],
        correctAnswer: 0
    },
    {
        question: "Quyidagi qaysi so‘zlarga egalik qo‘shimchasi qo‘shilganda o‘zakdagi k va q tovushlarida o‘zgarish yuz bermaydi?",
        options: [
            "ishtirok, huquq, erk",
            "elak, tilak, ocherk",
            "ravnaq, bilak, kerak",
            "qishloq, qo‘g‘irchoq"
        ],
        correctAnswer: 0
    },
    {
        question: "parvo, obro‘, mavqe, mavzu, avzo so‘zlariga I, II shaxs egalik qo‘shimchasi qo‘shilganda qanday fonetik jarayon yuz beradi?",
        options: [
            "y orttiriladi",
            "hech qanday o‘zgarish yuz bermaydi",
            "i orttiriladi",
            "B va C"
        ],
        correctAnswer: 0
    },
    {
        question: "Qo‘shib yoziladigan qo‘shma so‘zlarni toping.",
        options: [
            "Yangiobod, tog‘olcha, cho‘lyalpiz",
            "YuqoriChirchiq, QuyiChirchiq",
            "qiymataxta, tokqaychi, O‘rtaOsiyo",
            "Ko‘hnaUrganch, mingboshi, shaftoliqoqi"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatordagi so‘z to‘g‘ri yozilgan?",
        options: [
            "och sariq",
            "jigar rang",
            "to‘qqizil",
            "jiqqaho‘l"
        ],
        correctAnswer: 0
    },
    {
        question: "Noto‘g‘ri yozilgan qatorni toping?",
        options: [
            "krahmal",
            "lab-dahan",
            "mahzum",
            "mahv"
        ],
        correctAnswer: 0
    },
    {
        question: "Orfografik xato mavjud so‘zni toping.",
        options: [
            "fortipyano",
            "gitara",
            "doira",
            "nay"
        ],
        correctAnswer: 0
    },
    {
        question: "men, sen olmoshiga -ni, -ning, -niki qo‘shimchasi qo‘shilganda qanday fonetik hodisa yuz beradi?",
        options: [
            "bitta n tovushi tushadi",
            "tovush ortadi",
            "tovush almashadi",
            "tovush ikkilanadi"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatordagi so‘z xato yozilgan?",
        options: [
            "kongres",
            "xartum",
            "qat’i nazar",
            "fotih"
        ],
        correctAnswer: 0
    },
    {
        question: "Bosh harflar imlosi bo‘yicha to‘g‘ri yozilgan qatorni belgilang.",
        options: [
            "Bosh vazirning o‘rinbosari, Mudofaa vaziri",
            "O‘zbekiston Milliy Tiklanish Demokratik Partiyasi",
            "Sog‘liqni Saqlash Vazirligi",
            "Fanlar Akademiyasi"
        ],
        correctAnswer: 0
    },
    {
        question: "Tarkibida xona, noma, poya, bop, xush, ham, baxsh, kam, umum, aro, rang, mijoz, sifat, talab kabi affiksoidlar bilan birga kelgan so‘zlar…",
        options: [
            "qo‘shib yoziladi",
            "ajratib yoziladi",
            "xona, noma, poya so‘zlari bilan kelgan qo‘shma otlar ajratib yoziladi",
            "xush, ham, baxsh kam kabi so‘zlar bilan kelgan qo‘shma sifatlar ajratib yoziladi"
        ],
        correctAnswer: 0
    },
    {
        question: "Tartib sonni ko‘rsatuvchi rim raqamidan keyin…",
        options: [
            "chiziqcha qo‘yilmaydi",
            "nuqtali vergul qo‘yiladi",
            "chiziqcha qo‘yiladi",
            "ikki nuqta qo‘yiladi"
        ],
        correctAnswer: 0
    },
    {
        question: "To‘g‘ri yozilgan so‘zlar qatorini toping.",
        options: [
            "mash’um, may’us",
            "mashuq",
            "ma’sul",
            "barchasi noto‘g‘ri"
        ],
        correctAnswer: 0
    },
    {
        question: "To‘g‘ri yozilgan qatorni toping.",
        options: [
            "8-“A” sinf, XX-asr",
            "60 yillar, 1991 yilning 1 sentabri",
            "5 sonli jurnal",
            "barchasi to‘g‘ri"
        ],
        correctAnswer: 0
    },
    {
        question: "Ushbu misralar kimga tegishli? G‘urbatda g‘arib shodmon bo‘lmas emish, El anga shafiq-u mehribon bo‘lmas emish, Oltin qafas ichra gar qizil gul bitsa, Bulbulg‘a tikandek oshiyon bo‘lmas emish.",
        options: [
            "Alisher Navoiy",
            "Z.M.Bobur",
            "A.Oripov",
            "Sheroziy"
        ],
        correctAnswer: 0
    },
    {
        question: "Tovush bilan bog‘liq hodisalar tilshunoslikning qaysi bo‘limida o‘rganiladi?",
        options: [
            "Fonetika",
            "Morfologiya",
            "Leksikologiya",
            "Sintaksis"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatordagi so‘z to’g‘ri yozilgan?",
        options: [
            "rahnamo",
            "baht",
            "hato",
            "sahiy"
        ],
        correctAnswer: 0
    },
    {
        question: "O‘zbek adabiy til qaysi lahjaga asoslangan?",
        options: [
            "Qarluq",
            "Qipchoq",
            "O‘g‘uz",
            "Turkiy"
        ],
        correctAnswer: 0
    },
    {
        question: "Sheva nima?",
        options: [
            "ma’lum hudud uchun tushunarli bo‘lgan so‘z",
            "yangi so‘z",
            "kalkalashgan so‘z",
            "olinma so‘z"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatordagi so‘z to‘g‘ri yozilgan?",
        options: [
            "tomosha",
            "teatir",
            "kastiyum",
            "komputer"
        ],
        correctAnswer: 0
    },
    {
        question: "qorin, burun, shahar so‘zlariga i egalik qo‘shimchasi qo‘shilganda qanday hodisa yuz beradi?",
        options: [
            "tovush tushishi",
            "tovush almashinishi",
            "tovush orttirilishi",
            "hech qanday hodisa yuz bermaydi"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatordagi so‘z to‘g‘ri yozilgan?",
        options: [
            "poyafzal",
            "hasharat",
            "nomoyan",
            "tolafot"
        ],
        correctAnswer: 0
    },
    {
        question: "Ikkinchi qismi turdosh otlardan yoki obod so‘zi bo‘lgan joy nomlari…",
        options: [
            "qo‘shib yoziladi",
            "ajratib yoziladi",
            "chiziqcha bilan yoziladi",
            "to‘g‘ri javob yo‘q"
        ],
        correctAnswer: 0
    },
    {
        question: "Biror maqsad, ish uchun mo‘ljallangan narsani bildiruvchi qo‘shma otlar berilgan qatorni toping.",
        options: [
            "tokqaychi",
            "olaqarg‘a",
            "karnaygul",
            "tog‘olcha"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatordagi so‘zlar orfografik jihatdan to‘g‘ri yozilgan?",
        options: [
            "bоg‘gа, tog’ga",
            "tog‘ga, barkka",
            "boqqa, oqqan",
            "A, B, C"
        ],
        correctAnswer: 0
    },
    {
        question: "Muhim tarixiy sana va bayram nomlari qanday yoziladi?",
        options: [
            "faqat birinchi so‘z bosh harf bilan yoziladi",
            "har bir so‘z bosh harf bilan yoziladi",
            "birinchi va ikkinchi so‘zlari katta harf bilan yoziladi",
            "to‘g‘ri javob berilmagan"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatordagi so‘z to‘g‘ri yozilgan?",
        options: [
            "nuqtayi nazar",
            "xarakat",
            "ssirkul",
            "ssirk"
        ],
        correctAnswer: 0
    },
    {
        question: "Sifatning ozaytirma darajasi berilgan javobni toping?",
        options: [
            "nim pushti, qizilroq",
            "go‘zal",
            "juda baland",
            "jiqqa ho‘l"
        ],
        correctAnswer: 0
    },
    {
        question: "Juft so‘zlarni toping.",
        options: [
            "aka-uka, ota-ona",
            "qo‘lqop, opa-singil",
            "qiymataxta, ko‘zoynak",
            "A va B"
        ],
        correctAnswer: 0
    },
    {
        question: "Buzoqning yugurgani ………",
        options: [
            "somonxonagacha",
            "uygacha",
            "qishloq chetigacha",
            "borgan joyigacha"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatordagi so`z talaffuzida tovush tushishi yuz beradi?",
        options: [
            "go‘sht",
            "tirnoq",
            "baliq",
            "qatiq"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatorda juft sifatlar yozilgan?",
        options: [
            "katta-kichik",
            "ota-ona",
            "aka-uka",
            "do‘st-birodar"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatorda tuzilishiga ko‘ra sodda gap berilgan?",
        options: [
            "Kampirning ko‘zlari yoshlandi.",
            "Ahillik bor yerda temir intizom o‘rnatiladi va natija bo‘ladi.",
            "Men sinfga kirgach, deraza oldida turgan Shaxnozani ko‘rdim.",
            "Bu shaharda tanish-bilish yig‘ilib, mehmondorchilikka borishdi."
        ],
        correctAnswer: 0
    },
    {
        question: "Dona son ishtirok etgan gap qaysi qatorda qo‘llangan?",
        options: [
            "Bu sinfda yigirma beshta o‘quvchi ta’lim oladi.",
            "Bir yil tut ekkan kishi yuz yil gavhar teradi.",
            "Shaharimizda o‘nlab teatrlar bor.",
            "Paxtakorlarning uchdan biri jamoa xo‘jaligiga o‘tkazildi."
        ],
        correctAnswer: 0
    },
    {
        question: "Mavhum otlar berilgan qatorni toping.",
        options: [
            "Ozodlik, tuyg‘u, sevgi",
            "Armiya, xalq, poda",
            "Baxt, kitob, olma",
            "Bola, suv, sadoqat"
        ],
        correctAnswer: 0
    },
    {
        question: "Turlanish hodisasi qaysi so‘z turkumiga xos?",
        options: [
            "ot",
            "son",
            "sifat",
            "ravish"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi so‘zlarga jo‘nalish kelishigi qo‘shimchasi qo‘shilganda o‘zak oxiridagi undosh o‘zgaradi?",
        options: [
            "Qishloq, kurak",
            "Miting, pedagog",
            "Barg, tog‘",
            "Go‘dak, bog’"
        ],
        correctAnswer: 0
    },
    {
        question: "Numerativ (hisob) so‘zlar qaysi so‘z turkumlari bilan ifodalanadi?",
        options: [
            "son",
            "sifat",
            "olmosh",
            "ot"
        ],
        correctAnswer: 0
    },
    {
        question: "Bu mavzuda odamlar bir-birlari bilan qiziqib muzokara qildilar. Ushbu gapda qo‘llanilgan ko‘makchi qaysi qatorda berilgan?",
        options: [
            "bilan",
            "qiziqib",
            "bu",
            "ko‘makchilar qo‘llanmagan"
        ],
        correctAnswer: 0
    },
    {
        question: "So‘zlovchilarning anglatilayotgan fikrga munosabatini ifodalovchi so‘zlar qanday nomlanadi?",
        options: [
            "modal so‘zlar",
            "taqlid so‘zlar",
            "undov so‘zlar",
            "yuklamalar"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi gapda tire to'g'ri qo'yilgan?",
        options: [
            "Hosilning otasi – suv, onasi – yer.",
            "Men sakkizinchi sinf – o'quvchilaridan biriman.",
            "Yulduz a'lochilarimiz-dan.",
            "Bu siz – uchun katta sinov."
        ],
        correctAnswer: 0
    },
    {
        question: "Tinish belgilari qaysi qatorda to'g'ri ko'rsatilgan?",
        options: [
            "nuqta",
            "tutuq belgisi",
            "bosh harf",
            "abzas"
        ],
        correctAnswer: 0
    },
    {
        question: "So‘z birikmasini toping.",
        options: [
            "tashrif buyurmoq",
            "men keldim",
            "gullar ochildi",
            "shoirlar va bastakorlar"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatorda so‘z birikmasi bor?",
        options: [
            "ota yurt",
            "va’da berdi",
            "BMT",
            "O'zbekiston Oliy Kengashi"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatordagi ibora (frazeologizm) “hayratlanmoq” so‘ziga sinonim bo‘la oladi?",
        options: [
            "Yoqasini ushlamoq",
            "Tepa sochi tikka bo‘ldi",
            "Og‘zi qulog‘ida",
            "Toqati toq bo‘lmoq"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatordagi turg‘un ibora (frazeologizm) “chidamoq” so‘ziga sinonim bo‘ladi?",
        options: [
            "Tishini tishiga qo‘ymoq",
            "Do‘ppisini osmonga otmoq",
            "Og’zi qulog’iga yetmoq",
            "Boshiga ko’tarmoq"
        ],
        correctAnswer: 0
    },
    {
        question: "Javoblarning qaysi birida ibora (frazeologik birlik) qo‘llanmagan?",
        options: [
            "Har qanday temirni zang chiritadi.",
            "Aravani quruq olib qochish ham evi bilan-da!",
            "Kelibsan, boshim osmonga yetdi.",
            "Qorasochning dili siyoh bo‘lib, birdan xo‘rligi keldi."
        ],
        correctAnswer: 0
    },
    {
        question: "Iboralar til fanining qaysi bo‘limida o‘rganiladi?",
        options: [
            "Frazeologiyada",
            "Orfoepiyada",
            "Morfologiyada",
            "Sintaksisda"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi javobda uchuvchi so‘ziga mos frazeologik birlik berilgan?",
        options: [
            "samo lochinlari",
            "qora oltin",
            "ko‘ngli bo‘sh",
            "charm qo‘lqop ustasi"
        ],
        correctAnswer: 0
    },
    {
        question: "“Xursand” ma’nosini bildiradigan iborani toping.",
        options: [
            "og‘zi qulog‘iga yetgan",
            "ko‘kka ko‘tarmoq",
            "parvoyi falak",
            "oyog‘ini qo‘liga olib keldi"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi javobda so‘z boyish manbasi ko’rsatilgan?",
        options: [
            "lug’at tarkibi",
            "tovush tarkibi",
            "morfem tarkibi",
            "fonologik tarkibi"
        ],
        correctAnswer: 0
    },
    {
        question: "Qiynamoq fe’lining o‘zagi nima?",
        options: [
            "qiyin",
            "qiyna",
            "qiynalmoq",
            "qiynoq"
        ],
        correctAnswer: 0
    },
    {
        question: "Faoliyat-jarayon oti berilgan qatorni aniqlang.",
        options: [
            "kosibchilik",
            "kulgu",
            "do’stlik",
            "mehr-muhabbat"
        ],
        correctAnswer: 0
    },
    {
        question: "Tuslanish nima?",
        options: [
            "fe’llarning shaxs-son qo‘shimchalari bilan o‘zgarishi",
            "ismlarning kelishik qo‘shimchalari bilan o‘zgarishi",
            "ismlarning egalik qo‘shimchalari bilan o‘zgarishi",
            "otlarning ko‘plik qo‘shimchasi bilan qo‘llanishi"
        ],
        correctAnswer: 0
    },
    {
        question: "-ch harfi qaysi qatordagi so‘zlardan ot yasaydi?",
        options: [
            "ishon, tayan, quvon",
            "jirkan, tin, sevin",
            "o'tin, shoshil, aya",
            "qo'rq, tin, quvon"
        ],
        correctAnswer: 0
    },
    {
        question: "Sifatning nechta daraja shakli mavjud?",
        options: [
            "4",
            "3",
            "2",
            "5"
        ],
        correctAnswer: 0
    },
    {
        question: "Boshqa so‘zlar, shuningdek, so‘z birikmasi va gap o‘rnida almashinib qo‘llanuvchi, ularga ishora qiluvchi yoki so‘roq bildiruvchi so‘zlar qaysi turkumga mansub?",
        options: [
            "Olmosh",
            "Ot",
            "Sifat",
            "Son"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatorda belgilash olmoshi berilgan?",
        options: [
            "Barcha",
            "Kimdir",
            "Hech kim",
            "Qancha?"
        ],
        correctAnswer: 0
    },
    {
        question: "–Alla yoki –dir kabi qo‘shimchalarni qo‘shish yo‘li bilan qaysi olmoshlar hosil bo‘ladi?",
        options: [
            "Gumon olmoshlari",
            "Belgilash olmoshlari",
            "Bo‘lishsizlik olmoshlari",
            "Kishilik olmoshlari"
        ],
        correctAnswer: 0
    },
    {
        question: "Bo‘lishsizlik olmoshini toping?",
        options: [
            "hech kim",
            "biz",
            "har biri",
            "kimdir"
        ],
        correctAnswer: 0
    },
    {
        question: "Kamina so‘zi qaysi so‘z turkumi o‘rnida ishlatiladi?",
        options: [
            "Olmosh",
            "Sifat",
            "Son",
            "Ot"
        ],
        correctAnswer: 0
    },
    {
        question: "Quyidagi olmoshlardan qaysi biri egalik qo‘shimchasi bilan qo‘llanmaydi?",
        options: [
            "Biz",
            "Kim?",
            "Nima?",
            "O‘z"
        ],
        correctAnswer: 0
    },
    {
        question: "Ushbu gapdagi so'roq olmoshini toping. Bu nima masxarabozlik, axir?",
        options: [
            "nima",
            "bu",
            "masxarabozlik",
            "axir"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatorda miqdor-daraja ravishi berilgan?",
        options: [
            "kam",
            "ichkari",
            "astlab",
            "qatorasiga"
        ],
        correctAnswer: 0
    },
    {
        question: "Xudo nе’mаtlаrin oliysi idrok, Аqlni mаdh etаr kimki dili pok. Ushbu parcha muallifi?",
        options: [
            "Аbulqosim Firdаvsiy",
            "Bobur",
            "Navoiy",
            "Avloniy"
        ],
        correctAnswer: 0
    },
    {
        question: "Аqldаn g‘аmginlik, shodlik, o‘ktаmlik, Аqldаn borlig-u yo‘qlig-u kаmlik. Ushbu parcha muallifi?",
        options: [
            "Аbulqosim Firdаvsiy",
            "Bobur",
            "Navoiy",
            "Avloniy"
        ],
        correctAnswer: 0
    },
    {
        question: "Qiyosiy dаrаjа qаysi qo‘shimchа yordаmidа yasаlаdi?",
        options: [
            "-roq",
            "-chi",
            "-chа",
            "–dа"
        ],
        correctAnswer: 0
    },
    {
        question: "Kibernetikaga kim asos solgan?",
        options: [
            "Al-Xorazmiy",
            "Beruniy",
            "Forobiy",
            "Zamaxshariy"
        ],
        correctAnswer: 0
    },
    {
        question: "Tilning to‘gri yozuv qoidalarini o‘rgatadigan bo‘lim qaysi?",
        options: [
            "orfografiya",
            "grafika",
            "orfoepiya",
            "morfologiya"
        ],
        correctAnswer: 0
    },
    {
        question: "Yerning dumaloq shaklda ekanligini isbotlab, dunyo xaritasini tuzgan va uni globus shaklida birinchi aks ettirgan ensiklopedik olim?",
        options: [
            "Abu Rayhon Beruniy",
            "At-Termiziy",
            "Abu Ali Ibn Sino",
            "Al-Xorazmiy"
        ],
        correctAnswer: 0
    },
    {
        question: "“Har millatning dunyoda borlig‘ini ko‘rsatadurgan oynaiy hayoti til va adabiyotidur. Milliy tilni yo‘qotmak millat ruhini yo‘qotmakdur”. Shu jumla muallifini toping.",
        options: [
            "Abdulla Avloniy",
            "Behbudiy",
            "Ibrat",
            "Fitrat"
        ],
        correctAnswer: 0
    },
    {
        question: "Gapning bosh bo’lagi qaysilar?",
        options: [
            "ega va kesim",
            "ega va hol",
            "ega va aniqlovchi",
            "kesim va to’ldiruvchi"
        ],
        correctAnswer: 0
    },
    {
        question: "Maqolni davom ettiring? “O‘ziga boqma…”",
        options: [
            "so‘ziga boq",
            "ko‘ziga boq",
            "ko‘ngliga boq",
            "diliga boq"
        ],
        correctAnswer: 0
    },
    {
        question: "”Dushman” so‘zining ma'nodoshlarini keltiring.",
        options: [
            "yov",
            "do‘st",
            "hamroh",
            "o‘rtoq"
        ],
        correctAnswer: 0
    },
    {
        question: "Yozuv dastlab ……. degan joyda paydo bo‘lgan va bu yozuv tarixga mixxat nomi bilan kiritilgan.",
        options: [
            "Mesopotamiya",
            "Misr",
            "O’rta Osiyo",
            "Bobil"
        ],
        correctAnswer: 0
    },
    {
        question: "1940-yildan boshlab qaysi grafika asosida yangi o‘zbek alifbosiga o‘tilgan edi.",
        options: [
            "kirill",
            "lotin",
            "eski turkiy",
            "mixxat"
        ],
        correctAnswer: 0
    },
    {
        question: "Bugungi kunda lotin tili qanday til sifatida qayd etiladi?",
        options: [
            "o‘lik tillar",
            "tirik tillar",
            "arxaik til",
            "tarixiy til"
        ],
        correctAnswer: 0
    },
    {
        question: "Z.M.Bobur Hindistonda hukmronlik qilib turgan vaqtida arab yozuvining turli shakllarida yoziladigan bir xat yaratgan va bu qanday nomlanadi?",
        options: [
            "Xatti Boburiy",
            "Vaqoe",
            "Xamsa",
            "Boburnoma"
        ],
        correctAnswer: 0
    },
    {
        question: "Ahmad Yugnakiyning “Hibat–ul-haqoyiq” (“Haqiqatlar armug‘oni”) asari qaysi yozuvda yozilgan?",
        options: [
            "uyg‘ur",
            "arab",
            "fors",
            "lotin"
        ],
        correctAnswer: 0
    },
    {
        question: "-no, -ba, -be, ham kabi old qo‘shimchalar qaysi tildan olingan so‘zlarda bo‘ladi?",
        options: [
            "forscha-tojikcha so‘zlarda",
            "arabcha so‘zlarda",
            "ruscha-baynalmilal so‘zlarda",
            "o‘zbekcha so‘zlarda"
        ],
        correctAnswer: 0
    },
    {
        question: "Anqoning urugʻi, arpasini xom o'rmoq, chuchvarani xom sanamoq, terisiga sigʻmay ketmoq bular qanday so‘zlar?",
        options: [
            "Ibora",
            "sinonim",
            "antonim",
            "paronim"
        ],
        correctAnswer: 0
    },
    {
        question: "U hijriy 370-(milodiy 980) yildа Buxoro yonidаgi Аfshonа qishlog‘idа tug‘ilgаn. Ma’lumot kim haqida?",
        options: [
            "Ibn Sino",
            "Farobiy",
            "Farg’oniy",
            "Buxoriy"
        ],
        correctAnswer: 0
    },
    {
        question: "Muhаyo, Surаyyo, Rа’no, Muqаddаs, ko‘zlаrni yashnаtib kiyibsiz аtlаs.(Qo‘shiq.) Qaysi gap bo’lagi uyushgan?",
        options: [
            "undalma",
            "ega",
            "aniqlovchi",
            "kesim"
        ],
        correctAnswer: 0
    },
    {
        question: "Аriq suvi bir xildа, jimginа, shаrpаsiz vа shаbаdаsiz oqmoqdа (I.R.) qaysi gap bo’lagi uyushgan?",
        options: [
            "hol",
            "kesim",
            "undalma",
            "ega"
        ],
        correctAnswer: 0
    },
    {
        question: "Oq o‘rik, shotut, shаftoli, g‘аynolining sаp-sariq yaproqchаlаri hovli bеtini ko‘mib yotibdi. (I.R.) qaysi gap bo'lagi uyushgan?",
        options: [
            "ega",
            "hol",
            "kesim",
            "aniqlovchi"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi javobda sifat berilgan?",
        options: [
            "dono",
            "yugurmoq",
            "o‘n bir",
            "tez"
        ],
        correctAnswer: 0
    },
    {
        question: "Аrizа, tаrjimаyi hol, tаvsifnomа kаbi hujjаtlаr qаysi uslubdа yozilаdi?",
        options: [
            "Rаsmiy ish uslubi",
            "Bаdiiy uslub",
            "Ilmiy uslub",
            "So‘zlаshuv uslubi"
        ],
        correctAnswer: 0
    },
    {
        question: "Matbuot uslubi qaysi?",
        options: [
            "publitsistik uslub",
            "rasmiy uslub",
            "ilmiy uslub",
            "so’zlashuv uslub"
        ],
        correctAnswer: 0
    },
    {
        question: "Ot so‘z turkumi qanday so‘roqlarga javob beradi?",
        options: [
            "Kim? Nima? Qayer?",
            "Qancha? Qayerda? Qayerga?",
            "Qachon? Qanday? Nega?",
            "Kimga? Nimaga? Qayerga?"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi so‘zlar shaxs otlari hisoblanadi?",
        options: [
            "Qiz, chol, Qo‘zivoy",
            "Olma, bulut, do‘ppi",
            "Qishloq, guzar, Toshkent",
            "Daftar, kitob, uy"
        ],
        correctAnswer: 0
    },
    {
        question: "Qo‘shma otlar qanday tuziladi?",
        options: [
            "Ikki yoki undan ortiq asosdan",
            "Faqat bir asosdan",
            "Juftlashuv orqali",
            "Takrorlash orqali"
        ],
        correctAnswer: 0
    },
    {
        question: "Juft otlar qanday yoziladi?",
        options: [
            "Chiziqcha bilan yoziladi",
            "Qo‘shib yoziladi",
            "Ajratib yoziladi",
            "Tovush o‘zgarishi bilan yoziladi"
        ],
        correctAnswer: 0
    },
    {
        question: "Kichraytirish, hurmatlash va erkalash otlari qanday qo‘shimchalar bilan yasaladi?",
        options: [
            "-cha, -choq, -chak, -chiq, -(a)loq, -jon, -xon, -oy",
            "-lar, -lik, -chi, -siz",
            "-gi, -ki, -da, -dan",
            "-mi, -ma, -mas, -madi"
        ],
        correctAnswer: 0
    },
    {
        question: "Sinonim so‘zlar __________?",
        options: [
            "Shakli har xil, lekin ma’nosi bir-biriga yaqin bo‘lgan so‘zlar",
            "Ma’nosi bir-biriga qarama-qarshi bo‘lgan so‘zlar",
            "Bir xil so‘z turkumiga oid bo‘lmagan so‘zlar",
            "Faqat fe’llar uchun ishlatiladigan so‘zlar"
        ],
        correctAnswer: 0
    },
    {
        question: "Quyidagilardan qaysi biri sinonimik qatorga misol bo‘la oladi?",
        options: [
            "Chiroyli – go‘zal – ko‘hlik",
            "Uzun – qisqa",
            "Yaxshi – yomon",
            "Keldi – ketdi"
        ],
        correctAnswer: 0
    },
    {
        question: "Quyidagilardan qaysi biri antonimik juftga misol bo‘la oladi?",
        options: [
            "Yaxshilik – yomonlik",
            "Ishchan – harakatchan",
            "Asramoq – saqlamoq",
            "Hayoli – andishali"
        ],
        correctAnswer: 0
    },
    {
        question: "“Dominant so‘z” nima?",
        options: [
            "Sinonimik qatordagi eng ko‘p qo‘llanadigan va ma’nosi betaraf bo‘lgan so‘z",
            "Sinonimik qatordagi eng kam qo‘llanadigan so‘z",
            "Faqat fe’llar uchun ishlatiladigan so‘z",
            "Antonimik juftdagi birinchi so‘z"
        ],
        correctAnswer: 0
    },
    {
        question: "Quyidagilardan qaysi biri frazeologik ibora emas?",
        options: [
            "kitob o‘qimoq",
            "og‘zi qulog‘ida",
            "yog‘ tushsa yalagudek",
            "oyoqni qo‘liga olmoq"
        ],
        correctAnswer: 0
    },
    {
        question: "Iboralar haqida qaysi bayon noto‘g‘ri?",
        options: [
            "faqat rasmiy hujjatlarda ishlatiladi.",
            "ko‘pincha obrazli ma’noga ega.",
            "nutqning tasviriy vositasidir",
            "frazeologiya bo‘limida o‘rganiladi."
        ],
        correctAnswer: 0
    },
    {
        question: "“Xulosaga kelmoq” iborasi qaysi sohaga tegishli?",
        options: [
            "ilmiy munozara",
            "tibbiyot",
            "qishloq xo‘jaligi",
            "iqtisodiyot"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi ibora “shoshqaloqlik”ni ifodalaydi?",
        options: [
            "oyog‘ini qo‘liga olmoq",
            "o‘pkasini qo‘ltiqlamoq",
            "qo‘l qo‘ymoq",
            "yog‘ tushsa yalagudek"
        ],
        correctAnswer: 0
    },
    {
        question: "Undov so‘zlar ___________ deb ataladi?",
        options: [
            "His-hayajon, tuyg‘u, haydash-chaqirishni bildiradigan so‘zlar",
            "Harakatni bildiradigan so‘zlar",
            "Tovushga taqlid qiladigan so‘zlar",
            "Modal ma’no ifodalovchi so‘zlar"
        ],
        correctAnswer: 0
    },
    {
        question: "His-hayajon undovlari qatnashgan gapni toping.",
        options: [
            "Eh, qani yoshligim qaytib kelsa.",
            "Jip-jip, jo‘jalarim, kelinglar.",
            "Taq-taq, kimdir bormi?",
            "Yurtim, senga she’r bitdim bu kun."
        ],
        correctAnswer: 0
    },
    {
        question: "Modal so‘zlar_______________________ .",
        options: [
            "So‘zlovchining o‘z fikriga bo‘lgan munosabatini bildiradigan so‘zlar",
            "Tovushga taqlid qiladigan so‘zlar",
            "His-hayajonni ifodalovchi so‘zlar",
            "Haydash-chaqirishni bildiradigan so‘zlar"
        ],
        correctAnswer: 0
    },
    {
        question: "Ishonch ma’nosini ifodalovchi modal so‘zni aniqlang",
        options: [
            "Albatta",
            "Gumon",
            "Ishonsizlik",
            "Afsuslanish"
        ],
        correctAnswer: 0
    },
    {
        question: "Modal so‘zlar gap tarkibida qanday vazifani bajaradi?",
        options: [
            "Kirish so‘z",
            "Gap bo‘lagi",
            "Tovushga taqlid",
            "His-hayajonni ifodalash"
        ],
        correctAnswer: 0
    },
    {
        question: "So‘roq gaplar qanday vositalar yordamida tuziladi?",
        options: [
            "so‘roq yuklamalari va so‘roq olmoshlari",
            "buyruq fe’llari",
            "undov olmoshlari",
            "barcha javoblar to‘g‘ri"
        ],
        correctAnswer: 0
    },
    {
        question: "So‘roq gaplar qanday maqsadda ishlatiladi?",
        options: [
            "Noma’lum voqea-hodisa haqida ma’lumot olish uchun",
            "His-hayajonni bildirish uchun",
            "Voqea-hodisa haqida xabar berish uchun",
            "Tinglovchini biror narsani bajarishga undash uchun"
        ],
        correctAnswer: 0
    },
    {
        question: "Undov gaplar nima bilan tavsiflanadi?",
        options: [
            "Kuchli his-hayajon bilan",
            "So‘roq bilan",
            "Buyruq bilan",
            "Xabar bilan"
        ],
        correctAnswer: 0
    },
    {
        question: "Buyruq gap berilgan gapni toping.",
        options: [
            "Ertaga keling.",
            "Siz kimsiz?",
            "U o‘qituvchi edi.",
            "Qani endi, bir piyola suv bo‘lsa."
        ],
        correctAnswer: 0
    },
    {
        question: "Yordamchi so‘zlar __________ deb ataladi?",
        options: [
            "Faqat grammatik ma’no ifodalab keluvchi so‘zlar",
            "Lug‘aviy ma’no anglatadigan so‘zlar",
            "Harakatni ifodalovchi so‘zlar",
            "Mustaqil ma’noga ega bo‘lgan so‘zlar"
        ],
        correctAnswer: 0
    },
    {
        question: "Ko‘makchi qanday vazifani bajaradi?",
        options: [
            "So‘zlarni grammatik jihatdan bog‘laydi",
            "So‘zlarni lug‘aviy ma’noda bog‘laydi",
            "So‘zlarni mustaqil qilib ko‘rsatadi",
            "So‘zlarni harakat nomiga aylantiradi"
        ],
        correctAnswer: 0
    },
    {
        question: "Yuklamani toping.",
        options: [
            "faqat",
            "bilan",
            "hamda",
            "albatta"
        ],
        correctAnswer: 0
    },
    {
        question: "So‘roq-taajjub yuklamasini toping.",
        options: [
            "-mi",
            "ammo",
            "nega",
            "-dan"
        ],
        correctAnswer: 0
    },
    {
        question: "Ega __________________ deb ataladi?",
        options: [
            "Gapning boshqa bo‘laklariga tobe bo‘lmagan bosh bo‘lak",
            "Gapning asosiy qismi",
            "Gapning bog‘lovchi qismi",
            "Gapning to‘ldiruvchi qismi"
        ],
        correctAnswer: 0
    },
    {
        question: "Ega qaysi so‘roqlarga javob bo‘ladi?",
        options: [
            "Kim? Nima?",
            "Qayer? Qachon? Qanday?",
            "Qayerda? Qayerga? Nega?",
            "Qancha?"
        ],
        correctAnswer: 0
    },
    {
        question: "Ega qaysi so‘z turkumlari bilan ifodalanishi mumkin?",
        options: [
            "Ot, olmosh, sifat, son, ravish va boshqalar",
            "Faqat ot bilan",
            "Faqat olmosh bilan",
            "Faqat fe’l bilan"
        ],
        correctAnswer: 0
    },
    {
        question: "Kesim ifodalanishiga ko‘ra qanday turga ajratiladi?",
        options: [
            "Fe’l kesim va ot kesim",
            "Ot kesim va sifat kesim",
            "Ravish kesim va son kesim",
            "Olmosh kesim va harakat nomi kesim"
        ],
        correctAnswer: 0
    },
    {
        question: "Atamashunoslik nimani o‘rganadi?",
        options: [
            "Atamalar (terminlar)",
            "So‘zlar tarixi",
            "Grammatika qoidalari",
            "Dialektlar"
        ],
        correctAnswer: 0
    },
    {
        question: "Atamalarni milliylashtirish tamoyili nimani anglatadi?",
        options: [
            "Tilning ichki imkoniyatlaridan foydalanish",
            "Barcha atamalarni chet tillardan olish",
            "Atamalarni murakkablashtirish",
            "Atamalarni qisqartirish"
        ],
        correctAnswer: 0
    },
    {
        question: "Quyidagilardan qaysi biri chet tilidan olingan atama?",
        options: [
            "Kompyuter",
            "Kichik korxona",
            "Jamoa xo‘jaligi",
            "Tadbirkor"
        ],
        correctAnswer: 0
    },
    {
        question: "Umumxalq tilida “ildiz” so‘zi nimani anglatadi?",
        options: [
            "O‘simlikning oziq beradigan qismi",
            "Matematik amal",
            "Musiqa asbobi",
            "Tarixiy hodisa"
        ],
        correctAnswer: 0
    },
    {
        question: "“Qosh” so‘zi duradgorlikda nimani anglatadi?",
        options: [
            "Binoning qismi",
            "Odamning yuz qismi",
            "Daraxtning shoxi",
            "Musiqa asbobi"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi javobda buyruq-istak maylidagi fe’l mavjud?",
        options: [
            "Tinmay o‘qigin.",
            "U yaxshi-yomonni tanigan.",
            "Barcha ishlar bajarildi.",
            "U mehmonga bormoqchi."
        ],
        correctAnswer: 0
    },
    {
        question: "Kelasi zamon fe’lini toping.",
        options: [
            "qaytmoqchi",
            "uchdi",
            "kulayapti",
            "yashnamoqda"
        ],
        correctAnswer: 0
    },
    {
        question: "Fe’l so‘z turkumi qanday so‘roqlarga javob bo‘ladi?",
        options: [
            "Nima qilmoq? Nima bo‘lmoq?",
            "Nega? Nima uchun?",
            "Qanday? Qay holda?",
            "Qachon? Qayerda?"
        ],
        correctAnswer: 0
    },
    {
        question: "Quyidagilardan qaysi biri harakat fe’llariga misol bo‘la oladi?",
        options: [
            "Yugurmoq, ko‘tarmoq",
            "Xursand bo‘lmoq, eskirmoq",
            "Jimirlamoq, unmoq",
            "Fikrlamoq, qotmoq"
        ],
        correctAnswer: 0
    },
    {
        question: "Sodda fe’llarni toping.",
        options: [
            "Kel, yur, ishla",
            "O‘qidi-o‘qidi, yozdi-yozdi",
            "Sotib oldi, olib keldi",
            "Kirmadi-qo‘ydi, aytdi-qo‘ydi"
        ],
        correctAnswer: 0
    },
    {
        question: "Fe’llar qanday usullar bilan yasaladi?",
        options: [
            "Affiksatsiya va kompozitsiya",
            "Sintaktik va affiksatsiya",
            "Kompozitsiya va morfologik",
            "Fonetik va leksikologik"
        ],
        correctAnswer: 0
    },
    {
        question: "Payt ravishlari qanday so‘roqlarga javob bo‘ladi?",
        options: [
            "Qachon? Qachongacha? Qachondan?",
            "Qanday? Qay holda?",
            "Qayerda? Qayerga?",
            "Nega? Nima maqsadda?"
        ],
        correctAnswer: 0
    },
    {
        question: "Quyidagilardan qaysi biri holat ravishlariga misol bo‘la oladi?",
        options: [
            "Noiloj, ilojsiz",
            "Asta, sekin, tez",
            "Avval, oldin, keyin",
            "Oldinda, orqada, yuqoriga"
        ],
        correctAnswer: 0
    },
    {
        question: "Payt ravishini toping.",
        options: [
            "Avval, oldin, keyin",
            "Asta, sekin, tez",
            "Oldinda, orqada, yuqoriga",
            "Noiloj, ilojsiz"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi qatorda miqdor-daraja ravishi berilgan?",
        options: [
            "kam",
            "ichkari",
            "dastlab",
            "qatorasiga"
        ],
        correctAnswer: 0
    },
    {
        question: "O‘rin ravishlari qanday so‘roqlarga javob bo‘ladi?",
        options: [
            "qayerda? qayerdan? qayerga?",
            "qanday? qay holda?",
            "qachon? qachongacha?",
            "nega? nima maqsadda?"
        ],
        correctAnswer: 0
    },
    {
        question: "Olmoshlar qanday so‘z turkumi hisoblanadi?",
        options: [
            "Ot, sifat, son, ravish o‘rnida qo‘llanadigan so‘z turkumi",
            "Faqat ravish o‘rnida qo‘llanadigan so‘z turkumi",
            "Faqat ot o‘rnida qo‘llanadigan so‘z turkumi",
            "Faqat son o‘rnida qo‘llanadigan so‘z turkumi"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi olmoshlar kishilik olmoshlari hisoblanadi?",
        options: [
            "Men, sen, u, biz, siz, ular",
            "Kim, nima, qanday",
            "Bu, shu, o‘sha, mana",
            "Hech kim, hech nima"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi olmoshlar ko‘rsatish olmoshlari hisoblanadi?",
        options: [
            "U, bu, shu, o‘sha",
            "Men, sen, u",
            "Kim, nima",
            "Hech kim, hech nima"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi olmoshlar juft olmoshlar hisoblanadi?",
        options: [
            "U-bu, unga-bunga, siz-biz",
            "Men, sen, u",
            "Kim, nima",
            "Hech kim, hech nima"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi olmoshlar takroriy olmoshlar hisoblanadi?",
        options: [
            "Shu-shu, o‘sha-o‘sha, kim-kim",
            "Men, sen, u",
            "Kim, nima",
            "Hech kim, hech nima"
        ],
        correctAnswer: 0
    },
    {
        question: "Son so‘z turkumi qanday so‘roqlarga javob beradi?",
        options: [
            "Qancha? Nechta? Nechanchi?",
            "Kim? Nima? Qayer?",
            "Qachon? Nega? Qanday?",
            "Qanaqa?"
        ],
        correctAnswer: 0
    },
    {
        question: "Sonlar narsaning qanday xususiyatlarini bildiradi?",
        options: [
            "Miqdori, sanog‘i, tartibi",
            "Rangi, shakli, hajmi",
            "Harakati, holati, belgisi",
            "Joyi, vaqti, sababi"
        ],
        correctAnswer: 0
    },
    {
        question: "Tartib sonlar qanday hosil qilinadi?",
        options: [
            "Miqdor songa -nchi, -inchi qo‘shimchasini qo‘shish bilan",
            "Miqdor songa -ta qo‘shimchasini qo‘shish bilan",
            "Miqdor songa -ov qo‘shimchasini qo‘shish bilan",
            "Miqdor songa -tadan qo‘shimchasi bilan"
        ],
        correctAnswer: 0
    },
    {
        question: "Jamlovchi sonlar qanday hosil qilinadi?",
        options: [
            "Miqdor songa -ov, -ala, -ovlon qo‘shimchalari bilan",
            "Miqdor songa -nchi, -inchi qo‘shimchalari bilan",
            "Miqdor songa -tacha, -lar, -larcha qo‘shimchalari bilan",
            "Miqdor songa -tadan qo‘shimchasi bilan"
        ],
        correctAnswer: 0
    },
    {
        question: "Sifatlar qanday so‘roqlarga javob beradi?",
        options: [
            "Qanday? Qanaqa?",
            "Qachon? Nega?",
            "Kim? Nima? Qayer?",
            "Qancha? Qayerga?"
        ],
        correctAnswer: 0
    },
    {
        question: "Ozaytirma daraja sifatlari qanday hosil qilinadi?",
        options: [
            "-ish, -imtir qo‘shimchalari bilan",
            "-roq qo‘shimchasi bilan",
            "so‘zlarni takrorlash orqali",
            "qo‘shma sifatlar orqali"
        ],
        correctAnswer: 0
    },
    {
        question: "Orttirma daraja sifatlari qanday hosil qilinadi?",
        options: [
            "qo‘shma sifatlar orqali",
            "-ish, -imtir qo‘shimchalari bilan",
            "-roq qo‘shimchasi bilan",
            "so‘zlarni takrorlash orqali"
        ],
        correctAnswer: 0
    },
    {
        question: "Qaysi javobda sifat berilgan?",
        options: [
            "dono",
            "yugurmoq",
            "o‘n bir",
            "tez"
        ],
        correctAnswer: 0
    }
];

// Состояние приложения
const state = {
    currentScreen: 'main',
    currentQuestionIndex: 0,
    selectedQuestions: [],
    userAnswers: [],
    testStartTime: null,
    testTimer: null,
    questionTimer: null,
    timeLeft: 30,
    totalTestTime: 0,
    stats: {
        bestScore: 0,
        bestTime: 0,
        lastScore: 0,
        history: []
    }
};

// DOM элементы
const screens = {
    main: document.getElementById('mainScreen'),
    test: document.getElementById('testScreen'),
    results: document.getElementById('resultsScreen'),
    history: document.getElementById('historyScreen')
};

// Кнопки
const startTestBtn = document.getElementById('startTestBtn');
const historyBtn = document.getElementById('historyBtn');
const testHomeBtn = document.getElementById('testHomeBtn');
const backToMainBtn = document.getElementById('backToMainBtn');
const restartTestBtn = document.getElementById('restartTestBtn');
const backFromHistoryBtn = document.getElementById('backFromHistoryBtn');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');
const confirmExitBtn = document.getElementById('confirmExitBtn');
const cancelExitBtn = document.getElementById('cancelExitBtn');

// Модальные окна
const confirmationModal = document.getElementById('confirmationModal');

// Элементы статистики
const bestScoreEl = document.getElementById('bestScore');
const lastScoreEl = document.getElementById('lastScore');
const bestTimeEl = document.getElementById('bestTime');
const totalQuestionsEl = document.getElementById('totalQuestions');
const emptyHistoryMessage = document.getElementById('emptyHistoryMessage');

// Элементы теста
const questionTextEl = document.getElementById('questionText');
const optionsContainerEl = document.getElementById('optionsContainer');
const currentQuestionNumberEl = document.getElementById('currentQuestionNumber');
const timerEl = document.getElementById('timer');
const timerContainer = document.getElementById('timerContainer');
const progressFillEl = document.getElementById('progressFill');
const progressPercentEl = document.getElementById('progressPercent');

// Элементы результатов
const finalScoreEl = document.getElementById('finalScore');
const correctAnswersEl = document.getElementById('correctAnswers');
const wrongAnswersEl = document.getElementById('wrongAnswers');
const timeSpentEl = document.getElementById('timeSpent');
const percentageEl = document.getElementById('percentage');
const resultCommentEl = document.getElementById('resultComment');

// Элементы истории
const historyContainerEl = document.getElementById('historyContainer');

// Функция для перемешивания массива
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Функция для перемешивания вариантов ответов и нахождения нового индекса правильного ответа
function shuffleQuestionOptions(question) {
    const optionsWithIndices = question.options.map((option, index) => ({
        text: option,
        originalIndex: index
    }));
    
    const shuffledOptionsWithIndices = shuffleArray(optionsWithIndices);
    
    const newCorrectIndex = shuffledOptionsWithIndices.findIndex(
        item => item.originalIndex === question.correctAnswer
    );
    
    return {
        question: question.question,
        options: shuffledOptionsWithIndices.map(item => item.text),
        correctAnswer: newCorrectIndex
    };
}

// Инициализация приложения
function init() {
    totalQuestionsEl.textContent = `${allUzbekQuestions.length} вопросов`;
    loadStats();
    updateStatsDisplay();
    setupEventListeners();
}

// Загрузка статистики из localStorage
function loadStats() {
    const savedStats = localStorage.getItem('uzbekTestStats');
    if (savedStats) {
        const parsed = JSON.parse(savedStats);
        state.stats = {
            bestScore: parsed.bestScore || 0,
            bestTime: parsed.bestTime || 0,
            lastScore: parsed.lastScore || 0,
            history: parsed.history || []
        };
    }
}

// Сохранение статистики в localStorage
function saveStats() {
    localStorage.setItem('uzbekTestStats', JSON.stringify(state.stats));
}

// Обновление отображения статистики
function updateStatsDisplay() {
    bestScoreEl.textContent = `${state.stats.bestScore}/30`;
    lastScoreEl.textContent = `${state.stats.lastScore}/30`;
    
    if (state.stats.bestTime === 0) {
        bestTimeEl.textContent = "0 сек";
    } else {
        const minutes = Math.floor(state.stats.bestTime / 60);
        const seconds = state.stats.bestTime % 60;
        if (minutes > 0) {
            bestTimeEl.textContent = `${minutes} мин ${seconds} сек`;
        } else {
            bestTimeEl.textContent = `${seconds} сек`;
        }
    }
}

// Настройка обработчиков событий
function setupEventListeners() {
    startTestBtn.addEventListener('click', startTest);
    historyBtn.addEventListener('click', showHistory);
    testHomeBtn.addEventListener('click', showExitConfirmation);
    backToMainBtn.addEventListener('click', () => switchScreen('main'));
    restartTestBtn.addEventListener('click', startTest);
    backFromHistoryBtn.addEventListener('click', () => switchScreen('main'));
    clearHistoryBtn.addEventListener('click', clearHistory);
    confirmExitBtn.addEventListener('click', exitTest);
    cancelExitBtn.addEventListener('click', hideExitConfirmation);
    
    confirmationModal.addEventListener('click', (e) => {
        if (e.target === confirmationModal) {
            hideExitConfirmation();
        }
    });
}

// Переключение экранов
function switchScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    
    screens[screenName].classList.add('active');
    state.currentScreen = screenName;
    
    if (screenName === 'history') {
        showHistory();
    }
}

// Начать новый тест
function startTest() {
    state.currentQuestionIndex = 0;
    state.userAnswers = [];
    state.testStartTime = Date.now();
    state.totalTestTime = 0;
    state.timeLeft = 30;
    
    selectRandomQuestions();
    loadQuestion();
    switchScreen('test');
    startQuestionTimer();
    updateProgress();
}

// Выбрать 30 случайных вопросов
function selectRandomQuestions() {
    const shuffled = shuffleArray([...allUzbekQuestions]);
    state.selectedQuestions = shuffled.slice(0, 30);
    
    // Перемешиваем варианты ответов для каждого выбранного вопроса
    state.selectedQuestions = state.selectedQuestions.map(question => 
        shuffleQuestionOptions(question)
    );
}

// Загрузить текущий вопрос
function loadQuestion() {
    if (state.currentQuestionIndex >= state.selectedQuestions.length) {
        finishTest();
        return;
    }
    
    const question = state.selectedQuestions[state.currentQuestionIndex];
    questionTextEl.textContent = question.question;
    currentQuestionNumberEl.textContent = state.currentQuestionIndex + 1;
    
    optionsContainerEl.innerHTML = '';
    
    const letters = ['A', 'B', 'C', 'D'];
    
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.innerHTML = `
            <div class="option-letter">${letters[index]}</div>
            <div class="option-text">${option}</div>
        `;
        
        optionElement.addEventListener('click', () => selectAnswer(index));
        optionsContainerEl.appendChild(optionElement);
    });
    
    state.timeLeft = 30;
    timerEl.textContent = state.timeLeft;
    timerContainer.classList.remove('low-time');
}

// Запустить таймер для текущего вопроса
function startQuestionTimer() {
    clearInterval(state.questionTimer);
    
    state.questionTimer = setInterval(() => {
        state.timeLeft--;
        timerEl.textContent = state.timeLeft;
        
        if (state.timeLeft <= 10) {
            timerContainer.classList.add('low-time');
        }
        
        if (state.timeLeft <= 0) {
            clearInterval(state.questionTimer);
            selectAnswer(-1);
        }
    }, 1000);
}

// Обработка выбора ответа
function selectAnswer(answerIndex) {
    clearInterval(state.questionTimer);
    timerContainer.classList.remove('low-time');
    
    const question = state.selectedQuestions[state.currentQuestionIndex];
    const isCorrect = answerIndex === question.correctAnswer;
    
    state.userAnswers.push({
        questionIndex: state.currentQuestionIndex,
        answerIndex: answerIndex,
        isCorrect: isCorrect,
        timeSpent: 30 - state.timeLeft
    });
    
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        option.classList.add('disabled');
        option.style.pointerEvents = 'none';
    });
    
    const correctOption = options[question.correctAnswer];
    if (correctOption) {
        correctOption.classList.add('correct');
    }
    
    if (answerIndex !== -1 && answerIndex !== question.correctAnswer) {
        const wrongOption = options[answerIndex];
        if (wrongOption) {
            wrongOption.classList.add('wrong');
        }
    }
    
    setTimeout(() => {
        state.currentQuestionIndex++;
        updateProgress();
        
        if (state.currentQuestionIndex < state.selectedQuestions.length) {
            loadQuestion();
            startQuestionTimer();
        } else {
            finishTest();
        }
    }, 2000);
}

// Обновить прогресс-бар
function updateProgress() {
    const progress = (state.currentQuestionIndex / state.selectedQuestions.length) * 100;
    progressFillEl.style.width = `${progress}%`;
    progressPercentEl.textContent = `${Math.round(progress)}%`;
}

// Завершить тест и показать результаты
function finishTest() {
    state.totalTestTime = Math.floor((Date.now() - state.testStartTime) / 1000);
    
    const correctCount = state.userAnswers.filter(answer => answer.isCorrect).length;
    const score = correctCount;
    const percentage = Math.round((score / 30) * 100);
    
    if (score > state.stats.bestScore) {
        state.stats.bestScore = score;
    }
    
    state.stats.lastScore = score;
    
    if (state.stats.bestTime === 0 || state.totalTestTime < state.stats.bestTime) {
        state.stats.bestTime = state.totalTestTime;
    }
    
    const historyEntry = {
        date: new Date().toLocaleString('ru-RU'),
        score: score,
        time: state.totalTestTime,
        correctAnswers: correctCount,
        totalQuestions: 30,
        percentage: percentage
    };
    
    state.stats.history.unshift(historyEntry);
    
    if (state.stats.history.length > 20) {
        state.stats.history = state.stats.history.slice(0, 20);
    }
    
    saveStats();
    updateStatsDisplay();
    displayResults(score, correctCount, percentage);
    switchScreen('results');
}

// Отобразить результаты теста
function displayResults(score, correctCount, percentage) {
    finalScoreEl.textContent = `${score}/30`;
    correctAnswersEl.textContent = correctCount;
    wrongAnswersEl.textContent = 30 - correctCount;
    percentageEl.textContent = `${percentage}%`;
    
    const minutes = Math.floor(state.totalTestTime / 60);
    const seconds = state.totalTestTime % 60;
    if (minutes > 0) {
        timeSpentEl.textContent = `${minutes} мин ${seconds} сек`;
    } else {
        timeSpentEl.textContent = `${seconds} секунд`;
    }
    
    let comment = "";
    if (score < 12) {
        comment = "Нужно больше практики! Повторите основные разделы.";
    } else if (score >= 12 && score <= 18) {
        comment = "Хороший результат! Есть над чем поработать.";
    } else if (score >= 19 && score <= 24) {
        comment = "Отлично! Вы хорошо знаете узбекский язык.";
    } else if (score >= 25 && score <= 28) {
        comment = "Превосходно! Отличные знания.";
    } else if (score === 29) {
        comment = "Почти идеально! Вы почти эксперт!";
    } else if (score === 30) {
        comment = "Идеально! Вы настоящий знаток узбекского языка!";
    }
    
    resultCommentEl.textContent = comment;
}

// Показать экран истории
function showHistory() {
    switchScreen('history');
    
    historyContainerEl.innerHTML = '';
    
    if (state.stats.history.length === 0) {
        emptyHistoryMessage.style.display = 'block';
        return;
    }
    
    emptyHistoryMessage.style.display = 'none';
    
    state.stats.history.forEach((attempt, index) => {
        const minutes = Math.floor(attempt.time / 60);
        const seconds = attempt.time % 60;
        const timeText = minutes > 0 ? 
            `${minutes} мин ${seconds} сек` : 
            `${seconds} сек`;
        
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <div class="history-info">
                <div class="history-date">${attempt.date}</div>
                <div class="history-time">${timeText} • ${attempt.percentage}% правильных</div>
            </div>
            <div class="history-score">${attempt.score}/30</div>
        `;
        
        historyContainerEl.appendChild(historyItem);
    });
}

// Очистить историю
function clearHistory() {
    if (confirm("Вы действительно хотите очистить всю историю тестов?")) {
        state.stats.history = [];
        saveStats();
        showHistory();
    }
}

// Показать модальное окно подтверждения выхода
function showExitConfirmation() {
    confirmationModal.classList.add('active');
}

// Скрыть модальное окно подтверждения выхода
function hideExitConfirmation() {
    confirmationModal.classList.remove('active');
}

// Выйти из теста и вернуться на главный экран
function exitTest() {
    hideExitConfirmation();
    clearInterval(state.questionTimer);
    clearInterval(state.testTimer);
    switchScreen('main');
}

// Инициализировать приложение при загрузке страницы
window.addEventListener('DOMContentLoaded', init);