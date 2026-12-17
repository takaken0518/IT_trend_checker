// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-18 03:53:39 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"Cloudflare Workers の OIDC Bindings を試してみる","url":"https://zenn.dev/mierune/articles/cloudflare-workers-oidc-bindings","source":"Zenn","published_at":"2026-12-18 01:26","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Cloudflare WorkersのOIDC BindingsでAPIキー管理を不要にする新機能","summary":"Cloudflare Workersに、AWSやGCP、OpenAI等の外部サービスとOIDCで連携できる「OIDC Bindings」が導入された。これにより、長期有効なAPIキーを環境変数で管理する必要がなくなり、セキュリティリスクを大幅に低減できる。\n\nWorkerコード内では、Binding経由でfetchするだけで、プラットフォーム側がトークン交換や署名を自動で行うため、認証情報がコードに露出しない。AWSのSigV4署名なども自動化されるため、開発効率と安全性の両面で大きなメリットがある。","importance":9},{"title":"AI時代のLaravel APIアーキテクチャで変えたこと・変わらなかったこと 2日目：宣言的に書く","url":"https://zenn.dev/litalico/articles/ai-era-laravel-api-architecture-declarative","source":"Zenn","published_at":"2026-12-18 00:00","genre":"web","genre_label":"Web開発・言語","headline":"AI時代のLaravel API開発：Active RecordからData Mapperへの移行","summary":"AIとの共同開発を前提に、Laravel APIのアーキテクチャを「手続き的」から「宣言的」なものへ刷新。Eloquent（Active Record）からDoctrine（Data Mapper）へ移行し、永続化の手続きをドメインから分離した。\n\nXMLによるマッピングやUnit of Workの活用により、コードから「どうやるか」という手続きが消え、「何をしたいか」という意図が明確になった。これにより、AIがコードを生成・修正しやすくなり、テストデータの管理も宣言的になるなど、開発効率が大幅に向上した。","importance":9},{"title":"【AI】CodexやClaudeでは個人情報の晒しに注意しよう！","url":"https://zenn.dev/shimarisu_121/articles/c29f7d96a29dd8","source":"Zenn","published_at":"2026-12-17 23:45","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIコーディングエージェント利用時の個人情報漏洩リスクと対策","summary":"クラウド上のAIコーディングエージェントに開発を任せた際、Gitのコミット情報やPR本文に本名やメールアドレスが意図せず含まれるリスクを指摘。ローカル環境の設定がクラウド環境に引き継がれないことが主な原因である。\n\n対策として、リポジトリ内にAGENTS.md等を配置し、使用するメールアドレスやルールを明記することが有効。GitHubのユーザー名だけでなく、実際のコミットメタデータ（Author/Committer）を確認する習慣をつけ、AIに任せる範囲が広がるほど確認箇所も増えることを認識すべきである。","importance":9},{"title":"盗難トレーラーから2億ドル超のエヌビディア半導体発見 | NHKニュース","url":"https://news.web.nhk/newsweb/na/nd-20261217de93195","source":"Hatena","published_at":"2026-12-17 18:17","genre":"other","genre_label":"総合・その他IT","headline":"カリフォルニア州で盗難トレーラーから320億円相当のNVIDIA製半導体を発見","summary":"アメリカ・カリフォルニア州の警察が、盗難に遭ったトレーラー2台から、半導体大手NVIDIAの製品を発見しました。積載されていた半導体の推定価格は2億ドル（約320億円）に上ります。\n\nAIブームにより半導体の価値が急騰する中、高額なハードウェアを狙った組織的な盗難事件が深刻化しています。物流セキュリティの強化が、ハイテク企業にとって喫緊の課題となっています。","importance":6},{"title":"AI エージェントに毎日データを自動更新させたら起きた「データ破壊」とガードレール設計","url":"https://zenn.dev/k_s_666/articles/ai-agent-daily-pipeline-guardrails","source":"Zenn","published_at":"2026-12-18 02:09","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントによるデータ自動更新で発生した「静かなデータ破壊」と4層のガードレール設計","summary":"個人開発のポータルサイトで、LLMを用いたデータ自動更新パイプラインを構築したところ、スキーマ違反にはならない「静かなデータ破壊」が多発した。LLMの出力を確率的な下書きと捉え、後段を決定論的なコードとCIゲートでガードする構成へ移行した。\n\n具体的には、長文のチャンク分割、マスターデータによる強制上書き、未検出回数の記録による猶予ガード、表記揺れを抑止する安定化レイヤー、会場名マッチングの厳格化という4層のガードレールを実装。LLMの出力を過信せず、後段でいかに安全性を担保するかが運用の鍵となる。","importance":8},{"title":"大量データ取得時にFirestore SDKを利用する上での落とし穴","url":"https://zenn.dev/bitkey_dev/articles/cb109440d9b851","source":"Zenn","published_at":"2026-12-18 00:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Firestore SDKの大量データ取得で発生するパフォーマンス低下と回避策","summary":"AndroidアプリでFirestoreの大量データを購読する際、SDK内部のキャッシュ処理が原因で画面遷移が極端に遅延する事象が発生。FirestoreWorkerという単一スレッドで全件の復元処理が行われることがボトルネックとなっていた。\n\n解決策として、購読対象の絞り込みや、ページネーション時のクエリ最適化が重要。特にSQLiteからの全件読み直しを避ける設計が必要であり、Firestoreの仕様を理解した上でデータモデルを設計しなければ、大規模データ環境では致命的な遅延を招く。","importance":8},{"title":"Cloudflare 公式 MCP サーバーを Claude につないで、不正アクセスの調査を一度の質問で済ませる","url":"https://zenn.dev/nanasess/articles/cloudflare-mcp-claude","source":"Zenn","published_at":"2026-12-17 23:04","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Cloudflare公式MCPサーバーをClaudeに導入し、セキュリティ調査を効率化","summary":"Cloudflare公式の統合版MCPサーバーをClaudeに接続し、セキュリティイベントの集計・分析を一度の質問で完結させる手法を紹介。ダッシュボードを巡回する手間を省き、AIによる迅速な調査が可能になる。\n\n統合版MCPサーバーは2,500以上のAPIをCode Modeで扱い、トークン消費を抑えつつ広範な操作をサポート。コネクタディレクトリから簡単に導入でき、DNSやWAF、Workers等の設定・調査をAIに任せることで、運用効率が劇的に向上する。","importance":8},{"title":"平成13年生まれの僕が、赤ちゃんの時にChatGPTを作るなら","url":"https://zenn.dev/bocek/articles/037e2b8c79b53c","source":"Zenn","published_at":"2026-12-17 08:00","genre":"other","genre_label":"総合・その他IT","headline":"2001年の技術環境でChatGPTを再現する試み：Perl CGIによる人工無脳","summary":"2001年生まれのエンジニアが、当時の技術環境（Linux、Apache、Perl CGI）を仮想マシン上で再現し、ChatGPTのようなチャットプログラムを構築する試みです。当時のWeb開発の空気感や、現在の開発手法との違いを体験的に解説しています。\n\nnpmやnpxが存在しない時代、手作業でのCGI作成や文字コードの混在といった当時の苦労を追体験しています。人工無脳というキーワードベースの仕組みを通じて、LLM以前のAIのあり方と、現代の技術進化の凄まじさを対比させています。","importance":5},{"title":"アクセシビリティに関係しているWeb Sustainability Guidelinesの達成基準","url":"https://zenn.dev/rainell/articles/181d048b5fd943","source":"Zenn","published_at":"2026-12-18 00:00","genre":"web","genre_label":"Web開発・言語","headline":"Web Sustainability Guidelines（WSG）におけるアクセシビリティ達成基準の要約","summary":"Web Sustainability Guidelines（WSG）に含まれるアクセシビリティ関連のガイドラインを、設計・デザイン・実装・運用の4段階に整理して解説。持続可能性とアクセシビリティは密接に関係しており、効率的な設計がユーザー体験の向上にもつながる。\n\n「複雑な作りにしない」「ユーザー環境に合わせた提供」「不要な仕組みの排除」がキーワード。コードの冗長性排除やキャッシュ最適化など、技術的な最適化が環境負荷低減とアクセシビリティの両立に寄与する。","importance":6},{"title":"フィーチャーチームにおける、仕様駆動開発のすゝめ","url":"https://zenn.dev/safie_inc/articles/d6c3c6fa68e46f","source":"Zenn","published_at":"2026-12-18 00:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"フィーチャーチームにおける「仕様駆動開発」の導入とGitHub運用","summary":"フロントエンドとバックエンドが統合されたフィーチャーチームにおいて、AIを活用した「仕様駆動開発（SDD）」を導入。コードを書く前に仕様を明文化し、それを開発の基準点とする手法を4ヶ月運用した。\n\n仕様書をGitHubリポジトリで管理し、Claudeとの壁打ちを通じて設計を更新するフローを確立。設計資料をコードと同一リポジトリに置くことで、AIによる実装指示や横断検索が容易になり、チームの合意形成と開発スピードの向上が実現した。","importance":8},{"title":"ローカルLLMのコーディングエージェントを試してみた","url":"https://zenn.dev/mediba/articles/bda41840a0f52f","source":"Zenn","published_at":"2026-12-18 00:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ローカルLLMコーディングエージェントの実用性をクラウド環境と比較検証","summary":"Apple Silicon搭載MacでローカルLLM（Flint 1.1）を動かし、コーディングエージェントとしての実用性を検証。クラウド環境と比較して推論速度は10倍程度かかるものの、要件定義をしっかり行えば自律的な実装・テストが可能であることが確認された。\n\nローカルLLMは入力データが外部に送信されないメリットがあり、プライバシーを重視する開発に適している。MLXフレームワークによる推論高速化と、OpenCodeのようなCLIツールを組み合わせることで、ローカル環境でも十分な開発体験が得られる。","importance":8},{"title":"引っ越しをしたら段ボールの中のMac miniがコンセントだけを残してなくなってしまった話…段ボールに貴重品があることを書いてはいけない時代なのかも","url":"https://togetter.com/li/2785168","source":"Hatena","published_at":"2026-12-17 19:23","genre":"other","genre_label":"総合・その他IT","headline":"引っ越し時の荷物紛失リスクと梱包に関する教訓","summary":"引っ越し作業中にMac miniが紛失する被害が発生しました。段ボールに「PC関係」「Apple製品」と記載していたことが、盗難のリスクを高めた可能性が指摘されています。\n\n運送業者の補償には上限がある場合が多く、高価な電子機器は自分で運ぶ、あるいは内容物を明記しないといった自衛策が重要です。また、営業所止め荷物の本人確認の甘さなど、配送プロセスの脆弱性も浮き彫りとなっており、貴重品の取り扱いには細心の注意が必要です。","importance":4},{"title":"Unitree G1を歩行モードから脱力なしで強化学習の方策へ切り替える: SwitchToUserCtrlと非常停止の落とし穴","url":"https://zenn.dev/algo_dynamics/articles/g1-switch-to-user-ctrl","source":"Zenn","published_at":"2026-12-17 16:27","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Unitree G1で脱力なしに強化学習方策へ切り替える手法と注意点","summary":"Unitree G1において、デバッグモードへの切り替え時に発生する「脱力」を避け、歩行モードから直接ユーザー制御へ切り替える公式API「SwitchToUserCtrl」の活用法を解説。従来の手法ではロボットを支える必要があったが、本手法によりスムーズな移行が可能となる。\n\n実装上の落とし穴として、保持指令の継続やゲイン設定、非常停止の自作が必要である点などを指摘。特に内蔵の非常停止機能が意図通りに動作しないケースがあるため、安全な運用にはプログラム側での制御が不可欠であると警鐘を鳴らしている。","importance":7},{"title":"iPhoneでカメラへのアクセスを許可していなくてもカメラの映像を取得されてしまう脆弱性が発見される","url":"https://gigazine.net/news/20261217-cve-2026-86990-camera-permission-bypass-ios/","source":"Hatena","published_at":"2026-12-17 21:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"iOSのカメラ権限をバイパスする脆弱性「CVE-2026-86990」","summary":"iOSにおいて、アプリがカメラへのアクセスを「許可しない」と設定していても、ライブカメラ映像を取得できてしまう脆弱性「CVE-2026-86990」が発見されました。カメラデーモンがプロセス間通信において、呼び出し元の権限検証を適切に行わず、整数値のトークンが一致するだけでキャプチャソースを返してしまう設計上の不備が原因です。\n\nこの脆弱性を悪用すると、カメラ権限を持つ他アプリをバックグラウンドで起動させることで、緑色のランプを点灯させずに隠し撮りが可能でした。本件は既にiOS 27.2等で修正済みですが、OSの権限管理におけるIPCの脆弱性が深刻なリスクとなり得ることを示しています。","importance":9},{"title":"まかすな危険？ Safariの適応型ダークモード - ICS MEDIA","url":"https://ics.media/entry/261217/","source":"Hatena","published_at":"2026-12-17 22:45","genre":"web","genre_label":"Web開発・言語","headline":"Safari 27.3で導入された「適応型ダークモード」の仕組みと注意点","summary":"Safari 27.3に追加された「適応型ダークモード」は、ダークモード非対応のWebサイトをブラウザが自動的に暗色化する機能です。背景や文字色を自動変換し、コントラストを調整することで視認性を確保します。\n\nしかし、CSSで指定したグラデーションやブレンドモード（mix-blend-mode）が意図せず無効化されたり、背景画像との明暗差で文字が読みにくくなる等の表示崩れが発生する可能性があります。特にモバイル利用者の多い日本では、制作したサイトが自動変換時にどう見えるかを確認し、必要に応じてcolor-scheme等の適切な指定を行うことが重要です。","importance":6},{"title":"Famelack – Free Live TV, Radio & Webcams Worldwide","url":"https://famelack.com/","source":"Hatena","published_at":"2025-04-03 14:09","genre":"other","genre_label":"総合・その他IT","headline":"世界中のライブTVやラジオ、Webカメラをブラウザで視聴できるFamelack","summary":"Famelackは、世界中のライブTV放送、オンラインラジオ、ライブWebカメラをブラウザから直接視聴・聴取できるサービスです。アカウント登録やサインアップが不要で、広告も表示されないシンプルな設計が特徴です。\n\n国際的なニュースや音楽、文化、自然の風景などを手軽に探索できるツールとして提供されています。特別な設定なしで世界各地のリアルタイムな映像や音声にアクセスできるため、情報収集や娯楽目的で活用可能です。","importance":4},{"title":"AI時代、エンジニアは何を勉強すればいいのか？ジュニア目線で語ってみた","url":"https://zenn.dev/satto_workspace/articles/fb42320d69f5d6","source":"Zenn","published_at":"2026-12-17 22:08","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代のエンジニアに求められる「AIを使いこなすための技術的理解」","summary":"開発の効率化が進む中、ジュニアエンジニアがAIに指示を出すだけでは、生成されたコードの妥当性や最適性を評価できず、レビューやトラブル対応で壁にぶつかる現実があります。\n\nシニアエンジニアの活用事例からは、AIに丸投げするのではなく、仕様・設計・実装の各フェーズでAIと対話し、論点を完璧に理解した上でプロンプトを投げる重要性が浮き彫りになりました。AI時代においても、コードの良し悪しを判断する基礎知識や、AIの出力を検証する能力は依然として不可欠なスキルです。","importance":8},{"title":"[AI-Driven Modernization] 仕様書とアプリの動きからAIエージェントがE2Eテストを作る「E2E Testing Skill」を公開しました | Amazon Web Services","url":"https://aws.amazon.com/jp/blogs/news/announce-aidm-ets/","source":"Hatena","published_at":"2026-12-17 17:03","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"仕様書とアプリの挙動からAIがE2Eテストを自動生成するツール公開","summary":"AWSは、AIエージェントが仕様書や実際のアプリ操作を通じてE2Eテストシナリオを生成する「E2E Testing Skill」を公開した。既存の資料が不足しているレガシーシステムでも、AIが画面操作を通じて機能を探索し、テストコードを提案する。\n\nAIによる非決定論的な操作を避けるため、テストコード生成まではAIが担い、実行はPlaywrightを用いて決定論的に行う仕組みを採用。人が判断すべき場面（機能の取捨選択やバグの疑いなど）でエージェントが停止し、承認を求める設計により、信頼性の高い自動テスト運用を実現する。","importance":9},{"title":"zmk-rgbled-widgetをフォークしてLEDを点灯・点滅するAPIを作成した","url":"https://zenn.dev/karbou12/articles/151782f26bdd46","source":"Zenn","published_at":"2026-12-18 00:18","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ZMKキーボードでLEDを点灯・点滅させる汎用APIを自作モジュールとして実装","summary":"自作キーボードファームウェアZMKにおいて、LED制御モジュールをフォークし、LEDを点灯・点滅させる汎用APIを実装した。Trackballの操作やレイヤー変更などのイベントに応じて、視覚的な通知を行うことが可能になった。\n\nAPIはキュー方式でシーケンシャルに実行され、既存のレイヤー色設定とも共存できるよう設計されている。さらに、behaviorモジュールとしてラップすることで、GUIエディタから簡単にLED制御を設定できる仕組みも構築した。","importance":5},{"title":"S3 TablesにPutRowsで流し続けているテーブルへ、Athenaから書き込めるのか確かめてみた","url":"https://zenn.dev/penginpenguin/articles/6ff3bed758b74a","source":"Zenn","published_at":"2026-12-17 23:10","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"S3 TablesのPutRows APIとAthenaの同時書き込み競合を検証","summary":"Amazon S3 TablesのPutRows APIでデータを流し込んでいる最中に、Athenaから書き込みが可能かを検証。結果として、PutRows実行中はテーブル全体がブロックされ、Athenaからの書き込みは失敗することが判明した。\n\nPutRowsのコミット後も一定時間ブロックが続く場合があり、同時書き込みには注意が必要。Icebergテーブルの特性上、競合は避けられないため、PutRowsと他のエンジンを併用する場合は、書き込みタイミングの制御や、ブロック解除までの待機時間を考慮した設計が求められる。","importance":7},{"title":"Rex というターミナルが最高だった","url":"https://tellme.tokyo/post/2026/12/16/rex/","source":"Hatena","published_at":"2026-12-17 21:44","genre":"web","genre_label":"Web開発・言語","headline":"エージェント操作を前提に設計された次世代ターミナル「Rex」","summary":"「Rex」は、Ghosttyの作者らが開発したサーバー・クライアント分離型のターミナルアプリです。tmuxのようなセッション管理機能を備え、GUIアプリを終了してもシェルが継続する利便性があります。\n\n最大の特徴は、Claude Code等のAIエージェントがCLIを通じてタブ操作やペイン分割を直接行えるよう設計されている点です。エージェントが画面を読み取るのではなく、プロトコルを通じて状態を把握できるため、AIによる開発支援環境の構築において非常に強力なツールとなります。","importance":7},{"title":"タイムズカー運営元、行政指導に異論　「そのまま受け入れることは困難」","url":"https://japan.cnet.com/article/35256520/","source":"Hatena","published_at":"2026-12-17 16:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"タイムズカー運営元が個人情報保護委員会の行政指導に異論","summary":"パーク24は、タイムズカーへの不正アクセスに関する個人情報保護委員会の行政指導に対し、「そのまま受け入れることは困難」との見解を公表した。事実認定や法的評価において委員会との間に見解の相違があるとしている。\n\n委員会は、脆弱性を把握しながら修正や代替措置を講じていなかった点や、退会者の個人情報を長期間保存していた点を指摘していた。パーク24は再発防止策の実施を継続する方針だが、行政指導の内容に対する反論は業界内でも注目を集めている。","importance":7},{"title":"⚡これ 1 本で追いつく⚡ ローカル LLM 入門＆現在地（2026 冬） - 基礎用語から Strata・グラボ高騰・自宅実測まで🚀 - Qiita","url":"https://qiita.com/aktsmm/items/3e3ae684c67fb701a778","source":"Hatena","published_at":"2026-12-17 15:36","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2026年冬版ローカルLLMの最新トレンドと推論基盤の現在地","summary":"2026年後半のローカルLLMを取り巻く状況を体系的に解説。線形Attentionや階層型推論ランタイムの進化により、Transformer構造の限界を超えた高速・長文処理が可能となっている。StrataやFoundry Localといった推論基盤の普及や、OSSエージェントハーネスの台頭が開発を加速させている。\n\nハードウェア面ではGPU価格の高騰が続く一方、低予算からハイエンドまで多様な選択肢が広がっている。クラウドAPIとの採算比較や、自宅サーバーでの実測データに基づいた運用ノウハウなど、ローカルLLMを実務で活用するための包括的なガイドとなっている。","importance":9},{"title":"iPhone Duoで、いつでもどこでも使える開発環境を作ってみた - Mobile Factory Tech Blog","url":"https://tech.mobilefactory.jp/entry/2026/12/17/150000","source":"Hatena","published_at":"2026-12-17 15:10","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"iPhone Duoを活用したどこでも開発できるモバイル環境の構築","summary":"iPhone Duoをモバイル開発環境として活用し、外出先から自宅のMac上のClaude Codeを操作する環境を構築した事例。TermiusによるSSH接続、TailscaleによるVPN、Moshによる安定した通信、zellijによるセッション管理を組み合わせることで、場所を選ばない開発を実現している。\n\nモバイル回線での接続安定性や、ターミナルマルチプレクサの表示問題など、実運用で直面した課題とその解決策を共有。スマホをメインの入力デバイスとして活用するための具体的なツール構成と設定ノウハウがまとめられている。","importance":6},{"title":"AI 時代前後に公開された脆弱性 2 万件ずつ分析してみた","url":"https://www.mechanica-inc.com/slides/20261216-ai-era-vulnerability-causes/","source":"Hatena","published_at":"2026-12-17 15:28","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AI時代前後で脆弱性の原因はどう変わったか、2万件の分析結果","summary":"AI普及の前後で公開された脆弱性計4万件を分析し、その原因や傾向の変化を調査。全体的な脆弱性の質的変化は少なく、依然として認証・認可系の不備が大きな割合を占めていることが判明した。\n\nAIによるコード生成が増える一方で、不完全な修正（直し残し）の指摘が増加しており、AIに仕様を理解させた上での全体レビューの重要性が高まっている。また、同一の欠陥が複数の研究者から報告されるなど、AIによる脆弱性発見の効率化が攻撃者・防御者双方に影響を与えている現状が浮き彫りとなった。","importance":8},{"title":"自作RDBで学ぶストレージ管理","url":"https://zenn.dev/sumasate_tec/articles/learn-rdb-storage-management","source":"Zenn","published_at":"2026-12-17 14:18","genre":"web","genre_label":"Web開発・言語","headline":"自作RDBを通じて学ぶファイルとブロックのストレージ管理","summary":"RustでRDBを自作する過程で、ファイルシステムとDBMSのデータ管理単位である「ブロック」の関係性を解説。OSが提供するファイルレベルの操作に対し、DBMSがなぜ固定長のブロック単位でデータを管理するのか、その設計思想を紐解く。\n\n4,096バイトなどのブロックサイズでデータを区切ることで、I/O効率を最適化する仕組みを実装コードと共に紹介。PostgreSQLやMySQLといった既存RDBのソースコードを読み解く視点も交え、ストレージ管理の基礎を深く理解するための技術的知見がまとめられている。","importance":7},{"title":"AI駆動開発実践ガイドブック","url":"https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/d6556305/20261217_resources_standard_guidelines_guideline_01.pdf","source":"Hatena","published_at":"2026-12-17 15:08","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"デジタル庁が「AI駆動開発実践ガイドブック」を公開","summary":"デジタル庁は、政府情報システム開発におけるAI活用を推進するための「AI駆動開発実践ガイドブック」を公開した。AIを開発プロセスに組み込む際の考え方やルールを定義し、効率的かつ安全なシステム開発を目指すための指針を示している。\n\n初版となる本ガイドブックは、AI活用による開発の高度化と標準化を目的としており、今後政府系プロジェクトにおけるAI導入の標準的なフレームワークとして機能することが期待される。","importance":7},{"title":"AIを活用した政府情報システム開発の実践的な指針「AI駆動開発実践ガイドブック」を公表します｜デジタル庁","url":"https://www.digital.go.jp/press/f6c7d91a-85ac-48ce-b5d8-c6dbb2495c79","source":"Hatena","published_at":"2026-12-17 13:05","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"デジタル庁が「AI駆動開発実践ガイドブック」を公表、政府システム開発の標準指針","summary":"デジタル庁は、政府情報システム開発におけるAI活用を安全かつ効果的に推進するための「AI駆動開発実践ガイドブック」を公表しました。AIコーディングエージェントの利用が広がる中、入力情報の管理や生成物の品質保証、セキュリティ対策などの課題に対応するための指針です。\n\nガイドブックは「考え方とルール」および「実践のための参考例とチェックリスト」の2部構成です。テスト駆動開発やセキュリティ・バイ・デザインの効率化手法を提示し、行政職員と受託事業者が共通の基準で開発を進められるよう設計されています。特定の製品を推奨せず、技術の進展に合わせて更新される予定です。","importance":9},{"title":"外付けSSDを最大60.1%値下げ、バッファローが価格改定","url":"https://pc.watch.impress.co.jp/docs/news/2165608.html","source":"Hatena","published_at":"2026-12-17 13:19","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"バッファローが外付けSSDなどの価格改定を実施、最大60.1%値下げ","summary":"バッファローは、外付けSSDおよびカードリーダー/ライター製品の価格改定を発表した。対象製品において大幅な値下げが実施され、新価格は即日適用されている。\n\n外付けSSDでは最大60.1%の値下げが行われるなど、ストレージ製品の価格競争力が強化された。同社は今後も新製品開発と品質向上、安定供給に努めるとしている。","importance":5},{"title":"HCP Terraform のインシデントを受けて、やっておいて良かったこと、やっておけば良かったこと","url":"https://zenn.dev/aishift/articles/4cca1dab7c3ee6","source":"Hatena","published_at":"2026-12-17 15:08","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"HCP Terraformの障害から学ぶIaC運用とBCP対策","summary":"HCP Terraformのサービス停止インシデントを受け、IaC運用における「やっておいて良かったこと」を振り返る。Terraform自体のIaC化により、Credentialのローテーションや設定復旧を迅速に行えた点が大きな恩恵となった。\n\nまた、Dynamic Provider Credentialsによる短命トークンの運用や、stateに秘密情報を保存しない設計、SSOによる認証管理などが、障害時の心理的負荷軽減とセキュリティ維持に寄与した。BCP対策として、IaCの徹底と認証基盤の強固さが重要であることを再確認する事例である。","importance":8},{"title":"ヘルプ記事のスクリーンショットを、きれいに自動で撮り続ける工夫","url":"https://zenn.dev/exwzd/articles/20261217_help_screenshots","source":"Zenn","published_at":"2026-12-17 11:28","genre":"web","genre_label":"Web開発・言語","headline":"Playwrightを活用したヘルプ記事用スクリーンショットの自動撮影システム","summary":"exaBase Studioのヘルプセンターにおける、プロダクト画面のスクリーンショット自動撮影システムの構築事例です。毎週金曜にPlaywrightを用いて全画像を自動撮影し、変更があった場合のみPRを作成する仕組みを運用しています。\n\nわかりやすい画像にするため、ダイアログの切り抜きや操作箇所の赤枠描画、テスト用データの架空データへの置換などを自動化しています。モックAPIサーバーやWebSocketの制御も組み込み、プロダクトの変更に追従しつつ、常に最新かつ高品質なドキュメントを維持する工夫がなされています。","importance":7},{"title":"AI時代だからこそ、コードを書く前に汗をかく","url":"https://zenn.dev/sasata299/articles/c6421fde922504","source":"Zenn","published_at":"2026-12-17 10:05","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代だからこそ問われる「何を作らないか」というエンジニアの判断","summary":"AIによる実装の高速化が進む中、あえて「作る前の確認」に時間を割くことの重要性を説く記事です。実装コストは下がっても、運用や保守といった「持ち続けるコスト」は変わらないため、不要な複雑さを排除する判断が求められます。\n\nCRE（Customer Reliability Engineer）の視点から、お問い合わせを減らすためにはシンプルさを守ることが不可欠だと主張しています。AIが提示する材料をもとに、関係者と対話し、本当に必要なものだけをシンプルに提供する「汗をかく仕事」の価値を再確認しています。","importance":7},{"title":"Rethinking Claude Code best practices / claude.dev Blog","url":"https://claude.dev/blog/rethinking-claude-code-best-practices/","source":"Hatena","published_at":"2026-12-17 10:34","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeのベストプラクティスがプロンプトからセットアップへ移行","summary":"Claude Codeの運用におけるベストプラクティスが、プロンプトの工夫から、長期間安定して動作させるためのセットアップ環境の構築へと変化していることを解説しています。モデルの能力向上により、自律的な検証や長時間のセッション運用が可能になったためです。\n\n開発者が全てのステップを承認するのではなく、安全な環境でClaudeにタスクを委譲し、結果を検証させる手法が重要になっています。プロジェクトの目標に合わせた適切な環境設定と、自律的なセッション管理が現在の開発効率化の鍵となります。","importance":9},{"title":"Ai Workforce のアラート調査をほぼ Bits AI に任せられるようになるまで","url":"https://zenn.dev/layerx/articles/be5fd4f2b8914d","source":"Zenn","published_at":"2026-12-17 11:48","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Datadog Bits AIを活用したアラート調査の効率化とSREの運用改善","summary":"LayerXのSREが、DatadogのAIエージェント「Bits AI」を活用してアラート調査を自動化・効率化した取り組みを解説しています。調査後のネクストアクションが不明確という課題に対し、計装の見直しと運用ルールの整備で対応しました。\n\n具体的には、エラー発生時に利用者の依頼内容を追跡できるよう計装を改善し、調査の前提条件を「bits.md」に記述することでBits AIの精度を向上させました。これにより、エンジニアが調査結果をスムーズに引き継げるようになり、初動調査のコストを大幅に削減しています。","importance":8},{"title":"GitHub の新機能 PR artifacts を色々試してみた","url":"https://zenn.dev/peoplex_blog/articles/github-pr-artifacts","source":"Zenn","published_at":"2026-12-17 10:54","genre":"web","genre_label":"Web開発・言語","headline":"GitHubの新機能「PR artifacts」でMarkdownやHTMLをPRに添付可能に","summary":"GitHubの公開プレビュー機能「PR artifacts」の検証レポートです。PRにMarkdownやHTMLファイルを添付し、専用タブで表示・プレビューできる機能で、動作確認レポートやビフォーアフターのスライダー表示などに活用できます。\n\nHTMLはサンドボックス環境で動作し、外部通信は制限されるものの、インタラクティブなコンテンツの共有が可能です。レビュアーがブラウザ上で直接確認できるため、画像や動画を並べるよりも効率的なレビュー体験を提供できる可能性があります。","importance":7},{"title":"自分の認知特性にあったアウトプットを探求する","url":"https://zenn.dev/moshjp/articles/b6963d76f3b190","source":"Zenn","published_at":"2026-12-17 10:48","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"生成AI時代における認知特性に合わせたアウトプットと理解の探求","summary":"生成AIの進化により大量のアウトプットを処理する必要がある中、自身の認知特性に合わせたPRレビューの効率化手法を振り返る記事です。AIとのチャットによる解説から始まり、構造化、図解化を経て、最終的に「言語化」の重要性に至るまでの試行錯誤が綴られています。\n\nAIは理解の助けにはなるものの、メンタルモデルを構築するためには自分自身での言語化やインタラクティブな対話が不可欠であると結論づけています。AIを単なるツールとしてではなく、自身の思考を深めるためのパートナーとして活用する姿勢が重要です。","importance":6},{"title":"関数データ解析入門：5年間の心拍数を曲線のまま分析する","url":"https://zenn.dev/pillow_stat/articles/functional-data-analysis-heart-rate","source":"Zenn","published_at":"2026-12-18 00:40","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"関数データ解析（FDA）で5年間の心拍数ログから生活リズムの変化を可視化する","summary":"関数データ解析（FDA）を用い、5年間の心拍数ログを「1日1本の滑らかな曲線」として分析する手法を紹介。日平均値では見えにくい生活リズムの変化を、曲線の形状として捉える。\n\n離散的な計測データをフーリエ基底で平滑化し、関数分散分析や主成分分析を適用することで、学生時代から社会人への変化を二峰性の波形として可視化。通常の多変量解析とは異なり、時間軸の連続性や周期性をモデルに組み込める点がFDAの強みである。","importance":7},{"title":"全社セキュリティ組織の設計と配置について - ANDPAD Tech Blog","url":"https://tech.andpad.co.jp/entry/2026/12/17/100000","source":"Hatena","published_at":"2026-12-17 10:36","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"3ラインモデルを用いた全社セキュリティ組織の設計と配置の考え方","summary":"アンドパッドにおける全社セキュリティ組織の設計論です。IIAの3ラインモデルをベースに、セキュリティ組織が担う「支援」と「モニタリング」のバランスを論じています。現場部門への配置と独立した組織配置のメリット・デメリットを整理しました。\n\n現場寄り（支援重視）は実効性が高い一方、客観的なモニタリングが難しく、独立型はその逆というトレードオフがあります。潤沢なリソースがない中で、組織のフェーズに応じてどちらを重視し、手薄な部分をどう補うかという意思決定の重要性を説いています。","importance":8},{"title":"Angular Signal Forms でフォーム送信をシンプルに実装","url":"https://zenn.dev/kohets/articles/cf3a0b66670055","source":"Zenn","published_at":"2026-12-17 07:00","genre":"web","genre_label":"Web開発・言語","headline":"Angular Signal Formsでフォーム送信処理をシンプルに実装する方法","summary":"Angular v22で安定版となった「Signal Forms」を活用し、フォーム送信処理を簡潔に実装する手法を紹介しています。従来のReactive Formsで必要だった定型処理を、submit()関数やFormRootを用いることで大幅に削減可能です。\n\nバリデーションエラーの自動管理や送信中の状態制御、サーバーエラーの紐付けなどがフレームワーク側で自動化されており、コードの可読性と保守性が向上します。Angular開発者にとって、フォーム実装の効率を劇的に変える機能として注目すべき内容です。","importance":7},{"title":"バッファロー、外付けSSD最大6割値下げ　半導体バブルの最中になぜ？","url":"https://www.itmedia.co.jp/news/article/2612/17/2000004155/","source":"Hatena","published_at":"2026-12-17 19:36","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"バッファローが外付けSSDを最大6割値下げした背景と市場動向","summary":"バッファローが外付けSSDなど30製品の値下げを発表しました。半導体バブルが続く中での大幅な価格改定は、調達環境の変化に加え、在庫管理の徹底や企業努力によるコスト削減が功を奏した結果です。\n\nメモリ不足の狂騒が続く市場環境において、同社はこれまで定期的な値上げを行ってきましたが、今回は販売価格を見直す余地が生まれたと説明しています。この動きは、PC周辺機器市場におけるコスト構造の変動と、各社の在庫戦略が転換期にあることを示唆しています。","importance":5},{"title":"AIの箇条書き癖を回帰テストで追いかけたら、形を変えて戻ってきた","url":"https://zenn.dev/dosan/articles/d5ba85f4454c36","source":"Zenn","published_at":"2026-12-18 00:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIの「箇条書き癖」を回帰テストで検証した結果、指示の通りにくさが明らかに","summary":"生成AIに対して「箇条書きを使わないで」という指示が、会話の継続や条件追加によってどのように崩れるかをQAエンジニアの視点で検証。AIの回答は毎回変動するため、一度の成功が永続するとは限らないことが示された。\n\n肯定形での指示（「文章で書いて」）は一定の効果があるものの、それでも崩れるケースがある。AIの回答は入力内容や文脈に依存するため、特定の指示が効くかどうかを決め打ちせず、不具合と同様に再現性を考慮した運用が必要である。","importance":7},{"title":"Snowflakeのアラートと通知統合を使ってメール通知してみる","url":"https://zenn.dev/fsegawa/articles/snowflake-alert-notification","source":"Zenn","published_at":"2026-12-17 23:47","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Snowflakeのアラートと通知統合を活用したサーバーレスなメール通知の実装","summary":"Snowflakeの「アラート」機能と「通知統合」を組み合わせ、外部サービスを使わずにSnowpipeのエラー等をメール通知する仕組みを構築。Snowflake内で設定が完結するため、運用負荷が低い。\n\n通知統合でメールアドレスを管理し、SYSTEM$SEND_SNOWFLAKE_NOTIFICATIONプロシージャで通知を行う。スケジュールベースのサーバーレスアラートを利用することで、コンピューティングリソースを自動管理しつつ、監視の自動化を実現できる。","importance":6},{"title":"MicrosoftがChromium系ブラウザーにWebアプリの導入を容易にする「Web Install API」を導入／","url":"https://forest.watch.impress.co.jp/docs/news/2165732.html","source":"Hatena","published_at":"2026-12-17 19:34","genre":"web","genre_label":"Web開発・言語","headline":"Chromium系ブラウザにWebアプリ導入を容易にする「Web Install API」導入","summary":"Microsoftは、EdgeおよびChromium系ブラウザにおいて、Webアプリのインストールを容易にする「Web Install API」の提供を開始しました。開発者はWebページ内にインストールボタンを配置でき、ユーザーはブラウザ標準のダイアログを通じて安全にアプリをインストール可能です。\n\nこのAPIは、カタログサイトから直接アプリをインストールする機能もサポートしており、インストール後は独立したウィンドウで起動できます。セキュリティとユーザーの意思を担保しつつ、Webアプリの導入体験を向上させる重要なアップデートです。","importance":6},{"title":"AI利用？海外視察の写真“改ざん”消えた人物…議会事務局が認める　職員「自分の判断で画像を修正した」福岡県議会（KBC九州朝日放送） - Yahoo!ニュース","url":"https://news.yahoo.co.jp/articles/a2c6f73ba9b1f231ed3b13b0c4043327851c5c8f","source":"Hatena","published_at":"2026-12-17 19:02","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"福岡県議会報告書の写真改ざん問題とAI利用の波紋","summary":"福岡県議会の海外視察報告書において、写り込んでいた人物を職員が独断で消去する改ざんが行われていたことが判明しました。写真にはGoogleのAI「Gemini」による生成痕跡と思われる透かしが確認されており、公的文書へのAI利用と改ざんの是非が問われています。\n\nこの問題は、視察経費の不適切支出問題と併せて百条委員会で追及される予定です。公的機関による画像修正は情報の信頼性を損なう行為であり、AIツールを安易に利用することの倫理的リスクが浮き彫りとなりました。","importance":5},{"title":"公式Maya MCPを触ってみた話","url":"https://zenn.dev/reality_tech/articles/f33e96af36c311","source":"Zenn","published_at":"2026-12-18 00:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Maya MCPサーバーのテクニカルプレビューを触り、AIによるシーン操作を検証","summary":"Maya 2027.3に内蔵された公式MCPサーバーを検証。Autodesk Assistantまたは外部クライアントから接続し、AIによるシーン解析や操作が可能になった。\n\nコード実行には人間による承認フローが必須であり、安全性が確保されている。一方で、Python標準ライブラリの制限などプレビュー段階の制約もある。外部クライアントからGPT-6.3 Astra等と連携させることで、モデリング作業の自動化が可能となり、テクニカルアーティストの業務効率化に寄与する。","importance":7},{"title":"その個人情報、手放せます。住所を持たずに配送できる設計","url":"https://zenn.dev/pandanoir/articles/payment-token-official-name","source":"Zenn","published_at":"2026-12-17 21:46","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"個人情報を保持しない「住所トークン」による配送設計の提案","summary":"クレジットカード決済におけるトークン化技術を応用し、ECサイトが住所情報を直接保持せずに配送を実現する設計手法が注目されています。住所プロバイダに情報を預け、ECサイトは「配送権限」を示すトークンのみを扱うことで、万が一のDB漏洩時にも顧客の住所流出を防ぐことが可能です。\n\nこの手法は外部サービスを利用するだけでなく、社内システムにおいても住所管理を別インスタンスに切り出し、アクセス権限を分離することで同様のセキュリティ強化が図れます。個人情報を一箇所に集約しない「持たない設計」は、現代のセキュリティ対策として極めて有効なアプローチです。","importance":7},{"title":"unicorn から pitchfork に移行して分かったこと","url":"https://zenn.dev/readyfor_blog/articles/457081c3cc5169","source":"Zenn","published_at":"2026-12-17 18:53","genre":"web","genre_label":"Web開発・言語","headline":"Railsアプリのサーバーをunicornからpitchforkへ移行する際の注意点","summary":"READYFOR社がRailsアプリのサーバーをunicornからpitchforkへ移行した事例です。unicornがRack 3やRuby 4.0に対応していないという課題を解決するため、互換性の高いpitchforkを採用しました。\n\npitchforkの特徴である「reforking」はメモリ節約に有効ですが、ruby-vips等のforkと相性の悪いライブラリを使用している場合は注意が必要です。また、移行時にはRack::Lintの挙動やタイムアウト設定など、unicornとは異なる仕様が存在するため、事前の検証とドキュメント確認が不可欠です。","importance":6},{"title":"生データ～Ontology ４段階で精度はどう変わる？Fabric Data Agent で試してみた","url":"https://zenn.dev/microsoft/articles/f4ca05a29434d5","source":"Zenn","published_at":"2026-12-17 17:15","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"データ基盤の整備とOntology導入がAIの回答精度を向上させる","summary":"Microsoft Fabricを活用し、生データからSemantic Model、Ontology（業務ルール）へと段階的にデータ基盤を整備することで、AIエージェントの回答精度がどう変化するかを検証した。気象データやPOS、勤怠ログの矛盾を題材に比較した結果、単なるデータ整備だけでなく、業務ルールを定義したOntology構成が最も高い精度（81.6%）と、矛盾時に「言い切らない」という適切な判断力を示した。\n\nMicrosoft FabricはOneLakeを中心にデータ加工からBI、AIまでを統合する基盤であり、今回の検証では最小構成（F2）でLLMの比較まで完走できた。データ基盤の質がAIの推論能力を左右する重要な要素であることが実証された。","importance":8},{"title":"単相の系統連系インバータ・整流器のPLLでの実装","url":"https://zenn.dev/nihinihikun/articles/e26fccd7daf758","source":"Zenn","published_at":"2026-12-17 21:28","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"単相系統連系インバータにおけるSOGI-PLLの実装と設計","summary":"系統連系インバータの制御において、系統電圧の位相を正確に捉えるPLL（位相同期ループ）は不可欠です。単相系統では3相と異なり、1チャンネルの電圧情報から位相を推定する必要があるため、ゼロクロス検出よりもノイズに強く、高調波フィルタ特性に優れた「SOGI-PLL」が実機開発の標準となっています。\n\nSOGI-OSGを用いることで、入力電圧から直交する2信号を生成し、安定した位相追従が可能になります。実装時にはゲイン設計や離散化の際の落とし穴に注意が必要であり、商用電源に接続する実機開発においては、最初からSOGI方式を採用することが手戻りを防ぐ最善策です。","importance":6},{"title":"Gmailで外部のメールアドレスを差出人とする機能の終了が撤回","url":"https://k-tai.watch.impress.co.jp/docs/news/2165702.html","source":"Hatena","published_at":"2026-12-17 17:07","genre":"web","genre_label":"Web開発・言語","headline":"Gmailの外部メールアドレス送信機能の終了方針が撤回","summary":"Googleは、2027年1月に予定していたGmailから外部メールアドレスを差出人として送信する「送信元」機能の終了方針を撤回した。これにより、現在利用中の設定を変更する必要はなくなる。\n\nただし、POPによる外部メール受信機能や「Gmailify」の提供終了は予定通り実施される。該当ユーザーは、自動転送設定やIMAPを利用した同期方式など、代替手段への移行準備が必要となる。","importance":6}]};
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
