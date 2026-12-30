export type Field = {
  label: string;
  start: string;
  target: string;
};

export type PreviewNode =
  | { text: string; tone?: "accent" | "muted" }
  | { field: string; children: PreviewNode[] };

export type Challenge = {
  id: string;
  title: string;
  goal: string;
  thinking: string;
  utilities: string;
  fields: Record<string, Field>;
  layout: PreviewNode;
};

const field = (label: string, target: string, start = ""): Field => ({ label, target, start });
export const textNode = (text: string, tone?: "accent" | "muted"): PreviewNode => ({ text, tone });
export const block = (field: string, ...children: PreviewNode[]): PreviewNode => ({ field, children });
const cards = (...names: string[]) => names.map((name) => block("item", textNode(name)));

export const stages: { title: string; description: string; challenges: Challenge[] }[] = [
  {
    title: "Flexbox の基本",
    description: "まずは要素を一方向に並べ、揃え方を決めましょう。",
    challenges: [
      {
        id: "flex-center", title: "横並びと中央揃え",
        goal: "３つのボックスを等間隔で横に並べ、エリアの中央に配置しましょう。",
        thinking: "横方向と縦方向の揃え方を別々に考えてみましょう。",
        utilities: "親に flex。横方向は justify-center、縦方向は items-center、間隔は gap-3。",
        fields: { root: field("コンテナ", "min-h-48 flex items-center justify-center gap-3", "min-h-48"), item: field("各ボックス（共通）", "rounded-lg") },
        layout: block("root", ...cards("A", "B", "C")),
      },
      {
        id: "flex-navbar", title: "左右に分けるナビバー",
        goal: "ロゴを左端に、リンクのグループを右端に置き、縦方向の中心を揃えましょう。",
        thinking: "リンク３つを１つのグループとみなすと、親の直下にはいくつ要素がありますか？",
        utilities: "外側は justify-between と items-center。リンクグループにも flex と gap を使えます。",
        fields: { root: field("ナビバー", "flex flex-wrap items-center justify-between gap-2"), links: field("リンクグループ", "flex flex-wrap gap-2") },
        layout: block("root", textNode("Studio", "accent"), block("links", textNode("作品"), textNode("紹介"), textNode("連絡"))),
      },
      {
        id: "flex-card", title: "カードの中身を配置する",
        goal: "カードの説明を上、ボタンを下に置き、ボタンだけ左に揃えましょう。",
        thinking: "今回は横向きではなく、上から下へ並ぶ軸を使います。",
        utilities: "flex-col と justify-between で上下に分け、ボタンの行に self-start を。",
        fields: { root: field("カード", "min-h-52 flex flex-col justify-between gap-4", "min-h-52"), body: field("テキストグループ", "grid gap-2"), action: field("ボタンの行", "self-start") },
        layout: block("root", block("body", textNode("週末の散歩", "accent"), textNode("いつもと違う道を歩いてみよう。", "muted")), block("action", textNode("コースを見る", "accent"))),
      },
    ],
  },
  {
    title: "Grid レイアウト",
    description: "列と行を使って、要素を格子状に配置しましょう。",
    challenges: [
      {
        id: "grid-gallery", title: "３カラムのギャラリー",
        goal: "６つの作品を、等幅の３列×２行に並べましょう。",
        thinking: "要素の数ではなく、親のグリッドの列数を指定しましょう。",
        utilities: "grid-cols-3 で等幅の３列を作ります。行と列の間隔は gap-3 で指定できます。",
        fields: { root: field("ギャラリー", "grid grid-cols-3 gap-3"), item: field("各作品（共通）", "min-h-20") },
        layout: block("root", ...cards("空", "海", "山", "森", "川", "月")),
      },
      {
        id: "grid-asymmetric", title: "幅の違う２カラム",
        goal: "グリッドを３列に分け、記事に２列分、補足に１列分を割り当てましょう。",
        thinking: "パネルは２つですが、幅の比率を２対１にするために３列のグリッドを使います。",
        utilities: "親に grid-cols-3、広く見せる記事に col-span-2 を指定します。",
        fields: { root: field("コンテナ", "grid grid-cols-3 gap-3"), main: field("記事", "col-span-2 min-h-36"), aside: field("補足", "min-h-36") },
        layout: block("root", block("main", textNode("メイン記事", "accent")), block("aside", textNode("補足", "muted"))),
      },
      {
        id: "grid-bento", title: "Bento グリッド",
        goal: "左に縦２マスの大きなパネル、右に小さなパネルを上下に２つ並べましょう。",
        thinking: "大きな要素だけに、行をまたぐルールを与えてみましょう。",
        utilities: "親は grid-cols-2 と auto-rows-[5rem]、大きなパネルは row-span-2。",
        fields: { root: field("コンテナ", "grid grid-cols-2 auto-rows-[5rem] gap-3"), featured: field("大きなパネル", "row-span-2"), item: field("小さなパネル（共通）", "min-h-0") },
        layout: block("root", block("featured", textNode("今月の特集", "accent")), ...cards("新着", "人気")),
      },
    ],
  },
  {
    title: "レスポンシブ & 余白設計",
    description: "幅に合わせて、列・余白・並ぶ方向を切り替える。",
    challenges: [
      {
        id: "responsive-grid", title: "１列から３列へ",
        goal: "モバイルでは１列、タブレットでは２列、PC 幅（1024px 以上）では３列にしましょう。",
        thinking: "狭い幅を出発点にし、広くなったときに変わる部分だけ上書きします。",
        utilities: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3。接頭辞はその幅以上で有効です。",
        fields: { root: field("カード一覧", "grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3"), item: field("各カード（共通）", "min-h-20") },
        layout: block("root", ...cards("手帳", "ペン", "ノート", "定規", "付箋", "はさみ")),
      },
      {
        id: "responsive-container", title: "読みやすい幅に収める",
        goal: "背景は全幅のまま、記事の幅には上限をつけて中央に配置し、画面の端に余白を残しましょう。",
        thinking: "背景を持つ外枠と、テキストを載せる内枠の役割を分けましょう。",
        utilities: "内側の幅を max-w-md で制限し、mx-auto で中央へ。外側に px-4 md:px-8。",
        fields: { root: field("外枠", "px-4 py-8 md:px-8"), article: field("記事の枠", "mx-auto max-w-md space-y-3 p-5") },
        layout: block("root", block("article", textNode("余白のある日記", "accent"), textNode("朝の光が差し込む窓辺で、今日の予定をゆっくりと書き出す。広い画面でも、一行が長すぎないようにしてみよう。", "muted"))),
      },
      {
        id: "responsive-direction", title: "縦並びから横並びへ",
        goal: "狭い幅ではイメージの下に説明を置き、768px 以上では左右に並べましょう。",
        thinking: "別の要素を用意せず、親の並ぶ方向だけを幅に応じて変えます。",
        utilities: "flex flex-col md:flex-row で向きを切り替えます。横に並べるときは md:w-2/5 と flex-1 で幅を配分できます。",
        fields: { root: field("コンテナ", "flex flex-col gap-3 md:flex-row"), media: field("イメージ枠", "min-h-28 md:w-2/5"), body: field("説明枠", "flex-1 space-y-2") },
        layout: block("root", block("media", textNode("イメージ", "accent")), block("body", textNode("旅の記録", "accent"), textNode("写真と短い説明を並べるレイアウト。", "muted"))),
      },
    ],
  },
  {
    title: "実戦ページレイアウト",
    description: "よくあるページを、いくつかの小さな配置に分けて組む。",
    challenges: [
      {
        id: "page-dashboard", title: "ダッシュボード",
        goal: "モバイルではメニューを上に、広い画面では固定幅のサイドバーを左に配置し、メインに残りの幅を使いましょう。",
        thinking: "ページ全体の配置と、メイン内のカードの配置を別々に考えます。",
        utilities: "外側は md:flex-row。サイドバーに md:w-40 shrink-0、メインに min-w-0 flex-1。",
        fields: { root: field("ページ", "flex flex-col gap-3 md:flex-row"), nav: field("サイドバー", "grid content-start gap-2 md:w-40 md:shrink-0"), main: field("メイン", "min-w-0 flex-1 space-y-3"), stats: field("指標カード一覧", "grid gap-3 sm:grid-cols-2"), item: field("各カード（共通）", "min-h-24") },
        layout: block("root", block("nav", textNode("管理画面", "accent"), textNode("概要"), textNode("分析")), block("main", textNode("今日の指標", "accent"), block("stats", ...cards("訪問者 128", "注文 24")))),
      },
      {
        id: "page-hero", title: "ヒーローセクション",
        goal: "見出し・説明・ボタンを１つのまとまりにし、広い画面ではイメージと左右に並べて縦の中心を揃えましょう。",
        thinking: "テキストの中の縦の間隔と、左右の列の間隔を分けて調整しましょう。",
        utilities: "親に items-center md:grid-cols-2、テキストのまとまりに space-y-3。",
        fields: { root: field("ヒーロー全体", "grid items-center gap-4 py-8 md:grid-cols-2"), copy: field("テキストとボタン", "space-y-3"), media: field("イメージ枠", "min-h-40 md:min-h-56") },
        layout: block("root", block("copy", textNode("つくる人のための場所", "accent"), textNode("新しいアイデアを、まず形にしてみよう。", "muted"), textNode("はじめる", "accent")), block("media", textNode("イメージ"))),
      },
      {
        id: "page-pricing", title: "料金プランの比較",
        goal: "広い画面では３つのプランを等幅で並べ、説明の長さが違ってもボタンをカードの下部に揃えましょう。",
        thinking: "グリッドでカードの幅を揃え、各カードの余白を使ってボタンを下に押し下げます。",
        utilities: "外側は md:grid-cols-3、カードは flex flex-col、ボタン行は mt-auto。",
        fields: { root: field("比較表", "grid gap-3 md:grid-cols-3"), plan: field("各プラン（共通）", "flex flex-col gap-2"), action: field("各ボタン行（共通）", "mt-auto") },
        layout: block("root", ...[
          ["Free", "¥0", "まずは試したい方に。"],
          ["Plus", "¥980", "個人のプロジェクトをもっと育てたい方に。テンプレートも使えます。"],
          ["Team", "¥2,980", "チームで制作・共有。"],
        ].map(([name, price, description]) => block("plan", textNode(name, "accent"), textNode(price), textNode(description, "muted"), block("action", textNode("選ぶ", "accent"))))),
      },
    ],
  },
];

export const challenges = stages.flatMap((stage) => stage.challenges);
