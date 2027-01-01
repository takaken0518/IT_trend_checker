// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2027-01-02 02:59:58 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"データアナリストの仕事と生成AI時代の立ち回り方","url":"https://zenn.dev/hawkymisc/articles/data-analyst-genai-era","source":"Zenn","published_at":"2027-01-02 00:18","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"生成AI時代におけるデータアナリストの役割と立ち回り","summary":"生成AIの進化により、データ分析の工程の大部分が自動化可能となり、従来のデータアナリストの役割は大きく変化している。問いの定義から分析、施策提案までAIが代替できるため、アナリストは「AIで分析できる環境の構築」と「ビジネスサイドの問いの定義支援」に注力すべきである。\n\n今後は、AIがコンテキストを正しく理解できるようなデータパイプラインの整備や、分析結果を施策に繋げられないユーザーへのコンサルティングが重要な価値となる。ボトルネックを排除し、AIを最大限活用する組織作りがデータアナリストの新たなミッションである。","importance":9},{"title":"【入門】Argo CDとは","url":"https://zenn.dev/hungry/articles/67a2e6feeef883","source":"Zenn","published_at":"2027-01-02 00:46","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"GitOpsを実現するArgo CDの基本概念と仕組み","summary":"Argo CDは、Gitリポジトリ上のマニフェストをKubernetesクラスタに同期するGitOpsツールである。Gitを唯一の正（Single Source of Truth）とし、クラスタの状態を自動的にGitに合わせるPull型の運用を実現する。\n\nArgo CDのApplication詳細画面では、Health StatusとSync Statusの2つの指標で状態を管理する。手動Syncや自動同期のポリシー設定により、リリースのタイミングを制御可能。また、Argo CD自身が動くクラスタとデプロイ先が別でも運用可能であり、大規模な環境では設定リポジトリとアプリリポジトリを分離する構成が一般的である。","importance":8},{"title":"法律用語向けに Qwen3-ASR を追加学習した 2 か月の全記録：合成音声 6 万本、聞き取りの崩れ、重みの混ぜ合わせ、TTS の誤読","url":"https://zenn.dev/toridelaw/articles/qwen3-asr-legal-finetune-record","source":"Zenn","published_at":"2027-01-02 00:09","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"法律用語特化型ASRモデル構築：合成音声学習と重み混ぜ合わせの記録","summary":"法律用語に特化した音声認識モデルを構築するため、Qwen3-ASRを2ヶ月かけて追加学習した記録。実音声データがないため、合成音声を用いて学習データを生成し、誤り率を大幅に改善した。\n\n合成音声のみの学習では一般日本語の聞き取り精度が低下する課題に対し、学習前のモデルと重みを混ぜ合わせる手法（0.2 × 学習前 + 0.8 × 学習後）で解決。また、学習の揺れやTTSの誤読対策など、実務的な知見を共有している。モデルはHugging Faceで公開されており、法律分野での音声入力活用に貢献する。","importance":8},{"title":"新しい曲を無限に無料で演奏し続ける、生成AI非使用のジャズ、フュージョン、ボサノヴァのバンドを公開。そして妻がピアノの前に座ってジャズを弾き始めた（CloseBox） | テクノエッジ TechnoEdge","url":"https://www.techno-edge.net/article/2027/01/01/6204.html","source":"Hatena","published_at":"2027-01-01 17:17","genre":"other","genre_label":"総合・その他IT","headline":"生成AIを使わずアルゴリズムで無限演奏するジャズ・フュージョンバンド","summary":"生成AIに頼らず、音楽理論と乱数、プログラムによってブラウザ上で無限に演奏し続けるジャズ・フュージョン・ボサノヴァのバンド機関を開発した報告。RustとWebAssembly製の音楽エンジン「walzer」を使用し、小節単位でリアルタイムに譜面を生成することで、二度と同じ演奏を繰り返さない仕組みを実現しています。\n\nジャズ特有の「弱起」や「食って入る」といったニュアンスを数式やルールで再現する苦労や、当時の音楽番組を模した3D演出のこだわりを解説。技術と音楽的感性を融合させた、ユニークな個人開発プロジェクトの成果です。","importance":8},{"title":"graphql-rubyのN+1をDataloaderで解決する仕組みを理解する","url":"https://zenn.dev/ucchiii/articles/d32389833c7444","source":"Zenn","published_at":"2027-01-02 02:09","genre":"web","genre_label":"Web開発・言語","headline":"graphql-rubyのN+1問題をGraphQL::Dataloaderで解決する仕組み","summary":"RailsのGraphQL実装において、includesやpreloadだけでは解決困難なN+1問題に対し、GraphQL::Dataloaderを用いた解決策を解説。親フィールドが子データの取得を担う従来の手法とは異なり、Dataloaderは子フィールドが必要なデータを自ら要求し、バッチ処理で効率的に取得する。\n\n内部ではRubyのFiberを活用して処理を一時停止・再開し、複数のリクエストをまとめてSourceクラスで処理する仕組みとなっている。実装時には、fetchメソッドがIDと同じ順序・件数で結果を返すよう注意が必要であり、これにより無駄なクエリ発行を抑えつつ、複雑なネスト構造でも効率的なデータ取得が可能になる。","importance":7},{"title":"Expo（expo-widgets）のウィジェットで、好きなフォントを使う","url":"https://zenn.dev/kaistation/articles/expo-widgets-font","source":"Zenn","published_at":"2027-01-02 00:32","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Expoウィジェットでカスタムフォントを表示するConfig Plugin実装","summary":"Expoアプリにおいて、アプリ本体で読み込んだフォントがウィジェットに反映されない問題に対し、Config Pluginを用いてウィジェット拡張にフォントを同梱する方法を解説。ウィジェットはアプリとは別の拡張として動作するため、個別にフォントファイルとInfo.plistの設定が必要となる。\n\n実装にはPythonのfonttools（pyftsubset）を使用してフォントサイズを最適化し、ウィジェットのメモリ制限を回避する手法を紹介。Config Pluginをexpo-widgetsより前に実行させることで、ビルド時に自動的にフォントが適用される仕組みを構築できる。","importance":5},{"title":"2027年のエンジニアの生き残り戦略を考えてみた","url":"https://zenn.dev/polysoft/articles/9ac1c3b647c6c3","source":"Hatena","published_at":"2027-01-01 11:40","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代に生き残るエンジニアはバックエンドとインフラに集約される","summary":"フリーランス市場の縮小とAIによる実装工程の圧縮により、クライアントサイド開発はAIによる代替とレビュー省略が進みやすい状況です。一方、バックエンドやインフラ領域はセキュリティリスクが高く、サプライチェーン攻撃への対策として人間によるレビューが不可欠です。\n\n生き残るための戦略として、高リスク領域の専門性を深めつつ、上流工程をフルスタックに担当できる能力が重要です。AIの生成コードを信頼せず、多層防御の観点から人間が最終的な責任を持つ構造は、今後も変わらないと予測されます。","importance":9},{"title":"グラフDBの良さを知るために恋愛の三角関係をケーススタディしてみる","url":"https://zenn.dev/uzuraming/articles/6ab0020e1b6438","source":"Zenn","published_at":"2027-01-01 17:21","genre":"other","genre_label":"総合・その他IT","headline":"恋愛の三角関係で学ぶグラフDBとRDBの構造的な違い","summary":"グラフDBの利点を理解するために、人間関係を題材にしたケーススタディ。RDBでは「友達」という表をJOINするだけでは見えない関係性が、グラフDBでは点と線で直感的に表現され、複雑な相関関係を容易に辿れることを示しています。\n\nRDBは集計処理には向いているが、関係性の深掘りや動的なルール追加にはグラフDBが適していると解説。AI駆動開発において、膨大なデータから隠れた関係性を導き出す際にグラフDBが注目される理由を、初心者にも分かりやすく論理的に説明しています。","importance":7},{"title":"米NSAなど5機関、AIで弱体化した現行暗号を名指し公表。あと4年許容から直ちに非推奨など、耐量子暗号移行が3年～8年前倒し | テクノエッジ TechnoEdge","url":"https://www.techno-edge.net/article/2026/12/31/6200.html","source":"Hatena","published_at":"2026-12-31 18:29","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIによる暗号解読リスクで耐量子暗号への移行が大幅前倒し","summary":"OpenAIとAnthropicの未公開AIモデルが現行の公開鍵暗号に弱点を発見したことを受け、米政府機関が耐量子暗号（PQC）への移行日程を大幅に前倒ししたニュース。P-256などの楕円曲線暗号が即日非推奨となり、2027年末には使用不可となる厳しいスケジュールが示されました。\n\nこの事態は、AIの進化が暗号技術の寿命を縮めるという現実的な脅威を浮き彫りにしました。民間企業や政府機関は、数年先を見越していた移行計画を2027年前半へ前倒しする必要に迫られており、セキュリティ業界全体に大きな衝撃を与えています。","importance":10},{"title":"2027年、新言語Bloodで変わるAI駆動開発","url":"https://zenn.dev/karamage/articles/49662933e2b0ae","source":"Hatena","published_at":"2027-01-01 19:16","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI駆動開発の副作用を型で縛る新言語「Blood」の可能性","summary":"AIがコードを生成する時代において、人間による目視確認のボトルネックを解消するために開発された新言語「Blood」の紹介。Bloodは「型付きエフェクト」により、関数の外部I/O（ファイル、ネットワーク等）をコンパイル時に厳密に制限し、AIが意図しない副作用を混入させることを構造的に防ぎます。\n\nRustの安全性を継承しつつ、AIエージェントが生成するコードの検証を機械的に行うことに特化しており、モック地獄の解消やサプライチェーン防御にも寄与します。AIの暴走を言語レベルで制御し、開発効率と安全性を両立させる次世代の言語設計思想として注目されます。","importance":9},{"title":"コードベースが唯一の正なら関数型ドメインモデリングを採用したい","url":"https://zenn.dev/polyco/articles/cd1c9f6991aa7d","source":"Zenn","published_at":"2027-01-01 23:43","genre":"web","genre_label":"Web開発・言語","headline":"コードベースを唯一の正とするための関数型ドメインモデリング","summary":"ドキュメントが腐敗しやすい環境において、コードそのものを仕様として信頼するための「関数型ドメインモデリング」の有効性を解説。TypeScriptを用いたモノレポ構成で、ドメイン層を純粋関数と型システムで構築する手法を提案する。\n\nBranded Typesを用いて意味の異なる値を型で区別し、不正な状態を表現不可能にすることで、AIエージェントが誤ったコードを生成するリスクを低減できる。DBや時刻などの副作用を純粋関数の外側に追い出し、ロジックを純粋に保つことで、テスト容易性と保守性が向上し、AI駆動開発との相性が非常に良い。","importance":7},{"title":"宇宙際タイヒミューラー理論の形式化とAIの性能の限界への挑戦 - 新一の「心の一票」：楽天ブログ","url":"https://plaza.rakuten.co.jp/shinichi0329/diary/202701010001/","source":"Hatena","published_at":"2027-01-01 23:16","genre":"other","genre_label":"総合・その他IT","headline":"宇宙際タイヒミューラー理論の形式化におけるAI活用の限界と課題","summary":"定理証明支援系Leanを用いた宇宙際タイヒミューラー理論の形式化において、AI活用を試みた際の経験と考察を報告。AIに理論を理解させるためには、膨大な解説資料が必要であり、その資料作成自体が専門知識を持つ人間を必要とする「鶏と卵」の問題に直面している。\n\n特に「species/mutations」の定式化が理論理解の障壁となっており、AIが論理構造を正しく把握するためには、この概念の重要性を適切に伝える必要がある。AIは高度なコード生成能力を持つが、数学的理論の深い論理構造を自律的に理解するにはまだ限界があるという現状を指摘している。","importance":4},{"title":"ESP32-S3を小型サーバーにするOSを個人が開発 - FabScene（ファブシーン）","url":"https://fabscene.com/new/news/espix-esp32-s3-unix-like-os-ssh-server/","source":"Hatena","published_at":"2027-01-01 15:03","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ESP32-S3を小型サーバー化するUnix風OS「espix」が登場","summary":"Roan Brand氏が開発した「espix」は、ESP32-S3マイコンボードをSSH対応の小型サーバーに変えるUnix風OSです。EspressifのESP-IDF上で動作し、Linuxと共通のシステムコールを持つため、htopやSQLiteなどの移植プログラムが動作します。\n\n主な用途として、USBファイル共有やMQTTブローカー、Tailscale経由のネットワーク接続が想定されています。PSRAM 8MB搭載ボードではVNCによるデスクトップ表示も可能です。現在は開発途上であり、セキュリティ監査は未実施のため、外部接続にはVPN利用が推奨されています。","importance":6},{"title":"AI時代の生存戦略ではなく、妖怪化しない戦略｜a null-sensei","url":"https://note.com/goroman/n/n6716ea83390b","source":"Hatena","published_at":"2027-01-01 12:52","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代に「妖怪化」せず生存するための戦略的思考","summary":"AIによる技術民主化が進む中、自身の専門性がショートカットされる恐怖から「ステータス脅威」を感じ、プライドを増幅させて排他的になる「妖怪化」現象が指摘されています。これは年齢に関係なく、過去の成功体験という「質量」が大きすぎるエンジニアに起こりやすい防衛反応です。\n\n生存戦略として重要なのは、苦労を美徳化せず、変化を面白がる感性を保つことです。自分の質量を軽く保ち、新しい入り方を否定せず受け入れることで、時代に取り残される「妖怪」化を防ぎ、人間として柔軟に変化し続ける姿勢が求められています。","importance":8},{"title":"Wi-Fiのメモリリークを調べていたら、GoogleのQuick Shareにたどり着いた","url":"https://zenn.dev/dokata/articles/intel-pie-quick-share-setupapi","source":"Zenn","published_at":"2027-01-01 15:15","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Wi-Fiのメモリリーク原因を追跡しGoogle Quick Shareに到達した調査記録","summary":"WindowsのWi-Fiドライバー関連サービス（PIEServiceNew）がメモリリークを起こしていた原因を、Windowsのインストールログを駆使して追跡した調査記録。最終的に、Googleのファイル共有アプリ「Quick Share」がインストールしたIntel製ドライバーコンポーネントが原因であることを特定しています。\n\nSetupAPIのデバイスインストールログやAppLockerのイベントIDを解析し、複数の会社から提供されたドライバーが競合・重複していた経緯を解明。問題の切り分けから原因特定に至るまでの論理的なトラブルシューティングプロセスは、システム管理やデバッグの参考になります。","importance":8},{"title":"目次 — AI駆動型セキュア設計・開発","url":"https://sorane.dev/books/security/ja/toc","source":"Hatena","published_at":"2027-01-01 21:39","genre":"other","genre_label":"総合・その他IT","headline":"AI駆動型セキュア設計・開発に関する目次","summary":"AIを活用したセキュアなシステム設計および開発手法に関する記事の目次。AI駆動開発におけるセキュリティの担保や、開発プロセスへのAI統合に関するトピックを網羅的に扱うための構成案と思われる。","importance":4},{"title":"オレオレソフトウェアファクトリーを作ってみたら、次のボトルネックが見えてきた話","url":"https://zenn.dev/yoshiooon/articles/f074ed361ed687","source":"Zenn","published_at":"2027-01-01 12:41","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeでソフトウェアファクトリーを構築した結果と課題","summary":"Claude Codeを活用し、Issueの調査からPR作成までを自動化する「ソフトウェアファクトリー」を構築した事例です。1人日程度のタスクを並行して5〜10件消化できるなど、開発効率は劇的に向上しました。\n\n一方で、AIが自律的に実装を進めることで、仕様の曖昧さや方針決定の難しさがボトルネックとして浮き彫りになりました。AIは実装を高速化しますが、プロダクトの文脈やビジネス上の判断を伴う仕様策定は依然として人間が担うべき領域であり、AIとの協業における役割分担の再定義が求められています。","importance":9},{"title":"Frappe Gantt を3,000タスクで動かしたら1操作1秒かかったので、差分更新を自作した","url":"https://zenn.dev/sakimiterra/articles/e9362db7f9fb0e","source":"Zenn","published_at":"2027-01-01 23:55","genre":"web","genre_label":"Web開発・言語","headline":"Frappe Ganttのパフォーマンス改善：3,000タスク対応の差分更新実装","summary":"Frappe Ganttを3,000タスク規模で運用した際、操作のたびに発生する再描画で画面が固まる問題を解決するため、差分更新機能を自作した。ライブラリ標準のrefresh()は全要素を再生成するため重く、これを避けるために内部状態を直接操作する手法を採用した。\n\nタスクの挿入や変更時に影響範囲のみを描き直す処理を約250行で実装し、操作時間を数十ms以内に短縮。また、横スクロールの遅延はID検索処理の最適化で解消した。ライブラリの内部構造に依存するためバージョン固定が必要だが、大量データを取り扱うための現実的な保守戦略として機能している。","importance":6},{"title":"ゲーム開発では最初にデバッグメニューを作っておくといい","url":"https://zenn.dev/ggw_yamabato/articles/unity-debug-menu","source":"Zenn","published_at":"2026-12-31 21:08","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ゲーム開発の効率化に不可欠な「デバッグメニュー」の早期実装","summary":"ゲーム開発において、動作確認のために作成したコードを使い捨てにせず、デバッグメニューとして実装しておくことの重要性を説いた記事。開発初期からデバッグメニューを構築することで、実装者自身の効率的な検証だけでなく、QAチームによる実機検証や演出確認もスムーズに行えるようになります。\n\n記事では、Prefabを個別に用意せずコードからメニュー項目を追加できるUnity向けの実装手法を提案。開発の早い段階で検証機能を仕組み化しておくことで、後からの機能追加や修正時のコストを大幅に削減できるという、実用的な開発プラクティスの重要性を強調しています。","importance":7},{"title":"無限ジャズコンボ：二度と同じ演奏をしないチャージフリーのジャズバンド | テクノエッジ TechnoEdge","url":"https://www.techno-edge.net/article/2027/01/01/6201.html","source":"Hatena","published_at":"2027-01-01 16:35","genre":"other","genre_label":"総合・その他IT","headline":"二度と同じ演奏をしない無限ジャズコンボの紹介","summary":"ブラウザ上で動作し、二度と同じ演奏をしないチャージフリーのジャズバンド「無限ジャズコンボ」の紹介。ピアノトリオからテナーサックス、ビブラフォン、オルガンまで幅広い編成をカバーし、その場でリアルタイムに演奏を生成します。\n\n3D表示によるソロ演奏のズーム機能など、視覚的にも楽しめるBGMとして設計されており、ボタンを押すだけで無限に演奏が続く仕組み。技術的な裏付けと音楽的な楽しさを両立させた、Webブラウザの可能性を示すプロジェクトです。","importance":5},{"title":"Copilot code reviewの課金先が12月30日から組織に変わった、休み明けに確認する設定と予算","url":"https://zenn.dev/headwaters/articles/copilot-code-review-billing-organization","source":"Zenn","published_at":"2026-12-31 19:48","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"GitHub Copilot code reviewの課金先変更に伴う設定確認の注意点","summary":"2026年12月30日より、GitHub Copilot code reviewの課金先がデフォルトで「Organization」に変更されたことを受け、組織管理者が確認すべき設定と予算管理について解説した記事。これまではメンバー個人の利用枠が消費されていましたが、今後は組織側が費用を負担する形が標準となります。\n\n記事では、組織が影響を受けるかどうかの判断基準や、MemberとOrganizationの課金設定の違い、予算上限の設定方法を整理。意図しない課金を防ぐため、年明けの運用開始前に必ず設定を確認し、必要に応じて予算上限やレビューの深さを制限するなどの対策を講じるよう推奨しています。","importance":8},{"title":"CodeDeployを使用したECSブルーグリーンデプロイでの注意点","url":"https://zenn.dev/kotaro1117/articles/8bfe22529aa0a9","source":"Zenn","published_at":"2027-01-02 01:28","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"CodeDeployによるECSブルーグリーンデプロイの注意点と設定の勘所","summary":"AWS CodeDeployを用いたECSのブルーグリーンデプロイにおいて、ハンズオンでつまずきやすいポイントを整理。ECSサービスのデプロイコントローラー設定や、ALBのリスナー・ターゲットグループの正しい構成方法について解説する。\n\n特に、旧環境の終了待ち時間（Termination wait time）がデフォルトで60分と長く、デプロイが完了しないように見える点や、CodeDeploy用のサービスロールとECSタスク実行ロールの権限分離が重要である。本番環境ではロールバック要件を考慮しつつ、適切な待機時間を設定することが推奨される。","importance":6},{"title":"投機的デコーディングを4コアCPUで測ったら、コード修正は1.5〜2.1倍、日本語メールは0.64倍でした","url":"https://zenn.dev/zguo/articles/3e3c18f8dd6d00","source":"Zenn","published_at":"2027-01-01 23:26","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"投機的デコーディングのCPU計測：コード修正は高速化、メールは遅延","summary":"投機的デコーディングを4コアCPU環境で検証した結果、コード修正タスクでは1.5〜2.1倍の高速化が見られた一方、日本語メール作成などでは逆に4割ほど遅延することが判明した。\n\n高速化の要因は、コード修正が既存コードの書き写しが多く、予想が当たりやすいためである。逆にメール作成などは予想が外れた際の「計算のやり直し」コストが大きく、小さいモデルの読み込み時間も加算されるため、タスクの性質によって効果が分かれる。Mac等の環境で見積もる際は、モデルの量子化や計算の巻き戻しコストを考慮する必要がある。","importance":7},{"title":"無料で今すぐ快適化しよう　Windows 11を使いやすくする定番アプリ特集！ (1/3)","url":"https://ascii.jp/elem/000/004/465/4465285/","source":"Hatena","published_at":"2027-01-01 16:19","genre":"other","genre_label":"総合・その他IT","headline":"Windows 11を快適にする無料の定番アプリ特集","summary":"Windows 11の操作性や不満点を解消するための無料アプリを紹介する特集記事。Microsoft純正の「PC Manager」や「PowerToys」をはじめ、ファイル管理、デスクトップ整理、不要な通信遮断など、OSをカスタマイズして効率化するためのツールを厳選しています。\n\n現代的なデザインの圧縮・解凍ソフト「NanaZip」や、ファイル検索を高速化する「Everything」など、エンジニアの生産性を高めるための定番ツールが網羅されています。毎日使うOS環境を最適化し、ストレスを減らすための実用的なガイドです。","importance":5},{"title":"自分用のWebアプリを、Claude Code で少しずつ自動改善していく仕組みを考えてみた","url":"https://zenn.dev/tetsu_don/articles/bff59f23425623","source":"Zenn","published_at":"2027-01-01 19:14","genre":"web","genre_label":"Web開発・言語","headline":"Claude Codeを活用した自分用Webアプリの自動改善ループ構築","summary":"自分専用のWebアプリに対し、改善要望をGitHub Issueに集約し、Claude Codeを用いて段階的に修正を自動化する仕組みを構築した事例。Geminiを「聞き手」として活用し、曖昧な要望を具体的なIssueに整理するフローと、エラーログから修正の要否を判断するトリアージ機能を実装しています。\n\n完全自動化ではなく、人間が判断とマージを行う「ループエンジニアリング」を実践しており、開発体験の向上とメンテナンスコストの削減を目指しています。AIを単なるコード生成ツールとしてだけでなく、運用プロセス全体に組み込むための実践的なアプローチです。","importance":7},{"title":"スマホで楽譜を編集する画面を Jetpack Compose で作り、一度作り直した","url":"https://zenn.dev/meas_nobu/articles/ba5f516bb5ebc5","source":"Zenn","published_at":"2027-01-01 18:59","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Jetpack Composeによる楽譜編集画面の操作性改善と再設計","summary":"個人開発のAndroidアプリにおいて、楽譜編集画面の操作性を向上させるために行った再設計の記録。当初の「置くことはできるが修正が困難」という課題に対し、選択状態の導入や拡大表示、ボタンによる数値調整といったUI/UXの改善を実施しています。\n\n特に、音を動かす際の計算ロジックを「途中の結果から計算しない」設計にすることで、意図しない音の消去を防ぎ、Undo（元に戻す）操作を1回で完結させる工夫を解説。レビューを通じて見つかった「同じインスタンス判定」の落とし穴など、Compose開発における実践的な知見が共有されています。","importance":5},{"title":"「仕事思い出してやめてくれってなった」NHKの「ゆく年くる年」でまさかのサイバーセキュリティ企業（NTT）を中継、休み中のエンジニアにダメージを与えてしまう","url":"https://togetter.com/li/2793261","source":"Hatena","published_at":"2027-01-01 10:28","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"公開 2027年1月1日08:59 （17時間前） 社会 サイバー攻撃 話題 NTTデータ サイバーセキュリティ ネタ 画像 テクノロ…","summary":"公共の電波に本当のこと。の せ な い よ。\n\nありがとうございます。サイバーセキュリティ企業…渋いな。\n\n新たな視点や世間の反応を添えることで、読者の皆様にとって安心・安全で価値あるコンテンツとすることを目指しています。詳しくは 編集方針 をご覧ください。\n\n雌イルカの膣は人間以上に名器→再現したオナホ作ればいいんじゃね？→既にありました 5年ぶりに香港に来たら何もかも変わってて絶望してる。\n\nこれ、同じ場所なんだぜ…「俺の知ってる香港じゃねぇ」 「手伝いに来てくれてる男子スタッフの着物がすごかった」→「斬新すぎる…」「何年ものの基板？」「すごい柄！」と大評判。","importance":5},{"title":"「手を動かすこと」自体に価値があった時代の終わり｜Keiichiro Ono","url":"https://note.com/viz2k/n/naa78d24ee1a5","source":"Hatena","published_at":"2027-01-01 08:48","genre":"other","genre_label":"総合・その他IT","headline":"はじめにお久しぶりです。","summary":"はじめにお久しぶりです。米国西海岸時間でも今年はそろそろ終わりですが、2026年は技術史（あるいは人類史？）に残る年だと思ったので、主に自分のための記録として少し書いてみます。\n\nここでは在米邦人の生活関連の話題を中心に書いてきましたが、今回は私の本業のソフトウェア開発の話です。私は学生時代から四半世紀以上にわたって、研究者、特に生物学者が使うソフトウェアを作ってきました。\n\nその中でも、私が専門としてきたのは、研究者が遺伝子やタンパク質といった生体内の分子に関する各種データを統合して人間が理解できる形に描画し、それを使って分析して理解を深めるためのソフトウェア、つまりコンピュータベー お久しぶりです。その立場から見て今年が大きな転換点だと思ったのは、AIの性能が一線を越え、 プログラミング経験がほぼゼロの人でも、ある程度の規模のソフトウェアを作れるようになったからです 。","importance":5},{"title":"Lean UX × 異常検知：既存アプリに統計的異常検知UIを仕様駆動開発で統合","url":"https://zenn.dev/is_rw/articles/5f2f1f25f719ff","source":"Zenn","published_at":"2027-01-01 22:47","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Lean UXと仕様駆動開発を用いた統計的異常検知UIの統合","summary":"太陽光発電データに対し、統計的工程管理（SPC）を用いた異常検知機能を既存アプリに統合した事例。Lean UXキャンバスを起点とし、仕様駆動開発（SDD）を採用することで、Notebookレベルの分析をPoCプロダクトへと昇華させた。\n\nT^2統計量、SS-EWMA、Change-Point Detectionを組み合わせ、発電効率の季節変動を考慮した異常検知ロジックを構築。クリーンアーキテクチャを採用していたため、フロントエンドとバックエンドを疎結合に保ち、仕様駆動開発を破綻させずに機能追加を実現できた。生成AI支援によるUX設計の有効性も確認されている。","importance":6},{"title":"今年の生成AIのテーマは「局所と大域」である","url":"https://zenn.dev/tesla/articles/574a35a0f75b0e","source":"Zenn","published_at":"2027-01-01 10:38","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2027年のAIテーマは「局所と大域」の往復による世界モデルの更新","summary":"2025年の環境構築、2026年のシミュレーションを経て、2027年のAI開発は「局所と大域」の往復がテーマとなります。AIエージェントが局所的なタスクを高速にこなせるようになった今、その前提となる「世界モデル」の明示化と更新が重要です。\n\n企業や組織が何を当たり前とし、どう動くと考えているかという因果の地図（オントロジー）をAIと共有し、シミュレーションの精度を高める必要があります。無数の候補から何を選ぶかだけでなく、その選択基準そのものを問い直す再帰的な自己改善が求められています。","importance":8},{"title":"普段使ってる開発環境 2027 年初 - tokuhirom's blog","url":"https://blog.64p.org/entry/2027/01/01/101550","source":"Hatena","published_at":"2027-01-01 12:00","genre":"web","genre_label":"Web開発・言語","headline":"AIエージェント中心へ移行した2027年の開発環境","summary":"2027年現在の開発環境は、IDEからターミナルベースのAIエージェント操作へと大きく変化しました。JetBrainsやVS Codeなどの重厚なIDEから離れ、herdrやwezterm、miseを用いた軽量かつ自動化された環境へ移行しています。\n\n開発の主役はAIエージェントとなり、設定管理やウィンドウ操作もAIとの協業で最適化されています。Nixなどの複雑な管理ツールを避け、miseによるシンプルな管理と、Claude Codeを外部から操作して環境を構築するスタイルが、個人の生産性を最大化する鍵となっています。","importance":7},{"title":"Doom Emacs のスペルチェック（spell-fu / Flyspell）最小構成導入結果","url":"https://zenn.dev/ohakiyo2026/articles/fd62a4d7e03697","source":"Zenn","published_at":"2027-01-02 01:18","genre":"other","genre_label":"総合・その他IT","headline":"Doom Emacsにおけるspell-fuとFlyspellの最小構成運用","summary":"Doom Emacsでスペルチェック機能を導入する際、軽量な「spell-fu」と高機能な「Flyspell」のどちらを選択すべきかを検証。設定を複雑にせず、配色設定のみで実用的に運用する方針をまとめた。\n\nspell-fuは動作が軽快だがアポストロフィ付き単語の認識に課題があり、Flyspellは認識精度が高いがチェック完了に時間がかかるという特徴がある。結論として、普段は軽快なspell-fuを基本とし、必要に応じてinit.elで切り替える運用が、Doom Emacsの思想を損なわず効率的であると結論づけている。","importance":3},{"title":"2026 年を振り返る","url":"https://zenn.dev/xin9le/articles/547e6277dc8e98","source":"Zenn","published_at":"2027-01-01 22:55","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"2026年振り返り：コミュニティ運営と技術的挑戦の1年","summary":"2026年の活動を振り返り、ECサイト開発・運用に加え、BuriKaigi 2026の主催やAzure Travelers勉強会への登壇など、コミュニティ活動に注力した1年を総括。セキュリティ対策への意識向上や、所属会社のM&Aによる環境変化についても触れている。\n\nC# / .NET界隈でのイベント運営や、若いエンジニアとの交流を通じて多くの刺激を受けた。また、Cloudflare Tunnelを用いた自宅サーバー構築など、技術的な遊び心も継続。2027年もBuriKaigi 2027の開催など、コミュニティの拡大と技術的挑戦を続ける姿勢を示している。","importance":3},{"title":"カーネル更新の再起動、1分で済むはずが10分 — 遅いのは人間だった","url":"https://zenn.dev/pythona/articles/reboot-downtime-human-bottleneck","source":"Zenn","published_at":"2027-01-01 21:01","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"サーバーのダウンタイム計測は「人間がコマンドを打つまでの時間」を考慮すべき","summary":"夜間の自動パッチ適用において、サーバーの再起動自体は1分未満で完了するものの、メンテナンス時間が10分に及んでいた原因が「人間による操作の遅れ」であったという事例。ダウンタイムのボトルネックはサーバーの処理速度ではなく、運用者の思考や作業手順にあると指摘しています。\n\n対策として、再接続時に即座にコマンドを打てるようメモを用意する、あるいはsystemdのoneshotサービスを活用してヘルスチェック後に自動でメンテナンスを解除する仕組みを導入することを推奨。運用手順書には「人間」の作業時間を明記し、自動化によってその時間を削減することが重要であると結論付けています。","importance":6},{"title":"Claude Codeと組み合わせるおすすめツール6選 | Docker","url":"https://www.docker.com/ja-jp/blog/best-tools-claude-code/","source":"Hatena","published_at":"2027-01-01 10:10","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeの安全性を高めるおすすめツール6選","summary":"Claude Codeをより安全かつ効果的に運用するためのツールセットが紹介されています。特にDocker Sandboxesは、microVM内でエージェントを実行することで、ホストへのアクセス権限を制限し、承認プロンプトを減らすことが可能です。\n\n他にも、最新ドキュメントを取り込むContext7、型エラーを検出するLSPプラグイン、ブラウザ操作のPlaywright MCP、GitHub CLI、コスト管理のccusageが推奨されています。これらを組み合わせることで、AIエージェントの自律性を高めつつ、セキュリティと品質を担保する環境が構築できます。","importance":8},{"title":"2冊目のKindleのEPUB、電子書籍が出ました！『すいすいすいようび2 今日も頑張りましょう！』TRI-CHILIAD // ver.54.772 - すいすいすいようび","url":"https://suisuisuiyoubi.hatenadiary.jp/entry/2026/12/31/075705","source":"Hatena","published_at":"2026-12-31 09:53","genre":"other","genre_label":"総合・その他IT","headline":"電子書籍『すいすいすいようび2』出版のお知らせ","summary":"Web上の増田（匿名ダイアリー）をまとめた電子書籍の第2弾がKindleで出版されたという報告記事。第1冊目に続き、2,607本目から3,000本目までの投稿を収録しています。\n\n個人によるコンテンツのアーカイブ化と出版という、Web文化の記録に関する短い紹介です。","importance":2},{"title":"開発・情報収集・記憶共有まで、T3 CodeとVPSで作る個人用AI環境","url":"https://zenn.dev/pagoragi/articles/t3-code-vps-ai-workspace","source":"Zenn","published_at":"2027-01-01 10:32","genre":"web","genre_label":"Web開発・言語","headline":"T3 CodeとVPSで構築する個人用AI開発・知識管理環境","summary":"T3 CodeとVPSを活用し、開発・情報収集・知識管理を統合した個人用AI環境の構築事例です。スマホやPCからCodexやClaude Codeを呼び出し、VPS上の共有データベースを介してエージェント間で文脈や判断理由を共有します。\n\nプロジェクトごとに作業フォルダを分け、共通手順をスキルとして定義することで、AIへの依頼を効率化しています。GitHubに依存せず、VPS上に作業環境を保持することで、端末を跨いだシームレスな開発と、過去の検討経緯に基づいた精度の高い自動化を実現しています。","importance":7},{"title":"AWSで通知しておくべきセキュリティ設定","url":"https://zenn.dev/hiyanger/articles/1b07db2e85f6da","source":"Hatena","published_at":"2026-12-31 16:30","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWSセキュリティの要、Security HubとGuardDutyのSlack通知設定","summary":"AWS環境のセキュリティを強化するため、Security Hub、GuardDuty、Inspectorの検知結果をSlackへ通知する仕組みの構築ガイド。Configを起点にセキュリティ基準をチェックし、EventBridgeとAmazon Q Developer（旧Chatbot）を経由して通知を集約する構成を紹介しています。\n\nS3の公開設定や脆弱性イメージの検知など、主要なセキュリティリスクを即座に把握するための具体的な構築手順を解説。リポジトリも公開されており、セキュリティ運用の自動化を目指すエンジニアにとって、実践的なスターターキットとして活用できます。","importance":8},{"title":"2026年、オンプレミスLLMは実務で使えるまでに進化した","url":"https://zenn.dev/neoai/articles/2832d92c146f4b","source":"Zenn","published_at":"2026-12-31 17:23","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2026年、オンプレミスLLMが実務レベルの性能へ進化","summary":"2026年におけるオープンモデル（オープンウェイトLLM）の急速な進化を、ベンチマークスコアを用いて振り返る記事。かつてはクラウド上の巨大モデルに劣っていたオープンモデルが、30Bクラスの中型モデルでもGPT-5.5水準の性能に到達し、社内GPU環境での実務利用が現実的になったことを示しています。\n\n企業が生成AIを導入する際、セキュリティやコストの観点からオープンモデルの重要性が高まっています。記事では、パラメータ数と性能の相関図を提示し、特定のモデルがフロンティアモデルに肉薄している現状を解説。オンプレミス環境でのAI活用が、もはや妥協ではなく選択肢の一つとして確立されたことを強調しています。","importance":9},{"title":"サーバー費用ゼロで最大 16 人対戦のオンラインマルチプレイゲームを作る","url":"https://zenn.dev/konnyaku256/articles/zero-server-cost-online-multiplayer","source":"Zenn","published_at":"2027-01-01 09:52","genre":"web","genre_label":"Web開発・言語","headline":"サーバー費用ゼロで最大16人対戦を実現するP2Pゲーム構成","summary":"サーバー費用をかけずに最大16人のオンラインマルチプレイを実現するため、WebRTC DataChannelを活用したP2P構成が提案されています。ホストとなる参加者が計算を担い、他の参加者と直接通信することで、サーバー負荷とコストを最小化します。\n\nスター型トポロジーを採用し、ホストが全員の入力を判定して状態を配信することで、端末間の同期ズレを防ぎます。NAT越えにはSTUNサーバーを利用し、TURNサーバーを使わないことで完全無料の運用を可能にしています。モバイル端末の帯域制限を考慮した差分更新などの工夫も重要です。","importance":7},{"title":"Homebrew中心のMacをmiseに寄せて、設定の同期と復元まで試した記録","url":"https://zenn.dev/submontane/articles/f2d85a2ad9c088","source":"Zenn","published_at":"2027-01-01 18:32","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Homebrewからmiseへの移行と設定同期による環境構築の自動化","summary":"Macの開発環境管理をHomebrew中心からmiseへ移行し、設定の同期と復元を自動化した記録。miseのツール管理機能と設定ファイル（config.toml）の追跡機能を活用し、新しいMacでも最小限の手順で環境を再現できる仕組みを構築しています。\n\nHomebrewのパッケージ管理とmiseのツール管理を統合し、GitHubリポジトリで設定を同期することで、環境の再現性を高めています。また、メジャーアップデート時の注意点や、セキュリティを考慮した設定ファイルの管理方法についても言及しており、効率的な開発環境の維持管理手法として参考になります。","importance":6},{"title":"将棋AIは長く考えた側が勝つのか？　自作AIの2,000局をMicrosoft Fabricで分析した","url":"https://zenn.dev/keison8864/articles/fabric-shogi-ai-time-usage","source":"Zenn","published_at":"2027-01-01 16:28","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"将棋AIの長考と勝敗の相関をMicrosoft Fabricで分析","summary":"自作将棋AI「binbo」の対局データ2,000局をMicrosoft Fabricで分析し、長考が勝敗に与える影響を検証したレポート。中盤で負けた側が長く考えている傾向はあるものの、それは「形勢が悪化したから長考する」という因果関係によるものであり、長考そのものが敗因ではないと結論付けています。\n\nデータ分析の手法としてFabricの有用性を実証し、実験の再現性を確保するためにコードやデータを公開。AI開発におけるパラメータ調整や戦略の良し悪しを、客観的なデータに基づいて判断するための分析プロセスとして非常に価値のある取り組みです。","importance":7},{"title":"LeetCodeのEasy問題で詰まった話 ― 二重ループが正解じゃなかった","url":"https://zenn.dev/da10nagi/articles/leetcode-easy-gap-2027","source":"Zenn","published_at":"2027-01-01 23:17","genre":"web","genre_label":"Web開発・言語","headline":"LeetCodeのEasy問題で学ぶ計算量と無駄探しの重要性","summary":"LeetCodeのEasy問題「Contains Duplicate」で二重ループを用いた解法がTime Limit Exceededとなった経験から、計算量と最適化の重要性を考察。n=10^5の制約下ではO(n^2)は許容されず、集合（Set）を用いて計算量をO(n)に削減する必要がある。\n\nアルゴリズムの学習はパターン暗記ではなく、愚直な解法から「無駄」を探し、メモリと時間のトレードオフを考慮して最適化するプロセスであると結論づけている。この経験は、単に動くコードを書くのではなく、大規模なスケールに耐えうるコードを書くための重要なステップとなった。","importance":5},{"title":"パナソニックのドアホンを Home Assistant と HomeKit につなぎ、iPhone で映像を見て応答する","url":"https://zenn.dev/wakimichidev/articles/panasonic-doorphone-homekit","source":"Zenn","published_at":"2027-01-01 18:20","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"パナソニック製ドアホンをHome Assistant経由でiPhoneと連携させる","summary":"パナソニックのテレビドアホンをHome Assistant（HA）に統合し、iPhoneの「ホーム」アプリで通知・映像確認・応答を可能にする非公式連携の実装手順。配線の追加や分解をせず、ネットワーク経由で親機と通信するアドオンを活用しています。\n\n呼び鈴が鳴ると自動で映像を保存する機能や、HAダッシュボードでのカメラ切り替えなど、スマートホーム化の利便性を高める構成を紹介。ただし、メーカーのクラウド仕様変更により動作しなくなる可能性がある点や、セキュリティへの配慮が必要である点も強調されています。","importance":6},{"title":"WASM版やねうら王と水匠5で、ブラウザ上の棋譜解析を段階的に深める","url":"https://zenn.dev/minestrone/articles/4e5f085d1dc67a","source":"Zenn","published_at":"2027-01-01 15:47","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"WASM版やねうら王を用いたブラウザ上の段階的棋譜解析手法","summary":"ブラウザ上で将棋の棋譜解析を行う際、序盤から終盤までを効率的に解析するための「マルチパス方式」の実装解説。少ない探索量で棋譜を一巡し、グラフの大まかな形を把握した後に、気になる局面を優先的に深く解析する手法を採用しています。\n\nWebAssembly版のやねうら王と水匠5の評価関数を組み合わせ、Web Workerで並列処理を行うことで、解析サーバーを介さずにブラウザ単体で高度な解析を実現。探索量の動的な調整や、グラフの点と指し手の判定を分ける設計など、Webアプリにおけるパフォーマンス最適化の好例です。","importance":7},{"title":"人に見せるREADMEをもっとリッチにしよう","url":"https://zenn.dev/9me/articles/a56f10b524878f","source":"Hatena","published_at":"2027-01-01 19:33","genre":"web","genre_label":"Web開発・言語","headline":"GitHubのREADMEをSVGでリッチに表現し、プロダクトの世界観を伝える","summary":"ハッカソンや個人開発において、READMEを単なる説明書ではなく、プロダクトの世界観を伝えるための「体験」として作り込む手法を紹介。Markdown内にSVG画像を活用することで、アニメーションやレスポンシブ対応、ライト・ダークモード切り替えを実現し、視覚的なインパクトと情報の分かりやすさを両立させています。\n\nSVGはベクター形式のため拡大しても画質が落ちず、AIによる生成・編集も容易であるというメリットがあります。READMEの表現にこだわることは、リポジトリへの興味喚起やプロダクトの魅力を最大限に伝えるための重要なデザイン要素であると説いています。","importance":5},{"title":"詳解 筑波大学学園祭を支えた生配信インフラの全貌","url":"https://zenn.dev/sohosai/articles/9701b483ebd0e0","source":"Zenn","published_at":"2026-12-31 17:38","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"筑波大学学園祭を支えた200Gbps超の生配信インフラの全貌","summary":"筑波大学の学園祭「雙峰祭」において、情報メディアシステム局が構築した大規模な生配信インフラの技術的詳細を解説した記事。3つのステージを同時に配信するため、学内光ファイバーを活用した最大200Gbpsのネットワークを構築し、Danteによるリモートミキシングや自作の映像配信CDNを導入しました。\n\n学生主体でありながら、100Gスイッチや独自テロッパーソフトウェア「donguri」を駆使した高度な構成が特徴です。物理的な伝送距離の課題を克服し、高品質な配信を実現したノウハウは、大規模イベントのネットワーク構築における貴重な知見となっています。","importance":7},{"title":"AI 2027","url":"https://ai-2027.com/ja","source":"Hatena","published_at":"2026-12-28 16:06","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AGI到来を見据えたシナリオ予測『AI 2027』","summary":"今後10年以内の超人的AI（AGI）の出現を予測し、社会への影響を具体的に描いたシナリオプロジェクト『AI 2027』の紹介。OpenAIやDeepMindのCEOらの予測に基づき、専門家へのインタビューやトレンドの外挿を通じて、AGIがもたらす未来の分岐を「減速」と「競争」という観点から考察しています。\n\nこのシナリオは提言ではなく、予測の正確さを追求したシミュレーションです。AGIが社会に与えるインパクトを具体的に想像し、議論を喚起するための資料として、AIガバナンスに関心を持つ層にとって重要な読み物となっています。","importance":9},{"title":"iPhoneのWeb Speech APIにおける音声認識の再開挙動","url":"https://zenn.dev/kitagawa_dev/articles/b11eee15cfc9f9","source":"Zenn","published_at":"2027-01-01 16:30","genre":"web","genre_label":"Web開発・言語","headline":"iPhoneのWeb Speech APIにおける音声認識再開の挙動検証","summary":"iPhoneのWeb Speech APIで音声認識を再開した際に結果が返らない現象を調査した実機検証レポート。直前の認識時間と再開間隔が成功率に影響を与える可能性を指摘し、連続認識の試行を通じて挙動を分析しています。\n\n検証の結果、再開に必要な待機時間やiOS内部の制約が関与している可能性を示唆。配送用Webアプリへの適用として、1件ずつの入力ではなく、複数件をまとめて読み上げる方式を採用することで、再開回数を減らして安定性を確保する実用的な回避策を提示しています。","importance":5},{"title":"ALB・NLBの設計ガイド〜基本設計・詳細設計で決めることと各方式の違いを図解で整理する〜 | DevelopersIO","url":"https://dev.classmethod.jp/articles/202612-mitsuguchi-alb-nlb-architect-guide/","source":"Hatena","published_at":"2026-12-30 12:37","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ALB・NLBの設計判断を網羅した詳細ガイド","summary":"AWSのALB（Application Load Balancer）とNLB（Network Load Balancer）の設計時に決めるべき項目を、基本設計と詳細設計に分けて整理した解説記事。負荷分散方式やクロスゾーン負荷分散、暗号化の終端など、設計判断が分かれるポイントを比較図解しています。\n\n実機検証ではなく、仕様に基づいた設計の考え方に焦点を当てており、設計書作成時にそのまま使えるチェックリストも提供。ネットワーク設計との接点や、サブネットのIPアドレス設計の注意点など、運用を見据えた実践的な知見がまとめられています。","importance":8}]};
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
