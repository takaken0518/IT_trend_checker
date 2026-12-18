// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-19 08:27:38 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"GenerateContent APIのマルチモーダルFunction Responseを検証: 頼んだモデルが来なかった","url":"https://zenn.dev/unote/articles/generatecontent-multimodal-function-response","source":"Zenn","published_at":"2026-12-19 06:14","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Gemini APIのマルチモーダルFunction ResponseでOffice文書を検証","summary":"Gemini APIのアップデートにより、Function Callingの返り値としてOffice文書やOpenDocument形式を直接扱えるようになった機能の検証レポート。Gemini 4モデルで利用可能なこの機能が、実際にファイルの中身を正しく認識できるかをWordファイルを用いてテストしています。\n\n検証では、テキスト、表、埋め込み画像を含む文書を渡し、モデルがそれらを正しく解釈できるかを確認。thoughtSignatureの重要性や、Files APIを通じたファイル参照の作法など、実装時にハマりやすいポイントが具体的に解説されています。","importance":8},{"title":"Kubernetes 1.38のDynamic Podsを試す：実行中のPodにコンテナを出し入れする","url":"https://zenn.dev/hyeonjae/articles/k8s-dynamic-pods-hands-on-ja","source":"Zenn","published_at":"2026-12-18 23:08","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Kubernetes 1.38で導入された実行中Podへのコンテナ動的追加機能","summary":"Kubernetes 1.38でアルファ機能として導入された「Dynamic Pods」の検証記録。これまでPodのコンテナ構成変更には再作成が必要だったが、本機能により実行中のPodに対してコンテナの追加・削除が可能になる。\n\nフィーチャーゲート「DynamicContainers」を有効にすることで、専用のサブリソース「pods/dynamic」経由でPodを再起動せずにコンテナを操作できる。AIエージェントのツール実行やジョブの動的配置など、柔軟なリソース管理が期待される一方で、権限管理やリソース予算の設定など、運用面での考慮事項も解説されている。","importance":9},{"title":"30分でわかるデータ指向アプリケーションデザイン 第2版","url":"https://xerial.org/slides/2026-12-17-ddia2-in-30min/","source":"Hatena","published_at":"2026-12-18 16:38","genre":"web","genre_label":"Web開発・言語","headline":"『データ指向アプリケーションデザイン 第2版』の要点解説","summary":"10年ぶりの改訂となる『データ指向アプリケーションデザイン 第2版』の要点を、訳者の視点で解説。クラウドネイティブな設計やオブジェクトストアの活用、一貫性と合意、AIのためのデータ構造など、現代の分散システムにおける重要なトピックが網羅されています。\n\n本書は「解決策はなく、あるのはトレードオフだけである」という原則に基づき、レプリケーションや分散システムの厄介な問題、障害への耐性設計について深く掘り下げています。大規模システムを構築するエンジニアにとって、システムの限界と保証を知るための必読書として紹介されています。","importance":9},{"title":"GitHub - anthropics/rattle","url":"https://github.com/anthropics/rattle","source":"Hatena","published_at":"2026-12-19 01:42","genre":"other","genre_label":"総合・その他IT","headline":"Anthropicが公開したRustライクな検証可能言語「Rattle」の概要","summary":"Anthropicが公開した、Rustに似た構文を持つ依存型言語「Rattle」の紹介。プログラムの実行バイナリに至るまでの完全な検証（Correctness）を目標としており、メモリ安全性と関数的な正当性証明を両立させる設計が特徴です。\n\n高速なコンパイルと実行性能を追求し、LLMがコードを生成する時代における「形式検証」の重要性を提唱しています。研究プレビュー段階であり、現時点では実運用には適さないものの、将来的なセキュアなソフトウェア開発のあり方を示す重要なプロジェクトです。","importance":9},{"title":"決済処理をめぐるチームの境界を、どう見極めたのか？","url":"https://zenn.dev/lincwell_inc/articles/baf698482d5362","source":"Zenn","published_at":"2026-12-19 00:01","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"決済基盤のリアーキテクチャにおけるチーム境界の見極めと移行戦略","summary":"決済処理が複数のチームにまたがり、コードが密結合していた課題に対し、RDRAを用いた業務整理と段階的なリファクタリングで解決した事例を紹介。決済サービス固有の処理を決済チームに集約し、注文側からは抽象化されたインターフェースを呼ぶ構成への移行プロセスを詳述しています。\n\n約7ヶ月にわたる35件のPRを通じた段階的な移行により、各チームが業務ルールに集中できる環境を実現。組織の境界とコードの境界を一致させるための、聞き取りとコード調査に基づく意思決定プロセスは、大規模開発における組織設計の参考になります。","importance":8},{"title":"GitHub - jonathanmuller/NoModem: LTE on a $5 ESP32-S3: no modem chip, no SIM card. The Wi-Fi radio becomes a software-defined LTE phone with a SoftSIM, real IP, UDP and TCP sockets. Includes a receive-only cell scanner.","url":"https://github.com/jonathanmuller/NoModem","source":"Hatena","published_at":"2026-12-18 19:06","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ESP32-S3をLTEモデムなしで4G通信端末にするプロジェクト","summary":"ESP32-S3のWi-Fi無線機能をソフトウェア定義無線（SDR）として活用し、LTE通信を可能にする実験的なプロジェクト。モデムチップや物理SIMカードを使用せず、SoftSIMとオープンソースのLTEスタック（srsRAN）を組み合わせることで、4Gネットワークへの接続を実現している。\n\nこの技術により、ESP32-S3が通常のネットワークインターフェースとして機能し、UDP/TCPソケット通信が可能になる。ハードウェアの改造なしで高度な無線通信を実現するこの手法は、IoTデバイスの通信コスト削減や柔軟な接続構成の可能性を広げる興味深い試みである。","importance":8},{"title":"Introducing Gemini Helium","url":"https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/","source":"Hatena","published_at":"2026-12-19 01:42","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"高速・高効率な新AIモデル「Gemini Helium」発表","summary":"Googleが発表した新しいAIモデル「Gemini Helium」は、速度と効率を重視し、高負荷なワークロードや複雑なマルチステップタスクに最適化されています。既存のGemini Hydrogenと比較して、低レイテンシかつ低コストで同等の知能を実現しました。\n\n特にコーディング支援やビジネスワークフローにおいて高いパフォーマンスを発揮し、出力トークン数を削減しつつ信頼性を向上させています。APIやGoogle AI Studioを通じて即座に利用可能で、開発者の生産性向上とコスト削減に大きく貢献するモデルです。","importance":9},{"title":"「VirtualBox」元開発者が“新しい名前”での存続を検討、『消えてしまうのは見たくない』／Oracleの公式声明ではないが……期待できそう【やじうまの杜】","url":"https://forest.watch.impress.co.jp/docs/serial/yajiuma/2166091.html","source":"Hatena","published_at":"2026-12-18 19:58","genre":"other","genre_label":"総合・その他IT","headline":"VirtualBox元開発者が新名称でのプロジェクト存続を検討","summary":"開発の先行きが危ぶまれているOracle VM VirtualBoxについて、元開発メンバーがプロジェクトをフォークし、新しい名前で存続させる方法を検討していることが明らかになった。Oracleの公式声明ではないが、開発者の強い意欲が示されている。\n\nVirtualBoxの基本パッケージはGPL v3で公開されており、フォークはライセンス上可能である。主要機能の多くはすでにオープンソース化されており、仮にフォークが実現すれば、ユーザーは大きな混乱なく仮想化環境を使い続けられる可能性がある。長年愛用されてきたツールの存続に期待が高まっている。","importance":7},{"title":"サーバ証明書の一斉失効、一部を22日に延期　「人命や重要インフラなどに重大な影響」の可能性　JPRS","url":"https://www.itmedia.co.jp/news/article/2612/18/2000004197/","source":"Hatena","published_at":"2026-12-18 20:48","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"JPRSがサーバ証明書の一斉失効を一部延期、重要インフラへの影響を考慮","summary":"日本レジストリサービス（JPRS）は、セコムトラストシステムズの証明書発行システムにおける脆弱性に伴うサーバ証明書の一斉失効について、一部を22日まで延期すると発表した。対象に医療や交通などの重要インフラが含まれる可能性があり、影響を精査するための措置である。\n\nシリアル番号の予測可能性という脆弱性を受け、Mozilla等の基準適合のため失効が決定していた。ACME対応版や再発行済みの証明書は予定通り19日に失効する。社会インフラを支える証明書の管理において、セキュリティと可用性のバランスをどう取るかが問われる事例となった。","importance":9},{"title":"Retina・4K・Windowsの150%：液晶の画素からWebGLの地図まで、画面の解像度と描画のしくみを整理する","url":"https://zenn.dev/ait/articles/display-resolution-dpr-webgl-map","source":"Zenn","published_at":"2026-12-19 06:38","genre":"web","genre_label":"Web開発・言語","headline":"画面解像度と描画の仕組みを理解し、Web表示のぼやけを防ぐ","summary":"RetinaディスプレイやWindowsの拡大設定など、画面解像度とブラウザの描画仕様の不一致が原因で発生する「表示のぼやけ」について解説。液晶パネルの画素数とCSSピクセルの関係、OSごとのサブピクセル描画の違い、canvasやWebGLにおける描画の仕組みを整理しています。\n\nWeb開発者が制御可能な範囲と、OSやブラウザに依存する挙動を切り分けることが重要です。特にWindows環境でのにじみや、devicePixelRatioの適切な扱い方を理解することで、高精細なディスプレイでもくっきりとした表示を実現するための設計指針が得られます。","importance":7},{"title":"経営管理チームにおんぶに抱っこでコーポレートツールを作りまくってもらった話","url":"https://zenn.dev/reality_tech/articles/9e146968095b52","source":"Zenn","published_at":"2026-12-19 00:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"経営管理チームがClaudeを活用し、GASで業務ツールを内製化した事例","summary":"REALITYの経営管理チームが、エンジニアの支援を受けつつも、Claudeを駆使してGoogle Apps Script（GAS）で8つの業務ツールを内製化した事例。エンジニアの定石であるCloud Run等の構成ではなく、業務担当者が自ら修正可能なGASとスプレッドシートを選択したことが成功の鍵となった。\n\n定石から外れた選択をした一方で、アクセス制御や操作ログの記録など、品質を支える仕組みは維持している。エンジニアは最初の基盤構築を支援し、以降は経営管理チームがClaudeと対話しながら開発を継続。業務を最も理解する人がツールを開発・保守することで、現場のニーズに即した柔軟な運用を実現している。","importance":7},{"title":"広告費ゼロ・AIと4時間で作った人生ゲーム『80億分の1』が同接12万人までバズった経緯が面白かった","url":"https://anond.hatelabo.jp/20261205023035","source":"Hatena","published_at":"2026-12-17 22:18","genre":"other","genre_label":"総合・その他IT","headline":"AIと4時間で開発した人生ゲームが同接12万人を記録した理由","summary":"広告費ゼロで同時接続12万人を達成したブラウザゲーム『80億分の1』のバズの経緯を分析。作者がAI（Claude）を活用し、わずか4時間で開発したこのゲームは、複雑なゲーム性を排除し、誰でも1タップで遊べるシンプルさと、SNSでの共有体験が噛み合った結果である。\n\n「人生をレースにしない」という設計思想が、勝ち負けのない共有体験を生み出し、世界中のユーザーに受け入れられた。AI時代の爆速リリースと、ユーザーの物語として受け入れられる要素を抽出する「引き算」の戦略が成功の鍵となった事例である。","importance":7},{"title":"Nano Banana 3のレイヤーでLive2Dバ美肉","url":"https://zenn.dev/acntechjp/articles/zenn-nb3-live2d-babiniku","source":"Zenn","published_at":"2026-12-19 01:02","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Nano Banana 3のレイヤー分解機能でLive2Dアバターを自作する","summary":"Googleの画像生成モデル「Nano Banana 3」のレイヤー分解機能を用いて、1枚のイラストからLive2D用のアバターパーツを生成する手法を解説。隠れた部分の描き足し機能を利用し、VTuber用アバターを効率的に作成するプロセスを紹介しています。\n\nPythonによる画像処理とLive2D Cubism Editorを組み合わせ、表情差分やモーション作成までを網羅。絵が描けないエンジニアでも、AIの力を借りて高品質なバ美肉（バーチャル美少女受肉）アバターを構築できることを実証した興味深い検証記事です。","importance":7},{"title":"Claude Code Projectsにすべての作業を移して、ターミナルでClaude Codeを起動しなくなった","url":"https://zenn.dev/atamaplus/articles/04f7cca0ef37b0","source":"Hatena","published_at":"2026-12-18 22:07","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Code Projectsで開発作業をクラウドに集約するワークフロー","summary":"Claude Codeの「Projects」機能を活用し、ローカル環境での作業をクラウドへ完全に移行した事例。Projectsは指示、メモリ、ファイル、リポジトリをプロジェクト単位で管理し、複数のセッションを並列で動かせるため、開発効率が大幅に向上した。\n\n特に、PCを閉じても作業が継続できる点や、セッションごとに環境が分離されるため依存関係の競合が起きない点がメリットとして挙げられている。また、ローカルでの認証が必要な作業もRemote Control機能で統合管理できるため、開発体験が劇的に改善されたことが報告されている。","importance":8},{"title":"1Passwordの自動入力機能に情報漏えいのおそれ　設定確認を","url":"https://ascii.jp/elem/000/004/462/4462158/","source":"Hatena","published_at":"2026-12-18 16:42","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"1Passwordブラウザ拡張機能に情報漏えいの脆弱性「1Leak」","summary":"パスワード管理サービス「1Password」のブラウザ拡張機能に、保存された個人情報が漏えいする恐れがある脆弱性「1Leak」が発見されました。悪意のあるサイトを開くだけで、氏名やメールアドレス、クレジットカード情報の一部が読み取られる可能性があると報告されています。\n\n既に修正版が公開されており、ユーザーは最新版へのアップデートが必須です。また、メールアドレスの漏えいを防ぐため、設定から「自動入力の候補にメールアドレスとユーザー名を表示する」をオフにすることが推奨されています。","importance":9},{"title":"4バイト文字って何？","url":"https://zenn.dev/safie_inc/articles/1a8ab52902851b","source":"Zenn","published_at":"2026-12-19 00:00","genre":"other","genre_label":"総合・その他IT","headline":"「4バイト文字」という呼び方の不正確さとUnicodeの正しい理解","summary":"絵文字などの一部文字がデータベースでエラーになる現象をきっかけに、「4バイト文字」「サロゲートペア」「BMP外の文字」といった用語の正確な定義を解説。符号化方式（UTF-8等）と文字集合（Unicode）の概念を整理し、なぜ「4バイト文字」という呼び方が不正確なのかを論じています。\n\nMySQLの文字セットの仕様やUnicodeの歴史的背景を紐解き、技術的な正確さを求めるエンジニアにとって不可欠な知識を網羅。APIリファレンスやドキュメント作成時に、誤解を招かない正確な用語選択をするためのガイドラインとして役立ちます。","importance":5},{"title":"Next.js 16.5 の route.go と Go 製 next start を動かして計測してみた","url":"https://zenn.dev/finatext/articles/advent-calendar-2026-nextjs-route-go","source":"Zenn","published_at":"2026-12-19 00:04","genre":"web","genre_label":"Web開発・言語","headline":"Next.js 16.5のGo実験的機能「route.go」とGo製サーバーを計測","summary":"Next.js 16.5で導入されたGoによるRoute Handler（route.go）と、Go製サーバー（next start）の性能を検証。TypeScript版と比較して、純粋な計算処理では5倍以上の高速化を確認した一方、JSON処理ではCPU使用率が増加するなどの特性を明らかにしました。\n\nGo製サーバーの導入によるスループット向上効果と、適用条件（proxy.ts等を使用しないアプリ）を整理。Next.jsのパフォーマンスを極限まで引き出すための、Go統合機能のポテンシャルと注意点が詳細なベンチマーク結果とともにまとめられています。","importance":8},{"title":"「お前のそれは絶対に売れない」個人開発をリリースしたら営業職の友達に2時間説教された話","url":"https://zenn.dev/yu_yukk_y/articles/9905be6b8956ef","source":"Zenn","published_at":"2026-12-18 10:46","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"個人開発アプリのリリースで学んだ「プロダクトよりビジネス」の重要性","summary":"個人開発した食材管理アプリをリリースした際、営業職の友人から「技術や機能よりも、誰にどう届けるかというストーリーと、お金が動く領域での勝負が必要」と厳しい指摘を受けた体験談。技術的な完成度だけではビジネスとして成立しない現実を突きつけられ、エンジニアがサービスの外側であるビジネス視点を持つことの重要性を再認識した。\n\n技術力で課題を解決するだけでなく、市場のニーズや収益化の仕組みを深く理解する必要がある。AI時代のエンジニアには、単なる実装者ではなく、プロダクトがビジネス手段の一つであることを理解し、越境してサービス全体を俯瞰する視点が求められている。","importance":7},{"title":"Herdrから新Claude Projectsに乗り換えた話","url":"https://zenn.dev/gemcook/articles/herdr-to-claude-desktop","source":"Zenn","published_at":"2026-12-18 11:46","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"開発環境の変遷：HerdrからClaude Desktopへの乗り換え","summary":"AI駆動開発における開発環境の変遷を辿り、HerdrからClaude Desktopへ移行した経緯を解説。チーム内での環境標準化と、新Claude Projectsやクラウドセッションといった最新機能の活用を目的とした判断です。\n\n新Claude Projectsによるタスク分割の自動化や、クラウドセッションによる作業継続性の向上など、公式アプリへの移行によるメリットが強調されています。個人のカスタマイズ環境から、チームでの標準化と公式機能の活用へシフトする過程が示されています。","importance":6},{"title":"2年間制作中のゲームを「AI製の粗悪品」扱いされた開発者の嘆きが話題に。でも問題は“見せ方”にもありそう - AUTOMATON","url":"https://automaton-media.com/articles/newsjp/20261218-485974/","source":"Hatena","published_at":"2026-12-18 22:44","genre":"other","genre_label":"総合・その他IT","headline":"2年間開発したゲームが「AI製の粗悪品」と誤解された開発者の苦悩","summary":"Redditにて、2年間かけて開発したゲームが、AI生成物であると決めつけられ「AI slop（粗悪なAI生成物）」と批判された開発者の投稿が話題となっている。AI技術の普及により、手作業の成果物までAI製と疑われるという新たな課題が浮上している。\n\n共感が寄せられる一方で、開発者の「見せ方」やプロモーション手法にも改善の余地があるとの指摘もなされている。生成AIの台頭がクリエイターの評価に与える影響と、AIと人間による制作物の境界線が曖昧になる中での信頼構築の難しさが示唆されている。","importance":5},{"title":"新登場『Gemini Agent』を実機検証！自律実行・承認フロー・管理コンソールまで徹底解説","url":"https://zenn.dev/softbank/articles/8263621ebd895d","source":"Zenn","published_at":"2026-12-18 16:34","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Google Workspace向け新製品「Gemini Agent」の実機検証","summary":"Google Workspaceで利用可能な新製品「Gemini Agent」の機能と設計思想を検証。従来のGemini Enterprise Appとは異なり、ユーザーが「目標」を伝えるだけで、AIが自律的に計画を立て、複数のアプリを横断してタスクを完遂する能力に焦点を当てています。\n\n検証では、サンドボックス環境での安全な実行や、バックグラウンドでの自律処理能力について解説。PCを閉じていてもタスクが進行する利便性や、管理コンソールでの設定項目など、実務での活用に向けた具体的な画面構成と機能が紹介されています。","importance":8},{"title":"AWSの新しいアカウント作成方法「Sign up for AWS (new)」を触ってみた！","url":"https://zenn.dev/smori/articles/aws-sign-up-new-project-verification","source":"Zenn","published_at":"2026-12-19 05:55","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWSの新しいアカウント管理方式「プロジェクト」の仕組みと制限を検証","summary":"AWSが導入した新しいアカウント管理方式「Sign up for AWS (new)」における「プロジェクト」単位の管理手法をハンズオンで解説。プロジェクトごとに適用されるSCP（サービスコントロールポリシー）やRCP（リソースコントロールポリシー）の挙動を検証しています。\n\n支出制限の設定や、Organization内外からのS3バケットアクセス制御など、新方式特有の制約を実証。従来のアカウント管理との違いを理解し、マルチプロジェクト環境でのリソース分離やセキュリティ境界の設計に役立つ知見がまとめられています。","importance":7},{"title":"Zenn の記事を GitHub で管理して、main にマージしたら公開される流れを作る","url":"https://zenn.dev/mikihitooooo/articles/zenn-github-actions-auto-publish","source":"Zenn","published_at":"2026-12-19 03:38","genre":"web","genre_label":"Web開発・言語","headline":"GitHub Actionsを活用したZenn記事の自動チェックと公開フローの構築","summary":"Zennの記事管理をGitHubリポジトリで行う際、マージ前に品質チェックを行い、公開先を柔軟に選択できるワークフローの構築方法を解説。GitHub Actionsを用いて、フロントマターのバリデーションやリンク切れチェックを自動化しています。\n\n公開先を個人ブログかPublicationかで切り替えるためのworkflow_dispatchの活用や、GitHubのブランチ保護ルールとの組み合わせ方を具体的に紹介。記事の品質を担保しつつ、効率的なデプロイフローを実現するための実践的な構成案です。","importance":6},{"title":"置き配後の盗難、原則として宅配業者の補償対象外　国交省が指針","url":"https://japan.cnet.com/article/35256619/","source":"Hatena","published_at":"2026-12-18 20:14","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"国交省が置き配の盗難は原則補償対象外とする指針を公表","summary":"国土交通省は、受取人の指定通りに実施された「置き配」において、荷物が盗難に遭った場合、宅配業者は原則として補償しないとの指針を公表した。荷物を指定場所に置いた時点で引き渡しが完了したとみなされるためである。\n\nこの指針は法的拘束力を持たないが、宅配各社の規約の基準となる。再配達削減のために置き配の普及が進む一方、盗難リスクへの対応が課題となっている。今後は、鍵付き宅配ボックスの利用や、盗難を独自に補償するサービスの選択など、受取人側の防衛策がより重要になる。","importance":6},{"title":"Windows 11 のタスクバーを「常に表示、でもウィンドウは全画面」にした","url":"https://zenn.dev/ux_xu/articles/bc62e47f9f4841","source":"Zenn","published_at":"2026-12-18 09:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Windows 11のタスクバーを常時表示しつつ全画面ウィンドウを実現","summary":"Windowsのタスクバーを常に表示しつつ、最大化したウィンドウをその下まで広げるためのカスタマイズ手法。標準設定では不可能なこの挙動を実現するため、作業領域（work area）を操作するC#製のトレイアプリと、タスクバーの描画を制御する手法を開発した。\n\nタスクバーの裏に隠れたボタンが押せなくなる問題を、UI Automationを用いてアイコン部分のみを「島」として描画し、それ以外の領域をクリック透過させることで解決。WindowsのAPIを駆使し、Explorerの挙動を制御することで理想のデスクトップ環境を構築している。","importance":5},{"title":"大規模言語モデル(Noetra-226B-A20)の開発：事後学習と生成の高速化","url":"https://zenn.dev/noetra_techblog/articles/090c0938ed32b7","source":"Zenn","published_at":"2026-12-18 10:55","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Noetra-226B：MoEモデルの事後学習と生成高速化","summary":"Noetraが開発した総パラメータ数226BのMoEモデル「Noetra-226B」の事後学習と高速化手法について報告。日本語対話能力とエージェント能力の向上を目指し、完全非同期の強化学習基盤を構築した経緯が紹介されています。\n\n生成の高速化では、Speculative Decoding手法を比較し、スループットを最大2.15倍に向上。MoE特有の分散学習の課題や、Train-Inference Mismatchへの対策など、大規模モデルを効率的に学習・運用するための実践的な知見が共有されています。","importance":8},{"title":"カバヤ食品に不正アクセス　全商品の出荷停止（共同通信） - Yahoo!ニュース","url":"https://news.yahoo.co.jp/articles/d606ca62d47b42e935dca94e837ba969ab2f24ca","source":"Hatena","published_at":"2026-12-18 23:46","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"カバヤ食品が不正アクセス被害を受け全商品の出荷を停止","summary":"菓子メーカーのカバヤ食品がサーバーへの不正アクセスを受け、被害拡大防止のために基幹システムを停止した。これにより「タフグミ」を含む全商品の出荷が停止される事態となっている。\n\n現在、外部専門機関と連携して個人情報流出の有無を調査中であり、受注・発注業務はFAXで代替している。復旧時期は未定。製造業における基幹システムの停止はサプライチェーン全体に大きな影響を及ぼすため、セキュリティ対策の重要性が改めて浮き彫りとなった。","importance":8},{"title":"TypeScript でもデータ指向プログラミングをしたい","url":"https://zenn.dev/yamakh/articles/399a56a87e256f","source":"Zenn","published_at":"2026-12-19 02:03","genre":"web","genre_label":"Web開発・言語","headline":"TypeScriptでデータ指向プログラミングを実践するための実装パターン","summary":"TypeScriptにおいて、データと操作を分離し、不正な状態を排除する「データ指向プログラミング」を実践するための手法を解説。Rustのような公称型付けやイミュータブルな設計を、TypeScriptの型システムで模倣するパターンを提案しています。\n\nブランド型による型安全性の向上や、ユニオン型と網羅性チェック（satisfies never）を用いた状態管理の最適化を紹介。AIにコード生成を依頼する際にも有効な、データ指向の設計方針を言語化して伝えるためのヒントがまとめられています。","importance":7},{"title":"Yahoo! JAPAN ID、新規登録にLINEアカウントが原則必須に","url":"https://japan.cnet.com/article/35256616/","source":"Hatena","published_at":"2026-12-18 18:19","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"Yahoo! JAPAN IDの新規登録にLINEアカウント連携が原則必須化","summary":"LINEヤフーは、Yahoo! JAPAN IDの新規登録において、LINEアカウントとの連携を原則必須とした。これにより、新規ユーザーはLINEアカウントを介してYahoo! JAPANのサービスを利用することになる。\n\n既存のIDについては連携不要で利用可能だが、今回の変更は両サービスのアカウント統合を加速させる狙いがある。連携により通知機能などが強化される一方、データ共有の範囲や解除手順についても明示されている。ユーザーの利便性とプライバシー保護のバランスが今後の焦点となる。","importance":6},{"title":"大規模言語モデル(Noetra-110B)の開発：事前学習と長いコンテキストへの対応","url":"https://zenn.dev/noetra_techblog/articles/8636c4606ff271","source":"Zenn","published_at":"2026-12-18 10:54","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Noetra-110B：Gemma 3ベースのDenseモデル開発","summary":"Noetraが開発した110BのDenseモデル「Noetra-110B」の事前学習と長いコンテキスト対応について報告。Gemma 3アーキテクチャを採用し、フルスクラッチで学習。Sliding Window Attentionの最適化とYaRNの採用により、最大256kトークンの入力に対応しています。\n\n学習の安定性とKVキャッシュの削減を重視し、既存のエコシステムとの親和性を確保。日本語の知識や指示追従能力において高いスコアを達成し、Speculative Decodingによりスループットを最大2.60倍に向上させた成果が報告されています。","importance":8},{"title":"ファミリーマート 店頭印刷サービスで36万件余 漏えいのおそれ | NHKニュース","url":"https://news.web.nhk/newsweb/na/nd-20261218de93978","source":"Hatena","published_at":"2026-12-18 20:33","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ファミリーマートの店頭印刷サービスで36万件のデータ漏えい懸念","summary":"ファミリーマートが提供するスマートフォンアプリ経由の店頭印刷サービスが不正アクセスを受け、約36万件の印刷データが漏えいした可能性があると発表した。現在、詳細な調査が進められている。\n\n身近なコンビニエンスストアのサービスにおける情報漏えいは、多くの利用者に直接的な影響を与える。特に印刷データには個人情報が含まれる可能性が高く、サービス提供側のセキュリティ体制の強化と、利用者側の機密情報の取り扱いに対する意識向上が改めて求められる事態となっている。","importance":8},{"title":"Gmailの『別のアドレスから送信』が終了するので、Cloudflareで自分専用のWebメールを構築した","url":"https://zenn.dev/numekudi/articles/cloudflare-agentic-inbox","source":"Zenn","published_at":"2026-12-19 00:30","genre":"web","genre_label":"Web開発・言語","headline":"Gmailの外部送信機能終了に伴うCloudflareでの独自Webメール構築","summary":"Gmailの外部アドレス送信機能終了を受け、Cloudflareのインフラを活用した独自Webメール環境「Agentic Inbox」の構築方法を解説。Cloudflare Email Routingで受信し、Durable ObjectsとR2を用いてメールを保存・管理する構成を紹介しています。\n\nGmailへの転送と併用することで、利便性を損なわずに独自ドメインでの送受信を実現。AIによるメール検索や返信支援機能も備えており、Googleの制限に依存しない、自分専用のセキュアなメール環境を構築するための実践的なガイドです。","importance":7},{"title":"「Yahoo! JAPAN ID」新規登録時のLINEアカウント連携「必須ではない」　LINEヤフーが告知を修正【更新】","url":"https://www.itmedia.co.jp/news/article/2612/18/2000004184/","source":"Hatena","published_at":"2026-12-18 14:51","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"LINEヤフー、Yahoo! JAPAN ID登録時のLINE連携は「必須ではない」と訂正","summary":"LINEヤフーは、Yahoo! JAPAN IDの新規登録時にLINEアカウントとの連携を「原則必要」としていた告知を修正し、「おすすめ（必須ではない）」との表現に変更しました。誤解を招く表現であったとして、実態に合わせて告知文を更新したものです。\n\n同社は、連携によってLYPプレミアム特典の利用や通知の利便性が向上することを強調しつつ、連携が必須ではないことを明確にしました。2023年の合併以降、連携ユーザー数は3300万人を突破しており、サービス統合の推進とユーザーの利便性のバランスが改めて注目されています。","importance":5},{"title":"入社 2 か月、AI 駆動開発の認知負荷とどう付き合ってきたか","url":"https://zenn.dev/hacobu/articles/a072cd829f43cd","source":"Zenn","published_at":"2026-12-18 10:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI駆動開発における「わからない」を分類し認知負荷を管理する手法","summary":"AI駆動開発を導入した現場で感じる「わからない」という感覚を、「知らない」「多すぎる」「信じきれない」「見えない」の4つに分類し、それぞれの負荷に応じた対策を講じることで開発効率を維持する工夫を紹介。認知負荷理論に基づき、外在的負荷を減らしつつ、学習関連負荷に時間を割くアプローチをとっている。\n\n具体的には、AIへの質問を週次で振り返り、図解を求めることで理解を深めるほか、AIの回答を「確かめたこと」と「確かめていないこと」に分離して信頼性を担保する。また、重要な設計変更には理解度を数値化して復習を行うなど、AIを使いこなすための自己管理術を実践している。","importance":8},{"title":"JR東日本、「えきねっと」への不正アクセスで1万3336人分のJRE IDが漏えい　JRE IDによるログインや一部機能が停止中","url":"https://internet.watch.impress.co.jp/docs/news/2166125.html","source":"Hatena","published_at":"2026-12-18 17:08","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"JR東日本「えきねっと」不正アクセスで1万3336人分のID漏えい","summary":"JR東日本は、きっぷ予約サービス「えきねっと」への不正アクセスにより、1万3336人分のJRE ID（登録メールアドレス等）が漏えいしたと発表しました。氏名やクレジットカード情報などの漏えいは確認されていませんが、被害拡大防止のためJRE IDによるログイン機能が一時停止されています。\n\n同社は現在、調査と復旧作業を進めており、JRE ID利用者は一時的に別のログイン手順が必要となっています。また、関連性は不明としつつも、旅行予約サイト「びゅうトラベル」でも不審なメールが一部利用者に届いており、注意喚起が行われています。","importance":8},{"title":"Rustでホットリロードを実現する仕組みを追う","url":"https://zenn.dev/uniquevision/articles/e1509097c79e8d","source":"Zenn","published_at":"2026-12-18 18:40","genre":"web","genre_label":"Web開発・言語","headline":"Rustのコンパイル時間を短縮するホットリロードの仕組みを解説","summary":"Rust開発における長いコンパイル時間を解消する手法として、ホットリロードツール「hot_lib_reloader」の仕組みを解説した記事。このツールは、全体を再コンパイルすることなく、変更された関数を動的に差し替えることでホットリロードを実現している。\n\n具体的には、ラッパー関数を介して呼び出し先のアドレスを動的に解決する手法をとっている。ただし、引数の変更や構造体の変更など、バイナリの静的な構造に依存する変更はホットリロードできないという制約がある。Rustの安全性と開発効率を両立させるための高度な技術的アプローチが理解できる内容となっている。","importance":7},{"title":"窓の杜の歌が10秒で完成！ 日本語で歌うローカル作曲AI「ACE Music v1 Flash」【使ってわかるAI PC】","url":"https://forest.watch.impress.co.jp/docs/serial/usecopilotpc/2166137.html","source":"Hatena","published_at":"2026-12-18 19:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ローカル作曲AI「ACE Music v1 Flash」で歌付き楽曲を生成","summary":"ローカル環境で動作する音楽生成AI「ACE Music v1 Flash」が公開された。GUI搭載のWindows用アプリが提供されており、指示と歌詞を入力するだけで、短時間で歌付きの楽曲を生成できる。\n\nGPU環境があれば数秒から10秒程度で1分程度の楽曲が生成可能で、日本語の歌詞にも対応している。メロディの一貫性など課題はあるものの、誰でも手軽に音楽制作を体験できる点は画期的である。画像生成AIに続き、音楽生成AIの民主化が急速に進んでいることを示す事例といえる。","importance":7},{"title":"Red Hatデベロッパーアカウント作成からApache構築までの手順まとめ","url":"https://zenn.dev/tokeisan081/articles/zcommunity-post-0073","source":"Zenn","published_at":"2026-12-19 06:25","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"RHELの個人開発者向けサブスクリプションでWebサーバーを構築する手順","summary":"Red Hatデベロッパーアカウントを活用し、RHEL（Red Hat Enterprise Linux）を個人利用で無償かつフル機能で活用するための構築手順を解説。アカウント作成からISOのダウンロード、システム登録、Apache httpdのインストールまでを網羅しています。\n\nfirewalldによるポート開放やSELinuxの適切な運用方法など、RHEL特有のセキュリティ設定についても実践的なコマンドを交えて紹介。自宅サーバーや学習環境でRHELを安全に運用するためのベストプラクティスがまとめられています。","importance":6},{"title":"WebSocketのマスキングが必要な理由","url":"https://zenn.dev/chikina/articles/websocket-masking","source":"Zenn","published_at":"2026-12-18 11:08","genre":"web","genre_label":"Web開発・言語","headline":"WebSocketにおけるマスキングが必須である理由","summary":"WebSocket通信において、クライアントからサーバーへ送るデータにマスキングが必須である理由を解説。RFC 6455に基づき、透過型プロキシがWebSocketのフレームをHTTPリクエストと誤認し、不適切なキャッシュを行うリスクを防ぐための仕様であることを説明しています。\n\n透過型プロキシがHTTPとWebSocketを区別できない仕組みを、具体的な通信フローを用いて図解。Rustでプロキシを実装して検証した結果を交え、セキュリティ上の脆弱性を防ぐためのプロトコル設計の重要性を説いています。","importance":7},{"title":"AI駆動開発の認知負荷を下げるために自分がやっている工夫","url":"https://zenn.dev/choimake/articles/ai-dev-cognitive-load-tips","source":"Hatena","published_at":"2026-12-18 17:05","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI駆動開発における認知負荷を軽減する実践的な工夫","summary":"AIを活用した開発で増大する認知負荷を軽減するための具体的な手法を解説。AI生成情報の直接的な読解を避け、AIをプロキシとして要約・加工された情報のみを人間が確認するフローの構築を推奨しています。\n\nまた、敵対的な視点でのテストによるエッジケースの自動検出や、並列タスクを絞り込むスコープ管理の重要性を強調。さらに、AI開発は作業興奮により長時間労働になりやすいため、物理的にデバイスから離れる休息時間を意識的に設けることが、長期的な生産性維持に不可欠であると説いています。","importance":7},{"title":"1Password Autofill Leaked Name, Email & Card Digits","url":"https://www.terra.security/blog/1leak-1password-autofill-leak","source":"Hatena","published_at":"2026-12-18 08:03","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"1Passwordのオートフィル機能における情報漏洩の仕組みと対策","summary":"1Passwordのブラウザ拡張機能において、オートフィルメニューの高さの変化を悪用し、Webページ側がユーザーの保存済み情報を推測・取得できてしまう脆弱性についての報告。メニューの内容自体は保護されているが、メニューの高さの変化を観測することで、保存された名前やメールアドレス、カード番号の一部が特定される可能性がある。\n\n1Password側は修正パッチを順次リリースしているが、デフォルト設定ではメールアドレスが漏洩する可能性があるため、設定の変更と拡張機能のアップデートが推奨されている。ブラウザのセキュリティモデルの隙を突いた興味深い攻撃手法である。","importance":9},{"title":"SigmaのワークブックをYAMLで別環境へ移せるか検証してみた","url":"https://zenn.dev/nttdata_tech/articles/67e77f6b242977","source":"Zenn","published_at":"2026-12-19 00:00","genre":"web","genre_label":"Web開発・言語","headline":"Sigma ComputingのワークブックをYAMLでコード管理・量産する検証","summary":"Sigma ComputingのワークブックをYAML形式でエクスポートし、API経由で再作成・更新する「Workbook as code」の可能性を検証した記事。シンプルなダッシュボードではYAMLによる量産や更新が実用レベルで成功したが、複雑なUIを含むワークブックでは現状エラーが発生する課題が確認された。\n\nこの手法は、AIを活用した開発効率化や、ダッシュボードの自動生成・環境間移行において強力な手段となる。複雑な構成への対応にはまだ制限があるものの、データソースの付け替えやテンプレート化による量産は、データ分析基盤の運用負荷を大幅に軽減する可能性がある。","importance":6},{"title":"Claude Codeの2026年の振り返りと、2027年の展望","url":"https://speakerdeck.com/oikon48/claude-code-2026-2027","source":"Hatena","published_at":"2026-12-18 13:20","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeの2026年振り返りと2027年の展望","summary":"2026年のClaude Codeの進化を振り返り、2027年の展望を議論するイベントレポート。1年前の予測であった「長時間実行」「エージェントオーケストレーション」「MCPツール連携」が現実のものとなった経緯を辿り、AIエージェント開発の急速な進展を総括しています。\n\n2026年は、Claude Codeの機能拡張やモデルの進化が続き、開発現場でのAI活用が標準化されました。2027年に向けては、より高度な自律性や現実世界への干渉能力、そして開発環境の標準化が鍵になると予測されています。","importance":7},{"title":"Cloudflare Workers の OIDC Bindings を試してみる","url":"https://zenn.dev/mierune/articles/cloudflare-workers-oidc-bindings","source":"Zenn","published_at":"2026-12-18 01:26","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Cloudflare WorkersのOIDC Bindingsによるセキュアな認証","summary":"Cloudflare Workersから外部サービス（AWS, GCP, Anthropic, OpenAI等）を呼び出す際に、APIキーを直接扱わずOIDCベースで認証を行う「OIDC Bindings」の紹介。プラットフォーム側でトークン交換や署名を行うため、コード内にシークレットを保持する必要がなく、漏洩リスクを劇的に低減できる。\n\nfederated_credentialsを使用することで、AWSのSigV4署名なども自動化され、開発者は環境変数管理から解放される。セキュリティと利便性を両立させる、サーバーレス環境における認証の新しいスタンダードとなる技術である。","importance":9},{"title":"気づいたら会社でも OSS でも落ち穂拾いをしていた","url":"https://zenn.dev/snaka/articles/5523c6e20c2714","source":"Zenn","published_at":"2026-12-18 17:18","genre":"web","genre_label":"Web開発・言語","headline":"OSS開発における地味な改善や落ち穂拾いの重要性","summary":"開発環境やOSSのメンテナンスにおいて、誰も手を付けていない地味な修正や改善を行う「落ち穂拾い」の重要性について解説。著者はCAMPFIREでの業務やOSS活動を通じて、CIの修正や処理の並列化といった小さな改善が、長期的な開発効率や品質向上に寄与することを実体験として語っています。\n\n具体的には、Go製CLIツール「ecschedule」の並列化処理の実装事例を紹介。計画段階でエラーを検知し、安全に並列実行を行うための設計や、互換性を維持しつつパフォーマンスを向上させるための慎重なアプローチが詳述されています。地味な作業こそがシステムの安定性を支えるという視点が示されています。","importance":6},{"title":"AIツールをガンガン使って研究する（2026年版） - 実践的倫理学","url":"https://practical-ethics.hatenablog.jp/entry/2026/12/18/005407","source":"Hatena","published_at":"2026-12-18 09:55","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントを駆使した2026年版の研究・論文執筆環境","summary":"哲学研究やNLP研究を行う著者が、AIを日常業務や研究のあらゆるプロセスに組み込んだ現在の環境を解説。主要なAIサービス（ChatGPT, Claude, Gemini等）が統合・連携し、ブラウザやPC操作までエージェントが支援することで、個別の専門ツールを契約する必要性が低下している現状を報告している。\n\n論文の探索から翻訳、執筆までをAIに委ねることで効率化を図る一方、重要な判断や最終的な確認は人間が行うというバランスを維持。AIの調査能力向上により、従来の検索手法が不要になりつつある現状と、AIエージェントをGUI経由で運用する最新のワークフローが紹介されている。","importance":7},{"title":"2026年度 年末年始におけるセキュリティ対策について | 情報セキュリティ | IPA 独立行政法人 情報処理推進機構","url":"https://www.ipa.go.jp/security/anshin/heads-up/alert20261217.html","source":"Hatena","published_at":"2026-12-17 23:01","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"IPAによる年末年始のセキュリティ対策：AI悪用リスクへの警戒","summary":"IPAが発表した年末年始の長期休暇に向けたセキュリティ対策ガイドライン。休暇中は管理体制が手薄になるため、不正アクセスや脆弱性悪用への警戒が不可欠であると警告している。特に、攻撃者がAIを用いて脆弱性調査や侵入経路の探索を行っている可能性を指摘している。\n\n経営者に対し、緊急連絡体制の整備や、重要システムにおける脆弱性対応方針の確認を強く推奨。対応が困難な場合は、不要不急のシステムを一時停止するなどの経営判断も選択肢として提示しており、組織的なリスクマネジメントの重要性を説いている。","importance":9},{"title":"（Lean入門）証明が通っても、実装が正しいとは限らない","url":"https://zenn.dev/knih/articles/fb3edb9ab48c4e","source":"Zenn","published_at":"2026-12-18 12:05","genre":"web","genre_label":"Web開発・言語","headline":"Lean入門：証明が通っても実装が正しいとは限らない","summary":"定理証明支援系言語「Lean」を用いたソフトウェア検証の入門記事。プログラムの性質を定理として記述し、機械的に証明する手法を解説しつつ、証明が通ったからといって実装が意図通りに動作するとは限らないという注意点を指摘しています。\n\n具体例として、許可ポリシー判定関数の実装と証明を扱い、証明の正しさと実装の正しさの乖離について論じています。エンジニア向けに、VS Codeを用いた環境構築から、Leanの基本的な文法、証明の記述方法までをステップバイステップで解説しています。","importance":6},{"title":"2026年のローカルLLMまとめ - きしだのHatena","url":"https://nowokay.hatenablog.com/entry/2026/12/18/030822","source":"Hatena","published_at":"2026-12-18 04:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2026年のローカルLLM技術とハードウェア動向の総括","summary":"2026年におけるローカルLLMの進化を振り返る記事。エージェント利用の普及や、投機的デコード、n-gramエンベディング、ループTransformerといった推論効率化技術の進展により、実務利用が現実的になったことを報告している。\n\n一方で、高性能なハードウェアの価格が高騰しており、実行環境の最適化が重要性を増している現状を分析。特定のモデルやハードウェアに依存せず、いかに限られたリソースで実用的な推論を行うかという技術的トレンドが浮き彫りになっている。","importance":8},{"title":"Datadog OTLP Intake Endpoint を知っているか？","url":"https://zenn.dev/kauche/articles/231d74da22de76","source":"Zenn","published_at":"2026-12-19 00:32","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Cloud RunからDatadogへOTLPで直接テレメトリを送る構成の選定","summary":"Cloud Run上のアプリケーションからDatadogへトレースやメトリクスを送信する際、Datadog AgentやCollectorを介さず、OTLP Intake Endpointへ直接送信する構成のメリットを解説。\n\nコスト面での優位性や管理の簡素化を理由に、直接送信を選択した経緯を詳述しています。サイドカー構成や独立したCollector構成との比較を通じ、サーバーレス環境における監視コストの最適化と、OpenTelemetry標準を活用した柔軟なオブザーバビリティの実現方法を提示しています。","importance":7}]};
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
