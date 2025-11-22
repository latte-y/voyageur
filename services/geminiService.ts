import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Destination } from "../types";

// Define the schema for structured JSON output
const destinationSchema: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      name: { type: Type.STRING, description: "観光地や都市の名前（日本語）" },
      location: { type: Type.STRING, description: "国名または地域名（日本語）" },
      description: { type: Type.STRING, description: "ワクワクするような魅力的な説明文（日本語、150文字程度）。雑誌のリード文のような、情緒的で誘うようなトーン。" },
      tags: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "その場所の楽しさや雰囲気を表す形容詞や単語3つ（日本語、例：「レトロ」「絶品グルメ」「フォトジェニック」）"
      },
      highlights: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "そこで体験すべき3つの具体的なこと（日本語、例：「朝霧に包まれる湖畔を散歩」「路地裏の隠れ家バーでジャズを聴く」）"
      },
      localFood: { type: Type.STRING, description: "絶対に食べるべき現地グルメとその魅力（日本語）" },
      imageKeyword: { type: Type.STRING, description: "画像の検索用キーワード（英語、具体的な場所や風景）" },
      priceLevel: { type: Type.STRING, enum: ["Budget", "Standard", "Luxury"] }
    },
    required: ["name", "location", "description", "tags", "highlights", "localFood", "imageKeyword", "priceLevel"],
  },
};

export const fetchDestinations = async (query: string): Promise<Destination[]> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key not found. Returning mock data.");
    return getMockDestinations();
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = query 
      ? `ユーザーの今の気分: 「${query}」\nこの気分に寄り添い、魂が震えるような旅先を4つ提案してください。単なる観光案内ではなく、「そこに行けばどんな素敵な物語が待っているか」を語るトラベルライターのような視点で。`
      : `「一生に一度は見てみたい絶景」や「心が洗われるような静寂」をテーマに、おすすめの旅行先を4つ提案してください。まだあまり知られていない隠れた名所を含めてください。`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: destinationSchema,
        systemInstruction: "あなたは「Voyageur」という高級トラベルマガジンの編集者です。読者が記事を読んだ瞬間に航空券を予約したくなるような、詩的で美しい日本語を使ってください。"
      }
    });

    const rawData = JSON.parse(response.text || "[]");

    // Transform to match our internal interface
    return rawData.map((item: any, index: number) => ({
      id: `dest-${index}-${Date.now()}`,
      name: item.name,
      location: item.location,
      description: item.description,
      tags: item.tags,
      highlights: item.highlights || ["街歩きを楽しむ", "絶景スポットで撮影", "カフェで一休み"],
      localFood: item.localFood || "現地の伝統料理",
      imageUrl: `https://picsum.photos/seed/${item.imageKeyword}/800/600`, // Dynamic placeholder
      priceLevel: item.priceLevel
    }));

  } catch (error) {
    console.error("Gemini API Error:", error);
    return getMockDestinations();
  }
};

// Fallback data in case of API failure or no key
const getMockDestinations = (): Destination[] => [
  {
    id: '1',
    name: "嵐山の竹林",
    location: "京都, 日本",
    description: "早朝、静寂に包まれた竹林の小径を歩く。風に揺れる笹の音と、木漏れ日の美しさは筆舌に尽くしがたい体験です。日常の喧騒を離れ、心静かな時間を。",
    tags: ["癒やし", "フォトジェニック", "歴史散策"],
    highlights: [
      "早朝の人混みのない時間帯に竹林を散策",
      "天龍寺の庭園で四季折々の景色を愛でる",
      "渡月橋から夕暮れの山々を眺める"
    ],
    localFood: "湯葉料理と抹茶スイーツ。特に作りたての本わらび餅は絶品です。",
    imageUrl: "https://picsum.photos/seed/kyoto/800/600",
    priceLevel: "Standard"
  },
  {
    id: '2',
    name: "コッツウォルズ",
    location: "イギリス",
    description: "はちみつ色の石造りの家が並ぶ、絵本のような村々。時間がゆっくりと流れるこの場所で、アンティークショップを巡る夢のような休日を過ごしませんか。",
    tags: ["メルヘン", "のんびり", "女子旅"],
    highlights: [
      "バイブリーのアーリントン・ロウを散歩",
      "アンティークマーケットで宝物探し",
      "マナーハウスでの本格的なアフタヌーンティー"
    ],
    localFood: "スコーンとクロテッドクリームたっぷりのクリームティー。",
    imageUrl: "https://picsum.photos/seed/cotswolds/800/600",
    priceLevel: "Luxury"
  },
  {
    id: '3',
    name: "サントリーニ島",
    location: "ギリシャ",
    description: "エーゲ海の深い青と、断崖絶壁に建つ白い街並みのコントラスト。世界一美しいと言われるイアの夕日を眺めながら、ロマンチックなひとときを。",
    tags: ["絶景", "リゾート", "ロマンチック"],
    highlights: [
      "イアの古城から眺める世界一の夕日",
      "火山島を巡るボートツアー",
      "白と青の迷路のような路地裏散策"
    ],
    localFood: "新鮮なシーフードと、地元産の白ワイン。",
    imageUrl: "https://picsum.photos/seed/santorini/800/600",
    priceLevel: "Luxury"
  },
  {
    id: '4',
    name: "九份",
    location: "台湾",
    description: "赤い提灯が連なるノスタルジックな坂の街。夕暮れと共に灯りがともれば、そこは映画の世界。茶藝館で香り高い台湾茶を味わいながら、海を眺める至福の時間。",
    tags: ["ノスタルジー", "グルメ", "夜景"],
    highlights: [
      "阿妹茶酒館でお茶を楽しむ",
      "豎崎路の石段で記念撮影",
      "夜市のような活気ある商店街での食べ歩き"
    ],
    localFood: "タロイモ団子（芋圓）のもちもちスイーツ。",
    imageUrl: "https://picsum.photos/seed/jiufen/800/600",
    priceLevel: "Budget"
  }
];