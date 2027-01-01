// 시연용 예시 데이터입니다. 서버에서 가져오지 않고 모두 이 파일 안에 들어 있습니다.

export type StageId = "overview" | "raw" | "pack" | "bulk" | "finish" | "issue" | "summary";

export const STAGES: { id: StageId; label: string; hint: string }[] = [
  { id: "overview", label: "한눈에 보기", hint: "로트 번호가 처음부터 끝까지 이어지는지" },
  { id: "raw", label: "1. 원료", hint: "들어온 원료와 계량" },
  { id: "pack", label: "2. 부자재", hint: "용기·캡·상자·라벨" },
  { id: "bulk", label: "3. 벌크", hint: "원료를 섞어 만든 내용물" },
  { id: "finish", label: "4. 완제품 포장", hint: "용기에 담고 포장·출하" },
  { id: "issue", label: "문제와 조치", hint: "클레임·일탈·시정 예방" },
  { id: "summary", label: "실적·목록", hint: "생산 실적과 원료 목록" },
];

export type RecordKind = "제조 기록" | "품질 기록" | "조치 기록" | "실적";

export interface RecordTable {
  title?: string;
  columns: string[];
  rows: string[][];
}

export interface AuditRecord {
  id: string;
  stage: StageId;
  title: string;
  kind: RecordKind;
  /** 이 기록이 무엇인지 쉬운 말로 */
  plain: string;
  /** 감사관이 이 기록에서 확인하는 것 */
  why: string;
  /** 감사관이 특히 자주 보는 기록 */
  top?: boolean;
  meta: [string, string][];
  tables: RecordTable[];
  callouts?: { tone: "warn" | "ok" | "info"; text: string }[];
  /** 해당 사항이 없을 때 보여 줄 문장 */
  empty?: string;
}

interface Ingredient {
  name: string;
  code: string;
  pct: number;
  supplier: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  unitG: number;
  unitLabel: string;
  ingredients: Ingredient[];
  specs: { item: string; spec: string; result: string }[];
}

