// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-06 06:49:35 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"Joint statement from OpenAI and Anthropic on recent advances in cryptography","url":"https://openai.com/index/joint-statement-recent-advances-cryptography/","source":"Hatena","published_at":"2026-12-06 03:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"OpenAIとAnthropicが暗号技術の脆弱性を報告、耐量子暗号への移行を加速","summary":"OpenAIとAnthropicの研究チームが、インターネットの通信を保護する既存の暗号技術に数学的な脆弱性が存在することを独立して発見しました。これらは直ちに悪用される脅威ではありませんが、両社は米国政府と連携し、耐量子暗号（Post-Quantum Cryptography）への移行を急ぐよう呼びかけています。\n\n両社は自社システムの移行を2027年前半までに完了させる方針を示しており、研究成果の公開を制限しつつ、セキュリティ対策を強化しています。この動きは、AIの進化がセキュリティ研究にも影響を与えていることを示しており、業界全体で次世代の暗号標準への迅速な対応が求められています。","importance":9},{"title":"PRレビューのダブルミートプロキシ問題","url":"https://zenn.dev/karamage/articles/9448158b5e898f","source":"Hatena","published_at":"2026-12-05 18:21","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"PRレビューの「ダブルミートプロキシ」問題を解決するAI自律閉ループの構築","summary":"AIエージェントがコードを生成し、人間がそれをコピペしてPRを出し、レビュワーもAIの指摘をコピペして返すという「ダブルミートプロキシ」現象がGitHub上で常態化しています。人間がAIの膨大なアウトプットをすべて理解してレビューすることは物理的に不可能であり、開発速度のボトルネックとなっています。\n\n解決策として、人間がループの中継役から退き、AI同士が作成・検証・修正を繰り返す「自律閉ループ」への移行が提案されています。人間は「Verification（検証）」環境の整備に注力することで、開発の質と量を両立させることが可能です。AI時代には、AIが正しく動く環境を設計するスキルが組織のインフラとして不可欠です。","importance":9},{"title":"ROS 2で始めるAIロボットサンドボックス","url":"https://zenn.dev/hakuturu583/articles/ros2-ai-robot-sandbox","source":"Zenn","published_at":"2026-12-05 11:50","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIの暴走を防ぐ！ROS 2を用いたロボット向けサンドボックス技術","summary":"Agentic AIを物理ロボットに接続する際のリスクを低減するため、ROS 2を活用したサンドボックス技術が公開されました。AIがシステム権限を悪用したり、物理的な衝突を引き起こしたりすることを防ぐための安全な隔離環境です。\n\n設計の核心は「AIを信用しない」ことであり、AIは隔離された環境で動作し、ロボットへの指令は信頼できる安全コントローラを経由する仕組みです。既存のOSSを改変せず、コントローラとフィルタのプラグインを追加することで、物理的な制約を考慮した安全な運用を実現しています。","importance":9},{"title":"Synaptics社はオープンソースのDisplayLinkドライバを阻止するために法的脅迫を用いている","url":"https://gigazine.net/news/20261205-synaptics-blocks-vino-driver/","source":"Hatena","published_at":"2026-12-05 18:02","genre":"other","genre_label":"総合・その他IT","headline":"SynapticsがオープンソースのDisplayLinkドライバ開発を法的脅威で阻止","summary":"Synapticsが、オープンソースのLinux向けDisplayLinkドライバー「Vino」の開発者に対し、特許侵害を理由に法的措置を講じ、開発を阻止したことが報じられました。Vinoは、クリーンルーム設計とLLMの支援により、既存ドライバーのパフォーマンス問題を改善するために開発されていました。\n\nこの対応により、GitHub上のリポジトリはアクセス不能となり、Linux環境でのDisplayLink利用改善の道は閉ざされました。HDMIフォーラムによる仕様開示拒否など、ハードウェア業界の閉鎖的な姿勢がオープンソースコミュニティのイノベーションを阻害しているとして、エンジニアの間で懸念が広がっています。","importance":7},{"title":"#28 Rex","url":"https://blog.lai.so/2026-12-05/","source":"Hatena","published_at":"2026-12-05 21:26","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"コーディングエージェントの自律操作を最適化する新ターミナル「Rex」","summary":"Ghostty作者らが設立したSuperlogical社が、ターミナル・マルチプレクサー「Rex」を公開しました。Rexは、人間ではなくコーディングエージェントがターミナルを操作することを前提に設計されており、OSC 7501/7577といった専用プロトコルを通じて、エージェントの自律的な操作やセッション復旧を効率化します。\n\nRexは特定のモデルに依存しないミドルウェアとして機能し、Luaによる拡張性も備えています。エージェントが動作する基盤環境を抽象化することで、開発者はモデル提供元のプラットフォームに縛られず、より柔軟な開発環境を構築可能です。今後のビジネス向けサンドボックス展開にも注目が集まっています。","importance":7},{"title":"Functional Vertical Slice Architecture というフロントエンドアーキテクチャのすすめ","url":"https://zenn.dev/imaimai17468/articles/c786a7991bc272","source":"Zenn","published_at":"2026-12-05 11:59","genre":"web","genre_label":"Web開発・言語","headline":"フロントエンド設計の最適解「Functional Vertical Slice Architecture」","summary":"現代のWebフロントエンド開発における複雑性を解消するため、既存の設計思想を組み合わせた「Functional Vertical Slice Architecture（FVSA）」が提案されています。機能単位の分割と、純粋な計算と副作用の分離を軸にした設計手法です。\n\nFVSAは、機能ごとの凝集性を高める「Colocation」、責務に応じた「Layering」、純粋関数と副作用を分ける「FCIS」の3原則に基づきます。これにより、大規模アプリケーションにおける変更の影響範囲を局所化し、テストや保守が容易なコードベースの構築を目指します。","importance":7},{"title":"『Yahoo!メールで名前や件名等を無断で7年以上外部送信していた』とLINEヤフーが発表「ガバガバすぎて」ただ流出事件は過去に何回もあって法律に抵触する可能性","url":"https://togetter.com/li/2778955","source":"Hatena","published_at":"2026-12-05 17:28","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"LINEヤフー、最長7年にわたる個人情報の外部送信不祥事を発表","summary":"LINEヤフーは、Yahoo!メールやスポーツナビなど9つのアプリにおいて、最長7年間にわたり利用者のメールアドレスや件名などの個人情報が外部サービスへ送信されていたと発表しました。設定不備が原因であり、不正利用は確認されていないものの、件数すら特定できないずさんな管理体制が露呈しました。\n\n過去にも同様の不祥事を繰り返している同社に対し、行政指導の可能性も指摘されています。「送信先で削除されているから安全」という説明と「記録がないため件数が不明」という矛盾した対応に、ユーザーからは強い不信感が寄せられています。大手IT企業におけるデータガバナンスの欠如が改めて浮き彫りとなりました。","importance":9},{"title":"キヤノンのフォトコンテスト入賞作品に「AI生成では？」と大激論…→被写体や撮影技術、RAWデータ…写真の真正性はどう証明できるのか？","url":"https://togetter.com/li/2778857","source":"Hatena","published_at":"2026-12-05 12:01","genre":"other","genre_label":"総合・その他IT","headline":"フォトコンテストでのAI生成疑惑を巡る議論と写真の真正性","summary":"キヤノンのフォトコンテスト入賞作品に対し、AI生成を疑う声がSNSで上がり議論となっています。不自然な描写が指摘される一方、撮影者の過去の実績や、特定の地域特有の生活様式である可能性も示唆されており、真偽を巡る議論が続いています。\n\nこの事案は、AI生成画像が普及する中で「写真の真正性」をどう証明するかという課題を浮き彫りにしました。RAWデータの存在や撮影者の背景など、デジタル時代における信頼性の担保と、AIと写真の境界線について改めて考えさせられる事例です。","importance":6},{"title":"ソフトウェアエンジニアの通常業務がサブロク協定の枠外、無制限残業の対象に！？","url":"https://miyakawataku.hatenablog.com/entry/20261205/1796479829","source":"Hatena","published_at":"2026-12-05 23:11","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"政府が検討するサイバー対応業務の残業規制除外にエンジニアから懸念の声","summary":"政府がサイバー攻撃の調査・分析や脆弱性対策といった業務を、労働基準法第33条の「臨時の必要がある場合」に含め、残業上限規制の例外とする方針を検討していることが報じられました。これに対し、エンジニアからは「通常業務」が対象となることへの強い懸念が示されています。\n\nセキュリティ対策はソフトウェア開発の日常業務そのものであり、この方針が適用されれば、あらゆるエンジニアが青天井の残業を強いられるリスクがあります。人員不足を労働時間の延長で解決しようとする姿勢は、根本的なセキュリティ向上には繋がらず、エンジニアの労働環境を著しく悪化させるとして、制度設計の撤回を求める声が上がっています。","importance":8},{"title":"最近のわたくし的AI事情：Geminiを使うようになってきた","url":"https://zenn.dev/yamadatt/articles/20261206-my-ai-usage-2026-12","source":"Zenn","published_at":"2026-12-06 06:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIモデルの役割分担が進む中、Geminiの活用とコスト最適化を実践","summary":"AI界隈では、GPT-6.2やClaude Fable 5.2など新モデルが相次いで登場し、複雑な推論を行う大型モデルと、定型作業を安価にこなす小型モデルの役割分担が明確化しています。筆者はこの動向を受け、Cloudflareアプリ開発にGemini 4を採用し、Claude CodeのサブエージェントでOpusとSonnetを使い分けるなど、作業内容に応じたモデルの最適化を進めています。\n\nまた、Google AI Proの年払い切り替えによるコスト削減や、モデルごとのクレジット消費傾向の分析など、個人開発における実用的な運用術を共有しています。AIエージェントの活用が日常化する中で、単一のモデルに依存せず、用途に合わせて柔軟にツールを組み合わせる戦略が重要となっています。","importance":7},{"title":"身の回りをすべてMuseに丸投げしてみた | ドクセル","url":"https://www.docswell.com/s/rimulab9/5GN3J4-20261204","source":"Hatena","published_at":"2026-12-05 12:15","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"MetaのパーソナルAI「Muse」で生活記録を自動化する活用事例","summary":"Metaが提供するパーソナルAIエージェント「Muse」を活用し、体重や食事、日記などの日常記録を自動化・効率化する手法が紹介されています。これまで手動で行っていた記録作業をMuseに集約することで、生活の振り返りが容易になるというメリットがあります。\n\n具体的には、体重計やヘルスケアアプリとの連携、食事写真からの栄養推定、日記の聞き取りと週報作成といった活用事例が挙げられています。Museを生活の窓口とすることで、意識せずともデータが蓄積され、自身の生活習慣を客観的に分析できる環境が構築可能です。","importance":7},{"title":"薬局でもらう説明書から見る、薬剤のモデリング","url":"https://zenn.dev/lincwell_inc/articles/71821d23ec0ac1","source":"Zenn","published_at":"2026-12-04 08:30","genre":"other","genre_label":"総合・その他IT","headline":"薬局の説明書から紐解く、医薬品データモデリングの基本単位","summary":"薬局で渡される説明書を題材に、医薬品を「一般名（成分・剤形・規格）」と「銘柄（会社名）」という2つの単位で捉えるデータモデリング手法を解説する。YJコードの構造と照らし合わせることで、医薬品の階層的な管理方法を整理する。\n\nアレルギー管理や合剤の扱いなど、単純な一般名・銘柄の単位では対応できないケースについても言及。有効成分を独立して管理し、合剤を適切に分解・紐付けることで、より正確な医薬品情報システムを構築するための概念的な指針を示している。","importance":5},{"title":"プリレンダリング基盤をつくりました","url":"https://zenn.dev/moshjp/articles/46f1b6fcdbcabb","source":"Zenn","published_at":"2026-12-05 09:10","genre":"web","genre_label":"Web開発・言語","headline":"コスト最適化とSEOを実現する内製プリレンダリング基盤「sazanami」","summary":"外部サービスの価格改定に伴い、MOSHが内製したプリレンダリング基盤「sazanami」の構築事例が紹介されています。Cloudflare Browser Runを活用し、bot向けのレンダリングとキャッシュを最適化することで、コスト削減と柔軟な運用を実現しました。\n\nsazanamiは、ページ更新時やbotアクセス時に適宜レンダリングを行うことで、不要な処理を削減しています。また、OpenAPIによるクライアント自動生成や、ログイン状態に応じたキャッシュ制御など、プロダクトの特性に合わせたきめ細やかなチューニングが施されています。","importance":7},{"title":"AI特徴量や分析ログが飽和する時代に DuckDB × S3 で作る低コスト時系列データレイクとその活用方法","url":"https://zenn.dev/gamella/articles/4b5cdb7db100fc","source":"Hatena","published_at":"2026-12-05 22:14","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"DuckDBとS3で構築する低コストなAI分析ログ用データレイクの重要性","summary":"AWS re:Invent 2026でAthenaの次期エンジンにDuckDBが採用されるなど、DuckDBが分析基盤の標準となりつつあります。AIエージェント時代において、AIが生成した特徴量や判断ログを蓄積・活用するデータレイクの重要性がかつてないほど高まっています。\n\nDecisions APIなどで非構造化データからシグナルを量産できるようになった今、それらをS3とDuckDBで日付パーティション管理することで、個人でも低コストかつ再現性の高い分析環境を構築可能です。AIの判断ログを資産化し、市場データと掛け合わせることで、高度な意思決定を支えるデータ基盤の整備がエンジニアの競争力を左右します。","importance":8},{"title":"L・トーバルズ氏、締め切り間際のプルリクエストに激怒--最終的に承諾","url":"https://japan.zdnet.com/article/35255699/","source":"Hatena","published_at":"2026-12-04 10:16","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"Linus Torvalds氏がAI利用のPRに激怒、RC期間のルールを強調","summary":"Linuxカーネルのリリース候補版（RC）期間中に、AIを活用した大規模なプルリクエストを提出したメンテナーに対し、Linus Torvalds氏が激しく叱責しました。RC期間はバグ修正に専念すべきであり、大規模なコード追加はマージウィンドウで行うべきという原則を強調しています。\n\nAIがバグを混入させないという過信を戒め、開発プロセスにおける規律の重要性を説いています。最終的にはPRを承諾したものの、プロセスを無視した開発手法に対する強い警告となりました。","importance":9},{"title":"Verificationだけでなく、AIが間違える前提で信頼性を設計するAI Reliabilityの方がしっくりくる","url":"https://zenn.dev/r_kaga/articles/722e2756e9229c","source":"Zenn","published_at":"2026-12-05 17:35","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIの失敗を前提とした信頼性設計「AI Reliability Engineering」の提唱","summary":"AIコーディングにおいて「Verification（検証）」の重要性が高まっていますが、事前のゲートを強化するだけではAIの爆速な生成スピードに対応しきれません。そこで、SREの思想を応用し、AIが間違えることを前提にシステム全体の信頼性を設計する「AI Reliability Engineering（ARE）」という概念が提唱されています。\n\nAREは、モデル単体の正しさを証明するだけでなく、開発プロセスやプロダクト全体で確率的な揺らぎを許容し、リカバリー性を高めるアプローチです。AIの生成物に対する過度な不安を解消し、スピードと安全性のバランスを最適化する新たなエンジニアリング領域として注目されます。","importance":8},{"title":"マンションの屋上にStarlinkを置かせてもらった話","url":"https://zenn.dev/oukoda/articles/d3f7bfa8771698","source":"Zenn","published_at":"2026-12-04 05:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"マンションのネット環境改善：Starlink導入までの交渉と設置記録","summary":"マンションの共用回線が夜間に極端に低速になる問題を解決するため、Starlinkを導入した個人の記録。管理会社やオーナーとの交渉を経て、屋上にアンテナを設置する許可を得るまでのプロセスを詳細に紹介する。\n\n通信速度の計測データを用いて現状を可視化し、丁寧な交渉を行うことで、建物に穴を開けない設置方法を実現した。結果として夜間の通信速度が約20倍に向上し、個人の工夫で住環境のインフラ課題を解決した事例として参考になる。","importance":6},{"title":"歴史の長いサービスで、実装を真ん中に置いて開発してみたい","url":"https://zenn.dev/mediba/articles/b4ee3c9a1c6152","source":"Zenn","published_at":"2026-12-05 08:57","genre":"web","genre_label":"Web開発・言語","headline":"歴史あるサービスのフロントエンド開発：実装を起点にした仕様把握","summary":"長期運用されたサービスにおいて、要件先行ではなく「実装を真ん中に置く」開発手法が提案されています。仕様書が追いついていない現場では、コードこそが唯一の正しい現状であるという考え方です。\n\n要件定義の前に実装を解析し、そこから仕様を逆引きすることで、過去の負債や複雑な分岐を把握します。AIを活用してコードを読み解きつつ、判断の重さは人が担うことで、既存サービスの改修における手戻りを防ぎ、より現実的な開発プロセスを目指すという仮説です。","importance":7},{"title":"AIが運用する時代のSaaS DB構成考察 - re:Invent 2026での発表を添えて -","url":"https://speakerdeck.com/myfinder/agent-native-saas-db-dot-pptx","source":"Hatena","published_at":"2026-12-05 17:10","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AI運用時代に向けたSaaS DB構成：AuroraのBranching機能とS3 Tables活用","summary":"AIが運用を担う時代において、DB構成も「人間中心」から「AI中心」へと変化しています。re:Invent 2026で発表されたAuroraのDatabase BranchingやData Groups、S3 Tablesなどの新機能は、AIエージェントが安全に試行錯誤し、分析とトランザクションを分離するための強力な基盤となります。\n\n開発ブランチの使い捨てや、テナント単位のデータ管理、Apache Icebergを用いた分析用レプリケーションなど、AIが自律的に操作することを前提としたアーキテクチャが求められています。これらの機能を活用することで、AIエージェントの生産性を最大化しつつ、本番環境の安定性を維持する新しいSaaS開発フローが実現可能です。","importance":8},{"title":"5.4億円の行政相談システム　AI活用1時間で作成できたと問題提起","url":"https://news.tv-asahi.co.jp/news_politics/articles/900205974.html","source":"Hatena","published_at":"2026-12-05 16:05","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"5.4億円の行政相談システムに対しAI活用で1時間で同等品を作成し問題提起","summary":"政府が約5.4億円の費用を投じて開発・運用している行政相談チャットボット「Govbot」に対し、チームみらいの安野貴博党首がAIを活用して1時間で同等のシステムを作成し、そのコストと使い勝手に問題提起を行いました。\n\nGovbotはFAQ方式の単純な仕組みですが、安野氏が作成したシステムはAIが文脈を理解して回答を生成するより高度なものです。多額の税金が投入されながら、最新のAI技術を活用できていない現状に対し、行政システムの開発プロセスやコスト構造を見直すべきだという議論が巻き起こっています。","importance":7},{"title":"政府「エッセンシャルサービス」AI導入加速へ 中小企業支援も | NHKニュース","url":"https://news.web.nhk/newsweb/na/nd-20261205de86700","source":"Hatena","published_at":"2026-12-05 12:09","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"政府が医療・防災などエッセンシャルサービスへのAI導入を加速","summary":"政府は社会インフラを維持する「エッセンシャルサービス」におけるAI活用を推進するため、新たな行動計画を策定しました。医療や防災といった重要分野でのAI導入を加速させ、社会全体の効率化と安定化を目指します。\n\nこの施策では、大企業だけでなく中小企業への支援も盛り込まれており、幅広い産業でのAI実装を後押しする方針です。社会課題の解決に向けた具体的な指針が示されることで、今後関連する技術開発や導入プロジェクトが活発化すると予想されます。","importance":8},{"title":"47年前のPCでLLM","url":"https://zenn.dev/churadata/articles/f1d7b6de0ee52e","source":"Hatena","published_at":"2026-12-04 13:30","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"47年前のPC-8001でローカルLLMを動かすための環境構築","summary":"1979年発売のPC-8001というレトロPCで、現代のローカルLLM環境を動かすための技術的挑戦です。MacとPC-8001をRaspberry Pi Pico 2を介してシリアル接続し、ブートストラップ問題を経てプログラムを転送する環境を構築しました。\n\nZigで実装したZ80開発環境「Zig_80」を活用し、ハンドアセンブルの苦労を軽減しつつ、レトロハードウェアでの開発を現代的なワークフローに組み込んでいます。技術的好奇心を満たすための極めて高度な遊び心あふれるプロジェクトです。","importance":4},{"title":"フロントエンドリプレイスのつまずきから考える、AI時代のテスト設計","url":"https://zenn.dev/hacobell_dev/articles/frontend-replace-ai-test-design","source":"Zenn","published_at":"2026-12-04 09:00","genre":"web","genre_label":"Web開発・言語","headline":"フロントエンドリプレイスにおけるAIテスト設計の落とし穴と教訓","summary":"フロントエンドリプレイスにおいて、AIを活用したテスト設計で障害を発生させた経験から、AIへの過度な依存とコンテキスト不足の課題を考察する。AIは仕様書に基づくテストケース生成には有効だが、業務知識や利用環境、データの整合性といった暗黙的なコンテキストを補完できない。\n\n結論として、テスト設計には「利用者数と業務影響度のバランス」「データ書き換え操作の重点検証」「テストオラクルの明確な定義」という人間による判断が不可欠である。AIを効率化ツールとして使いつつ、リスクの高い箇所を人間が重点的に検証するハイブリッドなアプローチが重要となる。","importance":8},{"title":"M365界隈出身のエンジニアが「一人情シス」を任されたらどう勝つか 〜25拠点・500人規模のレガシー企業を安くモダンに変革する設計図〜 - Qiita","url":"https://qiita.com/naunari/items/654b8456e41fae0727c7","source":"Hatena","published_at":"2026-12-05 08:39","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"一人情シスが挑む！M365/Azureによるレガシー企業のモダン変革","summary":"レガシーな中堅企業で一人情シスを任されたエンジニアが、Microsoft 365とAzureを中心にIT基盤を刷新する設計図が提案されています。コストを抑えつつ、セキュリティ強化とモダンな環境構築を両立させる戦略です。\n\nオンプレADやVPNを廃止し、Entra IDとPrivate Accessを活用したゼロトラスト構成を採用することで、運用負荷を下げつつセキュリティレベルを向上させます。ライセンスの最適化によるコスト削減を役員に提示し、エンジニアが働きたくなるモダンな環境を作るための実践的な知見です。","importance":8},{"title":"伝統的企業におけるソフトウェア開発内製化の失速、停滞期の個人のふるまいについて｜110416","url":"https://note.com/110416/n/n4bd75dd7586b","source":"Hatena","published_at":"2026-12-05 14:38","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"伝統的企業における内製化の限界と停滞期における個人のキャリア戦略","summary":"伝統的企業がDXを推進するために進める「内製化」は、フロントエンドなどの外殻部分では成功しても、データやドメインの中核領域では構造的に停滞しやすいという分析が示されました。組織文化や年功序列の給与体系、社内政治が専門人材の獲得と定着を阻害し、内製組織は徐々に保守化・形骸化する傾向があります。\n\n個人のキャリアとしては、こうしたプロジェクトの構造的限界を早期に見抜き、立ち上げ経験を市場価値に変えて離脱する戦略が重要です。伝統的企業でのDXは亀の歩みであり、リスクとリターンを冷静に評価し、自身の市場価値を損なわないよう出口戦略を意識した関与が求められます。","importance":7},{"title":"ML向けDesign Docのススメ ― 設計と実装を分け、チームで施策を磨く","url":"https://zenn.dev/dmmdata/articles/37d3bb91703156","source":"Zenn","published_at":"2026-12-05 11:38","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ML開発の品質を高める「Design Doc」運用とAI活用","summary":"ML開発において、実装前に設計や評価方法を言語化する「Design Doc」の導入効果が解説されています。開発の上流でチーム内の認識を合わせ、施策のコンセプトを明確にすることで、開発の勝率を高める手法です。\n\nDesign Docにより、KPIやMLタスクの定義が明確になり、実装段階ではAIを効果的に活用できるようになります。設計上の議論を事前に済ませることで、実装の妥当性や振り返りの質が向上し、AI時代における効率的な開発プロセスが実現可能です。","importance":8},{"title":"AIで失敗しがちなHTMLコーディング","url":"https://speakerdeck.com/clockmaker/261205-ai-slop","source":"Hatena","published_at":"2026-12-05 22:17","genre":"web","genre_label":"Web開発・言語","headline":"AI生成HTMLに潜む「AIスロップ」の弊害と制作者が避けるべき悪癖","summary":"AIによるWebサイト制作が容易になる一方で、不要な属性や過剰なアクセシビリティ対応、不自然な日本語組版など、品質の低い「AIスロップ」が目立つようになっています。MTDDC Meetup Tokyo 2026にて、ICSの池田泰延氏がAI生成コードにありがちな問題点を指摘しました。\n\nAIは欧文ベースの学習が多いため、日本語の文字組みやポエム調のキャッチコピーなど、Web制作の現場では違和感のある出力が頻出します。制作者はAIの出力を鵜呑みにせず、その癖を理解した上で適切に修正・調整する「AIフレンドリー」な活用スキルが求められています。","importance":6},{"title":"DBには書き込めたがイベントが届かない - Goで防ぐ","url":"https://zenn.dev/okamyuji/articles/aws-cdc-outbox-floci-distributed-tx","source":"Zenn","published_at":"2026-12-05 08:24","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Transactional Outboxパターンで防ぐマイクロサービスのデータ不整合","summary":"マイクロサービス間でのデータ連携において、DB更新とイベント発行の不整合を防ぐ「Transactional Outboxパターン」の実装手法が解説されています。Go言語とAurora MySQLを用い、CDC（変更データキャプチャ）を組み合わせた構成です。\n\n分散トランザクションを避け、結果整合性を担保するために、業務テーブルとOutboxテーブルを同一トランザクションで処理します。ローカルとステージング環境で共通の設計を採用し、AWS DMSやKinesisを活用して信頼性の高いイベント駆動アーキテクチャを構築する実践的なガイドです。","importance":8},{"title":"「要件を決めてほしい」と待つのはやめて、一緒に難所を突破する - Speee DEVELOPER BLOG","url":"https://tech.speee.jp/entry/collaborative-requirements-definition","source":"Hatena","published_at":"2026-12-05 11:46","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"要件定義の難所を突破する！エンジニアが現場と「実物」を共有する重要性","summary":"システム開発の要件定義において、仕様決定を現場任せにせず、エンジニアが積極的に介入して難所を突破する手法が紹介されています。抽象的な議論で停滞するプロジェクトを動かすための実践的なアプローチです。\n\n具体的には、過去の申込書データをAIで分析して構造化し、現場担当者と「実物」を見ながら議論することで、認識の齟齬を解消しました。エンジニアが現場の業務背景を理解し、共通の言語で仕様を詰めることで、手戻りを防ぎプロジェクトを前進させる重要な教訓が得られます。","importance":7},{"title":"Skill / MCP と計測でたわむれる","url":"https://zenn.dev/google_cloud_jp/articles/8a7c677525092b","source":"Zenn","published_at":"2026-12-05 10:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェント開発におけるSkillとMCPの計測と最適化","summary":"AIエージェント開発で多用される「Agent Skills」と「Model Context Protocol（MCP）」について、その挙動を計測し最適化する手法が解説されています。便利さの裏側にある複雑性を理解し、トークン消費や誤作動を防ぐためのアプローチです。\n\nSkillの探索・発火フェーズやMCPのツール読み込みの仕組みを整理し、可観測性を高めるための計測設計が重要です。ソフトウェア開発の原則である「推測するな、計測せよ」に基づき、エージェントの精度と効率を継続的に改善する手法が示されています。","importance":8},{"title":"ASP.NET Core Blazor 公式 Agent Skills を使おう！","url":"https://zenn.dev/microsoft/articles/aspnetcore-blazor-dotnet-skills","source":"Zenn","published_at":"2026-12-04 17:05","genre":"web","genre_label":"Web開発・言語","headline":"ASP.NET Core Blazor開発を効率化する公式Agent Skillsの活用","summary":".NETチームが提供する「.NET Agent Skills」を活用し、AIによるBlazor開発を効率化する方法が解説されています。一般的な知識や手順をスキルとして定義することで、AIがプロジェクトの文脈に合わせて適切なコード生成や診断を行えるようになります。\n\n特にBlazor向けのスキルでは、コンポーネント作成や認証設定、Aspire連携などが網羅されています。プロジェクト固有の事情は自前で整備しつつ、標準的な知見は公式のスキルセットを活用することで、開発の質とスピードを両立させるアプローチです。","importance":6},{"title":"全社のゼロトラストプロキシとSSL VPNをCloudflare One（Cloudflare Zero Trust）に移行した話","url":"https://zenn.dev/mixi/articles/6ac0b875241771","source":"Zenn","published_at":"2026-12-04 07:04","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Cloudflare Oneへの移行で実現したゼロトラストとVPNの統合運用","summary":"社内のゼロトラスト製品とSSL VPN装置をCloudflare Oneへ移行した事例。既存のVPN装置の運用負荷やセキュリティリスク、ゼロトラスト製品のIaC非対応といった課題を解消するため、14ヶ月をかけて全社的な移行を実施した。\n\nCloudflare Oneを採用することで、L7プロキシとVPN代替（SSH/RDP等）の要件を単一のマネージドサービスで満たし、運用負荷を大幅に軽減した。PoCを通じた要件検証と、既存環境からのスムーズな移行プロセスの重要性が示されている。","importance":9},{"title":"このAI時代に「作る」ということについて考える","url":"https://zenn.dev/kg_motors_mibot/articles/building-in-the-ai-era","source":"Zenn","published_at":"2026-12-04 15:46","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代だからこそ「作らない」選択肢を重視する重要性","summary":"AIの普及により開発が爆速化する一方で、安易に機能やツールを追加する「追加バイアス」に陥るリスクを指摘しています。Teslaの自動化失敗事例を挙げ、自動化する前にまず要件を疑い、不要な工程を削るべきだと説いています。\n\n「コードは資産ではなく負債である」という原則に基づき、コードを書かずに解決できるならそれが最善であるという考え方です。AI時代においてエンジニアに求められるのは、作る能力だけでなく、何を作らないかを見極める判断力です。","importance":8},{"title":"【LLM-as-a-Judge】人手評価との「ズレ」の分析と較正 〜フィードバック推定タスクの例〜","url":"https://zenn.dev/aishift/articles/cb159cc3b84808","source":"Zenn","published_at":"2026-12-05 07:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"LLM-as-a-Judgeの精度向上：フィードバック推定における較正の実践","summary":"LLM-as-a-Judgeを用いた評価において、人手評価との「ズレ」を分析し、較正（Calibration）を行う重要性が解説されています。ユーザーのフィードバック推定タスクを例に、具体的な失敗分析とプロンプト改善の手法が示されています。\n\nLLMの判定が人手と一致しない原因として、フィードバックの見逃しや過剰なラベル付与などが挙げられます。会話ログの渡し方やラベル選択の手順を明確化するプロンプト修正により、評価精度を向上させるプロセスは、AIエージェントの品質管理において非常に有益な知見です。","importance":8},{"title":"Storybook の見た目の差分を GitHub Actions で PR ごとに確認できるようにした","url":"https://zenn.dev/pksha/articles/de30c8af29b068","source":"Zenn","published_at":"2026-12-04 15:16","genre":"web","genre_label":"Web開発・言語","headline":"GitHub ActionsでStorybookのVRTを内製しコストを97%削減","summary":"外部のVRTサービスから内製のGitHub Actionsベースのツールへ移行し、コストを大幅に削減した事例です。ビルド済みのStorybookから差分ギャラリーを生成し、PRコメントにサマリを投稿する仕組みを構築しました。\n\n全Storyを比較するとCIが遅くなるため、依存グラフを用いて変更の影響を受けるStoryのみを抽出する工夫がなされています。モノレポ環境でのパスの扱いや、依存関係の境界を考慮した設計により、実用的な速度と精度を実現しています。","importance":6},{"title":"Pod のメモリについては requests = limits にしろって偉い人が言ってました","url":"https://zenn.dev/ntk221/articles/7ee645d6176432","source":"Zenn","published_at":"2026-12-04 07:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Kubernetesのメモリ管理：requests = limitsにすべき理由","summary":"KubernetesにおけるPodのメモリ設定で「requests = limits」とすべき理由を、スケジューラーの仕組みとオーバーコミットの観点から解説する。kube-schedulerは実使用量ではなくrequestsのみを見て配置を決定するため、limitsがrequestsより大きいとノードのメモリ不足を招くリスクがある。\n\nメモリはCPUと異なり圧縮不可能なリソースであり、不足時にはOOM Killerによるプロセス強制終了が発生する。安定したクラスタ運用のためには、リソースのオーバーコミットを避け、予測可能なリソース割り当てを行うことが推奨される。","importance":9},{"title":"自分で作ったものをやめた話","url":"https://zenn.dev/genda_jp/articles/35b17f3aa32b76","source":"Zenn","published_at":"2026-12-05 08:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"内製かSaaSか：作ったものを「やめる」判断の重要性","summary":"AIの普及により開発が容易になった現代において、作ったものを運用し、必要なくなれば「やめる」という判断の重要性が説かれています。内製した監視基盤やDifyセルフホスト版を終了させた実体験に基づいた考察です。\n\n内製のメリットは、状況に応じて柔軟に撤退やSaaSへの移行ができる点にあります。作るだけでなく、運用コストや必要性を定期的に評価し、ケースバイケースで最適な手段を選択する能力が、エンジニアにとって今後ますます重要になると指摘しています。","importance":6},{"title":"脆弱性判断AI Agentのおかげで安眠できる","url":"https://zenn.dev/wwwave/articles/9ceb0469e24c1e","source":"Zenn","published_at":"2026-12-04 23:58","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"脆弱性判断をAIエージェントに任せ、エンジニアの精神的負荷を軽減","summary":"増加する脆弱性対応に追われるエンジニアが、AIエージェントを活用して影響度調査を自動化し、安眠を手に入れた事例です。インフラ図やAWS CDKコード、プロダクト固有の知見ファイルをAIに読み込ませることで、到達可能性や影響範囲を迅速に判断させています。\n\nAIが初期調査を行うことで、人間は緊急度の判断と優先順位付けに集中できるようになりました。今後はパッケージアップデートの自動化まで視野に入れており、AIによる脆弱性管理の効率化が現実的な解決策として機能しています。","importance":8},{"title":"HTML-in-Canvasで作るアクセシブルなUI","url":"https://zenn.dev/gemcook/articles/css-accessibility-tips5","source":"Zenn","published_at":"2026-12-04 11:58","genre":"web","genre_label":"Web開発・言語","headline":"HTML-in-CanvasでアクセシブルなUIを構築する手法","summary":"Canvas上にHTML要素を描画できる「HTML-in-Canvas」APIを活用し、アクセシビリティを損なわずにリッチなUIを作る方法が解説されています。従来のCanvasでは困難だったキーボード操作やスクリーンリーダーへの対応が、HTML要素をそのまま利用することで容易になります。\n\n星座線を表示するプラネタリウムのデモを通じ、WAI-ARIA属性の活用や、CSSによるフォーカス表示、ResizeObserverによる描画更新など、実用的な実装パターンが示されています。Canvasの表現力とHTMLのアクセシビリティを両立させる新しいアプローチです。","importance":6},{"title":"GitHub - openai/mcpfs: MCP Filesystem Tools","url":"https://github.com/openai/mcpfs","source":"Hatena","published_at":"2026-12-05 09:31","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"MCPサーバーをファイルシステムとしてマウントする「mcpfs」","summary":"OpenAIが公開した「mcpfs」は、一つ以上のMCP（Model Context Protocol）サーバーを読み取り専用のファイルシステムとしてマウントするツールです。Linux FUSEやvirtio-fsを利用し、ローカル環境でMCPリソースやスキルを標準的なUnixツールで操作可能にします。\n\n開発者向けのデモとして提供されており、MCPサーバーのカタログを即座にマウントして、ツールをシェルコマンドとして実行できます。MCPエコシステムの活用範囲を広げ、開発者がより直感的にAIツールを操作・検証できる環境を提供します。","importance":7},{"title":"機械学習エンジニアは「エンジニア」ではないかもしれない──配属1年で変わった、技術と成果への向き合い方","url":"https://zenn.dev/dmmdata/articles/ml-engineer-one-year-in","source":"Zenn","published_at":"2026-12-03 19:26","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"機械学習エンジニアの役割変容：技術から成果へのオーナーシップ","summary":"新卒で機械学習エンジニアとして配属された筆者が、1年4ヶ月の経験を通じて「技術そのもの」から「事業成果」へと仕事の軸足が移った過程を振り返る。当初はモデルの精度向上をゴールとしていたが、現在は売上やUX改善といった成果に責任を持つことが本質であると気づく。\n\nAIコーディングツールの普及により実装のハードルが下がる中、エンジニアには技術を手段として使いこなし、ビジネス価値を最大化するオーナーシップが求められている。キャリア形成におけるマインドセットの転換点を示す。","importance":7},{"title":"この一年、データサイエンスマネージャーの私の仕事はAIで大きく変わった","url":"https://zenn.dev/mkj/articles/deaf2850ac7e69","source":"Zenn","published_at":"2026-12-04 00:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェント活用で進化したデータサイエンスマネージャーの業務","summary":"松尾研究所のデータサイエンスマネージャーが、この1年でAI活用を「壁打ち」から「AIエージェントによる自律的な成果物作成」へと進化させた過程を振り返る。開発プロジェクトのディレクションや資料作成、タスク管理にAIエージェントを組み込むことで生産性を向上させた。\n\nAIに開発を任せ、人間は仕様定義や判断に集中する体制を構築。一方で、AIの出力に依存しすぎることへの懸念も示し、人間のレビューや最終的な磨き込みの重要性を強調している。AI時代におけるマネジメントの役割の変化を体現した内容。","importance":9},{"title":"【おい、MVCに騙されるな】メディプロのゲーム制作を振り返って","url":"https://zenn.dev/sasori_256/articles/20261128-media-prog-practice-reflection","source":"Zenn","published_at":"2026-12-05 00:00","genre":"web","genre_label":"Web開発・言語","headline":"MVCアーキテクチャを全体設計に適用する際の落とし穴と教訓","summary":"大学の演習でMVCアーキテクチャをゲーム開発に導入した際、設計の適用範囲を見誤ったことでリファクタリング地獄に陥った経験談です。MVCはUI層の道具であり、全体設計の骨格に据えるべきではないという結論に至っています。\n\n実物を見ずに構造を決定したことや、層単位での分業が開発のボトルネックとなりました。ソフトウェア開発においては、アーキテクチャの層よりも実機能単位での分割を優先し、MVCはその内側で限定的に使用するのが適切であると説いています。","importance":5},{"title":"家事代行ベアーズ 不正アクセスで鍵管理情報など漏えい | NHKニュース","url":"https://news.web.nhk/newsweb/na/nd-20261204de86630","source":"Hatena","published_at":"2026-12-05 04:53","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"家事代行ベアーズで不正アクセス、顧客情報9万7000人分が漏えい","summary":"家事代行サービス「ベアーズ」が不正アクセスを受け、利用者9万7000人分以上の個人情報が漏えいしたと発表しました。漏えいした情報には氏名、住所、電話番号、メールアドレス、口座情報に加え、鍵管理情報も含まれています。\n\n今回の事案は、物理的な鍵を扱うサービスにおいて、デジタル上のセキュリティ侵害が物理的なセキュリティリスクに直結する深刻なケースです。企業は早急な被害状況の特定と再発防止策の策定が求められます。","importance":8},{"title":"秋田の実家は売れなかった。最後は250万円払って引き取ってもらった - どかれふのExcel画廊","url":"https://www.dokarefu.com/entry/jikkajimai_shobun","source":"Hatena","published_at":"2026-12-03 16:45","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"実家じまいの現実：売却困難な空き家を処分するまでの全記録","summary":"地方の空き家となった実家を処分するまでの苦闘の記録。売却活動から値下げ、最終的にリフォーム会社へ費用を支払って引き取ってもらうまでの経緯を、かかった費用とともに公開する。\n\n不動産市場の現状や、解体費用の高騰、空き家管理の負担など、多くの人が直面しうる「実家じまい」のリアルな課題を浮き彫りにしている。売却以外の選択肢や、専門業者との交渉プロセスなど、相続や空き家問題に悩む層にとって非常に現実的な参考資料となる。","importance":6},{"title":"Antigravity で始めるエージェントスウォーム開発（後編）：12 時間ベンチマークと agy swarm playbook","url":"https://zenn.dev/google_cloud_jp/articles/antigravity-agent-swarm-part2","source":"Zenn","published_at":"2026-12-03 17:17","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Antigravityを用いたエージェントスウォーム開発の最適化手法","summary":"複数のAIエージェントを連携させる「スウォーム開発」において、12時間の長時間実行を安定させるためのプラクティスを解説する。掲示板ベースの管理からGitHub issueを唯一の情報源とする手法へ転換し、タスク管理とマージの競合を解消した。\n\nエージェントにコード作成とレビューのみを専念させ、定型処理はシェルスクリプトに任せることで、開発効率とコード品質を大幅に向上させた。大規模な開発タスクをAIに自律的にこなさせるための具体的なアーキテクチャと運用ルールを提示している。","importance":9},{"title":"今、Storybookのコードレビューでやっていること","url":"https://zenn.dev/skiyaki_dev/articles/a24dc6513b735e","source":"Zenn","published_at":"2026-12-04 18:46","genre":"web","genre_label":"Web開発・言語","headline":"Storybookのコードレビューで「使いやすさ」を人間が確認する手法","summary":"コードの自動レビューをAIに任せ、人間は「Storybookを実際に触って確認しやすいか」という観点に注力するレビュー手法の紹介です。デザイナーやエンジニアがコンポーネントを正しく理解・利用できるかを重視しています。\n\n具体的には、状態ごとのStory分割、Controlsの適切な設定、ダミーデータの具体化などをチェックリスト化しています。コードの正しさだけでなく、UIコンポーネントのドキュメントとしての質を高めることで、開発チーム全体の生産性とデザインの一貫性を向上させる取り組みです。","importance":5},{"title":"脆弱性検知ツール作ってみた","url":"https://zenn.dev/wwwave/articles/25eedc6bb7a468","source":"Zenn","published_at":"2026-12-05 18:14","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"GASとLLMを活用した脆弱性検知ツールの自作でセキュリティ理解を深める","summary":"脆弱性情報のキャッチアップと対応判断の負荷を軽減するため、GAS（Google Apps Script）を用いた脆弱性検知ツールを自作する事例が紹介されました。OSV.devやNVDから情報を取得し、LLMで要約・判定を行うことで、効率的な運用を実現しています。\n\n本ツールでは、KEV（悪用実績）、CVSS（深刻度）、EPSS（悪用可能性）の3指標を用いて通知をフィルタリングしています。単にツールを使うだけでなく、自作を通じて脆弱性評価の仕組みを深く理解できたことが大きな副産物となっており、今後はRSS等からの情報収集自動化も検討されています。","importance":6},{"title":"形式手法特論：Lean における帰納法と Knaster-Tarski の不動点定理 #kernelvm / Kernel VM Study Hokuriku Part 9","url":"https://speakerdeck.com/ytaka23/kernelvm-hokuriku-09-001","source":"Hatena","published_at":"2026-12-05 12:23","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"定理証明支援系Leanにおける帰納法の原理と不動点定理の解説","summary":"数学界で注目を集める定理証明支援系「Lean」において、網羅的な検査を支える帰納法の原理について解説されました。帰納法は単なる反復手続きではなく、束論におけるKnaster-Tarskiの不動点定理を用いて定式化されます。\n\n到達可能な状態の集合を最小不動点として表現することで、定理証明における網羅性の正当性が数学的に担保されます。Leanは関数型プログラミング言語としても利用可能であり、形式手法をソフトウェア開発に応用する動きが加速しています。数学的な厳密さとプログラミングの効率性を両立させるための重要な理論的背景が示されました。","importance":6},{"title":"RustでLaravel作んな、PHPで所有権作んぞ","url":"https://zenn.dev/uzuraming/articles/31049cd841c436","source":"Zenn","published_at":"2026-12-03 19:23","genre":"web","genre_label":"Web開発・言語","headline":"PHPでRustの所有権を再現する：実行時チェックによる実験的試み","summary":"Laravel Rustの登場をきっかけに、PHP 8.3でRustの所有権（Ownership）の概念を再現しようとする実験的な試み。フラグ管理とクロージャを用いることで、moveや借用のルールを実行時に例外として検知する仕組みを実装した。\n\nコンパイル時にチェックを行うRustとは異なり、実行時に違反を検知する力技の実装だが、PHPにおけるメモリ安全や参照管理の理解を深めるための興味深いアプローチである。本番環境での利用よりも、言語仕様の比較や学習目的としての側面が強い。","importance":5}]};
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
