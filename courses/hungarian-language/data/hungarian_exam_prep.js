window.__HUN_EXAM_PREP__ = {
  meta: {
    title: "Magyar nyelv · Written, Reading, Oral & Location Practice",
    updated: "2026-11-28",
    private: true,
    note: {
      ko: "실제 문항은 예고되지 않았습니다. 알려준 범위와 구술 흐름을 바탕으로 만든 사전 연습지입니다.",
      en: "The exact real-exam questions were not announced. This is a prediction pack based on the supplied scope."
    }
  },
  sections: [
    {
      id: "written",
      label: { ko: "Written practice", en: "Written practice" },
      instruction: {
        ko: "Practice using the supplied exam format. Listen to 1.A and 1.B, follow the instructions for parts 2–3, and write 5–6 sentences for part 4.",
        en: "Practice using the supplied exam format. Listen to 1.A and 1.B, follow the instructions for parts 2–3, and write 5–6 sentences for part 4."
      },
      questions: [
        {
          id: "1.A",
          audios: [
            {
              asset: "listening-1a.mp3",
              label: { ko: "1.A · Listening", en: "1.A · Listening" }
            }
          ],
          prompt: "1.A. HALLÁS UTÁNI SZÖVEGÉRTÉS. Mit hall? Karikázza be!\n1.A. LISTENING. What do you hear? Circle the correct answer.",
          parts: [
            { id: "a", prompt: "Mit kér?", options: ["marhahúst", "sertéshúst", "paradicsomsalátát"], answer: "marhahúst" },
            { id: "b", prompt: "Hány kiló húst kér?", options: ["egyet", "négyet", "felet"], answer: "egyet" },
            { id: "c", prompt: "Mennyibe kerül tésztasaláta?", options: ["1250 Ft", "1800 Ft", "1500 Ft"], answer: "1800 Ft" },
            { id: "d", prompt: "Mennyibe kerül a paradicsomsaláta?", options: ["1600 Ft", "250 Ft", "1250 Ft"], answer: "1600 Ft" },
            { id: "e", prompt: "Mennyit kér?", options: ["15 dekát", "25 dekát", "35 dekát"], answer: "25 dekát" }
          ],
          answer: "a) marhahúst\nb) egyet\nc) 1800 Ft\nd) 1600 Ft\ne) 25 dekát"
        },
        {
          id: "1.B",
          audios: [
            {
              asset: "listening-1b.mp3",
              label: { ko: "1.B · Food and adjectives", en: "1.B · Food and adjectives" }
            }
          ],
          image: {
            asset: "listening-1b.png",
            alt: "1.B food pictures and adjective choices"
          },
          prompt: "1.B. Melyik étel ez és milyen? Karikázza be az ételt és húzza alá a melléknevet!\n1.B. What food is it, and what is it like? Circle the food and underline the adjective.",
          parts: [
            { id: "a", prompt: "a)", options: ["kicsit sós", "csípős", "nem sós", "nagyon sós"], answer: "kicsit sós" },
            { id: "b", prompt: "b)", options: ["édes", "nem túl édes", "sós", "nagyon édes"], answer: "nem túl édes" },
            { id: "c", prompt: "c)", options: ["kicsit csípős", "kicsit sós", "elég sós", "sós"], answer: "elég sós" },
            { id: "d", prompt: "d)", options: ["csípős", "hideg", "sós", "meleg"], answer: "hideg" }
          ],
          answer: "a) csirke — kicsit sós\nb) gyümölcstorta — nem túl édes\nc) sertés — elég sós\nd) gyümölcsleves — hideg"
        },
        {
          id: "2",
          prompt: "2. TESZT. Melyik válasz helyes? Karikázza be!\n2. TEST. Which answer is correct? Circle the correct answer.",
          parts: [
            { id: "a", prompt: "Én Peti ___.", options: ["megvagyok", "vagyok", "vagy"] },
            { id: "b", prompt: "Tessék? = ___.", options: ["Semmi baj", "Bocsánat, nem értem", "És te"] },
            { id: "c", prompt: "Ő Andrea ___.", options: ["—", "van", "vagyok"] },
            { id: "d", prompt: "Joe Kanada___ él.", options: ["-on", "-ban", "-ben"] },
            { id: "e", prompt: "67 = ___", options: ["hatvanhét", "hetvenhat", "hetvenhét"] },
            { id: "f", prompt: "___ a tea?", options: ["Mennyi kerül a", "Mennyibe kerül a", "Hány forint kerül a"] },
            { id: "g", prompt: "max@abc.com", options: ["max(at)abc(dot)com", "max(kukac)abc(punkt)com", "max(kukac)abc(pont)com"] },
            { id: "h", prompt: "Nem finom a sör, ha ___.", options: ["meleg", "hideg", "nem drága"] },
            { id: "i", prompt: "Mi édes? — ___.", options: ["A fagylalt", "A sajt", "A vaj"] },
            { id: "j", prompt: "— Bocsánat, mi ez? — ___.", options: ["Édes", "Igen", "Pulyka"] },
            { id: "k", prompt: "___ kérsz?", options: ["Mi", "Mit", "Ki"] },
            { id: "l", prompt: "Eszem egy szendvicset, ___ éhes vagyok.", options: ["ezért", "mert", "azután"] },
            { id: "m", prompt: "Mi NINCS a nappaliban?", options: ["számítógép", "mosógép", "naptár"] },
            { id: "n", prompt: "A fiúk esz___, a lányok beszélget___.", options: ["-iknek, -nek", "-nak, -tek", "-nek, -nek"] }
          ],
          answer: "a) vagyok\nb) Bocsánat, nem értem\nc) —\nd) -ban\ne) hatvanhét\nf) Mennyibe kerül a\ng) max(kukac)abc(pont)com\nh) meleg\ni) A fagylalt\nj) Pulyka\nk) Mit\nl) mert\nm) mosógép\nn) -nek, -nek"
        },
        {
          id: "3.a",
          audios: [
            {
              asset: "reading-3a.mp3",
              label: { ko: "3.a · Reading text", en: "3.a · Reading text" }
            }
          ],
          type: "reading",
          prompt: "3.a) OLVASÁS UTÁNI SZÖVEGÉRTÉS. Olvassa el a szöveget!\n3.a) READING. Read the text.\n\nMa szombat van, Susan nem dolgozik. Egy kávézóban ül és könyvet olvas. Jön a pincér.\nSusan kér egy étlapot. Nagyon éhes, tortát és kávét rendel.\nPincér: Jó napot kívánok! Mit parancsol?\nSusan: Jó napot! Egy kávét kérek.\nPincér: Milyen kávét kér? Van hosszú kávé, tejes kávé, …\nSusan: Tejes kávét.\nPincér: Kicsit vagy nagyot?\nSusan: Nagyot kérek szépen.\nPincér: Még valamit?\nSusan: Valami édeset is szeretnék. Csokitorta van?\nPincér: Sajnos nincs, de nagyon finom a sajttorta.\nSusan: Jó, akkor egy szelet sajttortát kérek.\nSusan vár. Telefonál, sms-t ír, azután tanul egy kicsit. Magyarul tanul egy nyelviskolában, ezért most házi feladatot ír. Jön a pincér.\nPincér: Tessék, a sajttorta és a tejes kávé. Jó étvágyat kívánok!\nSusan: Köszönöm szépen.\nSusan még mindig nagyon éhes, eszik még egy szendvicset és iszik egy limonádét is. Azután fizet.\nSusan: Elnézést, fizetek!\nPincér: Tessék, a számla. Egy szelet sajttorta, egy szendvics, egy nagy tejeskávé és egy limonádé, összesen 1500 forint.\nSusan: Tessék! Köszönöm!\nPincér: Köszönöm! Viszlát!",
          answer: "A szöveg a 3.b és 3.c feladatokhoz tartozik."
        },
        {
          id: "3.b",
          prompt: "3.b) Igaz vagy hamis? Karikázza be!\n3.b) Is it true or false? Circle it.",
          parts: [
            { id: "a", prompt: "Susan szombaton dolgozik.", options: ["Igaz", "Hamis"] },
            { id: "b", prompt: "Susan egy tejes kávét kér.", options: ["Igaz", "Hamis"] },
            { id: "c", prompt: "A kávézóban nincs csokitorta.", options: ["Igaz", "Hamis"] },
            { id: "d", prompt: "Susan egy nyelviskolában tanul magyarul.", options: ["Igaz", "Hamis"] }
          ],
          answer: "Susan szombaton dolgozik. — Hamis\nSusan egy tejes kávét kér. — Igaz\nA kávézóban nincs csokitorta. — Igaz\nSusan egy nyelviskolában tanul magyarul. — Igaz"
        },
        {
          id: "3.c",
          prompt: "3.c) Mi a válasz? Válaszoljon a kérdésre!\n3.c) What is the answer? Answer the question.",
          parts: [
            { id: "a", prompt: "Mit csinál Susan, amikor jön a pincér?", type: "text" },
            { id: "b", prompt: "Milyen tortát rendel Susan?", type: "text" },
            { id: "c", prompt: "Mit eszik és mit iszik Susan a torta és a kávé után?", type: "text" },
            { id: "d", prompt: "Mennyit fizet Susan?", type: "text" }
          ],
          answer: "Egy kávézóban ül és könyvet olvas.\nEgy szelet sajttortát rendel.\nEgy szendvicset eszik és egy limonádét iszik.\n1500 forintot fizet."
        },
        {
          id: "4",
          type: "text",
          audios: [
            {
              asset: "written-writing-model.wav",
              label: {
                ko: "모범 답안 듣기 · 헝가리어 여성 음성",
                en: "Model answer · Hungarian female voice"
              }
            }
          ],
          prompt: "4. ÍRÁSKÉSZSÉG. Hol laksz? Írjon 5–6 mondatot a lakóhelyéről!\n4. WRITING. Where do you live? Write 5–6 sentences about the place where you live.\n\nKérdések:\n• Melyik országban és melyik városban lakik?\n• Lakásban vagy házban lakik?\n• Hány szoba van a lakásban és milyen?",
          answer: "Mintaválasz:\nBudapesten, Pesten élek.\nA belvárosban, egy albérletben lakom.\nA lakás nem túl nagy, összesen 30 négyzetméter.\nKét szoba van, egy konyha, egy fürdőszoba, egy vécé és egy előszoba.\nVan egy kamra és egy mosókonyha is.\nKülön nappali sajnos nincs."
        }
      ]
    },
    {
      id: "reading",
      label: { ko: "읽기 연습 · 20점", en: "Reading practice · 20 pts" },
      instruction: {
        ko: "지문을 읽고 질문에 한국어 또는 헝가리어 짧은 문장으로 답하세요.",
        en: "Read each passage and answer in Korean or with a short Hungarian sentence."
      },
      passage: "Péter Budapesten él és az ELTE-n tanul. Huszonöt éves és lengyel. Reggel bemegy egy kávézóba. Egy meleg teát és egy szendvicset kér. Sajnos nincs szendvics, de van pogácsa. Péter egy pogácsát kér. Összesen hatszázötven forintot fizet.",
      questions: [
        {
          id: "R1",
          points: 3,
          prompt: "Péter는 어디에 살고 무엇을 공부하나요?",
          answer: "부다페스트에 살고 ELTE에서 공부합니다. 지문에는 전공이 나와 있지 않습니다."
        },
        {
          id: "R2",
          points: 3,
          prompt: "Péter의 나이와 국적은?",
          answer: "25세, 폴란드인"
        },
        {
          id: "R3",
          points: 4,
          prompt: "처음 무엇을 주문했고, 왜 주문을 바꿨어요?",
          answer: "따뜻한 차와 샌드위치를 주문했지만 샌드위치가 없어서 바꿨습니다."
        },
        {
          id: "R4",
          points: 3,
          prompt: "Péter가 샌드위치 대신 최종적으로 주문한 것은?",
          answer: "포가차(pogácsa) 1개"
        },
        {
          id: "R5",
          points: 2,
          prompt: "총 금액은 얼마인가요?",
          answer: "650 forint"
        },
        {
          id: "R6",
          points: 5,
          prompt: "지문에서 élelmiszer(먹을 것)와 ital(마실 것)을 헝가리어로 찾아 쓰세요.",
          answer: "Étel: pogácsa / ital: tea"
        }
      ]
    },
    {
      id: "oral",
      label: { ko: "구술 대비", en: "Oral practice" },
      instruction: {
        ko: "스크립트를 보지 말고 1분씩 말하세요. 웨이터는 선생님이 맡는다고 가정합니다.",
        en: "Speak for about one minute without reading the script. Assume the teacher plays the waiter."
      },
      questions: [
        {
          id: "O1",
          points: 10,
          prompt: "자기소개: 인사 → 이름 → 국적 → 나이 → 거주지 → 학생/학교 → AI 전공 → 사용 언어",
          answer: "Jó napot kívánok!\nA nevem Chanin.\nKoreai vagyok.\nHarminchárom éves vagyok.\nBudapesten élek.\nDiák vagyok és az ELTE-n tanulok.\nMesterséges intelligenciát tanulok.\nAngolul, koreaiul és japánul beszélek.\nMagyarul tanulok, de még csak egy kicsit beszélek."
        },
        {
          id: "O2",
          points: 10,
          prompt: "Formal 주문: 인사 → 먹을 것 + 마실 것 → 따뜻한/차가운 상태 → 추가 주문 → 총액 → 결제 → 작별",
          answer: "Jó napot kívánok!\nEgy meleg cappuccinót és egy szelet csokoládétortát kérek.\nIgen, egy pohár hideg vizet is kérek.\nMennyibe kerül összesen?\nKártyával szeretnék fizetni.\nKöszönöm szépen! Viszontlátásra!"
        },
        {
          id: "O3",
          points: 10,
          prompt: "Informal 주문: 처음 주문한 케이크 품절 → 대체 케이크 확인 → 다시 주문 → 더 필요 없음 → 총액 재확인 → 결제",
          answer: "Szia! Egy jeges kávét és egy csokoládétortát kérek.\nÉrtem. Van ananásztorta?\nAkkor egy ananásztortát kérek.\nNem, köszönöm, mást nem kérek.\nBocsánat, mennyibe kerül összesen?\nTessék. Köszönöm! Szia!"
        },
        {
          id: "O4",
          points: 10,
          prompt: "방 그림: 전체 묘사 → 가구 색깔 2개 → asztal 위/옆/아래/뒤 물건 → szekrény 안 물건",
          answer: "A képen egy szobát látok.\nEgy asztal, egy szék, egy ágy és egy ablak van a szobában.\nAz asztal barna, a szék piros.\nAz asztalon egy lámpa és két könyv van.\nAz asztal mellett egy szék van.\nAz asztal alatt egy táska van.\nAz asztal mögött egy ablak van.\nA szekrényben ruhák vannak."
        },
        {
          id: "O5",
          points: 5,
          prompt: "선생님이 메뉴로 묻습니다: meleg/hideg, tej/cukor/jég, 더 주문할지 응답하세요.",
          answer: "Melegen kérem.\nCukor nélkül, egy kis tejjel kérem.\nJéggel kérem.\nKöszönöm, mást nem kérek."
        }
      ]
    },
    {
      id: "positions",
      label: { ko: "7. 위치 표현 집중", en: "7. Location expressions" },
      instruction: {
        ko: "사용자가 준 위치 표현 전부를 각각 완전한 문장으로 답하세요. 단수는 van, 복수는 vannak를 씁니다.",
        en: "Practice every supplied location expression in complete sentences. Use van for singular and vannak for plural."
      },
      questions: [
        {
          id: "P1",
          points: 2,
          prompt: "mellett — 의자는 책상 옆에 있어요.",
          answer: "A szék az asztal mellett van."
        },
        {
          id: "P2",
          points: 2,
          prompt: "mögött — 창문은 책상 뒤에 있어요.",
          answer: "Az ablak az asztal mögött van."
        },
        {
          id: "P3",
          points: 2,
          prompt: "előtt — 책상은 창문 앞에 있어요.",
          answer: "Az asztal az ablak előtt van."
        },
        {
          id: "P4",
          points: 2,
          prompt: "fölött — 램프는 책상 위에 있어요.",
          answer: "A lámpa az asztal fölött van."
        },
        {
          id: "P5",
          points: 2,
          prompt: "felett — 그림은 침대 위에 있어요.",
          answer: "A kép az ágy felett van."
        },
        {
          id: "P6",
          points: 2,
          prompt: "között — 책상은 침대와 창문 사이에 있어요.",
          answer: "Az asztal az ágy és az ablak között van."
        },
        {
          id: "P7",
          points: 2,
          prompt: "alatt — 가방은 책상 아래에 있어요.",
          answer: "A táska az asztal alatt van."
        },
        {
          id: "P8",
          points: 2,
          prompt: "-n — 책들이 책상 위에 있어요.",
          answer: "A könyvek az asztalon vannak."
        },
        {
          id: "P9",
          points: 2,
          prompt: "-ban/-ben — 사과는 바구니 안에 있어요.",
          answer: "Az alma a kosárban van."
        },
        {
          id: "P10",
          points: 2,
          prompt: "-ban/-ben — 책은 가방 안에 있어요.",
          answer: "A könyv a táskában van."
        },
        {
          id: "P11",
          points: 3,
          prompt: "Hol van? 다음 다섯 개를 완전한 문장으로 답하세요: 의자/책상, 가방/의자, 그림/침대, 컵/책상, 책/가방",
          answer: "A szék az asztal mellett van.\nA táska a szék alatt van.\nA kép az ágy felett van.\nA csésze az asztalon van.\nA könyv a táskában van."
        },
        {
          id: "P12",
          points: 3,
          prompt: "Mi van ...? 질문에 답하세요: 책상 위 / 책상 아래 / 책상 옆",
          answer: "Az asztalon egy lámpa és két könyv van.\nAz asztal alatt egy táska van.\nAz asztal mellett egy szék van."
        }
      ]
    }
  ]
};