export interface Lot {
  productId: string;
  lot: string;
  madeOn: string;
  units: number;
  bulkKg: number;
  claim?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "cream",
    name: "수분 크림 50ml",
    brand: "라온뷰티",
    unitG: 50,
    unitLabel: "50ml 용기",
    ingredients: [
      { name: "정제수", code: "WTR", pct: 68.4, supplier: "자체 제조" },
      { name: "글리세린", code: "GLY", pct: 8, supplier: "한빛케미칼" },
      { name: "카프릴릭/카프릭트라이글리세라이드", code: "CCT", pct: 7, supplier: "대성오일" },
      { name: "부틸렌글라이콜", code: "BGL", pct: 6, supplier: "한빛케미칼" },
      { name: "스쿠알란", code: "SQL", pct: 4, supplier: "대성오일" },
      { name: "세테아릴알코올", code: "CTA", pct: 3, supplier: "새한소재" },
      { name: "나이아신아마이드", code: "NIA", pct: 2, supplier: "바이오원" },
      { name: "폴리소르베이트60", code: "PS6", pct: 1, supplier: "새한소재" },
      { name: "1,2-헥산다이올", code: "HXD", pct: 0.5, supplier: "바이오원" },
      { name: "소듐하이알루로네이트", code: "SHA", pct: 0.1, supplier: "바이오원" },
    ],
    specs: [
      { item: "성상", spec: "유백색 크림", result: "유백색 크림" },
      { item: "pH", spec: "5.5 ~ 6.5", result: "6.1" },
      { item: "점도 (cP)", spec: "30,000 ~ 50,000", result: "41,200" },
      { item: "총호기성생균수", spec: "500 CFU/g 이하", result: "10 미만" },
    ],
  },
  {
    id: "toner",
    name: "진정 토너 200ml",
    brand: "모아스킨",
    unitG: 200,
    unitLabel: "200ml 용기",
    ingredients: [
      { name: "정제수", code: "WTR", pct: 88.3, supplier: "자체 제조" },
      { name: "부틸렌글라이콜", code: "BGL", pct: 5, supplier: "한빛케미칼" },
      { name: "글리세린", code: "GLY", pct: 4, supplier: "한빛케미칼" },
      { name: "병풀추출물", code: "CEN", pct: 1.5, supplier: "그린엑스" },
      { name: "판테놀", code: "PAN", pct: 0.5, supplier: "바이오원" },
      { name: "1,2-헥산다이올", code: "HXD", pct: 0.5, supplier: "바이오원" },
      { name: "알란토인", code: "ALT", pct: 0.2, supplier: "바이오원" },
    ],
    specs: [
      { item: "성상", spec: "무색 투명 액상", result: "무색 투명 액상" },
      { item: "pH", spec: "5.0 ~ 6.0", result: "5.6" },
      { item: "비중", spec: "1.000 ~ 1.020", result: "1.008" },
      { item: "총호기성생균수", spec: "500 CFU/g 이하", result: "10 미만" },
    ],
  },
  {
    id: "sun",
    name: "데일리 선크림 SPF50+ 50ml",
    brand: "라온뷰티",
    unitG: 50,
    unitLabel: "50ml 튜브",
    ingredients: [
      { name: "정제수", code: "WTR", pct: 55, supplier: "자체 제조" },
      { name: "징크옥사이드", code: "ZNO", pct: 14, supplier: "미네랄텍" },
      { name: "사이클로펜타실록산", code: "CPS", pct: 12, supplier: "새한소재" },
      { name: "에칠헥실메톡시신나메이트", code: "OMC", pct: 7, supplier: "한빛케미칼" },
      { name: "글리세린", code: "GLY", pct: 6, supplier: "한빛케미칼" },
      { name: "티타늄디옥사이드", code: "TIO", pct: 4, supplier: "미네랄텍" },
      { name: "세틸피이지/피피지-10/1디메치콘", code: "CPD", pct: 1.5, supplier: "새한소재" },
      { name: "1,2-헥산다이올", code: "HXD", pct: 0.5, supplier: "바이오원" },
    ],
    specs: [
      { item: "성상", spec: "백색 크림", result: "백색 크림" },
      { item: "pH", spec: "6.0 ~ 8.0", result: "7.2" },
      { item: "점도 (cP)", spec: "15,000 ~ 30,000", result: "22,400" },
      { item: "총호기성생균수", spec: "500 CFU/g 이하", result: "10 미만" },
    ],
  },
];

export const LOTS: Lot[] = [
  { productId: "cream", lot: "2611-0412", madeOn: "2026-11-04", units: 12000, bulkKg: 620, claim: true },
  { productId: "cream", lot: "2612-0107", madeOn: "2026-12-01", units: 11800, bulkKg: 610 },
  { productId: "cream", lot: "2610-0903", madeOn: "2026-10-09", units: 9700, bulkKg: 500 },
  { productId: "toner", lot: "2612-0215", madeOn: "2026-12-02", units: 4850, bulkKg: 1000 },
  { productId: "toner", lot: "2611-1120", madeOn: "2026-11-11", units: 3880, bulkKg: 800 },
  { productId: "sun", lot: "2612-0301", madeOn: "2026-12-03", units: 7750, bulkKg: 400 },
  { productId: "sun", lot: "2609-0518", madeOn: "2026-09-05", units: 5800, bulkKg: 300 },
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id)!;
export const lotKey = (l: Lot) => `${l.productId}:${l.lot}`;
export const findLot = (key: string) => LOTS.find((l) => lotKey(l) === key)!;

const num = (n: number, digits = 0) =>
  n.toLocaleString("ko-KR", { minimumFractionDigits: digits, maximumFractionDigits: digits });

const addDays = (iso: string, days: number) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

