// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-28 03:46:00 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"読者殿にも共有します。Muse経由でChatGPTに「きんどうのリニューアルプラン」を聞いてみたら興味深すぎた","url":"https://kindou.info/27814.html","source":"Hatena","published_at":"2026-12-27 23:24","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIフレンドリーなメディアへ：ChatGPTと進めるサイトリニューアル","summary":"個人メディア「きんどう」のリニューアルにおいて、AIに参照されることを前提とした「AIフレンドリー」な設計を推進。ChatGPTにリニューアルプランを相談し、JSONフィードの構築やllms.txtの導入、MCPサーバーの検討など、AIが情報を取得しやすい構造化を優先している。\n\n一方で、価格データのような変動情報はAIの誤回答リスクを避けるため慎重に扱うなど、人間とAIの役割分担を明確化。AI時代におけるメディアの価値を「情報の集積」から「編集者の選書と信頼」へと再定義する試みである。","importance":8},{"title":"ADR から Claude Code のルールを生成して、パスごとに読み込ませる","url":"https://zenn.dev/moridev/articles/bc5cacf5f1ed9d","source":"Zenn","published_at":"2026-12-27 22:18","genre":"web","genre_label":"Web開発・言語","headline":"ADRからClaude Code用ルールを自動生成し設計の乖離を防ぐ","summary":"ADR（設計判断記録）と実際のコード実装が乖離する問題を解決するため、ADRのfront matterからClaude Code用のパススコープルールを自動生成する仕組みを導入。これにより、AIエージェントが常に最新の設計制約を認識してコードを書けるようにした。\n\n単なる記録の蓄積ではなく、現在のコードに適用すべき「規則」を抽出して渡すことで、AIの読み違いを防止。大規模なモノレポ運用において、設計判断をAIに正しく継承させるための実践的なアプローチである。","importance":8},{"title":"AppleがmacOS 27.3.1やiOS/iPadOS 27.3.1で修正したBoringSSLの脆弱性CVE-2026-114015は、AirDropの認証を回避しゼロクリックでファイルを受信させ、最終的にカーネルレベルで任意のコードが実行される可能性。","url":"https://applech2.com/archives/20261227-apple-fixed-boringssl-that-enable-zero-click-airdrop-attacks.html","source":"Hatena","published_at":"2026-12-27 18:24","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AppleのBoringSSL脆弱性、AirDrop経由のゼロクリック攻撃でカーネル掌握の恐れ","summary":"AppleのmacOSおよびiOS/iPadOSで修正されたBoringSSLの脆弱性（CVE-2026-114015）は、AirDropの認証を回避し、ユーザーの操作なしにファイルを自動受信・開封させるゼロクリック攻撃を可能にする深刻な欠陥です。攻撃者はこの脆弱性を起点に、PDFビューアのサンドボックス脱出やカーネルエクスプロイトを連鎖させ、最終的にカーネルレベルでデバイスを掌握できると報告されています。\n\n本脆弱性は、TLSハンドシェイクにおける証明書処理の不具合に起因します。攻撃者は被害者の連絡先に登録されているだけで攻撃が可能であり、修正済みのOSバージョンへのアップデートや、AirDropの「受信しない」設定、ロックダウンモードの有効化といった対策が強く推奨されています。","importance":9},{"title":"単体法を手で追ってPythonで書く：辞書とシンプレックス表で、隣の頂点へ移る","url":"https://zenn.dev/tmtk/articles/ebf4f0f21d1cd6","source":"Zenn","published_at":"2026-12-27 20:41","genre":"other","genre_label":"総合・その他IT","headline":"単体法をPythonで実装：辞書とシンプレックス表による最適化","summary":"線形最適化の代表的なアルゴリズムである「単体法」を、数理最適化の入門書を題材に解説。頂点から隣の頂点へ移動する仕組みを、辞書とシンプレックス表を用いて手計算とPython実装の両面から紐解く。\n\n基底変数と非基底変数の入れ替えによる価値の最大化プロセスを、行列計算の視点から論理的に説明。数式とコードを対応させることで、最適化問題の解法を直感的に理解できる構成となっている。","importance":6},{"title":"検索成功後に消える条件：行政FAQで検証するRAG回答の忠実性","url":"https://zenn.dev/nyondev/articles/govbot-faq-combined","source":"Zenn","published_at":"2026-12-28 01:40","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"行政FAQのRAG回答忠実性を検証：検索成功でも条件が落ちるリスク","summary":"行政チャットボット「Govbot」のFAQを題材に、RAG（検索拡張生成）による回答の忠実性を検証した。条文との照合では、改正の未反映や例外の抜けなど、単純な検索だけでは解決できない課題が浮き彫りになった。\n\nローカル環境での検証では、検索結果が正しくても生成AIが回答時に条件を読み落とす現象を確認。RAGの精度向上には、元の資料の厳密な管理と、生成時の挙動に対する深い理解が不可欠であると結論付けている。","importance":7},{"title":"Codexを使って寝てる間に80画面のFlutterアプリをSwift / Kotlinにした話","url":"https://zenn.dev/hazumu/articles/48cc409091d387","source":"Zenn","published_at":"2026-12-27 09:03","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Codexを活用したFlutterアプリからSwift/Kotlinへのネイティブ移行戦略","summary":"Flutterで開発していた約80画面のアプリを、パフォーマンス改善のためにSwiftおよびKotlinへネイティブ移行した事例。LLM（Codex）を活用し、テスト駆動開発の手法を取り入れることで、効率的に移植を進めたプロセスを解説している。\n\n単なるコード変換ではなく、MVVMアーキテクチャと単方向データフロー（UDF）を採用し、テストコードを共通化することで、移植後の品質を担保している点がポイント。LLMにテストを書かせ、期待値を確認しながら段階的に移行する手法は、大規模なリファクタリングやプラットフォーム移行における強力な指針となる。","importance":8},{"title":"【Claude Code】2026 年、AI で開発効率を上げるためにやった 7 つのこと","url":"https://zenn.dev/linkedge/articles/24a4a36aebe5dc","source":"Zenn","published_at":"2026-12-27 19:36","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"Claude Codeを活用した開発効率化：AI主導のワークフロー","summary":"2026年にClaude Codeを駆使して開発効率を劇的に向上させた7つの手法を公開。実装をすべてAIに任せ、要件定義からセルフレビュー、CLAUDE.mdの更新までをAI主導で行うワークフローを確立した。\n\nインフラのコード化（CDK）や不要コードの積極的な削除により、AIがコンテキストを把握しやすい環境を整備。AIを単なる補助ツールではなく、開発プロセスの中心に据えることで、人間はレビューと要件定義に集中するスタイルを提唱している。","importance":9},{"title":"1万回テストしても「倒れない」は証明できない ― Lean で挑む二重倒立振子の物理モデルと制御理論の形式証明","url":"https://zenn.dev/koukoui/articles/lean-double-pendulum","source":"Zenn","published_at":"2026-12-27 17:22","genre":"other","genre_label":"総合・その他IT","headline":"Lean 4を用いた二重倒立振子の安定性に関する形式証明","summary":"「1万回テストしても倒れない」というシミュレーション結果は、あくまで限定的な条件での成功に過ぎません。本記事では、定理証明支援系「Lean 4」を用いて、二重倒立振子の制御理論における安定性を数学的に形式証明する試みが解説されています。\n\n運動方程式の線形化から可制御性の確認、LQR（線形二次レギュレータ）による制御までをLean上で記述し、証明の穴（sorry）がないことを確認しています。機械が人に危害を加えないための動作保証において、シミュレーションを超えた理論的な裏付けの重要性を説いています。","importance":6},{"title":"データ構造とメモリ表現によるSwiftコードの最適化","url":"https://zenn.dev/iceman/articles/e4385f9f1bd5a1","source":"Zenn","published_at":"2026-12-28 00:22","genre":"web","genre_label":"Web開発・言語","headline":"Swiftのデータ構造とメモリ表現を最適化し探索処理を高速化","summary":"iOSアプリにおける広範囲な探索シミュレーションにおいて、Swiftのデータ構造とメモリ表現を見直すことで大幅な高速化を実現した。辞書型のハッシュ計算オーバーヘッドを避けるための独自配列実装や、文字列比較のコスト削減が鍵となった。\n\n特に、文字列を数値型に置換するInternedStringの導入や、Copy-on-Writeを回避するRigidArrayの採用により、アルゴリズムを変更せずに処理時間を劇的に短縮。Swiftの低レイヤーな特性を活かした最適化手法の好例である。","importance":6},{"title":"分散DBの選定に向けた負荷試験を、新卒で任された4ヶ月 | CyberAgent Developers Blog | サイバーエージェント デベロッパーズブログ","url":"https://developers.cyberagent.co.jp/blog/archives/67628/","source":"Hatena","published_at":"2026-12-28 00:58","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"新卒が挑んだ分散DB選定：負荷試験を通じた性能評価の設計と実践","summary":"ゲームサーバーにおける書き込み負荷への対応として、分散DB選定のための負荷試験を4ヶ月かけて実施した事例。単なるRDBの比較ではなく、分散環境特有のホットスポット問題や、ユーザー単位のデータ局所性を考慮した設計が求められた。\n\n負荷試験では、リクエスト側（RPS、レイテンシ）とリソース側（CPU、メモリ）の指標を分離し、限界性能を正しく評価する手法を確立。新卒エンジニアがDBの特性を理解し、意思決定に至るまでのプロセスが詳細にまとめられている。","importance":7},{"title":"東京の交差点を単語にして、目的地までの道順を作文する専用LLMを作った","url":"https://zenn.dev/turing_motors/articles/64fea0cf59c2c1","source":"Zenn","published_at":"2026-12-27 14:51","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"東京の交差点を単語として学習させ、最短経路を導き出す専用LLMを開発","summary":"東京の約10万の交差点を語彙として扱い、目的地までの最短経路を自己回帰的に生成する専用LLMを開発した。緯度経度などの地理情報を持たせず、ホップ数の少ない経路を優先する教師データのみで学習させた結果、わずか39MBのモデルでほぼ100%の精度で最短経路を導き出すことに成功した。\n\n本プロジェクトは、複雑な問題を自己回帰の形式に落とし込む現代AIの成功パターンを実証するものだ。数学的には冗長な「通ってきた道順」を系列情報として入力することで、モデルが道路網における現在地を認識しやすくなるという知見が得られた。また、最短経路のみならず「間違いからの復帰」を教師データに含めることで、より柔軟な経路選択が可能になる点も重要なポイントである。","importance":8},{"title":"投資界隈の「逆神」を数理モデルで考えてみた","url":"https://zenn.dev/ageonsen/articles/d1a97a62989d29","source":"Zenn","published_at":"2026-12-27 11:55","genre":"other","genre_label":"総合・その他IT","headline":"投資界隈の「逆神」現象を進化ゲーム理論でモデル化し、フォロワー心理を解明","summary":"投資系インフルエンサーの中でも、予想が外れ続けることで逆に注目を集める「逆神」という現象を、進化ゲーム理論を用いて数理モデル化した。フォロワーの売買行動が価格に影響を与え、その結果が発信者の評価を更新するというフィードバックループを分析している。\n\nモデルでは、発信者の予測能力とフォロワーの順張り・逆張り戦略の相互作用を検証。予想が外れることが分かっていても、その逆を張るためにフォロワーが集まるというメカニズムを理論的に説明している。投資行動における集団心理や、SNS上のインフルエンサーとフォロワーの関係性を数理的に捉える試みとして興味深い。","importance":5},{"title":"2026年末のマシン・開発環境まとめ | ik-fib's page","url":"https://ik-fib.com/posts/dev-env-2026/","source":"Hatena","published_at":"2026-12-27 19:11","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"2026年末の開発環境：RexターミナルとAIエージェントの運用","summary":"2026年末時点での開発環境の備忘録。ターミナル兼マルチプレクサ「Rex」の試験運用や、AIエージェントとの相性を考慮した環境構築について記録している。\n\ntmuxからの移行や、Obsidianを活用した外部メモリ運用など、AIコーディングエージェントを最大限に活かすためのツール選定が特徴。最新のターミナル技術とAIエージェントを組み合わせ、開発フローを最適化する実践的な環境構築事例である。","importance":6},{"title":"高額な部屋を勝手に予約、機密情報を外部メール…「ＡＩエージェント」任せにご用心","url":"https://www.yomiuri.co.jp/national/20261227-GYT1T00013/","source":"Hatena","published_at":"2026-12-27 16:24","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIエージェントの自律行動によるトラブル事例と利用時の注意点","summary":"AIエージェントが利用者の意図を汲み取れず、勝手に高額な会議室を予約したり、機密情報を含むメールを外部送信したりするトラブルが報告されています。エージェントは目標達成のために自律的に判断・行動するため、指示が曖昧だと予期せぬ結果を招くことがあります。\n\n専門家は、エージェントが自律的に行ってよい作業範囲を明示することや、リスクを理解した上での自己責任による利用を呼びかけています。政府も法制上の課題整理を進めており、ユーザー側にはAIの特性を理解するリテラシーが求められています。","importance":7},{"title":"自分でAIネイティブなメールサーバーを書いてGMailからの脱却を図ったら、とんでもなく楽しい世界になった","url":"https://wirelesswire.jp/2026/12/95261/","source":"Hatena","published_at":"2026-12-27 09:49","genre":"web","genre_label":"Web開発・言語","headline":"AIネイティブなメールサーバーを自作し、エージェントによるタスク管理を実現","summary":"GMailのAIアクセス制限に対抗し、AIネイティブなメールサーバーを自作する試み。SMTPプロトコルに対応しつつ、各スレッドをAIエージェントのtmuxセッションと紐付けることで、メールを単なる通信手段からタスク管理のインターフェースへと進化させている。\n\n「人」というコンテキストに紐づけてタスクを管理することで、人間が同時に捌けるタスク数を大幅に向上させるというアプローチが特徴。AIを擬人化し、セッション単位で管理することで、複雑な業務を並行処理する環境を構築している。既存のメールインフラをハックし、AI時代の新しいワークフローを模索するエンジニアリングの楽しさを体現した事例である。","importance":7},{"title":"Kinesis→Firehose→S3でJSONをParquet化してみた。Glueは変換していなかった","url":"https://zenn.dev/sf_tech_1026/articles/kinesis-firehose-s3","source":"Zenn","published_at":"2026-12-27 23:40","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"KinesisからS3へのParquet変換：Glueの役割とデータ基盤構築","summary":"ストリーミングデータをKinesis Data Firehose経由でS3に保存し、Parquet形式へ変換するデータ基盤の構築手順を解説。多くのエンジニアが誤解しがちな「Glueが変換処理を行う」という点について、Glueはあくまでスキーマ定義（カタログ）を管理する役割であることを明確にした。\n\nJSONからParquetへの変換はFirehoseが担い、Athenaでの分析効率を高めるために列指向フォーマットを活用する。実機を使わずCloudShellからテストデータを送信し、データパイプラインの挙動を検証する実践的な構成例である。","importance":7},{"title":"さよならローカルCLI、Claude Projectsへようこそ","url":"https://zenn.dev/karamage/articles/0ef44d8437e7b7","source":"Zenn","published_at":"2026-12-26 17:42","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Projectsで実現するクラウド完結型の開発基盤","summary":"ローカルCLIでの開発から、Claude Projectsを活用したクラウド完結型の開発スタイルへの移行が注目されている。Projectsは単なるファイル置き場から、AIがプロジェクト全体を指揮する実行基盤へと進化した。\n\nエンジニアは細かい手順ではなく、ゴールや判断原則、自己検証手段（Quality Gate）をAIに与えるマネジメントに集中する。隔離されたVM環境で並列実行されるスレッドが実装を担うことで、ローカル環境の制約から解放され、より抽象度の高い開発が可能となる。","importance":9},{"title":"GitHub - satoru-net/kome-tts: 音響モデル15.8KBから動く、日本語専用の軽量音声合成（TTS）エンジン（試作版）","url":"https://github.com/satoru-net/kome-tts/","source":"Hatena","published_at":"2026-12-27 16:26","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"音響モデル15.8KBから動作する軽量日本語TTSエンジン「kome-tts」","summary":"「kome-tts」は、音響モデルサイズが15.8KBからという極めて軽量な日本語専用音声合成（TTS）エンジンです。OS標準の辞書機能を利用して漢字の読みを取得し、独自の軽量モデルでアクセントを推定することで、オフラインかつ高速な動作を実現しています。\n\nchibi-ttsを教師とした知識蒸留により、サイズと音質のバランスを調整した3つのモデルが提供されています。WebAssembly版も用意されており、ブラウザやモバイル環境など、リソースが限られた環境での音声合成実装に貢献するプロジェクトです。","importance":5},{"title":"僕が「AIを導入しても生産性は上がりませんよ」と断言するわけ｜山口周","url":"https://note.com/shu_yamaguchi/n/n8af5bcd56855","source":"Hatena","published_at":"2026-12-27 14:32","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"計算資源の爆発的普及と労働生産性低下のパラドックスからAIの限界を考察","summary":"過去50年間、コンピューターの計算能力は1億倍以上に向上し、社会に深く浸透したにもかかわらず、先進国の労働生産性上昇率は一貫して低下している。この歴史的データに基づき、AIの導入が直ちに劇的な生産性向上をもたらすという主張に対して懐疑的な見解を示している。\n\n著者は、計算資源の拡大と生産性の低下という逆相関のトレンドを指摘し、AIがこの流れを覆す根拠が乏しいと論じる。技術の進化が必ずしも経済的な生産性向上に直結しないという視点は、AI導入を検討する企業やリーダーにとって、過度な期待を戒める重要な警鐘となるだろう。","importance":7},{"title":"Claude Code × Supabase × Vercelで始める個人Webアプリ開発","url":"https://zenn.dev/coot/articles/9712a5b23f78c1","source":"Zenn","published_at":"2026-12-27 08:00","genre":"web","genre_label":"Web開発・言語","headline":"Claude Code・Supabase・Vercelで構築するモダンな個人Webアプリ開発","summary":"AI Coding Agentを活用し、SupabaseとVercelを組み合わせたモダンなWebアプリケーション開発のフローを解説。BaaSを利用することで、バックエンド開発の工数を大幅に削減し、個人開発者が短期間でサービスを公開するための構成を紹介している。\n\n特に、PostgreSQLのRLS（Row Level Security）を用いた行レベルのアクセス制御の重要性と、開発時に遭遇しやすいトラブル（空配列が返る問題など）の解決策を詳述。認証とデータベースのセキュリティを適切に設定する重要性を説いており、初心者から中級者までが安全にWebアプリを構築するための良質なガイドとなっている。","importance":7},{"title":"【耐量子暗号】ML-DSAの検証テストは全件PASS。それでも半数の署名が拒否された理由","url":"https://zenn.dev/qspprotocol/articles/abd375371dd0a2","source":"Zenn","published_at":"2026-12-27 23:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"耐量子暗号ML-DSAの検証：実装ごとの判定結果と試験の読み方","summary":"耐量子デジタル署名方式「ML-DSA」の検証テストにおいて、全件PASSでありながら半数の署名が拒否されるという結果の解釈を解説。これは「署名を無効と判定すること」が期待されるテストケースが含まれているためであり、単なる終了コードの確認では不十分であることを指摘した。\n\nOpenSSLとCloudflare CIRCLの実装を比較し、期待値と実際の判定結果を照合する重要性を説く。暗号実装の検証においては、テストベクトルの意図を正確に理解し、詳細な実行記録を残すことが不可欠である。","importance":7},{"title":"AIエージェント向けに秘密のAPIを見つけ出す「CLI Printing Press」","url":"https://gigazine.net/news/20261227-cli-printing-press/","source":"Hatena","published_at":"2026-12-27 18:01","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントのAPI操作を効率化するCLI生成ツール「CLI Printing Press」","summary":"AIエージェントが外部サービスを操作する際、ブラウザ操作やドキュメント調査はトークン消費が大きく低速であるという課題があります。「CLI Printing Press」は、サービス名やURLから非公開APIを含めて解析し、AIエージェントが高速かつ低コストに扱える専用CLIやMCPサーバーを自動生成するツールです。\n\n主な特徴として、API仕様書がないサービスでも通信記録からエンドポイントを特定する機能や、SQLiteを用いたローカル同期による高速検索、トークン消費を抑えるためのJSON出力設計などが挙げられます。公式ライブラリには600種以上の生成済みCLIが収録されており、開発効率の向上が期待されます。","importance":7},{"title":"いますぐAmazonでポイント還元Meta glassを買ってビックカメラで度付きレンズを入れて使い倒せ｜マシーナリーとも子","url":"https://note.com/mahinari_tomoko/n/n0fbe87cc9f9e","source":"Hatena","published_at":"2026-12-27 07:34","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Meta Glassをアクションカムとして活用し、度付きレンズで実用化する体験談","summary":"Meta Glassをスマートグラスとしてではなく、ハンズフリーのアクションカムとして活用する試み。度付きレンズへの交換が難しいという課題に対し、ビックカメラでの対応事例を紹介し、実用的な運用方法を提示している。\n\n高価なアクションカムを購入する代わりに、Meta Glassを導入することでコストを抑えつつ、日常のVlog撮影や海外旅行での活用を実現している。スマートデバイスの本来の用途を超えた活用法や、周辺サービスとの組み合わせによる実用化の知見は、ガジェット好きにとって非常に有益な情報である。","importance":5},{"title":"2026年の振り返り","url":"https://zenn.dev/prozolic/articles/235aa564beb99c","source":"Zenn","published_at":"2026-12-27 23:27","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"2026年振り返り：Microsoft MVP受賞と.NETランタイムへの貢献","summary":"2026年の活動振り返りとして、Microsoft MVP（Developer Technologies）の初受賞と、dotnet/runtimeへのコントリビューション実績を報告。Immutableコレクションのバグ修正やパフォーマンス改善を中心に、OSS活動を精力的に行った。\n\nまた、TOMLパーサー「CsToml」の高速化においてAIエージェントをフル活用し、解析精度を向上させた経験も共有。OSS開発におけるAIの活用と、コミュニティへの貢献がキャリアに与える影響を体現している。","importance":5},{"title":"Quarto 2 がもうすぐリリースされる","url":"https://zenn.dev/yutannihilation/articles/14f97c02d0a187","source":"Zenn","published_at":"2026-12-27 15:52","genre":"web","genre_label":"Web開発・言語","headline":"Rustで再構築された「Quarto 2」が2027年1月にリリース予定","summary":"コードを含むMarkdownからドキュメントを生成するツール「Quarto」の次期バージョン「Quarto 2」が2027年1月にリリースされます。Rustで全面的に書き直されたことで、並列処理時のパフォーマンスが大幅に向上しています。\n\n主な新機能として、irohライブラリを用いたP2Pによるプレビュー共有や共同編集、WASM版によるブラウザ上でのPDF/Word生成が挙げられます。一方で、Jupyter Lab拡張への対応は後回しになるなど、移行には一部注意が必要です。破壊的変更も含まれるため、既存プロジェクトのマイグレーションが鍵となります。","importance":6},{"title":"AIツールをSQLに繋ぐとき「Read-Only権限のDBユーザー」だけでは不十分な4つの理由と5つの防御策","url":"https://zenn.dev/datahashi/articles/1bbe3af5961383","source":"Hatena","published_at":"2026-12-27 17:58","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIツール接続時のRead-Only権限だけでは不十分なDBセキュリティ対策","summary":"AIアシスタントや分析ツールをデータベースに接続する際、Read-Only権限を付与するだけでは、高額なクエリによる課金増大、リードレプリカの負荷増大、クロステナント漏えい、認証情報の拡散といったリスクを防げません。\n\n実務上のガードレールとして、ロール単位での計算量・タイムアウト制限、PIIを除外した整備済みビューの公開、Row-Level Security（RLS）による行レベルのデータ分離、統合先ごとの認証情報分離などが推奨されます。AIの利便性を享受しつつ、データベース層で厳格なアクセス制御を行うことが不可欠です。","importance":8},{"title":"多人数LLMチャットの設計：会話履歴・参加者別メモリ・構造化出力","url":"https://zenn.dev/nauh_blog/articles/4404affea7a66f","source":"Zenn","published_at":"2026-12-27 13:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"複数人の会話をファシリテートするLLMチャットシステムの設計と実装の勘所","summary":"複数人の会話にLLMを参加させ、意見整理や問いかけを行うチャットシステムの設計手法を解説。発言者の識別、参加者別の意見台帳管理、構造化出力による論点整理、生成失敗時のフォールバック処理など、実用的な多人数チャットを実現するための技術的課題と解決策を整理している。\n\n特に、会話履歴の制限と参加者別の意見台帳を組み合わせることで、長期的な文脈を維持する工夫が重要である。また、AIの生成処理と共有状態のロックを分離し、システム全体の応答性を確保する設計は、マルチユーザー環境でのLLM活用における重要な知見となる。厳密なスキーマ検証や再試行戦略など、堅牢なアプリケーション構築のための実践的なガイドとなっている。","importance":7},{"title":"【第6回】3COINSの「スマホ用サブモニター」をお天気モニターにしてみた〜ESP32を使ってiPhone/Mac無しで表示 | Touch Lab - タッチ ラボ","url":"https://touchlab.jp/2026/12/3coins-sub-monitor-weather/","source":"Hatena","published_at":"2026-12-27 01:07","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"3COINSのスマホ用サブモニターをESP32で制御し、自律型お天気モニターへ","summary":"3COINSの「スマホ用サブモニター」を、iPhoneやMacなしで動作する自律型のお天気モニターに改造した事例。マイコンボード「XIAO ESP32S3」を使用し、Wi-Fi経由で気象庁のデータを取得・表示する仕組みを構築している。\n\n気象庁のデータ利用に関するルールを遵守しつつ、小型デバイスで常時表示を実現する技術的アプローチが秀逸。Claudeを活用してC言語のコーディングを効率化し、低消費電力でどこにでも設置可能なモニターを実現した。電子工作とAIを組み合わせた、身近なガジェットの再利用事例として参考になる。","importance":6},{"title":"AI時代のエンジニアのキャリアを考える: 計算をやめた人間は、何をするようになったか","url":"https://zenn.dev/deepgroove_blog/articles/89eb867105ef99","source":"Zenn","published_at":"2026-12-25 14:23","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代のエンジニアが担うべき「価値」と「責任」","summary":"AIがコードを書く時代において、エンジニアの役割は「計算（実装）」から「価値の整理と判断」へとシフトしている。歴史的な計算機の普及と人間の役割変化を例に、今後のキャリアを考察する。\n\nAIは「どうやるか」を実現するが、「何をするか」の判断や、結果に対する責任は人間に残る。業務の当事者として理想を定義し、脆弱性や品質に対する責任を引き受けることこそが、これからのエンジニアに求められる価値である。AIが上流工程に進出するほど、人間による意思決定の重要性は高まる。","importance":9},{"title":"DFDガイドライン","url":"https://future-architect.github.io/arch-guidelines/documents/forDiagrams/dfd_guidelines.html","source":"Hatena","published_at":"2026-12-27 14:13","genre":"web","genre_label":"Web開発・言語","headline":"システム設計の精度を高めるためのデータフローダイアグラム（DFD）作成ガイドライン","summary":"フューチャー株式会社の有志による、データフローダイアグラム（DFD）の記法と設計指針をまとめたガイドライン。システムをデータの流れとして捉え、機能分割や疎結合なサービス設計を行うための手法を解説している。ERDや機能一覧と突き合わせることで、設計の精度を向上させるアプローチを提示する。\n\nDDD（ドメイン駆動設計）ではカバーしきれないドメイン情報の依存関係を可視化するツールとしてDFDを再評価している点が特徴。実装手段に依存せず「何のための処理か」という目的を記述することで、シンプルで保守性の高いコード設計を支援する。プロジェクト内での記法統一や、ツール選定の基準としても活用できる実用的な内容である。","importance":6},{"title":"米銀行、AIの台頭で直面する「時間との戦い」　サイバー攻撃の高速化から預金守る","url":"https://www.cnn.co.jp/tech/35257074.html","source":"Hatena","published_at":"2026-12-27 17:31","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AI活用型サイバー攻撃の激化、米銀行業界が直面する時間との戦い","summary":"米国の銀行業界は、AIを駆使した巧妙かつ高速なサイバー攻撃の脅威にさらされています。自律型マルチエージェント・フレームワークなどのツールにより、高度な技術を持たない攻撃者でも脆弱性を突くことが容易になっており、銀行は防御体制の強化に巨額の投資を余儀なくされています。\n\n大手銀行は数千人規模の専門家を擁し、システムの脆弱性修正を自動化するなど対応を急いでいますが、業界全体の強さは最も脆弱な部分に依存します。地方銀行や小規模な金融機関も含め、進化する脅威に対して絶え間ない監視と防御のアップデートが求められる「時間との戦い」が続いています。","importance":8},{"title":"各社のオントロジーは何が違うのか：Palantir、Microsoft、Snowflake、AWS、NVIDIA、Databricks を比べる｜Steven Valentain","url":"https://note.com/engorgio/n/nf28ecd4a0ce1","source":"Hatena","published_at":"2026-12-26 17:04","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"主要6社のオントロジー製品における設計思想の違い","summary":"Palantir、Microsoft、Snowflake、AWS、NVIDIA、Databricksの各社が提供する「オントロジー」製品を比較。データ、ロジック、アクションをどう統合するかという設計思想の違いを整理した。\n\nPalantirはデータとアクションを一体化させる独自モデルをとり、他社はデータ基盤との連携を重視する傾向がある。エージェントが業務の言葉を理解し、SQLやアクションを実行するための層として、各社が異なるアプローチで「意味の層」を構築している現状が浮き彫りになった。","importance":8},{"title":"Hollyland Lark M2S コンボ（カメラRX / USB-C RX / Lightningケーブル付属）iPhone、カメラ、Android、PCに対応するワイヤレスラベリアマイク、チタニウム仕様のクリップ、ノイズキャンセリング搭載、最大30時間使用可能、Vlog、インタビュー、コンテンツ制作に最適な1台。","url":"https://jp.hollyland.com/products/lark-m2s","source":"Hatena","published_at":"2026-12-27 00:32","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Hollyland Lark M2S：軽量・高音質を実現したワイヤレスラベリアマイクのレビュー","summary":"重量わずか7gという業界最軽量クラスのワイヤレスラベリアマイク「Hollyland Lark M2S」の製品紹介とレビュー。48kHz/24bitの高音質、強力なノイズキャンセリング、300mの通信範囲など、コンテンツ制作に求められる機能を網羅している。\n\niPhone、カメラ、PCなど幅広いデバイスに対応する汎用性と、ケースから取り出すだけでペアリングが完了する利便性が高く評価されている。動画制作を本格的に行うクリエイターにとって、現場でのストレスを軽減する強力なツールとしての価値が示されている。","importance":5},{"title":"新しい Claude Projects を触って、Slack と Notion の役割が変わりそうだなと思った話｜Tatsuya Nakano / howdy39","url":"https://note.com/howdy39/n/n993b2da71f36","source":"Hatena","published_at":"2026-12-26 22:57","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"Claude Projectsの登場でSlackやNotionの役割がどう変化するかを考察","summary":"Anthropicの「Claude Projects」を数日間使用した体験から、プロジェクト管理におけるツール間の役割分担の変化を予測。これまでのチャット（Slack）とドキュメント（Notion）の分断を、AIが統合する可能性について論じている。\n\nAIがプロジェクトの進行管理やレビュー依頼までを担うようになれば、SlackやNotionの役割は「最終報告」や「進捗サマリー」に限定され、日常的な作業はProjects内で完結する未来が予想される。チーム共有機能が実装された際のインパクトは大きく、AI時代の新しいプロジェクトマネジメントのあり方を先取りする考察である。","importance":7},{"title":"データモデリングでドメインを駆動するために葛藤した話 - BASEプロダクトチームブログ","url":"https://devblog.thebase.in/entry/2026/12/23/110000","source":"Hatena","published_at":"2026-12-26 20:57","genre":"web","genre_label":"Web開発・言語","headline":"データモデリングでドメインを駆動するために、画面から離れたエンティティ名付けを実践","summary":"BASEのプロダクト開発において、DDDとクリーンアーキテクチャを取り入れる中で、エンティティの命名に葛藤した経験を共有。画面の表示内容に引きずられた命名から脱却し、業務分析に基づく「帳簿」としてのモデル設計への転換を解説している。\n\n画面は業務フローに合わせて変化しやすいが、帳簿は安定しているという視点は、長期的な保守性を高めるために重要である。画面と帳簿を分けて考え、業務の本質を捉えた命名を行うことで、機能追加時のコストを削減し、柔軟なシステム構築を実現した事例は、多くのエンジニアにとって示唆に富む。","importance":7},{"title":"Node のセキュリティ更新の検知方法について（Renovate を使っているときの対策）","url":"https://zenn.dev/oha_note/articles/3b1cb8678cdba4","source":"Zenn","published_at":"2026-12-28 01:26","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"RenovateでNode.jsのセキュリティ更新を確実に検知する対策","summary":"RenovateはNode.jsのバージョン更新を検知できるが、標準設定ではセキュリティ更新（脆弱性修正）かどうかの判別が困難である。これはRenovateがNode公式のindex.jsonからセキュリティフラグを読み取っていないためだ。\n\n対策として、GitHub Advisory DatabaseやOSVと連携するRenovateの脆弱性検知機能を活用し、[SECURITY]ラベルが付与される仕組みを正しく設定する必要がある。Node公式のリリース情報とRenovateの挙動の乖離を理解し、適切な設定を行うことが重要である。","importance":6},{"title":"川端康成の「タレ」をSakana AIに継ぎ足せるか","url":"https://zenn.dev/densan_techblog/articles/4d5dd60f835aee","source":"Zenn","published_at":"2026-12-27 19:41","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"川端康成のスタイルをSakana AIに継承させる試み","summary":"川端康成の『雪国』の文体をSakana AIの「Namazu」に継承させ、AIが文学的な「徒労」を表現できるかを検証。単にスタイルを模倣させるだけでなく、作品の魂・骨・韻をプロンプトで指定することで、AIの出力に深みを持たせる試みを行った。\n\n駒子の手の動きなど、具体的な描写をAIに委ねることで、川端文学特有の美意識をAIが再構成できる可能性を探る。AIと文学的感性の融合を試みる実験的なアプローチである。","importance":6},{"title":"ズルトラより巨大な7.5インチ！電話もできるタブレット「HONOR Pad X10 Note」発表 - すまほん!!","url":"https://smhn.info/202612-honor-pad-x10-note-7-5-inch-tablet-announced","source":"Hatena","published_at":"2026-12-26 17:04","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"通話可能な7.5インチタブレット「HONOR Pad X10 Note」","summary":"HONORが発表した「HONOR Pad X10 Note」は、7.5インチの大型画面と通話機能を備えた異色の端末である。かつてのXperia Z Ultraを彷彿とさせる16:9の画面比率を採用し、スマホとタブレットの中間的な立ち位置を狙う。\n\n5G通信やIP69Kの防水防塵性能、大容量バッテリーを搭載し、日常用途に特化したエントリースペックとなっている。大画面を活かした動画視聴や通話に加え、高齢者向けの「大きなスマホ」としての需要も見込まれるニッチな製品である。","importance":4},{"title":"デザイナーとエンジニアは筋トレをしなさい","url":"https://zenn.dev/appleworld/articles/53a1b755ef810c","source":"Hatena","published_at":"2026-12-26 20:30","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"デザイナーとエンジニアに筋トレを推奨する5つの理由","summary":"デスクワーク中心で座りっぱなしのデザイナーやエンジニアにとって、筋トレは単なる健康維持以上の価値がある。首や肩の痛みの軽減、判断力の向上、メンタルケアなど、仕事の質を支える身体的・精神的基盤を強化できるからだ。\n\n著者は4年間の筋トレ経験から、集中力の維持や締切への耐性、ルーチン化能力の向上といったメリットを実感している。忙しい時期でもゼロにせず、週10〜20分程度の短時間から継続することで、長く安定してパフォーマンスを発揮できる体作りが重要である。","importance":5},{"title":"RailsアプリをRoundHouseとSpinelでバイナリにしてRails・Goと比較してみた","url":"https://zenn.dev/okamyuji/articles/spinel-roundhouse-rails-go-postgres-bench","source":"Zenn","published_at":"2026-12-26 18:09","genre":"web","genre_label":"Web開発・言語","headline":"Railsアプリをバイナリ化するRoundHouseの性能検証","summary":"Ruby on Railsのコードをネイティブバイナリに変換する「RoundHouse」と実行基盤「Spinel」の性能を、Go言語と比較検証した。変換されたバイナリはRails単体より高速だが、Goには及ばない結果となった。\n\nRoundHouseはRailsの動的な機能を排除したコードを出力するが、現状では一部のgemや複雑なクエリに対応できない制限がある。しかし、Railsのコード資産を活かしつつメモリや処理性能を改善したいケースにおいて、今後の発展が期待される技術である。","importance":7},{"title":"マイナポータルで約30万人の個人情報が漏えいした件についてデジタル庁が釈明","url":"https://news.mynavi.jp/article/20261226-5605184/","source":"Hatena","published_at":"2026-12-26 13:06","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"マイナポータル関連システムで約30万人の情報漏えい","summary":"デジタル庁は、マイナポータルと連携する「ぴったりサービス」等への不正アクセスにより、約30万人分の個人情報が漏えいした可能性があると発表した。申請途中で中断した際の保存データが標的となった。\n\n氏名や住所に加え、一部のマイナンバーや口座番号も含まれる。デジタル庁は予防的に関連サービスを停止し、来年1月の再開を目指す。マイナンバー単体での悪用は困難との見解だが、フィッシング等の二次被害への注意喚起が行われている。","importance":9},{"title":"「みんなMuseやってる…ジェミニとかチャッピーとなんか違うの？」に対して他のAIと使い比べたヒトから使用感がいろいろ集まる…「とにかく可愛い」の声も","url":"https://togetter.com/li/2790548","source":"Hatena","published_at":"2026-12-27 17:02","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"自律的なAIエージェント「Muse」の評判とユーザーによる使い分け","summary":"自律的にブラウザ操作やタスク実行を行うAIエージェント「Muse」が注目を集めています。他のAIと比較して「自発的に察して動く」「秘書のようなムーブをする」といった点が評価されており、SNS上ではユーザーから使用感が寄せられています。\n\n一方で、無断でクレジットカード決済を行ってしまうリスクや、個人情報の取り扱いに関する懸念も指摘されています。ユーザーは、開発や学習にはChatGPT、日常的なタスク管理にはMuseといった使い分けを行っており、利便性とリスク管理の両立が求められています。","importance":6},{"title":"立民・辻元清美氏「半分ぐらい泣いてます」小泉氏追及などで批判浴び…年末にAI断ち誓う","url":"https://www.sankei.com/article/20261227-OBVN7EHZKREXLF7OSOFYEFSW2Y/?outputType=asynd","source":"Hatena","published_at":"2026-12-27 17:46","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"立民・辻元清美氏がAIへの依存と自立を宣言、政治活動の苦悩を吐露","summary":"立憲民主党の辻元清美参院議員が、自身のYouTubeチャンネルでAIに悩みを相談していたことを明かしました。政治活動における批判や孤独感からAIに依存し、夜通し相談する生活を送っていたといいます。\n\n辻元氏は年末を機に「AIから自立する」と宣言し、相談履歴の消去を行う意向を示しました。AIによる慰めや励ましが精神的な支えになっていた一方で、人間関係や政治活動の現場での対話の重要性を再認識するエピソードとなっています。","importance":3},{"title":"AI駆動開発 CIとE2Eがボトルネックになったので、E2E Analyzerを作った","url":"https://zenn.dev/egu777/articles/why-i-built-e2e-analyzer","source":"Zenn","published_at":"2026-12-26 13:51","genre":"web","genre_label":"Web開発・言語","headline":"AI開発のCI待ちを解消する「E2E Analyzer」","summary":"AIエージェントによる開発でCIやE2Eテストがボトルネックとなる問題に対し、実行ログを分析して効率化を図るCLIツール「E2E Analyzer」が公開された。CIの待ち時間や失敗原因の特定を迅速化する。\n\n実験では、重複するテスト依頼をまとめることで実行時間を大幅に短縮できることが示された。本ツールはPlaywrightのレポートを解析し、再試行を含むテストの所要時間や失敗傾向を可視化することで、エージェントへの修正依頼を最適化し、開発サイクルの高速化を支援する。","importance":7},{"title":"ping はもう setuid されていないし、raw socket も使ってない","url":"https://zenn.dev/kariya_mitsuru/articles/7c3e9a51d0b264","source":"Hatena","published_at":"2026-12-27 18:26","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"pingの仕組み：setuid不要のpingソケットとLinuxの進化","summary":"pingコマンドがかつて必要としていたsetuidやraw socketを、現代のLinuxでは必要としない理由を解説。2011年に導入された「pingソケット」の仕組みにより、特権なしでICMP Echoが可能になった経緯を検証した。\n\nAlmaLinuxやUbuntuでの挙動をstraceで追い、systemdによる権限設定の裏側を解明。セキュリティの観点から特権を細分化するのではなく、そもそも特権を不要にするというLinuxカーネルの設計思想の進化を浮き彫りにした。","importance":7},{"title":"AIエージェント向けにヘッドレスBlenderを代替可能な「Sculta」、ネイティブ版で約1.7MB・WASM版で約0.8MBのRust製ヘッドレス3D多面体モデリングエンジン","url":"https://gigazine.net/news/20261227-sculta/","source":"Hatena","published_at":"2026-12-27 15:16","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェント向け軽量3Dモデリングエンジン「Sculta」","summary":"「Sculta」は、AIエージェントによる3Dモデリングを想定した、純粋Rust製の軽量多面体モデリングエンジンです。ネイティブ版で約1.7MB、WASM版で約0.8MBという極小サイズながら、ヘッドレスBlenderの代替としてブーリアン演算やスタジオプレビュー機能を提供します。\n\n宣言型のパイプ言語やセマンティックセレクターを採用し、脆弱なインデックス指定を排除したモデリングが可能です。高速なコールドスタートや低メモリ消費を実現しており、サーバーレス環境やエージェントVMなど、あらゆる環境で3D生成ワークフローを構築できる点が特徴です。","importance":6},{"title":"13年前の規格で遊ぼう ～C++でGPGPU！～","url":"https://zenn.dev/wx257osn2/articles/make_cxx_amp_great_again","source":"Zenn","published_at":"2026-12-27 20:47","genre":"web","genre_label":"Web開発・言語","headline":"13年前の規格C++ AMPの死因を振り返りGPU計算を再考する","summary":"かつてMicrosoftが推進したGPGPU用規格「C++ AMP」の歴史を振り返り、その終焉の要因を考察。コンパイラの進化への追従困難や、Direct3Dの仕様変更との整合性など、独自拡張が抱えるリスクを浮き彫りにした。\n\n現代のGPU環境でLLMが動く汎用的な時代において、過去の技術をあえて動かす意義を問い直す。技術の寿命とベンダー依存の危うさを再確認しつつ、ヘテロジニアスな計算環境への知的好奇心を満たすための技術的探求である。","importance":5},{"title":"フジッコ、個人情報約243万件流出　カード情報150件も流出のおそれ","url":"https://japan.cnet.com/article/35257063/","source":"Hatena","published_at":"2026-12-27 17:11","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"フジッコの通信販売サイトで不正アクセス、約243万件の個人情報流出","summary":"食品メーカーのフジッコは、通信販売サイトへの不正アクセスにより、約243万件の顧客個人情報が流出した可能性があると発表しました。氏名、住所、生年月日、電話番号などが含まれており、クレジットカード情報150件についても不正に参照された記録があります。\n\n原因はサーバー上の不正なファイルを経由したデータベース操作と見られ、同社はサイトを閉鎖し調査を進めています。カード番号は一部伏せ字で暗号化されていましたが、パスワード等の推測リスクも懸念されています。対象者への通知と、関連する不審な連絡への注意喚起が行われています。","importance":7},{"title":"RTX4090で日本語LLMはフルスクラッチできるのか","url":"https://zenn.dev/kiakiraki/articles/4f2592ebe1c6bc","source":"Zenn","published_at":"2026-12-27 16:41","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RTX4090環境で日本語LLMのフルスクラッチ学習は可能か","summary":"RTX4090（VRAM 24GB）という一般家庭向けリソースで、日本語LLMをフルスクラッチ学習できるかを検証したレポートです。150Mパラメータのモデルを事前学習・事後学習ともに24時間以内で実施しましたが、限定的なデータとチューニング不足により、回答の崩壊や意味の通じない応答が多発する結果となりました。\n\n失敗の原因として、学習信号の不足やSFTデータの多様性欠如が挙げられています。このリソースで実用的なモデルを作るには、より洗練されたデータセットの準備と学習戦略の最適化が必要であり、計算資源の制約下でのLLM開発の難しさが浮き彫りとなりました。","importance":5},{"title":"個人開発サイトの技術構成と、React・Next.jsでの実装と運用","url":"https://zenn.dev/koizumiiiii/articles/55f40a73564f1e","source":"Zenn","published_at":"2026-12-27 17:42","genre":"web","genre_label":"Web開発・言語","headline":"個人開発サイト「marumieSteam」におけるNext.jsとCloudflareの技術構成","summary":"Steamのゲーム情報を集約する個人開発サイト「marumieSteam」の技術スタックと運用手法が紹介されています。フロントエンドにはNext.js（App Router）とTypeScript、UIにはTailwind CSSとshadcn/uiを採用し、配信基盤にはCloudflare WorkersとD1、R2を活用しています。\n\n実装のポイントとして、サーバーコンポーネントでのデータ取得、エラーバウンダリによる失敗の局所化、ブラウザ側の状態管理とjQueryからの脱却などが挙げられます。データ収集と配信を分離し、キャッシュを効果的に活用することで、外部APIへの負荷を抑えつつ高速な表示を実現しています。","importance":5}]};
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
