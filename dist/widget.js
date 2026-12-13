// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-13 10:54:46 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"Android CLIの隠し機能apksimで、エミュレータなしにAPKを動かしてCIでUIテストを回す","url":"https://zenn.dev/syarihu/articles/bbfb782fef0ebc","source":"Zenn","published_at":"2026-12-13 07:47","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Android CLIの隠し機能apksimによる高速UIテスト実行","summary":"Android CLIに含まれる実験的な機能「apksim」を利用し、エミュレータやVMを起動せずにMac/Linux上でAPKを直接実行する手法を紹介。従来のシステムイメージ起動を待つ方式に比べ、UIテストの準備から終了までの時間を大幅に短縮できる点が特徴です。\n\napksimはAndroid 17のフレームワークをローカルで動かす仕組みで、adb経由で端末として認識させることが可能です。CI環境でのテスト実行時間を劇的に短縮できる可能性があり、AGP 9.5.3環境での動作確認結果や、公式には案内されていない隠し機能である点、今後の仕様変更の可能性についても言及されています。","importance":9},{"title":"公開データを MCP （FastMCP）で取得し、Claude Codeで可視化・分析（Data プラグイン）","url":"https://zenn.dev/miyazawa/articles/e2045d430e3e3f","source":"Zenn","published_at":"2026-12-13 10:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"FastMCPとClaude Codeを活用した公開データの取得・可視化手法","summary":"外部データの活用ニーズが高まる中、Pythonフレームワーク「FastMCP」を用いて公開APIを呼び出すMCPサーバーを構築し、Claude Codeでデータを可視化・分析する手法を解説。複数のMCPサーバーを単一のHTTPポートに統合する実装や、APIキーの安全な管理方法、統計データやXBRLデータの取得における具体的な絞り込みロジックが紹介されています。\n\nFastMCPはデコレーターベースでツール定義が可能なため、少ないコード量で効率的なサーバー構築が可能です。本記事では、日本銀行APIやe-Stat、EDINET APIを例に、Claude Codeを介してデータ取得からグラフ化までを自動化する実践的なワークフローが示されています。","importance":8},{"title":"生成AI学習に本使うなら「定価の30倍」　韓国出版界が権利保護へ：朝日新聞","url":"https://www.asahi.com/articles/ASVDD0DJ1VDDUHBI02RM.html","source":"Hatena","published_at":"2026-12-13 00:19","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"韓国出版業界がAI学習利用に対し定価の30倍の対価を要求","summary":"生成AIの学習に著作物を利用する企業に対し、著者や出版社が正当な対価を得る仕組みとして、韓国の大韓出版文化協会が専用の仲介サイトを開設。AI企業はサイトを通じて利用許諾を得て、出版社と価格交渉を行うモデルを構築しています。\n\n価格の目安として「定価の最低30倍」が提示されており、AI産業の発展に伴う著作物の無断利用や安価な取引に対する業界の危機感が背景にあります。欧米での訴訟や日本での動向も含め、AIと著作権をめぐる世界的な議論が加速する中、権利保護に向けた具体的な取り組みとして注目されます。","importance":9},{"title":"AI に短く読みやすい日本語を書かせるための指示","url":"https://zenn.dev/moshjp/articles/b1f28ceda6ca48","source":"Zenn","published_at":"2026-12-12 23:33","genre":"other","genre_label":"総合・その他IT","headline":"AIに短く読みやすい日本語を書かせるための指示設定","summary":"AI（Claude Code等）が生成する日本語の「読みづらさ」を解消するため、航空業界の技術文書規格「ASD-STE100」を参考に、簡潔で誤解のない文章を書かせるための指示設定を紹介。1文に1つのことだけを書く、略語を避ける、矢印や入れ子を禁止するなどのルールをCLAUDE.md等に組み込む手法を解説しています。\n\nAIの癖を抑えるだけでなく、Slackでの質問の書き方や、母語の影響を減らすための工夫も網羅。日本語が母語ではないユーザーにも応用可能な実践的なガイドとなっており、AIとの協働におけるドキュメント品質向上に役立つ内容です。","importance":7},{"title":"セコムトラストシステムズの電子証明書発行に不備、約14万3,000件が失効対象に 国立情報学研究所（NII）が緊急再発行を要請、大学・病院・企業のシステム停止に警戒|セキュリティニュースのセキュリティ対策Lab","url":"https://rocket-boys.co.jp/security-measures-lab/secom-nii-upki-certificate-serial-number-ation-20261212/","source":"Hatena","published_at":"2026-12-12 19:07","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"セコムトラストシステムズの証明書発行不備、14万件が失効対象に","summary":"セコムトラストシステムズが運用する認証局において、電子証明書のシリアル番号生成に予測可能な不備があったことが判明しました。これにより、約14万3,000件のTLSサーバー証明書およびS/MIME証明書が失効対象となり、国立情報学研究所（NII）などが緊急の再発行と入れ替えを要請しています。\n\n秘密鍵の漏洩ではないものの、放置するとWebサイト接続やAPI連携、メール署名検証などに支障が出る恐れがあります。対象機関は12月19日までの失効完了に向け、早急な証明書の棚卸しと再発行、環境への配備が必要です。今回の事案は、電子証明書の管理体制を見直す重要な契機となっています。","importance":9},{"title":"Snowflake App Runtimeでアプリを作る時のつまずきポイント","url":"https://zenn.dev/finatext/articles/snowflake-app-runtime-pit-traps","source":"Zenn","published_at":"2026-12-13 09:45","genre":"web","genre_label":"Web開発・言語","headline":"Snowflake App Runtime開発における注意点と回避策","summary":"Snowflake上でWebアプリを直接実行できる「Snowflake App Runtime」を用いた開発において、公式ドキュメントには記載のない挙動や、Serverlessコンピュートへの移行時に直面する課題と回避策を整理。特にファイルのダウンロード機能やNext.jsのServer Action利用時に発生しやすいトラブルが解説されています。\n\n署名付きURLの取り扱いやプロシージャの権限設定、Serverless環境特有のトークン渡しなど、実務でつまずきやすいポイントを網羅。マネージドコンピュートとServerlessコンピュートの違いや、デプロイ時の挙動についても言及されており、これからApp Runtimeでアプリ開発を行うエンジニアにとって有益な知見となっています。","importance":7},{"title":"Macのメンテナンスツールを CleanMyMac から Mole へ乗り換えた","url":"https://zenn.dev/t_kitamura/articles/d4c770661c2dc0","source":"Hatena","published_at":"2026-12-12 21:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"MacメンテナンスツールをCleanMyMacからMole CLIへ移行","summary":"MacのメンテナンスツールをCleanMyMacから無料のCLIツール「Mole」へ乗り換えた体験談。不要データの削除や容量可視化、アプリのアンインストールといった機能をmoコマンド1つで実行できる利便性を紹介しています。\n\nAIエージェント関連のキャッシュ削除における安全性や、プロジェクト内のビルド成果物を整理するpurge機能など、開発者向けの機能が充実している点が特徴。AIを活用してツールのソースコードを解析し、保護対象を確認する手法など、現代的な開発環境におけるメンテナンスの効率化についても触れられています。","importance":6},{"title":"劣モジュラ最適化の紹介！","url":"https://zenn.dev/jiro3141/articles/ecbaf9e25efb51","source":"Zenn","published_at":"2026-12-12 18:58","genre":"other","genre_label":"総合・その他IT","headline":"組合せ最適化の鍵「劣モジュラ関数」の性質と応用","summary":"「限界利得の減少性」という性質を持つ「劣モジュラ関数」について、その数学的定義と最適化手法が解説されています。フルーツの満足度やWi-Fiルーターの設置場所最適化など、身近な問題が劣モジュラ性で説明できる点が特徴です。\n\n劣モジュラ関数の最大化は一般にNP困難ですが、近似アルゴリズムを用いることで実用的な解を得ることが可能です。一方で、最小化問題は多項式時間で厳密解を求められるという驚くべき性質を持っています。数学的な背景から具体的なアルゴリズムまでを網羅し、組合せ最適化の面白さを伝える入門記事となっています。","importance":5},{"title":"dbt_context_engineering の挙動を Redshift + Bedrock で確かめる","url":"https://zenn.dev/junoha/articles/7bde3827a39f63","source":"Zenn","published_at":"2026-12-13 02:41","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"dbt_context_engineeringによるAI向けコンテキスト構築の実践","summary":"AIエージェントが利用するコンテキストをdbtモデルとして管理するパッケージ「dbt_context_engineering」のRedshift環境での検証記事。チャンク分割や埋め込み、検索、評価といったRAGに必要な要素をdbtのDAG上で一元管理する手法を解説しています。\n\nRedshiftとBedrockを連携させ、SQLベースでAI推論を実行する具体的な実装方法を提示。営業通話の書き起こしデータを例に、プロンプト管理やコスト管理をdbtのテスト機能と組み合わせることで、AIの根拠を明確にする「コンテキストエンジニアリング」の重要性を説いています。","importance":8},{"title":"Formal Methods Theater","url":"https://buttondown.com/hillelwayne/archive/formal-methods-theater/","source":"Hatena","published_at":"2026-12-12 19:18","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"形式手法の形骸化「Formal Methods Theater」への警鐘","summary":"AIの普及により形式手法（Formal Methods）が注目される一方、本質的な安全性向上を伴わない「形式手法シアター（Formal Methods Theater）」が増加していると指摘されています。これは、セキュリティシアターと同様に、パフォーマンスとしての検証に終始し、実際にはソフトウェアの安全性を高めていない状態を指します。\n\n著者は、AIに丸投げして仕様を理解しないまま証明を行うことや、単なるユニットテストを形式手法で包み隠す行為を批判しています。形式手法はあくまで仕様と実装の整合性を確認するツールであり、何が「正しい」のかを人間が定義し、リスクを評価する姿勢こそが重要であると説いています。","importance":7},{"title":"【重要】証明書の失効と再発行のお願い（シリアル番号生成の不備について） | UPKI電子証明書発行サービス","url":"https://certs.nii.ac.jp/news/20261212","source":"Hatena","published_at":"2026-12-12 12:14","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"UPKI電子証明書のシリアル番号不備による失効と再発行の緊急対応","summary":"セコムトラストシステムズが運用するUPKI電子証明書発行サービスにおいて、シリアル番号生成の不備が判明し、対象証明書の失効が決定した。利用機関は直ちに再発行と入れ替え作業に着手する必要がある。\n\n秘密鍵の漏えいではないものの、業界基準への適合性から失効が避けられない事態となった。対象の確認方法や、期限内の入れ替えが困難な場合の相談窓口が案内されており、該当するサーバー管理者は早急な対応が求められる。","importance":9},{"title":"証明木から証明項を構築する","url":"https://zenn.dev/rustacean42/articles/proof-trees-and-tactics","source":"Zenn","published_at":"2026-12-12 16:03","genre":"other","genre_label":"総合・その他IT","headline":"定理証明支援系における証明木から証明項への構築手法","summary":"LeanやRocqなどの定理証明支援系において、tacticによる証明から証明項を構築する仕組みを解説した記事です。人間が直接証明項を書くのは困難ですが、証明木を介することで機械的に構築できることを示しています。\n\n自然演繹の体系を用い、含意の導入規則と除去規則をベースに、命題から証明木を構築し、それを証明項へと変換するプロセスをステップバイステップで説明しています。カリー・ハワード対応の理解を深めたいエンジニアや、定理証明に興味がある層にとって、理論と実装の橋渡しとなる内容です。","importance":5},{"title":"Go 製 Web フレームワーク Laravel Go を試してみた","url":"https://azukiazusa.dev/blog/try-laravel-go","source":"Hatena","published_at":"2026-12-12 22:51","genre":"web","genre_label":"Web開発・言語","headline":"Go製フルスタックフレームワーク「Laravel Go」の概要と試用","summary":"Laravelチームが公開したGo製の公式フルスタックWebフレームワーク「Laravel Go」のパブリックベータ版を試用したレポート。Go標準のnet/httpをベースに、Laravelの規約を統合した設計が特徴で、ORMやマイグレーション、Inertia.jsなどを標準装備しています。\n\nPHP版やRust版との違いとして、Goの構文を活かした型安全なリクエストバリデーションや、コンパイル時チェックを重視した設計に言及。AIコーディングエージェントがコードを書く時代を見据え、高速なコンパイルと人間・エージェント双方にとって読みやすい構文のバランスを追求したフレームワークとして注目されています。","importance":8},{"title":"ObsidianのMarkdown書式をルール通りに自動整形するプラグイン「Linter」","url":"https://goryugo.com/20261211/obsidian-linter/","source":"Hatena","published_at":"2026-12-12 16:08","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ObsidianのMarkdownを自動整形するプラグイン「Linter」","summary":"Obsidianのコミュニティプラグイン「Linter」は、設定したルールに基づいてMarkdownノートの書式を自動整形するツールです。YAMLフロントマターの整理、見出し前後の空行調整、箇条書き記号の統一、日本語と英数字間のスペース挿入などを一括で行えます。\n\n執筆時は内容に集中し、整形はLinterに任せるというワークフローを構築することで、ノートの品質と見た目を均一に保てます。Templaterとの使い分けや、自動実行の設定方法も解説されており、Obsidianを知識管理ツールとして活用するユーザーにとって必須級のプラグインと言えます。","importance":6},{"title":"TabPFN-4はGBDTを超えるか","url":"https://zenn.dev/meu/articles/ce435d8112e997","source":"Zenn","published_at":"2026-12-12 23:59","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"表形式基盤モデルTabPFN-4の性能とGBDTとの比較検証","summary":"Prior Labsが公開した表形式データの基盤モデル「TabPFN-4」を、日本株の値幅予測や公開ベンチマークでLightGBMと比較検証。学習データが少ない場合や、列間の関係性が重要なデータセットにおいて、TabPFN-4がチューニング済みのGBDTを上回る精度を示すことが確認されました。\n\nTabPFNはメタ学習により「表形式データの解き方」を事前学習しており、ハイパーパラメータチューニングなしで即座に推論可能な点が強みです。2027年にはオープンウェイトでの公開も予定されており、小規模データセットでの活用やアンサンブル学習の選択肢として期待されています。","importance":8},{"title":"生成AIを使ってちゃんとテックブログを書く","url":"https://zenn.dev/levtech/articles/how-to-write-zenn-at-2026-11","source":"Zenn","published_at":"2026-12-10 12:00","genre":"other","genre_label":"総合・その他IT","headline":"生成AIを活用したテックブログ執筆術：企画から構成までの効率化","summary":"生成AIをテックブログ執筆の各工程に組み込み、効率的かつ質の高い記事を書くための手法を解説しています。特に企画・調査・構成の「前半3工程」におけるAIの活用法に焦点を当てています。\n\nAIを単なる文章生成ツールとしてではなく、議論の整理やパンチラインの明確化を行うパートナーとして活用することで、執筆の質を向上させています。自身の思考を言語化し、AIで代替可能な作業を切り出すプロセスが重要です。","importance":6},{"title":"全員がプロダクトエンジニア。でも割合は人それぞれかなぁ - Mitsuyuki.Shiiba","url":"https://bufferings.hatenablog.com/entry/2026/12/12/120534","source":"Hatena","published_at":"2026-12-12 14:05","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"プロダクトエンジニアの役割と専門性の深め方","summary":"生成AIの普及により「プロダクトエンジニア」という働き方が注目されていますが、全員が同じように横に広がる必要はないという視点を提示しています。専門外の領域に手を出す「横の広がり」と、自身の得意領域を深める「縦の広がり」のバランスは人それぞれで良いと説いています。\n\n専門性を持った人が縦に深めることで、AIを活用した仕組み（ハーネス）が整備され、結果として他のメンバーが横に活動しやすくなるという好循環が重要です。職能の垣根が低くなった今こそ、全員が同じ人材像を目指すのではなく、個々の強みに合わせて役割を柔軟に変化させることが、より良いプロダクト開発につながると結論づけています。","importance":7},{"title":"Terraform 実行環境を HCP Terraform から S3 + GitHub Actions に移行したときのメモ","url":"https://zenn.dev/kushi/articles/hcp-to-s3-actions","source":"Zenn","published_at":"2026-12-12 21:59","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"HCP TerraformからS3+GitHub Actionsへの移行メモ","summary":"HCP Terraformのサービス停止に伴い、インフラ管理環境をAmazon S3 + GitHub Actionsへ緊急避難させた際の移行記録。OpenTofuへの乗り換えや、actions.lockの導入、OIDCを用いたセキュアな権限管理など、実用的な構成変更の手順がまとめられています。\n\nTerraformのstate管理をS3に移行し、GitHub Actionsでplan/applyを自動化するワークフローを構築。趣味のインフラ管理において、コストを抑えつつ堅牢な環境を維持するための知見が共有されており、HCP Terraform依存からの脱却を検討するエンジニアにとって参考になる内容です。","importance":8},{"title":"runtime/secretはいかにして秘密情報を消し去るか","url":"https://zenn.dev/koya_iwamura/articles/d9ac5f365140ef","source":"Zenn","published_at":"2026-12-12 18:11","genre":"web","genre_label":"Web開発・言語","headline":"Go 1.26で実験導入されたメモリ上の秘密情報消去「runtime/secret」","summary":"Go 1.26で実験的に追加された「runtime/secret」パッケージは、メモリ上に残る暗号鍵などの秘密情報を安全に消去し、前方秘匿性を確保するための仕組みです。従来のGoでは、ライブラリ内部のコピーやスタック、レジスタに秘密情報が残留しやすく、完全な消去が困難でした。\n\n本パッケージは、secret.Do関数を用いて実行中のgoroutineを「secret mode」にし、計算終了後にスタックやレジスタをランタイム側で自動的に消去します。WireGuardの作者であるJason A. Donenfeld氏が提案したこの機能は、安全な暗号実装を求めるGoエンジニアにとって待望の解決策となります。","importance":7},{"title":"【悲報】歴代再生数1位がINMU KING解説になりました","url":"https://www.youtube.com/watch?v=VxkUKHoAsIc","source":"Hatena","published_at":"2026-12-12 22:16","genre":"other","genre_label":"総合・その他IT","headline":"YouTubeチャンネルの再生数ランキングに関する報告","summary":"YouTubeチャンネルの歴代再生数1位が「INMU KING」の解説動画になったという報告。チャンネル登録やSNSリンクの紹介が含まれています。","importance":1},{"title":"ダムフォン「INFOBAR ZERO」の予約が好調　誰が何を目的に買うのか？","url":"https://www.itmedia.co.jp/mobile/articles/2612/12/news013.html","source":"Hatena","published_at":"2026-12-12 13:25","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"予約好調のダムフォン「INFOBAR ZERO」が示すデジタルデトックス需要","summary":"KDDIが発売するインターネット機能非搭載の「INFOBAR ZERO」が、予想を上回る予約を集めている。通話とSMSに特化したこの端末は、デジタルデトックスやサブ機としての需要、あるいはデザイン性によるコレクター需要が背景にあると推測される。\n\nスマートフォンの高機能化・価格高騰が進む中で、あえて機能を絞った端末への注目が高まっており、ユーザーのモバイル利用に対する価値観の多様化が浮き彫りになっている。","importance":6},{"title":"Claudeにメール送信を任せる前に。Amazon Bedrockで作るツール権限と承認フロー","url":"https://zenn.dev/kawam_aki/articles/106d35c598ba57","source":"Zenn","published_at":"2026-12-12 19:08","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Amazon BedrockでClaudeのメール送信を安全に制御する承認フロー","summary":"Amazon BedrockのConverse APIを利用し、Claudeが生成したメール下書きを安全に送信するための承認フロー構築手法が解説されています。Guardrailsだけではツール引数（toolUse.input）の評価が不十分であるという課題に対し、アプリ側で「関門」を設けるアプローチを提案しています。\n\n具体的には、ツール呼び出しの範囲制限、承認者の権限管理、送信直前の条件チェックという3段階の関門を実装しています。特に、送信ツールをClaudeに直接渡さず、アプリ側で承認を介在させることで、LLMの過剰な権限（Excessive Agency）を防ぎ、安全なエージェント運用を実現する実践的な構成となっています。","importance":8},{"title":"電気工事士に逃げたエンジニアの末路","url":"https://anond.hatelabo.jp/20261212230235","source":"Hatena","published_at":"2026-12-12 23:10","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"エンジニアから電気工事士へ転身した35歳のリアルな体験談","summary":"Web系エンジニアから電気工事士へ転身した35歳の筆者が、業界の過酷な労働環境や身体的負担、資格取得後の現実を綴った体験談。AIに仕事を奪われる不安から現場仕事を選んだものの、移動時間の未払い、劣悪な労働環境、腰痛による離職という厳しい現実が描かれています。\n\n「人手不足の業界」にはそれなりの理由があることや、デスクワークで培ったスキルと現場仕事のギャップを強調。資格はあくまで入り口であり、会社選びの重要性を説いています。エンジニアのキャリアチェンジを検討する層に対し、冷静な判断を促す警鐘的な内容です。","importance":6},{"title":"当社サイトへの不正アクセスによるお客様情報流出のお詫びとお知らせ（最終報）｜ソースネクスト","url":"https://www.sourcenext.com/support/i/2026/1211_info/","source":"Hatena","published_at":"2026-12-12 19:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ソースネクスト不正アクセス最終報、約2,252万件の個人情報流出","summary":"ソースネクストは、サイトへの不正アクセスによる個人情報流出に関する最終報告を公開しました。調査の結果、2026年10月9日から11日までの期間に、約2,252万件のソースネクストIDに関連する情報が流出したことが確定しました。\n\n流出した情報にはメールアドレス、パスワード、氏名、住所などが含まれます。パスワードは暗号化されていましたが、不正プログラムにより判読可能な状態で取得されました。なお、クレジットカード情報は対象システムに保存されておらず流出は免れています。同社は既にパスワードを無効化しており、再発防止策としてセキュリティ体制の強化を進めています。","importance":8},{"title":"Slackワークフロー × GASでメーリングリストの作成・追加を自動化した話","url":"https://zenn.dev/walnut_963/articles/cf47d3b64992ff","source":"Zenn","published_at":"2026-12-12 13:00","genre":"web","genre_label":"Web開発・言語","headline":"SlackワークフローとGASでメーリングリスト管理を自動化する仕組み","summary":"情シス業務におけるメーリングリスト作成・追加依頼を、SlackワークフローとGoogle Apps Script（GAS）を用いて自動化した事例。従来の手動フローを廃し、承認プロセスを組み込むことで効率化とミス防止を実現した。\n\nGASでスプレッドシートを定期監視し、正規表現によるメールアドレス抽出やエラー時の再試行処理を実装。Botを介さず直接APIを叩く構成にすることで、依頼者と管理者の双方にとって分かりやすく、かつ堅牢な運用フローを構築している。","importance":7},{"title":"I turned old phones into a distributed NAS and gained 2TB of local storage","url":"https://www.makeuseof.com/use-old-android-phones-as-distributed-nas/","source":"Hatena","published_at":"2026-12-12 13:48","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"古いAndroidスマホを再利用して2TBのローカルNASを構築する手法","summary":"古いAndroid端末を24時間稼働のNASとして活用する実践的な手法を紹介。MiXplorerなどのアプリを活用し、SDカードや外付けストレージを組み合わせることで、低コストで家庭内ネットワークにファイル共有環境を構築できる。\n\nスマホは常時接続が可能でストレージも備えているため、メディアサーバーやバックアップ用途に適している。充電ポートの確保や転送速度の課題はあるものの、余った端末を有効活用する手段として非常に合理的である。","importance":5},{"title":"Introducing Clef 2: our most accurate decision model, now on Workers AI","url":"https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/","source":"Hatena","published_at":"2026-12-12 15:56","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Cloudflare、意思決定モデル「Clef 2」をWorkers AIで公開","summary":"Cloudflareは、文章生成を行わず判断に特化した意思決定モデルの第2世代「Clef 2」をWorkers AIで公開しました。Qwen4をベースにしたMoE型モデルで、分類、推論、ツール呼び出しの精度が大幅に向上しています。\n\n初代Clefと比較して、長い入力に対する処理速度が最大2.7倍高速化し、画像入力も最大32枚まで対応しました。Apache 2.0ライセンスでオープンウェイトとして公開されており、商用利用も可能です。生成AIとは異なる「判断」に特化したモデルとして、業務システムの自動化やAIエージェントの意思決定エンジンとしての活用が期待されます。","importance":8},{"title":"Claudeにコードではなく、自分をレビューさせてみた","url":"https://zenn.dev/levtech/articles/67556da089f65f","source":"Zenn","published_at":"2026-12-11 12:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"Claude Codeで自己レビュー：判断の記録と答え合わせによる行動改善","summary":"Claude Codeを活用し、自身の判断を記録・レビューする仕組みを構築した事例です。判断の「予想」を記録し、後から答え合わせを行うことで、自身の行動の癖や見積もりの甘さを可視化しました。\n\nタスク管理ツールと連携したジャーナル記録により、記憶に頼らない振り返りが可能となり、リリース遅延などの課題解決に寄与しています。AIを単なるコーディング支援ではなく、自己成長のためのコーチとして活用する手法です。","importance":7},{"title":"GMO系レンタルサーバーで情報漏えい　メール本文も流出、パスワード変更呼びかけ","url":"https://japan.cnet.com/article/35256247/","source":"Hatena","published_at":"2026-12-12 09:11","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"GMO系レンタルサーバーでの不正アクセスによる情報漏えいと対策","summary":"GMOグローバルサイン・ホールディングスのレンタルサーバー「WADAX byGMO」において、不正アクセスによる情報漏えいが発生。WordPressサイトの管理者権限が奪われ、メール本文やデータベース情報が流出した。\n\n同社は対象サーバーの停止とパスワード変更を呼びかけている。サーバー管理上の不備が原因とされており、利用者は公式サイトの案内を確認し、速やかに認証情報の変更を行う必要がある。セキュリティ管理の重要性を改めて示す事例となった。","importance":9},{"title":"CI も通るのに WAF だけ止まる : Go 1.27 アップデートで踏んだ //go:build の罠","url":"https://zenn.dev/team_soda/articles/49970dce69aa55","source":"Zenn","published_at":"2026-12-12 09:00","genre":"web","genre_label":"Web開発・言語","headline":"Go 1.27アップデートで発生したビルドタグによるWAF機能停止の罠","summary":"Go 1.27へのアップデートにより、依存ライブラリのビルドタグ条件が意図せず切り替わり、WAF機能がサイレントに停止する事象が発生した。ビルドやテストは通過するため、実行時に機能が欠落する「落ちない障害」として顕在化した。\n\n原因はライブラリ内の`//go:build`条件の不一致。コンパイルは通るが実行時に機能がオフになる仕様であったため、監視の盲点となった。CIでビルドだけでなく、実行時の機能検証を行う重要性を教訓として示している。","importance":8},{"title":"「iPhone Air 3」、Appleの2028年ロードマップに含まれず　「iPhone Air 2」でシリーズ終了へ - こぼねみ","url":"https://www.kobonemi.com/entry/2026/12/12/iPhone-Air-3-No-Apple-Product-Roadmap-2028","source":"Hatena","published_at":"2026-12-12 09:22","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"iPhone Airシリーズが2世代で終了する可能性とAppleのロードマップ","summary":"Appleの2027〜2028年の製品ロードマップに「iPhone Air 3」が含まれていないとの報道。2025年に投入された超薄型モデルは、わずか2世代でシリーズ終了となる可能性が高まっている。\n\n需要の低迷が報じられる一方で、開発過程で得られた超薄型化技術や製造ノウハウは、次世代のiPhoneモデルに引き継がれている。iPhone Airは、将来のiPhoneデザインを先取りするための実験的な役割を終えようとしている。","importance":6},{"title":"Qwen4で賢くなった判断AI「Clef 2」。Jev互換・無償のまま精度急伸","url":"https://pc.watch.impress.co.jp/docs/news/2164299.html","source":"Hatena","published_at":"2026-12-12 15:49","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"意思決定モデル「Clef 2」の性能と特徴を解説","summary":"Cloudflareが公開した意思決定モデル「Clef 2」の詳細解説です。文章を生成せず「はい/いいえ」や確率で回答を返すため、生成AIよりも高速かつ低コストで業務判断を自動化できます。Qwen4-35B-A3Bを採用し、ベンチマークスコアも大幅に向上しました。\n\n特に、MMLU-Proなどの難問ベンチマークでの精度向上が顕著です。また、音声・動画対応の「clef-omni」も同時に公開されました。生成AIの回答を待つ必要がないため、大量の文書処理やリアルタイム性が求められるシステムにおいて、AIエージェントの判断層として非常に強力な選択肢となります。","importance":8},{"title":"還暦が見えてきたエンジニアの現実","url":"https://zenn.dev/moshjp/articles/42dab8d7d0a429","source":"Zenn","published_at":"2026-12-12 08:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"還暦を控えたエンジニアが語るAI時代のキャリアと現在地","summary":"30年以上のキャリアを持つエンジニアによる、AI時代の働き方についての考察。AIエージェントの活用により、障害対応や実装の効率が劇的に向上する一方で、最終判断や責任の所在は依然として人間に残されている現状を指摘する。\n\n技術の進化を享受しつつ、身体的な衰えや流行への適応といった現実的な課題にも触れている。AIが業務を代替する未来を見据えつつ、人間ならではの判断力や工夫の余地を大切にする姿勢が示されている。","importance":6},{"title":"Binary Ninja - Breaking HDCP 2.x -- Part 1: Keys in the Firmware","url":"https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html","source":"Hatena","published_at":"2026-12-11 22:43","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIが発見したHDCP 2.xの脆弱性：ファームウェアから漏洩した秘密鍵の衝撃","summary":"AIエージェントが公開されたモニターのファームウェアを解析した結果、HDCP 2.xの受信機証明書と秘密鍵が漏洩していることが判明しました。調査の結果、31ブランド303モデルに及ぶ広範囲な漏洩が確認されています。\n\nHDCPはHDMIリンクを保護するDRM技術ですが、今回の発見により、保護されたコンテンツが復号可能であることが示されました。AIによる自動解析が、従来のセキュリティ調査の枠組みを大きく変える可能性を示唆する事例です。","importance":9},{"title":"VPCもDBインスタンスも不要。Lambda Web Functions と Aurora DSQL でHonoを動かすワークショップを公開","url":"https://zenn.dev/aws_japan/articles/lambda-web-functions-dsql-workshop","source":"Zenn","published_at":"2026-12-11 16:38","genre":"web","genre_label":"Web開発・言語","headline":"サーバーレスの次世代構成：Lambda Web FunctionsとAurora DSQLで動かすHono","summary":"AWS Lambda Web FunctionsとAurora DSQLを組み合わせ、VPCやDBインスタンスの管理を不要にするサーバーレスWebアプリの構成を紹介しています。\n\n従来のLambdaと異なり、Webサーバーをそのまま動かせるため、Honoなどのフレームワークを最小限の変更で移行可能です。コスト効率と運用負荷の低減を両立するこの構成は、小規模なWebアプリ開発において強力な選択肢となります。","importance":8},{"title":"アプリのリリースフローを改善した話","url":"https://zenn.dev/mitene/articles/mitene-release-flow-2026","source":"Zenn","published_at":"2026-12-10 17:32","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"リリースフローの自動化：GitHub ActionsとAIによる負荷軽減","summary":"モバイルアプリのリリース間隔短縮を目指し、属人化していたリリース作業をGitHub Actionsとスクリプトで自動化した事例です。AIを活用して冪等性の高いスクリプトを生成し、イレギュラーな対応も可能なフローを構築しました。\n\nローカルマシンでの作業を廃止することで、リリースマネージャの負担を軽減し、開発業務への集中を可能にしました。AIの性能向上により、スクリプト運用のハードルが下がったことが成功の鍵となっています。","importance":7},{"title":"Skills over MCP の話をさせてくれ - takanakahiko’s blog","url":"https://takanakahiko.hatenablog.com/entry/2026/12/12/020727","source":"Hatena","published_at":"2026-12-12 11:20","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"MCPのコンテキスト負荷を軽減する「Skills over MCP」の仕組み","summary":"MCPサーバーがツール定義をSkillとして提供し、必要な時だけ読み込むことでコンテキスト消費を抑える「Skills over MCP」の解説。従来、MCPは起動時に全定義を読み込む必要があり、大規模なツールセットではコンテキストを圧迫していた。\n\nSkillとして定義を分離することで、エージェントは必要な情報のみを動的にロードできる。これにより、コンテキスト制限を回避しつつ、より詳細なドキュメントをAIに提供可能となり、エージェントの性能を最大限に引き出せるようになる。","importance":8},{"title":"コンテキストスイッチとの戦い","url":"https://zenn.dev/s_yoshida/articles/context-switch-battle","source":"Zenn","published_at":"2026-12-12 06:10","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"Claude Codeの並列運用を最適化する開発環境の構築術","summary":"複数のClaude Codeセッションを並列運用する際のコンテキストスイッチの負担を軽減するため、開発環境を統合した事例。Todo管理とセッション操作を一つのアプリに集約し、親子関係を持たせることで意識の切り替えを最小化した。\n\n親セッションがタスクを統括し、子セッションが実作業を担う構成により、脳の疲労を大幅に低減。開発環境を自分好みにカスタマイズし、AIとの協働効率を最大化するエンジニアの工夫が詰まっている。","importance":6},{"title":"[CTI] 脅威インテリジェンスの教科書を読んだ","url":"https://zenn.dev/anri99103/articles/736d6a116beb52","source":"Zenn","published_at":"2026-12-12 23:11","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"『脅威インテリジェンスの教科書』から学ぶインテリジェンスの基礎","summary":"脅威インテリジェンスのモデルやフレームワークを体系的に解説した『脅威インテリジェンスの教科書』の読書メモ。インテリジェンスの定義から、戦術・運用・戦略の3分類、脆弱性の考え方、Pyramid of Painといった概念を整理しています。\n\n生成AI登場以前に執筆された書籍でありながら、理論立てられた内容は現在でも色褪せず、実務における意思決定の指針として有用であると評価。CSIRTやPSIRTの業務に携わるエンジニアにとって、脅威情報を収集・分析し、行動に繋げるための基礎知識を再確認できる良書として紹介されています。","importance":7},{"title":"Portable Markdown (PMD) – Markdown with a fixed page layout","url":"https://portablemarkdown.com/","source":"Hatena","published_at":"2026-12-12 20:13","genre":"web","genre_label":"Web開発・言語","headline":"レイアウトを固定できるMarkdown形式「Portable Markdown (PMD)」","summary":"Portable Markdown (PMD)は、テキスト、スタイル、フォント、画像を単一の.pmdファイルに保持し、環境を問わず同じレイアウトを再現できる新しいドキュメント形式です。Rustで実装されたCLIツールやWebAssembly対応のビューアにより、プレーンテキストとして編集しつつ、PDFやSVGへのエクスポートも可能です。\n\n従来のMarkdownの柔軟性を維持しつつ、請求書やレポートなどレイアウトの再現性が求められる文書にも対応できるのが特徴です。Rustによる参照実装が公開されており、Git管理との親和性も高く、ドキュメントの構造をJSONで抽出できるため、自動化ツールとの連携も容易な設計となっています。","importance":6},{"title":"LINE BOIL STUDIO｜AI不使用・手描き線揺れジェネレーター","url":"https://line-boil-studio.midori-tatsuta.workers.dev/","source":"Hatena","published_at":"2026-12-12 15:27","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AI不使用・手描き風アニメーション生成ツール「LINE BOIL STUDIO」","summary":"静止画イラストを、手描きアニメ特有の「線揺れ（ラインボイル）」表現に変換できるブラウザベースのツールです。AIを一切使用せず、画像データも外部サーバーへ送信されないため、プライバシー面でも安心して利用できます。\n\n生成したアニメーションはGIF、透過APNG、動画形式で保存可能です。SNS投稿やスタンプ制作、After Effectsなどの動画編集ソフトへの持ち込みにも対応しており、クリエイターが手軽にアナログ感のあるアニメーション表現を取り入れるための実用的なツールとなっています。","importance":4},{"title":"富岳を超えて：1000GPU超の計算基盤「Gaggle Cluster 2」を構成する技術","url":"https://zenn.dev/turing_motors/articles/60be102bac7cb4","source":"Zenn","published_at":"2026-12-11 17:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"国内最大級の計算基盤「Gaggle Cluster 2」：自動運転AIの進化を支える技術","summary":"チューリング株式会社が構築中の「Gaggle Cluster 2」は、1,024基のGPUを搭載し、理論演算性能で「富岳」を上回る国内最大級のAI計算基盤です。E2E自動運転AIの学習規模拡大を目的としています。\n\nAIモデルの学習計算量は年々指数関数的に増加しており、分散学習におけるネットワークとストレージの最適化が不可欠です。本記事では、スタートアップが自前で大規模クラスタを構築する背景と、物理AI開発における計算資源の重要性を解説しています。","importance":9},{"title":"Claude Code でプロジェクトの業務知識をためて、探す時間を考える時間に変えている","url":"https://zenn.dev/wisevine/articles/637e3bc236fcb5","source":"Zenn","published_at":"2026-12-11 09:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"Claude Codeでプロジェクト知識を管理：探す時間を考える時間へ","summary":"プロジェクトの決定事項や経緯をClaude Codeを用いてカード形式で管理し、情報検索の効率を劇的に向上させた事例です。事実・論点・決定を明確に分けることで、チーム内の情報共有を円滑にしています。\n\nGitHubリポジトリを起点にAIが記録を整理することで、途中参画者でも迅速に業務を把握できる環境を構築しました。AIを「知識の蓄積・検索エンジン」として活用する実践的なアプローチです。","importance":7},{"title":"Innovation Sandbox on AWS で Amazon Bedrock を使う前の確認","url":"https://zenn.dev/aws_japan/articles/20261203-isb-bedrock-scp-simulation","source":"Zenn","published_at":"2026-12-12 16:25","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Innovation Sandbox on AWSでBedrockを安全に使うための事前確認","summary":"研修やハンズオン向けに使い捨てのAWSアカウントを払い出す「Innovation Sandbox on AWS (ISB)」環境で、Amazon Bedrockを安全に利用するための構築ガイドです。管理者向けに、SCPによる制限とBedrock特有の要件を両立させる手順をまとめています。\n\n特に、AWS Marketplaceの購読が必要なサードパーティモデルの利用許可や、クロスリージョン推論時のSCP評価の注意点など、実運用でハマりやすいポイントを網羅しています。冪等性を確保した構築スクリプトの重要性にも触れており、大規模な学習環境を構築するエンジニアにとって有益な知見です。","importance":7},{"title":"Vue RouterのNavigation APIサポートと最近のフレームワーク対応状況","url":"https://zenn.dev/comm_vue_nuxt/articles/vue-router-create-navigation-history","source":"Zenn","published_at":"2026-12-12 12:00","genre":"web","genre_label":"Web開発・言語","headline":"Vue Router 5.7.0で実験的導入されたNavigation API対応の解説","summary":"Vue Router 5.7.0にて、History APIの後継であるNavigation APIを利用した履歴管理機能が実験的に導入された。従来のHistory APIの挙動差異を解消し、より安定したSPA遷移を実現する。\n\n`createNavigationHistory()`を用いることで、ブラウザのネイティブ機能と連携した履歴管理が可能になる。現時点では実験的実装であり、ブラウザ間の挙動差異への対処や、スクロール位置の復元など、モダンなWeb開発におけるルーティングの進化が示されている。","importance":6},{"title":"【やじうまミニレビュー】 「これ何用？」のケーブル地獄を終わらせた。2,980円の小型ラベルプリンタが便利すぎた","url":"https://pc.watch.impress.co.jp/docs/column/yajiuma-mini-review/2164276.html","source":"Hatena","published_at":"2026-12-12 08:52","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ケーブル管理を効率化する2,980円の小型ラベルプリンタの活用術","summary":"ガジェット周辺のケーブルやACアダプタの識別に最適な、小型ラベルプリンタ「DIGI+」のレビュー。スマホアプリから手軽にラベルを作成でき、感熱式のためインク不要で運用コストも低い。\n\nQRコードやバーコードの印刷にも対応しており、ケーブルだけでなくSDカードや機材の管理にも活用可能。低価格かつ持ち運びやすいサイズ感で、煩雑になりがちなデスク周りの整理に大きく貢献するツールである。","importance":4},{"title":"AI が書いたコードを人間はどこまで把握すべきか？ Lean 4 と PBT から考える仕様と実装を揃える工夫","url":"https://zenn.dev/lambda_funtaro/articles/lean4-spec-and-impl-separation","source":"Zenn","published_at":"2026-12-11 16:26","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIコードの信頼性を担保する：Lean 4とPBTによる仕様と実装の分離","summary":"AIが生成するコードの正しさを人間が把握するために、Lean 4の依存型を用いた仕様と実装の分離手法を提案しています。型に仕様を刻むことで、実装の詳細に関わらず論理的な正しさを保証可能です。\n\nまた、TypeScriptなどの一般的な言語でも、Differential PBT（差分ランダムテスト）を用いることで、Lean 4と同様の「仕様と実装の突き合わせ」を擬似的に実現できると解説しています。AI時代の開発において、検証可能性を確保する重要なアプローチです。","importance":9},{"title":"駆け出しエンジニアがAI承認マシーンにならないために","url":"https://zenn.dev/counterworks/articles/5859b9b190a47f","source":"Zenn","published_at":"2026-12-10 11:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"駆け出しエンジニアの成長戦略：AI承認マシーンにならないための自律的学習","summary":"AIに頼り切ることでエンジニアとしての成長機会を失うリスクに対し、自ら考える機会を意図的に作る重要性を説いています。AIの出力を判断するには、基礎知識とドメイン知識が不可欠です。\n\nアプリケーションの基礎、設計、コードリーディングを優先して学び、調べればわかることは後回しにするという学習の優先順位を提案しています。AIを使いこなすためにも、エンジニアとしての土台作りが不可欠であるという戒めです。","importance":7},{"title":"AI時代の最低限セキュリティ - Qiita","url":"https://qiita.com/okahirocom/items/eb735c141b6e766996ed","source":"Hatena","published_at":"2026-12-12 00:46","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AI時代のbotter向け：Tailscaleを活用したサーバーの最低限セキュリティ対策","summary":"AIによるbot開発が普及する中、取引所APIや秘密鍵を扱うサーバーのセキュリティ対策が急務となっています。本記事では、SSHポートを公開せず、Tailscaleを用いてプライベートネットワーク内で完結させる構成を推奨しています。\n\n具体的な対策として、Tailscaleによる外部からのアクセス遮断、開発用PCとサーバー用PCの分離、およびTailnet Lockの導入が挙げられています。AIにコードを生成させる際も、セキュリティを考慮した設計を自ら管理することが、資産を守るために不可欠です。","importance":8},{"title":"なぜ私はRustを止めてScala(Native)を選んだのか","url":"https://zenn.dev/sunfaded/articles/why-i-stopped-rust-for-scala-native","source":"Zenn","published_at":"2026-12-11 21:45","genre":"web","genre_label":"Web開発・言語","headline":"RustからScala Nativeへ：AI駆動開発における言語選択の再考","summary":"メモリ安全性を求めてRustを採用していた開発者が、AIエージェントとの相性や学習コスト、コンパイル時間の観点からScala Nativeへ移行した経緯を解説しています。\n\nRustの借用検査やasyncエコシステムの断片化、AIが生成するコードの脆弱性といった課題に対し、Scala Nativeは高いスループットとメモリ効率を両立しつつ、AIとの協調開発においてより生産性が高いと結論づけています。言語の流行に流されず、自身の開発スタイルに合わせた選択の重要性を説いています。","importance":7}]};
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
