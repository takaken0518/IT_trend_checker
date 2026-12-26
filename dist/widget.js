// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-27 03:43:03 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"Self-evolving Company - 企業の再帰的自己改善｜福島良典 | LayerX","url":"https://note.com/fukkyy/n/n23f67018410f","source":"Hatena","published_at":"2026-12-26 08:22","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2027年は「企業の再帰的自己改善」が加速する年になる","summary":"LayerXの福島良典氏が、2027年の技術トレンドとして「企業の再帰的自己改善（RSI）」を予測。AIがAIを改良するサイクルが加速し、企業活動においても仕事の実行と改善の両方をAIが担う時代が到来すると説く。\n\nモデルの自己進化、エージェントスウォーム、計算資源のMOAT化など8つの予測を提示。AIの進化速度が劇的に向上する中で、デジタル空間だけでなく現実世界の検証をエージェントネイティブに整えることが、今後のビジネスにおける主戦場になると指摘している。","importance":10},{"title":"SHA-256(鍵 || メッセージ) が MAC にならない理由：長さ拡張攻撃を Python で再現し、HMAC で防げることを確かめる","url":"https://zenn.dev/ukabit/articles/6cc8fbec82ea7d","source":"Zenn","published_at":"2026-12-27 00:12","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"SHA-256の長さ拡張攻撃の仕組みとHMACによる防御","summary":"SHA-256(鍵 || メッセージ)という単純な構成は、ハッシュ関数の内部状態を悪用する「長さ拡張攻撃」に対して脆弱であり、MACとして使用すべきではありません。攻撃者は鍵を知らなくても、既存のハッシュ値からメッセージを改ざん・追加可能です。\n\nこれを防ぐには、ハッシュ関数を2回適用するHMACや、SHA-3ベースのKMACを使用する必要があります。本記事ではPythonによる攻撃の再現コードを通じて、なぜHMACが安全なのか、またハッシュ関数の切り詰めだけでは不十分なケースがあることを解説しています。","importance":8},{"title":"Rustで代入した変数が使えなくなるのはなぜ? GCの困りごとから考える","url":"https://zenn.dev/sasakiry/articles/gc-to-rust-ownership","source":"Zenn","published_at":"2026-12-27 01:21","genre":"web","genre_label":"Web開発・言語","headline":"Rustの所有権とGC言語のメモリ管理の違いを徹底解説","summary":"GoなどのGC言語と異なり、Rustで変数を代入すると元の変数が使えなくなるのは、メモリの解放タイミングをコンパイル時に決定する所有権システムによるものです。GC言語は実行時に参照カウントやマーク＆スイープでメモリを管理しますが、循環参照やStop-the-worldによる停止時間が課題となります。\n\nRustはこれらの実行時コストを排除し、安全かつ効率的なメモリ管理を実現しています。本記事では、各言語のメモリ管理方式の弱点と、Rustがなぜ現在の所有権モデルを採用しているのかを技術的に深く掘り下げています。","importance":7},{"title":"ローマ教皇レオ14世がクリスマスのメッセージ、AI巡り「目を覚ます」必要性訴え","url":"https://www.cnn.co.jp/world/35257046.html","source":"Hatena","published_at":"2026-12-26 09:38","genre":"other","genre_label":"総合・その他IT","headline":"ローマ教皇がAIの武装解除と倫理的制約の必要性を訴える","summary":"ローマ教皇レオ14世はクリスマスのメッセージで、急速な技術進歩に伴うAIのリスクや権力の乱用に警鐘を鳴らした。教皇はAIの「武装解除」や、戦争における利用への厳格な倫理的制約を求めている。\n\n教皇は国際法の尊重を重視しており、AI規制に反対するトランプ米大統領との対立も浮き彫りとなっている。技術の進歩と国際人道法の遵守という矛盾する課題に対し、世界的な良心の目覚めが必要であると強調した。","importance":6},{"title":"macOSアプリの年齢確認対応、Declared Age Rangeを実機で試してわかったこと","url":"https://zenn.dev/kyome/articles/cf1105e122d9ee","source":"Zenn","published_at":"2026-12-27 02:09","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"macOSアプリの年齢確認対応：Declared Age Rangeの実装と注意点","summary":"カリフォルニア州の法律施行に伴い、macOSアプリで利用者の年齢区分をOSに要求する「Declared Age Range」の実装が求められています。実機検証の結果、SwiftUIの環境変数を利用した実装が推奨され、独自のフラグ管理は不要であることが判明しました。\n\nDeveloper ID配布アプリでは専用のプロビジョニングプロファイルが必要であり、CI環境のXcodeバージョン管理にも注意が必要です。OSに判断を任せる設計にすることで、実装コストを最小限に抑えつつ、将来的な法規制の変化にも柔軟に対応できる構成が可能です。","importance":6},{"title":"AI 時代のソフトウェアエンジニアの生き方と学び方","url":"https://zenn.dev/knowledgework/articles/5ac6eb1e8ad4b2","source":"Hatena","published_at":"2026-12-25 23:47","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代にソフトウェアエンジニアが磨くべき「主体性」と「狂気」","summary":"AIがコードを書く時代において、エンジニアの価値は「コードを書くこと」から「AIとの対話」や「主体的な判断」へとシフトしている。思考を外部化しすぎると主体性を失うため、基礎知識や論理力を維持し続けることが不可欠である。\n\nAIを「頭の良い友人」と見なし、対等に議論するための知識や、自分にしか言えない経験の蓄積、そして「どうしてもやりたい」という狂気こそが、AI時代にエンジニアが持つべき独自の価値であると結論づけている。","importance":9},{"title":"Claude レビューで「指摘なし」の 93% に、実際には指摘があった話","url":"https://zenn.dev/beyond/articles/0e6cf192db31a0","source":"Zenn","published_at":"2026-12-27 01:52","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeのレビューで「指摘なし」と誤認される原因と対策","summary":"Claude Codeの`/code-review`機能において、最新モデルではデフォルトで軽微な指摘や既存バグが非表示になる仕様変更が行われています。これにより、実際にはバグが存在しても「No important findings」と報告されるケースが発生しています。\n\n自動化フローでレビューを回している場合、この仕様変更により重大なバグが見逃されるリスクがあります。対策として、既存バグも確認したい場合はオプションを明示的に付与することや、終了条件を「指摘なし」ではなく「重要度が高い指摘が0件」と定義し直すことが推奨されます。","importance":8},{"title":"「ブラありとブラなし」生成AIに「おっぱいの物理演算したい」と質問したら「実測」を求められたので、本格的に解析した人の投稿が興味深い","url":"https://togetter.com/li/2789920","source":"Hatena","published_at":"2026-12-26 16:19","genre":"other","genre_label":"総合・その他IT","headline":"生成AIに「おっぱいの物理演算」を依頼した結果、本格的なFEM解析へ","summary":"生成AI（Opus5.6）に対して「おっぱいの物理演算」という一見ネタのような質問を投げかけたところ、AIが真面目にFEM（有限要素法）解析を提案し、最終的に実測値との比較やブラジャーの有無による揺れの違いまで解析してしまったという興味深い事例です。\n\n単なるジョークで終わらせず、境界条件の設定やモデル化の妥当性検証といった工学的なアプローチをAIと共に行う過程が記録されています。日本のものづくりにおける「無駄な本気さ」を体現したようなこの試みは、AIをいかにして専門的なシミュレーションに活用できるかという可能性を示唆しています。","importance":4},{"title":"WordPress風と業務アプリ風のハニーポットで、AIの攻撃を見分けようとした話","url":"https://zenn.dev/gumilian/articles/6208f01e20fcf3","source":"Zenn","published_at":"2026-12-26 22:02","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AI攻撃基盤（AOF）を検知するためのハニーポット運用","summary":"AIエージェントが自動で攻撃を行う「AOF（Agentic Offensive Framework）」の脅威に対し、個人サーバーでの検知手法を検証しました。WordPressや業務用アプリを模したハニーポットを運用し、約232万件のログを分析しています。\n\n単純な回数制限では検知が難しく、応答内容を即座に次の攻撃に利用するAI特有の動きに着目した検知案を提示します。現時点ではAOFの実物と断定できる攻撃は未確認ですが、AIエージェントの通信パターンを分析し、防御側が取るべき対策を考察しています。","importance":8},{"title":"継続・限定継続・エフェクトを備えた言語のtree-walkingインタプリタをRustで作る","url":"https://zenn.dev/todesking/articles/14085748d850d5","source":"Zenn","published_at":"2026-12-26 15:58","genre":"web","genre_label":"Web開発・言語","headline":"Rustで継続・限定継続・エフェクトを備えた言語インタプリタを実装","summary":"言語実装Advent Calendar 2026の記事で、継続や代数的エフェクトといった高度な制御機構を持つ言語のtree-walkingインタプリタをRustで実装する手法を解説しています。\n\n通常、継続を扱うには抽象機械やVMが必要ですが、著者はコルーチンをclone可能にする手法を用いることで、構文木を直接評価するeval()の形式を維持したまま実装を実現しました。diapauseクレートを活用し、コールスタックをデータとして表現することで、マルチショット継続を可能にする技術的アプローチは、言語処理系開発者にとって非常に興味深い内容です。","importance":7},{"title":"Meta Muse Gadgets｜ESP32やRaspberry PiでAIエージェント用デバイスを自作できるオープンソースSDK - TALPKEYBOARD BLOG","url":"https://www.talpkeyboard.com/entry/meta-muse-gadgets-open-source-esp32-raspberry-pi-ai","source":"Hatena","published_at":"2026-12-26 12:39","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"MetaのAIエージェント「Muse」用デバイスを自作できるSDK公開","summary":"MetaがパーソナルAIエージェント「Muse」と連携するデバイスを自作するためのプロジェクト「Muse Gadgets」を公開しました。ESP32やRaspberry Piなどの汎用ハードウェアを利用し、音声対話やコマンド実行が可能なAIインターフェースを開発できます。\n\nディスプレイやセンサーを組み合わせた製作例が豊富で、ブラウザからファームウェアを書き込めるツールも提供されています。個人・非商用目的での利用が前提ですが、既存のマイコンボードを活用して自分好みのAIデバイスを構築できる点は、ハードウェアエンジニアや個人開発者にとって非常に魅力的なプロジェクトです。","importance":7},{"title":"アキバの2026年10大ニュース投票結果発表、首位は秋以降に急騰が止まらないメモリの相場に関するニュース","url":"https://akiba-pc.watch.impress.co.jp/docs/sp/2168247.html","source":"Hatena","published_at":"2026-12-26 08:52","genre":"other","genre_label":"総合・その他IT","headline":"アキバの2026年10大ニュース、メモリ価格の乱高下が首位に","summary":"AKIBA PC Hotline!が実施した「アキバの2026年10大ニュース」投票の結果が発表され、DDR5メモリの価格高騰が1位に選ばれた。秋以降、大容量モデルを中心に価格が急騰し、市場に大きな影響を与えた。\n\nメモリ価格の乱高下に対し、ショップ側は正規流通していなかったブランドの取り扱いや再生品メモリの採用などで対応を試みたが、抜本的な解決には至っていない。PCパーツ市場の先行き不透明さが、エンジニアや自作PCユーザーの関心を集めた一年となった。","importance":3},{"title":"AI時代のエンジニアのキャリアを考える: 計算をやめた人間は、何をするようになったか","url":"https://zenn.dev/deepgroove_blog/articles/89eb867105ef99","source":"Zenn","published_at":"2026-12-25 14:23","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代におけるエンジニアのキャリア：計算から「価値と責任」の引き受けへ","summary":"AIがコードを書く時代において、エンジニアの役割は「計算（実装）」から「価値と体験の設計」へとシフトしている。かつて計算機が人の仕事を奪った際、人が機械を使う側に回った歴史と同様に、現代のエンジニアもAIに何をさせるかを決める役割が求められる。\n\nAIは「どうやるか」を担うが、「何をするか」の判断と、その結果に対する責任は人間に残る。業務の当事者として課題を整理し、理想の状態を定義する能力こそが、AI時代にエンジニアが生き残るためのキャリアの核となる。","importance":9},{"title":"さよならローカルCLI、Claude Projectsへようこそ","url":"https://zenn.dev/karamage/articles/0ef44d8437e7b7","source":"Hatena","published_at":"2026-12-26 19:29","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Projectsによる開発スタイルの変化とクラウド進行管理","summary":"ローカルCLIでのエージェント制御から、Claude Projectsを用いたクラウド上でのプロジェクト管理への移行が注目されています。Projectsは単なるファイル置き場ではなく、複数のクラウドスレッドを並列起動し、ゴールと判断原則に基づいて自律的に実装を行う進行管理基盤へと進化しました。\n\n成功の鍵は、テストハーネスや判断基準（SECURITY.mdなど）をリポジトリに明文化し、AIに自己検証させる環境を整えることです。エンジニアは細かい手順の指示から解放され、例外処理やレビューに集中するマネジメント層へのシフトが求められています。","importance":9},{"title":"韓国関税庁がAI活用のサイバー攻撃を受け推定86万人の個人情報が流出したと発表","url":"https://gigazine.net/news/20261226-860000-exposed-ai-assisted-hack-korea/","source":"Hatena","published_at":"2026-12-26 09:03","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"韓国関税庁がAIハッキング被害、86万人分の個人情報流出の疑い","summary":"韓国関税庁は、旅行者向け税関申告サイトがAIを利用したとみられるサイバー攻撃を受け、推定86万人分の個人情報が流出した可能性があると発表した。氏名、生年月日、パスポート番号の一部などが含まれる。\n\n同庁は不審なアクセスを検知後、直ちに遮断措置を講じたが、被害は免れなかった。韓国では近年、金融機関や政府機関を標的としたAI活用ハッキングが急増しており、国家レベルでのセキュリティ対策強化が急務となっている。","importance":9},{"title":"デザイナーとエンジニアは筋トレをしなさい","url":"https://zenn.dev/appleworld/articles/53a1b755ef810c","source":"Zenn","published_at":"2026-12-25 20:32","genre":"other","genre_label":"総合・その他IT","headline":"デザイナーとエンジニアが筋トレをすべき5つの理由と仕事への好影響","summary":"座りっぱなしで首や肩を酷使するデザイナーやエンジニアにとって、筋トレは健康維持以上のメリットがある。著者は4年間の筋トレ経験から、集中力の維持、判断力の向上、メンタルケア、ルーティン化の促進といった仕事への直接的な好影響を解説する。\n\n筋トレは治療の代わりにはならないが、忙しい時期でも週10〜20分程度の短時間から継続することで、仕事のパフォーマンスを安定させることができる。良い椅子やモニターへの投資と同様に、自身の体への投資として筋トレを推奨している。","importance":4},{"title":"AI駆動開発 CIとE2Eがボトルネックになったので、E2E Analyzerを作った","url":"https://zenn.dev/egu777/articles/why-i-built-e2e-analyzer","source":"Zenn","published_at":"2026-12-26 13:51","genre":"web","genre_label":"Web開発・言語","headline":"AI駆動開発のCIボトルネックを解消する「E2E Analyzer」の活用","summary":"AIエージェントによる開発でCIやE2Eテストがボトルネックとなる問題に対し、テストの実行結果を分析して原因を特定するCLIツール「E2E Analyzer」を開発した事例です。\n\nエージェントに修正を依頼する際、CIの順番待ちやテスト失敗の根本原因（環境設定ミスや外部ネットワーク要因など）を把握せずに再試行を繰り返すと効率が低下します。このツールはPlaywrightのレポートを解析し、失敗したテストの傾向や所要時間を可視化することで、エージェントへの調査依頼を最適化し、開発サイクルを高速化します。","importance":7},{"title":"GitHub - openai/openai-live-esp32: Experimental Live API SDK for ESP32-S3 with a Waveshare voice app. Not officially supported by OpenAI.","url":"https://github.com/openai/openai-live-esp32","source":"Hatena","published_at":"2026-12-26 07:42","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ESP32でOpenAI Live APIを利用する実験的SDKが公開","summary":"OpenAIのLive APIをESP32-S3ボード上で動作させるための実験的なSDKがGitHubで公開された。本プロジェクトは、音声アシスタントをローカルハードウェアで構築するための概念実証（PoC）である。\n\nCore SDKとESP-IDF WebRTC/Opusアダプターで構成され、WaveshareやM5Stackなどのデバイスでの動作例が含まれる。公式サポート外の実験的プロジェクトだが、エッジデバイスでのリアルタイム音声対話の実装に関心がある開発者にとって重要なリソースとなる。","importance":6},{"title":"ビル・ゲイツが警鐘「AIで仕事は永久に失われる」　リスキリングが無意味になる時代の生存戦略 | Forbes JAPAN 公式サイト（フォーブス ジャパン）","url":"https://forbesjapan.com/articles/detail/109990","source":"Hatena","published_at":"2026-12-26 16:39","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代におけるリスキリングの限界と生存戦略","summary":"AIの急速な進化により、従来のリスキリングやAI活用スキルの習得だけでは不十分であるという警鐘を鳴らす記事です。ビル・ゲイツの視点を交えつつ、AIが業務を代替する時代において、単なるツール操作能力を超えた「人間力」や「大局的な判断力」の重要性を説いています。\n\nAIエージェントを管理するスキルを身につけることは重要ですが、それ以上に「何を判断するか」「どのような価値をデザインするか」という経営的・人間的な視座が、これからのキャリアにおいて決定的な差別化要因になると論じています。AIネイティブ企業が台頭する中で、人間が果たすべき役割を再定義する内容です。","importance":7},{"title":"[AI]現行システム調査隊 ～仕様書を超えた謎のシステム～","url":"https://www.nicovideo.jp/watch/sm47211674","source":"Hatena","published_at":"2026-12-26 02:45","genre":"other","genre_label":"総合・その他IT","headline":"仕様書を超えた謎のシステムを解明する「現行システム調査隊」","summary":"既存の仕様書では説明できない未知のシステムを解明するため、理論派のリーダーが率いる調査隊が活動を開始した。庁舎の共有フォルダに残された「最終版_修正_v3」などの資料を頼りに、ブラックボックス化した現行システムの全容解明に挑む。\n\n本記事は、レガシーシステムに翻弄されるエンジニアの苦悩を物語風に描いたもの。技術的な詳細よりも、ドキュメントが形骸化した現場のリアリティを風刺的に表現している。","importance":2},{"title":"QAのAIエージェントエンジニアリングの理想と現実 ～制約ごとのプラクティスについて～","url":"https://zenn.dev/barus_qa/articles/8a10b397cb1789","source":"Zenn","published_at":"2026-12-26 18:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"QAにおけるAIエージェント導入の理想と現実：制約に応じた設計思想","summary":"AI駆動のテストプロセスを構築する際、トークン予算や既存のテスト資産、SDLC（ソフトウェア開発ライフサイクル）といった制約がどのように障壁となるかを分析し、それらを乗り越えるための設計思想を解説しています。\n\nAIエージェントエンジニアリングのプラクティスを「コンテキスト→ハーネス→ループ→グラフ→ファクトリー」の階層で整理し、各段階で求められる前提条件と、制約がある場合に下位モデルやハーネス設計でどう回避すべきかを論じています。特に、SSoT（唯一の正しい情報源）の欠如や仕様の曖昧さがAIの精度低下を招く点に触れ、現実的なQA改善の道筋を示しています。","importance":9},{"title":"CBOMはPQC移行に使えるのか？ 暗号を仕込んだコードで確かめた","url":"https://zenn.dev/ponpokoponsan/articles/6147dbdde39bee","source":"Zenn","published_at":"2026-12-26 22:01","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"CBOMを用いた耐量子計算機暗号（PQC）移行の有効性検証","summary":"PQC（耐量子計算機暗号）への移行に向け、システム内の暗号利用状況を可視化するCBOM（Cryptography Bill of Materials）の有用性を検証しました。JavaScriptとPythonのコードで実験した結果、既存ツールには見落としが多く、完全なインベントリ作成には課題があることが判明しました。\n\nツールによって検出される暗号のOIDが異なる点や、ライブラリ経由の暗号化が見落とされるリスクなど、CBOM単体では移行計画の決定に不十分です。暗号の棚卸しにはCBOMを補助的に使いつつ、コードベースの精査を組み合わせる必要があります。","importance":7},{"title":"3Dモデルを235MBから8.8MBに軽量化。見た目をほぼ維持して96%削減できた理由","url":"https://zenn.dev/kuramasa/articles/f0f8f6e143fce8","source":"Zenn","published_at":"2026-12-27 01:44","genre":"web","genre_label":"Web開発・言語","headline":"3Dモデルのテクスチャ最適化で容量を96%削減する手法","summary":"3Dモデルのデータ容量が肥大化する主な原因は、ポリゴン数ではなくテクスチャ画像であることが多いです。本記事では、NVIDIAのSimReady Assetsを用いた検証を通じ、形状を一切変更せずにテクスチャの解像度最適化と材質の共用を行うことで、235MBのモデルを8.8MBまで軽量化する手法を解説しています。\n\nブラウザでの描画に適した解像度への事前縮小や、不要な高解像度データの排除が重要です。AIエージェントを活用した試行錯誤により、3D制作における実用的な軽量化の判断基準が明確になりました。","importance":5},{"title":"「脱React Native」の時代に、あえてネイティブアプリをReact Nativeで全部書き直した","url":"https://zenn.dev/tellernovel_inc/articles/native-to-react-native","source":"Zenn","published_at":"2026-12-25 13:05","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"React Nativeへの全面移行で実現したクロスプラットフォーム開発の効率化","summary":"9年間SwiftとKotlinで運用してきた小説投稿アプリを、React Native（Expo）で全面書き直した事例。少人数体制での運用負荷軽減と、技術スタックの統一を目的としている。\n\nBrownfield構成（ネイティブにReact Nativeを埋め込む）の運用コストを解消し、ロジックを共通化することで開発効率が大幅に向上した。AIエージェントを活用して画面ごとの移植を効率的に進め、実質3ヶ月でリリースを実現。クロスプラットフォーム化による開発体験の改善と保守性の向上が大きな成果となっている。","importance":7},{"title":"マケデコアドベントカレンダー2026 まとめ＆考察","url":"https://zenn.dev/gamella/articles/cc5422b3edc4bf","source":"Zenn","published_at":"2026-12-26 11:13","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI投資戦略の限界と人間の介在価値を考察するコミュニティの知見","summary":"マケデコアドベントカレンダー2026の投稿を分析し、AIを活用した投資戦略開発の現状を考察。AIによる自律的な探索ループだけでは脆い戦略になりがちであり、ドメイン知識や市場構造への仮説といった「人間のエッセンス」をどのタイミングで注入するかが実用化の鍵となる。\n\n過去に通用したエッジの供養や、AIに異分野の知識で揺さぶりをかける手法など、コミュニティ内で共有された多様な失敗・成功事例が紹介されている。AIが苦手とする「平均からの逸脱」をどう設計するかが、今後の投資戦略開発における重要なテーマとなる。","importance":7},{"title":"さくらのAI Engineで学ぶナレッジグラフとオントロジー","url":"https://zenn.dev/sakura_internet/articles/40f1f3884c0d59","source":"Hatena","published_at":"2026-12-26 15:32","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RAGの限界を突破するナレッジグラフとオントロジーの基礎","summary":"ベクトル検索型RAGが抱える「複数文書にまたがる質問への対応」や「帳票データの構造理解」といった弱点を克服するための手法として、ナレッジグラフとオントロジーの活用を解説しています。\n\nベクトル検索が意味の近さで検索するのに対し、ナレッジグラフは物事の関係性を点と線で明示的に保持するため、マルチホップ質問に強みを発揮します。また、データの種類や関係性を定義するオントロジーを導入することで、AIが情報の意味を正確に解釈できるようになる仕組みを、概念解説とハンズオンを通じて学べる内容です。","importance":9},{"title":"CloudNativePG で Just Use Postgres する","url":"https://zenn.dev/nnaka2992/articles/just-use-postgres-on-cnpg","source":"Zenn","published_at":"2026-12-26 15:56","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"CloudNativePGでPostgreSQLの多彩な機能を統合運用する","summary":"Kubernetes上でPostgreSQLを運用するCloudNativePG（CNPG）を活用し、JSON、全文検索、pgvector、TimescaleDB、PostGIS、pgmqといった多様な拡張機能を1つのデータベースクラスタで統合運用する方法を解説しています。\n\n書籍『Just Use Postgres!』の内容をベースに、CNPGの宣言的な構成管理を用いて、拡張機能の導入や設定をKubernetesリソースとして管理する手法を紹介しています。マネージドサービスではサポートされていない拡張機能も、CNPGを使えばセルフホストの自由度と運用負荷の低減を両立できるため、AIアプリケーションのデータストアとして非常に強力な構成となります。","importance":8},{"title":"デジタル庁デザインシステムを Claude に渡したら、色を名前で話せるようになった","url":"https://zenn.dev/gixo/articles/ai-digital-design-system","source":"Hatena","published_at":"2026-12-26 02:30","genre":"web","genre_label":"Web開発・言語","headline":"デジタル庁デザインシステムをAIに学習させUI配色を適正化","summary":"AIが生成するUIデザインが紫に偏る傾向に対し、デジタル庁デザインシステムをAIに参照させることで、色を名前で指定し、適切に制御する手法を検証した。デザイントークンを用いることで、コントラスト比やアクセシビリティ基準を満たした配色が可能になった。\n\nデザインシステムを渡すことで、AIは「Blue-900」のように具体的なトークン名で色を選択できるようになった。感覚的な指示に頼らず、一貫性のあるUIを生成するための有効なアプローチとして、開発フローへの導入が期待される。","importance":8},{"title":"会議用イヤホンは「マイク」で選ぶ ── Claudeに評価アプリを作らせて店頭で20分比較した","url":"https://zenn.dev/ux_xu/articles/dd0640f9ac4c33","source":"Zenn","published_at":"2026-12-25 11:40","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AIに評価アプリを作らせて会議用イヤホンのマイク性能を徹底比較","summary":"会議用イヤホンの録音品質を比較するため、Claudeに専用の評価アプリを作成させ、店頭で20分で比較検証を行った事例。会議アプリと同じ通話用プロファイル（HFP/SCO）で録音する仕組みを構築し、実際の環境に近い条件でマイク性能を評価した。\n\n結果、Anker Soundcore Liberty 5 Proが圧倒的なノイズキャンセリング性能を示した。既製のツールがないニッチな課題に対し、AIにツールを作らせて解決する手法は、AIエージェント時代の新しい問題解決の形を示している。","importance":7},{"title":"エンジニアという仕事を緩やかに消滅させ、「暇と退屈」を再獲得していくための個人と組織の覚書｜Yohei Kajiwara","url":"https://note.com/universax/n/n24a54bb0d268","source":"Hatena","published_at":"2026-12-25 21:08","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIエージェントによる業務自動化で「暇」を再獲得し、個々の個性を再発見する組織論","summary":"2026年末、AIエージェントによるコーディングや設計の自動化が実用レベルに達した。著者は、エンジニアが単にAIをツールとして使うのではなく、生産機械としての自分をAIに切り出し、生まれた「暇」を「退屈」として享受することで、個々の人間らしい凸凹を再獲得すべきだと提唱する。\n\n言語化可能な実務はAIが代替し、人間はAIが担えない抽象度の高い判断や、組織における多様性の維持に注力すべきである。AIに作業を丸投げし、人間本来の創造性や個性を組織の背骨として再構築することが、AI時代の組織運営の鍵となる。","importance":8},{"title":"16GBのMacBook Air、19.5GBのAIが4.8GBで動く。毎秒102トークン、無料で使える","url":"https://gori.me/macbookair/174212","source":"Hatena","published_at":"2026-12-26 11:14","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"MacBook Airで動作する軽量AI「Neutrino-2」の性能と可能性","summary":"Fermion Researchが公開した「Neutrino-2」は、19.5GBのモデルを4.8GBまで圧縮し、16GBメモリのMacBook Airでも毎秒100トークン以上の速度で動作する軽量AIモデルです。\n\n9つの試験で公式版の98.8%の精度を維持しており、特にM3以降のAppleシリコンに最適化されています。メモリ消費を抑える「Fermion-KV」技術により、長文処理も効率的に行えます。高価なGPU環境がなくても、手元のノートPCで高性能な推論環境を構築できる可能性を示しており、ローカルLLMの普及を加速させる技術として注目されます。","importance":9},{"title":"Claude Code の会話記録を S3 に集めて、AWS のキーを用途別に 4 本に分けた","url":"https://zenn.dev/harieshokunin/articles/claude-code-transcripts-s3-weekly","source":"Zenn","published_at":"2026-12-26 22:48","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Claude Codeの会話記録をS3で安全に管理するIAM設計","summary":"Claude Codeの会話記録をS3に集約し、週次集計を自動化する構成を構築しました。セキュリティを確保するため、IAMキーをPC用、クラウド用、週次集計用、読み取り専用の4つに分割し、最小権限の原則を適用しています。\n\n機密情報のフィルタリングや、AWSコマンドの実行制限を設けることで、AIエージェント環境での安全な運用を実現しました。クラウド環境への移行により、PCの電源状態に依存しない安定した集計が可能になりました。","importance":6},{"title":"A2UIを触って、使い所を考えてみた","url":"https://zenn.dev/siino/articles/a2ui-akiya-catalog-domain","source":"Zenn","published_at":"2026-12-26 21:00","genre":"web","genre_label":"Web開発・言語","headline":"GenerativeUIの概念とA2UIを用いた動的UI生成の可能性","summary":"GenerativeUIは、AIが文脈に応じて動的にUIを生成・選択する手法です。本記事では、その一手法であるA2UIを試用し、エージェントが返すJSONに基づいてアプリ側がUIを描画する仕組みを解説します。\n\nA2UIは、カタログで定義された部品をAIが並べることで、フロントエンドと完全に統合されたUIを実現します。フォームの項目をユーザーの状況に合わせて最適化するなど、従来の固定UIでは困難だった柔軟なユーザー体験の提供が可能です。","importance":6},{"title":"ｽﾀｯｸﾁｬﾝを3Dプリントするときのコツ：フィラメント選びから冬の定着対策、サポート外しまで","url":"https://zenn.dev/mongonta/articles/mongonta-stackchan-3dprint-tips","source":"Zenn","published_at":"2026-12-26 18:18","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ｽﾀｯｸﾁｬﾝを3Dプリントする際のフィラメント選びと造形トラブル対策","summary":"人気ガジェット「ｽﾀｯｸﾁｬﾝ」のケースを3Dプリントする際のノウハウを、長年の試行錯誤に基づき解説しています。プリンタ選びからノズルのメンテナンス、フィラメントの素材特性による強度の違いまで、実践的な知見が網羅されています。\n\n特に、マットPLAは見た目は良いものの強度が不足しやすく、サーボ固定部が割れやすいという課題に対し、PLA+や耐熱PLAの活用を推奨しています。また、冬場の定着対策やサポート材の剥がしやすさ、設置環境による積層品質の変化など、これから自作に挑戦するユーザーにとって非常に有益なトラブルシューティング集となっています。","importance":5},{"title":"ダークファクトリーを作るためのメンタルモデルと実装例","url":"https://zenn.dev/ito/articles/a1631a5b666a67","source":"Hatena","published_at":"2026-12-26 13:24","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"ソフトウェア開発を自動化する「ダークファクトリー」のメンタルモデル","summary":"AIによるソフトウェア開発の完全自動化を目指す「ダークファクトリー」という概念について、その実装に向けたメンタルモデルを論じています。単なるツール導入ではなく、個人の業務内容やこだわりを抽象化し、設定可能な項目として定義する重要性を説いています。\n\nロールやタスクの出どころ、ルーチンワークなどを「work profile」として言語化し、イベント駆動や定期的なハートビートでAIを自走させる仕組みを提案しています。AIがゴミを吐き出さないための決定論的な検証ループを構築し、個人の業務自動化比率を向上させるための視座を提供しています。","importance":6},{"title":"LLM は token ID をどうやってベクトルにするのか","url":"https://zenn.dev/dt6m6t9/articles/llm-token-embedding","source":"Zenn","published_at":"2026-12-27 01:55","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"LLMにおけるトークンIDからベクトルへの変換処理の仕組み","summary":"LLMは入力された文字列をトークンIDという整数の並びに変換し、それを計算可能なベクトル（埋め込み）に置き換えます。token ID自体には意味がなく、モデル内の「埋め込み表（wte.weight）」から対応するベクトルを取り出すことで、トークンの使われ方の情報が計算に利用されます。\n\nこのベクトルは学習を通じて最適化され、意味的に近いトークンほど空間上で近い向きを持つようになります。本記事ではGPT-2を例に、PyTorchを用いた具体的な取り出し方や、コサイン類似度によるトークン間の関係性の測定方法を解説しています。","importance":7},{"title":"マネージャーからプレイヤーに転生した僕が、2027 年に向けて押さえておきたい Google Cloud の 4 つの技術領域","url":"https://zenn.dev/google_cloud_jp/articles/82a7572741c218","source":"Zenn","published_at":"2026-12-25 18:26","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIエージェント時代に備えるGoogle Cloudの4つの重要技術領域","summary":"マネージャーからプレイヤーに転身した著者が、2027年に向けて押さえるべきGoogle Cloudの技術領域を解説。AI活用が「チャット」から「業務ワークフローへのエージェント組み込み」へ移行する中、モデルの使い分けを可能にする「Model Garden」、エージェント実行基盤の「Gemini Platform」、ネットワーク境界の「VPC-SC」、そしてデータ分析基盤の「BigQuery」が重要となる。\n\nAIに作業を任せることで、人間は「何を実現したいか」というストーリーや判断に集中できるようになった。特定のモデルに依存せず、後から付け替え可能な設計と、安全なガバナンス体制の構築が実務上の最優先事項である。","importance":9},{"title":"【GitHub Copilot】GitHubでここまでできる！HTML機能を活用して、人が見やすい開発フローを生み出そう - APC 技術ブログ","url":"https://techblog.ap-com.co.jp/entry/2026/12/25/175147","source":"Hatena","published_at":"2026-12-25 22:00","genre":"web","genre_label":"Web開発・言語","headline":"GitHub CopilotのHTML出力機能を活用した開発フローの改善","summary":"GitHub Copilot CLIやGitHubの機能を活用し、AIとの会話や調査結果をHTML形式で共有することで、開発フローを可視化・効率化する手法を紹介。ターミナルでの確認が困難な長い情報をブラウザで見やすく整理する工夫を解説した。\n\nセッションのHTML出力やIssue/Pull Requestでのアーティファクト共有により、チーム内での認識合わせやレビューがスムーズになる。AIエージェントの作業結果を人が確認しやすい形式に変換することは、開発の透明性と品質向上に直結する。","importance":7},{"title":"Googleフォトは使いにくい──ありがたいけどね。","url":"https://ascii.jp/elem/000/004/464/4464599/","source":"Hatena","published_at":"2026-12-26 09:25","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Googleフォトの使いにくさを解消するChrome拡張「HG3トレイ」","summary":"Googleフォトは写真管理には優れているが、SNS投稿や資料作成などの作業時に写真を一時的に扱う「机」のような機能が不足している。この不満を解消するため、ブラウザの右側に写真を一時保管できるChrome拡張機能「HG3トレイ」が開発された。\n\nHG3トレイは、Googleフォトやローカルからドラッグ＆ドロップで画像を収集し、SNSやnoteへ自在に渡せる作業場を提供する。AIを活用して自らツールを構築することで、既存サービスのUIの不便さを個人のワークフローに合わせて最適化した事例である。","importance":5},{"title":"大半の現役世代は社会に支えられていない｜八月革命","url":"https://note.com/clean_macaw118/n/n3b44cacd76d0","source":"Hatena","published_at":"2026-12-26 03:09","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"日本の再分配制度における現役世代の負担超過構造を推計","summary":"日本の税・社会保障制度において、誰が実質的に負担し、誰が受益しているかを経済的帰着の観点から分析。独身男性は生涯平均年収277万円を超えると負担超過となり、現役世代の多くが社会を支える側にあることを示した。\n\n既存の法定帰着に基づく推計とは異なり、法人税や社会保険料の労働者への転嫁を考慮した初の試みである。現役世代と高齢者、独身者と子育て世帯の間で大きな収支格差が存在し、単なる高所得者から低所得者への再分配ではない実態が浮き彫りとなった。","importance":7},{"title":"Gemini Live API で音声入力アプリを自作――Rust から SDK なしで接続するときのはまりどころ5つ","url":"https://zenn.dev/zenkoku/articles/20c3ced7a3824f","source":"Zenn","published_at":"2026-12-26 22:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Gemini Live APIをRustからSDKなしで利用する実装の要点","summary":"Gemini Live APIの文字起こし機能を、公式SDKのないRustからWebSocket経由で実装する方法を解説します。プッシュトゥトーク方式を採用し、100ms単位のPCM音声を送信することで低遅延な文字起こしを実現しました。\n\n実装にあたっては、サーバーからのメッセージがバイナリで届く点や、無音時の挙動、setupCompleteの待機など、公式ドキュメントにはない5つの重要なハマりどころが存在します。これらをキャプチャ解析により解決し、安定した音声入力アプリを構築するノウハウを共有します。","importance":7},{"title":"VPNをつなぐとfast.comだけ遅いときの切り分け方","url":"https://zenn.dev/blstweb/articles/a1c69eee288a71","source":"Zenn","published_at":"2026-12-26 22:46","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"VPN接続時に特定の通信だけ遅延する原因の切り分け方","summary":"VPN接続時にfast.comの速度だけが極端に遅い場合、それはVPNトンネルの性能ではなく、測定先サーバーとの通信経路やサーバー側の挙動に起因することがあります。本記事では、curlを用いた詳細な切り分け手順を解説します。\n\nAppleのサーバーなど他の宛先と比較することで、問題がNetflixサーバーとの通信にあることを特定可能です。また、VPNプロバイダーのSmartPlay機能によるDNS制御や、TCP接続時間の誤解など、ネットワークトラブルシューティングにおける落とし穴を指摘しています。","importance":5},{"title":"「Google Search Console」向けのMCPサーバー停止へ　Google担当者が明言","url":"https://japan.cnet.com/article/35257022/","source":"Hatena","published_at":"2026-12-25 17:47","genre":"web","genre_label":"Web開発・言語","headline":"Google、Search ConsoleとAIを連携させる未発表MCPサーバーの停止を明言","summary":"Googleのシニア検索アナリスト、ジョン・ミューラー氏は、Search ConsoleとAIを連携させる未発表のMCPサーバーを停止するとBlueskyで明言した。このサーバーは正式な提供物ではなく、長期的なシステム連携には既存の「Search Console API」の利用を推奨している。\n\nMCP（Model Context Protocol）はAIと外部データを繋ぐ標準規格だが、今回の措置により、公式APIを通じたデータ取得が基本となる。なお、Googleは12月9日に「AIによる概要」などのデータを既存APIで取得可能にしており、開発者は既存のAPI連携を継続して利用できる。","importance":7},{"title":"Give your cursor a purrsonality","url":"https://www.catcursor.space/","source":"Hatena","published_at":"2026-12-25 17:38","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"デスクトップで猫が歩き回るマウスカーソルカスタマイズツール「Cat cursor」","summary":"マウスカーソルを小さな猫に変えるデスクトップツール「Cat cursor」が登場。カーソルの動きに合わせて猫が歩き、クリックで叩き、停止すると昼寝をするというユニークな機能を持つ。\n\n5ドルの買い切り型で、色やサイズの変更、効果音の追加が可能。現在はWindows/macOS向けに提供されており、Linux版も近日公開予定となっている。デスクトップ環境に遊び心を取り入れたいユーザー向けのガジェットツールである。","importance":2},{"title":"ChatGPTとClaudeからつながるカスタムMCPの認証を自前で作った。CIMD対応と、許可したのに接続できなかった話","url":"https://zenn.dev/numekudi/articles/mcp-oauth-chatgpt-claude","source":"Zenn","published_at":"2026-12-26 18:54","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ChatGPT/Claude向けカスタムMCPサーバーの認証を自前実装する際の注意点","summary":"ChatGPTやClaudeから自社サービスを操作可能にするMCP（Model Context Protocol）サーバーにおいて、OAuth認証を自前で実装する際の技術的知見がまとめられています。特に、クライアント（AIアプリ）が誰であるかを動的に特定するためのCIMD（Client Initiated Metadata Discovery）への対応や、SSRF（サーバーサイドリクエストフォージェリ）を防ぐためのURL検証、Firebase Authとの連携におけるトークン発行の仕組みが解説されています。\n\n著者は、Firebase HostingとCloud Runの構成で認証ミドルウェアを構築する際、公開URLの組み立てや認可サーバーのメタデータ設定で苦労した経験を共有しています。特にDCR（Dynamic Client Registration）が非推奨となりCIMDが推奨される現状において、OpenAIやAnthropicが公開するJSONメタデータの扱い方や、セキュリティを担保した実装の重要性が強調されています。","importance":8},{"title":"CI/CD をコツコツ改善したら、半分の時間になった","url":"https://zenn.dev/my_vision/articles/2026-ci-improvement","source":"Zenn","published_at":"2026-12-25 16:41","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"CI/CDの継続的改善でデプロイ時間を6割短縮した開発基盤の取り組み","summary":"開発フローのボトルネックとなっていたCI/CDを改善し、検証環境へのデプロイとE2Eテストの時間を合計30分から11分へと大幅に短縮した事例。テストの並列化、ビルドキャッシュの最適化、lint・型チェックの高速化などをチームで積み重ねた成果である。\n\nAIを活用したコードレビューやPRベースの開発を推進する中で、CI/CDの待ち時間削減は開発者体験に直結する重要な基盤改善となった。今後はAIによるテスト戦略の見直しや、さらなる品質精度の向上を目指す。","importance":7},{"title":"なぜ「全部E2Eにする」という考えにこれほど心を躍らされているのか","url":"https://zenn.dev/ubie_dev/articles/42b611fb439c4b","source":"Zenn","published_at":"2026-12-25 10:08","genre":"web","genre_label":"Web開発・言語","headline":"AI時代の到来で再評価される「全部E2Eテスト」というアプローチ","summary":"単体テストを減らし、E2Eテストを主軸にするという潮流について、その背景と技術的進歩を解説。かつてE2Eテストは遅く不安定で非効率とされていたが、テストツールの洗練とAIによるコーディング支援により、現実的な選択肢となってきた。\n\n「実際の使われ方」をテストするE2Eテストは、ユーザー体験に直結する自信を与えてくれる。AIを活用して目的ベースでテストを記述し、具体的な操作を自動化することで、メンテナンスコストを抑えつつカバレッジを拡大する手法が、2026年のテスト自動化のトレンドとなっている。","importance":7},{"title":"Tenstorrent p150a向け・超高速推論エンジン「RapidTT」公開のご案内","url":"https://drednauts.com/news/rapidtt.html","source":"Hatena","published_at":"2026-12-26 16:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Tenstorrent p150a向け超高速推論エンジン「RapidTT」公開","summary":"Tenstorrent社のAIアクセラレーター「p150a」を活用し、LLMの推論を高速化するオープンソースエンジン「RapidTT」が公開されました。VRAM不足やGPU価格高騰に悩むユーザーに対し、安価なハードウェアで高いコストパフォーマンスを実現する選択肢を提示しています。\n\nDeepseek V4.1 FlashやQwen4などの主要モデルに対応しており、一般的なデスクトップPC環境でも高速な推論が可能であることを実測値で示しています。ソフトウェア最適化によってTenstorrentハードウェアのポテンシャルを引き出すこの取り組みは、ローカルLLM環境の構築において注目すべき技術的進展です。","importance":8},{"title":"モンスト DB の Aurora 移行奮闘記","url":"https://zenn.dev/mixi/articles/3f3206091ff47f","source":"Zenn","published_at":"2026-12-25 16:01","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"モンストのオンプレMariaDBからAuroraへの移行奮闘記","summary":"モンストのオンプレミス環境で運用されていた数百台規模のMariaDBを、AWS Auroraへ移行した事例。AWS DMS（FullLoad + CDC + Validation）を活用し、4回に分けて移行を実施した。\n\n移行過程では、タイムアウト設定の不一致による接続断や、デッドロックの頻発、ID採番の仕様差異など多くの課題が発生したが、設定調整や検証の徹底により、ユーザーデータの消失や破損なく完了した。大規模データベース移行における検証と切り戻し準備の重要性が示されている。","importance":6},{"title":"AI機能は未搭載の無料・オープンソースのペイントソフト「Ink Studio」、ver2.3.0がリリース。macOSにベータ対応｜ゲームメーカーズ","url":"https://gamemakers.jp/article/2026_12_25_155492/","source":"Hatena","published_at":"2026-12-26 09:24","genre":"web","genre_label":"Web開発・言語","headline":"AI機能非搭載のオープンソースペイントソフト「Ink Studio」v2.3.0","summary":"オープンソースのペイントツール「Ink Studio」がバージョン2.3.0にアップデートされ、新たにmacOS版のベータ提供が開始された。本ツールはAI機能を搭載せず、現実の絵の具に近い混色や厚塗り表現など、アナログな描画体験を重視している。\n\n今回の更新では、11種の新規フィルターやライブプレビュー機能、ブラシの拡充など、制作効率を高める機能が強化された。商用利用可能で、PhotoshopやClip Studio Paintのキー配列への切り替えにも対応しており、プロの制作現場でも活用可能なツールとなっている。","importance":4}]};
// __EMBEDDED_NEWS_END__
"use strict";
(() => {
  // frontend/src/index.ts
  var GITHUB_RAW_JSON_URL = "https://raw.githubusercontent.com/takaken0518/IT_trend_checker/main/articles.json";
  var GITHUB_TOKEN = "";
  var CACHE_FILENAME = "it_trend_articles_cache.json";
  var ROTATION_STATE_FILENAME = "it_trend_rotation_state.json";
  var ROTATION_INTERVAL_MINUTES = 10;
  var GENRE_META = {
    ai: { shortLabel: "AI\u30FBLLM", fullLabel: "AI\u30FBLLM\u30FB\u6A5F\u68B0\u5B66\u7FD2", color: "#8b5cf6" },
    web: { shortLabel: "Web\u30FB\u8A00\u8A9E", fullLabel: "Web\u958B\u767A\u30FB\u8A00\u8A9E", color: "#3b82f6" },
    infra: { shortLabel: "\u30A4\u30F3\u30D5\u30E9", fullLabel: "\u30A4\u30F3\u30D5\u30E9\u30FB\u30AF\u30E9\u30A6\u30C9", color: "#10b981" },
    mobile: { shortLabel: "\u30E2\u30D0\u30A4\u30EB", fullLabel: "\u30E2\u30D0\u30A4\u30EB\u30FB\u500B\u4EBA\u958B\u767A", color: "#f97316" },
    biz: { shortLabel: "\u30D3\u30B8\u30CD\u30B9", fullLabel: "IT\u30D3\u30B8\u30CD\u30B9\u30FB\u7D44\u7E54", color: "#eab308" },
    other: { shortLabel: "\u7DCF\u5408IT", fullLabel: "\u7DCF\u5408\u30FB\u305D\u306E\u4ED6IT", color: "#64748b" }
  };
  var GENRE_ALIASES = {
    ai: "ai",
    llm: "ai",
    ml: "ai",
    "\u6A5F\u68B0\u5B66\u7FD2": "ai",
    "\u751F\u6210ai": "ai",
    web: "web",
    frontend: "web",
    backend: "web",
    lang: "web",
    "\u8A00\u8A9E": "web",
    "web\u958B\u767A": "web",
    infra: "infra",
    cloud: "infra",
    devops: "infra",
    security: "infra",
    sec: "infra",
    "\u30A4\u30F3\u30D5\u30E9": "infra",
    "\u30AF\u30E9\u30A6\u30C9": "infra",
    "\u30BB\u30AD\u30E5\u30EA\u30C6\u30A3": "infra",
    mobile: "mobile",
    gadget: "mobile",
    ios: "mobile",
    android: "mobile",
    indie: "mobile",
    "\u30E2\u30D0\u30A4\u30EB": "mobile",
    "\u30AC\u30B8\u30A7\u30C3\u30C8": "mobile",
    "\u500B\u4EBA\u958B\u767A": "mobile",
    biz: "biz",
    business: "biz",
    career: "biz",
    mgmt: "biz",
    "\u30D3\u30B8\u30CD\u30B9": "biz",
    "it\u30D3\u30B8\u30CD\u30B9": "biz",
    "\u30AD\u30E3\u30EA\u30A2": "biz",
    "\u30DE\u30CD\u30B8\u30E1\u30F3\u30C8": "biz",
    other: "other",
    "\u305D\u306E\u4ED6": "other",
    "\u7DCF\u5408": "other"
  };
  function getCachePath(filename) {
    const fm = FileManager.local();
    return fm.joinPath(fm.cacheDirectory(), filename);
  }
  function getEffectiveToken() {
    if (GITHUB_TOKEN) return GITHUB_TOKEN;
    const shared = globalThis.__IT_TREND_GITHUB_TOKEN__;
    return typeof shared === "string" ? shared : "";
  }
  function createOfflineFallbackResult() {
    return {
      isOffline: true,
      data: {
        updated_at: "\u672A\u53D6\u5F97 (\u30AA\u30D5\u30E9\u30A4\u30F3)",
        articles: [
          {
            title: "\u8A18\u4E8B\u306E\u53D6\u5F97\u306B\u5931\u6557\u3057\u307E\u3057\u305F",
            url: "https://github.com",
            source: "System",
            genre: "other",
            headline: "URL\u8A2D\u5B9A\u307E\u305F\u306F\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u63A5\u7D9A\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
            summary: "GitHub\u306ERaw URL\u307E\u305F\u306FPrivate\u30EA\u30DD\u30B8\u30C8\u30EA\u7528\u306E\u30C8\u30FC\u30AF\u30F3\u304C\u6B63\u3057\u304F\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u308B\u304B\u78BA\u8A8D\u3057\u3001\u518D\u5EA6\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8\u3092\u66F4\u65B0\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
            importance: 5
          }
        ]
      }
    };
  }
  function readCachedNewsData(fm, cachePath) {
    if (!fm.fileExists(cachePath)) {
      return null;
    }
    try {
      const cachedStr = fm.readString(cachePath);
      const cachedJson = JSON.parse(cachedStr);
      if (cachedJson && Array.isArray(cachedJson.articles) && cachedJson.articles.length > 0) {
        return cachedJson;
      }
    } catch (cacheErr) {
      console.error(`[Cache Error] Failed to read cached data: ${cacheErr}`);
    }
    return null;
  }
  function getEmbeddedNewsData() {
    const embedded = globalThis.__IT_TREND_EMBEDDED_DATA__;
    if (embedded && Array.isArray(embedded.articles) && embedded.articles.length > 0) {
      return embedded;
    }
    return null;
  }
  function loadArticlesSync() {
    const fm = FileManager.local();
    const cachePath = getCachePath(CACHE_FILENAME);
    const embedded = getEmbeddedNewsData();
    const cached = readCachedNewsData(fm, cachePath);
    if (embedded) {
      if (cached && cached.updated_at && embedded.updated_at && cached.updated_at > embedded.updated_at) {
        return { data: cached, isOffline: false };
      }
      try {
        fm.writeString(cachePath, JSON.stringify(embedded));
      } catch {
      }
      return { data: embedded, isOffline: false };
    }
    if (cached) {
      return { data: cached, isOffline: true };
    }
    return createOfflineFallbackResult();
  }
  async function loadArticles() {
    const fm = FileManager.local();
    const cachePath = getCachePath(CACHE_FILENAME);
    const cacheBuster = `?t=${Date.now()}`;
    const requestUrl = GITHUB_RAW_JSON_URL.includes("?") ? `${GITHUB_RAW_JSON_URL}&t=${Date.now()}` : `${GITHUB_RAW_JSON_URL}${cacheBuster}`;
    try {
      const req = new Request(requestUrl);
      req.timeoutInterval = 10;
      const token = getEffectiveToken();
      if (token) {
        req.headers = {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github.v3.raw"
        };
      }
      const json = await req.loadJSON();
      if (json && Array.isArray(json.articles) && json.articles.length > 0) {
        fm.writeString(cachePath, JSON.stringify(json));
        return { data: json, isOffline: false };
      }
      throw new Error("Invalid response format");
    } catch (err) {
      console.warn(`[Network Error] Failed to fetch articles, fallback to cache: ${err}`);
      const cached = readCachedNewsData(fm, cachePath);
      if (cached) {
        return { data: cached, isOffline: true };
      }
      const embedded = getEmbeddedNewsData();
      if (embedded) {
        return { data: embedded, isOffline: true };
      }
      return createOfflineFallbackResult();
    }
  }
  function parseWidgetParameter(rawParam) {
    if (typeof rawParam !== "string" || !rawParam.trim()) {
      return [];
    }
    const tokens = rawParam.split(/[,、\s]+/).map((t) => t.trim().toLowerCase()).filter(Boolean);
    const selected = /* @__PURE__ */ new Set();
    for (const token of tokens) {
      if (token === "all" || token === "\u3059\u3079\u3066" || token === "\u5168\u30B8\u30E3\u30F3\u30EB") {
        return [];
      }
      const mapped = GENRE_ALIASES[token];
      if (mapped) {
        selected.add(mapped);
      }
    }
    return Array.from(selected);
  }
  function normalizeArticle(art, isDiscovery) {
    const rawGenre = (art.genre || "other").toLowerCase();
    const genreCode = rawGenre in GENRE_META ? rawGenre : "other";
    const meta = GENRE_META[genreCode];
    const headlineText = art.headline && art.headline.trim().length > 0 ? art.headline.trim() : art.summary.slice(0, 40);
    return {
      ...art,
      genreCode,
      genreDisplay: meta.shortLabel,
      headlineText,
      isDiscovery
    };
  }
  function buildRotationList(rawArticles, selectedGenres) {
    if (rawArticles.length === 0) {
      return [];
    }
    if (selectedGenres.length === 0) {
      return rawArticles.map((art) => normalizeArticle(art, false));
    }
    const selectedSet = new Set(selectedGenres);
    const preferred = [];
    const others = [];
    for (const art of rawArticles) {
      const rawCode = (art.genre || "other").toLowerCase();
      const code = rawCode in GENRE_META ? rawCode : "other";
      if (selectedSet.has(code)) {
        preferred.push(normalizeArticle(art, false));
      } else {
        others.push(normalizeArticle(art, true));
      }
    }
    others.sort((a, b) => (b.importance ?? 5) - (a.importance ?? 5));
    if (preferred.length === 0) {
      return others;
    }
    if (others.length === 0) {
      return preferred;
    }
    const blended = [];
    let pIdx = 0;
    let oIdx = 0;
    while (pIdx < preferred.length) {
      for (let i = 0; i < 3 && pIdx < preferred.length; i++) {
        blended.push(preferred[pIdx++]);
      }
      if (oIdx < others.length) {
        blended.push(others[oIdx++]);
      } else if (others.length > 0 && pIdx < preferred.length) {
        oIdx = 0;
        blended.push(others[oIdx++]);
      }
    }
    return blended;
  }
  function getNormalizedShortcutParam() {
    if (typeof args === "undefined" || args.shortcutParameter == null) {
      return "";
    }
    return String(args.shortcutParameter).trim().toLowerCase();
  }
  function isWallpaperRequest() {
    const actionParam = typeof args !== "undefined" && args.queryParameters ? args.queryParameters.action : void 0;
    const shortcutParam = getNormalizedShortcutParam();
    const isBackgroundShortcut = typeof config !== "undefined" && !config.runsInApp && !config.runsInWidget && !config.runsInAccessoryWidget;
    return Boolean(config.runsWithSiri) || isBackgroundShortcut || shortcutParam === "wallpaper" || actionParam === "wallpaper";
  }
  function getNextArticlePair(list, filterKey) {
    const fm = FileManager.local();
    const statePath = getCachePath(ROTATION_STATE_FILENAME);
    let state = { currentIndex: -1, filterKey };
    if (fm.fileExists(statePath)) {
      try {
        const parsed = JSON.parse(fm.readString(statePath));
        if (parsed && typeof parsed.currentIndex === "number" && parsed.filterKey === filterKey) {
          state = parsed;
        }
      } catch {
      }
    }
    const now = Date.now();
    const minIntervalMs = ROTATION_INTERVAL_MINUTES * 60 * 1e3;
    const actionParam = typeof args !== "undefined" && args.queryParameters ? args.queryParameters.action : void 0;
    const shortcutParam = getNormalizedShortcutParam();
    const effectiveAction = actionParam || (shortcutParam === "prev" || shortcutParam === "next" ? shortcutParam : void 0);
    let nextIndex = 0;
    let didRotate = true;
    if (effectiveAction === "prev") {
      const baseIdx = state.currentIndex >= 0 ? state.currentIndex : 0;
      nextIndex = (baseIdx - 1 + list.length) % list.length;
    } else if (effectiveAction === "next" || isWallpaperRequest()) {
      const baseIdx = state.currentIndex >= 0 ? state.currentIndex : 0;
      nextIndex = (baseIdx + 1) % list.length;
    } else {
      const shouldHold = state.currentIndex >= 0 && typeof state.lastRotatedAt === "number" && now - state.lastRotatedAt < minIntervalMs;
      if (shouldHold) {
        nextIndex = state.currentIndex % list.length;
        didRotate = false;
      } else {
        nextIndex = (state.currentIndex + 1) % list.length;
      }
    }
    const upcomingIndex = (nextIndex + 1) % list.length;
    try {
      fm.writeString(
        statePath,
        JSON.stringify({
          currentIndex: nextIndex,
          filterKey,
          lastRotatedAt: didRotate ? now : state.lastRotatedAt
        })
      );
    } catch (err) {
      console.warn(`[State Warning] Could not save rotation state: ${err}`);
    }
    return {
      current: list[nextIndex],
      next: list[upcomingIndex],
      currentIndex: nextIndex,
      total: list.length
    };
  }
  function addProgressDots(widget, currentIndex, total) {
    const dotRow = widget.addStack();
    dotRow.layoutHorizontally();
    dotRow.centerAlignContent();
    dotRow.spacing = 4;
    const maxDots = Math.min(total, 15);
    const activeDot = total <= 15 ? currentIndex : Math.floor(currentIndex / total * maxDots);
    for (let i = 0; i < maxDots; i++) {
      const dot = dotRow.addStack();
      const isActive = i === activeDot;
      dot.size = new Size(isActive ? 14 : 5, 4);
      dot.cornerRadius = 2;
      dot.backgroundColor = isActive ? new Color("#38bdf8") : new Color("#475569", 0.65);
    }
    dotRow.addSpacer();
  }
  function formatJapanesePublishedAt(raw) {
    if (!raw) return "";
    const match = raw.trim().match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})/);
    if (!match) return raw;
    const year = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    const day = parseInt(match[3], 10);
    const hour = match[4];
    const min = match[5];
    const pubUtcMs = Date.UTC(year, month - 1, day, parseInt(hour, 10), parseInt(min, 10)) - 9 * 3600 * 1e3;
    const diffMs = Math.max(0, Date.now() - pubUtcMs);
    const diffMin = Math.floor(diffMs / 6e4);
    let relLabel = "";
    if (diffMin < 1) {
      relLabel = "\u305F\u3063\u305F\u4ECA";
    } else if (diffMin < 60) {
      relLabel = `${diffMin}\u5206\u524D`;
    } else {
      const diffHours = Math.floor(diffMin / 60);
      if (diffHours < 24) {
        relLabel = `${diffHours}\u6642\u9593\u524D`;
      } else {
        const diffDays = Math.floor(diffHours / 24);
        relLabel = diffDays === 1 ? "\u6628\u65E5" : `${diffDays}\u65E5\u524D`;
      }
    }
    return `${month}\u6708${day}\u65E5 ${hour}:${min}\uFF08${relLabel}\uFF09`;
  }
  function formatUpdatedTime(raw) {
    const match = raw.trim().match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})/);
    if (!match) {
      return raw.replace(" JST", "");
    }
    return `${parseInt(match[2], 10)}\u6708${parseInt(match[3], 10)}\u65E5 ${match[4]}:${match[5]}\u66F4\u65B0`;
  }
  function ensureParagraphs(text) {
    const trimmed = text.trim();
    if (!trimmed) return "";
    if (trimmed.includes("\n\n")) return trimmed;
    const sentences = trimmed.split(/(?<=[。！？])(?![」』）\)])\s*/).map((s) => s.trim()).filter(Boolean);
    if (sentences.length <= 2) return trimmed;
    const paras = [];
    let buf = [];
    let bufLen = 0;
    for (const s of sentences) {
      buf.push(s);
      bufLen += s.length;
      if (buf.length >= 2 || bufLen >= 130) {
        paras.push(buf.join(""));
        buf = [];
        bufLen = 0;
      }
    }
    if (buf.length > 0) {
      paras.push(buf.join(""));
    }
    return paras.join("\n\n");
  }
  function buildActionUrl(action) {
    try {
      const base = URLScheme.forRunningScript();
      const sep = base.includes("?") ? "&" : "?";
      return `${base}${sep}action=${action}`;
    } catch {
      return "";
    }
  }
  function getFilterLabel(selectedGenres) {
    return selectedGenres.length > 0 ? `${selectedGenres.map((g) => g.toUpperCase()).join("\u30FB")}+\u{1F310}` : "ALL";
  }
  function buildArticleContext(data, isOffline) {
    const widgetParam = typeof args !== "undefined" ? args.widgetParameter : "";
    const rawShortcut = getNormalizedShortcutParam();
    const shortcutGenreParam = rawShortcut && rawShortcut !== "wallpaper" && rawShortcut !== "prev" && rawShortcut !== "next" ? rawShortcut : "";
    const selectedGenres = parseWidgetParameter(widgetParam || shortcutGenreParam);
    const filterKey = selectedGenres.length > 0 ? selectedGenres.join(",") : "all";
    const rotationList = buildRotationList(data.articles, selectedGenres);
    const { current, next, currentIndex, total } = getNextArticlePair(rotationList, filterKey);
    const updatedAt = formatUpdatedTime(data.updated_at);
    return {
      rotationList,
      current,
      next,
      currentIndex,
      total,
      updatedAt,
      isOffline,
      selectedGenres
    };
  }
  async function prepareArticleContext() {
    const { data, isOffline } = await loadArticles();
    return buildArticleContext(data, isOffline);
  }
  function prepareArticleContextSync() {
    const { data, isOffline } = loadArticlesSync();
    return buildArticleContext(data, isOffline);
  }
  function createLockScreenRectangularWidget(current, currentIndex, total) {
    const widget = new ListWidget();
    widget.setPadding(2, 4, 2, 4);
    widget.refreshAfterDate = new Date(Date.now() + ROTATION_INTERVAL_MINUTES * 60 * 1e3);
    try {
      widget.url = URLScheme.forRunningScript();
    } catch {
      widget.url = current.url;
    }
    const headerText = widget.addText(
      `\u26A1 [${current.genreDisplay}] ${currentIndex + 1}/${total}\u4EF6`
    );
    headerText.font = Font.boldSystemFont(10);
    headerText.lineLimit = 1;
    headerText.minimumScaleFactor = 0.85;
    widget.addSpacer(1);
    const titleText = widget.addText(current.title);
    titleText.font = Font.boldSystemFont(11);
    titleText.lineLimit = 2;
    titleText.minimumScaleFactor = 0.85;
    widget.addSpacer(1);
    const sub = current.headlineText || current.summary;
    const subText = widget.addText(`\u{1F4A1} ${sub}`);
    subText.font = Font.systemFont(10);
    subText.lineLimit = 1;
    subText.minimumScaleFactor = 0.85;
    return widget;
  }
  function createLockScreenInlineWidget(current) {
    const widget = new ListWidget();
    widget.refreshAfterDate = new Date(Date.now() + ROTATION_INTERVAL_MINUTES * 60 * 1e3);
    try {
      widget.url = URLScheme.forRunningScript();
    } catch {
      widget.url = current.url;
    }
    const label = `\u26A1 [${current.genreDisplay}] ${current.headlineText || current.title}`;
    widget.addText(label);
    return widget;
  }
  function createLockScreenCircularWidget(currentIndex, total) {
    const widget = new ListWidget();
    widget.refreshAfterDate = new Date(Date.now() + ROTATION_INTERVAL_MINUTES * 60 * 1e3);
    try {
      widget.url = URLScheme.forRunningScript();
    } catch {
    }
    const title = widget.addText("\u26A1 IT");
    title.font = Font.boldSystemFont(11);
    title.centerAlignText();
    const count = widget.addText(`${currentIndex + 1}/${total}`);
    count.font = Font.mediumSystemFont(10);
    count.centerAlignText();
    return widget;
  }
  function createWidget(ctx) {
    const { current, next, currentIndex, total, updatedAt: cleanTime, isOffline, selectedGenres } = ctx;
    const family = config.widgetFamily;
    if (family === "accessoryRectangular") {
      return createLockScreenRectangularWidget(current, currentIndex, total);
    }
    if (family === "accessoryInline") {
      return createLockScreenInlineWidget(current);
    }
    if (family === "accessoryCircular") {
      return createLockScreenCircularWidget(currentIndex, total);
    }
    const widget = new ListWidget();
    widget.setPadding(12, 14, 12, 14);
    widget.refreshAfterDate = new Date(Date.now() + ROTATION_INTERVAL_MINUTES * 60 * 1e3);
    const gradient = new LinearGradient();
    gradient.colors = [new Color("#0f172a"), new Color("#1e1b4b")];
    gradient.locations = [0, 1];
    widget.backgroundGradient = gradient;
    const headerStack = widget.addStack();
    headerStack.layoutHorizontally();
    headerStack.centerAlignContent();
    headerStack.spacing = 6;
    const logoText = headerStack.addText("\u26A1 IT Trend");
    logoText.font = Font.boldSystemFont(13);
    logoText.textColor = new Color("#60a5fa");
    const filterBadge = headerStack.addStack();
    filterBadge.cornerRadius = 4;
    filterBadge.setPadding(2, 6, 2, 6);
    filterBadge.backgroundColor = new Color("#334155", 0.85);
    const filterLabelStr = getFilterLabel(selectedGenres);
    const filterText = filterBadge.addText(filterLabelStr);
    filterText.font = Font.boldSystemFont(9);
    filterText.textColor = new Color("#cbd5e1");
    headerStack.addSpacer();
    const statusStr = isOffline ? `${currentIndex + 1} / ${total}\u4EF6 \u2022 \u30AD\u30E3\u30C3\u30B7\u30E5` : `${currentIndex + 1} / ${total}\u4EF6 \u2022 ${cleanTime}`;
    const statusText = headerStack.addText(statusStr);
    statusText.font = Font.mediumSystemFont(10);
    statusText.textColor = new Color("#94a3b8");
    widget.addSpacer(5);
    addProgressDots(widget, currentIndex, total);
    widget.addSpacer(8);
    const cardStack = widget.addStack();
    cardStack.layoutVertically();
    cardStack.setPadding(10, 12, 10, 12);
    cardStack.cornerRadius = 12;
    cardStack.backgroundColor = new Color("#1e293b", 0.78);
    cardStack.url = current.url;
    const badgeRow = cardStack.addStack();
    badgeRow.layoutHorizontally();
    badgeRow.centerAlignContent();
    badgeRow.spacing = 4;
    const genreMeta = GENRE_META[current.genreCode];
    const genreBadge = badgeRow.addStack();
    genreBadge.cornerRadius = 4;
    genreBadge.setPadding(2, 6, 2, 6);
    genreBadge.backgroundColor = new Color(genreMeta.color, 0.28);
    const genreText = genreBadge.addText(current.genreDisplay);
    genreText.font = Font.boldSystemFont(9);
    genreText.textColor = new Color(genreMeta.color);
    genreText.lineLimit = 1;
    const sourceBadge = badgeRow.addStack();
    sourceBadge.cornerRadius = 4;
    sourceBadge.setPadding(2, 5, 2, 5);
    const isZenn = current.source.toLowerCase().includes("zenn");
    sourceBadge.backgroundColor = new Color(isZenn ? "#3ea8ff" : "#ef4444", 0.22);
    const sourceText = sourceBadge.addText(current.source.toUpperCase());
    sourceText.font = Font.boldSystemFont(9);
    sourceText.textColor = new Color(isZenn ? "#7dd3fc" : "#fca5a5");
    sourceText.lineLimit = 1;
    if (current.isDiscovery) {
      const discoveryBadge = badgeRow.addStack();
      discoveryBadge.cornerRadius = 4;
      discoveryBadge.setPadding(2, 5, 2, 5);
      discoveryBadge.backgroundColor = new Color("#f59e0b", 0.25);
      const discoveryText = discoveryBadge.addText("\u2728 \u6CE8\u76EE\u67A0");
      discoveryText.font = Font.boldSystemFont(9);
      discoveryText.textColor = new Color("#fcd34d");
      discoveryText.lineLimit = 1;
    }
    badgeRow.addSpacer();
    const formattedPub = formatJapanesePublishedAt(current.published_at);
    if (formattedPub) {
      const pubText = badgeRow.addText(`\u{1F552} ${formattedPub}`);
      pubText.font = Font.mediumSystemFont(9);
      pubText.textColor = new Color("#94a3b8");
      pubText.lineLimit = 1;
      pubText.minimumScaleFactor = 0.75;
      pubText.rightAlignText();
    }
    cardStack.addSpacer(6);
    const titleText = cardStack.addText(current.title);
    titleText.font = Font.boldSystemFont(14);
    titleText.textColor = new Color("#f8fafc");
    titleText.lineLimit = 4;
    titleText.minimumScaleFactor = 0.75;
    if (current.headlineText && current.headlineText !== current.title) {
      cardStack.addSpacer(5);
      const headlineText = cardStack.addText(`\u{1F4A1} ${current.headlineText}`);
      headlineText.font = Font.boldSystemFont(11);
      headlineText.textColor = new Color("#38bdf8");
      headlineText.lineLimit = 2;
      headlineText.minimumScaleFactor = 0.85;
    }
    cardStack.addSpacer(6);
    const summaryText = cardStack.addText(ensureParagraphs(current.summary));
    summaryText.font = Font.systemFont(11);
    summaryText.textColor = new Color("#e2e8f0");
    summaryText.lineLimit = 9;
    summaryText.minimumScaleFactor = 0.8;
    widget.addSpacer();
    const footerStack = widget.addStack();
    footerStack.layoutHorizontally();
    footerStack.centerAlignContent();
    footerStack.setPadding(3, 0, 0, 0);
    footerStack.spacing = 6;
    const prevBtn = footerStack.addStack();
    prevBtn.setPadding(2, 6, 2, 6);
    prevBtn.cornerRadius = 5;
    prevBtn.backgroundColor = new Color("#334155", 0.85);
    const prevUrl = buildActionUrl("prev");
    if (prevUrl) prevBtn.url = prevUrl;
    const prevText = prevBtn.addText("\u2190");
    prevText.font = Font.boldSystemFont(10);
    prevText.textColor = new Color("#e2e8f0");
    const nextInfoStack = footerStack.addStack();
    nextInfoStack.layoutHorizontally();
    nextInfoStack.centerAlignContent();
    nextInfoStack.spacing = 4;
    nextInfoStack.url = next.url;
    const nextLabel = nextInfoStack.addText("NEXT \u25B8");
    nextLabel.font = Font.boldSystemFont(9);
    nextLabel.textColor = new Color("#38bdf8");
    const nextTitle = nextInfoStack.addText(`[${next.genreDisplay}] ${next.title}`);
    nextTitle.font = Font.systemFont(9);
    nextTitle.textColor = new Color("#94a3b8");
    nextTitle.lineLimit = 1;
    nextTitle.minimumScaleFactor = 0.8;
    footerStack.addSpacer();
    const nextBtn = footerStack.addStack();
    nextBtn.setPadding(2, 6, 2, 6);
    nextBtn.cornerRadius = 5;
    nextBtn.backgroundColor = new Color("#334155", 0.85);
    const nextUrl = buildActionUrl("next");
    if (nextUrl) nextBtn.url = nextUrl;
    const nextBtnText = nextBtn.addText("\u2192");
    nextBtnText.font = Font.boldSystemFont(10);
    nextBtnText.textColor = new Color("#e2e8f0");
    return widget;
  }
  function lerpRgbColor(c1, c2, t, alpha = 1) {
    const clampByte = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
    const r = clampByte(c1[0] + (c2[0] - c1[0]) * t);
    const g = clampByte(c1[1] + (c2[1] - c1[1]) * t);
    const b = clampByte(c1[2] + (c2[2] - c1[2]) * t);
    return new Color(`#${r}${g}${b}`, alpha);
  }
  function fillRoundedRect(dc, rect, radius, color) {
    const path = new Path();
    path.addRoundedRect(rect, radius, radius);
    dc.addPath(path);
    dc.setFillColor(color);
    dc.fillPath();
  }
  function strokeRoundedRect(dc, rect, radius, color, lineWidth) {
    const path = new Path();
    path.addRoundedRect(rect, radius, radius);
    dc.addPath(path);
    dc.setStrokeColor(color);
    dc.setLineWidth(lineWidth);
    dc.strokePath();
  }
  function drawWallpaperBackground(dc, width, height) {
    const stops = [
      [9, 13, 24],
      [15, 23, 42],
      [30, 27, 75],
      [9, 13, 24]
    ];
    const bands = 42;
    const bandH = Math.ceil(height / bands) + 2;
    for (let i = 0; i < bands; i++) {
      const progress = i / (bands - 1) * (stops.length - 1);
      const idx = Math.min(stops.length - 2, Math.floor(progress));
      const localT = progress - idx;
      dc.setFillColor(lerpRgbColor(stops[idx], stops[idx + 1], localT));
      dc.fillRect(new Rect(0, Math.floor(i * height / bands), width, bandH));
    }
    dc.setFillColor(new Color("#3b82f6", 0.1));
    dc.fillEllipse(new Rect(680, 560, 580, 580));
    dc.setFillColor(new Color("#8b5cf6", 0.09));
    dc.fillEllipse(new Rect(-140, 1760, 640, 640));
  }
  function estimateDisplayUnits(text) {
    let units = 0;
    for (let i = 0; i < text.length; i++) {
      const code = text.charCodeAt(i);
      units += code >= 32 && code <= 126 ? 0.58 : 1;
    }
    return units;
  }
  function estimateWrappedLineCount(text, unitsPerLine) {
    const lines = text.split(/\n/);
    let total = 0;
    for (const line of lines) {
      if (!line) {
        total += 1;
        continue;
      }
      total += Math.max(1, Math.ceil(estimateDisplayUnits(line) * 1.12 / unitsPerLine));
    }
    return total;
  }
  function truncateByUnits(text, maxUnits) {
    let units = 0;
    let out = "";
    for (const ch of Array.from(text)) {
      const u = estimateDisplayUnits(ch);
      if (units + u > maxUnits - 1) {
        return `${out}\u2026`;
      }
      out += ch;
      units += u;
    }
    return out;
  }
  function drawPillBadge(dc, label, x, y, height, fontSize, bgColor, textColor) {
    const pillW = Math.max(height, Math.ceil(estimateDisplayUnits(label) * fontSize * 0.96 + 30));
    fillRoundedRect(dc, new Rect(x, y, pillW, height), 10, bgColor);
    dc.setFont(Font.boldSystemFont(fontSize));
    dc.setTextColor(textColor);
    dc.setTextAlignedCenter();
    const textY = y + Math.max(2, Math.round((height - fontSize * 1.25) / 2));
    dc.drawTextInRect(label, new Rect(x, textY, pillW, height - (textY - y)));
    return pillW;
  }
  function createWallpaperImage(ctx) {
    const W = 1179;
    const H = 2556;
    const dc = new DrawContext();
    dc.size = new Size(W, H);
    dc.opaque = true;
    dc.respectScreenScale = false;
    drawWallpaperBackground(dc, W, H);
    const cardX = 48;
    const cardY = 790;
    const cardW = W - cardX * 2;
    const cardH = 1410;
    const padX = 48;
    const innerX = cardX + padX;
    const innerW = cardW - padX * 2;
    fillRoundedRect(dc, new Rect(cardX, cardY, cardW, cardH), 38, new Color("#0f172a", 0.88));
    strokeRoundedRect(dc, new Rect(cardX, cardY, cardW, cardH), 38, new Color("#38bdf8", 0.28), 2);
    const { current, next, currentIndex, total, updatedAt, isOffline, selectedGenres } = ctx;
    if (!current) {
      dc.setFont(Font.boldSystemFont(34));
      dc.setTextColor(new Color("#f8fafc"));
      dc.setTextAlignedCenter();
      dc.drawTextInRect("\u8868\u793A\u3067\u304D\u308B\u8A18\u4E8B\u304C\u3042\u308A\u307E\u305B\u3093", new Rect(innerX, cardY + 640, innerW, 80));
      return dc.getImage();
    }
    dc.setFont(Font.boldSystemFont(30));
    dc.setTextColor(new Color("#60a5fa"));
    dc.setTextAlignedLeft();
    dc.drawTextInRect("\u26A1 IT Trend", new Rect(innerX, 834, 210, 42));
    const filterLabel = truncateByUnits(getFilterLabel(selectedGenres), 14);
    const filterPillW = drawPillBadge(
      dc,
      filterLabel,
      innerX + 216,
      834,
      36,
      20,
      new Color("#334155", 0.9),
      new Color("#cbd5e1")
    );
    const statusStr = isOffline ? `${currentIndex + 1} / ${total}\u4EF6 \u2022 \u30AD\u30E3\u30C3\u30B7\u30E5` : `${currentIndex + 1} / ${total}\u4EF6 \u2022 ${updatedAt}`;
    const statusStartX = Math.max(216 + filterPillW + 14, 520);
    dc.setFont(Font.mediumSystemFont(23));
    dc.setTextColor(new Color("#94a3b8"));
    dc.setTextAlignedRight();
    dc.drawTextInRect(statusStr, new Rect(innerX + statusStartX, 839, innerW - statusStartX, 34));
    const maxDots = Math.min(Math.max(total, 1), 15);
    const activeDot = total <= 15 ? currentIndex : Math.floor(currentIndex / total * maxDots);
    let dotX = innerX;
    for (let i = 0; i < maxDots; i++) {
      const isActive = i === activeDot;
      const dotW = isActive ? 42 : 16;
      fillRoundedRect(
        dc,
        new Rect(dotX, 892, dotW, 10),
        5,
        isActive ? new Color("#38bdf8") : new Color("#475569", 0.65)
      );
      dotX += dotW + 10;
    }
    let badgeX = innerX;
    const badgeY = 924;
    const genreMeta = GENRE_META[current.genreCode];
    badgeX += drawPillBadge(
      dc,
      current.genreDisplay,
      badgeX,
      badgeY,
      40,
      22,
      new Color(genreMeta.color, 0.26),
      new Color(genreMeta.color)
    ) + 12;
    const isZenn = current.source.toLowerCase().includes("zenn");
    badgeX += drawPillBadge(
      dc,
      current.source.toUpperCase(),
      badgeX,
      badgeY,
      40,
      22,
      new Color(isZenn ? "#3ea8ff" : "#ef4444", 0.22),
      new Color(isZenn ? "#7dd3fc" : "#fca5a5")
    ) + 12;
    if (current.isDiscovery) {
      badgeX += drawPillBadge(
        dc,
        "\u2728 \u6CE8\u76EE\u67A0",
        badgeX,
        badgeY,
        40,
        22,
        new Color("#f59e0b", 0.25),
        new Color("#fcd34d")
      ) + 12;
    }
    const formattedPub = formatJapanesePublishedAt(current.published_at);
    if (formattedPub && badgeX < innerX + innerW - 140) {
      dc.setFont(Font.mediumSystemFont(22));
      dc.setTextColor(new Color("#94a3b8"));
      dc.setTextAlignedRight();
      dc.drawTextInRect(`\u{1F552} ${formattedPub}`, new Rect(badgeX, 930, innerX + innerW - badgeX, 34));
    }
    let curY = 992;
    const titleLines = Math.min(4, estimateWrappedLineCount(current.title, 22.5));
    const titleH = titleLines * 54 + 6;
    dc.setFont(Font.boldSystemFont(40));
    dc.setTextColor(new Color("#f8fafc"));
    dc.setTextAlignedLeft();
    dc.drawTextInRect(current.title, new Rect(innerX, curY, innerW, titleH));
    curY += titleH + 14;
    if (current.headlineText && current.headlineText !== current.title) {
      const hlStr = `\u{1F4A1} ${current.headlineText}`;
      const hlLines = Math.min(2, estimateWrappedLineCount(hlStr, 31.5));
      const hlBoxH = hlLines * 38 + 20;
      fillRoundedRect(dc, new Rect(innerX, curY, innerW, hlBoxH), 14, new Color("#0ea5e9", 0.13));
      fillRoundedRect(dc, new Rect(innerX, curY + 6, 6, hlBoxH - 12), 3, new Color("#38bdf8"));
      dc.setFont(Font.boldSystemFont(28));
      dc.setTextColor(new Color("#38bdf8"));
      dc.setTextAlignedLeft();
      dc.drawTextInRect(hlStr, new Rect(innerX + 22, curY + 10, innerW - 36, hlBoxH - 14));
      curY += hlBoxH + 18;
    }
    dc.setFillColor(new Color("#334155", 0.8));
    dc.fillRect(new Rect(innerX, curY, innerW, 2));
    curY += 22;
    const footerTopY = 2116;
    const bodyMaxY = footerTopY - 14;
    const availableBodyH = Math.max(120, bodyMaxY - curY);
    const paragraphs = ensureParagraphs(current.summary).split(/\n{2,}/).filter((p) => p.trim().length > 0);
    const fontPresets = [
      { size: 31, lineH: 45, uPerLine: 30.2, gap: 20 },
      { size: 28, lineH: 40, uPerLine: 33.5, gap: 17 },
      { size: 25, lineH: 36, uPerLine: 37.5, gap: 14 }
    ];
    let chosen = fontPresets[fontPresets.length - 1];
    for (const preset of fontPresets) {
      let neededH = 0;
      for (let i = 0; i < paragraphs.length; i++) {
        neededH += estimateWrappedLineCount(paragraphs[i], preset.uPerLine) * preset.lineH;
        if (i < paragraphs.length - 1) neededH += preset.gap;
      }
      if (neededH <= availableBodyH) {
        chosen = preset;
        break;
      }
    }
    dc.setFont(Font.systemFont(chosen.size));
    dc.setTextColor(new Color("#e2e8f0"));
    dc.setTextAlignedLeft();
    for (const para of paragraphs) {
      const remainingH = bodyMaxY - curY;
      if (remainingH < chosen.lineH) break;
      const estH = estimateWrappedLineCount(para, chosen.uPerLine) * chosen.lineH + 6;
      const drawH = Math.min(estH, remainingH);
      dc.drawTextInRect(para, new Rect(innerX, curY, innerW, drawH));
      curY += drawH + chosen.gap;
    }
    dc.setFillColor(new Color("#334155", 0.8));
    dc.fillRect(new Rect(innerX, footerTopY, innerW, 2));
    dc.setFont(Font.boldSystemFont(24));
    dc.setTextColor(new Color("#38bdf8"));
    dc.setTextAlignedLeft();
    dc.drawTextInRect("NEXT \u25B8", new Rect(innerX, footerTopY + 22, 118, 36));
    const nextSummary = truncateByUnits(`[${next.genreDisplay}] ${next.title}`, 34);
    dc.setFont(Font.systemFont(24));
    dc.setTextColor(new Color("#94a3b8"));
    dc.setTextAlignedLeft();
    dc.drawTextInRect(nextSummary, new Rect(innerX + 120, footerTopY + 22, innerW - 120, 36));
    dc.setFont(Font.mediumSystemFont(22));
    dc.setTextColor(new Color("#94a3b8", 0.78));
    dc.setTextAlignedCenter();
    dc.drawTextInRect(
      "\u{1F4A1} \u80CC\u9762\u30BF\u30C3\u30D7\u3084\u30B7\u30E7\u30FC\u30C8\u30AB\u30C3\u30C8\u5B9F\u884C\u3067\u6B21\u306E\u8A18\u4E8B\u30AB\u30FC\u30C9\u3078\u66F4\u65B0",
      new Rect(cardX, cardY + cardH + 18, cardW, 34)
    );
    return dc.getImage();
  }
  async function presentInteractiveReader(list, startIndex, updatedAt, selectedGenres) {
    const payloadJson = JSON.stringify(
      list.map((art) => ({
        title: art.title,
        url: art.url,
        source: art.source,
        genreCode: art.genreCode,
        genreDisplay: art.genreDisplay,
        headlineText: art.headlineText,
        summary: ensureParagraphs(art.summary),
        isDiscovery: art.isDiscovery,
        publishedText: formatJapanesePublishedAt(art.published_at)
      }))
    ).replace(/</g, "\\u003c");
    const filterBadgeText = selectedGenres.length > 0 ? `${selectedGenres.map((g) => g.toUpperCase()).join("\u30FB")}+\u{1F310}` : "ALL";
    const html = `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Hiragino Sans", sans-serif;
    background: linear-gradient(180deg, #0f172a 0%, #1e1b4b 100%);
    color: #f8fafc;
    min-height: 100vh;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .header { display: flex; align-items: center; gap: 8px; font-size: 13px; }
  .logo { font-weight: 700; color: #60a5fa; }
  .badge-filter {
    background: rgba(51,65,85,0.85); color: #cbd5e1;
    padding: 2px 7px; border-radius: 5px; font-size: 10px; font-weight: 700;
  }
  .status { margin-left: auto; color: #94a3b8; font-size: 11px; }
  .card {
    flex: 1; display: flex; flex-direction: column; gap: 10px;
    background: rgba(30,41,59,0.82); border: 1px solid rgba(255,255,255,0.08);
    border-radius: 14px; padding: 14px; min-height: 0;
  }
  .meta-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
  .tag { padding: 2px 7px; border-radius: 5px; font-size: 11px; font-weight: 700; }
  .pub { margin-left: auto; font-size: 11px; color: #94a3b8; }
  .title { font-size: 18px; font-weight: 700; line-height: 1.4; color: #f8fafc; }
  .headline { font-size: 13px; font-weight: 700; line-height: 1.5; color: #38bdf8; }
  .summary-box {
    flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch;
    font-size: 14px; line-height: 1.7; color: #e2e8f0;
    padding-right: 4px; border-top: 1px solid rgba(255,255,255,0.07); padding-top: 10px;
  }
  .summary-box p { margin-bottom: 10px; }
  .summary-box p:last-child { margin-bottom: 0; }
  .actions { display: flex; gap: 8px; }
  .btn {
    padding: 10px 14px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.12);
    background: rgba(30,41,59,0.9); color: #f8fafc; font-size: 13px; font-weight: 600;
    text-decoration: none; text-align: center;
  }
  .btn-primary { background: #2563eb; border-color: #3b82f6; flex: 1; }
  .footer {
    display: flex; align-items: center; gap: 8px; padding: 6px 4px;
    border-top: 1px solid rgba(255,255,255,0.08);
  }
  .next-label { font-size: 11px; font-weight: 700; color: #38bdf8; flex-shrink: 0; }
  .marquee-wrap { flex: 1; overflow: hidden; white-space: nowrap; position: relative; }
  .marquee-track {
    display: inline-block; padding-left: 100%;
    animation: marquee-rtl 14s linear infinite;
    font-size: 12px; color: #cbd5e1; text-decoration: none;
  }
  .marquee-wrap:hover .marquee-track { animation-play-state: paused; }
  @keyframes marquee-rtl {
    0% { transform: translateX(0%); }
    100% { transform: translateX(-100%); }
  }
</style>
</head>
<body>
  <div class="header">
    <span class="logo">\u26A1 IT Trend Reader</span>
    <span class="badge-filter">${filterBadgeText}</span>
    <span id="status" class="status"></span>
  </div>
  <div class="card">
    <div id="meta" class="meta-row"></div>
    <div id="title" class="title"></div>
    <div id="headline" class="headline"></div>
    <div id="summary" class="summary-box"></div>
  </div>
  <div class="actions">
    <button class="btn" onclick="move(-1)">\u2190 \u524D\u306E\u8A18\u4E8B</button>
    <a id="open-link" class="btn btn-primary" href="#">\u5143\u8A18\u4E8B\u3092\u958B\u304F \u2197</a>
    <button class="btn" onclick="move(1)">\u6B21\u306E\u8A18\u4E8B \u2192</button>
  </div>
  <div class="footer">
    <span class="next-label">NEXT \u25B8</span>
    <div class="marquee-wrap">
      <a id="next-marquee" class="marquee-track" href="#"></a>
    </div>
  </div>
<script>
  const ITEMS = ${payloadJson};
  const COLORS = ${JSON.stringify(GENRE_META)};
  let idx = ${startIndex};
  function render() {
    const cur = ITEMS[idx];
    const nxt = ITEMS[(idx + 1) % ITEMS.length];
    document.getElementById("status").textContent = (idx + 1) + " / " + ITEMS.length + "\u4EF6 \u2022 ${updatedAt}";
    const meta = COLORS[cur.genreCode] || COLORS.other;
    let badges = '<span class="tag" style="background:rgba(139,92,246,0.22);color:' + meta.color + '">' + cur.genreDisplay + '</span>';
    const isZenn = cur.source.toLowerCase().includes("zenn");
    badges += '<span class="tag" style="background:' + (isZenn ? "rgba(62,168,255,0.22);color:#7dd3fc" : "rgba(239,68,68,0.22);color:#fca5a5") + '">' + cur.source.toUpperCase() + '</span>';
    if (cur.isDiscovery) badges += '<span class="tag" style="background:rgba(245,158,11,0.25);color:#fcd34d">\u2728 \u6CE8\u76EE\u67A0</span>';
    if (cur.publishedText) badges += '<span class="pub">\u{1F552} ' + cur.publishedText + '</span>';
    document.getElementById("meta").innerHTML = badges;
    document.getElementById("title").textContent = cur.title;
    const hlEl = document.getElementById("headline");
    if (cur.headlineText && cur.headlineText !== cur.title) {
      hlEl.textContent = "\u{1F4A1} " + cur.headlineText;
      hlEl.style.display = "block";
    } else {
      hlEl.style.display = "none";
    }
    const sumEl = document.getElementById("summary");
    sumEl.innerHTML = "";
    cur.summary.split(/\\n\\n+/).forEach(function(para) {
      const t = para.trim();
      if (!t) return;
      const p = document.createElement("p");
      p.textContent = t;
      sumEl.appendChild(p);
    });
    sumEl.scrollTop = 0;
    document.getElementById("open-link").href = cur.url;
    const mEl = document.getElementById("next-marquee");
    mEl.textContent = "[" + nxt.genreDisplay + "] " + nxt.title;
    mEl.href = nxt.url;
    mEl.style.animation = "none";
    mEl.offsetHeight;
    mEl.style.animation = "";
  }
  function move(d) {
    idx = (idx + d + ITEMS.length) % ITEMS.length;
    render();
  }
  render();
<\/script>
</body>
</html>`;
    const wv = new WebView();
    wv.shouldAllowRequest = (req) => {
      if (req.url && req.url.startsWith("http")) {
        Safari.openInApp(req.url, true);
        return false;
      }
      return true;
    };
    await wv.loadHTML(html);
    await wv.present(false);
  }
  function runSyncOrAsync() {
    if (isWallpaperRequest()) {
      const ctx = prepareArticleContextSync();
      const wallpaperImage = createWallpaperImage(ctx);
      Script.setShortcutOutput(wallpaperImage);
      Script.complete();
      return;
    }
    if (config.runsInWidget || config.runsInAccessoryWidget) {
      const ctx = prepareArticleContextSync();
      const widget = createWidget(ctx);
      Script.setWidget(widget);
      Script.complete();
      return;
    }
    return (async () => {
      const ctx = await prepareArticleContext();
      await presentInteractiveReader(
        ctx.rotationList,
        ctx.currentIndex,
        ctx.updatedAt,
        ctx.selectedGenres
      );
      Script.complete();
    })();
  }
  runSyncOrAsync();
})();
