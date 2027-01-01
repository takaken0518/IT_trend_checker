// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2027-01-02 08:29:10 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"RTX 3090×2で552BのMoEを動かす:効いた設定、効かなかった設定、45秒止まった原因","url":"https://zenn.dev/wattoken/articles/ce133c54db5e1c","source":"Zenn","published_at":"2027-01-02 04:16","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RTX 3090×2枚構成で552B規模のMoEモデルを高速動作させる最適化手法","summary":"RTX 3090を2枚搭載した環境で、DeepSeekやMistralなどの大規模MoEモデルを効率的に動かすための検証結果。モデル重みをSSDに置かないことや投機的デコードの活用が速度向上に寄与した。\n\nまた、GPU 1枚構成で発生した生成停止の原因がメモリ断片化の整理にあることを突き止め、設定変更で解決した。","importance":8},{"title":"How we exposed customer account details on December 30","url":"https://37signals.com/notice/2026-12-30/post-mortem","source":"Hatena","published_at":"2027-01-01 23:18","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"37signalsが公開コードへの内部キー混入により顧客データを流出","summary":"37signals社は、開発用と本番用で共通の内部キーを使用し、それを誤って公開リポジトリに含めたことで、第三者に顧客アカウント情報が閲覧されるインシデントが発生しました。\n\n流出したのは顧客名、メールアドレス、請求情報の一部などで、パスワードやカード番号は含まれていません。同社は、開発者がキーを公開コードに含めてしまったことや、そのキーの安全性を確認せずに放置したことなど、一連の人的ミスが重なったことを認めて謝罪しています。","importance":9},{"title":"2027年、新言語Bloodで変わるAI駆動開発","url":"https://zenn.dev/karamage/articles/49662933e2b0ae","source":"Hatena","published_at":"2027-01-01 19:16","genre":"web","genre_label":"Web開発・言語","headline":"AI駆動開発のボトルネックを解消する新言語「Blood」の登場","summary":"AIが生成したコードの正しさを機械的に検証することに特化した新言語「Blood」が紹介されています。Bloodは「型付きエフェクト」により、関数の副作用（I/Oなど）をコンパイル時に厳密に制限します。\n\nneeds宣言がない外部サービスへのアクセスはビルド時に弾かれるため、AIが勝手に副作用を混入させることを構造的に防げます。また、テストにおけるモック地獄を解消し、Rust並みの実行性能と安全性を確保しつつ、AIエージェントが扱いやすい設計を目指しています。","importance":9},{"title":"開発・情報収集・記憶共有まで、T3 CodeとVPSで作る個人用AI環境","url":"https://zenn.dev/pagoragi/articles/t3-code-vps-ai-workspace","source":"Zenn","published_at":"2027-01-01 10:32","genre":"other","genre_label":"総合・その他IT","headline":"T3 CodeとVPSで作る個人用AI開発環境","summary":"T3 CodeとVPSを組み合わせ、開発・情報収集・知識管理を統合した個人用AI環境の構築事例です。スマホとPCから同じVPS上の環境にアクセスし、複数のAIエージェント（CodexやClaude Code）を連携させて作業を自動化しています。\n\nSQLiteを用いた会話履歴の共有や、プロジェクトごとのフォルダ構成、共通スキルの定義など、AIエージェントの能力を最大限に引き出すための運用ノウハウが紹介されています。個人開発の生産性を劇的に向上させるための実践的な構成です。","importance":7},{"title":"2027年のエンジニアの生き残り戦略を考えてみた","url":"https://zenn.dev/polysoft/articles/9ac1c3b647c6c3","source":"Hatena","published_at":"2027-01-01 11:40","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代に生き残るためのエンジニア戦略","summary":"AIによる開発業務の変化を踏まえ、2027年にエンジニアが生き残るための戦略を提言しています。フロントエンドなどの仮説検証が容易な領域はAIによる代替が進む一方、バックエンドやインフラなど、人間によるレビューが省略できない高リスク領域の専門性が重要視されます。\n\nAIの生成コードを盲信せず、ゼロトラストの観点から「PRの発行元を信頼しない」という構造的な制約を理解することが不可欠です。フルスタックな上流工程の担当能力と、高度な専門性を兼ね備えたエンジニアが、AI時代においても高い価値を持ち続けると結論づけています。","importance":9},{"title":"PocketNTでAndroidタブレットにコイカツを入れて、スタジオでVMDを踊らせた","url":"https://zenn.dev/just_diver/articles/66446bb137555d","source":"Zenn","published_at":"2027-01-02 02:31","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AndroidタブレットでWindowsソフトを動かすPocketNTによるコイカツ検証","summary":"Android上でWindowsプログラムを直接実行する「PocketNT」を用い、Unityゲーム「コイカツ」の動作を検証。キャラメイクやスタジオ機能の動作を確認したが、MMD本体の起動には至らなかった。\n\nプラグインの競合やメモリ不足といったトラブルシューティングの過程と、実機での動作データが詳細に記録されている。","importance":7},{"title":"2027 年は Applied AI と Anything Factory の元年になる","url":"https://zenn.dev/riita10069/articles/applied-ai-anything-factory-2027","source":"Zenn","published_at":"2027-01-02 01:42","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2027年のAI活用：自律的エージェントによる業務自動化の元年","summary":"AIエージェントが単なるタスク実行を超え、自律的に業務を遂行する「Applied AI」の時代が到来したと主張。EKS上で構築した自律型エージェントの構成（オーケストレーター、ハーネス、サンドボックス）を紹介し、人間がプロンプトを書く時代から、AIが自らタスクを見つけて判断を仰ぐ時代への転換を提言している。","importance":9},{"title":"「C#がWindowsアプリ開発を衰退させた」Microsoft元幹部がWin32への回帰を提言 | ソフトアンテナ","url":"https://softantenna.com/blog/microsoft-exec-win32-csharp-windows-apps/","source":"Hatena","published_at":"2027-01-01 23:48","genre":"other","genre_label":"総合・その他IT","headline":"Microsoft元幹部がWin32への回帰を提言、C#がアプリ開発を衰退させたと主張","summary":"Microsoftの元幹部David Sobeski氏が、同社の度重なるフレームワーク刷新がWindowsアプリ開発の衰退を招いたと指摘しました。特にC#と.NETへの移行が開発を複雑化させたと批判しています。\n\n同氏は、AIコーディングエージェントが普及した今こそ、Windowsの基盤であるWin32 APIへの回帰を提案しています。Win32は冗長なコード記述が必要という欠点がありましたが、AIによる自動生成が可能になった現在、その制約は克服できるという見解です。","importance":5},{"title":"【入門】Argo CDとは","url":"https://zenn.dev/hungry/articles/67a2e6feeef883","source":"Zenn","published_at":"2027-01-02 00:46","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"GitOps型CDツール「Argo CD」の基本概念と仕組みの解説","summary":"Kubernetes環境におけるGitOps型CDツール「Argo CD」の入門解説。Gitを唯一の正としてクラスタ状態を同期する仕組みや、Sync StatusとHealth Statusの概念、リポジトリ構成のベストプラクティスを整理。\n\n手動Syncと自動同期の使い分けなど、実運用における重要なポイントを網羅している。","importance":8},{"title":"graphql-rubyのN+1をDataloaderで解決する仕組みを理解する","url":"https://zenn.dev/ucchiii/articles/d32389833c7444","source":"Zenn","published_at":"2027-01-02 02:09","genre":"web","genre_label":"Web開発・言語","headline":"graphql-rubyのN+1問題をDataloaderで解決する仕組みと実装","summary":"Rails環境のgraphql-rubyにおいて、includesやlookaheadでは解決しきれないN+1問題を「GraphQL::Dataloader」で解消する方法を解説。Fiberを用いた待機処理の仕組みや、Sourceクラスによるデータの一括取得、ID順序の保証といった実装上の注意点を整理し、効率的なデータ取得手法を提示している。","importance":8},{"title":"データアナリストの仕事と生成AI時代の立ち回り方","url":"https://zenn.dev/hawkymisc/articles/data-analyst-genai-era","source":"Zenn","published_at":"2027-01-02 00:18","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"生成AI時代におけるデータアナリストの役割の変化と立ち回り","summary":"生成AIの進化により、データ分析の実行プロセスが自動化される中で、データアナリストの役割が「分析の実行」から「AIで分析できる環境の構築」や「ビジネスサイドの問いの定義支援」へとシフトしていくと予測。ボトルネックを解消し、組織全体でデータ利活用を推進するコンサルタント的な立ち回りが求められると論じている。","importance":8},{"title":"新しい曲を無限に無料で演奏し続ける、生成AI非使用のジャズ、フュージョン、ボサノヴァのバンドを公開。そして妻がピアノの前に座ってジャズを弾き始めた（CloseBox） | テクノエッジ TechnoEdge","url":"https://www.techno-edge.net/article/2027/01/01/6204.html","source":"Hatena","published_at":"2027-01-01 17:17","genre":"other","genre_label":"総合・その他IT","headline":"生成AIを使わずアルゴリズムで無限に演奏し続けるジャズ・フュージョンバンド","summary":"生成AIを使用せず、音楽理論と乱数を用いたアルゴリズムによって、ブラウザ上で無限に演奏を続けるジャズ、フュージョン、ボサノヴァのバンドが公開されました。\n\nRustとWebAssemblyで構築された音楽エンジン「walzer」を使用し、演奏中にリアルタイムで譜面を書き足すことで、二度と同じ演奏を繰り返さない仕組みを実現しています。音楽的なルールをコードに落とし込むことで、ジャズらしい「食い」や「裏拍」のニュアンスも再現されています。","importance":5},{"title":"自分用のWebアプリを、Claude Code で少しずつ自動改善していく仕組みを考えてみた","url":"https://zenn.dev/tetsu_don/articles/bff59f23425623","source":"Zenn","published_at":"2027-01-01 19:14","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Claude Codeを活用した個人開発アプリの自動改善サイクル構築","summary":"個人開発アプリの改善を効率化するため、Geminiによるissue整理とClaude Codeによる修正を組み合わせた自動化サイクルが構築されました。\n\n改善要望フォームからGeminiが対話形式でissueを生成し、Claude Codeがエラーログを分析して修正すべきか判断する仕組みです。完全自動化ではなく、人間の判断を介在させることで、不要な修正や誤ったコード生成を防ぎつつ、開発のボトルネックを解消しています。","importance":7},{"title":"誰でも機械学習モデルを最適化できる「Kiri」CLIとランタイムを公開します","url":"https://zenn.dev/yieldspace/articles/b8edf85f257309","source":"Zenn","published_at":"2027-01-01 18:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"機械学習モデルを最適化するCLIツール「Kiri」と専用ランタイムが公開","summary":"機械学習モデルのメモリ使用量を削減し、高速化を実現するOptimizer「Kiri」と専用ランタイム「kiri-runtime」が公開されました。\n\n量子化だけでなく、構造削減やグラフ最適化を組み合わせ、推論時の動的メモリ確保をゼロにする設計が特徴です。PyTorch不要で軽量にデプロイ可能であり、AIエージェントが試行錯誤を繰り返すためのスキルも内蔵しているため、モデル最適化の専門知識がなくても効率的なモデル作成が可能です。","importance":9},{"title":"CodeDeployを使用したECSブルーグリーンデプロイでの注意点","url":"https://zenn.dev/kotaro1117/articles/8bfe22529aa0a9","source":"Zenn","published_at":"2027-01-02 01:28","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"CodeDeployを用いたECSブルーグリーンデプロイの注意点と設定の勘所","summary":"ECSでのブルーグリーンデプロイにおけるCodeDeploy利用時のトラブルシューティング。デプロイコントローラーの設定、リスナーとターゲットグループの正しい構成、旧環境の終了待ち時間の設定など、ハンズオンでつまずきやすいポイントを整理。\n\nインフラ構成の理解と適切なロールバック戦略の重要性を強調している。","importance":7},{"title":"IT備品の交換・貸与を「iPadで受け取るだけ」にした話（Slackワークフロー × Notion × AWS Lambda）","url":"https://zenn.dev/walnut_963/articles/16ddb36e146045","source":"Zenn","published_at":"2026-12-31 17:30","genre":"other","genre_label":"総合・その他IT","headline":"SlackとNotionを活用したIT備品貸与のセルフサービス化","summary":"情シス部門のIT備品貸与業務を、SlackワークフローとNotion、AWS Lambdaを用いて自動化した事例。依頼者が棚から備品を直接受け取る仕組みを構築し、情シスによる手渡し作業を廃止した。\n\n在庫管理をNotion DBで一元化し、依頼から受け取りまでを自動案内することで、情シスの負担を大幅に削減。無断持ち出し対策や在庫不足時の自動通知など、実用的な運用フローが確立されている。","importance":6},{"title":"コードベースが唯一の正なら関数型ドメインモデリングを採用したい","url":"https://zenn.dev/polyco/articles/cd1c9f6991aa7d","source":"Zenn","published_at":"2027-01-01 23:43","genre":"web","genre_label":"Web開発・言語","headline":"AI駆動開発時代にこそ「関数型ドメインモデリング」が有効な理由","summary":"AIがコードを生成する時代において、コードベースを唯一の信頼できる情報源（Single Source of Truth）とするための設計手法として「関数型ドメインモデリング」が注目されています。\n\nドメイン駆動設計と関数型プログラミングを組み合わせ、型システムや純粋関数を用いて不正な状態を表現不可能にすることで、AIエージェントが誤ったコードを生成するリスクを構造的に排除できます。特にBranded Typesや境界でのバリデーションを徹底することで、AIに安心して実装を任せられる堅牢な環境を構築可能です。","importance":8},{"title":"AI時代の生存戦略ではなく、妖怪化しない戦略｜a null-sensei","url":"https://note.com/goroman/n/n6716ea83390b","source":"Hatena","published_at":"2027-01-01 12:52","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代に「妖怪化」せず適応するための生存戦略","summary":"AIの普及により自身の専門性が脅かされる際、プライドを守るために「妖怪化（老害化）」してしまう心理メカニズムを分析しています。ステータス脅威を感じた際にプライドを増幅させ、新しい技術を排除する「ゲートキーピング」に走るリスクを指摘しています。\n\n重要なのは年齢ではなく、積み上げた経験という「質量」を軽く保ち、変化を受け入れる柔軟性です。AI時代において、苦労を美徳とせず、ショートカットを面白がる感性を維持することが、エンジニアとしての生存戦略であると説いています。","importance":8},{"title":"ESP32-S3を小型サーバーにするOSを個人が開発 - FabScene（ファブシーン）","url":"https://fabscene.com/new/news/espix-esp32-s3-unix-like-os-ssh-server/","source":"Hatena","published_at":"2027-01-01 15:03","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ESP32-S3を小型サーバー化するUnix風OS「espix」","summary":"ESP32-S3マイコンボードをSSH対応の小型サーバーに変えるUnix風OS「espix」が公開されました。Linuxと共通のシステムコールを持ち、htopやSQLiteなどのプログラムを移植可能です。\n\n家庭での常時稼働タスクやUSBメモリー共有、Tailscale経由のネットワーク接続などを想定しており、PSRAM搭載ボードではVNCによるデスクトップ利用も可能です。Raspberry Piの代役として、マイコンを用いた小型サーバー構築の新たな選択肢となります。","importance":7},{"title":"Doom Emacs のスペルチェック（spell-fu / Flyspell）最小構成導入結果","url":"https://zenn.dev/ohakiyo2026/articles/fd62a4d7e03697","source":"Zenn","published_at":"2027-01-02 01:18","genre":"other","genre_label":"総合・その他IT","headline":"Doom Emacsにおけるspell-fuとFlyspellの最小構成運用","summary":"Doom Emacsでのスペルチェック導入において、軽量なspell-fuと高機能なFlyspellを比較検証。設定を複雑にせず、普段は軽快なspell-fuを使い、必要に応じてinit.elで切り替える運用を推奨。\n\n配色設定のみをconfig.elに記述する最小限の構成で、実用的な環境を構築する方法を解説している。","importance":4},{"title":"「手を動かすこと」自体に価値があった時代の終わり｜Keiichiro Ono","url":"https://note.com/viz2k/n/naa78d24ee1a5","source":"Hatena","published_at":"2027-01-01 08:48","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントの進化により、コーディング作業の質が劇的に変化した","summary":"AIの性能向上により、プログラミング経験が浅い人でも一定規模のソフトウェア開発が可能になった。かつては「スニペット製造ツール」だったAIが、現在ではClaude Codeのようなエージェントを通じて、設計から実装までを担うパートナーへと進化した。\n\n著者は、AIとの協業により開発の抽象度が高まり、人間が担うべき役割が「コードを書くこと」から「タスクの設計や批評」へとシフトしたと指摘する。今後は、人間が自らコードを書くこと自体が贅沢な行為になるという展望が示されている。","importance":9},{"title":"固定IPアドレスを提供するケースについて","url":"https://zenn.dev/yk0523/articles/066c8f3a77b654","source":"Zenn","published_at":"2027-01-02 00:19","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWSにおける固定IPアドレス提供サービスの使い分けと設計指針","summary":"AWS環境で顧客に固定IPアドレスを提供する必要がある際のサービス選定基準を解説。Global Accelerator（Standard/Custom Routing）とNLBの特性を比較し、地理的最適化や可用性、特定のEC2インスタンスへのルーティングなど、要件に応じた最適なサービスの使い分け方を整理している。","importance":7},{"title":"普段使ってる開発環境 2027 年初 - tokuhirom's blog","url":"https://blog.64p.org/entry/2027/01/01/101550","source":"Hatena","published_at":"2027-01-01 12:00","genre":"web","genre_label":"Web開発・言語","headline":"AIコーディング時代における開発環境の変遷","summary":"2027年時点での開発環境の変化を振り返り、IDEからAIエージェント中心のターミナルベース環境への移行を解説しています。JetBrains製品やneovimから離れ、AIエージェントを動かすためのツールや、miseによる言語管理、HammerSpoonによるMac操作の自動化が中心となっています。\n\nAIがコードを書く時代において、IDEの機能よりもAIエージェントとの連携や、環境の再現性が重視されるようになっています。サプライチェーン攻撃への対策として、バージョン固定やリリースから一定期間を空ける運用など、現代的なセキュリティ意識も反映されています。","importance":7},{"title":"2冊目のKindleのEPUB、電子書籍が出ました！『すいすいすいようび2 今日も頑張りましょう！』TRI-CHILIAD // ver.54.772 - すいすいすいようび","url":"https://suisuisuiyoubi.hatenadiary.jp/entry/2026/12/31/075705","source":"Hatena","published_at":"2026-12-31 09:53","genre":"other","genre_label":"総合・その他IT","headline":"じゃん！","summary":"じゃん！2冊目のKindleのEPUB、電子書籍が出ました！\n\n✨️ すいすいすいようび2 今日も頑張りましょう！TRI-CHILIAD // ver.54.772 書いた増田が3,000を超えたので1冊目に続き、 3,000本目を含んだ、2,607本目から3,000本目までの394本をまとめたものになるわ。\n\nなんとか年内に出せました！やったー！\n\n1冊目もぜひよろしくね！suisuisuiyoubi.hatenadiary.jp すいすいすいようび2: 今日も頑張りましょう！","importance":5},{"title":"株式会社Stackの2026年開発体制の振り返り｜sonatard","url":"https://sizu.me/sonatard/posts/w8wxxzo2cmm3","source":"Hatena","published_at":"2027-01-01 09:10","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代の開発プロセスとE2Eテストの重要性","summary":"株式会社Stackにおける2026年の開発体制の振り返りです。AI開発が本格化する中でもプロセスを大きく変えず、E2EテストやLintの強化により生産性を向上させています。テスト数は6倍に増加しましたが、実行時間を短縮し、リリース頻度を維持しています。\n\nAIが生成するコードの品質を担保するため、E2Eテストを「不安定なもの」とせず、本番環境を再現する重要なQA手段として位置づけています。AI時代の開発速度を支えるための、コード管理やテスト自動化のベストプラクティスが示されています。","importance":7},{"title":"Expo（expo-widgets）のウィジェットで、好きなフォントを使う","url":"https://zenn.dev/kaistation/articles/expo-widgets-font","source":"Zenn","published_at":"2027-01-02 00:32","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Expoウィジェットでカスタムフォントを表示するためのConfig Plugin活用術","summary":"Expoのウィジェット拡張でカスタムフォントを利用するための実装手法。アプリ本体とは別にウィジェット拡張側にもフォントファイルを同梱し、Info.plistを更新するConfig Pluginの作成方法を解説。\n\nフォントサイズ削減のためのサブセット化や、ライセンス確認の重要性についても触れている。","importance":6},{"title":"2.5億本の論文の集計から予測まで、Microsoft Fabric 一本でやってみた","url":"https://zenn.dev/chomusuke67/articles/1b41fb21875b00","source":"Zenn","published_at":"2027-01-02 06:09","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Microsoft Fabricを活用した2.5億本の論文分析による研究テーマ予測","summary":"Microsoft Fabricを用い、約2.5億本の論文データから分野間の組み合わせと新しい研究テーマの誕生を予測するプロジェクト。過去の論文データからロジスティック回帰を用いてテーマ誕生の可能性をスコアリングし、分野の混ざり具合がテーマ創出に与える影響を可視化した。\n\n結論として、分野間の相互作用が新しい研究テーマの源泉となることが示唆された。","importance":7},{"title":"2026 年を振り返る","url":"https://zenn.dev/xin9le/articles/547e6277dc8e98","source":"Zenn","published_at":"2027-01-01 22:55","genre":"other","genre_label":"総合・その他IT","headline":"2026年振り返り：コミュニティ運営とセキュリティ対策に注力した1年","summary":"2026年の活動振り返りとして、ECサイト開発やシステム開発支援、BuriKaigiの主催など多岐にわたる活動が報告されています。特に秋以降はセキュリティ対策を強化し、AI時代の脅威に対してAIを活用して守る姿勢を強調しています。\n\nまた、所属会社の買収やC# Kaigiの開催支援など、コミュニティ活動を通じた技術者同士の交流や、新しい技術（Cloudflare Tunnelなど）への挑戦が語られています。","importance":3},{"title":"サーバが侵害されても「誰が何を承認したか」を偽れない記録は作れるか","url":"https://zenn.dev/task4233/articles/approval-record-tamper-resistance","source":"Zenn","published_at":"2027-01-01 07:05","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"サーバ侵害時でも「誰が何を承認したか」を偽造不可能な監査ログの設計","summary":"サーバが攻撃者に完全に侵害された場合でも、承認操作の真実性を担保するための監査ログ設計について考察。単純なログ保存では攻撃者による偽造を防げないため、利用者のパスキー秘密鍵を用いた署名をログに付与する手法が提案されている。\n\nWebAuthnの仕組みを応用し、操作内容のハッシュを署名対象に含めることで、サーバ側で勝手に操作を捏造できない仕組みを構築できる。コストとセキュリティ要件に応じて、イミュータブルなストレージと署名を組み合わせる設計の重要性が説かれている。","importance":8},{"title":"「国をまたいで伸びるショートは1%」はテーブル設計が作った数字だった","url":"https://zenn.dev/neulketing/articles/3d0d4c79917d88","source":"Zenn","published_at":"2027-01-02 03:22","genre":"web","genre_label":"Web開発・言語","headline":"YouTubeショートの国境越え統計が誤っていた理由とテーブル設計の重要性","summary":"「国をまたいで伸びるショート動画は1%」という統計結果が、実は視聴者の行動ではなく、データベースのテーブル設計（主キーによる上書き）に起因する誤った数値であったという事例。データの保存形式が分析結果を歪める典型的な落とし穴を解説し、意外な結果が出た際にはクエリの前提を疑う重要性を説いている。","importance":5},{"title":"2027年からエンジニアは不要になるって本当ですか？ - 芳賀 雅樹 のページ","url":"https://silasol.la/posts/2027-01-01-01_are-engineers-obsolete/","source":"Hatena","published_at":"2027-01-01 22:56","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"「2027年にエンジニア不要論」への反論、AI時代に求められるエンジニアリングの再定義","summary":"生成AIの台頭によりエンジニアが不要になるという言説に対し、エンジニアの仕事はコーディングのみに留まらないと反論しています。顧客との認識合わせや仕様の深掘りなど、ビジネスと技術を繋ぐプロセスこそがエンジニアリングの本質であると主張しています。\n\nAIをツールとして活用しつつ、ビジネスサイドの課題を技術的に解決する能力は依然として重要であり、不安を煽るだけの言説に惑わされず、AIとの共存を模索すべきだと述べています。","importance":6},{"title":"無限ジャズコンボ：二度と同じ演奏をしないチャージフリーのジャズバンド | テクノエッジ TechnoEdge","url":"https://www.techno-edge.net/article/2027/01/01/6201.html","source":"Hatena","published_at":"2027-01-01 16:35","genre":"other","genre_label":"総合・その他IT","headline":"二度と同じ演奏をしない無限ジャズコンボのWebアプリ","summary":"ピアノトリオからサックスまで幅広いジャズをカバーし、3D表示で演奏するWebアプリです。ユーザーが「演奏を始める」ボタンを押すと、AIがその場で生成したジャズを無限に演奏し続けます。\n\nソロパートのズーム演出など視覚的にも楽しめる工夫が凝らされており、作業用BGMやリラックスタイムの演出として活用可能です。","importance":3},{"title":"typeretの紹介 — typeret","url":"https://typeret.app/blog/introducing-typeret/","source":"Hatena","published_at":"2026-12-31 15:51","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"サーバーサイドLLM変換を採用したmacOS向け日本語IME「typeret」","summary":"従来のIMEの設計を覆し、変換判断をすべてサーバーサイドのLLMに委ねるmacOS向け日本語IME「typeret」の紹介。文脈理解に長けたLLMを活用することで、候補選択UIをほぼ排除した新しいタイピング体験を実現している。\n\n当初はレイテンシーが課題だったが、IME特化のFine-Tuningを行うことで実用的な速度（中央値100ms台）を達成。プライバシーへの懸念はあるものの、LLMによるIMEの可能性を追求した意欲的なプロジェクトである。","importance":7},{"title":"法律用語向けに Qwen3-ASR を追加学習した 2 か月の全記録：合成音声 6 万本、聞き取りの崩れ、重みの混ぜ合わせ、TTS の誤読","url":"https://zenn.dev/toridelaw/articles/qwen3-asr-legal-finetune-record","source":"Zenn","published_at":"2027-01-02 00:09","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"法律用語特化型音声認識モデルQwen3-ASRの追加学習記録","summary":"法律用語に特化した音声認識モデルを構築するため、合成音声を用いてQwen3-ASRを7世代にわたり追加学習させた記録。合成音声のみの学習による一般日本語認識能力の低下を、重みの混ぜ合わせで解決する手法を確立。\n\nデータ作成時の誤読や正解の揺れなど、実務的な課題と解決策を詳細に共有している。","importance":8},{"title":"詳解 筑波大学学園祭を支えた生配信インフラの全貌","url":"https://zenn.dev/sohosai/articles/9701b483ebd0e0","source":"Zenn","published_at":"2026-12-31 17:38","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"筑波大学学園祭を支えた最大200Gbpsの生配信インフラの全貌","summary":"約4万人が来場する筑波大学の学園祭「雙峰祭」において、学生チームが構築した生配信インフラの技術解説。3つのステージを同時に配信するため、学内光ファイバーを活用した最大200Gbpsのネットワークと、自作のテロッパーソフトやCDNを組み合わせた高度なシステムを構築した。\n\n2.5kmの長距離伝送における100G-CWDM4の運用や、Danteを用いた音声ミキシングなど、学生プロジェクトの枠を超えたプロフェッショナルなインフラ構築事例である。","importance":8},{"title":"Frappe Gantt を3,000タスクで動かしたら1操作1秒かかったので、差分更新を自作した","url":"https://zenn.dev/sakimiterra/articles/e9362db7f9fb0e","source":"Zenn","published_at":"2027-01-01 23:55","genre":"web","genre_label":"Web開発・言語","headline":"Frappe Ganttのパフォーマンス改善：3,000タスク対応の差分更新自作","summary":"Frappe Ganttを3,000タスク規模で利用した際の描画遅延を解消するため、ライブラリ内部を改修し差分更新機能を自作した事例。全再描画を避けることで操作レスポンスを大幅に向上させた。\n\nライブラリの内部構造を直接操作するリスクと、保守コストを許容した上でのパフォーマンス最適化の過程を解説している。","importance":6},{"title":"Copilot code reviewの課金先が12月30日から組織に変わった、休み明けに確認する設定と予算","url":"https://zenn.dev/headwaters/articles/copilot-code-review-billing-organization","source":"Zenn","published_at":"2026-12-31 19:48","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"GitHub Copilot code reviewの課金先変更に伴う設定と予算管理の注意点","summary":"2026年12月30日より、Copilot code reviewの課金先がデフォルトで「Organization」に変更された。これにより、個人の利用枠ではなく組織の予算からクレジットが消費されるようになるため、年明けの請求に備えた確認が必要である。\n\n組織のポリシー設定で「Member」か「Organization」を選択可能であり、予算上限の設定やレビューの深さ制限（Lite/Balanced/Max）を活用してコストを制御することが推奨されている。","importance":7},{"title":"今年の生成AIのテーマは「局所と大域」である","url":"https://zenn.dev/tesla/articles/574a35a0f75b0e","source":"Zenn","published_at":"2027-01-01 10:38","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2027年のAIテーマ「局所と大域」の往復","summary":"2026年までにAIエージェントが獲得した「幅（並列化）」と「深さ（自律実行）」を前提に、2027年のテーマを「局所と大域」の往復と定義しています。局所的なタスクの最適化だけでなく、プロダクトや組織の世界モデルを更新し、評価基準そのものを問い直す年になると予測しています。\n\n企業向けオントロジーの重要性や、シミュレーションによる意思決定のあり方について考察しており、AIを単なるツールとしてではなく、世界認識を更新するパートナーとして活用する視点を提供しています。","importance":8},{"title":"Homebrew中心のMacをmiseに寄せて、設定の同期と復元まで試した記録","url":"https://zenn.dev/submontane/articles/f2d85a2ad9c088","source":"Zenn","published_at":"2027-01-01 18:32","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Homebrew中心のMac環境をmiseに移行し、設定同期と復元を自動化する記録","summary":"開発ツール管理をHomebrewからmiseへ移行し、設定ファイル（dotfiles）の同期と環境復元を自動化する取り組みが記録されています。\n\nmiseの機能を用いてツール群を宣言的に管理し、GitHubリポジトリへの自動同期を実現しています。新しいMac環境を少ない手順で構築可能にすることをゴールとし、Homebrewとmiseの役割分担や、設定ファイルの追跡・同期における注意点がまとめられています。","importance":6},{"title":"サーバー費用ゼロで最大 16 人対戦のオンラインマルチプレイゲームを作る","url":"https://zenn.dev/konnyaku256/articles/zero-server-cost-online-multiplayer","source":"Zenn","published_at":"2027-01-01 09:52","genre":"web","genre_label":"Web開発・言語","headline":"サーバー費用ゼロで実現する16人対戦ゲーム","summary":"WebRTC DataChannelを活用し、サーバー費用をゼロに抑えた最大16人対戦のオンラインゲームの構成を紹介しています。参加者の一人をホストとするP2Pスター型構成を採用し、サーバーはマッチングと受付管理のみを行うことで、試合中の通信負荷をサーバーから排除しています。\n\nNAT越えのためのSTUNサーバー利用や、ホストの帯域を節約するためのデータ補間・差分送信の工夫など、低コストで快適なマルチプレイを実現するための技術的知見が網羅されています。","importance":6},{"title":"Claude Codeと組み合わせるおすすめツール6選 | Docker","url":"https://www.docker.com/ja-jp/blog/best-tools-claude-code/","source":"Hatena","published_at":"2027-01-01 10:10","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeの安全性を高めるおすすめツール6選","summary":"Claude Codeの利便性と安全性を向上させる6つのツール（Docker Sandboxes、Context7、LSPプラグイン、Playwright MCP、GitHub CLI、ccusage）を紹介しています。\n\n特にDocker Sandboxesは、microVM内でエージェントを実行することで、ホストマシンへのアクセスを制限し、承認プロンプトを減らす効果があります。AIエージェントの作業品質を高め、開発フローを効率化するための具体的なツール選定と設定方法が解説されています。","importance":8},{"title":"セキュリティ系AIスキルの一覧本2冊をリンク先まで読んで、5本のスキルに作り直した - Qiita","url":"https://qiita.com/01rabbit/items/7c7e48b517f43945182a","source":"Hatena","published_at":"2027-01-01 14:06","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"セキュリティ系AIスキル集の精査と再構築","summary":"公開されているセキュリティ向けAIスキル集を精査し、内容の重複や誤り、実行エラーを特定した上で、実用的な5本のスキルに再構築した事例です。大量のスキル集には、Sigmaルールの誤りや、権限設定の不備などが含まれていました。\n\nAIエージェントにタスクを任せる際、公開されているスキルをそのまま使うのではなく、権限設定や同梱スクリプトを検証することの重要性を説いています。セキュリティインシデントを扱う領域でのAI活用におけるリスク管理の好例です。","importance":6},{"title":"人に見せるREADMEをもっとリッチにしよう","url":"https://zenn.dev/9me/articles/a56f10b524878f","source":"Hatena","published_at":"2027-01-01 19:33","genre":"web","genre_label":"Web開発・言語","headline":"GitHubのREADMEをSVGでリッチに装飾し、プロダクトの世界観を伝える手法","summary":"GitHubのREADMEにおいて、MarkdownだけでなくSVGを活用して見出しやアニメーションを実装し、視覚的な表現力を高める手法が紹介されています。\n\nSVGは拡大縮小しても画質が落ちず、AIで生成・編集が可能なため、READMEのデザインをプロダクト開発と同様の感覚で作り込めます。レスポンシブ対応やライト・ダークモードへの切り替えも可能であり、READMEを単なる説明書ではなく、プロダクトの体験の一部として捉える重要性を説いています。","importance":5},{"title":"RTX 3060 12GB の Nemotron Cascade-3：Q3は15問中8問で答えが出ず, Q4は1問だけ","url":"https://zenn.dev/bpf/articles/e8ffddc9bd0ac6","source":"Zenn","published_at":"2027-01-02 03:53","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RTX 3060 12GBでNemotron Cascade-3を動かす際の量子化と推論精度の検証","summary":"NVIDIAのMoEモデル「Nemotron Cascade-3」をRTX 3060 12GB環境で実行した際の検証。Q3_K_MとQ4_K_Mの量子化版を比較した結果、Q3では推論がループして停止する問題が多発した。\n\nモデルの構造上、一般的なQ3/Q4の名称と実際のビット数が異なるため、適切な量子化版の選択が重要であると結論付けた。","importance":6},{"title":"ALB・NLBの設計ガイド〜基本設計・詳細設計で決めることと各方式の違いを図解で整理する〜 | DevelopersIO","url":"https://dev.classmethod.jp/articles/202612-mitsuguchi-alb-nlb-architect-guide/","source":"Hatena","published_at":"2026-12-30 12:37","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ALB・NLBの設計ガイド：基本・詳細設計の決定項目と方式の違い","summary":"AWSのALBとNLBを設計する際に必要な決定事項を、基本設計と詳細設計に分けて整理したガイド。負荷分散方式、クロスゾーン負荷分散、暗号化の終端といった重要な判断基準を比較し、設計書に活用できるチェックリストを提供している。\n\nリクエスト単位で振り分けるALBと、接続単位のNLBの特性差を明確にし、ネットワーク設計との接点を含めた包括的な設計の考え方を解説している。","importance":8},{"title":"ゲーム開発では最初にデバッグメニューを作っておくといい","url":"https://zenn.dev/ggw_yamabato/articles/unity-debug-menu","source":"Zenn","published_at":"2026-12-31 21:08","genre":"web","genre_label":"Web開発・言語","headline":"開発初期からのデバッグメニュー導入がQA効率と検証品質を向上させる","summary":"ゲーム開発において、動作確認用に書いたコードを捨てずに「デバッグメニュー」として残すことの有用性を解説。低確率な演出の強制再生などをメニュー化することで、実装者だけでなくQAチームも実機で効率的に検証可能になる。\n\nUnity向けにPrefab不要でコードから項目を追加できるデバッグメニューライブラリも公開されている。開発の早い段階で検証基盤を整えることは、後の手戻りを防ぎ、プロジェクト全体の品質向上に直結する。","importance":6},{"title":"2026年、オンプレミスLLMは実務で使えるまでに進化した","url":"https://zenn.dev/neoai/articles/2832d92c146f4b","source":"Zenn","published_at":"2026-12-31 17:23","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2026年、オンプレミスLLMが実務レベルの性能に到達","summary":"2026年を通じて、社内GPUで動作するオープンモデルの性能が飛躍的に向上した。30Bクラスの中型モデルが、半年前にクラウドで提供されていたGPT-5.5と同等のベンチマークスコアを記録するに至っている。\n\n企業が生成AIを導入する際、セキュリティやトークンコストの観点からオンプレミスLLMの重要性が増している。最新のモデル比較データに基づき、オープンモデルがフロンティアモデルに急速に追いついている現状を分析している。","importance":9},{"title":"Table of Contents — AI-Driven Secure-by-Design Architecture & Engineering","url":"https://sorane.dev/books/security/toc","source":"Hatena","published_at":"2027-01-01 10:44","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AI駆動のセキュア・バイ・デザイン設計ガイド","summary":"AIを活用したセキュア・バイ・デザインなアーキテクチャとエンジニアリングに関するドキュメントです。AI駆動開発において、セキュリティを設計段階から組み込むための指針がまとめられています。\n\nAIエージェントがコードを生成する環境下で、どのように安全性を担保し、堅牢なシステムを構築するかという技術的アプローチが示されています。","importance":5},{"title":"LeetCodeのEasy問題で詰まった話 ― 二重ループが正解じゃなかった","url":"https://zenn.dev/da10nagi/articles/leetcode-easy-gap-2027","source":"Zenn","published_at":"2027-01-01 23:17","genre":"web","genre_label":"Web開発・言語","headline":"LeetCodeのEasy問題で学ぶ、二重ループを避けるアルゴリズム最適化の重要性","summary":"LeetCodeの「Contains Duplicate」というEasy問題を通じて、二重ループによる計算量O(n²)の非効率性と、集合（Set）を用いたO(n)への最適化の重要性が解説されています。\n\n単なるパターン暗記ではなく、愚直な解法から「無駄な繰り返し」を探し出し、メモリと時間のトレードオフを考慮して最適化するプロセスこそが、スケールするコードを書くための本質的なスキルであると説いています。","importance":4},{"title":"投機的デコーディングを4コアCPUで測ったら、コード修正は1.5〜2.1倍、日本語メールは0.64倍でした","url":"https://zenn.dev/zguo/articles/3e3c18f8dd6d00","source":"Zenn","published_at":"2027-01-01 23:26","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"投機的デコーディングのCPU計測結果、コード修正は高速化するもメール作成は遅延","summary":"投機的デコーディング（小さいモデルで予想し大きいモデルで検証する手法）を4コアCPU環境で検証した結果、コード修正タスクでは1.5〜2.1倍の高速化を確認しました。一方で、日本語メール作成などでは逆に0.64倍と遅延が発生しました。\n\nコード修正は元のコードの書き写しが多く予想が当たりやすいため高速化しますが、文章作成では予想外れによる再計算コストが上回る傾向があります。また、量子化設定や小さいモデルの読み込み時間など、ベンチマーク上の見積もりには複数の見落としがあることが判明しました。","importance":7}]};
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