/** 선택한 로트의 감사 대응 기록 묶음을 만듭니다. */
export function buildRecords(lot: Lot): AuditRecord[] {
  const p = getProduct(lot.productId);
  const sfx = lot.lot.replace("-", "");
  const bulkLot = `B${sfx}`;
  const rawLot = (i: Ingredient) => `R-${i.code}-${sfx.slice(0, 4)}${(i.code.charCodeAt(0) % 9) + 1}`;
  const used = (i: Ingredient) => (lot.bulkKg * i.pct) / 100;
  const received = (i: Ingredient) => Math.max(25, Math.ceil((used(i) * 1.6) / 25) * 25);
  const theory = Math.floor((lot.bulkKg * 1000) / p.unitG);
  const yieldPct = (lot.units / theory) * 100;
  const filledKg = (lot.units * p.unitG) / 1000;
  const inDate = addDays(lot.madeOn, -9);
  const weighDate = addDays(lot.madeOn, -1);
  const packDate = addDays(lot.madeOn, 2);
  const shipDate = addDays(lot.madeOn, 6);
  const packIn = Math.ceil((lot.units * 1.04) / 500) * 500;
  const fixedIdx = 9; // 칭량 기록에 정정 이력이 있는 원료 (수분 크림 2611-0412 전용)

  const weighRows = p.ingredients.map((i, idx) => {
    const target = used(i);
    const actual = idx === 1 ? target + 0.02 : target;
    const remark =
      lot.claim && idx === fixedIdx
        ? "정정 1회 (사유 기재)"
        : idx === 1
          ? "허용 범위 내 (+0.02kg)"
          : "일치";
    return [i.name, rawLot(i), `${num(target, 2)} kg`, `${num(actual, 2)} kg`, remark];
  });

  const records: AuditRecord[] = [
    {
      id: "overview",
      stage: "overview",
      title: "로트 한눈에 보기",
      kind: "실적",
      plain:
        "이 제품 로트가 어떤 원료로 만들어져 완제품이 됐는지를 한 장으로 이어 놓은 화면입니다.",
      why: "원료에 붙은 로트 번호가 벌크, 완제품까지 끊기지 않고 이어지는지, 들어온 양과 쓴 양과 남은 양이 서로 맞는지를 봅니다.",
      meta: [
        ["제품", p.name],
        ["완제품 로트", lot.lot],
        ["제조일", lot.madeOn],
        ["브랜드사", p.brand],
      ],
      tables: [
        {
          title: "수량 대조 (들어온 양 = 쓴 양 + 남은 양)",
          columns: ["원료", "원료 로트", "입고량", "이 로트 사용량", "잔량", "대조"],
          rows: p.ingredients
            .filter((i) => i.code !== "WTR")
            .map((i) => [
              i.name,
              rawLot(i),
              `${num(received(i), 2)} kg`,
              `${num(used(i), 2)} kg`,
              `${num(received(i) - used(i), 2)} kg`,
              "일치",
            ]),
        },
        {
          title: "생산 수량",
          columns: ["항목", "수량", "비고"],
          rows: [
            ["벌크 제조량", `${num(lot.bulkKg)} kg`, `벌크 로트 ${bulkLot}`],
            ["이론 생산량", `${num(theory)} 개`, `${p.unitLabel} 기준`],
            ["실제 생산량", `${num(lot.units)} 개`, `완제품 로트 ${lot.lot}`],
            ["수율", `${num(yieldPct, 1)} %`, "기준 95% 이상 · 적합"],
          ],
        },
      ],
      callouts: lot.claim
        ? [
            {
              tone: "warn",
              text: "칭량 지시서에 정정 이력 1건이 있습니다 (소듐하이알루로네이트, 오기 정정). 감사관이 \"누가 고쳤느냐\"고 물으면 칭량 지시서의 정정 사유와 확인자 서명을 보여 주세요.",
            },
            {
              tone: "warn",
              text: "이 로트는 11월에 클레임 1건이 접수됐습니다. '문제와 조치'에 접수 내용, 일탈 보고서, 시정·예방 조치가 순서대로 있습니다.",
            },
          ]
        : [
            {
              tone: "ok",
              text: "이 로트는 접수된 클레임과 일탈이 없고, 기록에 정정 이력도 없습니다.",
            },
          ],
    },
    {
      id: "raw-in",
      stage: "raw",
      title: "원료 입고 기록",
      kind: "제조 기록",
      plain: "이 로트에 쓴 원료가 언제, 어느 업체에서, 얼마나 들어왔는지 적은 기록입니다.",
      why: "원료 로트 번호가 여기서 처음 붙습니다. 입고량이 뒤의 사용량·잔량과 맞는지 대조하는 출발점입니다.",
      meta: [
        ["입고 기간", `${inDate} ~ ${addDays(inDate, 2)}`],
        ["담당", "자재팀 박입고"],
      ],
      tables: [
        {
          columns: ["원료", "원료 로트", "공급사", "입고일", "입고량", "판정"],
          rows: p.ingredients
            .filter((i) => i.code !== "WTR")
            .map((i, idx) => [
              i.name,
              rawLot(i),
              i.supplier,
              addDays(inDate, idx % 3),
              `${num(received(i), 2)} kg`,
              "적합",
            ]),
        },
      ],
    },
    {
      id: "raw-coa",
      stage: "raw",
      title: "원료 시험 성적서",
      kind: "품질 기록",
      plain: "들어온 원료가 기준에 맞는지 시험한 결과표입니다. 현장에서는 줄여서 '성적서'라고 부릅니다.",
      why: "적합 판정을 받은 원료만 썼는지, 시험한 날짜가 사용한 날짜보다 앞서는지를 봅니다.",
      meta: [
        ["시험 기간", `${addDays(inDate, 1)} ~ ${addDays(inDate, 4)}`],
        ["시험자", "품질팀 이시험"],
        ["승인", "품질팀장 김품질"],
      ],
      tables: [
        {
          columns: ["원료", "원료 로트", "시험 항목", "기준", "결과", "판정"],
          rows: p.ingredients
            .filter((i) => i.code !== "WTR")
            .map((i) => [i.name, rawLot(i), "성상 · 확인시험 · 순도", "자사 규격", "규격 이내", "적합"]),
        },
      ],
    },
    {
      id: "weigh",
      stage: "raw",
      title: "칭량 지시서",
      kind: "제조 기록",
      top: true,
      plain:
        "'칭량'은 무게를 다는 일입니다. 어떤 원료를 얼마나 달아서 넣으라는 지시와, 실제로 단 무게를 나란히 적은 기록입니다.",
      why: "감사관이 가장 많이 보는 기록입니다. 원료가 무엇이 얼마나 들어갔는지 여기에 다 있습니다. 지시량과 실제 칭량이 맞는지, 원료 로트가 입고 기록과 같은지, 고친 흔적이 있는지를 봅니다.",
      meta: [
        ["칭량일", weighDate],
        ["벌크 로트", bulkLot],
        ["칭량자", "제조팀 최칭량"],
        ["확인자", "제조팀 정확인"],
      ],
      tables: [
        {
          columns: ["원료", "원료 로트", "지시량", "실제 칭량", "대조"],
          rows: weighRows,
        },
      ],
      callouts: lot.claim
        ? [
            {
              tone: "warn",
              text: `정정 이력: 소듐하이알루로네이트 실제 칭량 값을 잘못 적어 같은 날 바로 고쳤습니다. 정정자 최칭량, 확인자 정확인, 사유 "자릿수 오기". 원래 적은 값도 지워지지 않고 남아 있습니다.`,
            },
          ]
        : undefined,
    },
    {
      id: "pack-in",
      stage: "pack",
      title: "부자재 입고 기록",
      kind: "제조 기록",
      plain: "'부자재'는 내용물을 담고 포장하는 용기, 캡, 상자, 라벨을 말합니다. 그것들이 들어온 기록입니다.",
      why: "부자재에도 로트 번호가 붙습니다. 입고 수량이 포장 때 쓴 수량과 맞는지 봅니다.",
      meta: [
        ["입고일", addDays(inDate, 3)],
        ["담당", "자재팀 박입고"],
      ],
      tables: [
        {
          columns: ["부자재", "부자재 로트", "공급사", "입고 수량", "판정"],
          rows: [
            [p.unitLabel, `P-CT-${sfx.slice(0, 4)}1`, "동아용기", `${num(packIn)} 개`, "적합"],
            ["캡", `P-CP-${sfx.slice(0, 4)}1`, "동아용기", `${num(packIn)} 개`, "적합"],
            ["단상자", `P-BX-${sfx.slice(0, 4)}2`, "세진인쇄", `${num(packIn)} 개`, "적합"],
            ["라벨", `P-LB-${sfx.slice(0, 4)}2`, "세진인쇄", `${num(packIn)} 장`, "적합"],
          ],
        },
      ],
    },
    {
      id: "pack-coa",
      stage: "pack",
      title: "부자재 시험 성적서",
      kind: "품질 기록",
      plain: "용기와 라벨 등이 기준에 맞는지 검사한 결과표입니다.",
      why: "표시 문구(라벨 인쇄 내용)와 치수·외관 검사를 했는지 봅니다.",
      meta: [
        ["검사일", addDays(inDate, 4)],
        ["검사자", "품질팀 이시험"],
      ],
      tables: [
        {
          columns: ["부자재", "검사 항목", "기준", "결과", "판정"],
          rows: [
            [p.unitLabel, "외관 · 치수 · 기밀", "자사 규격", "규격 이내", "적합"],
            ["캡", "외관 · 체결", "자사 규격", "규격 이내", "적합"],
            ["단상자", "인쇄 상태 · 표시 문구", "승인 시안과 동일", "동일", "적합"],
            ["라벨", "인쇄 상태 · 표시 문구", "승인 시안과 동일", "동일", "적합"],
          ],
        },
      ],
    },
    {
      id: "bulk-mfg",
      stage: "bulk",
      title: "제조 지시·기록서",
      kind: "제조 기록",
      plain:
        "'벌크'는 원료를 섞어 만든, 아직 용기에 담기 전의 내용물입니다. 어떤 순서와 조건으로 만들었는지 단계별로 적은 기록입니다.",
      why: "정해진 공정 조건(온도, 시간, 속도)대로 만들었는지, 각 단계에 작업자와 확인자 서명이 있는지를 봅니다.",
      meta: [
        ["제조일", lot.madeOn],
        ["벌크 로트", bulkLot],
        ["제조량", `${num(lot.bulkKg)} kg`],
        ["설비", "유화 탱크 2호"],
      ],
      tables: [
        {
          columns: ["단계", "작업 내용", "기준 조건", "실제 기록", "작업자 / 확인자"],
          rows: [
            ["1", "수상 원료 투입 · 가온", "75 ± 3 ℃", "75 ℃", "최칭량 / 정확인"],
            ["2", "유상 원료 투입 · 가온", "75 ± 3 ℃", "76 ℃", "최칭량 / 정확인"],
            ["3", "유화 (혼합)", "3,000 rpm · 10분", "3,000 rpm · 10분", "한제조 / 정확인"],
            ["4", "냉각", "40 ℃ 이하", "38 ℃", "한제조 / 정확인"],
            ["5", "첨가제 투입 · 혼합", "1,500 rpm · 5분", "1,500 rpm · 5분", "한제조 / 정확인"],
            ["6", "여과 · 저장 용기 이송", "100 mesh", "100 mesh", "한제조 / 정확인"],
          ],
        },
      ],
    },
    {
      id: "bulk-coa",
      stage: "bulk",
      title: "벌크 시험 성적서",
      kind: "품질 기록",
      plain: "만든 내용물(벌크)이 기준에 맞는지 시험한 결과표입니다.",
      why: "적합 판정이 난 뒤에 충전(용기에 담기)을 시작했는지 날짜 순서를 봅니다.",
      meta: [
        ["시험일", addDays(lot.madeOn, 1)],
        ["벌크 로트", bulkLot],
        ["시험자", "품질팀 이시험"],
        ["승인", "품질팀장 김품질"],
      ],
      tables: [
        {
          columns: ["시험 항목", "기준", "결과", "판정"],
          rows: p.specs.map((s) => [s.item, s.spec, s.result, "적합"]),
        },
      ],
    },
    {
      id: "fill",
      stage: "finish",
      title: "충전·포장 기록서",
      kind: "제조 기록",
      plain: "벌크를 용기에 담고(충전), 캡을 닫고, 라벨을 붙이고, 상자에 넣은 작업 기록입니다.",
      why: "벌크 사용량과 완제품 수량이 맞는지, 부자재를 받은 수량 = 쓴 수량 + 불량 + 반납 수량인지를 봅니다. 특히 라벨 수량을 꼼꼼히 봅니다.",
      meta: [
        ["작업일", packDate],
        ["완제품 로트", lot.lot],
        ["라인", "충전 3라인"],
        ["작업 책임", "포장팀 오포장"],
      ],
      tables: [
        {
          title: "벌크 사용",
          columns: ["항목", "수량"],
          rows: [
            ["받은 벌크", `${num(lot.bulkKg)} kg`],
            ["충전에 쓴 양", `${num(filledKg, 1)} kg`],
            ["손실 (배관 잔량 · 시험용)", `${num(lot.bulkKg - filledKg, 1)} kg`],
          ],
        },
        {
          title: "부자재 수량 대조",
          columns: ["부자재", "받은 수량", "사용", "불량", "반납", "대조"],
          rows: ["용기", "캡", "단상자", "라벨"].map((n, idx) => {
            const bad = 40 + idx * 15;
            return [n, num(packIn), num(lot.units), num(bad), num(packIn - lot.units - bad), "일치"];
          }),
        },
      ],
    },
    {
      id: "fin-coa",
      stage: "finish",
      title: "완제품 시험 성적서",
      kind: "품질 기록",
      plain: "포장까지 끝난 제품을 뽑아 최종 시험한 결과표입니다.",
      why: "출하 전에 시험과 적합 판정이 끝났는지, 승인자가 누구인지를 봅니다.",
      meta: [
        ["시험일", addDays(packDate, 1)],
        ["완제품 로트", lot.lot],
        ["시험자", "품질팀 이시험"],
        ["승인", "품질팀장 김품질"],
      ],
      tables: [
        {
          columns: ["시험 항목", "기준", "결과", "판정"],
          rows: [
            ...p.specs.map((s) => [s.item, s.spec, s.result, "적합"]),
            ["내용량", `표시량의 97% 이상`, "100.8 %", "적합"],
            ["표시 사항 (라벨 · 상자)", "승인 시안과 동일", "동일", "적합"],
          ],
        },
      ],
    },
    {
      id: "ship",
      stage: "finish",
      title: "출하 승인·출고 기록",
      kind: "제조 기록",
      plain: "품질팀이 내보내도 된다고 승인한 기록과, 실제로 어디로 몇 개가 나갔는지 적은 기록입니다.",
      why: "승인 날짜가 출고 날짜보다 앞서는지, 출고 수량 합계가 생산 수량을 넘지 않는지를 봅니다.",
      meta: [
        ["출하 승인일", addDays(shipDate, -1)],
        ["승인자", "품질팀장 김품질"],
      ],
      tables: [
        {
          columns: ["출고일", "출고처", "수량", "비고"],
          rows: [
            [shipDate, `${p.brand} 물류센터`, `${num(lot.units - 24)} 개`, ""],
            ["-", "보관용 검체 (사내 보관)", "24 개", "사용기한까지 보관"],
          ],
        },
      ],
    },
    {
      id: "claim",
      stage: "issue",
      title: "클레임 접수 기록",
      kind: "조치 기록",
      plain: "'클레임'은 소비자나 브랜드사가 제품에 문제가 있다고 알려 온 것입니다. 언제 무슨 내용이 들어왔는지 적은 기록입니다.",
      why: "접수한 날짜, 내용, 그 뒤에 어떻게 조사하고 답했는지가 빠짐없이 이어지는지를 봅니다.",
      meta: lot.claim
        ? [
            ["접수일", "2026-11-24"],
            ["접수 경로", `${p.brand} 고객센터`],
            ["담당", "품질팀 이시험"],
          ]
        : [["조회 기간", `${lot.madeOn} ~ 현재`]],
      tables: lot.claim
        ? [
            {
              columns: ["항목", "내용"],
              rows: [
                ["클레임 번호", "CL-2611-007"],
                ["내용", "펌프 캡이 헐겁게 닫혀 내용물이 샘 (1건)"],
                ["조사", "보관용 검체 24개 확인 결과 이상 없음. 같은 날 작업한 캡 체결 기록 확인"],
                ["원인", "캡 체결 장비 토크 설정이 작업 중 한때 기준보다 낮았음 (일탈 DV-2611-003)"],
                ["회신", "2026-11-28 브랜드사에 조사 결과와 조치 계획 회신"],
                ["상태", "완료"],
              ],
            },
          ]
        : [],
      empty: lot.claim ? undefined : "이 로트로 접수된 클레임이 없습니다.",
    },
    {
      id: "deviation",
      stage: "issue",
      title: "일탈 보고서",
      kind: "조치 기록",
      plain: "'일탈'은 정해진 기준이나 절차에서 벗어난 일입니다. 무엇이 어떻게 벗어났고 제품에 영향이 있었는지 적은 보고서입니다.",
      why: "문제를 숨기지 않고 기록했는지, 제품 영향 평가를 했는지, 품질 책임자가 승인했는지를 봅니다.",
      meta: lot.claim
        ? [
            ["일탈 번호", "DV-2611-003"],
            ["발생일", packDate],
            ["보고자", "포장팀 오포장"],
            ["승인", "품질팀장 김품질"],
          ]
        : [["조회 기간", `${lot.madeOn} ~ 현재`]],
      tables: lot.claim
        ? [
            {
              columns: ["항목", "내용"],
              rows: [
                ["내용", "캡 체결 토크가 기준(1.2 ~ 1.6 N·m)보다 낮은 1.0 N·m로 약 20분간 작업됨"],
                ["해당 수량", "약 400개 (전체 12,000개 중)"],
                ["제품 영향 평가", "내용물 품질에는 영향 없음. 누액 가능성 있음"],
                ["즉시 조치", "해당 구간 400개 재체결 및 전수 누액 검사 실시"],
                ["상태", "완료"],
              ],
            },
          ]
        : [],
      empty: lot.claim ? undefined : "이 로트에서 보고된 일탈이 없습니다.",
    },
    {
      id: "capa",
      stage: "issue",
      title: "시정·예방 조치 기록",
      kind: "조치 기록",
      plain:
        "'시정'은 이미 생긴 문제를 바로잡는 것, '예방'은 같은 문제가 다시 생기지 않게 막는 것입니다. 무엇을 고쳤고 다시 확인했는지 적은 기록입니다.",
      why: "클레임이나 일탈이 있었다면 조치가 실제로 끝났는지, 효과를 다시 확인했는지를 봅니다.",
      meta: lot.claim
        ? [
            ["조치 번호", "CA-2611-002"],
            ["관련", "CL-2611-007 · DV-2611-003"],
            ["책임자", "품질팀장 김품질"],
          ]
        : [["조회 기간", `${lot.madeOn} ~ 현재`]],
      tables: lot.claim
        ? [
            {
              columns: ["구분", "조치 내용", "완료일", "상태"],
              rows: [
                ["시정", "캡 체결 장비 토크 재설정 및 교정", "2026-11-25", "완료"],
                ["예방", "작업 시작 전과 2시간마다 토크 점검 항목을 포장 기록서에 추가", "2026-11-30", "완료"],
                ["예방", "포장팀 전원 교육 (8명)", "2026-12-02", "완료"],
                ["효과 확인", "다음 3개 로트 캡 체결 불량 0건 확인", "2026-12-18", "완료"],
              ],
            },
          ]
        : [],
      empty: lot.claim ? undefined : "이 로트와 관련된 시정·예방 조치가 없습니다.",
    },
    {
      id: "output",
      stage: "summary",
      title: "생산 실적",
      kind: "실적",
      plain: "이 로트를 몇 개 만들었는지 정리한 숫자입니다. '수율'은 만들 수 있었던 양 가운데 실제로 만든 비율입니다.",
      why: "수율이 평소보다 눈에 띄게 낮거나 높으면 이유를 묻습니다.",
      meta: [
        ["완제품 로트", lot.lot],
        ["제조일", lot.madeOn],
      ],
      tables: [
        {
          columns: ["항목", "수량"],
          rows: [
            ["벌크 제조량", `${num(lot.bulkKg)} kg`],
            ["이론 생산량", `${num(theory)} 개`],
            ["실제 생산량", `${num(lot.units)} 개`],
            ["수율", `${num(yieldPct, 1)} % (기준 95% 이상 · 적합)`],
            ["출고", `${num(lot.units - 24)} 개`],
            ["보관용 검체", "24 개"],
          ],
        },
      ],
    },
    {
      id: "bom",
      stage: "summary",
      title: "원료 목록",
      kind: "실적",
      plain: "이 제품에 들어가는 원료 전체와 비율입니다.",
      why: "신고한 처방과 실제로 넣은 원료가 같은지를 봅니다.",
      meta: [
        ["제품", p.name],
        ["처방 번호", `F-${p.id.toUpperCase()}-03`],
      ],
      tables: [
        {
          columns: ["원료", "비율", "이 로트 사용량", "원료 로트"],
          rows: p.ingredients.map((i) => [i.name, `${num(i.pct, 1)} %`, `${num(used(i), 2)} kg`, rawLot(i)]),
        },
      ],
    },
  ];

  return records;
}

