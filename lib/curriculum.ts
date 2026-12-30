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
  checks: string[];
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
        utilities: "親を Flexbox にしたら、主軸と交差軸を揃えるクラスを別々に探しましょう。ボックス同士の隙間はどの要素が決めますか？",
        checks: ["３つのボックスが１行に並んでいる。", "ボックスのグループがコンテナの左右・上下の中央にある。", "隣り合うボックスの間隔が均等になっている。"],
        fields: { root: field("コンテナ", "min-h-48 flex items-center justify-center gap-3", "min-h-48"), item: field("各ボックス（共通）", "rounded-lg") },
        layout: block("root", ...cards("A", "B", "C")),
      },
      {
        id: "flex-navbar", title: "左右に分けるナビバー",
        goal: "ロゴを左端に、リンクのグループを右端に置き、縦方向の中心を揃えましょう。",
        thinking: "リンク３つを１つのグループとみなすと、親の直下にはいくつ要素がありますか？",
        utilities: "外側では余った横幅の配り方と縦方向の揃え方を考えましょう。リンク同士を並べるルールはグループ側に置けます。",
        checks: ["ロゴは左端、３つのリンクのグループは右端に寄っている。", "ロゴとリンクグループの縦方向の中心が揃っている。"],
        fields: { root: field("ナビバー", "flex flex-wrap items-center justify-between gap-2"), links: field("リンクグループ", "flex flex-wrap gap-2") },
        layout: block("root", textNode("Studio", "accent"), block("links", textNode("作品"), textNode("紹介"), textNode("連絡"))),
      },
      {
        id: "flex-card", title: "カードの中身を配置する",
        goal: "カードの説明を上、ボタンを下に置き、ボタンだけ左に揃えましょう。",
        thinking: "今回は横向きではなく、上から下へ並ぶ軸を使います。",
        utilities: "親の主軸を縦に変えたら、余った高さの配り方を考えましょう。ボタンの行だけを揃えるには、親と子のどちらを調整しますか？",
        checks: ["説明はカードの上、ボタンはカードの下にある。", "ボタンの行だけが左に寄り、カード幅いっぱいに伸びていない。"],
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
        utilities: "Grid の列数を決めるクラスを親に置くと、子は空いているマスに順番に入ります。まず列数だけを変えて観察しましょう。",
        checks: ["６つの作品が３列×２行に並んでいる。", "３列の幅が揃っている。"],
        fields: { root: field("ギャラリー", "grid grid-cols-3 gap-3"), item: field("各作品（共通）", "min-h-20") },
        layout: block("root", ...cards("空", "海", "山", "森", "川", "月")),
      },
      {
        id: "grid-asymmetric", title: "幅の違う２カラム",
        goal: "グリッドを３列に分け、記事に２列分、補足に１列分を割り当てましょう。",
        thinking: "パネルは２つですが、幅の比率を２対１にするために３列のグリッドを使います。",
        utilities: "親の列数と、子がまたぐ列数は別々に指定できます。列をまたぐ指定を記事だけに試してみましょう。",
        checks: ["記事と補足が同じ行に並んでいる。", "３列分のうち、左の記事は２列分、右の補足は１列分を使っている。"],
        fields: { root: field("コンテナ", "grid grid-cols-3 gap-3"), main: field("記事", "col-span-2 min-h-36"), aside: field("補足", "min-h-36") },
        layout: block("root", block("main", textNode("メイン記事", "accent")), block("aside", textNode("補足", "muted"))),
      },
      {
        id: "grid-bento", title: "Bento グリッド",
        goal: "左に縦２マスの大きなパネル、右に小さなパネルを上下に２つ並べましょう。",
        thinking: "大きな要素だけに、行をまたぐルールを与えてみましょう。",
        utilities: "親で列と行の土台を作り、大きなパネルだけに行をまたぐ指定を試しましょう。暗黙にできる行の高さも調べてみましょう。",
        checks: ["左の大きなパネルが縦に２行分を占めている。", "右の小さなパネルが１つずつ上下に並んでいる。"],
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
        utilities: "Grid の列数を切り替えるクラスと、幅の下限を表すレスポンシブ接頭辞を組み合わせましょう。狭い幅の指定には接頭辞が要りますか？",
        checks: ["モバイル幅（375px）では１列になっている。", "タブレット幅（768px）では２列になっている。", "PC 幅（1024px）では３列になっている。"],
        fields: { root: field("カード一覧", "grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3"), item: field("各カード（共通）", "min-h-20") },
        layout: block("root", ...cards("手帳", "ペン", "ノート", "定規", "付箋", "はさみ")),
      },
      {
        id: "responsive-container", title: "読みやすい幅に収める",
        goal: "背景は全幅のまま、記事の幅には上限をつけて中央に配置し、画面の端に余白を残しましょう。",
        thinking: "背景を持つ外枠と、テキストを載せる内枠の役割を分けましょう。",
        utilities: "記事の最大幅、記事の左右に余った幅、外枠の内側の余白は別の役割です。それぞれをどの要素で調整するか考えましょう。",
        checks: ["背景は記事と一緒に狭くならず、プレビュー全体に広がっている。", "広い幅では記事の幅が抑えられ、左右の余白が等しい。", "モバイル幅でも記事が画面の端に接していない。"],
        fields: { root: field("外枠", "px-4 py-8 md:px-8"), article: field("記事の枠", "mx-auto max-w-md space-y-3 p-5") },
        layout: block("root", block("article", textNode("余白のある日記", "accent"), textNode("朝の光が差し込む窓辺で、今日の予定をゆっくりと書き出す。広い画面でも、一行が長すぎないようにしてみよう。", "muted"))),
      },
      {
        id: "responsive-direction", title: "縦並びから横並びへ",
        goal: "狭い幅ではイメージの下に説明を置き、768px 以上では左右に並べましょう。",
        thinking: "別の要素を用意せず、親の並ぶ方向だけを幅に応じて変えます。",
        utilities: "Flexbox の方向を切り替えるクラスに、必要な幅から効く接頭辞を付けましょう。横並びにした後で、残りの幅をどちらに渡すか考えます。",
        checks: ["モバイル幅では説明がイメージの下にある。", "768px 以上では左にイメージ、右に説明が並んでいる。"],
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
        utilities: "まず広い幅だけで外側の並ぶ方向を変えましょう。サイドバーを縮ませない指定と、メインが空き幅を使う指定は別々に考えます。",
        checks: ["モバイル幅ではメニューがメインの上にある。", "768px 以上ではメニューが左、メインが右に並んでいる。", "広い幅を変えてもサイドバーの幅は一定で、メインが残りの幅を使っている。"],
        fields: { root: field("ページ", "flex flex-col gap-3 md:flex-row"), nav: field("サイドバー", "grid content-start gap-2 md:w-40 md:shrink-0"), main: field("メイン", "min-w-0 flex-1 space-y-3"), stats: field("指標カード一覧", "grid gap-3 sm:grid-cols-2"), item: field("各カード（共通）", "min-h-24") },
        layout: block("root", block("nav", textNode("管理画面", "accent"), textNode("概要"), textNode("分析")), block("main", textNode("今日の指標", "accent"), block("stats", ...cards("訪問者 128", "注文 24")))),
      },
      {
        id: "page-hero", title: "ヒーローセクション",
        goal: "見出し・説明・ボタンを１つのまとまりにし、広い画面ではイメージと左右に並べて縦の中心を揃えましょう。",
        thinking: "テキストの中の縦の間隔と、左右の列の間隔を分けて調整しましょう。",
        utilities: "広い幅で列数を変える指定と、列同士の縦方向の揃え方を分けて試しましょう。見出し・説明・ボタンの間隔は内側で調整できます。",
        checks: ["見出し・説明・ボタンが１つのまとまりになっている。", "広い幅ではテキストのまとまりとイメージが左右に並んでいる。", "左右のまとまりの縦方向の中心が揃っている。"],
        fields: { root: field("ヒーロー全体", "grid items-center gap-4 py-8 md:grid-cols-2"), copy: field("テキストとボタン", "space-y-3"), media: field("イメージ枠", "min-h-40 md:min-h-56") },
        layout: block("root", block("copy", textNode("つくる人のための場所", "accent"), textNode("新しいアイデアを、まず形にしてみよう。", "muted"), textNode("はじめる", "accent")), block("media", textNode("イメージ"))),
      },
      {
        id: "page-pricing", title: "料金プランの比較",
        goal: "広い画面では３つのプランを等幅で並べ、説明の長さが違ってもボタンをカードの下部に揃えましょう。",
        thinking: "グリッドでカードの幅を揃え、各カードの余白を使ってボタンを下に押し下げます。",
        utilities: "外側で等幅の列を作ったら、カードの内側は縦方向に考えましょう。余った高さをボタンの上に集める方法を探します。",
        checks: ["広い幅で３つのプランが等幅で横に並んでいる。", "説明の長さが違っても、３つのボタンがカードの下部の同じ高さに揃っている。"],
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
