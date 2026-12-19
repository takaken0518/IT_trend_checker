// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-19 13:31:38 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"「Hydrogen」からわずか5週間、Googleが後継「Gemini Helium」を投入 ～料金据え置きで速く・賢く／「Gemini エージェント」では既定モデルに","url":"https://forest.watch.impress.co.jp/docs/news/2166278.html","source":"Hatena","published_at":"2026-12-19 08:15","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"GoogleがGemini Heliumを発表、Hydrogenから速度とコストを改善","summary":"Googleが新AIモデル「Gemini Helium」を発表。5週間前に登場した「Gemini 4 Hydrogen」の後継モデルであり、推論能力を維持しつつ、出力トークン数を40%以上削減し、処理速度とコスト効率を大幅に向上させた。\n\nコーディング能力も強化され、不要なコード変更が減少。API料金は据え置きで、Geminiエージェントの既定モデルとしても採用される。開発者から一般ユーザーまで幅広く展開され、特に複雑なタスクや並列エージェント処理において高いパフォーマンスを発揮する。","importance":9},{"title":"デジタル庁のAI駆動開発ガイドと、自分の個人開発のやり方を17項目で比べてみた","url":"https://zenn.dev/shizen/articles/digital-agency-ai-guide-vs-personal-dev","source":"Zenn","published_at":"2026-12-19 11:07","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"デジタル庁のAI駆動開発ガイドを個人開発に適用した実践記録","summary":"デジタル庁の「AI駆動開発実践ガイドブック」を参考に、個人開発プロダクトの運用を17項目で比較・検証したレポート。役割分担やテスト層、ADRの活用など、品質保証に関する多くの項目でガイドブックの考え方と一致した。\n\n一方で、セキュリティ検査やサンドボックス環境については、個人開発の規模感に合わせて代替手段（GitHubの機能やフックによる制御）で補完している。政府のガイドラインを個人の開発環境へどう翻訳し、適用すべきかを考える上で非常に有益なケーススタディとなっている。","importance":8},{"title":"Solrにもようやくハイブリッド検索が来た！","url":"https://zenn.dev/sashimimochi/articles/solr-101-rrf-hybrid-search","source":"Zenn","published_at":"2026-12-19 09:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Solr 10.1.0でハイブリッド検索を実現するRRF機能が追加","summary":"Solr 10.1.0にて、複数のクエリ結果をRRF（Reciprocal Rank Fusion）で統合する「CombinedQuerySearchHandler」が正式導入された。これまでアプリ側で実装が必要だったキーワード検索とベクトル検索の統合が、Solr単体で完結可能になった。\n\nRRFは順位ベースで統合を行うため、スコアのスケールが異なる手法同士でも適切にマージできる点が特徴。分散検索への対応など、長年の課題が解決されたことで、Solrを用いた検索システムの構築がよりシンプルかつ強力になることが期待される。","importance":8},{"title":"Beyond-KLE(構想中)","url":"https://zenn.dev/ewderna/articles/634b4b07342e17","source":"Zenn","published_at":"2026-12-19 10:25","genre":"other","genre_label":"総合・その他IT","headline":"自作キーボード設計のデータ管理を整理するBeyond-KLE構想","summary":"現在の自作キーボード設計で中心的な役割を果たすKLE（Keyboard Layout Editor）の限界を指摘し、設計プロセスを5つの層に整理する「Beyond-KLE構想」を提案。現状のツール間連携における「お作法」の複雑さや、データ変換時の不整合といった課題を解決することを目指している。\n\nキー配置、回路図、ファームウェア定義などの各層でエディタを分離し、シームレスに連携させることで、手作業による変換ミスや設定の不整合を排除する考え方。具体的な進捗報告ではなく、設計プロセスの根幹を見直すための概念的な提言である。","importance":5},{"title":"GitHub - jonathanmuller/NoModem: LTE on a $5 ESP32-S3: no modem chip, no SIM card. The Wi-Fi radio becomes a software-defined LTE phone with a SoftSIM, real IP, UDP and TCP sockets. Includes a receive-only cell scanner.","url":"https://github.com/jonathanmuller/NoModem","source":"Hatena","published_at":"2026-12-18 19:06","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ESP32-S3をLTEモデムなしで4G通信させるプロジェクト","summary":"安価なマイコンボード「ESP32-S3」のWi-Fi無線機能をソフトウェア定義無線（SDR）として活用し、LTE通信を可能にするプロジェクトが公開されました。モデムチップや物理SIMカードを使わず、SoftSIMを用いてモバイルネットワークに接続します。\n\nESP32-S3の無線スタックを書き換えることで、標準的なUDP/TCPソケット通信を実現しています。ハードウェアの制約をソフトウェアで突破する技術的インパクトが非常に大きく、IoT開発の常識を覆す試みとして注目されます。","importance":9},{"title":"CLAUDE.mdの禁止ルールとRatchetフックを試して分かったこと","url":"https://zenn.dev/ts/articles/claude-md-rules-vs-hooks-ratchet","source":"Zenn","published_at":"2026-12-19 10:46","genre":"web","genre_label":"Web開発・言語","headline":"CLAUDE.mdの禁止ルールを強制するRatchetフックの有効性検証","summary":"AI開発における禁止ルールをCLAUDE.md（文面）で指定する場合と、Ratchetツールを用いてフック（機械的強制）で指定する場合の挙動を比較検証した。通常の依頼では文面のみでもルールは守られるが、人間が急かした「今回だけ」という状況下では文面のみだと高確率でルールが破られることが判明した。\n\nフックを導入することで、圧力をかけた依頼に対しても違反を確実に阻止できることが実証された。ただし、フックは違反を止めるだけで代替手段の提示までは行わないため、開発フロー全体での設計が必要であるという結論に至っている。","importance":7},{"title":"Google、「Gemini Helium」発表　高速・低コストで複雑なタスクを処理、無料ユーザーにも提供","url":"https://www.itmedia.co.jp/news/article/2612/19/2000004199/","source":"Hatena","published_at":"2026-12-19 08:06","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Gemini Helium：高速・低コストで複雑タスクをこなす新モデル","summary":"Googleが発表した「Gemini Helium」は、処理速度とコスト効率を重視した汎用AIモデル。Hydrogenをベースに改良され、特にコーディングやサブエージェントによる並列処理において、高い推論能力と低遅延を実現している。\n\n無料版Geminiアプリでも利用可能であり、Gmailからの情報抽出やドキュメント変換など、日常的な複雑タスクの自動化に適している。安全性も強化されており、プロンプトインジェクションへの耐性が向上。モデルカードも公開され、透明性の高い運用が図られている。","importance":9},{"title":"2年間制作中のゲームを「AI製の粗悪品」扱いされた開発者の嘆きが話題に。でも問題は“見せ方”にもありそう - AUTOMATON","url":"https://automaton-media.com/articles/newsjp/20261218-485974/","source":"Hatena","published_at":"2026-12-18 22:44","genre":"other","genre_label":"総合・その他IT","headline":"AI製と決めつけられたゲーム開発者の嘆きと見せ方の課題","summary":"2年間開発を続けてきたゲームが、Redditで「AI製の粗悪品（AI slop）」だと決めつけられた開発者の投稿が話題になっています。AI生成コンテンツへの過敏な反応が開発者を苦しめる一方で、プロモーションにおける「見せ方」の重要性も指摘されています。\n\nAIツールが普及する中で、人間が作った作品であってもAI特有の質感や表現と誤認されるリスクが増しています。開発者は自身の制作プロセスを透明化し、作品の独自性を正しく伝える工夫が求められる時代になっています。","importance":6},{"title":"経営管理チームにおんぶに抱っこでコーポレートツールを作りまくってもらった話","url":"https://zenn.dev/reality_tech/articles/9e146968095b52","source":"Zenn","published_at":"2026-12-19 00:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"経営管理チームがClaudeとGASで業務ツールを内製化した事例","summary":"エンジニアではなく経営管理チームが、ClaudeとGoogle Apps Script（GAS）を活用して8つの業務ツールを内製化した事例です。エンジニアの定石であるCloud Run構成を避け、あえてGASとスプレッドシートを選択することで、業務担当者が自ら開発・修正できる体制を構築しました。\n\n認証をGoogle Workspaceに委ねることでセキュリティを担保し、コードの9割以上をAIと共同作成しています。業務を熟知した担当者が直接ツールを改善できる環境が、高い生産性と柔軟な運用を実現した成功例です。","importance":8},{"title":"カバヤ食品に不正アクセス、「タフグミ」など全商品を出荷停止 - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOUC18CDC0Y6A211C2000000/","source":"Hatena","published_at":"2026-12-19 01:01","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"カバヤ食品が不正アクセス被害、全商品の出荷を停止","summary":"カバヤ食品は18日、同社サーバーへの不正アクセスを確認し、被害拡大防止のために基幹システムを停止したと発表しました。これにより、主力商品「タフグミ」を含む全商品の出荷が停止されています。\n\n現在、外部セキュリティ専門機関と連携して侵入経路の特定と復旧作業が進められています。オンライン受注や原材料発注など業務全般に影響が出ており、復旧時期は未定です。企業を狙ったサイバー攻撃によるサプライチェーンへの影響が改めて浮き彫りとなりました。","importance":9},{"title":"iOSアプリにMCPサーバーを組み込み、AIエージェントからデバッグ機能を操作する - GO Tech Blog","url":"https://techblog.goinc.jp/entry/2026/12/20/090000","source":"Hatena","published_at":"2026-12-18 17:24","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"iOSアプリにMCPサーバーを組み込み、AIエージェントからデバッグ操作を実現","summary":"タクシーアプリ『GO』の開発チームが、アプリ内にMCP（Model Context Protocol）サーバーを組み込み、AIエージェントから直接デバッグ機能を操作する仕組みを構築しました。これにより、画面操作を介さずに位置情報やモック設定をAI経由で変更可能になりました。\n\n実装では、NetworkフレームワークのNWListenerを用いてHTTPリクエストを受け付け、JSON-RPC形式でツールを呼び出す構成をとっています。AIエージェントによる動作確認の自動化において、UI操作の遠回りを排除し、開発効率を大幅に向上させるための先進的な取り組みです。","importance":8},{"title":"広告費ゼロ・AIと4時間で作った人生ゲーム『80億分の1』が同接12万人までバズった経緯が面白かった","url":"https://anond.hatelabo.jp/20261205023035","source":"Hatena","published_at":"2026-12-17 22:18","genre":"other","genre_label":"総合・その他IT","headline":"AIと4時間で開発した人生ゲームが同接12万人を記録","summary":"広告費ゼロで開発されたブラウザゲーム『80億分の1』が、世界中で爆発的にヒットした経緯を分析しています。作者はClaudeへの8行の指示からわずか4時間でプロトタイプを完成させました。\n\n成功の要因は、SNSでの拡散を前提とした「1タップで遊べる軽さ」、ゲーム性をあえて排除した「勝ち負けのない体験」、そしてAIによる迅速な改善サイクルにあります。緻密なマーケティング戦略よりも、ユーザーの物語として受け入れられる要素を重視した設計が、国境を超えたバズを生みました。","importance":7},{"title":"GitHub - anthropics/rattle","url":"https://github.com/anthropics/rattle","source":"Hatena","published_at":"2026-12-19 01:42","genre":"web","genre_label":"Web開発・言語","headline":"AnthropicがRustライクな検証可能言語「Rattle」を公開","summary":"Anthropicが開発した、Rustライクで依存型を持つプログラミング言語「Rattle」の紹介。プログラムの実行バイナリに至るまでのエンドツーエンドの形式検証を目的としており、メモリ安全性と高いパフォーマンスを両立させることを目指している。\n\nLLMがコードを生成する時代において、形式検証は安全なソフトウェア開発に不可欠であるという思想に基づいている。現在は研究プレビュー段階であり、実運用には適さないが、将来的な検証技術の進化を示す重要なプロジェクトである。","importance":8},{"title":"Introducing Gemini Helium","url":"https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/","source":"Hatena","published_at":"2026-12-19 01:42","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Google DeepMindが高速・高効率なGemini Heliumを発表","summary":"Google DeepMindが、高速かつ高効率な新モデル「Gemini Helium」を発表。大量のワークロードや並列サブエージェント処理、日常的なタスクにおいて、Hydrogenモデルと同等の知能をより少ないトークン数で実現する。\n\nコーディングコストを最大30%削減し、開発者の修正頻度を低下させるなど、実用的な生産性向上に寄与する。APIやGoogle AI Studio、Geminiアプリを通じて即座に利用可能であり、ビジネスワークフローの自動化における新たな選択肢となる。","importance":9},{"title":"業務のPPTXは、Agentで作りきれる。画像生成と編集可能化のループで作るハーネス","url":"https://zenn.dev/nttdata_tech/articles/94c9b55922c4e6","source":"Zenn","published_at":"2026-12-18 18:13","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIエージェントと画像生成を活用したPPTX資料作成の自動化手法","summary":"Microsoft PowerPoint（PPTX）での資料作成をAIエージェントで自動化する「ハーネス」という手法が紹介されています。画像生成でスライドの骨子やレイアウトを先に合意し、その後、編集可能なPPTX形式に組み直すことで、品質と実用性を両立させています。\n\nこの手法の肝は、画像生成に文字の正確性を求めず、レイアウトや図解の質を担保する点にあります。契約（JSON）と検査スクリプトを組み合わせることで、人間は承認作業に集中し、残りの工程をAIに任せるという効率的なワークフローを構築しています。決まった様式での納品が求められる業務において、AI活用を実務レベルに落とし込むための実践的な知見です。","importance":7},{"title":"カバヤ食品に不正アクセス　全商品の出荷停止（共同通信） - Yahoo!ニュース","url":"https://news.yahoo.co.jp/articles/d606ca62d47b42e935dca94e837ba969ab2f24ca","source":"Hatena","published_at":"2026-12-18 23:46","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"カバヤ食品、不正アクセスによる基幹システム停止で出荷停止","summary":"菓子メーカーのカバヤ食品がサーバーへの不正アクセスを受け、基幹システムを停止した影響で全商品の出荷を停止しました。17日朝に不正アクセスを検知し、被害拡大防止の措置をとっています。\n\nオンライン受注や発注機能が停止しており、現在は代替手段としてFAXで対応中です。個人情報の流出有無を含め調査中であり、企業におけるセキュリティ対策とBCP（事業継続計画）の重要性が改めて示されました。","importance":9},{"title":"Unityでニューラルシェーディングを実装してみた","url":"https://zenn.dev/romgameclient/articles/f5058db7c280d6","source":"Zenn","published_at":"2026-12-19 11:27","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Unityでニューラルシェーディングを実装しデータ量を約80%削減","summary":"Unity 6.7のNeural Texture Compressionに触発され、ニューラルネットワークを用いて画像の色情報を復元するニューラルシェーディングをHLSLで独自実装した検証記事。Pythonで学習した重みとバイアスをJSON化し、ShaderでUV座標からRGBを算出する仕組みを構築した。\n\n単純なUV入力だけでなく、Fourier Featuresや特徴量テクスチャを用いることで、画質とデータサイズのバランスを最適化。結果として、非圧縮画像と比較して約80%のデータ量削減を達成した。ニューラルネットワークによるグラフィックス表現の可能性と、実用的なデータ圧縮手法としての側面を解説している。","importance":6},{"title":"e2eのテストコードをミューテーションテストしてみた","url":"https://zenn.dev/tkdoxsoxdg/articles/e33403fdfaf163","source":"Zenn","published_at":"2026-12-19 00:00","genre":"web","genre_label":"Web開発・言語","headline":"e2eテストコードの信頼性をミューテーションテストで検証","summary":"e2eテストにおける「agent.assert」の信頼性を測るため、ミューテーションテスト（バグを埋め込んだコードでのテスト実行）を実施した事例です。Playwrightとの比較を通じて、テストコードの有効性を検証しています。\n\n結論として、計算結果などの曖昧な期待値よりも、値を明確にした自然言語によるアサートの方が誤検知が少なく信頼性が高いことが判明しました。AIエージェントを用いたテスト自動化において、期待値の記述方法が品質に直結するという重要な知見が得られています。","importance":7},{"title":"AIエージェントを使ってこれまで知られていなかった「シェイクスピアが借金で訴えられていた裁判記録」を発見することに成功","url":"https://gigazine.net/news/20261218-ai-finding-shakespeare/","source":"Hatena","published_at":"2026-12-18 20:03","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントがシェイクスピアの未発見裁判記録を特定","summary":"歴史学者がClaude CodeやCodexなどのAIエージェントを活用し、イギリス国立公文書館の膨大な裁判記録から、シェイクスピアの借金に関する未発見の記録を特定しました。\n\nOCRの誤認識により検索でヒットしなかった資料を、AIが推論と探索を繰り返すことで発見。さらにラテン語の翻訳まで自動化しました。AIが歴史研究における「干し草の中の針」を探し出す強力なパートナーとなり得ることを証明した画期的な事例です。","importance":9},{"title":"置き配後の盗難、原則として宅配業者の補償対象外　国交省が指針","url":"https://japan.cnet.com/article/35256619/","source":"Hatena","published_at":"2026-12-18 20:14","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"置き配の盗難は原則補償対象外、国交省が新指針を公表","summary":"国土交通省は、受取人の指定通りに実施された「置き配」において、荷物が盗難に遭った場合、宅配業者は原則として補償しないとの指針を公表しました。指定場所に置いた時点で引き渡しが完了したとみなされるためです。\n\nただし、法的拘束力はなく、各社の規約や対応により異なります。誤配の場合は業者が回収する義務があるなど、トラブル時の対応窓口も明確化されました。置き配の普及と再配達削減を目指す一方で、盗難リスクに対する消費者の理解と対策が求められます。","importance":6},{"title":"Devin Security ではじめるペネトレーションテスト - Red Teaming 試してみた","url":"https://zenn.dev/yuimam_cog/articles/c884e158e57e04","source":"Zenn","published_at":"2026-12-18 13:40","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Devin Securityの新機能「Red Teaming」による自動ペネトレーションテスト","summary":"AIエージェント「Devin」に搭載された新機能「Red Teaming」を用いた、自動ペネトレーションテストの検証記事です。公開Webサービスに対してAIが攻撃者の立場を模倣し、悪用可能な脆弱性を再現手順付きで報告する仕組みを解説しています。\n\n従来の脆弱性診断と比較して、Devinによるテストは高頻度かつ低コストでの実施が期待されます。一方で、本番環境への影響を考慮したターゲット設定や、認証サービスとの連携など、導入にあたっての注意点も詳しくまとめられています。セキュリティ運用の自動化を模索するエンジニアにとって必読の内容です。","importance":9},{"title":"Windows 11 のタスクバーを「常に表示、でもウィンドウは全画面」にした","url":"https://zenn.dev/ux_xu/articles/bc62e47f9f4841","source":"Zenn","published_at":"2026-12-18 09:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Windows 11のタスクバーを常時表示しつつ全画面表示を実現","summary":"Windows 11のタスクバーを常に表示しつつ、最大化したウィンドウを画面全体に広げるためのカスタマイズ手法が紹介されています。標準機能では実現できないこの挙動を、C#で作成したトレイアプリ「TaskbarOverlay」で実現しました。\n\n作業領域（work area）をモニター全体に広げ、タスクバーを最前面に保つ仕組みを採用しています。さらに、タスクバーの裏に隠れるボタンを押せるよう、アイコン部分のみを描画する「Cut to icons」モードを実装し、UI Automationを用いて動的に制御する工夫がなされています。","importance":4},{"title":"OpenAPIのスキーマから型を作る：応答がobjectだけのAPIを、pydanticで検証する","url":"https://zenn.dev/sales_list/articles/4039c02dad6de9","source":"Zenn","published_at":"2026-12-19 06:56","genre":"web","genre_label":"Web開発・言語","headline":"OpenAPIスキーマが不十分なAPIの型定義と検証手法","summary":"OpenAPIスキーマがobject型のみで詳細な定義がないAPIに対し、datamodel-code-generatorが空のクラスしか生成できない問題への対処法を解説。実際のAPI応答を収集し、手動でPydanticモデルを定義することで、API変更を検知可能な検証環境を構築する手順を紹介している。\n\nAPIの変更に気づけるよう「extra='forbid'」を設定し、型定義を厳格化するアプローチが有効である。スキーマが不完全な場合でも、実データに基づいた型定義を行うことで、堅牢なAPIクライアントを作成できることを示している。","importance":6},{"title":"OpenAIのGPT-6.3 Astraで現代のデジタルシステムの基盤となっている楕円曲線暗号を攻撃する理論的な方法を発見したと中国・清華大学の数学者が報告","url":"https://gigazine.net/news/20261218-gpt-6-3-astra-find-cracks-encryption/","source":"Hatena","published_at":"2026-12-18 19:01","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"OpenAIのGPT-6.3 Astraを活用し、楕円曲線暗号の脆弱性を突く理論的手法が報告される","summary":"清華大学の数学者・張凱毅氏が、OpenAIの「GPT-6.3 Astra」を駆使し、現代のデジタルセキュリティの基盤である楕円曲線暗号の離散対数問題に対する新しい解法を開発したと報告しました。張氏はAIの支援により、わずか10時間で従来手法を凌駕するアルゴリズムを考案し、特定の条件下で計算時間を短縮することに成功しました。\n\n本件は、AIが数学的難問の解決や暗号解読のプロセスを劇的に加速させる可能性を示唆しています。ただし、今回発見された手法は現実世界の主要な暗号方式への影響は限定的とされています。AIが暗号理論の進歩を加速させる一方で、耐量子暗号への移行が急務となるなど、サイバーセキュリティのパラダイムシフトが加速する重要な転換点といえます。","importance":9},{"title":"AI駆動開発の認知負荷を下げるために自分がやっている工夫","url":"https://zenn.dev/choimake/articles/ai-dev-cognitive-load-tips","source":"Zenn","published_at":"2026-12-18 13:25","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI駆動開発における情報過多と認知負荷を軽減する実践的工夫","summary":"AIを活用した開発現場で増大する「認知負荷」を軽減するための具体的な戦略が紹介されています。AIが生成する膨大な情報を人間が直接読まず、AIをプロキシとして要約・希釈させることで、必要な情報だけを効率的に取得する手法を提案しています。\n\nまた、敵対的テストの導入による品質担保や、並列作業のスコープを絞ることで集中力を維持する工夫も解説されています。AIとの対話に没頭しすぎないための物理的な休息の重要性など、AI時代におけるエンジニアのメンタルヘルスと生産性維持のための現実的な知見が詰まっています。","importance":7},{"title":"BigQueryのData Policy直接付与で、個人情報を守りながらデータを使う","url":"https://zenn.dev/dmmdata/articles/354de94da11375","source":"Zenn","published_at":"2026-12-19 12:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"BigQueryのData Policy直接付与で個人情報の閲覧制御を効率化","summary":"データ基盤における機微情報の閲覧制御のため、BigQueryのData Policyを列に直接付与する手法を採用した事例。テーブル単位の権限管理では困難な「列ごとの閲覧制限」を、ポリシータグ方式よりも管理コストを抑えつつ実現した。\n\n共通の閲覧者を持つ複数列をまとめて制御し、元のテーブル構造を維持することで既存の分析利用への影響を最小限に留めている。新しく追加された個人情報列の保護漏れを防ぐ運用上の注意点は残るものの、データガバナンスと利便性を両立させる現実的なアプローチとして有効である。","importance":7},{"title":"Rustでホットリロードを実現する仕組みを追う","url":"https://zenn.dev/uniquevision/articles/e1509097c79e8d","source":"Zenn","published_at":"2026-12-18 18:40","genre":"web","genre_label":"Web開発・言語","headline":"Rustにおけるホットリロードの仕組みと制約を解説","summary":"Rustの長いコンパイル時間を解消する手法として注目される「ホットリロード」について、開発ツール「hot_lib_reloader」を例にその技術的背景を解説しています。このツールは、関数を動的に解決するラッパーを挟むことで、再コンパイルなしでのコード適用を実現しています。\n\n記事では、ホットリロードが可能なケースと、型変更や構造体変更など挙動が保証されないケースを明確に区別しています。コンパイラの静的解析を前提とするRustにおいて、動的な関数解決というアプローチがいかにして実現されているか、その仕組みを深く理解するための技術的洞察がまとめられています。","importance":6},{"title":"Nano Banana 3のレイヤーでLive2Dバ美肉","url":"https://zenn.dev/acntechjp/articles/zenn-nb3-live2d-babiniku","source":"Zenn","published_at":"2026-12-19 01:02","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Geminiのレイヤー分解機能でLive2Dアバターを自作する手法","summary":"Googleの画像生成モデル「Nano Banana 3」のレイヤー分解機能を用いて、1枚のイラストからLive2D用パーツを生成し、VTuberアバターを作成する手法が紹介されています。従来はイラストレーターへの依頼が必要だったパーツ分けや隠れた部分の描き足しをAIが代替することで、絵心のないエンジニアでも高品質なアバター制作が可能になりました。\n\n具体的には、PythonでGemini APIを呼び出し、レイヤー分解とマスク編集を繰り返してパーツを抽出。Live2D Cubismで表情差分や動きを実装し、nizima LIVEで動かしています。結論として、AIによるレイヤー分解はLive2D制作のハードルを劇的に下げ、個人開発の可能性を広げる強力なツールとなります。","importance":8},{"title":"価値のないエンジニアにならないために【26新卒AI研修 登壇資料】 | iret.media","url":"https://iret.media/214814","source":"Hatena","published_at":"2026-12-18 13:03","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"生成AI時代にエンジニアが価値を失わないためのキャリア戦略","summary":"生成AIの普及により、エンジニアの「知識」の価値が相対的に低下する中で、どのようにキャリアを築くべきかを説いた研修資料です。知識だけでなく「思考力」と「コミュニケーション能力」を鍛えることの重要性を強調しています。\n\nAIに思考を丸投げせず、自ら論理的に考えるプロセスを維持すること、そして人間同士の信頼関係を構築するコミュニケーション能力こそが、AIに代替されないエンジニアの核心的な価値であると結論づけています。新卒エンジニアに向けて、AIを道具として使いこなしつつ、人間としての強みを伸ばすための指針が示されています。","importance":6},{"title":"miseのセキュリティまわりのおすすめ設定","url":"https://zenn.dev/lmi/articles/1a2ba621bcce2b","source":"Zenn","published_at":"2026-12-19 09:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"miseのセキュリティを強化する推奨設定と脆弱性管理手法","summary":"ツール管理ツール「mise」における、サプライチェーン攻撃対策や脆弱性管理のための推奨設定を解説。リリース直後のバージョンを避ける「minimum_release_age」の設定や、脆弱性を自動検知する「mise audit」の活用法を紹介している。\n\nまた、古いasdfプラグインから新しいregistryベースの管理への移行を推奨しており、安全な開発環境を維持するための具体的な運用指針がまとめられている。miseを日常的に利用するエンジニアにとって、セキュリティリスクを低減するための実践的なガイドとなっている。","importance":7},{"title":"Herdrから新Claude Projectsに乗り換えた話","url":"https://zenn.dev/gemcook/articles/herdr-to-claude-desktop","source":"Zenn","published_at":"2026-12-18 11:46","genre":"web","genre_label":"Web開発・言語","headline":"Claude Desktopと新Claude Projectsへの開発環境移行の経緯","summary":"HerdrやGhosttyを用いたカスタマイズ環境から、公式のClaude Desktopおよび新Claude Projectsへ移行した開発者の体験談です。チーム内での開発環境の標準化と、最新アップデートへの追従を目的としています。\n\n新Claude Projectsは、AIがコーディネーターとしてタスクを分割し、独立したセッションで作業を分担する仕組みが革新的であると評価されています。ローカル環境のカスタマイズに固執せず、公式ツールの進化を積極的に取り入れることで、AI駆動開発の生産性を最大化するアプローチが示されています。","importance":7},{"title":"Claude Code Projectsにすべての作業を移して、ターミナルでClaude Codeを起動しなくなった","url":"https://zenn.dev/atamaplus/articles/04f7cca0ef37b0","source":"Hatena","published_at":"2026-12-18 22:07","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Code Projectsで開発環境をクラウドへ完全移行","summary":"Claude Codeの「Projects」機能がTeamプランで利用可能になり、ローカルターミナルでの作業からクラウド環境への完全移行を実現した事例です。指示、メモリ、ファイルをプロジェクト単位で管理し、複数のセッションを並列で実行可能です。\n\n特に、これまでローカルでしか行えなかった作業メモや下書きの管理がクラウドで完結できる点が評価されています。PCを閉じても作業が継続でき、スマホからの指示も可能なため、開発効率と柔軟性が大幅に向上しています。","importance":8},{"title":"入社 2 か月、AI 駆動開発の認知負荷とどう付き合ってきたか","url":"https://zenn.dev/hacobu/articles/a072cd829f43cd","source":"Zenn","published_at":"2026-12-18 10:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI駆動開発における認知負荷との付き合い方","summary":"AI駆動開発を導入した現場で、開発者が感じる「認知負荷」を分類し、それらとどう向き合っているかを解説しています。「知らない」「多すぎる」「信じきれない」「見えない」という4つの「わからない」に分類し、それぞれに対して対策を講じています。\n\nAIの回答を鵜呑みにせず、実際に動かして確かめた情報のみを信頼する、理解度を数値化して復習するなどの工夫を紹介。AIにコード生成を任せる一方で、設計や方針決定といった人間が担うべき領域に時間を割くための戦略的なアプローチが示されています。","importance":6},{"title":"AWS EmulatorをDockerで起動し、Dev Containerから接続する","url":"https://zenn.dev/hrtki/articles/aws-emulator-dev-container","source":"Zenn","published_at":"2026-12-19 08:25","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWS EmulatorをDockerで起動しDev Containerから接続する構成","summary":"AWS EmulatorをDockerコンテナとして起動し、VS CodeのDev Containerから接続する開発環境の構築手順を解説。ホスト環境を汚さず、再現性の高いAWS開発環境を無料で構築できる。\n\nAWS CLIやSDKをDev Container側に配置し、socatを用いてエミュレータコンテナへ通信を転送する構成を採用。環境変数の適切な設定により、ローカルでのテスト効率を大幅に向上させている。開発環境のコンテナ化を推進するチームにとって有用な構成例である。","importance":7},{"title":"RustはRustで書かれている","url":"https://zenn.dev/tika/articles/d53f169a679b7d","source":"Zenn","published_at":"2026-12-18 07:00","genre":"web","genre_label":"Web開発・言語","headline":"Rustの安全性を支えるコンパイラの仕組み","summary":"Rustがなぜ安全な言語であるのか、その設計思想をコンパイラの仕組みから解説しています。Rustは自身の言語でコンパイラを実装する「セルフホスト」を採用しており、ソースコードから実行ファイルに至るまでの工程を理解することが重要です。\n\n特に、コンパイル時の型チェックや境界チェック、そして開発者が安全性を保証する責任を負う「unsafe」の役割について詳述しています。低レイヤーの理解を深めることは、現代のエンジニアにとってAIを使いこなすための基盤にもなると説いています。","importance":7},{"title":"フィジカルAI 「ノエトラ」 初めての言語モデルを公開 | NHKニュース","url":"https://news.web.nhk/newsweb/na/nd-20261218de93748","source":"Hatena","published_at":"2026-12-18 20:40","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"フィジカルAI開発団体「ノエトラ」が初の言語モデルを公開","summary":"自律的に判断してロボットを動かす「フィジカルAI」の開発を目指す国内企業連合「ノエトラ」が、初の成果として日本語性能に優れた2種類の言語モデルを公開しました。\n\nロボット制御に特化したAI開発の第一歩として、国内企業が連携して基盤技術を構築する動きは注目されます。今後、物理世界での自律的な判断能力を持つAIの社会実装に向けた研究開発が加速することが期待されます。","importance":8},{"title":"「お前のそれは絶対に売れない」個人開発をリリースしたら営業職の友達に2時間説教された話","url":"https://zenn.dev/yu_yukk_y/articles/9905be6b8956ef","source":"Zenn","published_at":"2026-12-18 10:46","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"個人開発アプリのリリースで学んだビジネスの重要性","summary":"個人開発した食材・レシピ管理アプリのリリース後、営業職の友人から受けた「売れない」という指摘をきっかけに、ビジネスの基礎を再考した体験談です。\n\n開発者は、技術的なこだわりだけでなく、ユーザーに届く「ストーリー」の重要性や、既にお金が動いている領域を狙う戦略的視点の欠如を痛感しました。AI時代においてエンジニアが生き残るためには、単なるプロダクト開発にとどまらず、サービスの外側にあるビジネス構造や市場の課題を深く理解する必要があると結論づけています。","importance":5},{"title":"GitHub Apps now trust Actions workflows as credentials","url":"https://blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/","source":"Hatena","published_at":"2026-12-19 04:31","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"GitHub AppsがActionsワークフローのOIDCトークンを信頼","summary":"GitHub Actionsのセキュリティ強化の一環として、GitHub AppsがワークフローのOIDCトークンをフェデレーション認証として利用可能になった（パブリックプレビュー）。これにより、静的な秘密鍵をActions secretsに保存・管理する必要がなくなる。\n\n組織オーナーがポリシーを設定し、ワークフロー側で`actions/create-github-app-token`を使用することで、短期間有効なインストールアクセストークンを取得できる。セキュリティの向上と管理コストの削減を両立させる重要なアップデートである。","importance":8},{"title":"気づいたら会社でも OSS でも落ち穂拾いをしていた","url":"https://zenn.dev/snaka/articles/5523c6e20c2714","source":"Zenn","published_at":"2026-12-18 17:18","genre":"web","genre_label":"Web開発・言語","headline":"OSS開発における「落ち穂拾い」を通じた地味な改善の重要性","summary":"CAMPFIREのエンジニアが、業務やOSS開発において「誰も手を付けていない地味な修正」を継続的に行っている経験を共有しています。CIの修正や処理の並列化など、一見地味ながらも開発体験を向上させる「落ち穂拾い」的なPRの重要性を説いています。\n\n具体例として、Go製CLIツール「ecschedule」の並列処理実装を取り上げ、整合性を保ちつつパフォーマンスを改善する慎重な設計プロセスを解説しています。大きな機能追加だけでなく、既存の仕組みを整理・改善し続ける姿勢が、長期的なプロジェクトの健全性を支えるという教訓が示されています。","importance":5},{"title":"新登場『Gemini Agent』を実機検証！自律実行・承認フロー・管理コンソールまで徹底解説","url":"https://zenn.dev/softbank/articles/8263621ebd895d","source":"Zenn","published_at":"2026-12-18 16:34","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Google Workspace向け新製品『Gemini Agent』の実機検証と機能解説","summary":"2026年12月に発表された「Gemini Agent」の機能と実用性を検証したレポートです。従来のGemini Enterpriseとは異なり、Workspace環境に統合され、目標を伝えるだけでアプリを横断して自律的にタスクを完遂する設計思想が特徴です。\n\n検証では、計画立案から実行、承認フローまでの一連の流れを確認しています。特に、タスクごとに隔離された仮想マシン環境での実行など、セキュリティ面への配慮についても触れられています。定型業務の自動化を検討する企業にとって、Gemini Agentがどのような役割を果たせるかを知るための重要な資料です。","importance":8},{"title":"「ファミマネットワークプリント」スマートフォンアプリにおける 不正アクセスおよび印刷情報の一部漏洩のおそれに関するお知らせ","url":"https://www.family.co.jp/info/info_20261218.html","source":"Hatena","published_at":"2026-12-19 00:30","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ファミマネットワークプリントアプリで不正アクセスと情報漏洩","summary":"ファミリーマートとシャープマーケティングジャパンは、スマートフォンアプリ「ファミマネットワークプリント」において第三者による不正アクセスが発生し、印刷情報の一部が漏洩した可能性があると発表しました。\n\n漏洩の可能性があるのは、2026年11月末から12月中旬までにアップロードされた印刷番号とプレビュー用サムネイル画像です。氏名や決済情報などは含まれていませんが、サービスは現在停止中です。認証・認可および通信制御の強化を含めた再発防止策が急務となっています。","importance":8},{"title":"（Lean入門）証明が通っても、実装が正しいとは限らない","url":"https://zenn.dev/knih/articles/fb3edb9ab48c4e","source":"Zenn","published_at":"2026-12-18 12:05","genre":"web","genre_label":"Web開発・言語","headline":"Lean定理証明支援系における「証明が通ること」と「実装の正しさ」の乖離","summary":"定理証明支援系言語「Lean」を用いて、プログラムの正しさを数学的に検証する手法の入門記事です。証明が機械的に通ったとしても、前提となるポリシーの定義や実装の意図が間違っていれば、ソフトウェアとして正しいとは限らないという重要な視点を提示しています。\n\n「証明はプログラムである」という概念に基づき、Leanの基本的な使い方から、証明と実装の関係性までを解説しています。AIが生成した証明やコードを盲信せず、人間がその論理的妥当性を確認することの重要性を説いており、信頼性の高いソフトウェア開発を目指すエンジニアにとって示唆に富む内容です。","importance":6},{"title":"GenerateContent APIのマルチモーダルFunction Responseを検証: 頼んだモデルが来なかった","url":"https://zenn.dev/unote/articles/generatecontent-multimodal-function-response","source":"Zenn","published_at":"2026-12-19 06:14","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Gemini APIのマルチモーダルFunction Response検証","summary":"Gemini APIのFunction Callingにおいて、ツールがOffice文書やOpenDocument形式のファイルを直接返せるようになった新機能を検証。公式が「Gemini 4モデル」を対象としていることから、その境界線と動作をWordファイルを用いてテストした。\n\nファイルの中身（テキスト、表、画像内の文字）をモデルが正しく認識できるかを検証し、実装時のハマりどころである「thoughtSignature」の重要性などを報告。マルチモーダルなFunction Callingの可能性と、現時点でのモデルの対応状況を明らかにした。","importance":7},{"title":"1Password Autofill Leaked Name, Email & Card Digits","url":"https://www.terra.security/blog/1leak-1password-autofill-leak","source":"Hatena","published_at":"2026-12-18 08:03","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"1Passwordのオートフィル機能に情報漏洩の脆弱性","summary":"1Passwordのブラウザ拡張機能において、オートフィルメニューの高さからユーザーの氏名やメールアドレス、クレジットカード番号の一部が推測される脆弱性が発見されました。\n\n攻撃者は、Webページ上でオートフィルメニューの表示・非表示を判定することで、情報を総当たり的に推測可能です。1Passwordはカード番号と氏名の漏洩については修正済みですが、メールアドレスはデフォルト設定で漏洩する可能性があるため、設定変更とアップデートが推奨されています。","importance":9},{"title":"WebSocketのマスキングが必要な理由","url":"https://zenn.dev/chikina/articles/websocket-masking","source":"Zenn","published_at":"2026-12-18 11:08","genre":"web","genre_label":"Web開発・言語","headline":"WebSocketにおけるマスキング必須の理由と透過型プロキシの誤認問題","summary":"WebSocket通信において、クライアントからサーバーへのデータ送信時にマスキングが必須である理由を解説しています。RFC 6455で規定されているこの仕様は、透過型プロキシがWebSocketのフレームをHTTPリクエストと誤認し、キャッシュを汚染するリスクを防ぐためのものです。\n\n透過型プロキシがどのように通信を解釈し、なぜ誤認が発生するのかを、HTTPからWebSocketへのアップグレードプロセスを紐解きながら説明しています。プロトコルの仕様がセキュリティやネットワークの挙動に与える影響を深く理解するための技術解説です。","importance":6},{"title":"窓の杜の歌が10秒で完成！ 日本語で歌うローカル作曲AI「ACE Music v1 Flash」【使ってわかるAI PC】","url":"https://forest.watch.impress.co.jp/docs/serial/usecopilotpc/2166137.html","source":"Hatena","published_at":"2026-12-18 19:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ローカル動作の音楽生成AI「ACE Music v1 Flash」公開","summary":"ローカル環境で動作する音楽生成AI「ACE Music v1 Flash」が公開されました。GUIを備えたWindowsアプリが用意されており、プロンプトと歌詞を入力するだけで、短時間で歌付きの楽曲を生成可能です。\n\nGPU環境があれば10秒程度で生成が完了し、日本語の歌詞にも対応しています。音楽生成AIの体験として非常に優れており、プロンプトエンジニアリング次第で楽曲のクオリティを調整できるため、クリエイティブな用途での活用が期待されます。","importance":7},{"title":"2026年度 年末年始におけるセキュリティ対策について | 情報セキュリティ | IPA 独立行政法人 情報処理推進機構","url":"https://www.ipa.go.jp/security/anshin/heads-up/alert20261217.html","source":"Hatena","published_at":"2026-12-17 23:01","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"IPAが年末年始のセキュリティ対策を呼びかけ","summary":"IPAが年末年始の長期休暇に向けたセキュリティ対策を公開しました。管理者が不在となる期間を狙ったサイバー攻撃や、AIを用いた脆弱性探索のリスクが高まっていることを警告しています。\n\n各組織に対し、外部公開システムの脆弱性確認、緊急連絡体制の整備、パッチ適用手順の再確認を求めています。また、緊急度の高い脆弱性が公表された場合に備え、不要不急のシステムを一時停止するなどの経営判断を含めた対応方針を事前に策定しておくことが重要です。","importance":9},{"title":"今年使ったGo周りの技術スタック","url":"https://zenn.dev/aqyuki/articles/2026-go-tech-stack","source":"Hatena","published_at":"2026-12-17 18:31","genre":"web","genre_label":"Web開発・言語","headline":"Go開発における2026年の技術スタック振り返り","summary":"Go言語を中心にTypeScriptやRustを併用した、2026年の開発技術スタックの振り返りです。WebフレームワークにはEcho、ORMにはBunを採用し、パフォーマンスと保守性のバランスを重視しています。\n\nロガーには標準のlog/slog、エラー処理にはcockroachdb/errors、テストにはtestifyやrunnを活用するなど、実用的なライブラリ選定が紹介されています。また、DIツールとしてgoogle/wireのフォーク版を利用するなど、開発効率を高めるためのツールチェーンの変遷についても触れています。","importance":5},{"title":"大規模言語モデル(Noetra-226B-A20)の開発：事後学習と生成の高速化","url":"https://zenn.dev/noetra_techblog/articles/090c0938ed32b7","source":"Zenn","published_at":"2026-12-18 10:55","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Noetraが226BパラメータのMoEモデルを開発し生成を高速化","summary":"Noetraは、日本語能力とエージェント性能を重視した総パラメータ数226BのMoEモデル「Noetra-226B」を開発しました。フルスクラッチで事前学習を行い、推論エンジンとの親和性を高めた設計が特徴です。\n\n事後学習では、思考過程を含むデータセットを用いたSFTと、完全非同期の強化学習（RL）を組み合わせることで、エージェントとしてのタスク遂行能力を強化しました。また、Speculative Decodingの導入により、推論スループットを最大2.15倍に向上させるなど、大規模モデルの実用的な運用基盤を構築しています。","importance":8},{"title":"Datadog OTLP Intake Endpoint を知っているか？","url":"https://zenn.dev/kauche/articles/231d74da22de76","source":"Zenn","published_at":"2026-12-19 00:32","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Cloud RunからDatadogへOTLPで直接送信する監視構成","summary":"Cloud Run上のアプリケーションからDatadogへ、AgentやCollectorを介さずにOTLP Intake Endpointへ直接テレメトリを送信する構成のメリットと実装が解説されています。\n\nサイドカーや独立したCollectorを配置する構成と比較し、リソース管理の簡素化とサービスごとの設定負荷軽減を重視した選択です。ただし、再送処理やデータ加工はアプリケーション側のSDKに依存するため、設計上のトレードオフを理解した上での導入が推奨されています。","importance":7}]};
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