export interface ScriptLine {
  speaker: "감사관" | "우리";
  text: string;
  /** 이 발화에서 뽑아낸 요청: [기록 id, 요청 이름] */
  requests?: [string, string][];
  /** 앞 발화가 끝난 뒤 이 발화가 시작되기까지의 시간(ms) */
  gap: number;
}

/** 감사 당일 감사관이 말하는 내용을 흉내 낸 대본입니다. 실제 음성 인식은 하지 않습니다. */
export function buildScript(lot: Lot): ScriptLine[] {
  const p = getProduct(lot.productId);
  return [
    {
      speaker: "감사관",
      text: `오늘은 ${p.name}, 로트 ${lot.lot} 기록을 보겠습니다. 먼저 칭량 지시서 봅시다.`,
      requests: [["weigh", "칭량 지시서"]],
      gap: 900,
    },
    {
      speaker: "감사관",
      text: "여기 들어간 원료 성적서 갖고 와 보세요. 글리세린 것부터요.",
      requests: [["raw-coa", "원료 시험 성적서"]],
      gap: 5200,
    },
    {
      speaker: "감사관",
      text: "원료 입고 기록도 같이 주세요. 입고량이랑 사용량을 맞춰 볼게요.",
      requests: [["raw-in", "원료 입고 기록"]],
      gap: 1300,
    },
    {
      speaker: "우리",
      text: "네, 바로 보여 드리겠습니다.",
      gap: 900,
    },
    {
      speaker: "감사관",
      text: "벌크 제조 기록서도요. 공정 조건 좀 보겠습니다.",
      requests: [["bulk-mfg", "제조 지시·기록서"]],
      gap: 4800,
    },
    {
      speaker: "감사관",
      text: "이 로트 클레임 있었습니까? 있으면 그때 조치한 것까지 보여 주세요.",
      requests: [
        ["claim", "클레임 접수 기록"],
        ["capa", "시정·예방 조치 기록"],
      ],
      gap: 5600,
    },
    {
      speaker: "감사관",
      text: "일탈 보고서도 같이 확인하겠습니다.",
      requests: [["deviation", "일탈 보고서"]],
      gap: 1500,
    },
    {
      speaker: "감사관",
      text: "완제품 성적서하고 생산 실적 봅시다. 수율 확인할게요.",
      requests: [
        ["fin-coa", "완제품 시험 성적서"],
        ["output", "생산 실적"],
      ],
      gap: 6000,
    },
    {
      speaker: "감사관",
      text: "포장 기록에서 라벨 수량도 확인하겠습니다.",
      requests: [["fill", "충전·포장 기록서"]],
      gap: 4200,
    },
    {
      speaker: "감사관",
      text: "네, 이 로트는 여기까지 보겠습니다. 수고하셨습니다.",
      gap: 5000,
    },
  ];
}

export const AUDITORS = [
  {
    id: "mfds",
    label: "식약처",
    desc: "식품의약품안전처에서 나옵니다. 식약처는 '감사'라고 하지 않고 '감시'라고 부릅니다. 같은 것이라고 알면 됩니다.",
  },
  {
    id: "brand",
    label: "브랜드사",
    desc: "우리에게 제품 생산을 맡긴 고객사에서 나옵니다. 자기 제품이 제대로 만들어지는지 확인하러 옵니다.",
  },
] as const;

export const AUDIT_KINDS = [
  { id: "regular", label: "정기", desc: "미리 일정을 알려 주고 옵니다." },
  { id: "spot", label: "수시", desc: "연락 없이 올 수도 있습니다." },
  { id: "special", label: "특별", desc: "클레임 같은 문제가 생겼을 때 나옵니다." },
] as const;

export type AuditorId = (typeof AUDITORS)[number]["id"];
export type AuditKindId = (typeof AUDIT_KINDS)[number]["id"];
