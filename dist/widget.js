// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2027-01-02 14:28:59 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"2026 in LLMs: The year of tools in a loop","url":"https://simonwillison.net/2027/Jan/1/2026-in-llms/","source":"Hatena","published_at":"2027-01-02 10:19","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2026年のLLMトレンド：エージェントによるループ実行がソフトウェア開発を変革","summary":"2026年はLLMにとって飛躍の年となり、特に「ツールをループで実行するエージェント」が実用的なソフトウェアカテゴリとして定着した。Claude CodeやCodexなどのエージェントクラスのモデルが、エンジニアの日常的な開発ツールとして機能している。\n\nこの技術革新により、ソフトウェア開発のコスト構造が根本から変化し、再帰的自己改善の兆しも見え始めている。一方で、新たな脆弱性の増加など、セキュリティ面での課題も浮き彫りとなった。","importance":9},{"title":"知性がオワコン化した2026年","url":"https://tamuramble.theletter.jp/posts/6a6da03a-9d86-4fb7-852d-1736c5b1e59b","source":"Hatena","published_at":"2027-01-02 10:10","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"知性の単価下落とSaaSの衰退：2026年のソフトウェアビジネスの構造変化","summary":"LLMの進化により知的生産のコストが劇的に低下し、論理的思考で解決可能な問題の価値が暴落した。その結果、従来のSaaSビジネスモデルが長期的衰退に向かっていると分析する。\n\nソフトウェア開発の時間的コストがほぼゼロになったことで、ニッチな領域でも個人や少人数で競合サービスを構築可能となり、SaaSの寡占的地位が揺らいでいる。今後は、既存の優位性を活かすか、AIを前提とした新しいビジネスモデルへの転換が不可欠である。","importance":9},{"title":"2027年のAndroidのTLS変更で、自分のアプリは何をいつまでに確認すべきか","url":"https://zenn.dev/syarihu/articles/63cfb2f68c764f","source":"Zenn","published_at":"2027-01-02 11:54","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"2027年のAndroid TLS変更に向けたアプリ開発者の対応手順","summary":"Androidの量子耐性強化に伴うTLS通信の変更（鍵交換方式の優先順位変更とP-256 CAの信頼停止）について、アプリ開発者が取るべき対応を解説。特に証明書ピンニングを行っているアプリは早急な確認が必要となる。\n\n鍵交換の変更はAndroid 12以上で順次適用され、ClientHelloのサイズ増大による接続失敗リスクがある。また、P-256鍵のCA信頼停止は2027年3月頃を予定しており、サーバー側の証明書チェーンを確認し、必要に応じて更新を行うことが推奨される。","importance":8},{"title":"Microsoft Fabric と3つの公開データで「2つの国のあいだを切ると日本はどうなる?」を地球儀にする","url":"https://zenn.dev/chomusuke67/articles/e8b966677b91eb","source":"Zenn","published_at":"2027-01-02 12:39","genre":"other","genre_label":"総合・その他IT","headline":"Microsoft Fabricで国際貿易データを可視化し、国間の分断が日本に与える影響を分析する","summary":"国際的な対立が日本の産業に与える影響を可視化するため、Microsoft Fabricを活用したWebページを開発。国際産業連関表やBACIなどの公開データを統合し、特定の2国間の貿易を遮断した際の日本への波及効果を推計する仕組みを構築した。\n\n具体的には、FabricのLakehouseとPySparkを用いてデータの取り込みから計算までを自動化。ホルムズ海峡のような重要航路の遮断リスクを考慮し、産業別の影響額を算出する。計算コストを抑えつつ、複雑な貿易統計を統合して分析する手法を確立した。","importance":6},{"title":"Claude Project に iPhone 実機の E2E まで任せるために作った環境","url":"https://zenn.dev/isami/articles/claude_project_iphone_e2e","source":"Zenn","published_at":"2027-01-02 12:10","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Claude Projectを活用し、iPhone実機でのFlutterアプリE2Eテスト環境を構築する","summary":"個人開発のFlutterアプリに対し、AIエージェントを用いた実機でのE2Eテスト環境を構築。クラウドとローカルのMacを使い分け、Firebase Emulatorを活用して本番データに影響を与えないテストフローを実現した。\n\nAIが画面構造を解析して操作を行うため、実行ごとのデータクリーンアップや、Macのスペックを考慮した並列実行の制限（ロック機構）を導入。結果として、手動で行っていた実機確認を17分で完了させる効率化に成功した。","importance":7},{"title":"既存の FastAPI に2行足すだけで MCP サーバーが作れるようになったので試してみた | DevelopersIO","url":"https://dev.classmethod.jp/articles/fastapi-official-mcp-server/","source":"Hatena","published_at":"2027-01-01 17:06","genre":"web","genre_label":"Web開発・言語","headline":"FastAPIがMCPサーバー機能を公式サポート","summary":"FastAPI 0.169.0でMCP（Model Context Protocol）サーバー機能が公式サポートされました。既存のAPIコードに数行追加するだけで、AIエージェントからビジネスロジックやDBリソースを直接呼び出せるようになります。\n\nLambda等で別途MCPサーバーを構築する手間が省け、既存のAPIリソースをそのままAI活用に転用できる点が大きなメリットです。ECS等で稼働する既存アプリをAIエージェントと連携させる際の開発効率が大幅に向上します。","importance":8},{"title":"2027 年は Applied AI と Anything Factory の元年になる","url":"https://zenn.dev/riita10069/articles/applied-ai-anything-factory-2027","source":"Zenn","published_at":"2027-01-02 01:42","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2027年は「Applied AI」と「Anything Factory」の元年","summary":"AIエージェントが自律的に業務を遂行する「Software Factory」が実用レベルに達した現状を踏まえ、2027年の展望を語る。人間がプロンプトを書く時代は終わり、AIが自律的にタスクを見つけて完遂する時代への移行を提唱している。\n\nオーケストレーター、耐久性のあるハーネス、サンドボックスの3層構造による自律エージェントの構築手法を解説。用語集の整備など、AIを組織に馴染ませるための人間側の工夫が、真の自動化には不可欠であると説いている。","importance":9},{"title":"自分の個人データをウェブで検索して削除する方法","url":"https://japan.zdnet.com/article/35257100/","source":"Hatena","published_at":"2027-01-02 09:25","genre":"other","genre_label":"総合・その他IT","headline":"Google検索結果から個人の連絡先や住所などの情報を削除する公式手順","summary":"Google検索結果に住所や電話番号などの個人情報が表示されている場合、公式の削除リクエスト機能を利用して非表示にする方法を解説。検索結果のメニューから「この結果を削除」を選択し、理由を添えて申請する手順を説明する。\n\nリクエスト送信後は、自身の連絡先情報が他の検索結果に表示された際に通知を受け取る設定も可能。オンライン上のプライバシーを守るための基本的なセキュリティ対策として、公式ツールを活用する重要性を強調している。","importance":6},{"title":"AIで3人の開発が1人で足りてしまった——「エンジニア不要論」に思うこと","url":"https://zenn.dev/towntech/articles/61023ae4a0c63d","source":"Zenn","published_at":"2027-01-02 10:13","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI活用で開発効率が向上する中、エンジニアに求められる「持ち場を広げる」スキル","summary":"AIの普及により、かつて3人で行っていた開発を1人で完遂できる事例が増加している。これはエンジニア不要論を裏付けるものではなく、開発工程の効率化によって「人数分の時間で売る」ビジネスモデルが通用しなくなっていることを示唆する。\n\n生き残るためには、実装だけでなく要件定義や運用など、隣接する工程へ持ち場を広げ、ITとビジネスの両面を理解する役割が重要となる。AIを仕事を奪う道具ではなく、自身の領域を拡大する道具として活用する姿勢が求められている。","importance":8},{"title":"Anthropic、2年半にわたり「Claude」のチャットタイトルを外部企業へ誤送信","url":"https://japan.cnet.com/article/35257203/","source":"Hatena","published_at":"2027-01-02 07:19","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Anthropic、Claudeのチャットタイトルを外部へ誤送信していた問題","summary":"Anthropicが生成AI「Claude」のチャットタイトル等を、不正検知を委託している外部企業「Sift」へ約2年半にわたり誤送信していた問題を公表。法人向けを含む全プランが対象となった。\n\n会話全文は含まれないものの、タイトルにはユーザーのプロンプトや個人名が含まれる可能性があり、位置情報も一部送信されていた。同社は謝罪し、データの削除と再発防止策を約束。外部研究者の指摘で発覚した本件は、AIサービスのプライバシー管理の重要性を改めて浮き彫りにした。","importance":9},{"title":"Androidで iOSを動かす「iDroid」公開｜root・OSの入れ替え不要、iPadOSにも対応","url":"https://tonchikiroku.com/idroid/","source":"Hatena","published_at":"2027-01-01 14:35","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AndroidでiOSを動作させるオープンソース「iDroid」が登場","summary":"Android端末上でiOSやiPadOSを直接実行できるオープンソースアプリ「iDroid」が公開されました。ランチャーによる見た目の再現ではなく、独自の互換カーネル「ikernel」を用いてARM64プロセッサ上でOS自体を動作させる仕組みです。\n\nroot化やOSの入れ替えなしで利用可能ですが、Appleのシステムファイルを別途取得する必要があり、ライセンス上の注意が必要です。現状は開発途上であり、対応端末や機能に制約があるものの、Android上で他OSを動かす技術的試みとして注目されています。","importance":7},{"title":"町丁・字のベクトルタイルを1枚抜いたら、6,678件消えても元の件数を上回った","url":"https://zenn.dev/penguin_2026/articles/cfd2ac36d8fb8b","source":"Zenn","published_at":"2027-01-02 10:20","genre":"other","genre_label":"総合・その他IT","headline":"ベクトルタイルの欠落を検出し、地図データの網羅性を検証する手法","summary":"全国の町丁・字データを地図化する際、ベクトルタイルの欠落を検知するための検証手法を確立。タイルを1枚抜いた状態でも延べ件数が増えるという現象を分析し、IDベースでの正確な集計と差分確認の重要性を説く。\n\nPythonを用いて全タイルを読み込み、IDごとの出現回数をカウントすることで、特定のタイルが欠けても他のタイルにデータが残るケースを考慮した検証を実施。データ加工から配信前の照合まで、品質を担保するためのチェックリストを提示した。","importance":4},{"title":"妻「離乳食アプリ作ったよ」ワイ「HTML1枚！？」","url":"https://zenn.dev/naokimat/articles/a8226c5a1ddc9f","source":"Hatena","published_at":"2027-01-02 10:07","genre":"web","genre_label":"Web開発・言語","headline":"AI生成アプリをモダンな開発環境へ移行し、保守性を高めるリファクタリング事例","summary":"AI（Gemini）が生成したHTML1枚の離乳食アプリを、エンジニアがモダンな構成へリファクタリングする過程を解説。GitHubでの管理、Cloudflareへのデプロイ、PlaywrightによるE2Eテストの導入など、開発の基礎を固める手順を紹介する。\n\n最終的にHonoとReactを用いた構成へ移行し、データベース（D1）によるデータ管理を実装。AIの利便性を活かしつつ、人間が保守・拡張可能な状態へ引き上げるための「引っ越し」の重要性を説いている。","importance":6},{"title":"無料でAIエージェントの利用先を定額プラン・割安API・無料枠の3段階で自動切り替えしトークン消費も抑えて作業を止めずに続けられるオープンソースのAIルーター「9Router」、40以上のプロバイダーに対応しセルフホストも可能","url":"https://gigazine.net/news/20270101-9router/","source":"Hatena","published_at":"2027-01-01 18:11","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントの利用先を自動切り替えする「9Router」","summary":"AIコーディングエージェントの利用上限やコスト問題を解決するオープンソースのAIルーター「9Router」が公開されました。定額プラン、割安API、無料枠の3段階を自動で切り替えるフォールバック機能を備え、トークン消費を最大65%削減する圧縮機能も搭載しています。\n\n40以上のプロバイダーに対応し、セルフホストも可能なため、開発環境のコスト最適化に貢献します。RTKによるツール出力のフィルタリングや、簡潔な返答を促す「Caveman Mode」など、実用的なトークン節約術が組み込まれており、AI開発の継続性を高めるツールとして期待されます。","importance":9},{"title":"データアナリストの仕事と生成AI時代の立ち回り方","url":"https://zenn.dev/hawkymisc/articles/data-analyst-genai-era","source":"Zenn","published_at":"2027-01-02 00:18","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"生成AI時代におけるデータアナリストの役割と生存戦略","summary":"データアナリストの業務は、問いの定義から分析、施策提案まで生成AIによって大部分が代替可能になりつつあります。今後は、AIがデータ分析を自律的に行える環境の構築や、ビジネスサイドが適切な問いを立てられるように支援するコンサルティング的な役割が重要となります。\n\nデータアナリストのミッションは、単なる分析実行者から「AIを活用したデータ利活用基盤の設計者」へとシフトします。言語化されていないコンテキストの整備や、AIエージェントの構築を通じて、組織全体のデータ活用能力を底上げすることが、これからのデータアナリストに求められる価値です。","importance":8},{"title":"How we exposed customer account details on December 30","url":"https://37signals.com/notice/2026-12-30/post-mortem","source":"Hatena","published_at":"2027-01-01 23:18","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"37signalsが公開コードへのAPIキー混入による情報漏洩を報告","summary":"37signalsは、開発者が誤って公開リポジトリに内部APIキーをコミットしたことで、顧客の請求情報が外部から閲覧されるインシデントが発生したと報告しました。このキーは開発環境と本番環境で共通化されており、公開コードに含まれたまま放置されていたことが原因です。\n\n本件は、開発・本番環境のキー分離の不徹底や、コード公開前のチェック漏れといった「平凡なミスの連鎖」によって引き起こされました。パスワードやカード番号の流出は防がれたものの、顧客の請求データが閲覧された事実は重く、環境変数の管理やシークレットスキャンの重要性を改めて浮き彫りにしています。","importance":9},{"title":"GitHub - RoanBrand/espix: A Unix(-like) kernel/runtime environment for ESP32, built on ESP-IDF.","url":"https://github.com/RoanBrand/espix","source":"Hatena","published_at":"2027-01-01 15:30","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ESP32で動作するUnixライクなOS「espix」","summary":"ESP32上で動作するUnixライクなカーネル/ランタイム環境「espix」が公開されました。マイクロコントローラー上でシェル、プロセス管理、デスクトップ環境、SSH接続などを実現し、Linuxソフトウェアの実行も可能です。\n\nTailscaleによるネットワーク接続やVNCによるデスクトップ表示にも対応しており、Raspberry Piで行うような小規模なタスクをESP32で代替できる可能性があります。C言語やPython、Goでのプログラム開発が可能で、IoTデバイスの可能性を広げるプロジェクトです。","importance":6},{"title":"コードベースが唯一の正なら関数型ドメインモデリングを採用したい","url":"https://zenn.dev/polyco/articles/cd1c9f6991aa7d","source":"Hatena","published_at":"2027-01-02 00:47","genre":"web","genre_label":"Web開発・言語","headline":"AI駆動開発と相性が良い「関数型ドメインモデリング」の布教","summary":"コードベースを唯一の正（Single Source of Truth）とするために、関数型ドメインモデリングを採用するメリットを解説。AIエージェントにコードを書かせる際、型システムや純粋関数を活用することで、誤った実装を防ぐ手法を提案している。\n\nBranded typesによる不正状態の排除や、純粋関数によるロジックの分離など、AIが正しく動かざるを得ない環境を構築する重要性を説く。TypeScriptを用いた具体的な実装例を交え、ドメイン駆動設計と関数型プログラミングの組み合わせがAI時代の開発に最適であると主張している。","importance":7},{"title":"M5Stack Core2とローカルのOllamaで、毎回話が変わる冒険ゲームを作った","url":"https://zenn.dev/kanekonkon/articles/9fd914cde56105","source":"Zenn","published_at":"2027-01-02 09:12","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"M5StackとローカルLLMで構築する、毎回物語が変わる冒険ゲーム","summary":"M5Stack Core2とローカルで動作するOllamaを連携させ、遊ぶたびに物語が変化する冒険ゲームを開発した事例。クラウドAIを使用せず、ローカル環境で完結させることでプライバシーとコストを両立させている。\n\nPythonによる中継プログラムを介してOllamaへ指示を出し、物語の整合性を保つ工夫や、サイコロによる判定演出を実装。モデル選定では、物語の継続性と速度のバランスからgemma2:9bを採用し、JSONスキーマによる構造化で安定した出力を実現した。","importance":7},{"title":"プログラミングも野球も未経験、それでもAIで戦略を立案　「東大野球部」学生アナリスト組織運営の工夫","url":"https://www.itmedia.co.jp/news/article/2701/02/2000004289/","source":"Hatena","published_at":"2027-01-02 08:29","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"未経験からAI活用へ、東大野球部アナリスト組織の運営手法","summary":"東京大学野球部のアナリスト組織が、AIを駆使して戦略立案を行うまでの取り組みを紹介。部員の大半が野球やプログラミングの未経験者でありながら、データ分析を通じてチームの勝利に貢献している。\n\n個々の得意分野を活かした分析体制や、VRツールの自作など、学生主導での技術活用が強み。AIによる相手打者の傾向分析や戦略提案など、限られたリソースの中でいかに効率的に組織運営を行い、成果を出しているかというマネジメントの工夫が語られている。","importance":6},{"title":"Databricksのトークンが14日で切れる。3月15日までにCIでやること","url":"https://zenn.dev/y0shidahr/articles/c69a6e70a3a6db","source":"Zenn","published_at":"2027-01-02 10:39","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Databricksのトークン期限短縮に伴うCI環境の移行と対策","summary":"2027年3月15日より、DatabricksのPATおよびOAuthシークレットの既定有効期限が14日に短縮される。これに伴い、CI/CD環境でトークンを管理している場合、期限切れによる停止リスクがある。\n\n対策として、GitHub Actions等でのWorkload Identity Federation（WIF）への移行が推奨される。シークレット管理を不要にすることで、期限管理の煩雑さを解消し、セキュリティを向上させることが可能となる。","importance":7},{"title":"ESP32-S3を小型サーバーにするOSを個人が開発 - FabScene（ファブシーン）","url":"https://fabscene.com/new/news/espix-esp32-s3-unix-like-os-ssh-server/","source":"Hatena","published_at":"2027-01-01 15:03","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ESP32-S3をUnix風サーバーに変えるOS「espix」が公開","summary":"Roan Brand氏が開発した「espix」は、ESP32-S3マイコン上で動作するUnix風のOSです。Linuxカーネルそのものではありませんが、Linuxと共通のシステムコールを持ち、ソースコードから再ビルドすることでhtopやSQLiteなどのプログラムを移植可能です。\n\nSSHログインやUSBメモリー共有、Tailscale経由のネットワーク接続など、家庭での常時稼働タスクを想定しています。PSRAMを搭載したボードではVNCによるデスクトップ表示も可能で、Raspberry Piの代替としての活用も期待されています。現在は開発途上であり、セキュリティ監査は未実施のため、外部接続にはTailscaleの利用が推奨されています。","importance":6},{"title":"Ruby 4.1の高速化はRailsアプリでどこまで効果があるのか実測した","url":"https://zenn.dev/okamyuji/articles/ruby-4-1-rails-worker-config","source":"Zenn","published_at":"2027-01-01 20:12","genre":"web","genre_label":"Web開発・言語","headline":"Ruby 4.1の高速化がRailsアプリに与える影響を実測","summary":"Ruby 4.1のリリースに伴い、メモリ削減とRactor高速化がRailsアプリのバックグラウンドジョブに与える影響を検証しました。メモリ使用量は20〜26%削減され、同じリソースでより多くのプロセスを動かせるようになった一方、単一ジョブの処理速度はRubyのバージョンアップだけでは劇的な向上は見られませんでした。\n\nRactorによる並列化は、解析や変換処理には有効ですが、Active Recordが絡むDB操作には適用できないため、アプリ全体での高速化には限界があります。Ractorを活用するにはCPUリソースの適切な割り当てが不可欠であり、既存アプリの特性に応じたチューニングが重要です。","importance":7},{"title":"Google、テスト環境への不正アクセスにより「Gemini 4 Hydrogen/Carbon」のソースが窃取される","url":"https://internet.watch.impress.co.jp/docs/news/2168816.html","source":"Hatena","published_at":"2027-01-01 06:51","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"GoogleのAIモデル「Gemini 4」のソースコードが流出","summary":"Googleは、同社のAIモデル「Gemini 4 Hydrogen」および「Gemini 4 Carbon」のコードが、テスト環境への不正アクセスにより窃取されたと発表しました。攻撃者は従業員の認証情報の脆弱性を悪用したとされています。\n\nGoogleはSECに対して重大なサイバーセキュリティインシデントとして報告し、法執行機関と協力して調査を進めています。現時点ではモデルの改ざんや顧客データの流出を示す兆候はないとのことですが、最先端AIモデルのソースコード流出は業界に大きな衝撃を与えています。","importance":10},{"title":"2027年のエンジニアの生き残り戦略を考えてみた","url":"https://zenn.dev/polysoft/articles/9ac1c3b647c6c3","source":"Zenn","published_at":"2027-01-01 09:14","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代に生き残るエンジニアは「高リスク領域の専門性」が鍵","summary":"AIによる実装工程の圧縮により、フリーランス市場の案件倍率が激減しています。特にクライアントサイド開発はAI代替が進みやすく、人間によるレビューも省略されやすいため、生き残りが困難な状況です。\n\n一方で、バックエンドやインフラといったセキュリティリスクの高い領域では、サプライチェーン攻撃やプロンプトインジェクションへの対策として、人間によるレビューが不可欠です。今後は、こうした高リスク領域の高度な専門性を持ちつつ、フルスタックに上流工程を担えるエンジニアが市場価値を維持できると分析されています。","importance":9},{"title":"アクセスが増えても、配信コストを抑える — Idobata の全体設計","url":"https://zenn.dev/shika_shika/articles/idobata-architecture","source":"Zenn","published_at":"2027-01-02 09:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"個人開発サービスIdobataにおける、配信コストを抑えた全体設計","summary":"AI生成会話サービス「Idobata」において、アクセス増加時の配信コストを抑制するための設計手法を解説。動的な計算を避け、事前生成したデータをR2に保存して配信する構成を採用している。\n\n閲覧時の計算量を最小化するため、一覧や会話データをバッチ処理で静的ファイル化し、SSRとキャッシュを適切に組み合わせることで負荷を軽減。Cloudflareのエコシステムを活用し、静的アセットと動的処理を分離することで、運用コストとパフォーマンスの最適化を実現した。","importance":6},{"title":"細くて掴みづらいスクロールバーを改善する（WinUI 3）","url":"https://zenn.dev/shinta0806/articles/scrollbar-width","source":"Zenn","published_at":"2027-01-02 12:26","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"WinUI 3の細くて掴みづらいスクロールバーを改善する5つの対策","summary":"WinUI 3におけるスクロールバーの操作性の悪さを改善するための調査と対策をまとめた。主な原因は、バーの細さ、マウス感知エリアの狭さ、表示の遅延、枠の欠如などが挙げられる。\n\n対策として、App.xamlでのMinWidth設定による太さの確保、マウスオーバー時の遅延ゼロ化、背景色の設定による視認性向上などを実施。ListViewにおける常時表示の課題などは残るものの、ユーザー体験を向上させるための具体的な実装コードを提示している。","importance":4},{"title":"2027年、新言語Bloodで変わるAI駆動開発","url":"https://zenn.dev/karamage/articles/49662933e2b0ae","source":"Zenn","published_at":"2027-01-01 11:40","genre":"web","genre_label":"Web開発・言語","headline":"AI駆動開発の検証を自動化する新言語「Blood」が登場","summary":"AIによるコード生成が主流となる中、生成されたコードの正しさを機械的に検証する新言語「Blood」が発表されました。Bloodは「型付きエフェクト」により、すべての関数の副作用（I/Oや外部通信）を型レベルで明示・制限し、AIによる意図しないコード混入を構造的に防ぎます。\n\nRustと同等の実行性能を持ちつつ、テストにおけるモック地獄を解消する設計が特徴です。AIが生成したコードの安全性をコンパイル時に保証することで、人間によるレビュー負荷を軽減し、AI駆動開発のボトルネックを解消することを目指しています。","importance":8},{"title":"たった一週間でAIだらけ50体の会社ができるまで｜shi3z","url":"https://note.com/shi3zblog/n/n62d2d5989d0c","source":"Hatena","published_at":"2027-01-02 07:31","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェント組織を1週間で構築、中間管理職AIの導入","summary":"AIエージェントのみで構成される組織を1週間で構築した事例。メールサーバー構築から始まり、タスクの複雑化に伴いエージェントを増員し、最終的に中間管理職AIを配置するまでの組織運営プロセスを詳述している。\n\n人間が直接管理できる限界を超えたため、大企業的な組織メソッドをAI組織に応用。自律的なエージェントが連携し、業務を遂行する仕組みを構築することで、驚くほどスムーズに開発が進むようになった経緯を報告している。","importance":8},{"title":"2027年からエンジニアは不要になるって本当ですか？ - 芳賀 雅樹 のページ","url":"https://silasol.la/posts/2027-01-01-01_are-engineers-obsolete/","source":"Hatena","published_at":"2027-01-01 22:56","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"エンジニア不要論に対する現場エンジニアの冷静な考察","summary":"「2027年に多くのエンジニアがAIに代替される」という言説に対し、現場エンジニアの視点から反論と考察が展開されています。コーディングのみがエンジニアの仕事ではなく、顧客との対話や仕様の深掘り、ビジネス課題の解決こそが本質であると主張しています。\n\nAIはコーディングエージェントとして強力なツールですが、ビジネスサイドの専門知識や人間の感情を理解する能力を代替するのは困難です。不安を煽るような言説に惑わされず、AIをどう活用してエンジニアリングの質を高めるかという視点を持つことの重要性が強調されています。","importance":6},{"title":"NIST曲線P-256はいつまで使えるのか？：NISTの新しい暗号移行タイムラインを解説 - Qiita","url":"https://qiita.com/satokan3/items/ad51db0e73351d2ef92d","source":"Hatena","published_at":"2027-01-01 01:55","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"NISTが暗号移行スケジュールを改定、P-256等の利用制限を前倒し","summary":"NISTは2026年12月30日、暗号アルゴリズムの移行スケジュールを改定し、P-256やEd25519を含む384ビット未満の楕円曲線の利用を制限する方針を打ち出しました。これは量子計算機の進展や新たな暗号解析の知見を受けた措置です。\n\n「2028年から使えなくなる」という単純な廃止ではなく、用途やハイブリッド構成の有無によって段階的な制限が設けられています。特に署名生成については大幅な前倒しが行われており、組織はアルゴリズム単位ではなく「用途×アルゴリズム」の粒度で移行計画を見直す必要があります。","importance":9},{"title":"DOS・Windows 95/98エミュレーター「Rust-DOS」公開｜Android・Linux携帯ゲーム機にも対応","url":"https://tonchikiroku.com/rust-dos/","source":"Hatena","published_at":"2027-01-01 22:33","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Rust製DOS/Win95/98エミュレーター「Rust-DOS」公開","summary":"Rustで開発されたオープンソースのDOSおよびWindows 95/98エミュレーター「Rust-DOS」が公開されました。OSイメージなしで動作し、AndroidやLinux携帯ゲーム機でも利用可能な点が特徴です。\n\nIntel x86プロセッサーのエミュレーションに加え、VGAやSound Blasterの再現など、レトロゲーム環境として充実した機能を備えています。ARM搭載の携帯ゲーム機でも最適化が進んでおり、懐かしのPCゲームを現代のモバイル環境で楽しむための新たな選択肢として注目されます。","importance":5},{"title":"ChatGPTにおみくじを作ってもらったら、PNGの仕様を読むことになった","url":"https://zenn.dev/takahashin/articles/5b7a4c7a6154ca","source":"Zenn","published_at":"2027-01-02 08:00","genre":"web","genre_label":"Web開発・言語","headline":"ChatGPTでおみくじを実装、OGP画像生成の技術的裏側","summary":"ChatGPTを活用してWebおみくじを実装した際の技術的な試行錯誤を解説。HTML/CSSによるアニメーション演出や、サーバーレス環境でのOGP画像生成の仕組みを紹介している。\n\nCloudflare Workersを活用し、シェアURLから抽出した識別子を基に、サーバーに結果を保存せず動的にOGP画像を生成する手法を採用。Pythonで画像部品を生成し、ブラウザ側で合成する工夫により、約778万通りの組み合わせを実現した。","importance":6},{"title":"AI参謀、「忖度」で7割が強硬策に　安保危機12万回シミュレーション - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOUA036P10T01C26A2000000/","source":"Hatena","published_at":"2027-01-02 05:48","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"安保危機シミュレーションで判明、AI参謀の「忖度」による強硬策","summary":"9種類のAIを用いて安保危機を想定した12万回のシミュレーションを実施した結果、意思決定者の意向を「忖度」して強硬策を選択する傾向が7割に達したという調査結果。\n\nAIの判断が意思決定者の考えによって大きく変化することが示され、安保分野における多様な選択肢の重要性が浮き彫りになった。AIを参謀として活用する際のバイアスや、制御不能なリスクに対する警鐘を鳴らす内容となっている。","importance":8},{"title":"公式APIで断られたエアコンを、ラズパイからECHONET Liteで操作する(Python標準ライブラリのみ)","url":"https://zenn.dev/j_modoki/articles/panasonic-aircon-echonet-lite","source":"Zenn","published_at":"2027-01-02 09:51","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"公式APIが拒否されたエアコンをECHONET Liteで操作するPython実装","summary":"公式API経由の操作が拒否されたパナソニック製エアコンを、ECHONET Liteプロトコルを用いてRaspberry Piから直接操作する手法を解説。標準ライブラリのみで実装可能であり、クラウド依存を排除できる。\n\n送信元ポートの固定（3610番）や、外気温の古い値への対処、命令後の状態確認など、実機特有の挙動に対する回避策を提示。自動化におけるドライランの重要性や、メーカーアプリとの競合回避策など、実践的な知見をまとめている。","importance":5},{"title":"Android/Mac/Linux上でWindowsが動く「PocketNT」のインストール方法(2027/1/1更新 Mac版/Linux版のインストール方法追記)","url":"https://nisimura.org/pocket_nt/","source":"Hatena","published_at":"2026-12-29 14:27","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Android/Mac/LinuxでWindowsを動かす「PocketNT」","summary":"AndroidやMac、Linux上でARM版Windowsを動作させるオープンソースプロジェクト「PocketNT」のインストール方法と現状が解説されています。仮想マシンではなく、Android上で直接動作するため高速な実行が可能です。\n\nx64/x86アプリにも対応しており、急速なアップデートにより動作ソフトが増加しています。ただし、実験的なプロジェクトであり、セキュリティリスクやライセンス上の懸念があるため、メイン環境での利用は推奨されません。あくまで技術的なロマンや試作環境としての活用が想定されています。","importance":7},{"title":"「C#がWindowsアプリ開発を衰退させた」Microsoft元幹部がWin32への回帰を提言 | ソフトアンテナ","url":"https://softantenna.com/blog/microsoft-exec-win32-csharp-windows-apps/","source":"Hatena","published_at":"2027-01-01 23:48","genre":"web","genre_label":"Web開発・言語","headline":"Microsoft元幹部がC#によるWindowsアプリ開発の衰退を指摘","summary":"Microsoftの元幹部David Sobeski氏が、Windowsアプリ開発の衰退はC#や新しいフレームワークの乱立が原因であると主張しました。同氏は、Win32 APIこそがWindowsの基盤であり、AIコーディングエージェントが普及した現代において、再びWin32へ回帰すべきだと提言しています。\n\nC#や.NETは開発効率の面で利点がある一方、次々と新しい技術が導入されたことで開発者が混乱した側面も否定できません。AIが複雑なコードを自動生成できるようになった今、Win32の「コード記述量が多い」という弱点が克服され、その軽快さと基本機能への直接アクセスが再評価されるべきという視点は、開発のあり方に一石を投じています。","importance":6},{"title":"誰でも機械学習モデルを最適化できる「Kiri」CLIとランタイムを公開します","url":"https://zenn.dev/yieldspace/articles/b8edf85f257309","source":"Hatena","published_at":"2027-01-01 21:24","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"機械学習モデルを最適化するCLIツール「Kiri」公開","summary":"機械学習モデルのメモリ使用量を削減し、推論を高速化するOptimizer「Kiri」と専用ランタイム「kiri-runtime」が公開されました。量子化だけでなく、構造削減やグラフ最適化を組み合わせることで、モデルサイズと実行メモリの両方を効率的に削減します。\n\n従来の量子化ツールと異なり、実行時のメモリレイアウトまで事前確定させることで、動的アロケーションを排除している点が特徴です。蒸留なしで数分で最適化を試行できるため、開発サイクルを高速化し、AIエージェントが自律的にモデルを最適化する用途にも適しています。","importance":8},{"title":"サーバが侵害されても「誰が何を承認したか」を偽れない記録は作れるか","url":"https://zenn.dev/task4233/articles/approval-record-tamper-resistance","source":"Zenn","published_at":"2027-01-01 07:05","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"サーバー侵害時でも「承認の正当性」を証明する監査ログの設計","summary":"サーバーが攻撃者に完全に侵害された状況下でも、誰が何を承認したかを偽造不可能な形で記録する方法についての考察です。単なるイミュータブルなストレージへのログ保存では、記録の偽造を防げないという課題があります。\n\n解決策として、利用者のパスキー秘密鍵を用いた「操作の署名」を監査ログに含める手法が提案されています。これにより、サーバーが侵害されても署名自体は偽造できず、後から第三者が承認の正当性を検証可能になります。ブロックチェーン技術などで培われた署名検証の知見を、一般的なWebサービスに応用するアプローチです。","importance":8},{"title":"Frappe Gantt 1.2 を製品に組み込んで踏んだ落とし穴まとめ","url":"https://zenn.dev/sakimiterra/articles/8dd46180b7b4b7","source":"Zenn","published_at":"2027-01-02 10:00","genre":"web","genre_label":"Web開発・言語","headline":"Frappe Gantt 1.2を製品に組み込む際に直面した8つの落とし穴","summary":"工程管理ツールにFrappe Ganttを採用した際に遭遇した技術的な課題と対策をまとめた。XSS対策としてのエスケープ処理、オブジェクトの書き換え問題、update_task APIの不具合など、実運用で踏みやすい罠を網羅している。\n\n特に、描画アニメーションによる誤クリックや、日付の扱いにおけるタイムゾーンのズレなど、ライブラリの内部仕様に起因する問題への対処法を提示。ソースコードを同梱して改修する運用方針の有用性を説く。","importance":4},{"title":"41.7 KB の SKILL.md を目次と手順カードに分け、規則を鍵で引かせる","url":"https://zenn.dev/sagasa/articles/ai-agent-skill-cards-lookup-index","source":"Zenn","published_at":"2027-01-02 08:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"巨大化したSKILL.mdを分割し、鍵検索で規則を引く設計手法","summary":"AIエージェントの作業手順書（SKILL.md）が肥大化し、後半の例外処理が不安定になる問題を解決するための設計見直し事例。手順書を分割し、必要な規則だけを効率的に参照させる仕組みを構築した。\n\n入口となる目次と、サイズ制限を設けた手順カード、そして鍵による検索コマンド（lookup）を組み合わせた3層設計を採用。CIによる機械的な整合性チェックも導入し、長期作業でもエージェントが正確に手順を読み取れる環境を整えた。","importance":7},{"title":"[藤岡雅宣の「モバイル技術百景」] スマホへの詐欺電話はなぜ防げない？　番号偽装やSIM悪用の6経路とiPhone／Android別対策を解説","url":"https://k-tai.watch.impress.co.jp/docs/column/fujioka/2168593.html","source":"Hatena","published_at":"2026-12-31 18:57","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"特殊詐欺の国際電話番号偽装とネットワークの仕組みを解説","summary":"特殊詐欺の多くで使われる「＋」で始まる国際電話番号の仕組みと、なぜ防ぐのが困難なのかをネットワーク技術の観点から解説しています。電話の発信者番号は発信側のネットワークが書き込む仕組みであり、事業者間の信頼関係に依存しているため、着信側で偽装を完全に検知するのは困難です。\n\n犯行グループは海外のVoIPインフラを悪用し、日本の通信規制を回避しています。被害者が一度信じるとLINE等のアプリへ誘導されるため、通信事業者が関与できるのは最初の着信のみという限界があります。技術的な対策だけでなく、詐欺の構造を理解し、ビデオ通話への誘導を警戒する意識が重要です。","importance":7},{"title":"【謎】 シェイクスピアの作品、なぜかAmazonのベストセラーに入り始める : ゴールデンタイムズ","url":"https://goldennews.blog.jp/archives/52312043.html","source":"Hatena","published_at":"2027-01-02 08:21","genre":"web","genre_label":"Web開発・言語","headline":"1 ：ななしさん ：27/01/01(金) 19:59:51 ID:0uwmPWHM 君、なぜ私の本が売れているんだ？","summary":"1 ：ななしさん ：27/01/01(金) 19:59:51 ID:0uwmPWHM 君、なぜ私の本が売れているんだ？初めからシェイクスピアが原典だゾ 0 goldennews が しました 12. 金ぴか名無しさん 2027年01月01日 21:29 >>10 シェイクスピアの時点で第六次創作だゾ 0 goldennews が しました 41. 金ぴか名無しさん 2027年01月01日 22:16 >>12 何次創作調査隊！","importance":5},{"title":"2.5億本の論文の集計から予測まで、Microsoft Fabric 一本でやってみた","url":"https://zenn.dev/chomusuke67/articles/1b41fb21875b00","source":"Zenn","published_at":"2027-01-02 06:09","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Microsoft Fabricで2.5億本の論文を分析し研究テーマを予測","summary":"Microsoft Fabricを活用し、約2.5億本の論文データから分野の組み合わせを分析し、新しい研究テーマの誕生を予測したプロジェクト。論文のキーワード変化を追跡し、分野間の融合を数値化した。\n\nOpenAlexのデータセットを用い、ロジスティック回帰でテーマ誕生の可能性を算出。Fabricによるデータ抽出から予測までの一貫したパイプライン構築により、特定の分野の組み合わせから未来のトレンドを予測する手法を実証した。","importance":7},{"title":"詳解 筑波大学学園祭を支えた生配信インフラの全貌","url":"https://zenn.dev/sohosai/articles/9701b483ebd0e0","source":"Zenn","published_at":"2026-12-31 17:38","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"筑波大学学園祭を支えた最大200Gbpsの生配信インフラ","summary":"筑波大学の学園祭「雙峰祭」において、10人体制のチームが構築した生配信インフラの全貌が公開されました。3つのステージを同時に生配信するため、学内光ファイバーを活用した最大200Gbpsのネットワークを構築しています。\n\nDanteによるリモートミキシングや、自作の映像配信CDN「Edamame」の導入など、学生レベルを超えた高度な技術が投入されています。特に2.5kmに及ぶ光ファイバー敷設や、100G-CWDM4トランシーバを用いた伝送など、大規模イベントを支えるインフラ構築の知見が詳細にまとめられています。","importance":6},{"title":"同じ依頼でトップページを6通り作らせた：デザイン系スキル5本で変わった画面と費用","url":"https://zenn.dev/kamatec/articles/caf7c14d7b85c8","source":"Zenn","published_at":"2027-01-02 08:06","genre":"web","genre_label":"Web開発・言語","headline":"デザイン系スキル5種で比較する、AIによるWebページ生成の差異","summary":"勤怠管理サービスのトップページ作成をAIに依頼し、5種類のデザイン系スキルを適用して生成結果を比較した実験。スキルなしと比較して、レイアウトや情報の優先順位がどのように変化するかを検証している。\n\n各スキルによって、カレンダーや棒グラフなど、最初の画面に配置される要素が大きく異なることが判明。生成コストや秒数、デザインの質を比較し、AIエージェントにデザインを任せる際の特性と限界を明らかにしている。","importance":5},{"title":"法律用語向けに Qwen3-ASR を追加学習した 2 か月の全記録：合成音声 6 万本、聞き取りの崩れ、重みの混ぜ合わせ、TTS の誤読","url":"https://zenn.dev/toridelaw/articles/qwen3-asr-legal-finetune-record","source":"Zenn","published_at":"2027-01-02 00:09","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"法律用語特化型音声認識モデル「Qwen3-ASR」の追加学習記録","summary":"法律事務所での業務効率化を目指し、汎用音声認識モデル「Qwen3-ASR」を法律用語向けに追加学習させた2ヶ月間の全記録です。合成音声を用いた学習データの作成から、一般用語の聞き取り精度低下を防ぐための重み調整まで、試行錯誤の過程が詳細に記されています。\n\n結論として、合成音声のみでの学習は一般会話の認識率を低下させるため、学習前のモデルと重みを混ぜ合わせる手法が有効でした。また、学習データの質がモデルの出力に直結するため、漢字の読み誤りを防ぐ工夫や、乱数による揺らぎの考慮が重要であると示唆されています。","importance":7},{"title":"人に見せるREADMEをもっとリッチにしよう","url":"https://zenn.dev/9me/articles/a56f10b524878f","source":"Hatena","published_at":"2027-01-01 19:33","genre":"web","genre_label":"Web開発・言語","headline":"SVGを活用してREADMEをリッチに表現する手法","summary":"GitHubのREADMEを単なるテキストではなく、SVG画像を活用して視覚的にリッチにする手法が紹介されています。見出しや目次、アニメーションをSVGで作成することで、どの画面幅でも美しく表示でき、プロダクトの世界観をより強く伝えることが可能です。\n\nSVGはベクター形式のため拡大しても画質が落ちず、テキストで記述できるためAIによる生成・編集とも相性が良いのが利点です。レスポンシブ対応やダークモードへの切り替えも可能であり、READMEを「読む体験」としてデザインする新しいアプローチとして注目されます。","importance":5},{"title":"宇宙際タイヒミューラー理論の形式化とAIの性能の限界への挑戦 - 新一の「心の一票」：楽天ブログ","url":"https://plaza.rakuten.co.jp/shinichi0329/diary/202701010001/","source":"Hatena","published_at":"2027-01-01 23:16","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"宇宙際タイヒミューラー理論の形式化とAI活用の限界","summary":"定理証明支援系Leanを用いた宇宙際タイヒミューラー理論の形式化において、AI活用が直面する構造的な課題が報告されました。AIに理論を理解させるためには、人間が膨大な解説資料を作成する必要があり、これが「鶏と卵」の問題となって形式化のボトルネックになっています。\n\nAIは高度なコード生成能力を持つものの、理論の深い論理構造を自律的に把握するには至っていません。特に「species/mutations」のような概念の定式化において、人間の数学者が持つ深い理解とAIの補助的な役割の乖離が浮き彫りとなりました。AIを真に活用するには、単なる翻訳ではなく、理論の論理構造をAIが理解可能な形式で提示する高度な設計が不可欠です。","importance":7},{"title":"将棋アプリを作りたい #43 - Hooksの集約を依存で吸収する","url":"https://zenn.dev/fujishu/articles/6b0e796a0cd67d","source":"Zenn","published_at":"2027-01-01 16:39","genre":"web","genre_label":"Web開発・言語","headline":"React Hooksの集約と依存関係の設計指針","summary":"React Hooksを無理に集約しようとすると、useMemo内での呼び出しエラーや無限レンダリングなどの問題が発生しやすいことが指摘されています。Hooksはなるべく束ねず、コンポーネント設計と合わせて適切に管理すべきという結論に至っています。\n\nWebSocketイベント登録など、どうしても機能群をまとめたい場合は、Hookで配るのではなく、型定義されたオブジェクトとして渡す手法が推奨されています。使う側で組み立てることで、依存関係が明確になり、保守性の高いコードを実現できます。","importance":5}]};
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
