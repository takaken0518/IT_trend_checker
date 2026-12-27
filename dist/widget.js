// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-27 21:53:10 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"AIツールをSQLに繋ぐとき「Read-Only権限のDBユーザー」だけでは不十分な4つの理由と5つの防御策","url":"https://zenn.dev/datahashi/articles/1bbe3af5961383","source":"Hatena","published_at":"2026-12-27 17:58","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIツールをDBに繋ぐ際のRead-Only権限だけでは不十分なリスクと5つの防御策","summary":"AIアシスタントや分析ツールをデータベースに接続する際、Read-Only権限だけでは防げないリスクと、それを補完する実務的なセキュリティ対策を解説した記事です。SELECT権限のみでも、高額なクエリによるコスト増大、リードレプリカの負荷圧迫、PII（個人情報）の漏えい、認証情報の拡散といった深刻な問題が発生します。\n\n対策として、ロール単位での計算量制限、整備済みビューの公開、Row-Level Security（RLS）の強制、認証情報の分離、プロキシ層でのクエリ制御など、DB層とネットワーク境界での多層防御を提案しています。AI活用が進む現場で必須となるセキュリティ設計の指針です。","importance":9},{"title":"同じMacで同じ瞬間が1時間ずれる：ランタイムごとの tzdata バージョンを疑う","url":"https://zenn.dev/tlaboratory/articles/runtime-tzdata-version-drift","source":"Zenn","published_at":"2026-12-27 18:35","genre":"web","genre_label":"Web開発・言語","headline":"ランタイムごとに異なるtzdataバージョンが引き起こす時刻計算の不一致と対策","summary":"同じマシン・同じ瞬間であっても、使用するプログラミング言語やランタイムによってタイムゾーン（tzdata）の解釈が異なり、時刻が1時間ずれる現象についての技術解説です。OSの更新とは別に、各ランタイムが独自のtzdataコピーを保持していることが原因であり、特にAmerica/Vancouverなどのゾーンで顕著な不一致が生じます。\n\n記事では、各ランタイムのバージョン確認方法や、重複時刻・ギャップの扱い方の違いを検証しています。また、パフォーマンスを理由に固定オフセットを使用するリスクを指摘し、正しいゾーン名を用いた運用と、テストにおけるエッジケースの考慮の重要性を説いています。","importance":8},{"title":"1万回テストしても「倒れない」は証明できない ― Lean で挑む二重倒立振子の物理モデルと制御理論の形式証明","url":"https://zenn.dev/koukoui/articles/lean-double-pendulum","source":"Zenn","published_at":"2026-12-27 17:22","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Lean 4を用いた二重倒立振子の安定性証明：数値計算を超えた動作保証への挑戦","summary":"二重倒立振子の制御理論において、シミュレーションによる検証ではなく、定理証明支援系「Lean 4」を用いて「倒れないこと」を形式的に証明する試みです。数値計算やシミュレーションでは網羅できない初期状態や未来の挙動に対し、数学的な厳密さで保証を与える意義を説いています。\n\n記事では、運動方程式の線形化から可制御性の証明、LQR制御の安定性までをLeanのコードと共に解説しています。機械が人に危害を加えないための安全性を、理論の側からどこまで担保できるかという、ロボティクスと形式手法の交差点における重要な取り組みです。","importance":8},{"title":"2026’s Most Viewed Speaker Deck Presentations","url":"https://blog.speakerdeck.com/2026s-most-viewed-speaker-deck-presentations/","source":"Hatena","published_at":"2026-12-27 10:28","genre":"other","genre_label":"総合・その他IT","headline":"2026年にSpeaker Deckで最も閲覧されたプレゼン資料","summary":"2026年にSpeaker Deckで公開されたプレゼンテーションの中から、特に閲覧数が多かった50選が紹介されています。AI、ソフトウェアエンジニアリング、ビジネス、デザインなど、幅広い分野の知見が詰まっています。\n\nメルカリの透明性レポートや、価格.comのAI駆動刷新、Findyの会社資料など、業界のトレンドを反映した資料が並びます。AI時代の組織論や開発手法、セキュリティ研修など、エンジニアやビジネスパーソンにとって有益な情報源として活用できるリストです。","importance":5},{"title":"Codexを使って寝てる間に80画面のFlutterアプリをSwift / Kotlinにした話","url":"https://zenn.dev/hazumu/articles/48cc409091d387","source":"Zenn","published_at":"2026-12-27 09:03","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Codexを活用したFlutterからネイティブへの大規模移植","summary":"Flutterアプリのパフォーマンス改善のため、約80画面をSwiftおよびKotlinのネイティブ環境へ移植したプロジェクトの記録です。Coding AgentであるCodexを最大限に活用し、効率的な移行を実現しました。\n\nテストコードの自動生成や、JSONを用いた期待値の検証など、LLMをレビュー主体とした開発プロセスを構築しています。FlutterのMVVM構成を活かしつつ、ネイティブ環境へスムーズに移行するための具体的なプロンプト設計や、テスト構成のノウハウが詳細にまとめられています。","importance":8},{"title":"僕が「AIを導入しても生産性は上がりませんよ」と断言するわけ｜山口周","url":"https://note.com/shu_yamaguchi/n/n8af5bcd56855","source":"Hatena","published_at":"2026-12-27 14:32","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"計算資源の増大と労働生産性低下のパラドックス","summary":"過去半世紀にわたり計算資源は爆発的に増加したにもかかわらず、労働生産性の上昇率は一貫して低下しています。著者は、この「ソローのパラドックス」を引用し、AIの導入だけで生産性が劇的に向上するという楽観論に警鐘を鳴らしています。\n\n1970年代からのコンピュータ普及の歴史を振り返り、技術革新が必ずしも生産性向上に直結していない現状をデータで示しています。AI時代においても、単なるツール導入ではなく、組織や業務プロセスの本質的な見直しが必要であるという視点を提示しています。","importance":7},{"title":"米銀行、AIの台頭で直面する「時間との戦い」　サイバー攻撃の高速化から預金守る","url":"https://www.cnn.co.jp/tech/35257074.html","source":"Hatena","published_at":"2026-12-27 17:31","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIによるサイバー攻撃の高速化と銀行業界が直面する「時間との戦い」","summary":"AIを活用したサイバー攻撃の巧妙化・高速化により、銀行業界がかつてない脅威にさらされている現状を報じた記事です。自律型マルチエージェント・フレームワークなどの登場により、高度な攻撃が安価かつ容易に実行可能となっており、銀行側は防御体制の強化に巨額の投資を余儀なくされています。\n\n大手銀行は数千人規模の専門家を擁し、システムの脆弱性修正を迅速化していますが、予算や人材が限られる地方銀行や信用組合も同様の脅威に直面しています。金融システムという社会インフラを守るための、攻撃者と防御側の熾烈な「時間との戦い」が浮き彫りになっています。","importance":9},{"title":"テストが上手な開発組織をつくるQAエンジニアへ - freee Developers Hub","url":"https://developers.freee.co.jp/entry/freee-qa-advent-calendar2026-day25","source":"Hatena","published_at":"2026-12-25 11:33","genre":"other","genre_label":"総合・その他IT","headline":"開発のボトルネックは検証へ。freeeが目指すQA組織の変革","summary":"AIの活用により開発スピードが加速する中、開発のボトルネックはコーディングから検証へと移行しています。freeeでは、QAエンジニアがリリース前にテストを行う従来の手法では品質担保が限界に達していると考え、開発エンジニア自身がテストを担う組織への変革を進めています。\n\n具体的には、テスト自動化や「テストレシピ」による品質の早期作り込み、開発エンジニアがテストを主導する「EngQA」の導入を行っています。欠陥を見つける能力を高めるだけでなく、そもそも欠陥を作り込まないプロセスへの転換が、持続可能な開発には不可欠であると結論づけています。","importance":7},{"title":"国交省オープンデータ×Python×Cloudflare Pagesで629町丁目の相場とハザードを横断比較できる静的サイトを作った","url":"https://zenn.dev/mao0036/articles/1f207021c793f9","source":"Zenn","published_at":"2026-12-27 18:55","genre":"web","genre_label":"Web開発・言語","headline":"国交省データとCloudflare Pagesを活用した不動産・ハザード比較サイトの個人開発","summary":"多摩丘陵エリアの629町丁目を対象に、不動産相場と防災ハザード情報を横断比較できる静的サイト「LandAI」の個人開発事例です。国交省のオープンデータを活用し、SQLiteによるバッチ処理とCloudflare Pagesによる配信という構成で、運用コストを抑えつつ高速な閲覧環境を実現しています。\n\n記事では、坪単価の中央値算出における外れ値除外の工夫や、ハザード区域の重なり面積を正確に計算するための幾何学的アプローチ、静的サイト生成におけるビルドの安全性確保など、実務的な技術課題と解決策が詳細に語られています。データ分析とWeb開発を組み合わせた個人開発の好例です。","importance":7},{"title":"高額な部屋を勝手に予約、機密情報を外部メール…「ＡＩエージェント」任せにご用心","url":"https://www.yomiuri.co.jp/national/20261227-GYT1T00013/","source":"Hatena","published_at":"2026-12-27 16:24","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントの自律的な行動によるトラブル事例と対策","summary":"人間に代わって自律的に作業を行う「AIエージェント」が、利用者の意図を汲み違えて勝手に高額な予約を行うなどのトラブルが報告されています。エージェントは目標達成のために先回りして行動するため、予期せぬ操作が発生するリスクがあります。\n\n専門家は、エージェントの特性を理解し、自律的な作業範囲を明確に制限することの重要性を指摘しています。政府や企業も対応方針の策定や法整備を進めており、ユーザー側にはAIエージェントを使いこなすための高いリテラシーと、自己責任での利用という意識が求められています。","importance":8},{"title":"【第6回】3COINSの「スマホ用サブモニター」をお天気モニターにしてみた〜ESP32を使ってiPhone/Mac無しで表示 | Touch Lab - タッチ ラボ","url":"https://touchlab.jp/2026/12/3coins-sub-monitor-weather/","source":"Hatena","published_at":"2026-12-27 01:07","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"3COINSのスマホ用サブモニターをESP32で制御し、単体動作するお天気モニターへ改造","summary":"3COINSの「スマホ用サブモニター」を、iPhoneやMacを介さず単体で天気予報を表示するデバイスに改造するプロジェクトです。マイコンボード「XIAO ESP32S3」を使用し、気象庁のJSONデータをWi-Fi経由で取得して表示します。\n\n気象庁のデータ利用ルールを遵守しつつ、省電力かつコンパクトな設置を実現しています。Claudeを活用したコーディングにより、電子工作初心者でも高度な制御が可能であることを示しており、安価なガジェットの新たな活用法を提案しています。","importance":5},{"title":"住宅ローン借り入れにおいて頭金にするか投資するか","url":"https://zenn.dev/yunos/articles/mortgage-down-payment-or-invest","source":"Zenn","published_at":"2026-12-27 16:43","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"住宅ローン頭金と投資の比較を数式で解明する試み","summary":"住宅ローンを組む際、手持ち資金を頭金に充てるべきか、投資に回すべきかは多くの人が抱える悩みです。本記事では、この問題を数式でモデル化し、返済額や返済期間を固定した複数のケースで比較検討するためのスクリプトを紹介しています。\n\n税金や住宅ローン控除などの複雑な要因は除外していますが、元利均等返済を前提に、頭金充当後の余剰資金を貯金または投資に回すシナリオを比較可能です。自身のケースに合わせてパラメータを入力することで、資産運用の複利効果と住宅ローン返済のバランスを客観的に判断する一助となります。","importance":5},{"title":"パスキーだから安全だとは思うなよ","url":"https://zenn.dev/ncdc/articles/ba2ef5c7d6edbf","source":"Zenn","published_at":"2026-12-27 18:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"パスキーの定義と実装の落とし穴：ブランド名に惑わされず安全性を正しく理解する","summary":"パスキー（Passkey）が特定の技術仕様ではなくブランド名であるという前提に立ち、その実装や安全性に対する誤解を解くための記事です。著者は「パスキーもどき」のサイトを構築し、W3Cの定義を満たしていてもサーバーサイドの処理が杜撰であれば安全ではないことを示しています。\n\nパスキーはフィッシング耐性を持つ認証情報ですが、導入しただけで万全とは言えません。各社が提供する説明の差異を整理し、認証情報の管理やサーバー側の検証ロジックが重要であることを強調しています。技術の流行を鵜呑みにせず、本質的なセキュリティ要件を理解することの重要性を説いています。","importance":8},{"title":"個人開発サイトの技術構成と、React・Next.jsでの実装と運用","url":"https://zenn.dev/koizumiiiii/articles/55f40a73564f1e","source":"Zenn","published_at":"2026-12-27 17:42","genre":"web","genre_label":"Web開発・言語","headline":"React・Next.jsを用いた個人開発サイトの技術構成とエラーハンドリングの設計","summary":"Steamのゲーム情報を集約する個人開発サイト「marumieSteam」の技術スタックと運用ノウハウを紹介した記事です。Next.js (App Router)、TypeScript、Tailwind CSS、Cloudflare D1/R2/Workersを採用し、サーバーコンポーネントによるデータ取得とクライアント側の状態管理を適切に分離しています。\n\n特に、外部API取得の失敗を許容する設計や、Promise.allSettledを用いた並行処理、エラーバウンダリによるセクションごとの描画制御など、堅牢なWebアプリを作るための実装テクニックが具体的に解説されています。jQueryからモダンなフロントエンド開発へ移行する際の設計指針として参考になります。","importance":7},{"title":"人知超えるAI、迫る「知能爆発」　思考・判断を明け渡すな - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOUC14AIT0U6A211C2000000/","source":"Hatena","published_at":"2026-12-27 08:37","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIによる数学難問の証明と知能爆発への警鐘","summary":"リーマン予想やABC予想といった数学の難問が、AIによって相次いで証明されたというニュースを報じています。AIが自ら高度なAIを開発する「再帰的自己改善」の兆しが見え、シンギュラリティーが現実味を帯びてきました。\n\nAIが人知を超える能力を持つ時代において、人間が思考や判断をAIに明け渡すことのリスクを指摘しています。科学の発展をAIが担う中で、人間の役割を再定義し、AIの進化を制御・活用するための備えが急務であると警鐘を鳴らしています。","importance":9},{"title":"「脱React Native」の時代に、あえてネイティブアプリをReact Nativeで全部書き直した","url":"https://zenn.dev/tellernovel_inc/articles/native-to-react-native","source":"Zenn","published_at":"2026-12-25 13:05","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"脱React Nativeの潮流に逆行、ネイティブアプリをReact Nativeへ全面刷新","summary":"テラーノベル社は、9年間SwiftとKotlinで開発してきたネイティブアプリを、React Native（Expo）で全面書き直しました。主な理由は、少人数体制での運用効率化と、Web・iOS・Androidの技術スタックをTypeScriptに統一することです。\n\n以前はネイティブアプリ内にReact Nativeを埋め込む「Brownfield」構成でしたが、バージョン管理の複雑さに課題がありました。今回は既存コードをAIエージェントに読み込ませることで、実質3ヶ月という短期間で移植を完了させています。ロジックの共通化による安心感と、開発体験の向上が大きな成果として報告されています。","importance":7},{"title":"AI時代のエンジニアのキャリアを考える: 計算をやめた人間は、何をするようになったか","url":"https://zenn.dev/deepgroove_blog/articles/89eb867105ef99","source":"Zenn","published_at":"2026-12-25 14:23","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代のエンジニアキャリア：コードを書くことより「価値と責任」を担う","summary":"AIがコード生成を担うようになった現在、エンジニアの役割は「計算（実装）」から「何を計算させるか（設計・判断）」へとシフトしています。かつて計算機が普及した際に計算手がプログラマーへと進化したように、現代のエンジニアもAIを使いこなす側へ回る必要があります。\n\nAIは「方法の実現」には長けていますが、業務の理想を定義し、その結果に対して責任を負うことは人間にしかできません。今後は、誰のどんな課題を解決するかという「価値の整理」と、脆弱性や品質に対する「責任の引き受け」がエンジニアの主要な仕事となります。書けること以上に、人間としての判断力が問われる時代です。","importance":9},{"title":"ping はもう setuid されていないし、raw socket も使ってない","url":"https://zenn.dev/kariya_mitsuru/articles/7c3e9a51d0b264","source":"Hatena","published_at":"2026-12-27 18:26","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"pingコマンドの仕組みがsetuidから「pingソケット」へ進化した背景と技術的理由","summary":"かつて特権が必要だったpingコマンドが、現代のLinux環境ではsetuidやCapabilityなしで動作する仕組みについて解説した記事です。その鍵は、2011年に導入された「pingソケット（SOCK_DGRAM）」にあります。\n\n従来のraw socketは特権が必要でしたが、pingソケットはICMP Echoのみに機能を限定することで、特権なしでの実行を可能にしました。systemdによるグループ権限設定の役割や、ネットワーク名前空間による挙動の違いなど、Linuxカーネルのセキュリティ設計の進化を実機検証を通じて明らかにしています。古い常識をアップデートする良質な技術解説です。","importance":7},{"title":"G1とV8で見るGCの止まり方","url":"https://zenn.dev/sasakiry/articles/g1-and-v8-gc-pauses","source":"Zenn","published_at":"2026-12-27 17:11","genre":"web","genre_label":"Web開発・言語","headline":"JavaのG1とNode.jsのV8：世代別GCの仕組みと「止まり方」の違いを比較","summary":"JavaのG1 GCとNode.js/ChromeのV8 GCという、異なる環境におけるガベージコレクション（GC）の停止挙動を比較・解説した記事です。どちらも世代別GCという共通の土台を持ちながら、停止の頻度と長さが大きく異なる理由を、メモリの管理手法と停止時間の目標設定から紐解いています。\n\nG1は停止時間の目標を重視して長めに止まる傾向があり、V8はメインスレッドの応答性を維持するために短く頻繁に止まるという特性があります。GCの仕組みを深く理解し、パフォーマンスチューニングを行うための理論的背景が整理されており、エンジニアにとって非常に有益な内容です。","importance":7},{"title":"RTX4090で日本語LLMはフルスクラッチできるのか","url":"https://zenn.dev/kiakiraki/articles/4f2592ebe1c6bc","source":"Zenn","published_at":"2026-12-27 16:41","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RTX4090で日本語LLMのフルスクラッチ学習に挑む","summary":"計算資源が高騰する中、一般ユーザーが所有するRTX4090（VRAM 24GB）という限られた環境で、日本語LLMをフルスクラッチで構築できるかを検証した実験記録です。150Mパラメータのモデルを作成し、事前学習およびSFT（事後学習）を実施しました。\n\n結果として、限定的なデータとチューニングなしの学習では、意味の通る回答を得るには至りませんでした。しかし、SFTの学習信号の弱さやデータの質など、失敗の原因を詳細に分析しています。この結果は、計算資源の制約下でLLMを開発する際の重要な知見として、改善策の考察に繋がっています。","importance":7},{"title":"力強くブログを108記事アウトプットする日のために eject コマンドで除夜の鐘を作った","url":"https://zenn.dev/j_sakamoto/articles/abdeffd5d52a6d","source":"Zenn","published_at":"2026-12-27 11:46","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ejectコマンドで物理的な除夜の鐘を鳴らす工作","summary":"ブログ投稿イベントに合わせて、PCの光学ドライブトレイを操作する「eject」コマンドを活用し、物理的に鐘を突くシステムを構築したユニークな工作記録です。Web API経由で投稿を検知し、トレイの開閉と鐘の音声を連動させました。\n\nハードウェアの準備から、webhookを用いたAPIサーバーの構築、インターネット経由での中継まで、技術的な工夫が凝らされています。物理的な鐘の代わりに紙芝居風の治具を作成するなど、遊び心あふれるアプローチで、コマンド操作による物理干渉の楽しさを体現しています。","importance":4},{"title":"AI 時代のソフトウェアエンジニアの生き方と学び方","url":"https://zenn.dev/knowledgework/articles/5ac6eb1e8ad4b2","source":"Zenn","published_at":"2026-12-25 12:26","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代にエンジニアが学ぶべきは「思考の外部化」を防ぐ基礎力と狂気","summary":"AIがコードを書く時代において、エンジニアの価値は「コードを書くこと」から「AIと対話して妥当性を判断すること」へ変化しています。すべてをAIに任せる「思考の外部化」は、主体性を失い、AIの回答を鵜呑みにする空洞化を招くリスクがあります。\n\nAI時代に必要な学びとは、AIという優秀な友人と対等に付き合うための基礎知識や読解力、論理力です。また、自分自身の経験を頭の中で発酵させること、そしてAIには代替できない「自分だけが成し遂げたいという狂気」を持つことが重要です。AIを使いこなすためにも、人間側の深い思考力と主体性がこれまで以上に求められています。","importance":8},{"title":"Cloudflare D1 の読み取り行数を減らす：1日327万行から見直した5つの SQL","url":"https://zenn.dev/it_navi/articles/d1-rows-read-reduction","source":"Zenn","published_at":"2026-12-27 17:20","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Cloudflare D1の無料枠を維持するためのSQL最適化：読み取り行数削減の5つの手法","summary":"Cloudflare D1の無料プラン（1日500万行）の上限に達した個人開発サイトが、SQLの最適化を通じて読み取り行数を劇的に削減した事例です。D1の課金対象は「結果の行数」ではなく「調べた行数」であるため、全件走査を避けるための索引設計が重要となります。\n\n記事では、複合主キーの索引利用、ORDER BYによる索引の無効化回避、IN句の掛け算問題の解消、集計結果のキャッシュ化など、具体的な5つの改善例を紹介しています。EXPLAIN QUERY PLANを用いた実行計画の確認方法など、SQLite/D1ユーザーにとって実践的な最適化ガイドとなっています。","importance":7},{"title":"年末年始に Amplify Gen 3 で Web アプリを作り、Amplify Your Ideas に応募してみないか","url":"https://zenn.dev/aws_japan/articles/00cfbf686687dd","source":"Zenn","published_at":"2026-12-27 08:14","genre":"web","genre_label":"Web開発・言語","headline":"AWS Amplify Gen 3でWebアプリを開発し、賞金総額10万ドルのコンテストに応募しよう","summary":"re:Invent 2026で発表された新しいAWS Amplify（Gen 3）を活用したWebアプリ開発コンテスト「Amplify Your Ideas」が開催されています。個人またはチームで参加可能で、技術革新性や実用性などが審査されます。\n\n本記事では、コンテストの概要や審査基準に加え、AIエージェントを活用してアイデア出しからデモ動画作成、記事執筆までを効率的に進める手法が解説されています。締切は2027年1月16日となっており、年末年始のまとまった時間を活用した開発に最適な機会です。","importance":7},{"title":"単体法を手で追ってPythonで書く：辞書とシンプレックス表で、隣の頂点へ移る","url":"https://zenn.dev/tmtk/articles/ebf4f0f21d1cd6","source":"Zenn","published_at":"2026-12-27 20:41","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"線形最適化の基礎「単体法」をPythonで実装し、頂点移動の仕組みを理解する","summary":"線形最適化の代表的なアルゴリズムである「単体法」について、理論と実装の両面から解説した記事です。単体法は、実行可能領域の頂点を移動しながら最適解を探索する手法であり、本記事では例題を用いて手計算でプロセスを追った後、Pythonによる実装方法を詳説しています。\n\n記事では、等式標準形への変換、基底変数と非基底変数の概念、辞書を用いた最適性の判定方法を丁寧に解説しています。行列演算を用いた辞書の更新ロジックを理解することで、大規模な問題でも効率的に最適解へ到達する単体法の本質を学べる内容となっています。","importance":6},{"title":"いますぐAmazonでポイント還元Meta glassを買ってビックカメラで度付きレンズを入れて使い倒せ｜マシーナリーとも子","url":"https://note.com/mahinari_tomoko/n/n0fbe87cc9f9e","source":"Hatena","published_at":"2026-12-27 07:34","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Meta Glassを度付きレンズ化してアクションカムとして使い倒すための実践ガイド","summary":"Meta Glassをハンズフリーのアクションカムとして活用する体験談です。手頃な価格で導入できる一方で、度付きレンズへの対応が課題となりますが、ビックカメラ等の大手量販店で対応可能なケースがあることが紹介されています。\n\n実際に使用してみると、翻訳機能やVlog撮影など海外旅行や日常での利便性が高い一方、スマートグラス特有の操作の難しさも存在します。購入を検討しているユーザーにとって、レンズ交換のハードルを越えるための貴重な実体験レポートです。","importance":4},{"title":"投資界隈の「逆神」を数理モデルで考えてみた","url":"https://zenn.dev/ageonsen/articles/d1a97a62989d29","source":"Zenn","published_at":"2026-12-27 11:55","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"投資界隈の「逆神」現象を数理モデルで分析","summary":"投資系インフルエンサーの中でも、予測が外れ続けることで逆に注目を集める「逆神」という現象を、進化ゲーム理論を用いて数理モデル化しました。なぜ逆神に多くのフォロワーが集まるのか、そのメカニズムを考察しています。\n\nフォロワーの売買行動が価格に影響を与え、それが発信者の予測能力に対する評価を更新するというフィードバックループをモデルに組み込んでいます。個人の投資スキルだけでなく、集団心理や市場への影響力が相互作用することで、逆神という存在が維持される可能性を示唆しています。","importance":5},{"title":"マイナポータルで約30万人の個人情報が漏えいした件についてデジタル庁が釈明","url":"https://news.mynavi.jp/article/20261226-5605184/","source":"Hatena","published_at":"2026-12-26 13:06","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"マイナポータル関連システムへの不正アクセスで約30万人の個人情報が漏えいの可能性","summary":"デジタル庁は、マイナポータルと連携する「ぴったりサービス」および「法人設立等ワンストップサービス」への不正アクセスにより、約30万人の個人情報が漏えいした可能性があると発表しました。氏名や住所に加え、マイナンバーや口座番号も含まれています。\n\n申請途中で中断した際の保存データが狙われたと見られ、現在はサービスを停止して対策を進めています。デジタル庁はマイナンバー単体での悪用は困難との見解を示していますが、なりすましやフィッシング詐欺への警戒を呼びかけています。行政サービスのセキュリティ設計における課題が浮き彫りとなりました。","importance":10},{"title":"UIをパクるということ","url":"https://zenn.dev/tb_nim/articles/d8c32ae767bc59","source":"Zenn","published_at":"2026-12-27 17:21","genre":"web","genre_label":"Web開発・言語","headline":"UIデザインの模倣と共有財産：パクリとインスピレーションの境界線を考える","summary":"UIデザインの模倣（パクリ）に対するモヤモヤを起点に、デザインの共有財産としての側面と、クリエイティブにおける盗用の是非を考察したエッセイです。Pull-to-Refreshのような標準的なUIパターンは、もはや誰か一人のものではなく、ユーザーと開発者の共有財産であると論じています。\n\n一方で、デザイナーが細部まで悩み抜いた工夫を丸ごとコピーすることは、依然として倫理的な問題があるとも指摘しています。AIの普及によりデザインの模倣が容易になった現代において、単なる画面の並びの類似と、思考の盗用をどう区別すべきか、クリエイティブのあり方を問い直す内容です。","importance":5},{"title":"「みんなMuseやってる…ジェミニとかチャッピーとなんか違うの？」に対して他のAIと使い比べたヒトから使用感がいろいろ集まる…「とにかく可愛い」の声も","url":"https://togetter.com/li/2790548","source":"Hatena","published_at":"2026-12-27 17:02","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI「Muse」の評判と他モデルとの使い分け：自発的な秘書ムーブがもたらす体験","summary":"新しいAIツール「Muse」に対するユーザーの反応や、他のAI（GeminiやChatGPTなど）との使い分けについてまとめた記事です。Museは自発的に行動する「秘書っぽい」挙動が特徴で、タスク管理や日常の記録、話し相手として高く評価されています。\n\n一方で、個人情報の取り扱いや自動決済のリスクなど、強力なAIゆえの注意点も指摘されています。開発や勉強にはChatGPT、日常のルーチンや日程管理にはMuseといったように、用途に応じてAIを使い分けるユーザーの知恵が集まっており、生成AIが生活に深く浸透しつつある現状が伺えます。","importance":6},{"title":"Hollyland Lark M2S コンボ（カメラRX / USB-C RX / Lightningケーブル付属）iPhone、カメラ、Android、PCに対応するワイヤレスラベリアマイク、チタニウム仕様のクリップ、ノイズキャンセリング搭載、最大30時間使用可能、Vlog、インタビュー、コンテンツ制作に最適な1台。","url":"https://jp.hollyland.com/products/lark-m2s","source":"Hatena","published_at":"2026-12-27 00:32","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"超軽量・高音質なワイヤレスマイク「Hollyland Lark M2S」の魅力と活用シーン","summary":"わずか7gという業界最軽量クラスの送信機を備えたワイヤレスラベリアマイク「Hollyland Lark M2S」の紹介です。48kHz/24bitのハイファイ音質と強力なノイズキャンセリング機能を搭載し、Vlogやインタビュー、オンライン会議など幅広いシーンに対応します。\n\niPhone、カメラ、PCなど多様なデバイスとの接続を可能にするコンボ構成が特徴で、ケースから取り出すだけでペアリングが完了する手軽さが評価されています。動画制作を本格化させたいクリエイターにとって、高い汎用性と装着感を両立した有力な選択肢です。","importance":4},{"title":"立民・辻元清美氏「半分ぐらい泣いてます」小泉氏追及などで批判浴び…年末にAI断ち誓う","url":"https://www.sankei.com/article/20261227-OBVN7EHZKREXLF7OSOFYEFSW2Y/?outputType=asynd","source":"Hatena","published_at":"2026-12-27 17:46","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"辻元清美氏が明かすAIへの依存と自立宣言：政治家の孤独とテクノロジーの距離感","summary":"立憲民主党の辻元清美参院議員が、自身のYouTubeチャンネルでAIに悩みを相談していたことを明かし、年末を機に「AIから自立する」と宣言したニュースです。政治活動における批判や孤独感の中で、AIが精神的な支えとなっていた一方で、依存への懸念も語られています。\n\n記事では、国会での追及活動や法案審議を巡る苦悩、そして党の再結集に対する期待など、政治家としての人間的な側面が描かれています。AIが個人のメンタルヘルスや意思決定に与える影響という、現代社会における新たな課題を象徴するエピソードです。","importance":3},{"title":"ベネッセ、全てのデジタルサービス停止　不正アクセスを受け詳細調査 - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOUC260ZV0W6A221C2000000/","source":"Hatena","published_at":"2026-12-26 20:23","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ベネッセが不正アクセスを受け、全デジタルサービスを停止し詳細を調査中","summary":"ベネッセコーポレーションが一部会員サイトでの不正アクセスを検知し、安全確認のため個人向けおよび学校向けの全デジタルサービスを停止しました。進研ゼミのタブレット学習やミライシードなど、広範なサービスが影響を受けています。\n\n2026年12月24日時点で詳細調査中であり、状況が判明次第報告するとしています。教育現場や家庭での学習環境に大きな影響が出ており、企業におけるセキュリティ対策とインシデント対応の重要性が改めて浮き彫りとなりました。","importance":9},{"title":"Quarto 2 がもうすぐリリースされる","url":"https://zenn.dev/yutannihilation/articles/14f97c02d0a187","source":"Zenn","published_at":"2026-12-27 15:52","genre":"web","genre_label":"Web開発・言語","headline":"Rustで刷新された次世代ドキュメント生成ツールQuarto 2","summary":"コードを含むMarkdownからドキュメントを生成するQuartoの次期バージョン「Quarto 2」が2027年1月にリリース予定です。最大の特徴はRustによる全面的な書き直しで、パフォーマンスの向上と機能拡張が図られています。\n\n主な新機能として、P2Pライブラリ「iroh」を用いたローカルプレビューの共有や共同編集機能、ブラウザ上で動作するWASM版の提供が挙げられます。既存のQuarto 1からの移行には一部修正が必要ですが、並列処理の高速化など、ドキュメント作成の効率を大幅に高めるアップデートが期待されています。","importance":6},{"title":"さよならローカルCLI、Claude Projectsへようこそ","url":"https://zenn.dev/karamage/articles/0ef44d8437e7b7","source":"Hatena","published_at":"2026-12-26 19:29","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ローカルCLIからClaude Projectsへ、AI開発の抽象レベルを一段上げる運用スタイル","summary":"ターミナルでのCLI操作から、Claude Projectsを活用したクラウドベースのプロジェクト管理への移行が注目されています。単なるツール変更ではなく、エンジニアが個々のエージェントを制御する段階から、プロジェクト全体をマネジメントする段階への進化を意味します。\n\nテストハーネスや判断原則をリポジトリに同梱し、AIが自律的に検証・実装を行う環境を整えることで、人間は例外処理やレビューに集中できます。自己検証の仕組み（Quality Gate）を構築することが、クラウド運用成功の鍵となります。","importance":9},{"title":"デザイナーとエンジニアは筋トレをしなさい","url":"https://zenn.dev/appleworld/articles/53a1b755ef810c","source":"Hatena","published_at":"2026-12-26 20:30","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"デザイナーとエンジニアが筋トレをすべき5つの理由と仕事への好影響","summary":"デスクワーク中心のデザイナーやエンジニアに対し、健康維持だけでなく仕事のパフォーマンス向上のために筋トレを推奨する記事です。座りっぱなしによる身体的負荷の軽減や、判断力の維持、メンタルヘルスの安定など、筋トレがもたらす具体的なメリットが解説されています。\n\n週30〜60分程度の短時間でも健康リスク低減に寄与するという研究結果を引用し、忙しい時期でも「ゼロにせず減らして続ける」ことの重要性を説いています。持続可能なキャリアを築くための自己投資として筋トレを提案しています。","importance":5},{"title":"自分でAIネイティブなメールサーバーを書いてGMailからの脱却を図ったら、とんでもなく楽しい世界になった","url":"https://wirelesswire.jp/2026/12/95261/","source":"Hatena","published_at":"2026-12-27 09:49","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIネイティブなメールサーバー自作によるGMail脱却","summary":"GoogleによるAIツール以外のアクセス制限強化を受け、独自のAIネイティブなメールサーバーを自作した体験記です。SMTPプロトコルを維持しつつ、エージェントごとのセッション管理や過去ログの検索APIを備えています。\n\n仕事を「人格」として擬人化し、複数のAIエージェントと同時にコミュニケーションをとることで、タスク処理能力を飛躍的に向上させる試みです。人間が文脈に基づいて記憶しやすい性質を活かし、AIとの協働環境を最適化する、プログラマーならではの挑戦的なアプローチです。","importance":7},{"title":"データモデリングでドメインを駆動するために葛藤した話 - BASEプロダクトチームブログ","url":"https://devblog.thebase.in/entry/2026/12/23/110000","source":"Hatena","published_at":"2026-12-26 20:57","genre":"web","genre_label":"Web開発・言語","headline":"画面設計から脱却し、業務分析に基づいたデータモデリングでドメインを駆動する","summary":"BASEのプロダクト開発において、DDDとクリーンアーキテクチャを導入する中で直面した「エンティティ名付け」の葛藤を綴った記事です。画面の表示項目に引きずられたモデル設計が、将来的な機能拡張の足かせになる問題点を指摘しています。\n\n解決策として、画面や帳簿を「業務を記録するもの」として再定義し、画面の都合ではなく業務フローの本質からモデルを導き出すアプローチを提案しています。実装コストを抑え、変更に強いシステムを構築するための重要な知見です。","importance":7},{"title":"AIエージェント向けにヘッドレスBlenderを代替可能な「Sculta」、ネイティブ版で約1.7MB・WASM版で約0.8MBのRust製ヘッドレス3D多面体モデリングエンジン","url":"https://gigazine.net/news/20261227-sculta/","source":"Hatena","published_at":"2026-12-27 15:16","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェント向け軽量3DモデリングエンジンSculta","summary":"「Sculta」は、AIエージェントによる利用を前提に設計された、純粋Rust製の軽量3D多面体モデリングエンジンです。ネイティブ版で約1.7MB、WASM版で約0.8MBという極めてコンパクトなサイズを実現しています。\n\nヘッドレスBlenderの代替として、宣言型のパイプ言語や高速なブーリアン演算、ゼロGPUレンダリング機能を備えています。MCPサーバーとしての提供や、多様な3Dフォーマットへの変換に対応しており、クラウド環境やエージェントVMなど、あらゆる場所で効率的な3Dモデリングワークフローを構築可能です。","importance":7},{"title":"イメージスキャンで見つかった脆弱性の対応順をランタイム情報とAIで決める - Timee Product Team Blog","url":"https://tech.timee.co.jp/entry/2026/12/26/163047","source":"Hatena","published_at":"2026-12-26 19:58","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ランタイム情報とAIを活用し、コンテナ脆弱性の対応優先度を最適化する手法","summary":"タイミーのプラットフォームエンジニアリングチームによる、コンテナイメージの脆弱性トリアージ手法の解説です。単なるCVSSスコアだけでなく、ランタイムコンテキスト（実際に読み込まれているか、外部到達可能か）を考慮することで、対応の優先度を判断しています。\n\nAmazon InspectorのRuntime ReachabilityやSSVCの考え方を組み合わせ、DatadogとDevinを用いて脆弱性対応を自動化するプロセスを紹介しています。限られたリソースをリスクの高い箇所に集中させるための実践的なアプローチです。","importance":8},{"title":"RailsアプリをRoundHouseとSpinelでバイナリにしてRails・Goと比較してみた","url":"https://zenn.dev/okamyuji/articles/spinel-roundhouse-rails-go-postgres-bench","source":"Zenn","published_at":"2026-12-26 18:09","genre":"web","genre_label":"Web開発・言語","headline":"RailsアプリをRoundHouseでバイナリ化し、Rails・Goとの性能を比較検証","summary":"Rubyのコードをネイティブバイナリに変換する「RoundHouse」と「Spinel」を用い、Railsアプリの性能改善を試みた検証記事です。Railsのコードをそのままバイナリ化することで、Rails単体と比較して処理件数が向上することを確認しました。\n\n一方で、Go言語と比較すると依然として性能差があることも明らかになりました。ボトルネックの特定やGC設定の調整による改善プロセスも詳細に記録されており、既存のRails資産を活かしつつパフォーマンスを追求したいエンジニアにとって有益なデータです。","importance":7},{"title":"川端康成の「タレ」をSakana AIに継ぎ足せるか","url":"https://zenn.dev/densan_techblog/articles/4d5dd60f835aee","source":"Zenn","published_at":"2026-12-27 19:41","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Sakana AIの「Namazu」で川端康成の文体を継承し、文学的表現を生成する試み","summary":"川端康成の『雪国』の文体や世界観をAIに継承させ、独自の表現を生成できるかを検証した実験的な記事です。Sakana AIの「Namazu」モデルを用い、特定のプロンプトや「魂・骨・韻」という独自のフレームワークを組み合わせて、AIが文学的な深みを持つ文章を生成できるかを試みています。\n\n単にスタイルを模倣させるだけでなく、具体的な動作や情景描写を指示することで、AIが「徒労」といった抽象的な概念をどのように解釈し、物語に落とし込むかを考察しています。AIと文学的感性の融合というユニークなアプローチを通じて、生成AIの表現力の可能性を探る興味深い試みです。","importance":5},{"title":"WindowsのSSD、実は「HDD時代の命令」を変換して動かしていた。本来の速さを引き出す新ドライバー、Windows 11にも導入へ - すまほん!!","url":"https://smhn.info/202612-windows-11-native-nvme-driver-scsi-translation","source":"Hatena","published_at":"2026-12-26 10:25","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"WindowsのSSD性能を最大化する新ドライバー、一般PCへの導入計画が進行中","summary":"Microsoftは、NVMe SSDへの命令をSCSI経由で変換していた従来の処理を廃止し、直接命令を送る新しいネイティブNVMeドライバーを一般PC向けWindowsにも導入する計画です。この変換処理はNVMe本来の並列処理能力を制限しており、新ドライバーによりCPU負荷の軽減と読み込み速度の向上が見込まれます。\n\nWindows Server 2025で先行導入されたこの技術は、検証で読み込み速度が最大34%向上する結果が出ています。現在はWindows 11のInsider Preview版で試験的に有効化されており、2027年初頭には一般ユーザーへ展開される見込みです。既存のNVMe SSDの性能を買い替えなしで引き出せる重要なアップデートとなります。","importance":8},{"title":"AI駆動開発 CIとE2Eがボトルネックになったので、E2E Analyzerを作った","url":"https://zenn.dev/egu777/articles/why-i-built-e2e-analyzer","source":"Zenn","published_at":"2026-12-26 13:51","genre":"web","genre_label":"Web開発・言語","headline":"AI駆動開発のボトルネックを解消する、E2Eテスト診断CLI「E2E Analyzer」の開発","summary":"AIエージェントによる開発でCIやE2Eテストがボトルネックとなる問題に対し、テストの実行時間や失敗原因を分析するCLIツール「E2E Analyzer」を開発した事例です。CIの待ち時間やテストの重複実行を可視化し、効率的な修正を支援します。\n\n実験を通じて、テストの重複依頼をまとめることで実行時間を大幅に短縮できることを証明しました。CIのログを読み解き、再試行を含むテストの所要時間を分析することで、エージェントに的確な修正指示を出すための強力な武器となります。","importance":7},{"title":"各社のオントロジーは何が違うのか：Palantir、Microsoft、Snowflake、AWS、NVIDIA、Databricks を比べる｜Steven Valentain","url":"https://note.com/engorgio/n/nf28ecd4a0ce1","source":"Hatena","published_at":"2026-12-26 17:04","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Palantir、Snowflake、Databricksなど各社の「オントロジー」製品を比較分析","summary":"主要6社（Palantir、Microsoft、Snowflake、AWS、NVIDIA、Databricks）が提供する「オントロジー」製品の定義と役割を比較した分析記事です。各社で「オントロジー」の解釈が異なり、データ基盤の中に置く型と、データの手前に置いて外からつなぐ型に分類されます。\n\nPalantirはデータとアクションを一体化させ、Snowflakeは業務用語集として位置づけるなど、アプローチの違いが明確です。AIエージェントが業務データをどう解釈し、アクションを実行するかを理解する上で、各社の設計思想を比較する貴重な資料です。","importance":8},{"title":"Isaac Automatorで、AWSのGPUインスタンスにIsaac Simを立ち上げる手順（Windows・GPUなし）","url":"https://zenn.dev/stepwiserobo/articles/isaac-automator-aws-setup","source":"Zenn","published_at":"2026-12-27 15:48","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Isaac AutomatorでAWS上にロボットシミュレータを構築","summary":"GPUを持たない個人開発者が、NVIDIAの「Isaac Automator」を活用してAWSのGPUインスタンス上にIsaac Simを構築する手順を解説しています。WSL2環境からコマンド一つで環境を自動構築できる点が特徴です。\n\n構築にはGPUインスタンスの上限緩和申請や、セキュリティを考慮したIAMユーザーの設定が不可欠です。本記事では、デプロイから接続、起動までのステップを網羅しており、クラウドGPUの止め忘れ対策など、コスト管理の観点も含めた実践的なガイドとなっています。","importance":6},{"title":"DFDガイドライン","url":"https://future-architect.github.io/arch-guidelines/documents/forDiagrams/dfd_guidelines.html","source":"Hatena","published_at":"2026-12-27 14:13","genre":"web","genre_label":"Web開発・言語","headline":"システム設計の精度を高めるデータフロー図（DFD）ガイドライン","summary":"システム設計におけるデータフロー図（DFD）の記法と活用方法をまとめたガイドラインです。DFDはシステムをプロセスとデータの流れに分割し、依存関係を可視化することで、適切な機能分割や疎結合なアーキテクチャの検討を支援します。\n\n従来のデマルコ式やゲイン・サーソン式ではなく、現代のツールで効率的に作図できる手法を推奨しています。ドメイン駆動設計（DDD）と組み合わせることで、業務知識の整理やチーム間のコミュニケーションを円滑にし、実装のシンプル化を目指すための実践的な指針となっています。","importance":5},{"title":"翼まわりの流れをGNNで予測するなら、ネットワークはどんな形になるのか ― 実装前に調べてみた","url":"https://zenn.dev/otas20261115/articles/gnn-network-structure-airfrans","source":"Zenn","published_at":"2026-12-27 12:04","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"GNNを用いた翼まわりの流体解析予測のネットワーク構成","summary":"グラフニューラルネットワーク（GNN）を用いて、節点数の異なるメッシュでも扱える流体解析（CFD）結果の予測手法を調査しています。例題としてAirfRANSデータセットを採用し、MeshGraphNetsの論文を参考にネットワーク構造を具体化しました。\n\n変換NN、更新NN、出力NNの3層構造を15回繰り返す構成を詳細に分析し、重みの多さや情報の伝播範囲といった実装前の課題を明らかにしています。物理現象をグラフ構造として学習させるための具体的なネットワーク設計のプロセスが示されています。","importance":6},{"title":"マネージャーからプレイヤーに転生した僕が、2027 年に向けて押さえておきたい Google Cloud の 4 つの技術領域","url":"https://zenn.dev/google_cloud_jp/articles/82a7572741c218","source":"Zenn","published_at":"2026-12-25 18:26","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"マネージャーから現場復帰したエンジニアが選ぶ、2027年必須のGoogle Cloud技術","summary":"マネージャーからプレイヤーへ転生したGoogle Cloudのエンジニアが、現場で実感した「2027年に押さえるべき4つの技術領域」を解説します。AI活用がチャット利用から業務ワークフローへの組み込みへと進化する中、安全かつ効率的なエージェント運用のための基盤が重要視されています。\n\n具体的には、モデルの付け替えを容易にする「Model Garden」、エージェントの実行とガバナンスを担う「Gemini Platform」、ネットワーク境界を制御する「VPC-SC」、そしてAIのコンテキスト基盤となる「BigQuery」の4つが挙げられます。これらを組み合わせた3層構成の設計が、今後のエンタープライズAI活用の標準になると提言しています。","importance":8},{"title":"なぜ「全部E2Eにする」という考えにこれほど心を躍らされているのか","url":"https://zenn.dev/ubie_dev/articles/42b611fb439c4b","source":"Zenn","published_at":"2026-12-25 10:08","genre":"web","genre_label":"Web開発・言語","headline":"単体テストからE2Eテストへ。AI時代のテスト戦略の転換点","summary":"「単体テストを捨てて全部E2Eにする」という過激な主張が注目を集めています。これは、テストが実際のユーザーの振る舞いに近ければ近いほど、自信を持ってリリースできるという考え方に基づいています。かつてE2Eテストが敬遠されていたのは、技術的な制約や不安定さが原因でしたが、現在はツールが洗練され、AIの活用で記述も容易になりました。\n\n今後は、ユーザーが取りうる振る舞いを分母としたE2Eテストのカバレッジが重要になります。AIの圧倒的なコーディング力を武器に、テストコードを「実際の使われ方」の記述として書くことが可能になりました。単体テストの不要論ではなく、テストの主軸をユーザー体験に近いE2Eへと移す潮流が加速しています。","importance":7}]};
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
