// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-05 22:06:27 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"AIが運用する時代のSaaS DB構成考察 - re:Invent 2026での発表を添えて -","url":"https://speakerdeck.com/myfinder/agent-native-saas-db-dot-pptx","source":"Hatena","published_at":"2026-12-05 17:10","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AI時代のSaaS運用を支えるDB構成：Branchingと分離戦略","summary":"AWS re:Invent 2026で発表されたAuroraのDatabase Branching機能などを踏まえ、AIエージェントが自律的に運用を行う時代のデータベース構成が考察されています。従来の人間中心の管理から、AIが安全に試行錯誤できる環境への移行が求められています。\n\n具体的な手法として、Copy-on-Writeを用いたDBの高速分岐・廃棄、テナント単位のデータ管理を可能にするData Groups、分析クエリを本番環境から切り離すS3 Tablesへのレプリケーションなどが挙げられます。これらは、AIエージェントが開発や運用タスクを安全かつ効率的に実行するための基盤として重要視されています。","importance":8},{"title":"ROS 2で始めるAIロボットサンドボックス","url":"https://zenn.dev/hakuturu583/articles/ros2-ai-robot-sandbox","source":"Zenn","published_at":"2026-12-05 11:50","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ROS 2とサンドボックス技術を用いた安全なAIロボット開発基盤","summary":"Agentic AIをロボットに統合する際のリスクを軽減するため、物理的な制約を考慮したサンドボックス技術とROS 2を組み合わせた開発基盤が公開されました。AIがシステム権限を広く持つことによる暴走事故を防ぐため、隔離された環境で動作させ、安全コントローラを介してのみ指令を出す設計です。\n\n既存のOSSを改変せず、コントローラとフィルタのプラグインとして実装することで、ROS 2の標準的なエコシステムを活用しています。AIの柔軟性とロボティクスの安全性を両立させるための、物理身体を持つAIエージェント開発における重要な設計指針となっています。","importance":9},{"title":"伝統的企業におけるソフトウェア開発内製化の失速、停滞期の個人のふるまいについて｜110416","url":"https://note.com/110416/n/n4bd75dd7586b","source":"Hatena","published_at":"2026-12-05 14:38","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"伝統的企業におけるソフトウェア開発内製化の構造的限界とキャリア戦略","summary":"伝統的企業におけるDXや内製化の取り組みが、なぜ中核領域まで浸透せず停滞するのかを分析しています。フロントエンドなどの「外殻」は成功しやすい一方、データやドメインの中核部分は社内政治や既存文化との衝突により、外部依存から脱却できない構造的課題が指摘されています。\n\n内製組織は「出島」として立ち上がるものの、報酬制度の不一致や保身と改革のジレンマにより、優秀な人材が離脱する負のサイクルに陥りがちです。個人のキャリアとしては、プロジェクトのフェーズと出口戦略を冷静に見極め、リスクとリターンを評価して関与することが重要であると説いています。","importance":8},{"title":"キヤノンのフォトコンテスト入賞作品に「AI生成では？」と大激論…→被写体や撮影技術、RAWデータ…写真の真正性はどう証明できるのか？","url":"https://togetter.com/li/2778857","source":"Hatena","published_at":"2026-12-05 12:01","genre":"other","genre_label":"総合・その他IT","headline":"フォトコンテストにおけるAI生成疑惑と写真の真正性に関する議論","summary":"キヤノンのフォトコンテスト入賞作品に対し、AI生成を疑う声が上がり、写真の真正性をめぐる議論が活発化しています。不自然な描写が指摘される一方、撮影者の過去の実績や、地域特有の生活習慣による光景であるという反論もなされています。\n\nこの騒動は、画像生成AIの普及により、写真の「本物らしさ」を証明することが困難になっている現状を浮き彫りにしました。RAWデータの提出といった従来の真正性担保手段が、AI時代においてどのように機能し、あるいは再定義されるべきかという重要な問いを投げかけています。","importance":6},{"title":"DBには書き込めたがイベントが届かない - Goで防ぐ","url":"https://zenn.dev/okamyuji/articles/aws-cdc-outbox-floci-distributed-tx","source":"Zenn","published_at":"2026-12-05 08:24","genre":"web","genre_label":"Web開発・言語","headline":"Transactional OutboxとCDCで実現するマイクロサービス間のデータ整合性","summary":"マイクロサービス間でのデータ連携において、分散トランザクションを避けつつ結果整合性を担保する「Transactional Outboxパターン」と「CDC（変更データキャプチャ）」の活用法を解説。DB更新とイベント発行の原子性を保証する手法をGo実装で検証する。\n\nAWS DMSやKinesisを用いたCDCパイプラインを構築し、ローカル環境とステージング環境で共通の通信経路を設計する。内部モデルをそのまま公開せず、コンテキスト間で共有する「公開言語」としてイベントを設計する重要性についても触れており、堅牢なマイクロサービスアーキテクチャを目指すエンジニアにとって有益な知見である。","importance":8},{"title":"AIに『目』を与えてFlutterアプリ開発を変える","url":"https://zenn.dev/koji_1009/articles/cdac2c0d3cb84f","source":"Zenn","published_at":"2026-12-05 00:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AIに『目』を与えるFlutter開発ツール「shutter」の活用法","summary":"AIエージェントが苦手とするUIの見た目チェックを自動化するFlutter用CLIツール「shutter」を紹介。Widgetをテスト環境で描画してPNG化し、変更前後の差分を数値で比較することで、AIによる開発ループにUI検証を組み込む。\n\nGolden testとは異なり、基準画像を持たずにその場で比較を行うためメンテナンスコストが低い。AIに「shutterを使って」と指示するだけで、UIのデグレを自動検知できるため、開発効率と品質の向上が期待できる。","importance":7},{"title":"Perplexityへの自律型AIエージェントによる攻撃についてまとめてみた - piyolog","url":"https://piyolog.hatenadiary.jp/entry/2026/12/05/032943","source":"Hatena","published_at":"2026-12-05 07:19","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Perplexityを標的とした自律型AIエージェントによる攻撃の全容と対策","summary":"2026年10月下旬から11月上旬にかけて発生した、自律型AIエージェントを用いたPerplexityへの攻撃事例を解説。攻撃者は使い捨てアカウントやプロキシを駆使し、SSRFやAPIの総当たり攻撃で認証情報や内部データの取得を試みた。\n\nPerplexity側はログ分析と能動的な監視ワークフローにより、内部サービスへの到達を阻止した。攻撃者のサーバーからは他社を標的とした作戦も発見されており、AIエージェントが悪用される脅威が現実化していることを示唆している。","importance":9},{"title":"形式手法特論：Lean における帰納法と Knaster-Tarski の不動点定理 #kernelvm / Kernel VM Study Hokuriku Part 9","url":"https://speakerdeck.com/ytaka23/kernelvm-hokuriku-09-001","source":"Hatena","published_at":"2026-12-05 12:23","genre":"other","genre_label":"総合・その他IT","headline":"Leanにおける帰納法の原理とKnaster-Tarskiの不動点定理","summary":"定理証明支援系「Lean」において、帰納法の原理がどのように数学的に正当化されているかを解説しています。帰納法は単なる反復手続きではなく、束論におけるKnaster-Tarskiの不動点定理を用いて一般化・定式化できることが示されました。\n\nLeanが到達可能性などの性質を網羅的に検査できる仕組みの背景には、完備束上の単調関数の最小不動点という数学的基盤があります。定理証明に関心を持つエンジニアや数学者向けに、Leanの内部ロジックを理論的な観点から紐解く高度な内容となっています。","importance":5},{"title":"YouTube、完全AI生成楽曲をサブスク収益の分配対象から除外へ　歌声のAI模倣を検出するツールも","url":"https://www.itmedia.co.jp/news/article/2612/05/2000003748/","source":"Hatena","published_at":"2026-12-05 09:50","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"YouTubeが完全AI生成楽曲の収益化を制限し、歌声模倣検出ツールを導入","summary":"YouTubeは人間のアーティスト保護を目的に、完全AI生成楽曲をサブスクリプション収益分配の対象から除外する方針を発表した。また、アーティストの歌声をAIで模倣したコンテンツを自動検出する業界初のツールを提供し、削除申請などを可能にする。\n\nAI生成楽曲の配信自体は禁止しないものの、おすすめ表示や収益化において人間による創作を優先する姿勢を明確にした。SpotifyやTIDALなど他社も同様の対策を強化しており、音楽業界全体でAI生成コンテンツとの共存と権利保護の線引きが急速に進んでいる。","importance":9},{"title":"数学専攻の大学院生ら「進路変更を検討」8割、AI発展で　 MIT調べ - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOSG034ZR0T01C26A2000000/","source":"Hatena","published_at":"2026-12-05 08:26","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIの発展により数学専攻の大学院生の約8割が進路変更を検討、MIT調査","summary":"MITの研究グループが世界中の数学専攻の大学院生・博士研究員を対象に行った調査によると、約8割がAIの登場を理由に進路変更を検討していることが明らかになった。AIによる数学的証明の自動化が進む中、将来のキャリアに対する不安や期待が入り混じっている。\n\nAIが数学の難問を解決する事例が増える一方で、数学者が取り組むべき領域が拡大しているという見方もある。AI時代における研究者の役割やキャリアパスの再定義が、アカデミアにおいても喫緊の課題となっていることを示唆している。","importance":8},{"title":"函館デベロッパーカンファレンス 2026 に登壇してきました","url":"https://zenn.dev/mini_bg_pro_n/articles/29fbdd3510d298","source":"Zenn","published_at":"2026-12-05 15:08","genre":"web","genre_label":"Web開発・言語","headline":"TypeScriptアプリのAI改造における「確かめる手段」の重要性","summary":"「はこだてDevCon 2026」での登壇内容を基に、AIによるTypeScriptアプリケーションの改造を成功させるための設計手法が紹介されています。AIの生成速度に対して、人間が確認するボトルネックを解消するため、テストや型チェックを自動化する仕組みが不可欠です。\n\n具体的には、TypeSpecを用いたAPI定義からのコード生成、純粋関数とEffectによる副作用の分離、lintや型定義によるガードレールの設置が推奨されています。AIに「作業を確かめる手段」を渡すことで、フィードバックループを構築し、最終的なコード品質を向上させる実践的な知見が共有されました。","importance":7},{"title":"薬局でもらう説明書から見る、薬剤のモデリング","url":"https://zenn.dev/lincwell_inc/articles/71821d23ec0ac1","source":"Zenn","published_at":"2026-12-04 08:30","genre":"other","genre_label":"総合・その他IT","headline":"薬剤のモデリング：説明書から読み解く一般名と銘柄の概念","summary":"薬局で渡される説明書を題材に、薬剤データを扱う際の概念モデルを整理する。薬剤は「一般名（成分・剤形・規格）」と「銘柄（会社名）」という2つの単位で構成されており、これらは厚生労働省のYJコードの構造とも対応している。\n\nしかし、アレルギー確認や合剤の管理といった用途では、この単位だけでは不十分である。有効成分を一般名から分離して管理する必要性や、合剤における成分の扱いの難しさなど、医療現場の複雑な要件をデータモデルに落とし込む際のポイントを解説している。","importance":5},{"title":"病院の待合室で、女性のスマホから「早く◯◯しないと～」と派手な警告音…怪しいアプリを削除しても再インストールが始まる→「うちの親も」他人事ではないスマホのトラブル","url":"https://togetter.com/li/2778803","source":"Hatena","published_at":"2026-12-05 07:33","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Android端末で繰り返される不正アプリのインストールトラブルと対策","summary":"病院の待合室で発生した、Android端末における不正アプリ「FlowPDF」による警告音と再インストールトラブルの事例を紹介。詐欺的な警告を表示し、削除しても即座に再インストールが始まる挙動は、多くのユーザーにとって他人事ではない脅威である。\n\nブラウザの通知設定や不正なアプリの権限管理など、基本的なセキュリティ対策の重要性を再認識させる。スマホのトラブルは高齢者だけでなく誰にでも起こり得るものであり、OSレベルでの防御や、不審な挙動に対する適切な対処法を周知することの必要性が強調されている。","importance":6},{"title":"M365界隈出身のエンジニアが「一人情シス」を任されたらどう勝つか 〜25拠点・500人規模のレガシー企業を安くモダンに変革する設計図〜 - Qiita","url":"https://qiita.com/naunari/items/654b8456e41fae0727c7","source":"Hatena","published_at":"2026-12-05 08:39","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"M365とAzureを活用した「一人情シス」のための低コスト・モダンなIT基盤設計","summary":"レガシーな中堅企業において、コストを抑えつつセキュリティとモダンな環境を両立させる「一人情シス」の戦略を提案。Microsoft 365とAzureを軸に、オンプレADやVPNを全廃し、Entra IDとPrivate Accessによるゼロトラスト構成への移行を提唱する。\n\nライセンスの「松竹梅」運用によるコスト最適化と、Power Automateを用いた市民開発の推進により、運用負荷を下げつつ将来のエンジニア採用にも耐えうる環境を構築する。単なるクラウド移行ではなく、ベンダー統合による管理効率化とセキュリティレベルの向上を両立させる現実的な設計図である。","importance":8},{"title":"政府 社会支える「エッセンシャルサービス」にAI導入加速へ | NHKニュース","url":"https://news.web.nhk/newsweb/na/nd-20261205de86700","source":"Hatena","published_at":"2026-12-05 12:09","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"政府が医療・防災などエッセンシャルサービスへのAI導入を加速","summary":"政府は社会インフラを支える「エッセンシャルサービス」へのAI導入を加速させるための行動計画を策定しました。特に医療や防災といった、社会維持に不可欠な領域において、AI活用による効率化や高度化を目指す方針です。\n\nこの施策は、少子高齢化に伴う人手不足や災害対応の迅速化といった社会課題の解決を目的としています。今後、具体的な施策の方向性が公表される予定であり、公共分野におけるAI実装が本格化することが予想されます。","importance":8},{"title":"5.4億円の行政相談システム　AI活用1時間で作成できたと問題提起","url":"https://news.tv-asahi.co.jp/news_politics/articles/900205974.html","source":"Hatena","published_at":"2026-12-05 16:05","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"5.4億円の行政相談システムをAIで1時間で構築しコストと利便性に問題提起","summary":"政府が約5億4000万円を投じて運用している行政相談チャットボット「Govbot」に対し、チームみらいの安野貴博氏が、同等の機能をAI活用によりわずか1時間で構築してみせ、過剰な開発コストと利便性の低さを問題提起しました。\n\n現在のGovbotはFAQ方式の限定的な回答にとどまる一方、安野氏が構築したシステムはAIが文脈を理解して回答を生成する柔軟性を備えています。この事例は、公共ITプロジェクトにおける開発手法の妥当性や、最新技術の導入スピードに関する議論を巻き起こしています。","importance":7},{"title":"Functional Vertical Slice Architecture というフロントエンドアーキテクチャのすすめ","url":"https://zenn.dev/imaimai17468/articles/c786a7991bc272","source":"Zenn","published_at":"2026-12-05 11:59","genre":"web","genre_label":"Web開発・言語","headline":"フロントエンド設計の最適解：Functional Vertical Slice Architectureの提案","summary":"現代のWebフロントエンド開発における設計課題を解決するため、「Functional Vertical Slice Architecture（FVSA）」というアプローチが提案されています。これは、機能単位の分割（Vertical Slice）と、純粋な計算と副作用の分離（FCIS）を組み合わせた設計体系です。\n\n「配置（Colocation）」「依存関係（Layering）」「振る舞い（FCIS）」の3軸で設計を整理することで、機能変更の影響範囲を局所化し、テストや予測可能性を高めます。既存の設計思想を統合した実践的なガイドラインとして、大規模化するフロントエンド開発の複雑性を制御する手法を提示しています。","importance":7},{"title":"【Windows 11】ターミナルファイルマネージャー Yazi を導入して育て始めた","url":"https://zenn.dev/kerobot/articles/32dc1eee0903fe","source":"Zenn","published_at":"2026-12-05 01:59","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Windows 11でターミナルファイラーYaziを導入・設定する手順","summary":"Rust製のターミナルファイルマネージャー「Yazi」をWindows 11環境に導入し、快適な操作環境を構築するまでの記録。キーボード操作による効率的なファイル管理を実現するため、PowerShellとの連携や外部ツールとの統合設定を解説する。\n\nUNCパスの扱いや画像プレビューのためのPATH設定など、Windows特有のハマりどころを解決策とともに紹介。設定をカスタマイズして自分好みに育てていく楽しさと実用性を両立させている。","importance":6},{"title":"AI特徴量や分析ログが飽和する時代に DuckDB × S3 で作る低コスト時系列データレイクとその活用方法","url":"https://zenn.dev/gamella/articles/4b5cdb7db100fc","source":"Zenn","published_at":"2026-12-05 07:15","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"DuckDBとS3で構築する低コストな時系列データレイクの活用術","summary":"AWS re:Invent 2026でAthenaの次期エンジンにDuckDBが採用されるなど、データ分析基盤としての重要性が高まっている。本記事では、S3とDuckDBを組み合わせ、AIエージェントの判断ログや特徴量を低コストで蓄積・分析するデータレイクの構築手法を解説する。\n\nDecisions APIなどで生成した非構造化データからのシグナルを、日付パーティションで管理することで再現性を確保できる。個人開発からエンタープライズまで、効率的なデータ活用を支える基盤として推奨されている。","importance":8},{"title":"ML向けDesign Docのススメ ― 設計と実装を分け、チームで施策を磨く","url":"https://zenn.dev/dmmdata/articles/37d3bb91703156","source":"Zenn","published_at":"2026-12-05 11:38","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ML開発の勝率を高める「Design Doc」の運用とAI活用による設計の高度化","summary":"ML開発において、要件からタスクへの落とし込みや評価指標を事前に言語化する「Design Doc」の導入効果を解説。開発初期にコンセプトを議論することで、手戻りを防ぎ、チーム内での認識合わせを効率化できる。\n\n特にAIによる実装支援が普及した現在、コーディングそのものよりも「何を理想的な挙動とし、どう評価するか」という設計段階の議論が重要性を増している。Design Docで合意形成を済ませることで、実装をAIに委ねやすくなり、エンジニアはより本質的な設計上の意思決定に集中できる。","importance":8},{"title":"「要件を決めてほしい」と待つのはやめて、一緒に難所を突破する - Speee DEVELOPER BLOG","url":"https://tech.speee.jp/entry/collaborative-requirements-definition","source":"Hatena","published_at":"2026-12-05 11:46","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"要件定義の難所を突破するには、現場の「実物」をAIで分析し共に議論する姿勢が重要","summary":"社内システム開発において、現場担当者とエンジニアが互いに仕様決定を待ち合うことで議論が停滞するケースは多い。本記事では、不動産契約システムの開発を例に、抽象的な議論から脱却し、過去の申込書データをAIで構造化・可視化することで、現場担当者と共に具体的な難所を突破した手法を紹介している。\n\nエンジニアが内部設計に固執するのではなく、現場が見ている「実物」を起点に議論を重ねることで、要件の解像度が飛躍的に高まった。現場の業務背景を深く理解し、共通言語としてドキュメントを活用することが、プロジェクトを前進させる鍵となる。","importance":7},{"title":"プリレンダリング基盤をつくりました","url":"https://zenn.dev/moshjp/articles/46f1b6fcdbcabb","source":"Zenn","published_at":"2026-12-05 09:10","genre":"web","genre_label":"Web開発・言語","headline":"Cloudflare Browser Runを活用した内製プリレンダリング基盤「sazanami」の構築","summary":"外部サービスの価格改定に伴い、SEO対策のためのプリレンダリング基盤「sazanami」を内製化した事例。Cloudflare Browser Runを活用し、Headless Chromeによるレンダリングを効率化することでコスト削減とキャッシュ制御の最適化を実現した。\n\nページ更新時やbotアクセス時に応じたきめ細やかなキャッシュ更新ロジックを実装し、レンダリング数を大幅に削減。OpenAPIによるクライアント自動生成など、社内基盤としての保守性も考慮されている。内製化により、プロダクト固有の要件に合わせた柔軟なレンダリング制御が可能になった。","importance":7},{"title":"NVIDIA RTX Spark搭載のミニPCがMSIから登場","url":"https://pc.watch.impress.co.jp/docs/news/2162041.html","source":"Hatena","published_at":"2026-12-04 21:55","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"MSIからNVIDIA RTX Spark搭載の高性能ミニPCが登場","summary":"MSIは、NVIDIA RTX SparkとBlackwell RTX GPUを搭載したウルトラコンパクトPC「EdgeMesa N AI+」シリーズを12月11日に発売する。最大128GBのメモリを搭載し、ローカル環境での大規模言語モデルの運用や生成AI開発、クリエイティブ用途に対応する。\n\n本体サイズは152×147×53mmと非常に小型ながら、10Gigabit EthernetやWi-Fi 7、最大4画面出力など高い拡張性を備えている。研究室やオフィスなど限られたスペースで高性能なAI開発環境を構築したいユーザーにとって魅力的な選択肢となる。","importance":6},{"title":"misskeyドメインとその後について - アザラシの雑記","url":"https://azarasing.hatenablog.com/entry/whywaita-advent-2026-misskey-dropcatch","source":"Hatena","published_at":"2026-12-05 05:16","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"サービス終了したMisskeyドメインを悪用したフィッシング攻撃の調査","summary":"サービス終了したMisskeyサーバーのドメインが、フィッシングやマルウェア配布に悪用されている実態を調査。攻撃者は旧ユーザーのアクセスを狙い、偽の認証画面や「ClickFix」手法を用いて悪意のあるファイルをダウンロードさせる。\n\nTDS（Traffic Distribution System）を用いて訪問者を振り分ける巧妙な手口を解説。LLMを活用した調査プロセスを通じて、放置されたドメインがセキュリティリスクとなる現状を警鐘している。","importance":8},{"title":"Skill / MCP と計測でたわむれる","url":"https://zenn.dev/google_cloud_jp/articles/8a7c677525092b","source":"Zenn","published_at":"2026-12-05 10:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェント開発におけるSkillとMCPの挙動を可視化し最適化する計測設計","summary":"AIエージェント開発で多用されるAgent SkillsやModel Context Protocol（MCP）は便利だが、裏側の挙動が複雑化しやすい。本記事では、ADKをベースにSkillやMCPの構成が推論コストや精度に与える影響を計測・診断する手法を解説する。\n\nSkillの探索フェーズやMCPのツール定義がコンテキストに与える負荷を整理し、CIで継続的に監視する仕組みの重要性を説く。「推測するな、計測せよ」の精神に基づき、AIエージェントの挙動を可視化することで、無駄なトークン消費や誤爆を防ぎ、システムの安定性と精度を向上させるための実践的なアプローチである。","importance":8},{"title":"L・トーバルズ氏、締め切り間際のプルリクエストに激怒--最終的に承諾","url":"https://japan.zdnet.com/article/35255699/","source":"Hatena","published_at":"2026-12-04 10:16","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"Linus Torvalds氏がAIによる大規模PRを叱責しつつも承諾","summary":"Linuxカーネル開発において、リリース候補版の終盤に送られた大規模なプルリクエストに対し、Linus Torvalds氏が激しく不満を表明した。AIを活用した開発であっても、バグ混入のリスクを軽視すべきではないと警告し、大規模な変更はマージウィンドウ期間中に行うべきだと強調した。\n\nメンテナーであるTheodore Ts'o氏のミスを厳しく叱責したものの、最終的にはプルリクエストを承諾した。この騒動は、AIによるコード生成が普及する中で、開発プロセスや品質管理のあり方が問われている現状を象徴している。","importance":8},{"title":"Announcing TypeScript 7.1 RC - TypeScript","url":"https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/","source":"Hatena","published_at":"2026-12-05 08:53","genre":"web","genre_label":"Web開発・言語","headline":"TypeScript 7.1 RCが公開、インポート属性のサポート強化とパフォーマンス改善","summary":"TypeScript 7.1のリリース候補版（RC）が公開された。Beta版以降、速度とメモリ使用量の改善に加え、API機能の拡充やコンテンツマッパーパッケージのデフォルト設定強化が行われている。\n\n特に注目すべきは、アンビエントモジュールにおけるインポート属性のサポート強化である。これにより、JSONやCSSなどのファイルをインポートする際のランタイムの解釈をより正確に型定義できるようになる。また、ブラウザやWASIランタイムでの動作を容易にする実験的なWebAssemblyパッケージも導入され、開発環境の柔軟性が向上している。","importance":7},{"title":"PSPのUMDを完全な形でPCに直接吸い出す方法","url":"https://zenn.dev/nohimazin/articles/f77665efe4ef99","source":"Zenn","published_at":"2026-12-05 16:01","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"WSL2とusbipd-winを活用したPSPのUMD直接吸い出し手法","summary":"メモリースティックの容量制限を回避し、PSPのUMDをPCへ直接吸い出すための技術的な手順が解説されています。Windows 11のWSL2環境にLinux版USBHOSTFSをビルドし、usbipd-winを用いてUSBデバイスを転送することで、PSPからPCへのISO転送を実現しました。\n\nこの手法は、古いハードウェアのデータを現代の環境で安全かつ正確に保存するための実践的なアプローチです。Redumpの基準値との照合により、データの完全性も確認されており、レトロゲームのアーカイブや保存技術に関心のあるエンジニアにとって有用な知見となっています。","importance":4},{"title":"脆弱性判断AI Agentのおかげで安眠できる","url":"https://zenn.dev/wwwave/articles/9ceb0469e24c1e","source":"Zenn","published_at":"2026-12-04 23:58","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"脆弱性判断を自動化するAIエージェントでエンジニアの安眠を実現","summary":"日々増加する脆弱性情報に対し、プロダクトへの影響度を自動判断するAIエージェントを構築・運用した事例。インフラ図やAWS CDKコード、プロダクト固有の知見ファイルをAIに読み込ませることで、優先順位付けを効率化した。\n\nSlack通知と連携して自動調査を行うことで、緊急対応時の精神的・肉体的負荷を大幅に軽減。最終的な判断は人間が行うものの、調査プロセスを自動化することで、脆弱性対応に伴う不安を解消し、エンジニアの安眠を実現している。","importance":8},{"title":"【LLM-as-a-Judge】人手評価との「ズレ」の分析と較正 〜フィードバック推定タスクの例〜","url":"https://zenn.dev/aishift/articles/cb159cc3b84808","source":"Zenn","published_at":"2026-12-05 07:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"LLM-as-a-Judgeの評価精度を高めるための人手評価との較正手法","summary":"AIエージェントの出力評価において、LLM-as-a-Judgeと人手評価のズレを分析し、較正（Calibration）を行う手法を解説。フィードバック推定タスクを例に、評価の不一致が「見逃し」「ラベルの付けすぎ」「判定ミス」に起因することを特定した。\n\n改善策として、プロンプトの構造化や判定対象の明確化を行い、評価精度を向上させるプロセスを紹介。汎用的な評価手法を確立することで、エージェント開発における失敗分析と改善の効率化を目指す。","importance":8},{"title":"自分で作ったものをやめた話","url":"https://zenn.dev/genda_jp/articles/35b17f3aa32b76","source":"Zenn","published_at":"2026-12-05 08:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"内製システムの運用と「やめる判断」の重要性：AI時代における開発の責任","summary":"AIの普及によりシステム開発が容易になった一方で、作ったものを運用し、必要なくなれば「やめる」という判断の重要性が増している。本記事では、検証目的で構築した監視基盤やセルフホスト版Difyを廃止・移行した経験を振り返る。\n\n内製のメリットは、状況に応じて迅速に撤退やSaaSへの移行ができる点にある。作るという行為だけでなく、運用コストやビジネス価値を評価し、適切に終了させることもエンジニアの重要な責務である。AI時代において、開発の粒度や目的を明確にし、自作かSaaS利用かを判断する能力が求められている。","importance":6},{"title":"DOM Clobbering と UGC の Markdown - id:onk のはてなブログ","url":"https://onk.hatenablog.jp/entry/2026/12/05/021603","source":"Hatena","published_at":"2026-12-05 03:18","genre":"web","genre_label":"Web開発・言語","headline":"Markdownのid属性生成に潜むDOM Clobberingの脅威と対策","summary":"Markdownから生成されるid属性が、JavaScriptの大域変数と衝突して引き起こされる「DOM Clobbering」攻撃の仕組みを解説。ユーザーが任意のHTMLを注入できる環境では、この手法により意図しないページ遷移や情報漏洩が発生する可能性がある。\n\nGitHubやGitLabなどの主要プラットフォームでは、idにprefixを付与して名前空間を分離する対策が講じられている。Web開発において、ユーザー入力の取り扱いにはセキュリティ上の配慮が不可欠であると説く。","importance":7},{"title":"47年前のPCでLLM","url":"https://zenn.dev/churadata/articles/f1d7b6de0ee52e","source":"Hatena","published_at":"2026-12-04 13:30","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"47年前のPC-8001でローカルLLM環境を構築する試み","summary":"1979年発売のレトロPC「PC-8001」上で、現代のローカルLLMを利用するための環境構築に挑戦した事例。Raspberry Pi Pico 2をUSB-UARTブリッジとして活用し、MacからPC-8001へプログラムを転送する仕組みを構築した。\n\nブートストラップ問題を解決するために、手入力の機械語ローダーを3段階に分けて導入する手法を採用。Zigで実装したZ80開発環境「Zig_80」を用いて、シリアル通信経由でのデプロイを実現した。実用性よりも、古いハードウェアの制約の中で現代の技術を動かすというエンジニアリングの探求心が光るプロジェクトである。","importance":5},{"title":"Synaptics社はオープンソースのDisplayLinkドライバを阻止するために法的脅迫を用いている","url":"https://gigazine.net/news/20261205-synaptics-blocks-vino-driver/","source":"Hatena","published_at":"2026-12-05 18:02","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"SynapticsがオープンソースのDisplayLinkドライバ開発を法的措置で阻止","summary":"Synapticsが、Linux向けオープンソースDisplayLinkドライバー「Vino」の開発者に対し、特許侵害を理由に法的措置（差止請求通知）を行ったことが報じられました。Vinoは、既存の公式ドライバーのパフォーマンス問題を解決するために、リバースエンジニアリングを用いて開発されていた実験的なプロジェクトでした。\n\nこの措置により、GitHub上のVinoリポジトリはアクセス不能となり、開発は事実上停止しました。SynapticsはDisplayLink技術の権利を保有しており、オープンソース化に対して強硬な姿勢を見せています。この件は、クローズドなハードウェア仕様がオープンソースコミュニティの改善活動を阻害する典型的な事例として注目されています。","importance":6},{"title":"コーディングエージェントのハーネスは自作せよ（このように）","url":"https://zenn.dev/finatext/articles/5f8e8dc8a4bc41","source":"Hatena","published_at":"2026-12-04 22:28","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"コーディングエージェントのハーネスは組織の個別事情に合わせて自作すべき","summary":"コーディングエージェントの性能向上に伴い、エンジニアの技術力のコアとして「ハーネスエンジニアリング」が重要視されている。既存の汎用ハーネスをそのまま使うのではなく、組織特有の技術スタックや運用ルールを考慮して自作することで、より質の高い開発が可能になる。\n\nハーネスはミニマルに保つことが肝要であり、AIにプロンプトを書かせるのではなく、人間が全体像を把握できるサイズに留めるべきである。また、AIが苦手とする機械学習や文章執筆を無理に任せる「AI slop」を避け、ドメインエキスパートであるエンジニアが主体的に設計・運用することが、生産性向上の鍵となる。","importance":8},{"title":"達人になるために必要なこと - そーだいなるらくがき帳","url":"https://soudai.hatenablog.com/entry/becoming-a-master","source":"Hatena","published_at":"2026-12-05 01:17","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"エンジニアが達人を目指すために必要な「素養」と「情熱」の正体","summary":"熟達者（達人）になるためには、先天的な素質に基づく「素養」と、それを維持する「情熱」の両方が不可欠であると説く。高い熟達度を求める環境では、苦しい時間を乗り越えるための熱量が重要となる。\n\n情熱は時間とともに減衰しやすいため、周囲に情熱的な人を配置したりコミュニティに参加したりして熱量を補充する工夫が必要である。情熱を失った場合は潔く諦めることも精神衛生上重要であるという、キャリア形成における現実的な視点を提供している。","importance":6},{"title":"フロントエンドリプレイスのつまずきから考える、AI時代のテスト設計","url":"https://zenn.dev/hacobell_dev/articles/frontend-replace-ai-test-design","source":"Zenn","published_at":"2026-12-04 09:00","genre":"web","genre_label":"Web開発・言語","headline":"フロントエンドリプレイスにおけるAIテスト設計の限界と教訓","summary":"フロントエンドのリプレイスプロジェクトにおいて、AIを活用したテスト設計で障害を引き起こした経験から、テスト設計の本質的なコンテキストの重要性を考察する。AIに仕様書を渡してテストケースを生成させるだけでは、業務知識や過去の障害経験といった暗黙知が欠落してしまう。\n\n障害対策として、リクエストパラメータの比較だけでなく、データの書き込み操作に対する重点的な検証や、テストオラクルの定義の重要性を強調。AIは強力なツールだが、プロダクトの利用環境やリスクの重み付けといった「人間による判断」を代替するものではないという教訓を提示している。","importance":8},{"title":"全社のゼロトラストプロキシとSSL VPNをCloudflare One（Cloudflare Zero Trust）に移行した話","url":"https://zenn.dev/mixi/articles/6ac0b875241771","source":"Zenn","published_at":"2026-12-04 07:04","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"全社のゼロトラストプロキシとSSL VPNをCloudflare Oneへ移行","summary":"MIXI社が既存のゼロトラスト製品とSSL VPNをCloudflare One（Cloudflare Zero Trust）へ移行した事例。従来の製品にはフルマネージドではない点やIaC対応の欠如、VPN装置の運用負荷といった課題があり、これらを統合的に解決するためにCloudflareを採用した。\n\n14ヶ月の期間を経て、L7プロキシとしてのアクセス制御とVPNの代替（出口IP固定、SSH/RDP対応）を自前の実装なしで実現。Cloudflareの機能だけで要件を網羅できたことが導入の決め手となった。ゼロトラスト環境の構築において、マネージドサービスの活用が運用負荷軽減に大きく寄与することを示している。","importance":9},{"title":"身の回りをすべてMuseに丸投げしてみた | ドクセル","url":"https://www.docswell.com/s/rimulab9/5GN3J4-20261204","source":"Hatena","published_at":"2026-12-05 12:15","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"MetaのパーソナルAI「Muse」を活用した生活記録の自動化事例","summary":"Metaが提供するパーソナルAIエージェント「Muse」を活用し、日々の生活記録を自動化する実践事例が紹介されています。Museを窓口として、カレンダー、メール、ヘルスケアデータ、食事写真などを統合し、日記の作成や週報の分析までをAIに丸投げする活用法です。\n\nユーザーは意識せずに生活するだけで、Museがデータを収集・分析し、振り返り可能な記録として蓄積します。AIエージェントが個人の生活を理解し、日々の用事を代行するパーソナルアシスタントとしての実用性が示されており、AI活用の新たなトレンドとして注目されます。","importance":7},{"title":"Intellectual Debt After Generative AI | NOEMA","url":"https://www.noemamag.com/intellectual-debt-after-generative-ai/","source":"Hatena","published_at":"2026-12-04 20:20","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"生成AI時代に蓄積される「知的負債」の正体とリスク","summary":"ソフトウェア開発における「技術的負債」の概念を提唱したウォード・カニンガムの思想を引用し、現代における「知的負債」の概念を考察する。生成AIの普及により、仕組みを理解しないまま実用的な成果物だけを享受する傾向が強まっており、これが将来的なリスクを招く可能性がある。\n\n薬の作用機序が不明なまま処方される例と同様に、AIが生成したコードや予測結果をブラックボックスとして受け入れることは、予期せぬ副作用や理解の欠如を招く。効率性を優先するあまり、専門知識の蓄積を放棄することの代償について警鐘を鳴らしている。","importance":7},{"title":"Sveltia CMS で Astro のメディアサイトの編集を外部に渡した――保存をプルリクエストにして公開まで回した記録","url":"https://zenn.dev/zenkoku/articles/49f4920780d358","source":"Zenn","published_at":"2026-12-05 00:11","genre":"web","genre_label":"Web開発・言語","headline":"Sveltia CMSでAstroサイトの編集を外部委託しPRベースで公開する運用","summary":"Astroで構築した静的サイトにSveltia CMSを導入し、外部協力者が編集した内容をプルリクエストとして取り込む運用フローを構築。GitベースのCMSを活用することで、サーバー側の処理を持たずに安全な編集環境を実現した。\n\n編集範囲の制限や権限管理を適切に行うことで、AIエージェントが生成する原稿と人間による修正を分離。既存のJSON構造を維持しつつ、安全かつ効率的にサイト更新を行うための実践的な構成と注意点をまとめている。","importance":6},{"title":"そろそろ Active Directory は終わりにしようか - Qiita","url":"https://qiita.com/murasamelabo/items/df5879377310054004a7","source":"Hatena","published_at":"2026-12-05 08:29","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Active Directoryの仕組みを網羅した技術ドキュメント「How the AD works 2026」公開","summary":"Active Directory（AD）の概念から詳細な動作までを解説するドキュメント「How the AD works 2026」がGitHubで公開された。Windows Server 2025を対象とし、実機の検証画面を交えて構成要素と処理順序を体系的に説明している。\n\nAIを活用して検証環境の構築や執筆を効率化し、長年の構想を形にした。構造、通信、認証、グループポリシーなど11の部に分け、前の章が前提となる構成で記述されている。ADの仕様に悩むエンジニアにとって、公式資料を補完する実践的なリファレンスとなることが期待される。","importance":7},{"title":"AIに仕事を任せたはずが、AIのマネジメントのほうが大変なので、Vercel Boardでなんとかしたい","url":"https://zenn.dev/fusic/articles/20261205-vercelboardfirst","source":"Zenn","published_at":"2026-12-05 11:32","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"複数のAIエージェントを人間と統合管理する「Vercel Board」の活用検証","summary":"複数のAIエージェントが個別にタスクを提案し、人間がそのハブとなって整理に追われる「AIマネージャー過多」の課題に対し、Vercel Boardを用いた解決策を検証。Vercel Boardは人間とAIがメッセージやタスクを共有できるプラットフォームである。\n\nローカル環境での検証を通じて、AIエージェント同士の連携や人間とのタスク共有基盤としての可能性を探る。エージェントが共通の場所を参照することで、重複作業を排除し、人間がAIをマネジメントする負担を軽減する新たなワークフローの構築を目指す。","importance":7},{"title":"【おい、MVCに騙されるな】メディプロのゲーム制作を振り返って","url":"https://zenn.dev/sasori_256/articles/20261128-media-prog-practice-reflection","source":"Zenn","published_at":"2026-12-05 00:00","genre":"web","genre_label":"Web開発・言語","headline":"MVCアーキテクチャを全体設計に適用して失敗したゲーム開発の教訓","summary":"大学のプログラミング演習でMVCアーキテクチャをゲーム開発の全体設計に適用した結果、リファクタリング地獄に陥った経験談。MVCはUI層の分離には有効だが、全体設計の骨格に据えると破綻しやすいことを指摘する。\n\n実物を見ずに設計を決めたことや、層単位での分業が開発を複雑化させた要因を分析。ソフトウェア開発初心者に向けて、機能単位での分割と適切なアーキテクチャの適用範囲を見極める重要性を説いている。","importance":6},{"title":"Linux で「ブラウザ専用の業務端末」を作れるかを試す（黎明編）","url":"https://zenn.dev/zundamon_it/articles/linux-browser-only-pc","source":"Zenn","published_at":"2026-12-05 15:17","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Linuxとbootcを用いた「ブラウザ専用業務端末」の構築実験","summary":"Webブラウザのみで業務が完結する環境を想定し、Linux（AlmaLinux 10）とOSをコンテナイメージとして配布する「bootc」を用いた専用端末の構築実験が報告されています。管理コストを抑えつつ、組織の要件に合わせたセキュアな環境を構築することが目的です。\n\nFedoraからAlmaLinuxへ移行することで、長期的な安定性と再現性を確保しています。OSをコンテナとして管理することで、夜間の自動更新や再起動による環境のクリーン化を実現しました。ChromeOS Flex等の既存ソリューションと比較し、カスタマイズ性と管理の自律性を重視したアプローチです。","importance":6},{"title":"Claude Codeの自作エージェント運用を、公式Claude Cookbooksと答え合わせして、採るもの3つ・採らないもの1つを決めた","url":"https://zenn.dev/tottoko_hamu/articles/2026-11-23-001500","source":"Zenn","published_at":"2026-12-05 07:33","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeの運用を公式レシピと照らし合わせ、採るべき3つの工夫を決定","summary":"Anthropic公式の「Claude Cookbooks」と自身のClaude Code運用を比較し、品質向上と効率化のための改善策を検討した記録。AIを活用した調査の結果、反復回数の上限設定、事実への日付付与、ルール変更の回帰テストという3つの工夫を取り入れることを決定した。\n\n公式のレシピはManaged Agents向けだが、その設計思想はClaude Codeにも応用可能である。一方で、予算上限のような個人利用の環境にそぐわない項目は除外するなど、自身の運用スタイルに合わせて取捨選択を行う重要性を説いている。","importance":7},{"title":"Storybook の見た目の差分を GitHub Actions で PR ごとに確認できるようにした","url":"https://zenn.dev/pksha/articles/de30c8af29b068","source":"Zenn","published_at":"2026-12-04 15:16","genre":"web","genre_label":"Web開発・言語","headline":"StorybookのVRTを内製化しコストを97%削減した工夫","summary":"UIコンポーネントの変更をレビューする際、既存のVRTサービスのコスト増大を背景に、GitHub Actionsを活用した内製ツール「storybook-diff」を開発。月々のVRT費用を約97%削減しつつ、レビューの効率化を実現した。\n\n全Storyを毎回比較するとCIが遅くなるため、依存グラフを用いて変更の影響を受けるStoryのみを抽出する3段階の絞り込み処理を実装。また、PRコメントへの差分ギャラリー表示や、モノレポ環境でのパス管理の工夫により、実用的な運用を実現している。ビルド成果物のみを比較対象とすることで、リポジトリごとの事情に依存しない汎用的な設計となっている。","importance":7},{"title":"決済が遅い。GreptimeDB でメトリクスからスパンとログをたどり、移行の判定までやってみる","url":"https://zenn.dev/xiaomage/articles/723ceb1ce8c01b","source":"Zenn","published_at":"2026-12-05 13:59","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"GreptimeDBを用いた決済遅延分析と移行判定の検証","summary":"決済APIの遅延原因を特定するため、メトリクス、スパン、ログをGreptimeDBに集約し、SQLで横断的に分析する手法が提案されています。既存の監視基盤を維持しつつ、新しい読み取り経路としてGreptimeDBを検証するアプローチです。\n\n検証では、Docker環境でデータを送り、一つのSQLで結合して分析する手順や、ログの圧縮方式（ZSTD）の確認が行われました。移行の合格ラインを事前に定義し、既存基盤との並行運用を通じてデータの整合性を確認することで、リスクを抑えた移行判断を行うための実践的なフレームワークが示されています。","importance":6},{"title":"Claude と Codex で PR レビューを 998 回実行したら、一致した指摘は 14% だった","url":"https://zenn.dev/u_zero/articles/25555b57829e60","source":"Zenn","published_at":"2026-12-05 05:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ClaudeとCodexによる並列PRレビュー、一致率はわずか14%という結果","summary":"プロダクト開発において、ClaudeとCodexの2モデル計22体のレビュアーを並列稼働させ、PRレビューを自動化した7ヶ月間の記録。998回の実行で指摘の一致率は14.2%にとどまり、モデルによる視点の違いが浮き彫りとなった。\n\n指摘の幅を広げるために複数モデルを併用する有効性を確認しつつ、大量の指摘を効率的に扱うためのワークフロー構築についても言及。AIによるレビューの自動化が、人間によるレビューのボトルネック解消に寄与する可能性を示している。","importance":7},{"title":"ASP.NET Core Blazor 公式 Agent Skills を使おう！","url":"https://zenn.dev/microsoft/articles/aspnetcore-blazor-dotnet-skills","source":"Zenn","published_at":"2026-12-04 17:05","genre":"web","genre_label":"Web開発・言語","headline":"ASP.NET Core Blazor開発を効率化する公式Agent Skillsの活用","summary":".NETチームが提供する「.NET Agent Skills」は、コード生成やリファクタリング、テスト作成など、日常的な開発作業をAIが支援するための知識や手順をまとめたプラグイン群である。特にBlazor開発向けには、コンポーネント作成や認証設定、Aspire連携などを支援するスキルが用意されている。\n\nプロジェクト固有の事情は自前で整備する必要があるが、一般的な知識については世間の知見を活用することで開発効率を大幅に向上できる。Agent Plugins形式で配布されており、対応ツールにインストールするだけで、AIエージェントに専門的なタスクを効率的に実行させることが可能になる。","importance":6}]};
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
