// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-14 00:44:49 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"AIエージェントにWebのファイルを取得させるリスクについて考える","url":"https://zenn.dev/layerx/articles/65b4828efcaee2","source":"Hatena","published_at":"2026-12-13 21:41","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIエージェントにWebファイル取得を許可するセキュリティリスク","summary":"AIエージェントにWeb上の資料を読み込ませる機能は、セキュリティ上の重大なリスクを孕んでいます。特に「非公開データへのアクセス」「信頼できないコンテンツの読み込み」「外部通信」が組み合わさると、間接プロンプトインジェクションによる情報漏えいや乗っ取りの危険性が高まります。\n\n対策として、インジェクションを前提とした防御的な構成が必要です。モデルの改良だけでは解決できないため、ツール実行時の制約強化や、被害を最小限に抑えるためのアーキテクチャ設計が不可欠であると警鐘を鳴らしています。","importance":9},{"title":"リグレッションテストほぼ自動化したやで (^_^)v","url":"https://zenn.dev/kauche/articles/8bf74bb1e73085","source":"Hatena","published_at":"2026-12-13 21:50","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"カウシェがAIエージェント活用でリグレッションテストをほぼ自動化","summary":"カウシェでは、AIエージェントを活用し、これまで手動で行っていたリグレッションテストをほぼ自動化することに成功しました。テストコードで担保できる範囲を整理し、OSごとの重複確認を削減した上で、Claude Codeとadbを組み合わせて自動実行を実現しています。\n\nポイントは、いきなり自動化せず「やらなくていい確認」を減らしたこと、判断基準をAIスキルに落とし込んだこと、そして実行のたびに振り返り改善を繰り返したことです。これにより、リリース全体のボトルネックを解消し、開発スピードの向上を実現しています。","importance":8},{"title":"28卒から始まる、ホワイトカラーの就職氷河期 ― AIが消した「新人の仕事」｜久松剛","url":"https://comemo.nikkei.com/n/ne8180f317e4a","source":"Hatena","published_at":"2026-12-13 14:58","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIの台頭で若手の業務が消失、ホワイトカラー就職氷河期の到来","summary":"AIの普及により、新卒や第二新卒がこれまで担ってきた議事録作成や情報収集といった業務が消失し、ホワイトカラーの就職氷河期が到来しつつあります。企業は新卒に求める人物像の定義に苦慮しており、採用の二極化が加速しています。\n\n今後は、AIに代替されないコア領域の研究者や、ビジネス課題を解決できるFDE（Forward Deployed Engineer）のような人材が求められる一方、ジュニア層のエンジニアや定型事務職の求人は減少傾向にあります。学生はAIに頼り切るのではなく、実務を通じたスキルの再定義が求められています。","importance":8},{"title":"劣モジュラ最適化の紹介！","url":"https://zenn.dev/jiro3141/articles/ecbaf9e25efb51","source":"Zenn","published_at":"2026-12-12 18:58","genre":"other","genre_label":"総合・その他IT","headline":"組合せ最適化の重要概念「劣モジュラ性」の基礎と応用","summary":"「限界利得の減少性」という性質を持つ「劣モジュラ関数」について、その数学的定義と最適化手法を解説しています。フルーツの満足度やWi-Fiルーターの設置場所最適化など、身近な問題が劣モジュラ性として定式化できることを示しています。\n\n劣モジュラ関数の最大化はNP-hardですが、近似アルゴリズムを用いることで実用的な解を得ることが可能です。一方で最小化は多項式時間で厳密解が求められるという興味深い性質があり、組合せ最適化を学ぶエンジニアにとって非常に重要な概念です。","importance":6},{"title":"Android CLIの隠し機能apksimで、エミュレータなしにAPKを動かしてCIでUIテストを回す","url":"https://zenn.dev/syarihu/articles/bbfb782fef0ebc","source":"Zenn","published_at":"2026-12-13 07:47","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Android CLIの隠し機能「apksim」でエミュレータなしの高速UIテストを実現","summary":"Android CLIに含まれる実験的な機能「apksim」を活用し、エミュレータを起動せずにAPKを直接実行する方法を紹介しています。VMやシステムイメージのロードを省略できるため、CI環境でのUIテスト時間を劇的に短縮可能です。\n\n本機能はAndroid 17のフレームワークをローカルで動かす仕組みで、EspressoやComposeのテストも実行可能です。ただし、公式ドキュメントのない実験的機能であり、仕様変更の可能性がある点には注意が必要です。CIの高速化を求めるAndroidエンジニアにとって非常に強力な選択肢となります。","importance":8},{"title":"情報漏洩の多くは「認可」の書き忘れ？ ── Azure や AWS に任せたら防げるかを調べてみた","url":"https://zenn.dev/zundamon_it/articles/forgotten-authz-azure-aws","source":"Zenn","published_at":"2026-12-13 11:19","genre":"web","genre_label":"Web開発・言語","headline":"情報漏洩の主因「認可」の書き忘れをマネージドサービスで防ぐ","summary":"Webアプリにおける情報漏洩の多くは、ログイン後の「認可（誰がどのデータにアクセスしてよいか）」の設計・実装不足に起因する。本記事では、AzureやAWSのマネージドサービスを活用することで、このリスクを軽減できるかを検証した。\n\nログイン機能（認証）があっても、URLのIDを書き換えるだけで他人のデータが見えてしまう脆弱性は頻発している。IDaaSやDBのアクセス制御を適切に設定することで、コードの書き忘れがあっても被害を最小限に抑えることが可能だ。技術的な対策だけでなく、設計段階での「認可」の重要性が強調されている。","importance":7},{"title":"ウォンテッドリー、不正アクセスで全サービスを一時停止　名刺管理の「Wantedly People」も","url":"https://japan.cnet.com/article/35256282/","source":"Hatena","published_at":"2026-12-13 20:56","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ウォンテッドリーが不正アクセスで全サービスを一時停止","summary":"ウォンテッドリーは12月13日、第三者による不正アクセスを確認し、ビジネスSNS「Wantedly」を含む全サービスを一時停止しました。被害拡大防止のための措置であり、情報漏えいの有無や原因については現在調査中です。\n\n名刺管理アプリ「Wantedly People」や採用管理システムなど、主要サービスが利用不能となっており、再開時期は未定です。同社は関係当局への報告とシステムの復旧を急いでおり、利用者に影響が出る場合は個別に連絡するとしています。","importance":9},{"title":"2026年の買い物 - Magnolia Tech","url":"https://blog.magnolia.tech/entry/2026/12/13/113500","source":"Hatena","published_at":"2026-12-13 13:09","genre":"other","genre_label":"総合・その他IT","headline":"エンジニアの2026年買い物記録：ガジェットから業務効率化ツールまで","summary":"技術コミュニティの運営や個人開発を行うエンジニアによる、2026年の購入品まとめ。コミュニティグッズから、実用的なIT機器まで幅広いアイテムが紹介されている。\n\n特に、NFC対応の電子ペーパーディスプレイ「Santek EZ Sign」による自己紹介の効率化や、セキュリティキー「YubiKey」、2.5GbE対応のネットワークHDD、CiscoのWi-Fiアクセスポイントなど、開発環境やセキュリティを強化するガジェットが注目されている。個人のライフスタイルと技術的関心が交差する興味深い記録となっている。","importance":4},{"title":"家の中の仕事はローカル LLM、外に出す文はクラウド：自宅 Mac mini で 30 日 749 回の振り分け記録","url":"https://zenn.dev/aynyan/articles/hybrid-llm-local-cloud-routing","source":"Zenn","published_at":"2026-12-13 21:45","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ローカルLLMとクラウドを使い分け、AIエージェント開発を最適化","summary":"個人開発者が自宅のMac miniで運用するAIエージェント環境において、タスクの性質に応じてローカルLLM（Ollama）とクラウドLLM（Claude）を使い分ける手法が紹介されています。\n\n「家の外に出すか」「キャラの口調が必要か」「大量に回るか」という3つの問いに基づき、コストと品質を最適化しています。ローカルモデルは大量の下ごしらえや内部用タスクに、クラウドは対外的な文章作成に割り当てることで、定額プランの枠を節約しつつ効率的な自動化を実現しました。","importance":7},{"title":"コンテキストスイッチとの戦い","url":"https://zenn.dev/s_yoshida/articles/context-switch-battle","source":"Zenn","published_at":"2026-12-12 06:10","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"Claude Codeのセッション管理を統合し、タスクと作業の切り替え負担を軽減する手法","summary":"開発者が複数のClaude Codeセッションを並列運用する際の、タスクとセッションの対応付けや画面切り替えの負担を解消するための環境改善事例。タスク管理アプリにターミナルを埋め込み、タスクとセッションを紐付けることで、脳の認知負荷を大幅に削減した。\n\nさらに、タスクに親子関係を持たせ、親セッションが子セッションの進捗管理や質問対応を仲介する仕組みを導入。これにより、並列作業時の意識の切り替えコストを最小化し、開発効率を向上させている。","importance":7},{"title":"RemotionとClaude Codeで、アプリの機能説明動画を音声付きでいい感じに自動生成するコツ","url":"https://blog.craftz.dog/how-i-auto-generate-narrated-feature-videos-for-my-app-with-remotion-and-claude-code/","source":"Hatena","published_at":"2026-12-13 10:28","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Claude CodeとRemotionでアプリ説明動画を自動生成","summary":"個人開発者が、アプリのリリース告知やユーザーマニュアル用の動画制作をClaude CodeとRemotionを用いて自動化した事例。動画制作の負担を減らし、効率的に高品質なチュートリアルを生成する手法を解説している。\n\nRemotionはReactで動画を生成できるため、AIとの相性が非常に良い。開発者はバージョンごとの変更点をまとめたノートをAIに読み込ませ、アニメーションや操作説明をコードベースで生成させる。マスコットキャラクターの活用や、透過動画の合成など、個人開発者でもプロ並みの動画を制作するための具体的なノウハウが紹介されている。","importance":6},{"title":"生成AIを使ってちゃんとテックブログを書く","url":"https://zenn.dev/levtech/articles/how-to-write-zenn-at-2026-11","source":"Zenn","published_at":"2026-12-10 12:00","genre":"other","genre_label":"総合・その他IT","headline":"生成AIを組み込んだテックブログ執筆術：企画から校正までのプロセス再構築","summary":"生成AIを活用してテックブログや雑誌連載を執筆する際の手法を整理。執筆工程を「企画・調査・構成」と「執筆・校正・編集」に分け、前者の思考プロセスにAIをどう組み込むかを解説している。\n\n特に、既存の議論の整理やパンチラインの抽出にAIを活用し、自分のモヤモヤを言語化するプロセスを重視。AIを単なる文章生成ツールとしてではなく、思考の壁打ち相手として活用することで、質の高い記事を効率的に書くための実践的な知見を共有している。","importance":6},{"title":"AI が書いたコードを人間はどこまで把握すべきか？ Lean 4 と PBT から考える仕様と実装を揃える工夫","url":"https://zenn.dev/lambda_funtaro/articles/lean4-spec-and-impl-separation","source":"Zenn","published_at":"2026-12-11 16:26","genre":"web","genre_label":"Web開発・言語","headline":"AI生成コードの信頼性を担保する：Lean 4とPBTによる仕様と実装の分離","summary":"AIが生成する膨大なコードに対し、人間がどこまで把握すべきかという課題を、Lean 4の依存型を用いた仕様と実装の分離という観点から解説。型に仕様を刻むことで、実装が仕様から逸脱した際にコンパイルエラーで検知できる仕組みを提案している。\n\nまた、TypeScript等の一般的な言語でも、仕様を「擬似的な型」として残し、Differential PBT（差分ランダムテスト）を組み合わせることで、同様の安全性を確保する現実的なアプローチを提示している。","importance":9},{"title":"【重要】JPRSサーバー証明書発行サービスをご利用中のみなさまへ - サーバー証明書のシリアル番号に関するインシデントの発生に伴うサーバー証明書の失効対応に関するお詫びとご対応のお願い - / JPRS","url":"https://jprs.jp/pubcert/info/notice/20261213-certificate-reissue.html","source":"Hatena","published_at":"2026-12-13 14:51","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"JPRSサーバー証明書発行サービスでシリアル番号不備による失効対応","summary":"JPRSサーバー証明書発行サービスにおいて、シリアル番号生成プログラムが業界基準（CA/Browser Forum）の要件を満たしていないことが判明しました。これを受け、対象となるサーバー証明書が2026年12月19日に順次失効されます。\n\n2026年11月5日以前に発行された有効な証明書が対象であり、期限までに新しい証明書への入れ替えが必要です。ACME対応版を利用している場合は自動更新が可能ですが、利用者は早急な確認と対応が求められています。","importance":9},{"title":"Antigravityのスウォーム開発環境にLeanの形式検証を導入する","url":"https://zenn.dev/google_cloud_jp/articles/antigravity-lean-spec-check","source":"Zenn","published_at":"2026-12-13 12:33","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントの仕様抜け穴を防ぐLean形式検証の導入","summary":"AIエージェントによるスウォーム開発において、自然言語の仕様書に起因する「抜け穴」が課題となっている。これに対し、定理証明支援系言語「Lean」を用いた形式検証を導入し、仕様の正しさを数学的に保証する手法が提案された。\n\nLeanは、プログラムの性質を数式として記述し、機械的に証明を行う。近年はLLMとの組み合わせにより、人間が手作業で行っていた証明をAIが代行する分担が現実的になっている。本記事では、フェルマーの最終定理の形式化や、検証済みの計算代数ライブラリ「Hex」などの事例を挙げ、AI開発における形式検証の新たな可能性を解説している。","importance":8},{"title":"反差別平和主義者からのネットリンチでハナブサノブユキさんがＸを休止","url":"https://posfie.com/@Elif87995911/p/2L8a7jS","source":"Hatena","published_at":"2026-12-13 14:42","genre":"other","genre_label":"総合・その他IT","headline":"ネットリンチ被害を訴えハナブサノブユキ氏がXを休止","summary":"SNS上での激しい批判や誹謗中傷を受け、ハナブサノブユキ氏がX（旧Twitter）の活動休止を表明した。本件は、左派界隈における内ゲバや集団的な攻撃体質が浮き彫りになった事例として議論を呼んでいる。\n\nハナブサ氏を巡っては、差別反対を掲げる活動家や団体からの批判が集中し、病歴の揶揄や人格攻撃にまで発展した。支持者からは「いじめ体質」への批判が上がる一方、ハナブサ氏自身の言動が招いた結果であるとする声もあり、SNSにおける議論のあり方や寛容性の欠如が改めて問われている。","importance":3},{"title":"雑に電源と接地の話 - 香港電話機樓工務一課第二係 業務ジャーナル","url":"https://hktelebuild-sec2.hatenablog.jp/entry/2026/12/13/115621","source":"Hatena","published_at":"2026-12-13 18:19","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"どうも、matsuです。","summary":"どうも、matsuです。ひとりアドベントカレンダー、 通信エンジニア中年会 Advent Calendar 2026 、13日目です。\n\n今日は日曜日なので家族サービス日、大丈夫。ちゃんと書き溜めてます。\n\nadventar.org 今日は局舎やデータセンターの電気まわりの話を書こうと思います。僕は工業高校の頃に第二種電気工事士の免状を取ったのですが、それのおかげ（せい？）か、DC電源の線を付ける外すなどのタイミングで駆り出される場面が多いです。\n\n第二種なんて、家庭の電気だから、正味関係ないんだけど。で、いろいろやっているうちに、電気関係はこだわりが出てきましたので、いろいろ書こうと思います。\n\nブスバーと-48V、鉄道の電食、あと600Ω さて。通信局舎に入ると、床や天井をぶち抜いて走る剥き出しの金属バー、いわゆるブスバー（母線・導帯）が視界に入ってきます。\n\nあれ、柵で囲われているとはいえ、うっかり寄りかかったら死にそうな圧があります。まぁ何ものか知らない人は圧を感じないかもしれないんですが、電源だってわからないと逆に怖い気も。","importance":5},{"title":"Garmin の時計に「帰りの電車まであと何分余裕があるか」を表示するアプリを作って、山で使ってみた","url":"https://zenn.dev/kent_code/articles/7ef606213e9094","source":"Zenn","published_at":"2026-12-13 13:10","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Garmin時計で帰りの電車時間を予測するアプリを自作","summary":"登山中の帰りの電車やバスの時刻を気にしすぎるストレスを解消するため、Garminの時計（Forerunner 965）で「あと何分余裕があるか」を表示するデータフィールドアプリ「DescentLimit」を個人開発した。\n\n既存の到着予想機能が登り下りを考慮していない点に着目し、YAMAPのコースタイムと自身のペース倍率を掛け合わせることで、より正確な到着時間を算出する仕組みを実装。Claude Codeを活用してMonkey C言語での開発を進め、実機テストとログ分析を繰り返すことで、山行中に心にゆとりを持てる実用的なツールを完成させた。","importance":5},{"title":"なぜ私はRustを止めてScala(Native)を選んだのか","url":"https://zenn.dev/sunfaded/articles/why-i-stopped-rust-for-scala-native","source":"Zenn","published_at":"2026-12-11 21:45","genre":"web","genre_label":"Web開発・言語","headline":"AI駆動開発時代におけるRustからScala Nativeへの移行理由と技術的背景","summary":"Rustの所有権システムや借用検査が、AIエージェントによるコード生成と相性が悪いという課題を指摘し、Scala Nativeへの移行を提案する記事。Rustの学習コストやコンパイル時間の長さ、AIが生成するコードの脆弱性リスクを挙げている。\n\nScala NativeはRustの代替として十分な性能とメモリ効率を持ち、JVMの利点も活かせる点を強調。AIエージェントとの協働を前提とした開発スタイルにおいて、より生産的かつ安全な選択肢としてScala Nativeの強みを解説している。","importance":8},{"title":"「これを買ってから読書生活が変わった」というものを教えてください→フィルム付箋、Kindle Paperwhite、書見台…読書がはかどるグッズあれこれ","url":"https://togetter.com/li/2781629","source":"Hatena","published_at":"2026-12-13 13:00","genre":"other","genre_label":"総合・その他IT","headline":"読書生活を劇的に変えるおすすめグッズ：付箋からKindleまで","summary":"読書家たちが「買ってよかった」と絶賛する読書効率化グッズがSNS上で多数共有された。読書体験を向上させるための文具やデバイスが紹介されている。\n\n具体的には、読んでいる行を見失わない「リーディングトラッカー」や、本を傷めずインデックスを付けられる「ココフセン」、読書姿勢を支える「書見台」などが人気。また、Kindle Paperwhiteは持ち運びの利便性と時計表示機能が評価されている。読書をより快適で集中できるものにするための、実用的かつ工夫に満ちたアイテムが揃っている。","importance":3},{"title":"中国系ハッカーが米政府機関のシステムに侵入　数時間で80サイト以上","url":"https://www.cnn.co.jp/tech/35256274.html","source":"Hatena","published_at":"2026-12-13 12:35","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"中国系ハッカーがAIを悪用し米政府機関80サイトへ侵入","summary":"中国語を使用するハッカー集団がAIツール「ARTEX」を悪用し、短時間で米連邦政府や州・市レベルの80以上のサイトに侵入したことが明らかになった。AIの活用により、攻撃のスピードと規模が劇的に向上している。\n\nハッカーらはマイクロソフト製品の脆弱性を突いてウェブシェルを埋め込み、バックドアを設置した。専門家は、AIが熟練ハッカーの作業を数時間で完結させる能力を付与していると警鐘を鳴らしている。米当局は調査を進めているが、サイバーセキュリティ関連の要職が空席であるなど、防御体制の脆弱性も指摘されている。","importance":9},{"title":"LLMとVLAの推論を解剖する ― Token生成からAction生成へ","url":"https://zenn.dev/nttdata_tech/articles/2bb03e9ae0b0c6","source":"Zenn","published_at":"2026-12-13 09:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"LLMとVLAの推論構造を比較：Token生成からAction生成へ","summary":"大規模言語モデル（LLM）と、物理世界で動作するVision-Language-Action（VLA）モデルの推論処理の違いを、Qwen2.5とSmolVLAを用いて比較検証した。デジタル空間と物理空間での生成AIの役割の違いを明らかにしている。\n\nLLMが自己回帰的にTokenを生成するのに対し、SmolVLAはFlow Matchingを用いて連続的な動作系列を生成する。Action Chunkingにより複数ステップの動作を一度に生成する手法や、反復回数の変更による推論時間の短縮効果を検証。自宅PC環境でのCUDA実行ログを基に、推論性能とロボット動作の関係を詳細に分析している。","importance":7},{"title":"もともとは技術者の空気の読めなさなどが苦手だったけど、ちょっとずつ技術の話が分かってくると無責任なことを言う営業のことが無理になってきた","url":"https://togetter.com/li/2782731","source":"Hatena","published_at":"2026-12-13 17:43","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"公開 2026年12月13日16:22 （8時間前） 営業 マネジメント 技術 仕事 話題 調整 技術者のアスペっぽさが元々嫌いだった…","summary":"公開 2026年12月13日16:22 （8時間前） 営業 マネジメント 技術 仕事 話題 調整 技術者のアスペっぽさが元々嫌いだったけど、ちょっとずつ技術の話分かってくると営業のパッパラパーさと理解してくれない感がマジで無理になる いけるよね？いつこれ営業いけるの？\n\nですからね。客先に「明日までにできます」とか頭がどうかしている発言を連発する。\n\n手前昨日もそう言って物理的に無理な分析依頼受けたよなとなること多数。でも売れない理由を押し付けて何かやれっていって、それができても売れないから別の理由をつけてくる営業は又吉イエスに地獄の火の中に投げ込まれてほしい。\n\nできると思ってるから発注するわけだし。再現性のない根性論でゴリ押ししてくるのが一番辛い。\n\nできる、と、やるは違う。新たな視点や世間の反応を添えることで、読者の皆様にとって安心・安全で価値あるコンテンツとすることを目指しています。\n\n詳しくは 編集方針 をご覧ください。","importance":5},{"title":"Macのメンテナンスツールを CleanMyMac から Mole へ乗り換えた","url":"https://zenn.dev/t_kitamura/articles/d4c770661c2dc0","source":"Zenn","published_at":"2026-12-10 14:17","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"MacメンテナンスツールをCleanMyMacから無料のMole CLIへ乗り換えた理由","summary":"Macのメンテナンスツールを、有料のCleanMyMacから無料のMole CLIへ移行した事例。moコマンド一つで不要データの削除やアプリの完全削除、容量可視化が可能な点を評価している。\n\nAIエージェント関連のキャッシュや作業ファイルが誤って削除されないよう、ソースコードを確認して保護対象を把握するプロセスも紹介。AIを活用してツールの挙動を理解し、効率的にメンテナンスを行う手法を提示している。","importance":5},{"title":"地獄への道は、AI駆動開発の「非決定論×非決定論」で舗装されている","url":"https://zenn.dev/karamage/articles/b43b54961559ea","source":"Zenn","published_at":"2026-12-11 11:41","genre":"web","genre_label":"Web開発・言語","headline":"AI駆動開発の罠：非決定論的な工程の積み重ねが招く開発フローの崩壊","summary":"仕様書、設計、実装、レビューの全てをLLMに依存する「非決定論の掛け算」が、開発フローを不安定にしていると警鐘を鳴らす記事。確率的にブレる工程を直列につなぐことで、全体の成功率が著しく低下する構造的欠陥を指摘している。\n\n解決策として、自然言語の仕様書や人間によるレビューに頼るのではなく、機械的に検証可能な「決定論的なアプローチ」を増やすべきだと主張。AI開発における過剰なプロンプトやマルチエージェント化の弊害を回避する指針を示している。","importance":8},{"title":"国税庁のWebサイトが約3日ぶりに復旧　e-Taxなど6サイトが運用再開も、電子入札システムはまだ停止","url":"https://www.itmedia.co.jp/mobile/articles/2612/13/news009.html","source":"Hatena","published_at":"2026-12-13 16:12","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"国税庁Webサイトが不審な通信検知で約3日ぶりに復旧","summary":"国税庁は、不審な通信を検知し12月9日から一時停止していた公式Webサイトなど6サイトの運用を、12月12日19時ごろに再開しました。緊急点検により安全性が確認されたためです。\n\n停止期間中もe-Taxの申告機能自体は利用可能でしたが、年末調整時期と重なったことで実務への影響を懸念する声が上がっていました。なお、公売の電子入札システムについては再開後も引き続き停止しており、完全復旧に向けた対応が続いています。","importance":8},{"title":"OpenAIによる\"abc予想の証明\"の検証は現在どこまで進んでいるか｜加藤文元","url":"https://note.com/katobungen/n/nece0bd45bee5","source":"Hatena","published_at":"2026-12-13 20:03","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"★ 2026年12月13日現在。","summary":"★ 2026年12月13日現在。Andrew Sutherland氏の公開検証記録は、日本時間12月13日午前6時39分（12月12日21時39分 UTC）の版を参照した。\n\n以下、時刻は日本時間で記す。先月、リーマン予想の証明として公表されたLeanコードについて、第三者による検証の経過をこのnoteで紹介した。","importance":5},{"title":"インシデントコマンダーを引き受けるときに考えていること - Timee Product Team Blog","url":"https://tech.timee.co.jp/entry/2026/12/12/100000","source":"Hatena","published_at":"2026-12-12 23:48","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"インシデントコマンダーを引き受ける際に意識すべき3つの判断基準","summary":"障害対応においてインシデントコマンダー（IC）を頻繁に務める著者が、現場で何を考え、どのように意思決定を行っているかを解説しています。ICの役割は、状況を整理し、チームが復旧に向けて動ける環境を作ることです。\n\n具体的なポイントとして、「決めることを小さく分ける」「『直せる』と『直した方がいい』を分けて判断する」「会議を抜けた人にも判断理由を残す」の3点を挙げています。障害対応のフローを形式的に守るだけでなく、その場の状況に応じて柔軟に優先順位を判断する重要性が説かれています。","importance":6},{"title":"2026年に技術横断チームで起きた変化","url":"https://zenn.dev/lincwell_inc/articles/frontend-platform-2026","source":"Zenn","published_at":"2026-12-11 07:48","genre":"web","genre_label":"Web開発・言語","headline":"AIエージェント時代のフロントエンド基盤：決定論的アプローチへの転換","summary":"AIエージェントによる開発が定着した2026年、フロントエンド横断組織が取り組んだ変化を解説。セキュリティリリースの迅速化や、メトリクスの定点観測による品質管理を強化している。\n\n特に、静的解析やテストなど「決定論的なアプローチ」を増やすことで、AIによる実装の品質を担保する方針へ転換。モジュール境界の明確化や、AIエージェントが守りやすいルール整備を行うことで、人間とAIが協調できる開発基盤を構築している。","importance":8},{"title":"コネクタの管理が不要に！Amazon VPC SSE connectで変わるAWSのZTNA","url":"https://zenn.dev/hanabusashun/articles/aws-vpc-sse-connect-netskope","source":"Zenn","published_at":"2026-12-13 11:14","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Amazon VPC SSE connectでAWSのZTNA構成が簡素化","summary":"AWSにおけるゼロトラストネットワークアクセス（ZTNA）の構成を簡素化する新機能「Amazon VPC SSE connect」が登場した。これにより、SSE製品をTransit Gateway等に直接接続可能となり、従来必要だったコネクタ用アプライアンスの管理が不要になる。\n\nこれまではVPCごとにPublisherなどのコネクタを配置する必要があり、大規模環境では運用負荷が高かった。SSE connectは、許可された通信をSSEプロバイダーからAWS環境へ直接ルーティングする。CiscoやNetskopeなどが対応しており、ネットワークセキュリティの運用効率が大幅に向上する見込みである。","importance":7},{"title":"なんか、『ついに出たか…』という感じのパッケージ「コスト安いからね…」「ずっと疑問なんだけどなんで食品会社はAI食品画像の嫌悪感に気づけないの」","url":"https://togetter.com/li/2782845","source":"Hatena","published_at":"2026-12-13 19:48","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"New 公開 2026年12月13日19:02 （5時間前） テクノロジー AI 食品パッケージ 違和感 生成AI なんか、「ついに出…","summary":"New 公開 2026年12月13日19:02 （5時間前） テクノロジー AI 食品パッケージ 違和感 生成AI なんか、「ついに出たか…」という感じのパッケージ pic.x.com/4uIfKHEXib @sotugyo1000 今日セブンイレブンで見かけたこれが強烈でした。\n\n7プレミアムゴールド 金のマルゲリータ 1枚入×1袋 冷凍 マルゲリータ セブンイレブン 冷凍食品 お取り寄せ 家事ヤロウ これは…生成AIのパッケージ…！既存の広告画像・パッケージ画像等からも大量に「機械学習」されていますので、写真のみならず、有料フォントの無断使用リスクもあります。\n\n新たな視点や世間の反応を添えることで、読者の皆様にとって安心・安全で価値あるコンテンツとすることを目指しています。詳しくは 編集方針 をご覧ください。\n\nひじきは鉄分が多い食品→ひじきを煮てた鍋が鉄だっただけ ペヤングにゴキブリ混入後のまるか食品の対応まとめ 急速冷凍された「どじょう」の冷凍食品の注意書きに少し怖いことが書いてあった！","importance":5},{"title":"還暦が見えてきたエンジニアの現実","url":"https://zenn.dev/moshjp/articles/42dab8d7d0a429","source":"Zenn","published_at":"2026-12-12 08:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代におけるベテランエンジニアの現在地と未来","summary":"30年超のキャリアを持つエンジニアが、AIの進化と自身の働き方の変化について綴ったエッセイです。AI Agentによる障害対応やコード生成が日常化する中で、エンジニアの役割が「実装」から「判断」へとシフトしている現状を考察しています。\n\nAIに責任を預けられないという「Human in the Loop」の限界や、ネット流行への追従の難しさなど、ベテランならではの視点でAI時代のエンジニア像を語っています。技術の進化を楽しみつつ、人間が担うべき責任の重さを再確認する内容です。","importance":6},{"title":"人類とAIにuseEffectは早すぎたのでLintで禁止した","url":"https://zenn.dev/microcms/articles/b46c5028f73452","source":"Zenn","published_at":"2026-12-10 16:27","genre":"web","genre_label":"Web開発・言語","headline":"ReactのuseEffectをLintで禁止：AI時代の安全な副作用管理","summary":"ReactのuseEffectがAIエージェントにとっても扱いが難しいという観点から、プロダクトコードでの直接使用をLintで禁止した取り組み。代わりに用途を絞った自前の抽象化関数を提供し、レビューコストを削減している。\n\n既存のuseEffectを分類し、不要なものは削除、必要なものは適切なフックやコンポーネントへリファクタリングした。汎用的なフックを作らず、使い方を制限することで、アンチパターンの発生を根本から防ぐ設計思想を解説している。","importance":8},{"title":"認知すらも増幅される時代の脅威解析を想う（セキュリティ・キャンプ講師登壇記） - NTT docomo Business Engineers' Blog","url":"https://engineers.ntt.com/entry/20261213-threat-analysis-in-the-age-of-amplified-cognition/entry","source":"Hatena","published_at":"2026-12-13 08:04","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"セキュリティ・キャンプ講師が語る、脅威解析における認知バイアスの罠","summary":"セキュリティ・キャンプ2026で脅威解析クラスの講師を務めた著者が、講義を通じて伝えた「情報の解釈」の重要性と認知バイアスの危険性について解説しています。サイバー攻撃の脅威インテリジェンスにおいて、単なるデータ収集ではなく、確証バイアスを排して仮説を検証する能力が不可欠であることを説いています。\n\n講義では、あえて正解を教えないロールプレイ演習を実施し、不確実な状況下でいかに確からしい推論を導き出すかを体験させました。AI技術が脅威解析を増幅させる現代において、アナリストにはデータからインテリジェンスを紡ぎ出す高度な解釈力が求められています。","importance":7},{"title":"TabPFN-4はGBDTを超えるか","url":"https://zenn.dev/meu/articles/ce435d8112e997","source":"Zenn","published_at":"2026-12-12 23:59","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"表形式データの基盤モデル「TabPFN-4」はGBDTを超えるか検証","summary":"Prior Labsが公開した表形式データ向け基盤モデル「TabPFN-4」を、LightGBMと比較検証したレポートです。学習データが少ない環境や、列間の関係性が重要なデータセットにおいて、TabPFN-4がチューニング済みのGBDTを上回る性能を示すことが確認されました。\n\nTabPFNはメタ学習により「表の解き方」を事前学習しており、ハイパーパラメータチューニングなしで高精度な予測が可能です。データセットが小さい場合や、とりあえずのベースライン作成、アンサンブル学習のパーツとして非常に有用なツールであることが示唆されています。","importance":8},{"title":"子供がいるということはエンジニアとして武器である👶","url":"https://zenn.dev/uchidash/articles/405268451d7407","source":"Zenn","published_at":"2026-12-12 07:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"子育て経験をエンジニアとしての武器に変える考え方","summary":"子育てとエンジニアリングの両立に悩む中で、育児経験を「希少価値の高い武器」と捉え直す考え方を提案しています。開発業務はAIで代替可能になりつつありますが、育児というリアルなドメイン知識や経験はAIには代替できない貴重な資産であると説いています。\n\n時間制約の中でパフォーマンスを維持するための工夫や、Gemini等のAIを耳で活用するライフハックも紹介されています。仕事・趣味・育児を切り離すのではなく、すべてを繋げてキャリアの強みに変えるという前向きな姿勢が示されています。","importance":6},{"title":"Snowflake App Runtimeでアプリを作る時のつまずきポイント","url":"https://zenn.dev/finatext/articles/snowflake-app-runtime-pit-traps","source":"Zenn","published_at":"2026-12-13 09:45","genre":"web","genre_label":"Web開発・言語","headline":"Snowflake App Runtime開発における10のつまずきポイント","summary":"Snowflake上でWebアプリを直接動かせる「Snowflake App Runtime」を用いた開発において、公式ドキュメントにはない挙動や実装上の課題を整理した。特にNext.jsアプリを開発する際の注意点を解説している。\n\n署名付きURLの扱い、プロシージャの権限設定（caller grant）、Serverlessコンピュートへの移行時の挙動変化など、実務で直面しやすいトラブルを網羅。アプリの再デプロイ中の応答停止や、Server Actionの制限など、開発者が事前に知っておくべき回避策が具体的に示されており、Snowflakeでのアプリ開発の参考になる。","importance":5},{"title":"富岳を超えて：1000GPU超の計算基盤「Gaggle Cluster 2」を構成する技術","url":"https://zenn.dev/turing_motors/articles/60be102bac7cb4","source":"Zenn","published_at":"2026-12-11 17:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"富岳を超える計算性能へ：チューリングが構築する1000GPU超のAI基盤「Gaggle Cluster 2」","summary":"自動運転AI開発を行うチューリング社が、2027年稼働予定の自社GPUクラスタ「Gaggle Cluster 2」の概要を公開。1,024基のGPUを搭載し、理論演算性能2.32 EFLOPSを実現する国内最大級の計算基盤である。\n\nAIモデルの学習計算量が年々急増する中、スタートアップが自前で大規模クラスタを構築する意義を解説。分散学習におけるネットワークやストレージの重要性を説き、物理AIの進化を支える計算資源の現在地を提示している。","importance":9},{"title":"#Zennfes Autumn 2026 で登壇しました (Lean 入門 + local LLM)","url":"https://zenn.dev/microsoft/articles/261212-lean-at-zennfess","source":"Zenn","published_at":"2026-12-12 20:31","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"数学AIと定理証明支援系「Lean」の可能性について","summary":"Zennfes Autumn 2026での登壇内容を基に、AIと定理証明支援系「Lean」を組み合わせた数学の自動証明について解説しています。AIが難問を証明し、Leanでその正しさを厳密に検証するというワークフローが、数学界で注目を集めています。\n\nLeanは関数型プログラミング言語として、証明の正誤を客観的に判定できるため、AIのハルシネーション対策としても有効です。数学が苦手な文系エンジニアでも、AIとゲーム感覚の学習ツールを通じて数学にハマれるという、AI時代の新しい学習体験が紹介されています。","importance":8},{"title":"Claude Code でプロジェクトの業務知識をためて、探す時間を考える時間に変えている","url":"https://zenn.dev/wisevine/articles/637e3bc236fcb5","source":"Zenn","published_at":"2026-12-11 09:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"Claude Codeを活用したプロジェクト業務知識の蓄積と検索コストの削減","summary":"プロジェクトリーダーが、会議の決定事項や業務知識をClaude Codeを用いて効率的に管理・検索する手法を紹介。情報を「事実」「論点」「決定」のカード形式でGitHubに蓄積し、AIに検索させることで、過去の経緯を素早く把握できるようにした。\n\nカードには「確かさ」のラベルを付与し、正式な決定事項と区別することで、AIの回答の信頼性を担保。途中参画者でもAIを通じてプロジェクトの文脈を理解できる環境を構築し、考える時間を最大化している。","importance":7},{"title":"コードリーディングが苦手でもOSSを読み解きたい！","url":"https://zenn.dev/litalico/articles/7c2f64f9089f27","source":"Zenn","published_at":"2026-12-13 09:17","genre":"web","genre_label":"Web開発・言語","headline":"OSSコードリーディング：予想を立てて検証する実践的アプローチ","summary":"コードリーディングが苦手なエンジニアが、Rubyのライブラリ「thor」を題材に、OSSのコードを読み解く過程を共有。AIの解説を読むだけでなく、実際にコードを動かして検証する重要性を説いている。\n\n「なぜそのファイルから読むのか」「実行の流れはどうなっているのか」という疑問に対し、ログ出力ツールを自作して実際の値を確認する手法を採用。READMEから目的を立て、仮説を検証しながら読み進めることで、コードの設計意図や審美眼を養うことができる。AI生成コードを判断する軸を持つためにも、OSSを読む習慣は有効である。","importance":4},{"title":"PQC 移行の難しさと自前で持たない暗号化 | blog.jxck.io","url":"https://blog.jxck.io/entries/2026-12-11/migrate-to-pqc.html","source":"Hatena","published_at":"2026-12-11 10:25","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"耐量子計算機暗号（PQC）への移行：技術的課題と実装の現実","summary":"量子コンピュータの脅威に備えたPQC（耐量子計算機暗号）への移行について、具体的な課題を解説。鍵交換のML-KEMや署名のML-DSAへの置き換えが求められるが、対象となる暗号ユースケースの棚卸しと対応が極めて困難であると指摘している。\n\n特にML-DSAの署名サイズ増大によるネットワーク負荷や、ハイブリッド方式の実装難易度など、移行に伴う技術的ハードルを詳述。今すぐリストアップを開始すべきという警鐘を鳴らしている。","importance":9},{"title":"公開データを MCP （FastMCP）で取得し、Claude Codeで可視化・分析（Data プラグイン）","url":"https://zenn.dev/miyazawa/articles/e2045d430e3e3f","source":"Zenn","published_at":"2026-12-13 10:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"FastMCPとClaude Codeで公開データの取得・分析を自動化","summary":"外部データを活用するために、FastMCPを用いて公開データAPIをツール化し、Claude Codeから直接データを取得・分析する仕組みを構築した。Pythonで少ないコード量でMCPサーバーを実装し、可視化までを自動化する手法を解説している。\n\n日本銀行のAPIやe-Statなどの公開データを対象に、Claude Codeに指示を出すだけで表やグラフを作成できる環境を整備。複数のMCPサーバーを1つのプロセスにまとめる工夫や、APIキーの安全な管理、データの絞り込み条件の設計など、実用的なAIエージェント開発の知見がまとめられている。","importance":6},{"title":"社内で毎週30分のAIキャッチアップ会を16回やって、やめた話","url":"https://zenn.dev/port_inc/articles/8dd023387b5d0a","source":"Zenn","published_at":"2026-12-11 15:09","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"社内AI勉強会を16回で終了した理由と、AI時代に求められる情報キャッチアップのあり方","summary":"社内で毎週開催していたAIキャッチアップ会を16回で終了した経験を共有。AIの進化が速い中で、情報を追うだけでなく、業務設計やリスク評価にどう活かすかを重視した取り組みだった。\n\nAIの進化には物理・認知・制度の制約があることを理解し、フロンティアモデルとスタンダードモデルの使い分けや、コンテキストオフローディング（AIに文脈を預けて人間が覚えることを減らす）の重要性を説いている。勉強会という形式から、より実践的な運用へのシフトを促す内容。","importance":6},{"title":"ObsidianのMarkdown書式をルール通りに自動整形するプラグイン「Linter」","url":"https://goryugo.com/20261211/obsidian-linter/","source":"Hatena","published_at":"2026-12-12 16:08","genre":"web","genre_label":"Web開発・言語","headline":"ObsidianのMarkdownを自動整形するプラグイン「Linter」の活用法","summary":"ObsidianのMarkdownノートをルール通りに自動整形するコミュニティプラグイン「Linter」の紹介です。YAMLフロントマターの整理、見出しの空行調整、箇条書き記号の統一など、手動では面倒な書式設定を一括で行えます。\n\n書くことに集中し、見た目は後から整えるというワークフローを構築することで、ノート作成のストレスを軽減できます。Templaterとの使い分けや、自動実行の設定方法など、Obsidianを効率的に運用するための実践的なヒントがまとめられています。","importance":5},{"title":"モンストのデータセンターの Redis を Amazon ElastiCache (Valkey) に移行した話","url":"https://zenn.dev/mixi/articles/monst-redis-to-elasticache-valkey","source":"Zenn","published_at":"2026-12-13 00:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"モンストのRedisをAmazon ElastiCache (Valkey)へ移行した事例","summary":"モンスターストライクのインフラにおいて、オンプレミスのデータセンターで運用していたRedisを、AWSのAmazon ElastiCache (Valkey)へ移行した経緯と技術的詳細を解説しています。耐障害性の向上とフルマネージド化による運用負荷軽減が主な目的です。\n\nResqueのジョブキュー用途であるため、クラスタモード非対応の制約を考慮し、DNSラウンドロビンを用いた負荷分散構成を採用しました。Valkeyの採用によりコスト削減と性能維持を両立しており、大規模トラフィックを扱うシステムでの移行計画として参考になる事例です。","importance":7},{"title":"AI に短く読みやすい日本語を書かせるための指示","url":"https://zenn.dev/moshjp/articles/b1f28ceda6ca48","source":"Zenn","published_at":"2026-12-12 23:33","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIに短く読みやすい日本語を書かせるためのプロンプト指示集","summary":"AI（Claude Codeなど）が生成する日本語の「読みづらさ」を解消するための具体的な指示（プロンプト）を紹介しています。航空業界の技術英語規格「STE」の考え方を応用し、1文の長さ制限や、略語の禁止、箇条書きの構造化などを徹底させる手法です。\n\nAIは条件や理由を詰め込みすぎる傾向があるため、指示ファイル（CLAUDE.md等）にルールを明記することで、出力の品質を安定させることができます。技術文書やSlackでの質問など、正確な伝達が求められる場面で非常に有効な実践的ノウハウです。","importance":7},{"title":"CI も通るのに WAF だけ止まる : Go 1.27 アップデートで踏んだ //go:build の罠","url":"https://zenn.dev/team_soda/articles/49970dce69aa55","source":"Zenn","published_at":"2026-12-12 09:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Go 1.27アップデートで発生した//go:buildタグによるWAF停止の罠","summary":"Goのバージョンアップに伴い、ビルドは通るもののWAF（Datadog In-App WAF）が意図せず停止するというトラブル事例を紹介しています。原因は、依存ライブラリ内の`//go:build`タグによる条件分岐で、Goのバージョンアップによりビルド対象のファイルが入れ替わったことでした。\n\nコンパイルエラーにならず機能だけが消失するという、検知が難しい障害のメカニズムを解説しています。`go list`コマンドを用いたビルド対象ファイルの確認方法など、Goのバージョンアップ時に注意すべきインフラ管理の知見が共有されています。","importance":7},{"title":"日本語TTS Irodori-TTS v5をDatabricksのサーバーレスGPUで動かしてみた","url":"https://zenn.dev/hiouchiy/articles/8edf2bc5158414","source":"Zenn","published_at":"2026-12-12 21:54","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"DatabricksのサーバーレスGPUで日本語TTS「Irodori-TTS v5」を動かす","summary":"日本語音声合成モデル「Irodori-TTS v5」をDatabricksのサーバーレスGPU環境で実行するための検証レポートです。v5では感情表現や話者の制御が強化されており、ナレーション生成等への応用が期待されます。\n\n環境構築における依存関係の衝突回避や、Hugging Faceのダウンロード制限対策としてUnity CatalogのVolumeを活用する手法などが詳しく解説されています。参照音声1本から多様な感情を演じ分ける性能も確認されており、実用的な音声生成パイプライン構築の参考になります。","importance":7},{"title":"「とりあえずアップデート」で終わらせないために、脆弱性の影響判定エージェントの運用を始めてみる","url":"https://zenn.dev/mediba/articles/75b93e3cbd04a2","source":"Zenn","published_at":"2026-12-11 16:39","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"脆弱性対応を自動化する：影響判定エージェントによるセキュリティ運用の効率化","summary":"脆弱性公開時に、自社システムへの影響を迅速に判断するための自動化エージェントの運用事例。OSVなどのツールで検知した脆弱性に対し、LLMが構成を読み取って影響有無を判定し、JIRAへの起票までを自動化している。\n\n単なる自動パッチ適用ではなく、担当者が根拠を確認するプロセスを組み込むことで、チームのセキュリティリテラシー向上を図る点が特徴。自動検知の漏れを「答え合わせ」で補完する改善ループの重要性を説いている。","importance":8}]};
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
