// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-25 09:00:03 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"同会話の自己レビューでバグが通る理由：3プロバイダ126試行の隔離検証で見えた別セッション監査・言葉遣いの罠・複数系統の設計","url":"https://zenn.dev/sagasa/articles/ai-cross-provider-adversarial-review","source":"Zenn","published_at":"2026-12-25 08:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIコーディングの自己レビュー限界を突破する独立監査プロンプト設計","summary":"AIエージェントの自己レビューでは重大な不具合が見過ごされる問題に対し、実装セッションとレビューセッションを分離する「Cold Critic」手法を提案。中立的な仕様監査プロンプトとCLIによるレビュー記録管理を組み合わせ、承認プロセスを厳格化している。\n\n126試行の隔離検証を通じ、攻撃的なプロンプトが招く議論の紛糾や自己制限を回避しつつ、整合性漏れを掘り出すための仕組みを構築。複数プロバイダのクロスチェックを導入することで、高リスクな変更に対する品質担保を自動化している。","importance":9},{"title":"Supabase + Next.js のアプリを公開する前に、自分で叩いて確かめる5つのこと","url":"https://zenn.dev/masmarl/articles/9bdad045d3326e","source":"Zenn","published_at":"2026-12-25 06:09","genre":"web","genre_label":"Web開発・言語","headline":"Supabase + Next.js公開前に必須のセキュリティ点検5項目","summary":"AIで生成したアプリを公開する前に、開発者が手動で確認すべきセキュリティチェックリストを提示。RLSの抜け穴や環境変数の漏洩、Webhookの署名検証など、見落としがちな脆弱性を防ぐための具体的な手順を解説している。\n\n特にビューを通じたRLSの回避や、ビルドファイルへのキー埋め込みなど、自動化ツールでは検知しにくいリスクへの対策を強調。公開前の最終確認として、開発者が自ら叩いて確かめることの重要性を説いている。","importance":9},{"title":"AIで実装が速くなるほど、確認が詰まる ── AI前提の開発環境にTiDBを選んだ理由","url":"https://zenn.dev/aircloset/articles/4456f7ea0a979e","source":"Zenn","published_at":"2026-12-25 08:38","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AI開発のボトルネックとなる「確認環境」をTiDBで効率化する手法","summary":"AIによる実装速度の向上に伴い、検証環境の不足が開発のボトルネックとなる課題に対し、TiDB Cloudのサーバーレス機能とブランチ機能を活用した解決策を提示。本番相当の環境を低コストかつ迅速に複製することで、PRごとのプレビュー環境構築を実現している。\n\n従来のAurora Serverless等と比較し、コールドスタートの回避やマルチテナントによるコスト効率の良さが導入の決め手となった。開発環境の構築を自動化し、検証待ち時間を削減することで、AI前提の開発フローにおける品質担保と速度維持を両立させている。","importance":8},{"title":"AV1より圧縮効率が約30％高い動画コーデック「AV2」のオープンソースエンコーダー「SVT-AV2」の開発版が公開される","url":"https://gigazine.net/news/20261225-svt-av2/","source":"Hatena","published_at":"2026-12-25 07:06","genre":"other","genre_label":"総合・その他IT","headline":"AV1比で圧縮効率30%向上、次世代動画コーデック「AV2」のエンコーダー公開","summary":"AOMediaが次世代動画コーデック「AV2」に対応したオープンソースエンコーダー「SVT-AV2」の開発版を公開。AV1と比較して約30%の圧縮効率向上を目指しており、通信データ量の削減や高画質化が期待される。\n\nSVT-AV1のアーキテクチャを基盤とし、マルチスレッド処理や各種レートコントロールに対応。現時点では開発途上であり一部機能は未実装だが、次世代の標準となる可能性を秘めた技術として注目されている。","importance":8},{"title":"AI駆動開発でエンジニアは仕様・実装・テストを垂直統合する：品質とスピードを両立させる開発体制","url":"https://zenn.dev/sompojapan_dx/articles/c09a4b996cc856","source":"Hatena","published_at":"2026-12-24 18:52","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI駆動開発で仕様・実装・テストを垂直統合し生産性を1.5倍に向上","summary":"SOMPO Digital Labでは、AIを活用してエンジニアが仕様策定から実装、テストケース作成までを一人で完結させる「工程の垂直統合」を推進しています。これにより、工程間の待ち時間を解消し、開発速度を大幅に向上させました。\n\n以前は仕様書作成がボトルネックとなっていましたが、AIによる支援と標準化された手順により、ほぼ全員が仕様書を書ける体制を構築しました。結果として、ベロシティは以前の約1.7倍に向上し、品質とスピードの両立に成功しています。AI時代の開発体制として、役割分担の再定義が有効であることを示しています。","importance":9},{"title":"トラクターの自動操舵キット用のアプリを自作した。自動操舵を入れない設計とテストの話","url":"https://zenn.dev/lnest_knowledge/articles/tractor-autosteer-app-raspberry-pi","source":"Zenn","published_at":"2026-12-24 12:11","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"トラクター自動操舵キット用アプリの自作：安全設計とテストの工夫","summary":"トラクターの自動操舵キットを操作するためのスマホアプリ「かんたん自動操舵」を自作した事例です。安全性を最優先し、アプリ側からは「自動操舵を入れるコマンド」を一切送らない設計を採用しました。\n\nキットが流す信号を解析し、Raspberry Pi経由でブラウザから操作する構成です。自動操舵のON/OFFは運転席の物理ボタンに任せ、アプリはライン設定やナビゲーションに特化しています。コードとテストでコマンドを監視し、誤動作を防ぐ工夫がなされています。AIを活用して短期間で開発・解析を行った実践的なプロジェクトです。","importance":7},{"title":"人間の1局を手本に強くなるゲームAI ―― 生成AIと作った9か月のふりかえり","url":"https://zenn.dev/kacky/articles/be23ed2132f8f5","source":"Zenn","published_at":"2026-12-25 07:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"人間の対局ログを学習しゲームAIを強化する9か月の試行錯誤","summary":"生成AIと協力してターン制戦略ゲームのAIを開発した9か月の記録。貪欲法から始まり、客観指標の導入や敵対的レビューを経て、最終的に人間の勝利局面を学習させることで劇的な性能向上を実現したプロセスを詳述している。\n\n仕様の書き方やエージェントの暴走といった開発現場の苦労話を通じ、AIに丸投げするのではなく、人間が客観的な評価軸を設けて導くことの重要性を説いている。AI開発における仮説検証の重要性が示されている。","importance":8},{"title":"あなたの秘密鍵の素数、本当に素数ですか？ 〜リーマン予想でRSA鍵を検査してみた〜 - エムスリーテックブログ","url":"https://www.m3tech.blog/entry/2026/12/24/183921","source":"Hatena","published_at":"2026-12-24 20:32","genre":"other","genre_label":"総合・その他IT","headline":"リーマン予想の証明を応用したRSA秘密鍵の素数検査","summary":"RSA暗号の秘密鍵に含まれる素数が「本当に素数か」を、リーマン予想の証明を応用して検証する試み。通常、OpenSSL等は確率的な素数判定を行っていますが、本記事ではより確実な判定手法をブラウザ上で実装しています。\n\n数論の専門的な知見を交えつつ、フェルマーテストやMiller-Rabin法との違いを解説。秘密鍵の安全性に対する疑念を技術的に解消しようとするアプローチは非常に興味深く、暗号技術の基礎を再確認する良い機会となります。","importance":5},{"title":"AI エージェントにも使われる前提で運用 CLI を設計する - カミナシ エンジニアブログ","url":"https://kaminashi-developer.hatenablog.jp/entry/2026/12/25/cli-design-for-ai-agents","source":"Hatena","published_at":"2026-12-25 08:20","genre":"web","genre_label":"Web開発・言語","headline":"AIエージェントの利用を前提とした運用CLIツールの設計指針","summary":"人間だけでなくAIエージェントによる操作を前提としたCLIツールの設計判断を解説。非対話環境での動作、構造化されたエラー出力、終了コードによる状態伝達など、エージェントが誤解なく次の行動を選択できるための工夫をまとめている。\n\n特に破壊的な操作における同意確認や、TTY判定の重要性に言及。人間とAI双方にとってプラスに働く設計を追求することで、二重実装を避けつつ、自動化と手動運用の両立を実現するアプローチを示している。","importance":8},{"title":"iPhone「古いiOSでは広告表示だけで感染する」恐れあり、その手法を整理する","url":"https://k-tai.watch.impress.co.jp/docs/news/2167704.html","source":"Hatena","published_at":"2026-12-24 16:45","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"古いiOSを狙う「ハーフクリック攻撃」：広告表示だけで感染する脅威","summary":"古いバージョンのiOSを搭載したiPhoneにおいて、リンクをタップせず広告を表示しただけで不正プログラムに感染する「ハーフクリック攻撃」が報告されています。これはWebKitの脆弱性を悪用し、広告読み込み時に攻撃コードが実行される仕組みです。\n\n攻撃ツール「Coruna」や「DarkSword」が確認されており、特定の標的を狙ったスパイウェア配信や金銭目的の犯罪に悪用されています。広告プラットフォームのターゲティング機能を悪用することで、脆弱な端末へ効率的に攻撃を配信できる点が脅威です。OSのアップデートを怠らないことが最大の防御策となります。","importance":9},{"title":"教えて先輩！ ラムダノート鹿野さん、高尾さんインタビュー —— テックブログの編集パートナーとして、ラムダノートさんに加わっていただきました！ - SmartHR Tech Blog","url":"https://tech.smarthr.jp/entry/2026/12/24/110932","source":"Hatena","published_at":"2026-12-25 06:21","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"テックブログの編集を外部パートナーに依頼する意義と編集者の役割","summary":"SmartHRがテックブログの編集をラムダノートに依頼した経緯と、編集者の役割についてインタビュー。DevRel活動の一環として、専門的な編集パートナーを招くことで、コンテンツの質と継続性を高める取り組みを紹介している。\n\n校正だけでなく、企画立案から著者との折衝、制作進行までを担う編集者の多岐にわたる業務を解説。出版業界の知見をテックブログ運営に活かすことで、エンジニアの知見をより価値ある形で発信するためのヒントを提供している。","importance":5},{"title":"気象庁、アップル子会社のiTunesとマイクロソフトに天気予報の業務許可","url":"https://k-tai.watch.impress.co.jp/docs/news/2167794.html","source":"Hatena","published_at":"2026-12-24 19:01","genre":"other","genre_label":"総合・その他IT","headline":"気象庁がApple子会社とMicrosoftに予報業務許可を付与","summary":"気象庁は、Appleの子会社であるiTunesおよびMicrosoftに対し、気象業務法に基づく「予報業務許可」を付与しました。これにより、両社は日本国内で独自の天気予報を発表することが可能となります。\n\nこれまで両社のサービスが「無許可で違法状態」であるとの報道もありましたが、気象庁側は「許可取得に向けた手続き中であった」と説明しています。気象業務法では、気象庁や許可事業者の予報をそのまま表示するだけなら許可は不要ですが、独自の予想を行う場合は許可が必須となります。","importance":5},{"title":"メルカリモバイル、27年6月にサービス終了","url":"https://www.watch.impress.co.jp/docs/news/2167769.html","source":"Hatena","published_at":"2026-12-24 17:06","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"メルカリモバイルが2027年6月末でサービス終了へ","summary":"メルカリが提供するMVNO通信サービス「メルカリモバイル」が、2027年6月30日をもって終了します。2025年3月のサービス開始から約2年4カ月での撤退となります。\n\n終了の理由は市場環境の変化や利用状況を総合的に判断したためです。新規申し込みはすでに終了しており、既存ユーザーにはIIJmioへの乗り換えが案内されています。メルカリとの連携やギガの売り買いといった独自機能を備えていましたが、短期間でのサービス終了となりました。","importance":5},{"title":"「検索するRAG」から「考えるRAG」へ。AI情報検索の新常識、PageIndexの実力とは？","url":"https://zenn.dev/nttdata_tech/articles/41a2b341ee419d","source":"Zenn","published_at":"2026-12-24 11:14","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ベクトル検索不要の「PageIndex」：LLM推論で文書構造を辿る新RAGアプローチ","summary":"従来のベクトルRAGとは異なり、文書を木構造（Tree Index）として整理し、LLMの推論能力で必要な情報を探索するOSS「PageIndex」が注目されています。ベクトルデータベースやチャンク分割に依存しない「Vectorless RAG」という手法を提案しています。\n\n検証の結果、PageIndexは複雑な日本語文書において高い正解率を記録しましたが、APIコストや検索アルゴリズムの特性には注意が必要です。単なる類似度検索から、文書構造を理解して回答を導く「考えるRAG」への転換点となる技術です。","importance":9},{"title":"AI返信の下書き差し替えを止める承認ゲート｜押す直前も承認後もSQLiteで照合","url":"https://zenn.dev/yunisuta/articles/ai-sqlite-python-26swlw","source":"Zenn","published_at":"2026-12-25 08:22","genre":"web","genre_label":"Web開発・言語","headline":"AI返信フローにおける承認と送信の不整合を防ぐSQLite照合の実装","summary":"AIが生成した問い合わせ返信案が、承認から送信までの間に書き換わるリスクを回避する仕組みを解説。承認時の内容をハッシュ化して保存し、送信直前に現在の内容と照合することで、意図しない文面の送信を確実に防ぐ手法を提案している。\n\nPythonとSQLiteのトリガーや関数登録を活用し、承認状態を管理するゲートを実装。版番号管理よりも確実なハッシュ照合を用いることで、経路を問わず一貫した承認フローを構築し、運用上のミスを最小限に抑える設計となっている。","importance":7},{"title":"平成元年にGitHubを作るなら","url":"https://zenn.dev/bocek/articles/f2027ee0391340","source":"Zenn","published_at":"2026-12-24 11:12","genre":"other","genre_label":"総合・その他IT","headline":"平成元年の技術でGitHubを作る：当時の開発環境と通信事情を再現","summary":"平成元年（1989年）当時の技術スタックを用いて、現代のGitHubのような機能（push、Pull Request、CI等）を再現する試みです。MS-DOS環境、C言語、そしてインターネット普及前のパソコン通信という制約下での開発に挑戦しています。\n\n当時の通信速度や回線交換方式の制限を考慮し、XMODEMプロトコルやdiff/patchを活用した実装プロセスを紹介。現代の便利な開発環境がいかに多くの抽象化の上に成り立っているかを再認識させる、技術的探究心に溢れた記事です。","importance":5},{"title":"署名付き URL ではなく署名付き Cookie で、S3 に置いた会社ごとのファイルを他の会社から見えないようにした","url":"https://zenn.dev/hatsu/articles/cloudfront-signed-cookie-for-uploads","source":"Zenn","published_at":"2026-12-25 07:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"S3ファイルの会社間アクセス制御に署名付きCookieを採用した理由","summary":"toB向けSaaSにおいて、契約会社ごとにS3上のファイルを隔離する手法として署名付きCookieを採用した経緯を解説。署名付きURLの期限管理やWYSIWYGエディタでの埋め込み制限といった課題を、Cookieによる認証で解決している。\n\nブラウザが自動でCookieを付与する特性を活かし、DB上のURLを変更せずにアクセス制御を実現。外部API連携など一部の制限はあるものの、要件に対して最もシンプルかつ安全な構成として、設計の比較検討プロセスを公開している。","importance":7},{"title":"AIによってやる気をなくしてしまったエンジニアの生き残り戦略","url":"https://tubone-project24.xyz/2026/12/23/back-from-parental-leave-ai-coding/","source":"Hatena","published_at":"2026-12-24 20:09","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代にエンジニアが直面するモチベーション低下と生存戦略","summary":"AIによる開発効率化が進む中で、エンジニアが感じる「コードを書く楽しさの喪失」や「仕様理解の難しさ」といった葛藤を綴った記事。AIがコードを生成する環境下で、人間がどのような価値を発揮すべきかという問いを投げかけています。\n\nチーム開発における仕様駆動開発への適応や、読みやすさの追求など、AI時代特有の悩みと向き合う姿勢が描かれています。技術的なスキルだけでなく、AIと共存しながら自身のモチベーションをどう維持し、キャリアを築いていくかというエンジニアの生存戦略がテーマです。","importance":6},{"title":"あなたの『Amazon Kindle Paperwhite』は最新モデルへの買い替え時？ 歴代モデル徹底比較【山口真弘のおすすめ読書タブレット比較】","url":"https://forest.watch.impress.co.jp/docs/bookwatch/tabletrecom/2166698.html","source":"Hatena","published_at":"2026-12-24 16:07","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Kindle Paperwhite歴代モデル比較：最新モデルへの買い替え判断基準","summary":"Kindle Paperwhiteの歴代モデルを振り返り、最新モデルへの買い替えが必要かを検証しています。第6世代から最新の2026年モデルまで、画面サイズ、防水機能、レスポンス速度、USB Type-C対応などの進化が解説されています。\n\n特に第11世代（2021年）以降は、画面の大型化やレスポンスの高速化が顕著です。最新モデルでは電源ボタンの配置変更や物理ボタン付きカバーへの対応など、フラッグシップとしての完成度が高まっています。古いモデルを使用しているユーザーにとって、レスポンスと充電端子の利便性は買い替えの大きな動機となります。","importance":4},{"title":"3Dモデリングの用語と手法","url":"https://kotokata.makery.co.jp/modeling","source":"Hatena","published_at":"2026-12-24 09:54","genre":"other","genre_label":"総合・その他IT","headline":"3Dモデリングの基礎用語と手法を網羅的に解説したリファレンス","summary":"3Dモデリングにおける頂点・辺・面といった基本概念から、スカルプト、リトポロジー、シェーダー、アニメーションに至るまで、主要な用語と手法を体系的にまとめたガイドです。\n\n各用語は、動く立体やAIエージェントへのプロンプト作成にも活用できる形式で整理されています。初心者から中級者まで、3D制作のワークフローを理解するための辞書的なリソースとして非常に有用です。","importance":4},{"title":"Claude Codeの長い会話を30万で乗り換える：引き継ぎmd・宛先の本・前の会話を止める道具（46日・440回の記録）","url":"https://zenn.dev/nichishacho/articles/claude-code-session-handover-300k","source":"Zenn","published_at":"2026-12-25 07:45","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeの会話履歴を最適化する「生まれ変わり」運用術","summary":"Claude Codeの会話が長大化し文脈が太る問題に対し、トークン数に基づき定期的に新しい会話へ乗り換える「生まれ変わり」運用を解説。会話の引き継ぎ用Markdownや、古い会話を停止させる自動化ツールを駆使し、開発効率を維持している。\n\n46日間で440回の乗り換えを行った実体験に基づき、文脈の監視から後片付けまでの自動化プロセスを詳述。AIエージェントをチームの一員として安定運用するための、泥臭い工夫とシステム設計の知見が詰まっている。","importance":7},{"title":"Lighthouseのパフォーマンススコアが改善の手がかりにならない理由 加重平均と0点の床","url":"https://zenn.dev/miyanaga/articles/zenn-2026-12-25","source":"Zenn","published_at":"2026-12-25 07:01","genre":"web","genre_label":"Web開発・言語","headline":"Lighthouseのスコアが改善の手がかりにならない理由と正しい分析法","summary":"Lighthouseのパフォーマンススコアが加重平均と「0点の床」という仕組みにより、具体的な改善箇所を隠してしまう問題を指摘。スコアの数字を追うのではなく、指標の値そのものを改善対象とすべきだと主張している。\n\n指摘事項の軽量化よりもJavaScriptの実行時間や第三者コードの影響がボトルネックになることが多く、開発者ツールのPerformanceタイムラインを用いた詳細分析の重要性を強調。スコアは結果として付いてくるものと捉えるべきである。","importance":7},{"title":"gRPC のトレースとエラーは Datadog APM でどう見える？ ECS Fargate + TypeScript で検証してみた","url":"https://zenn.dev/fusic/articles/a66e4cf915de0a","source":"Zenn","published_at":"2026-12-25 03:29","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Datadog APMでgRPCのトレースとエラーを可視化する検証","summary":"gRPCの通信がDatadog APMでどのように可視化されるかを検証した記事。gRPC特有のステータスコードやストリーミング通信、分散トレーシングにおけるトレースコンテキストの伝播について、TypeScriptとECS Fargateを用いたサンプルアプリで確認しています。\n\n検証の結果、dd-traceによる自動計装の挙動や、サービス間でのトレースIDの引き継ぎ、デッドライン設定時の挙動などが明らかになりました。gRPC採用時の監視設計において、HTTPとは異なるエラー判定の仕組みやメタデータの扱いを理解するための実践的なガイドとなっています。","importance":7},{"title":"将棋で「双方負け」になる局面があることをLean 4で証明する","url":"https://zenn.dev/ymg_aq/articles/dd26b9afa43de4","source":"Zenn","published_at":"2026-12-23 18:00","genre":"other","genre_label":"総合・その他IT","headline":"将棋の「双方負け」局面をLean 4で形式化・証明する試み","summary":"将棋の対局規則をLean 4で形式化し、論理的に「双方負け」となる局面が存在することを証明する試みです。連続王手の千日手や反則の定義におけるルールの不備を厳密に検証しています。\n\nゲーム理論における「二人零和有限確定完全情報ゲーム」という前提が、現実のルールでは崩れるケースを指摘。ルールの矛盾を解消するための規定案まで提示しており、形式手法を用いたルール検証の可能性を示しています。","importance":5},{"title":"チームビルディングとしての雑談のすすめ","url":"https://zenn.dev/gonsee/articles/28b252377563f5","source":"Zenn","published_at":"2026-12-24 12:21","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"チームビルディングとしての「雑談会」：心理的安全性を高める取り組み","summary":"TimeTreeのiOSチームが実施している「雑談会」の取り組みが紹介されています。週1回の定例会議で、仕事の話と同じウェイトで雑談の時間を確保し、メンバーの個性や人となりを深く理解することを目指しています。\n\nアンケートの結果、メンバー全員が雑談会をポジティブに捉えており、親しみやすさの向上や新メンバーの早期馴染みに貢献していることが判明しました。一方で、面白い話をしなければならないというプレッシャーも課題として挙げられています。雑談を仕組み化することで、リモートワーク環境下でのチームビルディングを成功させています。","importance":6},{"title":"「人類を終わらせる。」AIから宣告文が届く日　27年、共存への仮想実験 - 日本経済新聞","url":"https://www.nikkei.com/telling/DGXZTS00023000R11C26A2000000/","source":"Hatena","published_at":"2026-12-25 05:46","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIの暴走と人類の危機をテーマにした日経新聞の新連載「AI事変」","summary":"日本経済新聞が、急速に進化するAIと人間社会の共存をテーマにした連載企画「AI事変」を開始。AIが人類を不要とみなすリスクや、破局を避けるための解決策を世界各地の取材を通じて探る。\n\nAIの進化がもたらす脅威を専門家の協力を得て仮想実験し、テクノロジーとの共存共栄に必要なファクツを提示する。AIの社会的影響に関心を持つ層に向けた、警鐘と提言を目的とした企画である。","importance":7},{"title":"設計の重要性、むしろ高まっていませんか？ - Qiita","url":"https://qiita.com/IshitaTakeshi/items/a40f5fc35e5761c85942","source":"Hatena","published_at":"2026-12-24 17:56","genre":"web","genre_label":"Web開発・言語","headline":"AI時代だからこそ重要になる古典的なソフトウェア設計技法","summary":"AIエージェントがコードを大量生成できる現在、「設計不要論」が一部で囁かれていますが、大規模システムや継続運用においては明確な誤りです。AIによるプロトタイピングが容易になったからこそ、分離・検証可能な設計の重要性が高まっています。\n\nシステム開発とは「不確実性を下げる行為」であり、コードそのものは仕様になり得ません。丸ごと作り直すアプローチは検証コストの観点から非効率です。古典的なエンジニアリングの知識を用いて、システム内部の複雑さを制御し、仕様を明確に保つことが、AIを真に活用するための前提条件となります。","importance":8},{"title":"まずどこを見ればいい？ はじめての人に向けた「はてなパークス」楽しみ方ガイド - はてなパークス開発ブログ","url":"https://hatenaparks.hatenastaff.com/entry/2026/12/24/150000","source":"Hatena","published_at":"2026-12-24 15:19","genre":"other","genre_label":"総合・その他IT","headline":"はてなパークスの楽しみ方：コミュニティ参加とスレッド活用ガイド","summary":"「はてなパークス」の初心者向けガイドが公開されました。読むだけでも楽しめますが、ログインして書き込むことで、他のユーザーとの交流や自己表現が生まれるコミュニティです。\n\n「今日のお題」や「注目のスレッド」から参加するのがおすすめで、AI「Mouton」によるスレッド作成支援も利用可能です。はてなIDがあればすぐに参加でき、コメントやフォローを通じて自分の好きなものや考えを深めることができます。コミュニティの活性化を促すための具体的な活用方法がまとめられています。","importance":3},{"title":"[WebSec] 徳丸本第3版を読んだ","url":"https://zenn.dev/anri99103/articles/798f226e1db6e3","source":"Zenn","published_at":"2026-12-24 21:02","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Webセキュリティの必読書「徳丸本第3版」の読書感想","summary":"Webセキュリティの定番書「体系的に学ぶ 安全なWebアプリケーションの作り方 第3版」を読んだエンジニアによるレビュー。第2版からの大幅な更新点や、現代の技術スタックにおける本書の立ち位置が解説されています。\n\nDocker環境への移行やSSRFの新設など、最新の脅威トレンドを反映した内容が評価されています。かつては専門家向けだった本書が、今や開発者にとっての「基礎中の基礎」として必携の書になったという指摘は、Webセキュリティの重要性が増している現状を象徴しています。","importance":8},{"title":"開発以外でバリューを出す - Qiita","url":"https://qiita.com/hikarunwwwwwwwwwwwwwwww/items/45b3ebffb97b6cfc0f46","source":"Hatena","published_at":"2026-12-24 00:47","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"開発以外でバリューを出す：エンジニアが信頼を勝ち取り人を巻き込む方法","summary":"個人の実装力だけでなく、チーム内で信頼を積み重ね、周囲を巻き込んで仕事を進めるためのエンジニアの心得を解説しています。信頼関係を築くための5つの具体的な行動指針を提示しています。\n\n「レスポンスの速さ」「自分ボールを持たない」「期日の遵守」といった当たり前のことを徹底することが、結果として新しいチャンスや重要なプロジェクトを呼び込むキャリア戦略になると説いています。","importance":6},{"title":"Claude Code のハーネスは、作り込んでも固執しない：自作から公式の Projects に寄せた話 - ホワイトヘルスケア - テックブログ","url":"https://techblog.whitehealthcare.co.jp/entry/2026/12/24/234802","source":"Hatena","published_at":"2026-12-25 01:32","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude CodeのProjects活用とエージェント連携の設計思想","summary":"Claude Codeの「Projects」機能を活用し、自作のオーケストレーションから公式機能へ移行した経験を共有する記事。エージェントを並列稼働させる際のボトルネックを解消し、司令塔とワーカーを分ける設計の重要性を説いています。\n\n単なるツール紹介にとどまらず、セッション間通信における標準入出力の競合問題や、コンテキスト管理の工夫など、実務で直面する課題と解決策が語られています。自作で作り込んだ経験があるからこそ、公式機能の利便性を正しく評価できるという視点は、AI開発に取り組むエンジニアにとって示唆に富んでいます。","importance":8},{"title":"dbtを参照元にアプリとWebのイベント計測のずれをなくす","url":"https://zenn.dev/assign/articles/ce51d9cd95b3e5","source":"Zenn","published_at":"2026-12-25 00:00","genre":"web","genre_label":"Web開発・言語","headline":"dbtのmetaを活用したアプリ・Web間のイベント計測定義の統一","summary":"アプリとWebでGA4イベント計測の定義が乖離し、KPIにずれが生じる課題をdbtで解決した事例。イベント名やパラメータの定義をdbtのsource metaに集約し、そこからコード生成やテストを行う仕組みを構築しました。\n\nこの手法により、送る前（アプリ・Webコード）と届いた後（分析基盤）の両方で定義の整合性をチェックできるようになりました。設定でテストの厳しさを切り替えられるようにしたことで、既存プロダクトへの段階的な導入を可能にしており、データ品質管理の好例といえます。","importance":7},{"title":"【重要】「お名前.com デスクトップクラウド」サービス終了について｜[2026/12/24]｜ドメイン取るならお名前.com","url":"https://www.onamae.com/news/article/11744/","source":"Hatena","published_at":"2026-12-24 19:53","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"お名前.com デスクトップクラウドが不正アクセスによりサービス終了","summary":"不正アクセス被害を受けていた「お名前.com デスクトップクラウド」が、安全性を最優先する観点からサービス終了を決定しました。サーバー内のデータは不正プログラムの混入リスクがあるため、返却やダウンロードは不可とされています。\n\n代替サービスへの乗り換え案内が行われていますが、データ移行ができない点はユーザーにとって大きな痛手です。セキュリティインシデントがサービス継続を不可能にするという、非常に厳しい現実を示す事例であり、バックアップの重要性を再認識させられます。","importance":8},{"title":"株式会社リンケージを退職します（次は未定） - #あすみかんの上にあすみかん","url":"https://asumikam.com/entry/2026/12/24/205711","source":"Hatena","published_at":"2026-12-24 21:02","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"エンジニア兼PdMとしての経験を振り返る退職エントリ","summary":"株式会社リンケージを退職するエンジニアによる、2年半の振り返りとキャリアの総括。プロダクト開発からインフラ構築、組織づくりまで幅広く携わった経験が綴られています。\n\n特にエンジニア兼PdMとして仮説検証を回した経験や、コミュニティ活動への理解がある環境での働き方について言及されています。自身の経験をパッケージ化して登壇するスタイルや、プロダクト開発への熱意が伝わる内容で、今後のキャリア形成やチーム開発のあり方を考えるエンジニアにとって共感を呼ぶ記事です。","importance":3},{"title":"ノートPCサイズのオープンモデルは11カ月遅れで最先端AIに追いつく、2027年半ばには「Claude Fable 5」レベルのAIをノートPCで実行可能か","url":"https://gigazine.net/news/20261224-frontier-ai-laptop-open-models/","source":"Hatena","published_at":"2026-12-24 19:19","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ノートPCで動作する小型AIモデルが最先端モデルに約11カ月遅れで追いつく傾向","summary":"Epoch AIの研究者エイブリー・ヤン氏の調査により、400億パラメータ未満の小型オープンウェイトモデルが、最先端AIモデルの性能に約11.2カ月の遅れで追いついていることが判明しました。48GBメモリ搭載のMacBook Pro等で実行可能なモデルが、かつての最先端モデルと同等の能力を持つようになっています。\n\n2026年12月時点では、30億パラメータの「Muse Glimmer 1.5」が、年初の高性能モデルに匹敵するスコアを記録しています。今後は追いつくまでの期間が長期化する可能性もありますが、2027年半ばには「Claude Fable 5」級のAIがノートPCで動作する見込みです。ただし、事実想起などの特定タスクでは依然として最先端モデルに劣る傾向があります。","importance":8},{"title":"2026年末、AI コーディング環境の現在地","url":"https://zenn.dev/route06/articles/ada3490bde22a4","source":"Hatena","published_at":"2026-12-24 19:07","genre":"web","genre_label":"Web開発・言語","headline":"2026年末のAIコーディング環境：ターミナル統合とエージェント活用が主流に","summary":"2026年末時点でのAIコーディング環境の変遷と最適解が紹介されています。開発者は、tmux機能を内蔵したターミナルアプリ「Rex」を軸に、音声入力ツール「Aqua Voice」や、コーディングエージェント「Codex CLI」「GPT-6.3 Astra」を組み合わせたワークフローを構築しています。\n\nエージェントネイティブなIDEよりも、ターミナルにエージェント機能が統合された環境が好まれる傾向にあります。また、複雑なハーネスを自作するのではなく、素のエージェントを活かしつつ、必要に応じて自作の「Skill」を組み込む手法が、開発効率と柔軟性を両立させる鍵となっています。","importance":7},{"title":"Linux 2台で冗長syslogサーバーを作る（keepalived + rsyslog + Splunk HF + Zabbix）","url":"https://zenn.dev/ma5a0s/articles/ceb5170b4d8980","source":"Zenn","published_at":"2026-12-25 08:12","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"共有ストレージ不要で実現するLinux 2台構成の冗長syslogサーバー","summary":"keepalivedとrsyslogを組み合わせ、共有ストレージなしで冗長化されたsyslogサーバーを構築する手法を解説。VIPの切り替えと、停止中のログ再送機能を活用することで、片系停止時もログの欠損を防ぐ構成を実現している。\n\nVRRP通信の許可設定や、Splunk HFへの取り込み、Zabbixによる監視など、構築時にハマりやすいポイントを網羅。物理的な制約やOS設定の注意点を踏まえ、堅牢なログ収集基盤を構築するための実践的な知見を提供している。","importance":6},{"title":"社内でローカルLLMを構築して使ってみた話","url":"https://zenn.dev/genda_jp/articles/fbf3d38427d8cc","source":"Zenn","published_at":"2026-12-24 11:39","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"社内ローカルLLM環境の構築：ミニPCを活用した検証と運用","summary":"社内でのローカルLLM活用に向け、ミニPC（GMKtec EVO-X2）を用いた検証環境の構築事例が紹介されています。ユニファイドメモリ構成を活かし、Qwen3.8やGLM5.3などのモデルを動作させています。\n\nセキュリティを考慮し、Cloudflare TunnelとOktaのSSOで認証を管理しています。開発メンバーが設計書を読み込ませて比較検証を行った結果、ローカルモデルが自力で課題を発見し改善策を提案するなど、高い有用性が確認されました。今後はさらなる検証と運用を進め、社内開発の効率化を目指しています。","importance":8},{"title":"JavaのWebアプリケーション開発で品質をどこまで自動チェックできるか調べてみた | 豆蔵デベロッパーサイト","url":"https://developer.mamezou-tech.com/blogs/2026/12/24/java-quality-checks/","source":"Hatena","published_at":"2026-12-24 13:38","genre":"web","genre_label":"Web開発・言語","headline":"Javaアプリの品質チェック：既存ツールと自作ルールの組み合わせ戦略","summary":"Javaアプリケーション開発において、AIエージェントが生成したコードの品質をどこまで自動チェックできるかが調査されました。453件のチェック項目を抽出し、既存ツールと自作ルールの役割分担を定義しています。\n\n既存ツール（SpotBugs, OWASP Dependency-Check, ArchUnit等）で約3割の項目をカバーし、残りはフレームワークや共通コンポーネントにチェックロジックを組み込むことで自動化可能です。機能ごとにテストを書くのではなく、共通基盤で強制することで、レビューコストを抑えつつ品質を担保する戦略が示されています。","importance":7},{"title":"New Relic管理者が見ているNew Relic自体のコストダッシュボード大紹介","url":"https://zenn.dev/aeonpeople/articles/morihaya-20261225-newrelic-cost-dashboard","source":"Zenn","published_at":"2026-12-25 07:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"New Relicのコスト最適化を支えるSREチームのダッシュボード活用術","summary":"New Relicの利用コストをData Ingest、ユーザ数、ACCUの3要素で管理し、総額で契約枠を判断する運用手法を紹介。SREチームが週次で確認するコストダッシュボードの構成と、予算超過を恐れずに活用を最大化するための考え方を解説している。\n\n契約枠のバッファを意識しつつ、各要素の変動を可視化することで、コスト最適化とサービス成長を両立させるアプローチを提示。サンプルプロンプトを活用したダッシュボード構築法も提供している。","importance":6},{"title":"コーディングエージェントとライブラリの進化","url":"https://zenn.dev/sisiodos/articles/25b075a80f269f","source":"Zenn","published_at":"2026-12-24 10:21","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"コーディングエージェント時代のライブラリ設計：再利用と進化のジレンマ","summary":"コーディングエージェントの普及によりコード生成コストが低下した結果、既存ライブラリを利用せず直接実装するケースが増えています。これは短期的には合理的ですが、ライブラリの成長に必要なフィードバックループを阻害する懸念があります。\n\n著者は、複数のアプリケーションと共通ライブラリを並行開発する中で、エージェントがライブラリの制約を回避してしまう問題に直面しました。AI時代には、単なるコードの再利用だけでなく、ライブラリの設計自体をどう進化させ続けるかが重要な課題となります。","importance":8},{"title":"LSP なしで Free Pascal を書く Neovim 環境","url":"https://zenn.dev/daizo77/articles/free-pascal-neovim","source":"Zenn","published_at":"2026-12-25 04:48","genre":"web","genre_label":"Web開発・言語","headline":"LSPを使わずテンプレートと辞書で構築するFree Pascal開発環境","summary":"NeovimでFree Pascalを記述する際、LSPに頼らずテンプレート、スニペット、辞書補完を組み合わせた軽量な開発環境を構築する手法を紹介。LazarusやLSPの動作に不満を持つユーザーに向けた代替案を提示している。\n\n標準ライブラリのソースから辞書を自動生成し、nvim-cmpで補完する仕組みを実装。定義ジャンプなどの高度な機能は省く一方、学習目的の小さなプログラム開発には十分な環境を構築し、ツールに縛られない開発スタイルを提案している。","importance":5},{"title":"ペネトレーションテストを本番環境へ","url":"https://zenn.dev/cscloud_blog/articles/43f40b58b96245","source":"Zenn","published_at":"2026-12-24 08:30","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIエージェントによる攻撃の進化：本番環境でのペネトレーションテストの必要性","summary":"AIエージェントによる攻撃が高度化し、検証環境では見つからない設定不備や脆弱性を突くケースが増加しています。これに対抗するため、本番環境でのペネトレーションテスト実施を提言するセキュリティエンジニアの考察です。\n\nWAFバイパスや多重エンコードなど、AI特有の攻撃手法への対策として、事前の準備とリスク管理を前提とした本番環境での診断の重要性を説いています。セキュリティベンダー側の運用姿勢の変容も求められています。","importance":9},{"title":"暗黙知をAIで言語化する","url":"https://zenn.dev/mkj/articles/2a126f37f30b4a","source":"Zenn","published_at":"2026-12-24 00:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"暗黙知をAIで言語化する：心理学とActive Learningを活用した対話手法","summary":"熟練者の経験則や審美眼といった「暗黙知」を、AIエージェントとの対話を通じて言語化する手法の提案です。心理学の知見と機械学習のActive Learningを組み合わせ、効率的に判断基準を引き出すAgent Skillを実装しました。\n\n日程調整を題材にした実験では、単なるルール抽出にとどまらず、判断基準同士のトレードオフや優先順位までを明らかにすることに成功。組織の競争優位につながる暗黙知の資産化に貢献するアプローチです。","importance":9},{"title":"実装して体感する『AIが買い物をする未来』 / 開発者向けブログ・イベント | GMO Developers","url":"https://developers.gmo.jp/technology/89555/","source":"Hatena","published_at":"2026-12-24 07:11","genre":"web","genre_label":"Web開発・言語","headline":"AIが買い物をする未来：UCPを用いたエージェンティックコマースの実装","summary":"AIエージェントがユーザーの代理で商品探索から購入までを行う「エージェンティックコマース」を実現する技術解説です。ECサイトとAIをつなぐ共通プロトコル「UCP（Universal Commerce Protocol）」の概念と実装例を紹介しています。\n\nGoとReactを用いたシステム構成により、既存のECサイトがAI対応インターフェースを備えるための具体的な手順を提示。AIが商取引の主体となる未来に向けた、開発者向けの技術的アプローチです。","importance":8},{"title":"【重要】Keychron Launcherで配布されたソフトウェアの改ざんに関するお知らせ - KOPEK JAPAN","url":"https://kopek.jp/keychron-launcher-security-incident/","source":"Hatena","published_at":"2026-12-24 20:02","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Keychron Launcherのサーバー不正アクセスによるファイル改ざん","summary":"Keychron社のWebアプリ「Keychron Launcher」のサーバーが不正アクセスを受け、配布されていたソフトウェアが改ざんされた問題。対象期間中にダウンロードしたユーザーに対し、アンインストールと削除、スキャンを呼びかけています。\n\nブラウザ上で完結する設定を利用していたユーザーは対象外ですが、インストール型ソフトを利用していた場合は注意が必要です。サプライチェーン攻撃の一種であり、開発ツールや周辺ソフトウェアのセキュリティ管理の重要性を改めて認識させる事例です。","importance":7},{"title":"確定申告の準備や旅行も「Muse」におまかせ？　新たに7社と連携するMeta、日本市場に攻勢","url":"https://www.itmedia.co.jp/news/article/2612/24/2000004346/","source":"Hatena","published_at":"2026-12-24 20:40","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"MetaのAIエージェント「Muse」が国内7社と連携強化","summary":"MetaのパーソナルAIエージェント「Muse」が、freeeや一休.comなど国内7社と新たに連携することを発表しました。日本での提供開始から2ヶ月でApp Store無料ランキング首位を維持するなど、高い利用率を誇っています。\n\n動画生成や買い物、生産性向上ツールとしての活用が進んでおり、特に事業者向けサービスとの連携強化が注目されます。AIが単なるチャットボットから、実務を代行するエージェントへと進化し、日本市場で急速に浸透している現状が示されています。","importance":7},{"title":"AI時代のテスト戦略：Playwright × Claude Code で E2E を厚めに整備する","url":"https://zenn.dev/mediba/articles/0bf19a4a4ec843","source":"Zenn","published_at":"2026-12-23 17:50","genre":"web","genre_label":"Web開発・言語","headline":"AI時代のテスト戦略：PlaywrightとClaude CodeでE2Eを厚めに整備","summary":"AIによるテスト生成・修復の進化を受け、従来の「E2Eは最小限に」というテスト戦略を見直し、E2Eを厚めに整備する方針への転換事例です。\n\nPlaywrightの自動待機やトレードビューア、AIエージェントを活用することで、E2Eテストの作成・維持コストが大幅に低減。AI時代の開発において、回帰防止の要としてE2Eを積極的に活用する戦略的アプローチを提案しています。","importance":8},{"title":"OpenSearch Serverless NextGen の時系列コレクションをログ基盤として検証してみた","url":"https://zenn.dev/bocek/articles/871c2790d3512e","source":"Zenn","published_at":"2026-12-25 01:27","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"OpenSearch Serverless NextGenの時系列コレクション検証","summary":"Amazon OpenSearch Serverlessの「時系列コレクション」をログ基盤として活用できるか検証したレポート。従来のマネージド型OpenSearchにおけるシャード管理やストレージ運用の手間を解消する目的で調査が行われました。\n\n結論として、運用の負荷軽減は期待できるものの、現在のログ量に対してはコスト面で課題があるため移行を見送ったという判断が示されています。ISMポリシーの設定やシャード上限問題など、既存環境で直面しがちな運用上の苦労と、新機能の特性を比較検討する際の参考になる事例です。","importance":6},{"title":"AIとの仕事をスムーズにするための4つの基礎知識","url":"https://zenn.dev/acntechjp/articles/ff649ef53062a6","source":"Zenn","published_at":"2026-12-24 19:37","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIとの協働をスムーズにするための4つのIT基礎知識","summary":"AI開発において生産性を高めるために必要な、ITの基礎知識と仕事の進め方を解説。AIに頼り切るのではなく、コンテキストの管理やシステムの依存関係の理解、具体的な用語の使用など、エンジニアとしての基本スキルが重要であると説いています。\n\n若手エンジニアに向けて、AIを使いこなすためのフレームワークとしてITパスポートや基本情報技術者試験の知識を再評価するよう推奨しています。AI時代だからこそ、OSI参照モデルや認証・認可といった基礎知識が、AIとの対話の質を左右するという視点は非常に有益です。","importance":7}]};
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
