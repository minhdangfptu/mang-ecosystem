export interface DemoCard {
  id: string;
  term: string;
  reading: string;
  hanViet: string;
  meaning: string;
  type: "Kanji" | "Từ vựng" | "Ngữ pháp";
  exampleJp: string;
  exampleVi: string;
  note: string;
}

export const DEMO_FLASHCARDS: DemoCard[] = [
  {
    id: "seki",
    term: "席",
    reading: "セキ / せき",
    hanViet: "TỊCH",
    meaning: "Chỗ ngồi, ghế ngồi",
    type: "Kanji",
    exampleJp: "こちらの席へどうぞ。",
    exampleVi: "Xin mời ngồi vào chỗ này.",
    note: "Bộ: 广 NGHIỄM, 廿 NHẬP, 巾 CÂN. Mẹo: Dưới mái nhà 广 có 20 廿 cái ghế 席 trải vải 巾.",
  },
  {
    id: "yoyaku",
    term: "予約",
    reading: "よやく",
    hanViet: "DỰ ƯỚC",
    meaning: "Đặt trước (vé, phòng, bàn)",
    type: "Từ vựng",
    exampleJp: "レストランの席を予約しました。",
    exampleVi: "Tôi đã đặt trước bàn ở nhà hàng.",
    note: "Thường đi với を する: 予約をする (đặt chỗ trước).",
  },
  {
    id: "eki",
    term: "駅",
    reading: "エキ / えき",
    hanViet: "DỊCH",
    meaning: "Nhà ga, trạm tàu",
    type: "Kanji",
    exampleJp: "次の駅で降ります。",
    exampleVi: "Tôi sẽ xuống ở ga tiếp theo.",
    note: "Bộ: 馬 MÃ (con ngựa). Mẹo: Nơi dừng chân đổi ngựa thời xưa chính là nhà ga.",
  },
  {
    id: "temo-ii",
    term: "〜てもいいです",
    reading: "〜てもいいです",
    hanViet: "NGỮ PHÁP N5",
    meaning: "Được phép làm gì (~cũng được)",
    type: "Ngữ pháp",
    exampleJp: "ここに座ってもいいですか。",
    exampleVi: "Tôi ngồi ở đây có được không?",
    note: "Cấu trúc: Động từ thể て + もいいです (dùng khi xin phép lịch sự).",
  },
];

export interface DemoQuizQuestion {
  id: string;
  term: string;
  reading: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const DEMO_QUIZ_QUESTIONS: DemoQuizQuestion[] = [
  {
    id: "q1",
    term: "出席",
    reading: "しゅっせき",
    prompt: "Nghĩa đúng của từ vựng này là gì?",
    options: ["Nghỉ học, vắng mặt", "Có mặt, tham dự", "Đặt trước chỗ ngồi", "Rời khỏi phòng"],
    correctIndex: 1,
    explanation: "出 (xuất - ra) + 席 (tịch - chỗ ngồi) = ra ngồi vào chỗ → Có mặt, tham dự.",
  },
  {
    id: "q2",
    term: "予約",
    reading: "よやく",
    prompt: "Chọn nghĩa tiếng Việt phù hợp:",
    options: ["Đặt trước", "Thanh toán", "Hủy lịch", "Xác nhận"],
    correctIndex: 0,
    explanation: "予約 (DỰ ƯỚC) dùng cho việc đặt trước nhà hàng, khách sạn, vé tàu.",
  },
  {
    id: "q3",
    term: "覚える",
    reading: "おぼえる",
    prompt: "Từ này mang ý nghĩa gì?",
    options: ["Quên mất", "Giải thích", "Ghi nhớ, thuộc lòng", "Luyện viết"],
    correctIndex: 2,
    explanation: "Mẹo nhớ: 覚える là hành động ghi nhớ từ vựng vào trí nhớ dài hạn mỗi ngày.",
  },
];

export interface MatchPair {
  id: string;
  jp: string;
  reading: string;
  vi: string;
}

export const DEMO_MATCH_PAIRS: MatchPair[] = [
  { id: "m1", jp: "席", reading: "せき", vi: "Chỗ ngồi" },
  { id: "m2", jp: "駅", reading: "えき", vi: "Nhà ga" },
  { id: "m3", jp: "予約", reading: "よやく", vi: "Đặt trước" },
];
