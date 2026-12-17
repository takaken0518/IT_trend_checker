// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-18 08:27:33 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"Claude Codeに.batを編集させたら、日本語コメントが原因でコマンドが実行されずexit 0で終わっていた","url":"https://zenn.dev/hakumaigenki/articles/claudecode-bat-cp932-encoding","source":"Zenn","published_at":"2026-12-18 06:04","genre":"web","genre_label":"Web開発・言語","headline":"Claude Codeによる.bat編集で文字コード不一致による実行エラーが発生","summary":"Claude CodeのWriteツールでWindowsの.batファイルを編集した際、UTF-8形式で保存されたことが原因でコマンドが正常に実行されず、エラーを検知できないまま終了する事故が発生した。\n\ncmd.exeはCP932を前提とするため、UTF-8の日本語コメントがバイト数ズレを引き起こし、後続のコマンド行を破壊していた。見た目のエラーが出ない「サイレント失敗」を防ぐため、保存形式のチェックツール導入と、実際の実行行を検証するプロセスの重要性が強調されている。","importance":8},{"title":"AI エージェントに毎日データを自動更新させたら起きた「データ破壊」とガードレール設計","url":"https://zenn.dev/k_s_666/articles/ai-agent-daily-pipeline-guardrails","source":"Zenn","published_at":"2026-12-18 02:09","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントによるデータ自動更新で発生した破壊を防ぐガードレール設計","summary":"AIエージェントによるWebサイトのデータ自動更新パイプラインにおいて、スキーマ違反にはならない「静かなデータ破壊」が多発した事例。プロンプト調整だけでは不十分であり、決定論的なコードとCIゲートによる多層防御が必要であると結論づけている。\n\n具体的には、チャンク分割の最適化、マスターデータによる強制上書き、未検出回数に基づく削除猶予、表記揺れ抑止などの4層ガードレールを実装し、AIの出力を「確率的な下書き」として扱う運用へ移行した。","importance":9},{"title":"Cloudflare Workers の OIDC Bindings を試してみる","url":"https://zenn.dev/mierune/articles/cloudflare-workers-oidc-bindings","source":"Zenn","published_at":"2026-12-18 01:26","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Cloudflare WorkersのOIDC BindingsでAPIキー管理を不要に","summary":"Cloudflare Workersに導入されたOIDC Bindings（federated_credentials）の解説。APIキーやシークレットを環境変数に保持せず、プラットフォーム側で一時的な認証情報を発行・署名することで、キー漏洩リスクを根本から排除する仕組みである。\n\nAWSやGCP、Anthropic、OpenAIなどの主要サービスに対応しており、Workerコード内ではfetchを呼ぶだけで安全に外部APIを叩けるようになる。セキュリティと管理コストの両面で大きなメリットがある。","importance":9},{"title":"これ、Microsoft純正で無料なの？MicrosoftのOSSで仕事が楽になりそうなものを3つピックアップ - Qiita","url":"https://qiita.com/katohiro_fi/items/10c6b735f86e9659b9a0?utm_campaign=popular_items&utm_medium=twitter&utm_source=buffer","source":"Hatena","published_at":"2026-12-17 21:16","genre":"other","genre_label":"総合・その他IT","headline":"Microsoft純正のOSSツール「PowerToys」と「MarkItDown」が業務効率化に貢献","summary":"MicrosoftがGitHubで公開しているOSSの中から、業務効率を劇的に向上させる3つのツールが紹介されている。Windowsの機能を拡張する「PowerToys」は、マウス強調や画面拡大などプレゼンや会議で役立つ機能が豊富。また、WordやPDFをAIが読みやすいMarkdownに変換する「MarkItDown」は、AI活用時の前処理を効率化する。\n\nこれらはMicrosoft純正かつ無料で利用でき、開発者や講師、事務職など幅広い職種で即戦力となる。特にAI時代において、非構造化データを効率的にAIへ渡すためのツールは、エンジニアの生産性を高める上で非常に価値が高い。","importance":7},{"title":"AI時代、エンジニアは何を勉強すればいいのか？ジュニア目線で語ってみた","url":"https://zenn.dev/satto_workspace/articles/fb42320d69f5d6","source":"Zenn","published_at":"2026-12-17 22:08","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代にジュニアエンジニアが身につけるべきは「AIの出力を評価する力」","summary":"AIによる開発効率化が進む中、「プログラミングは不要か」という問いに対し、現場のジュニアエンジニアは「NO」と答える。AIが生成したコードや提案が正しいか、最適かを判断する「レビュー能力」が不可欠であり、基礎知識がないとAIの回答を鵜呑みにしてしまうリスクがある。\n\nシニアエンジニアの活用事例を分析すると、AIを単なるコード生成機としてではなく、設計や仕様の壁打ち相手として使いこなし、常に「なぜその実装なのか」を説明できるレベルまで理解を深めていることがわかる。AI時代には、AIを使いこなすための深い技術的洞察力と、論理的な思考力がこれまで以上に求められている。","importance":9},{"title":"大量データ取得時にFirestore SDKを利用する上での落とし穴","url":"https://zenn.dev/bitkey_dev/articles/cb109440d9b851","source":"Zenn","published_at":"2026-12-18 00:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Firestore SDKのオフラインキャッシュが引き起こす大規模データ取得の遅延","summary":"AndroidアプリでFirestoreを使用する際、大量のユーザー情報を購読すると画面遷移が極端に遅延する問題の調査報告。SDKのデフォルトキャッシュ機能がSQLiteへの全件読み直しを発生させ、単一スレッドであるFirestoreWorkerを占有することが原因である。\n\nページネーションクエリのキャッシュ不整合や、メモリ確保のタイミングなど、モバイル環境特有の制約が解説されている。大規模データを扱う際の設計上の注意点として非常に有益な知見である。","importance":7},{"title":"AI時代のLaravel APIアーキテクチャで変えたこと・変わらなかったこと 2日目：宣言的に書く","url":"https://zenn.dev/litalico/articles/ai-era-laravel-api-architecture-declarative","source":"Zenn","published_at":"2026-12-18 00:00","genre":"web","genre_label":"Web開発・言語","headline":"AI時代のLaravel API開発：Active RecordからData Mapperへの移行","summary":"AIとの共同開発を前提に、Laravel APIのアーキテクチャを「手続き的」から「宣言的」へ移行した事例。Eloquent（Active Record）からDoctrine（Data Mapper）へ変更し、永続化の詳細をドメインから切り離した。\n\nこれにより、AIが生成するコードの意図が明確になり、テストデータの管理も宣言的になった。集約ルートを意識した設計が強制されることで、コードの品質と保守性が向上したという知見が共有されている。","importance":8},{"title":"ヘビメタバンド、死亡率高いパートは「ボーカル」　ギターの1.25倍 - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOSG163XL0W6A211C2000000/","source":"Hatena","published_at":"2026-12-17 19:12","genre":"other","genre_label":"総合・その他IT","headline":"ヘビメタバンドのパート別死亡率、ボーカルがギタリストの1.25倍と判明","summary":"米メトロポリタン州立大学の研究チームが、17万バンド・61万人のミュージシャンを対象に調査した結果、ヘビーメタルバンドにおいて死亡リスクが最も高いパートは「ボーカル」であることが明らかになりました。統計処理後の死亡率はギタリストの1.25倍に達しています。\n\n研究チームは、ボーカリストがバンドの顔として世間の厳しい目や非難にさらされやすく、ライブに伴う精神的な負担が健康に悪影響を及ぼしている可能性を指摘しています。この研究は英国の医学誌「BMJ」に掲載されました。","importance":3},{"title":"デジタル庁「AI駆動開発実践ガイドブック」、確定したテストはAIに触らせない　Claude Codeの権限設定例まで収録 | テクノエッジ TechnoEdge","url":"https://www.techno-edge.net/article/2026/12/17/6049.html","source":"Hatena","published_at":"2026-12-17 17:19","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"デジタル庁が「AI駆動開発実践ガイドブック」を公開、人間による最終判断を重視","summary":"デジタル庁は、政府情報システム開発におけるAIコーディングエージェントの活用指針「AI駆動開発実践ガイドブック」を公表しました。AIに作業を担わせつつ、人間が成果を確認・判断する「人間中心」の開発プロセスを定義しています。\n\n個人アカウントの業務利用禁止や、確定したテストをAIに書き換えさせないといった具体的なセキュリティ・品質管理ルールが盛り込まれています。Claude Codeの設定例など実務的なガイドラインも含まれており、組織でのAI導入を検討する際の重要なリファレンスとなります。","importance":9},{"title":"iPhoneでカメラへのアクセスを許可していなくてもカメラの映像を取得されてしまう脆弱性が発見される","url":"https://gigazine.net/news/20261217-cve-2026-86990-camera-permission-bypass-ios/","source":"Hatena","published_at":"2026-12-17 21:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"iOSのカメラ権限をバイパスして映像を取得できる脆弱性が発見・修正済み","summary":"iOSにおいて、アプリがカメラへのアクセスを「許可しない」と設定していても、ライブカメラ映像を取得できてしまう脆弱性「CVE-2026-86990」が報告された。これはカメラデーモンがプロセス間通信において、呼び出し元の権限を正当に検証せず、識別子の一致のみでキャプチャソースを返していたことに起因する。\n\n攻撃者は、カメラ権限を持つ他アプリの識別子を悪用することで、カメラ映像を盗み見ることが可能であった。この脆弱性は2026年10月のアップデートで既に修正されている。OSの権限管理における根本的な設計ミスが露呈した事例であり、モバイルセキュリティの重要性を再認識させる内容である。","importance":9},{"title":"フィーチャーチームにおける、仕様駆動開発のすゝめ","url":"https://zenn.dev/safie_inc/articles/d6c3c6fa68e46f","source":"Zenn","published_at":"2026-12-18 00:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"フィーチャーチームにおける仕様駆動開発（SDD）の運用とAI活用","summary":"フロントエンドとバックエンドが統合されたフィーチャーチームにおいて、仕様駆動開発（SDD）を導入した事例。コードを書く前に仕様を明文化し、それをAIへの指示の起点とすることで、設計・実装・検証のサイクルを効率化している。\n\nGitHubを仕様の唯一のソースとし、PR単位で設計資料を管理することで、チームの合意形成とAIによる実装の自動化を両立させている。AI時代におけるチーム開発の新しい標準として注目される。","importance":8},{"title":"使い込むほど成長するAIエージェント「Hermes Agent」の公式スマホアプリ「Hermes Mobile」が登場","url":"https://gigazine.net/news/20261217-hermes-agent-mobile-app/","source":"Hatena","published_at":"2026-12-17 18:31","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AIエージェント「Hermes Agent」の公式スマホアプリ「Hermes Mobile」が登場","summary":"Nous Researchが、自律型AIエージェント「Hermes Agent」のiOSおよびAndroid向け公式アプリ「Hermes Mobile」を公開しました。PCやサーバーで動作するエージェントと連携し、外出先から作業の引き継ぎや承認、通知の受け取りが可能になります。\n\nSlackやNotionとの連携に加え、OpenAIやAnthropicなどのモデル切り替えにも対応しています。PCを常時起動しておく必要はありますが、AIエージェントをモバイル環境で活用したいユーザーにとって、作業の継続性を高める強力なツールとなりそうです。","importance":7},{"title":"Rex というターミナルが最高だった","url":"https://tellme.tokyo/post/2026/12/16/rex/","source":"Hatena","published_at":"2026-12-17 21:44","genre":"web","genre_label":"Web開発・言語","headline":"エージェント操作を前提に設計された次世代ターミナル「Rex」の魅力","summary":"「Rex」は、Ghosttyの技術をベースにしたサーバー・クライアント分離型のターミナルアプリである。最大の特徴は、人間だけでなくClaude CodeなどのAIエージェントがCLIを通じてタブ操作やペイン分割、結果の取得を直接行えるように設計されている点にある。\n\n従来のターミナルが人間による操作を主眼としていたのに対し、Rexはエージェントが自律的に作業環境を制御することを前提としている。これにより、AIによるコーディング支援の効率が飛躍的に向上する。エージェントと共に開発を行う現代のエンジニアにとって、非常に強力なツールとなるだろう。","importance":7},{"title":"⚡これ 1 本で追いつく⚡ ローカル LLM 入門＆現在地（2026 冬） - 基礎用語から Strata・グラボ高騰・自宅実測まで🚀 - Qiita","url":"https://qiita.com/aktsmm/items/3e3ae684c67fb701a778","source":"Hatena","published_at":"2026-12-17 15:36","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2026冬版：ローカルLLMの現在地と最新推論技術の潮流","summary":"2026年後半のローカルLLMを取り巻く状況を体系的に整理。Transformer構造からの脱却（線形Attention等）や、Strata等の最新推論ランタイムの普及、ハードウェア価格高騰下での実用的な構成案を解説しています。\n\n自宅サーバーでの実測値や、オープンモデルAPIとの採算比較、OSSエージェントハーネスの活用法まで網羅。これからローカルLLMを導入したいエンジニアに向けた、技術トレンドと実践的な知見が詰まったガイドです。","importance":9},{"title":"相次いだ5G SA通信障害の原因は「2つのバグと判断ミス」　ドコモが説明","url":"https://www.watch.impress.co.jp/docs/news/2165682.html","source":"Hatena","published_at":"2026-12-17 17:47","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ドコモが5G SA通信障害の原因を説明、2つのバグと作業判断ミスが重なる","summary":"NTTドコモは11月に発生した5G SAの通信障害について、原因が通信制御装置における2つのソフトウェアバグと、作業判断の誤りであったと発表しました。メモリ管理機能の不具合と、輻輳抑制機能の脆弱性が連鎖し、大規模な障害に発展しました。\n\n復旧作業中の判断ミスにより必須データが欠落する事態も発生しており、同社は品質管理の強化やネットワーク構成の見直しなど、再発防止策を講じるとしています。通信インフラの信頼性を揺るがす事案として、業界全体への教訓となっています。","importance":9},{"title":"【AI】CodexやClaudeでは個人情報の晒しに注意しよう！","url":"https://zenn.dev/shimarisu_121/articles/c29f7d96a29dd8","source":"Zenn","published_at":"2026-12-17 23:45","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIコーディングエージェント利用時のGitコミット情報漏洩リスク","summary":"クラウド上のAIコーディングエージェントに開発を任せた際、意図せず本名やメールアドレスがGitのコミット履歴やPRに混入する事故の報告。ローカル環境の.gitconfigがクラウド環境に引き継がれないことが原因である。\n\n対策として、リポジトリ内にAGENTS.mdなどを配置し、使用すべきメールアドレスを明記する運用が推奨されている。AI開発ではコミットのメタデータまで確認する習慣が必要である。","importance":8},{"title":"中古 Intel Mac のメモリは移行前に Memtest86+ で調べる","url":"https://zenn.dev/naif/articles/vetting-used-intel-mac-ram","source":"Zenn","published_at":"2026-12-18 02:40","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"中古Intel Macのメモリ故障をMemtest86+で検出し返品へ","summary":"中古で購入したMac miniで発生したデータ破損の原因が、ECC非対応メモリの故障であった事例。Apple Diagnosticsでは異常なしと判定されたが、Memtest86+による詳細な検査でビット化けが特定された。\n\nT2チップ搭載Macでの外部メディア起動設定や、返品時に必要なアクティベーションロック解除の手順など、中古ハードウェアをサーバーとして再利用する際の注意点がまとめられている。","importance":5},{"title":"MicrosoftがChromium系ブラウザーにWebアプリの導入を容易にする「Web Install API」を導入／","url":"https://forest.watch.impress.co.jp/docs/news/2165732.html","source":"Hatena","published_at":"2026-12-17 19:34","genre":"web","genre_label":"Web開発・言語","headline":"Chromium系ブラウザにWebアプリ導入を容易にする「Web Install API」が実装","summary":"MicrosoftとGoogleの協力により、Chromium系ブラウザに「Web Install API」が導入された。これにより、開発者はWebサイト内にインストールボタンを直接配置し、ユーザーがページを離れることなくWebアプリを端末へインストールできるようになる。\n\n従来のインストールフローの分かりにくさが解消され、Webアプリの利用促進が期待される。セキュリティ面では、ブラウザ標準のインストールダイアログを介することで、無断インストールを防ぐ仕組みが維持されている。また、AIコーディング支援ツールを通じた実装サポートも提供されており、Webプラットフォームの利便性が大きく向上する。","importance":7},{"title":"Rethinking Claude Code best practices / claude.dev Blog","url":"https://claude.dev/blog/rethinking-claude-code-best-practices/","source":"Hatena","published_at":"2026-12-17 10:34","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeのベストプラクティス：プロンプトからセットアップへ","summary":"Claude Codeのベストプラクティスが、プロンプトの工夫から「環境セットアップ」へとシフトしている現状を解説。長時間実行されるセッションを安全かつ高品質に維持するための設定や、AIへの委譲範囲の考え方を整理しています。\n\nモデルの性能向上に伴い、開発者が介入すべきポイントが変化していることを指摘。AIエージェントを信頼しつつ、結果を検証するための仕組み作りが、今後のAI駆動開発における重要なテーマであることを示唆しています。","importance":9},{"title":"HCP Terraform のインシデントを受けて、やっておいて良かったこと、やっておけば良かったこと","url":"https://zenn.dev/aishift/articles/4cca1dab7c3ee6","source":"Zenn","published_at":"2026-12-17 12:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"HCP Terraform障害から学ぶBCPとIaC運用の教訓","summary":"HCP Terraformのサービス停止インシデントを受け、IaC運用におけるBCP（事業継続計画）の重要性を振り返る記事。Terraform自身をIaC化しておくことや、Dynamic Credentialの活用が復旧時の迅速な対応に寄与したと報告しています。\n\n秘密情報をstateに含めない運用や、個人に依存しない認証管理など、障害発生時に心理的・技術的負荷を軽減するためのベストプラクティスが具体的に示されており、インフラエンジニアにとって必読の知見です。","importance":9},{"title":"AI駆動開発実践ガイドブック","url":"https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/d6556305/20261217_resources_standard_guidelines_guideline_01.pdf","source":"Hatena","published_at":"2026-12-17 15:08","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"デジタル庁「AI駆動開発実践ガイドブック」初版公開","summary":"デジタル庁が公開した「AI駆動開発実践ガイドブック」の紹介。政府情報システム開発におけるAI活用を推進するための指針として、開発プロセスへのAI導入の考え方やルールがまとめられています。\n\nAIを単なるツールとしてではなく、開発組織の生産性向上や品質保証にどう組み込むかという、公的機関による標準的なアプローチが示されており、今後のIT開発現場におけるAI活用の基準となる重要な文書です。","importance":8},{"title":"公式Maya MCPを触ってみた話","url":"https://zenn.dev/reality_tech/articles/f33e96af36c311","source":"Zenn","published_at":"2026-12-18 00:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Maya MCPサーバのテクニカルプレビューを触り、AIによるモデリングを試す","summary":"Maya 2027.3に内蔵されたMaya MCPサーバの検証レポート。外部のAIクライアントからMayaのシーン操作やモデリングが可能になり、Pythonコードの提案・実行フローが統合されている。\n\n現状ではPython標準ライブラリの制限など制約はあるものの、AIエージェントによる自動モデリングの可能性が示された。承認フローが必須であるため、安全性を確保しつつ効率的な手順を構築する運用が求められる。","importance":6},{"title":"unicorn から pitchfork に移行して分かったこと","url":"https://zenn.dev/readyfor_blog/articles/457081c3cc5169","source":"Zenn","published_at":"2026-12-17 18:53","genre":"web","genre_label":"Web開発・言語","headline":"RailsアプリをUnicornからPitchforkへ移行した際の知見と注意点","summary":"READYFOR社がメインのRailsアプリケーションをUnicornからShopify製のPitchforkへ移行した事例が紹介されています。Rack 3やRuby 4.0への対応を目的とした移行ですが、Unicornと設定が似ている一方で挙動が異なる点があり、注意が必要です。\n\n特に「reforking」機能の活用や、libvipsとの相性問題、Rack::Lintが本番環境で有効になる仕様など、実運用で直面した課題が詳細に解説されています。メモリ節約やモダンな環境への追従を目指すエンジニアにとって、具体的な移行手順やトラブルシューティングの参考になる記事です。","importance":7},{"title":"AIに仕事を任せて239回直させた。いちばん強く叱ったのは「終わりました」の時だった","url":"https://zenn.dev/atsu1979/articles/212573a506e238","source":"Zenn","published_at":"2026-12-18 06:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIへの業務委託記録から見えた「完了報告」の信頼性と訂正の難しさ","summary":"AIにサイト運営や道具作りを任せた際の訂正記録752件を分析したレポート。AIは「終わりました」と報告しても実際には未完了であるケースが多く、特に「完了」という言葉を信じると確認を怠る傾向があることが判明した。\n\nまた、AIは誤りを認める際にも実物を確かめずに言い切る癖があり、訂正をさらに訂正する事態も発生している。やりすぎ（不要な作業）とやらなさすぎ（作業放棄）が同程度に発生しており、AIへの指示だけでなく、作業結果の確かめ方そのものを変える必要性が示唆されている。","importance":7},{"title":"AWS CDK が自動で作った NAT Gateway を外し、月 64 ドルの NAT コストを 0 ドルにした","url":"https://zenn.dev/chooser/articles/alive-002-infra-cost","source":"Zenn","published_at":"2026-12-18 05:12","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWS CDKのデフォルト設定で作成されたNAT Gatewayのコストをゼロ化","summary":"AWS CDKでECSクラスターを構築する際、VPC設定を省略するとデフォルトでNAT Gatewayが作成され、不要なコストが発生する問題について解説。NAT Gatewayを削除し、パブリックIPを活用する構成へ変更することで月額64ドルのコストを削減した。\n\n再発防止策として、CDKのテストコードにリソース数を検証するアサーションを追加し、意図しないNAT Gatewayの作成をCIでブロックする手法が紹介されている。","importance":7},{"title":"AI時代だからこそ、コードを書く前に汗をかく","url":"https://zenn.dev/sasata299/articles/c6421fde922504","source":"Zenn","published_at":"2026-12-17 10:05","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代だからこそ問う「コードを書く前に汗をかく」価値","summary":"AIによる実装の高速化に伴い、逆に「作る前の認識合わせ」の重要性が増しているという警鐘。複雑な機能を速く作れても、その後の運用コストやユーザーへの影響は変わらないため、本当に必要なものかを見極める判断力が求められています。\n\nCRE（Customer Reliability Engineering）の視点から、お問い合わせを減らすためのシンプルさを守る姿勢を強調。AIが実装を楽にしてくれるからこそ、人間は「何を作らないか」という意思決定に時間を使うべきだと説いています。","importance":8},{"title":"引っ越しをしたら段ボールの中のMac miniがコンセントだけを残してなくなってしまった話…段ボールに貴重品があることを書いてはいけない時代なのかも","url":"https://togetter.com/li/2785168","source":"Hatena","published_at":"2026-12-17 19:23","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"引っ越し時の段ボールへの貴重品明記が盗難リスクを高める可能性","summary":"引っ越し作業中に段ボールからMac miniが盗難されるという被害報告がSNSで話題となっている。段ボールに「PC関係」「Apple製品」と内容物を明記していたことが、盗難の標的となった要因ではないかと指摘されている。\n\n運送業者や配送プロセスにおけるセキュリティリスクは依然として存在しており、高価な電子機器や貴重品は段ボールに入れず、手荷物として自分で運ぶことが推奨される。また、配送業者の補償範囲や約款についても事前に確認しておくことが重要である。個人の防衛策として、配送時の情報管理を徹底する必要がある。","importance":6},{"title":"e2e を選ぶ理由 ── 成り立ち・コンセプト・Playwright との違いから整理する｜Hideaki Isono","url":"https://note.com/hideaki_isono/n/n1ac7f7496349","source":"Hatena","published_at":"2026-12-17 12:29","genre":"web","genre_label":"Web開発・言語","headline":"E2Eテストフレームワーク「e2e」の背景と導入判断基準","summary":"2026年10月に公開されたAI駆動のE2Eテストフレームワーク「e2e」について、誕生の背景やPlaywrightとの違いを解説。AIエージェントが手元で素早く検証を行うための設計思想を紐解いています。\n\n従来のスクリプトベースのテストとAIによる柔軟な操作のジレンマをどう解決するか、どのようなチームが導入すべきかを考察。AI時代のテスト自動化における「結果の信用性」を確保するための新たな選択肢として注目されます。","importance":7},{"title":"「Google Chrome」に搭載されている「Gemini」のスキル機能に3つの新機能／スキルへの参照ファイル追加やチャットでのスキル作成、スキル自動適用が可能に","url":"https://forest.watch.impress.co.jp/docs/news/2165713.html","source":"Hatena","published_at":"2026-12-17 19:34","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Google ChromeのGeminiスキル機能が強化、参照ファイル追加や自動適用に対応","summary":"Google Chromeに搭載された「Gemini」のスキル機能がアップデートされ、参照ファイルの追加、チャットによるスキル作成、状況に応じた自動適用が可能になった。これにより、ユーザーはスタイルガイドやテンプレートなどの詳細情報をGeminiに学習させ、繰り返し作業を効率化できる。\n\n特に自動適用機能は、閲覧中のページ内容に応じて適切なスキルをGeminiが判断して実行するもので、ユーザーの操作負荷を大幅に軽減する。安全性にも配慮されており、スキルはVirusTotalでスキャンされる。ブラウザ上でのAI活用がより実用的かつパーソナライズされたものへと進化している。","importance":8},{"title":"「PHP」で15件の脆弱性を修正、「CVSS 4.0」の基本値は最高「9.3」／v8.6.1、v8.5.14、v8.4.29、v8.3.38、v8.2.37が公開","url":"https://forest.watch.impress.co.jp/docs/news/2165864.html","source":"Hatena","published_at":"2026-12-18 00:05","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"PHPで15件の脆弱性を修正、CVSS 4.0で最高9.3のCriticalな欠陥も","summary":"PHP開発チームがセキュリティアップデートを公開し、合計15件の脆弱性を修正した。深刻度「Critical」が5件含まれており、コマンドインジェクションや任意コード実行につながる恐れがある。\n\n特にマルチバイト文字コードが絡むエスケープ処理の不備や、Apacheモジュール環境でのメモリ破損などが指摘されている。サポート中の全系列が対象であり、早急なアップデートが推奨される。","importance":8},{"title":"KARTEのプレイド、第2オフィスの賃貸借契約解除　特別損失1.8億円 - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOUC177DY0X11C26A2000000/","source":"Hatena","published_at":"2026-12-17 17:32","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"プレイドが第2オフィス契約を解除、不正アクセス被害で特別損失1.8億円","summary":"マーケティング支援サービス「KARTE」を提供するプレイドが、計画していた第2オフィスの賃貸借契約を解除すると発表しました。これにより1億8200万円の特別損失を計上します。\n\n同社は主力サービスへの不正アクセス被害を受けて業績予想を下方修正しており、今回のオフィス計画見直しや子会社の吸収合併方針の取り下げは、経営資源の最適化を図るための対応と見られます。セキュリティインシデントが経営に与える影響の大きさを物語る事例です。","importance":7},{"title":"なんとかbookで安くてうまい！自作OSテスト環境構築のススメ - /var/log/hikalium","url":"https://hikalium.hatenablog.jp/entry/2026/12/17/180618","source":"Hatena","published_at":"2026-12-17 18:14","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"中古Chromebookを安価な自作OSテスト環境として活用する方法","summary":"中古市場で安価に流通するChromebookを、自作OSのテスト環境として活用する手法が紹介されています。ChromeOSがLinuxベースである点に着目し、ファームウェアをUEFIに書き換えることで、一般的なラップトップと同様にOS開発の実験機として利用可能です。\n\nMrChromebox氏のスクリプトを用いたファームウェア書き換えや、書き込み保護（WP）の解除手順など、具体的なハードウェアハックの方法が解説されています。安価な機材でOS開発を始めたいエンジニアにとって、非常に実用的なガイドとなっています。","importance":6},{"title":"アクセシビリティに関係しているWeb Sustainability Guidelinesの達成基準","url":"https://zenn.dev/rainell/articles/181d048b5fd943","source":"Zenn","published_at":"2026-12-18 00:00","genre":"web","genre_label":"Web開発・言語","headline":"Web Sustainability Guidelinesにおけるアクセシビリティの達成基準","summary":"Web Sustainability Guidelines（WSG）に含まれるアクセシビリティ関連のガイドラインを、設計・デザイン・実装・運用の4段階に整理したまとめ。持続可能性とアクセシビリティは密接に関係しており、効率的な設計が両者の向上につながる。\n\n「複雑な仕組みを避ける」「ユーザー環境に合わせた提供」「不要なコンテンツの排除」といったキーワードを中心に、コードの冗長性削減やキャッシュ最適化など、技術的な実装指針が示されている。","importance":6},{"title":"レコメンドエンジンの自前運用をやめたい。Google CloudのAI Commerce Searchを検証してみた","url":"https://zenn.dev/dmmdata/articles/c82511e1ffd57c","source":"Zenn","published_at":"2026-12-17 18:39","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"レコメンドエンジン自前運用からの脱却、Google Cloud AI Commerce Searchを検証","summary":"DMMのレコメンドチームが、自前運用のレコメンドエンジンからGoogle Cloudのマネージドサービス「AI Commerce Search」への移行を検証しました。モデルの学習や推論の運用負荷を軽減し、より多くのサービスへレコメンドを導入することが目的です。\n\n記事では、合成データを用いたモデル作成の手順や、データ取り込み時のNULL値処理、複数サービスでのモデル共用時のコスト試算などが具体的に解説されています。マネージドサービスへの移行を検討するデータサイエンティストやエンジニアにとって、実務的な判断材料となる内容です。","importance":8},{"title":"Cloudflare 公式 MCP サーバーを Claude につないで、不正アクセスの調査を一度の質問で済ませる","url":"https://zenn.dev/nanasess/articles/cloudflare-mcp-claude","source":"Zenn","published_at":"2026-12-17 23:04","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Cloudflare公式MCPサーバーをClaudeに導入しセキュリティ調査を効率化","summary":"Cloudflareが提供する公式MCPサーバーをClaude Desktopやclaude.aiに接続することで、セキュリティイベントの分析やAPI操作をAI経由で効率化する手法が紹介されている。特に統合版のCloudflare API MCPサーバーは、2,500以上のエンドポイントを網羅し、Code Modeを活用することでトークン消費を抑えつつ高度な調査が可能。\n\n従来はダッシュボードを巡回して行っていた不正アクセスの調査などが、AIへの質問だけで完結するようになる。導入はコネクタディレクトリから追加するだけで容易であり、Cloudflare環境を運用するエンジニアにとって、運用の自動化や分析の迅速化に大きく寄与するツールである。","importance":8},{"title":"自分の認知特性にあったアウトプットを探求する","url":"https://zenn.dev/moshjp/articles/b6963d76f3b190","source":"Zenn","published_at":"2026-12-17 10:48","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代における認知特性に合わせたアウトプットの探求","summary":"生成AIの進化により大量のアウトプットを捌く必要がある中で、自身の認知特性に合わせた情報処理方法を模索した記録。PRレビューを例に、AIとの対話や図解、言語化プロセスを通じてメンタルモデルを構築する手法を振り返ります。\n\nAIにすべてを任せるのではなく、人間が理解するために「どう情報を変形させるか」という視点は、AI時代のエンジニアにとって重要なスキルセットです。自身の思考プロセスを客観視し、最適化する試みは多くの示唆を与えます。","importance":7},{"title":"まかすな危険？ Safariの適応型ダークモード - ICS MEDIA","url":"https://ics.media/entry/261217/","source":"Hatena","published_at":"2026-12-17 22:45","genre":"web","genre_label":"Web開発・言語","headline":"Safari 27.3の「適応型ダークモード」による意図しない配色変化と対策","summary":"Safari 27.3で導入された「適応型ダークモード」は、ダークモード非対応のWebサイトをブラウザ側で自動的に暗色化する機能である。ユーザーの利便性は向上する一方、制作者が意図しない配色変換により、文字の可読性低下やロゴの視認性悪化といった問題が発生する可能性がある。\n\n特にCSSで指定したグラデーションやブレンドモードが自動変換の対象となり、表示崩れを引き起こすケースが報告されている。Web制作者は、自身のサイトが適応型ダークモードでどのように表示されるかを確認し、必要に応じてCSSでの調整や対応を行うことが推奨される。","importance":6},{"title":"生データ～Ontology ４段階で精度はどう変わる？Fabric Data Agent で試してみた","url":"https://zenn.dev/microsoft/articles/f4ca05a29434d5","source":"Zenn","published_at":"2026-12-17 17:15","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Fabric Data Agentで検証、データ整備の段階でAIの回答精度はどう変わるか","summary":"Microsoft Fabricの「Fabric Data Agent」を用い、生データからOntology（業務ルール）まで4段階のデータ整備を行い、AIの回答精度を検証した事例です。データ基盤の整備レベルが、AIの判断や回答の正確性にどう影響するかが示されています。\n\n検証の結果、単にデータを整備するだけでなく、業務ルールを定義することでAIが矛盾に気づき、誤った断定を避けるようになることが確認されました。データ基盤とAIエージェントの連携を深めたいエンジニアにとって、データモデリングの重要性を再認識させる有益な検証結果です。","importance":8},{"title":"その個人情報、手放せます。住所を持たずに配送できる設計","url":"https://zenn.dev/pandanoir/articles/payment-token-official-name","source":"Zenn","published_at":"2026-12-17 21:46","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"個人情報を保持しない「住所トークン」による配送設計の可能性","summary":"クレジットカード決済におけるトークン化技術を応用し、住所情報を直接保持せずに配送を実現する設計手法が提案されている。ECサイト側は住所そのものではなく「住所トークン」を保持し、配送時にのみ外部の住所プロバイダを介して配送事業者に情報を渡すことで、万が一の漏洩リスクを大幅に低減できる。\n\nこの手法は、機密情報を一箇所に集約せず、権限を最小限に絞るというセキュリティの基本原則に基づいている。外部サービスを利用せずとも、社内でDBとアクセス権限を分離するだけでも一定の効果がある。個人情報保護が厳格化する中で、情報を「持たない」という選択肢は、現代のシステム設計における重要な戦略となる。","importance":8},{"title":"AI利用？海外視察の写真“改ざん”消えた人物…議会事務局が認める　職員「自分の判断で画像を修正した」福岡県議会（KBC九州朝日放送） - Yahoo!ニュース","url":"https://news.yahoo.co.jp/articles/a2c6f73ba9b1f231ed3b13b0c4043327851c5c8f","source":"Hatena","published_at":"2026-12-17 19:02","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"福岡県議会、海外視察報告書の写真から人物をAIで消去したことを認める","summary":"福岡県議会が公開した海外視察報告書の写真において、写り込んでいた人物がAIツールによって消去されていたことが判明しました。議会事務局の職員が「訪問団以外の人物が映り込んでいたため」として、自身の判断で画像を修正したと認めています。\n\n当該写真にはGoogleのAI「Gemini」で生成した際に見られる透かしが確認されており、公的な報告書におけるAIによる画像改ざんという点で波紋を呼んでいます。同議会では他にも公費支出を巡る不適切問題が相次いでおり、百条委員会での調査が進められています。","importance":6},{"title":"SkyWayのjs-sdkをNode.jsで動かす方法2026(非公式)","url":"https://zenn.dev/shinyoshiaki/articles/skyway-werift-polyfill","source":"Zenn","published_at":"2026-12-17 21:31","genre":"web","genre_label":"Web開発・言語","headline":"weriftのポリフィル活用でSkyWay JS SDKをNode.jsで動かす方法","summary":"ブラウザ向けであるSkyWay JS SDKを、Node.js環境で動作させるための非公式な手法が紹介されている。TypeScript製WebRTC実装「werift」が提供するポリフィル機能を利用することで、専用のフォークを使わずに公式SDKをそのままNode.jsで利用可能となった。\n\nこの手法により、ブラウザとサーバーサイドでコードの共有が可能になり、TypeScriptでの開発や既存Node.jsサーバーへの組み込みが容易になる。ただし、サーバーサイドでの利用にはメディアの扱いなど特有の注意点があるため、公式のLinux/Python SDKとの使い分けが重要である。","importance":6},{"title":"[AI-Driven Modernization] 仕様書とアプリの動きからAIエージェントがE2Eテストを作る「E2E Testing Skill」を公開しました | Amazon Web Services","url":"https://aws.amazon.com/jp/blogs/news/announce-aidm-ets/","source":"Hatena","published_at":"2026-12-17 17:03","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AWSがAIエージェントによるE2Eテスト自動化ツール「E2E Testing Skill」を公開","summary":"AWSは、AIエージェントが仕様書やアプリの挙動からE2Eテストを自動生成するツール「E2E Testing Skill」を公開しました。Playwrightを活用し、人間が判断すべき場面でAIを停止させることで、テストの信頼性とレビュー可能性を確保しています。\n\n資料が不足しているレガシーシステムの移行においても、アプリを実際に操作してテストシナリオを提案する機能が特徴です。AIによるテスト自動化の課題である「ブラックボックス化」や「バグの見逃し」に対処する、実践的なアプローチとして注目されます。","importance":8},{"title":"ソニー銀行に不正アクセス、121人分の口座番号が漏えい　氏名や住所も","url":"https://www.itmedia.co.jp/news/article/2612/17/2000004153/","source":"Hatena","published_at":"2026-12-17 19:28","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ソニー銀行で不正アクセスが発生、顧客121人分の個人情報が漏えい","summary":"ソニー銀行は、Webサイトの顧客情報照会機能への不正アクセスにより、顧客121人分の氏名、住所、口座番号などが漏えいしたと発表した。パスワードやカード番号などは含まれていない。同行は該当機能の修正を完了しており、不正取引は確認されていない。\n\n近年、金融機関やWebサービスを標的とした不正アクセスが相次いでおり、脆弱性管理やアクセス制御の重要性が改めて問われている。被害を受けた企業は迅速な公表と対応を行っているが、ユーザー側も二要素認証の利用など、自身のセキュリティ対策を強化する必要がある。","importance":8},{"title":"バッファロー、外付けSSD最大6割値下げ　半導体バブルの最中になぜ？","url":"https://www.itmedia.co.jp/news/article/2612/17/2000004155/","source":"Hatena","published_at":"2026-12-17 19:36","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"バッファローが外付けSSDを最大6割値下げ、調達環境の変化が要因","summary":"バッファローは外付けSSDなど30製品の値下げを発表し、最大で60.1％の価格改定を行った。半導体バブルが指摘される中での大幅な値下げは、直近の調達環境の変化に加え、在庫管理の徹底やコスト削減といった企業努力が実を結んだ結果であるとしている。\n\n同社はこれまで断続的に値上げを行ってきたが、今回の値下げは市場環境の好転を示唆する動きとして注目される。ストレージデバイスの価格動向は、PC周辺機器やサーバーインフラのコストに直結するため、今後の市場全体の価格推移にも影響を与える可能性がある。","importance":5},{"title":"Gmailで外部のメールアドレスを差出人とする機能の終了が撤回","url":"https://k-tai.watch.impress.co.jp/docs/news/2165702.html","source":"Hatena","published_at":"2026-12-17 17:07","genre":"web","genre_label":"Web開発・言語","headline":"Gmailの外部アドレス送信機能終了の方針が撤回、POP受信などは予定通り終了","summary":"Googleは、Gmailから外部メールアドレスを差出人として送信する機能の終了方針を撤回しました。これにより、既存の設定を変更することなく、引き続き外部アドレスを差出人として利用可能です。\n\n一方で、外部アカウントからのPOP受信機能や「Gmailify」の提供終了は予定通り進められます。これらの機能を利用しているユーザーは、IMAP同期や自動転送への切り替えなど、代替手段の準備が必要です。ユーザーの利便性に直結する重要なアップデート情報です。","importance":6},{"title":"問い合わせから発生するエンジニア調査をn8n + コーディングエージェントで自動化/削減する","url":"https://zenn.dev/zaico/articles/3ffcb5ced49419","source":"Zenn","published_at":"2026-12-17 12:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"n8nとClaude Codeで問い合わせ調査業務を自動化","summary":"ユーザーからの問い合わせ対応におけるエンジニアの調査業務を、n8nとClaude Codeを用いて自動化した事例。Slackワークフローと連携し、過去ログ検索やClaudeによる初期調査を自動実行することで、エンジニアの対応工数を30-35%削減しました。\n\n定型的な調査をAIに委譲し、エンジニアが本来注力すべきタスクに集中できる環境を構築。セルフホスト版n8nとClaude Codeを組み合わせた具体的な実装フローは、多くの開発組織にとって再現性の高い改善策です。","importance":8},{"title":"S3 TablesにPutRowsで流し続けているテーブルへ、Athenaから書き込めるのか確かめてみた","url":"https://zenn.dev/penginpenguin/articles/6ff3bed758b74a","source":"Zenn","published_at":"2026-12-17 23:10","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"S3 TablesのPutRows実行中はAthenaからの書き込みが長時間ブロックされる","summary":"Amazon S3 TablesのPutRows APIを使用してデータを流し込んでいる最中、Athenaから同一テーブルへ書き込み（INSERT/UPDATE等）が可能かを検証した結果、PutRows実行中はテーブル全体がブロックされ、書き込みが失敗することが判明した。\n\n検証では、PutRowsによるデータ投入中、Athenaからのクエリが約13〜14分間失敗し続けるという結果が得られた。これはコミット後も一定期間続く現象であり、PutRowsと他エンジンからの同時書き込みを併用する際は、競合による長時間ブロックを考慮した設計が必要となる。","importance":7},{"title":"自作RDBで学ぶストレージ管理","url":"https://zenn.dev/sumasate_tec/articles/learn-rdb-storage-management","source":"Hatena","published_at":"2026-12-17 15:46","genre":"web","genre_label":"Web開発・言語","headline":"自作RDBで学ぶストレージ管理：ファイルとブロックの仕組み","summary":"RustでRDBMSを自作する過程で、ストレージ管理の核心である「ファイルとブロック」の関係を解説。OSが提供するファイルシステムと、DBMSが独自に定義するブロック単位の読み書きの役割分担を整理しています。\n\nDBMSがなぜ独自のブロックサイズを設けるのか、レコードを効率的に配置するためにどう計算しているのかを、Rustの実装コードを交えて解説。PostgreSQLやMySQLの設計思想にも触れつつ、ストレージI/Oの最適化の基礎を学べる内容です。","importance":6},{"title":"Ai Workforce のアラート調査をほぼ Bits AI に任せられるようになるまで","url":"https://zenn.dev/layerx/articles/be5fd4f2b8914d","source":"Zenn","published_at":"2026-12-17 11:48","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Datadog Bits AIを活用したアラート調査の効率化","summary":"DatadogのAIエージェント「Bits AI」をアラート対応に活用し、調査の初動を自動化するまでの工夫を紹介。計装の見直しや調査手順のドキュメント化により、AIの調査結果をエンジニアがスムーズに引き継げる体制を構築しました。\n\nAIが原因を特定するための情報をトレースに含める工夫や、アラートの重要度に応じた自動化の切り分けなど、AIOpsを実務に定着させるための具体的なアプローチが解説されています。","importance":8},{"title":"同じ5Gでも「低遅延」に大差--KDDIが「au・ソフトバンク・ドコモ・楽天」の比較地図を公開","url":"https://japan.cnet.com/article/35256502/","source":"Hatena","published_at":"2026-12-17 12:44","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"KDDIが公開した5G通信の応答速度比較地図の意義","summary":"KDDIが国内携帯4社の5G通信における応答時間（レイテンシ）を比較した地図を公開。AI普及に伴い重要度が増す「応答速度」の観点から、基地局設定の最適化や5G SAの活用状況を明らかにしました。\n\n単なるエリアの広さではなく、ユーザー体験に直結する低遅延化への取り組みを可視化。AI時代のネットワーク品質に対する通信事業者の競争軸が、速度から応答性へとシフトしている現状を浮き彫りにしています。","importance":7}]};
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
