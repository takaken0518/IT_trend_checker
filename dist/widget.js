// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-15 13:43:56 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"MetaがAIの学習に書籍を使うため一時的に世界中のスキャナーを買い占めていたことが明らかに","url":"https://gigazine.net/news/20261215-meta-book-scanning/","source":"Hatena","published_at":"2026-12-15 11:58","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"MetaがAI学習用に書籍を大量スキャン、スキャナー買い占めも","summary":"MetaがAIトレーニングのために数百万冊の書籍をスキャンするプロジェクト「Project Vellum」を推進し、一時は世界的なスキャナー不足を引き起こしていたことが社内記録から判明しました。著作権保護された書籍を裁断・スキャンする手法は、過去の判例で「フェアユース」と判断されたことを根拠としています。\n\n同様の活動はAnthropicやAppleも実施しており、AI開発企業によるデータ確保競争が激化しています。一方で、希少本や専門書が失われることへの懸念も指摘されており、AIの学習データ確保と著作権・文化財保護のバランスが大きな議論を呼んでいます。","importance":9},{"title":"セコムトラストシステムズのサーバー証明書の失効についてまとめてみた - piyolog","url":"https://piyolog.hatenadiary.jp/entry/2026/12/15/074637","source":"Hatena","published_at":"2026-12-15 07:57","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"セコムトラストシステムズの証明書失効問題の経緯と対策","summary":"セコムトラストシステムズが発行したSSL/TLSサーバー証明書の一部において、シリアル番号生成の不備が判明し、12月19日に一斉失効されることとなりました。原因は、CAシステムの起動時刻をシードとしていた擬似乱数生成器にあり、シリアル番号が予測可能であったためです。\n\n第三者の研究者による指摘で発覚し、同社は生成器の置き換えとレビュー手順の強化を実施しました。今回の事案は、認証局における乱数生成の重要性と、CTログを活用したセキュリティ監査の有効性を改めて浮き彫りにしました。","importance":9},{"title":"AI時代のコードレビューで大切にしたいこと - iimon TECH BLOG","url":"https://tech.iimon.co.jp/entry/2026/12/15","source":"Hatena","published_at":"2026-12-15 10:49","genre":"web","genre_label":"Web開発・言語","headline":"AI生成コードのレビューで陥る「違和感の消失」と対策","summary":"開発の多くをAIに依存するチームにおいて、AIが書いたコードのレビューで「違和感」を抱きにくくなる現象とその対策をまとめた記事です。AIのコードは一見整っているため、バグを見逃しやすいという課題があります。\n\n具体的な対策として、コードの見た目だけでなく、仕様との整合性確認、依存パッケージの信頼性検証、そして「実装とテストを同じAIに書かせない」といった工夫が提案されています。AIの出力を鵜呑みにせず、人間が意図を検証するプロセスを維持することが、AI時代のコードレビューには不可欠です。","importance":8},{"title":"「同じ結果」なら「同じ挙動」か？ LeanでSaaSの料金改定を検証してみた","url":"https://zenn.dev/seita1996/articles/lean-change-correctness","source":"Zenn","published_at":"2026-12-15 02:36","genre":"other","genre_label":"総合・その他IT","headline":"Lean 4を用いたSaaS料金改定における後方互換性の検証手法","summary":"ソフトウェアの料金改定において「既存の挙動を変えない」ことを保証するため、Lean 4を用いた形式検証の可能性を検証した記事。架空のSaaS料金モデルを題材に、請求額の一致が必ずしも契約内容や利用実績の引き継ぎを保証しないことを反例で示し、どのような条件を課せば後方互換性が証明できるかを実験している。\n\n記事では、事後条件（postcondition）の定義や、Leanの構文を用いた証明手順を解説。外部から観測可能な結果が一致しても内部状態に不整合が生じるリスクを指摘し、単なる請求額の照合を超えた厳密な検証の重要性を説いている。","importance":6},{"title":"Reinventing the SDLC around superintelligence","url":"https://grok.com/news/reinvent-the-sdlc-around-superintelligence","source":"Hatena","published_at":"2026-12-15 07:58","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIエージェント時代に最適化されたソフトウェア開発手法","summary":"AIエージェントがコード生成の主役となる中で、従来の人間中心のSDLC（ソフトウェア開発ライフサイクル）を見直す必要性が説かれています。コードベースをエージェントの「記憶」として最適化し、自己検証可能な環境を構築することが重要です。\n\nエージェントが自律的にタスクを完遂できる環境を整えることで、人間は個別の変更確認から、システム全体の品質を担保する「シェフ」のような役割へとシフトすべきだと提言しています。AIの能力を最大限に引き出すための、新しい開発組織のあり方を示唆する内容です。","importance":8},{"title":"Bambu Lab A1 miniをLANだけで見張る：MQTTの状態遷移を実測し、スマホに通知してMackerelでグラフにする","url":"https://zenn.dev/ik11235/articles/bambu-a1mini-lan-mqtt-monitor","source":"Zenn","published_at":"2026-12-15 12:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Bambu Lab A1 miniをLANモードで監視・通知・可視化する手法","summary":"3Dプリンタ「Bambu Lab A1 mini」をLAN専用モードで運用し、MQTT経由で状態を取得してスマホ通知やグラフ化を行う技術解説記事です。クラウド連携をオフにする代わりに、ローカル環境でプリンタの状態を詳細に把握する仕組みを構築します。\n\nPythonスクリプトを用いてMQTTの差分データをマージし、印刷の開始・停止・完了などのステータスをntfyで通知、温度や進捗をMackerelで可視化します。クラウドの制約を受けずに自動化や記録を行いたい上級者向けの構成であり、エラーコードの解釈や状態遷移の分析など、実用的な知見がまとめられています。","importance":6},{"title":"Google、「Gemini Live」をAIエージェントに進化　会話終了後も作業を継続、日本でも無料提供","url":"https://www.itmedia.co.jp/news/article/2612/15/2000004030/","source":"Hatena","published_at":"2026-12-15 10:48","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Google「Gemini Live」がAIエージェントへ進化、バックグラウンド作業も","summary":"Googleの音声対話機能「Gemini Live」が大幅アップデートされ、会話終了後もバックグラウンドで作業を継続するAIエージェント機能が追加されました。日本でも順次無料で提供されます。\n\nユーザーは音声やカメラを通じて複数の作業を並行して依頼でき、Geminiはカレンダーやメールなどのアプリと連携してタスクを完了させます。さらに、一般消費者向けの「Geminiエージェント」タブも新設され、自発的な通知や価格調査など、より能動的なサポートが可能になります。","importance":9},{"title":"免許を取ったばかりの私が、交通事故のオープンデータで「運転の練習ルート」を計算してみた","url":"https://zenn.dev/oguz/articles/beginner-drive-route-intro","source":"Zenn","published_at":"2026-12-14 14:45","genre":"other","genre_label":"総合・その他IT","headline":"交通事故オープンデータで「初心者向け安全運転ルート」を計算するアプリ","summary":"運転免許を取得したばかりの初心者が、安全な道から段階的に慣れるためのルート計算アプリが開発されました。警察庁の交通事故統計データとOpenStreetMapを活用し、事故の多い場所を避けるルートを自動生成します。\n\nPython、PostgreSQL、Reactを用いたこのプロジェクトは、AI（Claude Code）と協働して実装されました。今後はこの知見を路上犯罪の危険マップ作成に応用する予定であり、オープンデータとアルゴリズムを組み合わせた社会課題解決の好例となっています。","importance":6},{"title":"国際サイバー攻撃集団「AKIRA」壊滅へ　日欧警察タッグ、作戦名は「ディストピア」","url":"https://www.sankei.com/article/20261214-IW2VAUWIVFMPRJ2O44FVE47N4E/","source":"Hatena","published_at":"2026-12-15 00:06","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"日欧警察の共同捜査「ディストピア」でサイバー犯罪集団AKIRAを壊滅","summary":"警察庁と欧州警察機構（ユーロポール）による国際共同捜査「オペレーション・ディストピア」により、ランサムウェア攻撃集団「AKIRA」のインフラが無害化された。捜査の結果、AKIRAにサーバーを提供していた業者の運営者がルーマニアで拘束された。\n\nAKIRAは2023年以降、世界で1万2000社以上に攻撃を仕掛け、日本企業49社も被害を受けていた。今回の捜査では、暗号資産の追跡技術が決定打となり、中継サーバーや恐喝用チャットサーバーが特定された。国際的な連携によるサイバー犯罪対策の大きな成果として注目される。","importance":9},{"title":"テストはどこまで書けば十分か？分岐カバレッジ × ミューテーションテストで定義した「条件付き100%」という完了基準 - Tabelog Tech Blog","url":"https://tech-blog.tabelog.com/entry/advent-calendar-20261215","source":"Hatena","published_at":"2026-12-15 09:56","genre":"web","genre_label":"Web開発・言語","headline":"分岐カバレッジとミューテーションテストで定義する「条件付き100%」","summary":"食べログの開発チームが、テストの十分性を定量的に測るために「分岐カバレッジ」と「ミューテーションテスト」を組み合わせた完了基準を導入した事例です。200以上のアクションに対するテスト拡充において、何をもって「十分」とするかの曖昧さを解消しました。\n\n不要なテストを排除した「条件付き100%」をゴールに設定し、Claude Codeを活用して効率的にテストを拡充しています。この手法により、テストの質を定量的に担保し、検証漏れを効果的に発見できたとしています。継続的なメンテナンスとスクリプトの改善が今後の課題です。","importance":7},{"title":"答えより、問いを作る。AI に解を求めるほど、要件が膨らんでいくと気がついた話 - Speee DEVELOPER BLOG","url":"https://tech.speee.jp/entry/rethink-the-question","source":"Hatena","published_at":"2026-12-15 11:31","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIに解を求める前に「問い」を疑う、要件定義の落とし穴","summary":"AIを活用した社内問い合わせ自動化プロジェクトにおいて、AIに要件を詰めさせた結果、複雑な条件分岐が膨れ上がり破綻した経験談です。AIは提示された問いに対して「それっぽい答え」を即座に返すため、問い自体の妥当性を疑わないまま開発が進んでしまうリスクが指摘されています。\n\n著者は、AIにすべてを任せるのではなく、問題の切り分け方を見直し、信頼できる単位に分離する重要性を説いています。AI時代においては、解を求めるスピードよりも、解決すべき課題を正しく定義する「問いを作る力」がエンジニアに求められています。","importance":7},{"title":"【福田昭のセミコン業界最前線】 SSDが足りないからHDDが売れる、2026年はPC向け3.5インチも14.5%増","url":"https://pc.watch.impress.co.jp/docs/column/semicon/2164522.html","source":"Hatena","published_at":"2026-12-15 06:18","genre":"other","genre_label":"総合・その他IT","headline":"SSD不足でHDD需要が再燃、2026年はPC向けも増加","summary":"ストレージ市場において、SSDの供給不足を背景にHDDの需要が再評価されています。2026年にはPC向け3.5インチHDDの出荷台数が前年比で増加する見込みです。\n\nかつてはPC内蔵向けが主役でしたが、現在は大容量ニアライン向けが市場を牽引しています。HDD市場は出荷台数の減少と単価上昇という転換期を経て、エンタープライズ用途を中心に新たな成長フェーズに入っています。","importance":5},{"title":"Unity 6.6 Content Directories でアセット基盤を組んで分かった、うまくハマった点と課題に感じた点","url":"https://zenn.dev/watabe_h/articles/unity-content-directories-asset","source":"Zenn","published_at":"2026-12-15 00:04","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Unity 6.6 Content Directoriesを活用したアセット管理基盤の構築","summary":"Unity 6.6で正式導入された「Content Directories」を用いたアセット管理基盤の構築事例。Addressablesに代わる新しいアセットビルド・ロードシステムとして、省メモリ性と管理の簡便さを両立させるための設計と実装上の課題を共有している。\n\n単体API（ContentLoadManager）を利用することで、DLC対応に必要なディレクトリ分割を実現。一方で、生のAPIではキャンセル処理や共有アセットのアンロードに安全性の課題があるため、ラッパーを実装してライフサイクルを管理する手法を提案している。プロトタイプ段階の知見として、実運用に向けた設計のヒントとなる。","importance":7},{"title":"OpenAI Skydive の概要 - 最大26倍高速化した次世代Computer Use｜npaka","url":"https://note.com/npaka/n/n1aa5478772b2","source":"Hatena","published_at":"2026-12-15 06:58","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"OpenAIの新機能「Skydive」でPC操作が最大26倍高速化","summary":"OpenAIが発表した「Skydive」は、音声やテキストでPCをリアルタイム操作できるAIインターフェースです。従来のスクリーンショット方式からライブ映像認識へ切り替えることで、応答速度を最大26倍に高速化しました。\n\nユーザーの操作をAIが補佐するだけでなく、画面上のガイド表示や作業の引き継ぎも可能です。安全性チェックやユーザー介入の優先など、実用性と安全性を両立した設計となっており、macOS版から順次提供が開始されています。","importance":10},{"title":"ヨドバシカメラに不正アクセス、顧客のメールアドレス約1043万件が流出　外部連携システムが標的に","url":"https://www.itmedia.co.jp/mobile/articles/2612/14/news073.html","source":"Hatena","published_at":"2026-12-14 16:24","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ヨドバシカメラで不正アクセス、外部連携システムから約1043万件のメール流出","summary":"ヨドバシカメラは、管理システムへの不正アクセスにより、顧客のメールアドレス約1043万件が流出したと発表しました。11月18日から12月6日にかけて、外部サービスとの連携システムが標的となりました。\n\n氏名やパスワード、クレジットカード情報などの流出は確認されていませんが、フィッシング詐欺への悪用が懸念されます。同社は当該連携機能を停止し、正規メールを判別する「BIMI」の導入を進めるなど、監視体制の強化と再発防止策を講じています。","importance":9},{"title":"今までの「フォト」アプリは「フォト ビューアー」に、新しい「フォト」とも共存？／ちょっとややこしいですね【やじうまの杜】","url":"https://forest.watch.impress.co.jp/docs/serial/yajiuma/2164516.html","source":"Hatena","published_at":"2026-12-15 08:08","genre":"other","genre_label":"総合・その他IT","headline":"Windowsの「フォト」アプリが改称、新旧アプリの共存へ","summary":"Windows 11の「フォト」アプリがアップデートされ、従来のアプリが「フォト ビューアー」へと改称されました。今後は、画像閲覧に特化した軽量な「フォト ビューアー」と、クラウド連携や整理機能を備えた新しい「フォト」アプリが共存する形となります。\n\nユーザー環境によっては段階的に展開されており、画像を開く際のデフォルト動作は旧アプリが引き継ぐなど、使い勝手は維持されています。名称が過去の「Windows フォト ビューアー」と重複しているため混乱を招く可能性がありますが、機能面ではより整理された構成へと進化しています。","importance":3},{"title":"AIと証明の時代にこそGoでプロパティベーステストを書こう - YAMAGUCHI::weblog","url":"https://ymotongpoo.hatenablog.com/entry/2026/12/15/090000","source":"Hatena","published_at":"2026-12-15 09:20","genre":"web","genre_label":"Web開発・言語","headline":"AI時代にこそ重要になるGo言語のプロパティベーステスト","summary":"AIがコードを生成する時代において、生成されたコードが仕様通りに動くかを検証する手段として「プロパティベーステスト（PBT）」の重要性が高まっています。著者はGo言語向けのPBTライブラリ「pbt」を開発し、その意義を解説しています。\n\nPBTは入力を自動生成して性質を検証し、最小の反例を報告する手法です。ミューテーションテストがテスト自体の質を評価するのに対し、PBTは入力の自動化を担います。形式手法が注目される現在でも、コードの細部や仕様の不整合を安価に確かめる手段として、PBTは不可欠な役割を果たすと主張しています。","importance":7},{"title":"AI-DLCでPush通知基盤を開発して分かった「完了」の決め方","url":"https://zenn.dev/sboai_tech/articles/d214df66c6c682","source":"Zenn","published_at":"2026-12-15 09:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI-DLCでPush通知基盤を開発、作業完了の定義と記録の重要性","summary":"AI-Driven Development Life Cycle（AI-DLC）を用いてPush通知基盤を開発した経験から、作業の「完了」をどう定義し、記録すべきかを解説しています。AIに作業を依頼する際、何を根拠に完了と判断するかを言語化することが重要です。\n\n開発を小さなStepに分け、各Stepで確認すべき合格条件を明確にすることで、AIとの協働が円滑になります。また、設計や判断の根拠をMarkdownで記録し、ReferenceとArchiveに整理することで、後から経緯を追える状態を維持する手法が紹介されています。AI開発におけるマネジメントの好例です。","importance":6},{"title":"【Claude Code Remote Control】通勤中に働く分身","url":"https://zenn.dev/upgradetech/articles/3fc9b899552c25","source":"Zenn","published_at":"2026-12-14 15:15","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"スマホからPCのClaude Codeを遠隔操作する「Remote Control」活用術","summary":"Claude Codeの「Remote Control」機能を使えば、PCで実行中のセッションをスマホから操作可能です。外出先からスマホで指示を出し、PC上のファイルを操作したりコマンドを実行したりできるため、PCの蓋を閉じた状態でも作業を継続できます。\n\nスマホは操作画面として機能し、実際の処理はPC上で行われます。承認フローや通知機能も備えており、開発効率を大幅に高めることが可能です。ただし、PCのスリープ設定やセキュリティ面での注意が必要であり、公式ドキュメントでの最新仕様確認が推奨されます。","importance":7},{"title":"OpenAI、声でMacを自在に操作できる「Skydive」発表　従来のAI操作より最大26倍高速に","url":"https://www.itmedia.co.jp/news/article/2612/15/2000004025/","source":"Hatena","published_at":"2026-12-15 06:56","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"OpenAI、音声でMacを操作する「Skydive」を発表","summary":"OpenAIは、音声やテキストでMacをリアルタイム操作できる新機能「Skydive」を発表しました。GPT-6.1 Terraモデルを基盤とし、ライブ映像と音声を直接入力することで、従来のComputer Use機能を大幅に上回る応答速度を実現しています。\n\nProおよびBusiness Premiumユーザー向けに提供され、Windows版も近日公開予定です。作業の代行だけでなく、操作方法のガイドやユーザーとの協調作業にも対応しており、AIエージェントによるPC操作の新たなスタンダードとなる可能性を秘めています。","importance":10},{"title":"睡眠が40分減る→フィッシングメールを踏む人が13%増　約1万人で抜き打ち実験　米研究PNAS掲載","url":"https://www.itmedia.co.jp/news/article/2612/15/2000003856/","source":"Hatena","published_at":"2026-12-15 12:03","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"睡眠不足がフィッシング詐欺の被弾率を約13%高めることが判明","summary":"米カリフォルニア大学の研究チームが、サマータイム移行による約40分の睡眠不足がサイバーセキュリティに与える影響を調査しました。大学教職員約1万人を対象に、移行前後の月曜日に模擬フィッシングメールを送信して反応を比較したところ、睡眠不足のグループはリンクをクリックする確率が約13%高いことが明らかになりました。\n\nこれまで睡眠不足と認知機能低下の相関は知られていましたが、実生活環境での検証は稀でした。本研究は、わずかな睡眠不足が衝動的な意思決定を招き、セキュリティリスクを増大させることを定量的に示しました。セキュリティ対策には技術的な防御だけでなく、従業員の健康管理や睡眠環境の重要性が改めて浮き彫りとなりました。","importance":7},{"title":"「Zed」エディターのUIフレームワーク「GPUI」が独立、高速な「Rust」アプリを開発可能／Windows/macOS/Linux/Webで動作、ライセンスは「Apache 2.0」","url":"https://forest.watch.impress.co.jp/docs/news/2163853.html","source":"Hatena","published_at":"2026-12-15 08:05","genre":"web","genre_label":"Web開発・言語","headline":"Rust製UIフレームワーク「GPUI」が独立し開発加速","summary":"コードエディター「Zed」からUIフレームワーク「GPUI」が独立し、専用リポジトリでの開発が開始されました。Rustで記述され、GPUアクセラレーションを活用した120fpsの描画性能と、宣言的なUI記述が特徴です。\n\nElectronの反省を活かした設計で、クロスプラットフォーム対応やアクセシビリティも備えています。すでに複数のアプリで採用が進んでおり、Apache 2.0ライセンスで公開されたことで、今後さらに高速なRust製デスクトップアプリ開発の標準的な選択肢となることが期待されます。","importance":7},{"title":"権力、腐敗、そして虚偽――創業者をクビにできる会社、できない会社","url":"https://wirelesswire.jp/2026/12/95069/","source":"Hatena","published_at":"2026-12-15 06:56","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"テック企業の創業者支配とガバナンスの限界","summary":"イーロン・マスクやマーク・ザッカーバーグのような、議決権を掌握し取締役会を支配する創業者のあり方について、NVIDIAのジェンスン・フアンの事例を交えて考察しています。創業者崇拝が腐敗や説明責任の欠如を招くリスクが指摘されています。\n\nAI規制やテック企業の社会的責任が問われる中、創業者が絶対的な権力を持つ構造は、民主的なガバナンスと衝突しつつあります。テック業界における「創業者モード」の功罪と、今後の説明責任のあり方について深い洞察を提供しています。","importance":7},{"title":"LINEをClaudeに監視させて全部勝手に予定をカレンダーにぶち込ませた話","url":"https://zenn.dev/tanpang_dev/articles/537b47a147f675","source":"Zenn","published_at":"2026-12-14 23:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"LINEのトークをClaudeで監視しカレンダーへ自動登録する仕組み","summary":"LINEのトーク履歴から予定を自動抽出し、iCloudカレンダーへ登録・更新する全自動予定管理システムの構築事例。Androidサブ端末でLINEのローカルDBを読み取り、サーバーへ転送する仕組みを採用している。\n\n「文章を読むのはAI、決めるのはコード」という分担を肝とし、Claude APIでトークを整形して予定を判定。Python標準ライブラリのみで実装されたサーバーが、カレンダー登録や空き時間の通知を行う。個人の予定管理の苦手を技術で克服したユニークな個人開発事例である。","importance":6},{"title":"スマホのウィジェットを作れる機能がClaudeに追加される","url":"https://gigazine.net/news/20261215-claude-widget/","source":"Hatena","published_at":"2026-12-15 11:47","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claudeがスマホ用ウィジェット作成に対応、指示だけでホーム画面へ","summary":"AnthropicのAI「Claude」に、AndroidおよびiOS用のホーム画面ウィジェットを作成する機能が追加されました。ユーザーはClaudeに対して「会議予定を表示する」「カウントダウンを表示する」といった指示を出すだけで、専用のウィジェットを生成・配置できます。\n\nウィジェットはClaudeに接続したアプリやウェブサイトと連携し、定期的に情報を更新します。ベータ版のため共有機能などは未対応ですが、AIが生成したUIを直接スマホのホーム画面に組み込める点は、AIエージェントの活用範囲を大きく広げるアップデートと言えます。","importance":8},{"title":"Windows 11、ついにレガシーBIOS対応終了　古いPCは注意","url":"https://ascii.jp/elem/000/004/460/4460858/","source":"Hatena","published_at":"2026-12-15 10:25","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Windows 11がレガシーBIOS対応を終了、UEFI必須へ","summary":"マイクロソフトは次期Windows 11およびWindows Serverにおいて、レガシーBIOSへの対応を終了すると発表しました。今後はUEFIで起動する環境が必須となり、古いPCや第1世代仮想マシンでは新規インストールやアップデートができなくなります。\n\n2027年1月からはInsider Previewでも対応が打ち切られる予定です。現在使用中のPCが影響を受けるかは「msinfo32」コマンドで確認可能です。古いハードウェアや仮想環境を運用しているユーザーは、UEFIへの移行計画を立てる必要があります。","importance":7},{"title":"Playwright で操作マニュアルを自動生成する (2/3) — 実装編：1 つの内容定義からヘルプ・Markdown・画像を作る","url":"https://zenn.dev/motowo/articles/playwright-manual-auto-generation-2","source":"Zenn","published_at":"2026-12-15 08:05","genre":"web","genre_label":"Web開発・言語","headline":"Playwrightを活用した操作マニュアルの自動生成手法","summary":"TypeScriptの定義からアプリ内ヘルプ、Markdown手順書、注釈付きスクリーンショットを自動生成する手法が解説されています。画面の状態をURLで再現し、Playwrightで撮影・注釈付与を行うことで、修正の手間を大幅に削減します。\n\n単一の定義ファイルを更新するだけで複数の成果物が同期されるため、ドキュメントと実際の画面との乖離を防げます。開発環境と本番環境でのシナリオ実行の切り分けなど、実用的な実装のポイントも網羅されており、効率的なドキュメント管理を目指すエンジニアにとって有用な知見です。","importance":6},{"title":"Claude Codeに作らせた300のbot、運用したら一週間で一千万負けた話","url":"https://zenn.dev/kobao/articles/f94bc10f92f0ef","source":"Zenn","published_at":"2026-12-14 23:27","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"Claudeに自動生成させた300のbot運用で1,000万円の損失を出した教訓","summary":"Claudeを活用して自動生成した300個の投資botを運用し、1週間で1,000万円の損失を出した失敗談。敗因は、各戦略の相関関係を十分に考慮せず、実質的に同じ銘柄への賭けを繰り返していたことと、過去のバックテスト結果に過度に依存したことにある。\n\nこの経験から、フォワードテストの重要性を再認識し、戦略間の相関チェックやベンチマーク比較を自動化するフレームワークを構築。AIによるコード生成は強力だが、運用プロセスにおけるリスク管理と継続的な振り返りの重要性を強調している。","importance":7},{"title":"Paco: コピペがもっと楽になるMacのクリップボード管理アプリ","url":"https://paco.tools/ja","source":"Hatena","published_at":"2026-12-14 23:08","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Macのコピペを効率化するクリップボード管理アプリ「Paco」","summary":"macOS専用のクリップボードマネージャー「Paco」の紹介。コピー履歴の全文検索、画像内の文字認識、スニペット登録、貼り付け前の編集機能などを備え、キーボード操作のみで完結する効率的なワークフローを提供する。\n\nプライバシーに配慮し、履歴はローカルで暗号化保存される設計。サブスクリプションではなく買い切り型で、Apple Siliconに最適化された軽量な動作が特徴。開発者やパワーユーザー向けに、機密情報の除外設定などセキュリティ面での配慮もなされている。","importance":5},{"title":"GitHub - facebookresearch/code-proof: Agentic skill that find bugs in real code with Lean 4, and prove their absence in C","url":"https://github.com/facebookresearch/code-proof","source":"Hatena","published_at":"2026-12-15 10:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Lean 4でコードのバグを検出しC言語での安全性を証明するGitHubリポジトリ","summary":"Lean 4を使用して実コードのバグを検出し、C言語における未定義動作の不在を証明するプロジェクト「code-proof」が公開されました。Tony Hoareによるプログラミングの公理的基礎に基づき、バグの発見と安全性の形式的証明を目指しています。\n\n15種類のプログラミング言語に対応し、エージェントがコードの仕様を拡張しながら検証を行います。単なる「検証済み」という言葉に頼らず、定理の範囲や未チェック項目を明確にするアプローチをとっており、形式手法を実用的な開発フローに組み込むための先進的な試みです。","importance":8},{"title":"PDFの広告がうざいので調べていたら入れた覚えのないVPNが動いてて流石に激鬱 - Qiita","url":"https://qiita.com/Sabakan0123/items/cc7fee4a8901f321d8b8","source":"Hatena","published_at":"2026-12-15 10:10","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"非公式ランチャー経由で迷惑ソフトが混入、VPNが勝手に動作する事案","summary":"Minecraftの非公式ランチャー「TLauncher」をインストールした際、意図せず「360 Total Security」がバンドルされ、ブラウザに広告を表示するなどの挙動を引き起こした事例の調査報告です。\n\nアンインストール後もDLLがプロセスに残り続けるなど、迷惑ソフトの執拗な挙動が詳細に分析されています。インストーラーのバンドル機能や設定ファイルを解析することで、ユーザーが気づかないうちに不要なソフトウェアが導入される仕組みが明らかになりました。非公式ツールの利用には高いセキュリティリスクが伴うことを示唆しています。","importance":6},{"title":"Go1.28で実験的に導入予定のCツールチェーン不要なcgoとは?","url":"https://zenn.dev/foxtail88/articles/what-is-new-cgo","source":"Zenn","published_at":"2026-12-15 00:07","genre":"web","genre_label":"Web開発・言語","headline":"Go 1.28で導入予定のCツールチェーン不要なcgoの仕組み","summary":"Go 1.28で実験的に導入される、Cツールチェーンを必要としない新しいcgoの仕組みについて解説。従来のcgoはCコードのコンパイルやヘッダ解析のためにCコンパイラを必須としていたが、新方式ではこの依存を排除しようとしている。\n\n記事では、従来のcgoがどのようにCの型や関数を理解し、GoとCの間でデータをやり取りするためのグルーコードを生成しているかを詳細に整理。Cツールチェーンを不要にすることで、ビルド環境の簡素化やクロスコンパイルの容易化が期待される背景と、現在の開発状況をまとめている。","importance":7},{"title":"レビュー負荷をスコアにして巨大な PR の分割をエージェントに任せる","url":"https://zenn.dev/kubell/articles/a3606db8c098c8","source":"Zenn","published_at":"2026-12-14 17:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"レビュー負荷をスコア化し、コーディングエージェントでPRを自動分割","summary":"コード生成AIの普及によりPRが増加し、レビューが停滞する課題に対し、kubell社は「レビュー負荷スコア」を用いたPR分割の自動化を導入しました。差分の大きさや結合度など5つのシグナルから算出されるスコアに基づき、GitHub Actionsで採点を行います。\n\nスコアが一定以上の場合は、Claude Codeスキルを用いて自動的にPRを分割・スタックさせる仕組みを構築しました。導入後、マージまでの中央値が6.2時間から2.5時間に短縮されるなど、開発速度の向上とレビュー負荷の軽減を両立させています。","importance":7},{"title":"OpenAI、ChatGPTの「Chat」と「Work」を統合　タブ切り替え不要に、利用枠も変更","url":"https://www.itmedia.co.jp/news/article/2612/15/2000004027/","source":"Hatena","published_at":"2026-12-15 07:41","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ChatGPTの「Chat」と「Work」が統合、利便性が向上","summary":"OpenAIはChatGPTの対話機能「Chat」と業務向け「Work」を統合し、タブ切り替えなしでシームレスな業務遂行を可能にしました。複雑なタスクには自動で推論レベルが切り替わるほか、ユーザーによる手動調整も可能です。\n\n利用枠もコーディングエージェント「Codex」と共通化され、効率的なリソース管理が図られます。Instantでのテキスト対話は無制限で提供されるため、日常的な質問から高度な業務支援まで、一つのインターフェースで完結する環境が整いました。","importance":9},{"title":"WASI 0.3のstreamにおける3つのエラーハンドリングとホスト側での処理","url":"https://zenn.dev/chikoski/articles/wasi-0-3-stream-error-handling","source":"Zenn","published_at":"2026-12-15 08:20","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"WASI 0.3のストリームにおける3つのエラーハンドリングパターン","summary":"WASI 0.3のストリーム機能において、処理の失敗タイミングに応じた3つのエラーハンドリングパターンを解説しています。ストリーム自体はエラー伝播の仕組みを持たないため、インターフェース設計が重要です。\n\n「ストリーム開始前の失敗」「要素単位の失敗」「ストリーム終了後の致命的失敗」という3つのシナリオに対し、WIT定義やRust実装、JavaScriptホスト側での処理方法を比較しています。コンポーネント間の通信における堅牢なエラー処理を実装するための実践的なガイドとなっています。","importance":6},{"title":"Webサイトをアプリ化する「インストール」ボタンを簡単に作れる「Web Install API」がChrome/Edgeで利用可能に","url":"https://www.publickey1.jp/blog/26/webweb_install_apichromeedge.html","source":"Hatena","published_at":"2026-12-15 06:27","genre":"web","genre_label":"Web開発・言語","headline":"Webサイトをアプリ化する「Web Install API」が登場","summary":"ChromeやEdgeなどのChromium系ブラウザで、Webサイトを単体アプリとしてインストール可能にする「Web Install API」が利用可能になりました。HTMLにタグを記述するだけで、ユーザーにインストールを促すボタンを簡単に設置できます。\n\nPWAのインストール手続きが標準化されることで、ネイティブアプリと同等の体験をWebアプリでも提供しやすくなります。Webとネイティブの境界をさらに曖昧にする重要な技術アップデートです。","importance":6},{"title":"「オリンピック」が消える　ドンキ系「ロビン・フッド」にならざるを得ない事情","url":"https://www.watch.impress.co.jp/docs/topic/2163745.html","source":"Hatena","published_at":"2026-12-15 08:29","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"スーパー「オリンピック」消滅、ドンキ系「ロビン・フッド」への転換事情","summary":"長年親しまれたスーパー「オリンピック」が、ドン・キホーテ運営のPPIHに買収され、新業態「ロビン・フッド」へ転換される背景を分析した記事です。オリンピックの店舗は、地域ニーズとの乖離や演出不足により時代遅れ感が否めず、ブランド消滅に至りました。\n\n一方、ロビン・フッドは「高タイパ」な個食向け惣菜や、ドンキらしさを抑えた店舗づくりで首都圏への浸透を図っています。PPIHグループのノウハウを活用しつつ、既存の取引先との関係を維持する戦略は、小売業界における生き残り策として注目されます。","importance":5},{"title":"Meet Skydive | OpenAI","url":"https://openai.com/index/meet-skydive/","source":"Hatena","published_at":"2026-12-15 04:24","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"OpenAI、PC操作を高速化する新インターフェース「Skydive」","summary":"OpenAIは、PC操作を劇的に高速化する新インターフェース「Skydive」を公開しました。音声やテキストによる指示で、Mac上のアプリをリアルタイムに操作可能です。\n\nGPT-6モデルの進化により、従来のComputer Use機能と比較して10倍以上の速度を実現しました。ユーザーは作業を見守りながら随時指示を出すことができ、AIとの協調作業がより自然で直感的なものへと進化しています。","importance":9},{"title":"Next.js を Lambda Web Adapter から Lambda Web Functions へ移行した話","url":"https://zenn.dev/uniformnext/articles/2e456aa52ba0ff","source":"Zenn","published_at":"2026-12-14 23:13","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Next.jsアプリをLambda Web AdapterからWeb Functionsへ移行","summary":"Next.jsアプリの実行基盤を、Lambda Web Adapter（LWA）から2026年10月発表の「AWS Lambda Web Functions」へ移行した事例。Dockerイメージのビルド・管理が不要になり、zip配布によるシンプルな構成を実現した。\n\n移行によりECRが不要となり、Lambda@Edgeによるリクエスト加工も削減。S3へのzipアップロードとCloudFormationによるリソース定義で、コミットごとのリビジョン管理を自動化した。Next.jsのstandalone出力とWeb Functionsの親和性や、シークレット管理の最適化についても詳しく解説している。","importance":7},{"title":"Googleドライブ、保存したHTMLファイルを「Webサイト」として公開可能に","url":"https://japan.cnet.com/article/35256329/","source":"Hatena","published_at":"2026-12-14 21:03","genre":"web","genre_label":"Web開発・言語","headline":"GoogleドライブのHTMLファイルをGoogleサイトへ直接取り込み可能に","summary":"Googleは、Googleドライブに保存されたHTMLファイルを「Googleサイト」の新規下書きとして直接取り込める機能を発表しました。これにより、生成AIで作成したダッシュボードや試作品を、見た目や操作性を維持したままWebサイトとして公開・共有することが容易になります。\n\nまた、ドライブ上でHTMLファイルをWebページとしてプレビューできる機能も追加されました。この機能はGoogle Workspace組織向けアカウントを対象に順次提供されており、画像やスクリプトが単一ファイルに含まれている場合に利用可能です。組織のポリシーに基づいた安全な共有が可能です。","importance":6},{"title":"やっぱり近年のAIバブルはIT業界の中だけで起きていて、その他の業界で流行っている気がしない。医療、銀行、役所の事務作業がAIに置き換わる未来が1ミリも感じられないし、変えたいとも思ってないと思う。銀行は経営が苦しいから少しは考えるかも。→「割とリアルなやり取りやな。」","url":"https://posfie.com/@mumimushunyu/p/MQq8S0N","source":"Hatena","published_at":"2026-12-15 05:02","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIバブルの現実と他業界への浸透に関する議論","summary":"AIブームがIT業界内に閉じており、医療や銀行などの保守的な業界には浸透していないという指摘が議論を呼んでいます。AIによる開発効率化が、かえって過当競争や仕様変更のコスト増を招く懸念も示されています。\n\n一方で、銀行や自治体でのAI活用は着実に進んでおり、人手不足を補う手段として期待されています。AIの導入は単なる効率化ではなく、費用対効果や現場の事情を考慮した慎重なアプローチが必要であるという現実的な視点が共有されています。","importance":6},{"title":"NEC、無人部署「AI社員」17体→1000体へ　増殖見据え人の統制も強化 - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOUC109T20Q6A211C2000000/","source":"Hatena","published_at":"2026-12-15 04:28","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"NEC、AI社員1000体体制へ向け統制機能を強化","summary":"NECは、自律的に業務を行う「AI社員」が在籍する無人部署において、人間が監督する機能を強化しました。AI社員の数が来春には1000体に達する見込みであり、効率的かつ安全な運用体制の構築が急務となっています。\n\nAIエージェントが業務執行を担う組織モデルは、人手不足解消の切り札として注目されています。NECはAIの増殖を見据え、統制を強めることで、企業におけるAI活用の新たなガバナンスモデルを提示しています。","importance":8},{"title":"身内利用のアプリはGoogleに見つからないようにしておこう","url":"https://zenn.dev/safie_inc/articles/0819c9eb8ad303","source":"Zenn","published_at":"2026-12-15 00:00","genre":"web","genre_label":"Web開発・言語","headline":"身内用WebアプリをGoogle検索から除外する技術的アプローチ","summary":"身内向けのWebアプリが意図せずGoogle検索にインデックスされるのを防ぐための対策を解説。robotsメタタグによるクロール拒否と、Google Search Consoleを用いた検索結果からの削除申請という2つの手順を紹介している。\n\n特にSearch Consoleでの本人確認にDNSのTXTレコードが使われる点に注目し、その仕組みを解説。セキュリティ対策としてはアクセス制御が必須であると強調しつつ、検索エンジンからの除外は人目に触れる機会を減らすための有効な手段として紹介している。","importance":5},{"title":"KagglerのためのSRE入門","url":"https://zenn.dev/pomcho555/articles/dda506eb3b45e6","source":"Zenn","published_at":"2026-12-14 21:41","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"データサイエンティストのためのSRE（サイト信頼性エンジニアリング）入門","summary":"Kaggleなどで活躍するデータサイエンティストやAIエンジニアに向け、SREという職種と運用の考え方を解説した入門記事。システム運用の課題をソフトウェアエンジニアリングで解決するSREの役割を、SLOやエラーバジェット、トイルの削減といった概念を交えて紹介している。\n\n普段利用しているGPU環境の裏側や、インフラエンジニアとの違いを明確にし、分析側と基盤側の橋渡しを目指す内容。実験の自動化や信頼性の数値管理など、AIエンジニアが自身の業務効率化に応用できる視点も提供している。","importance":6},{"title":"音声合成のモデルを直接制御する手法を作ってみた","url":"https://zenn.dev/mkj/articles/b706cbd972e44c","source":"Zenn","published_at":"2026-12-15 00:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"TTSモデルの中間表現を操作して読みを制御する手法「SpeechSplice」","summary":"音声合成（TTS）モデルのエンコーダ中間表現を直接差し替えることで、単語の読みを制御する新手法「SpeechSplice」の開発報告。モデルの再学習なしに、特定単語の読みや発音を動的に変更できる点が特徴である。\n\nActivation Patchingの知見を応用し、別の入力から得た中間表現を差し込むことで音声を制御する。EACL 2027に採択されたこの研究は、入力テキストの書き換えに依存しない新たな制御手法として、話者性や感情表現など多様な音声制御への応用可能性を示唆している。","importance":8},{"title":"Windows 11のエクスプローラーに代わる高速ファイル管理アプリ、10万ファイルを0.7秒で表示","url":"https://news.mynavi.jp/techplus/article/20261214-5524644/","source":"Hatena","published_at":"2026-12-14 19:34","genre":"web","genre_label":"Web開発・言語","headline":"Rust製ファイル管理アプリ「Arke」がWindows標準エクスプローラーを圧倒","summary":"Windows 11向けのオープンソースファイル管理アプリ「Arke」が、標準エクスプローラーを大幅に上回る高速性能で注目されています。RustとUIフレームワーク「GPUI」を採用し、10万ファイルの表示を約0.7秒で完了させるなど、大量のファイルを扱う際の応答性に優れています。\n\n独自のインデックス機能や高速なごみ箱処理を備え、UIスレッド外での非同期処理により操作のフリーズを防ぐ設計です。ただし、偽のダウンロードサイトによるマルウェア配布が報告されているため、公式GitHubやScoop経由での入手が推奨されています。","importance":5},{"title":"スクラムは死んだのか ― 元スクラムマスターがみた AI 時代のチーム","url":"https://zenn.dev/satto_workspace/articles/3bcec76cc21d52","source":"Zenn","published_at":"2026-12-14 13:32","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"スクラムからカンバンへ、AI時代に最適化されたチーム開発の変遷","summary":"AIの活用により開発サイクルが劇的に短縮されたことで、従来の「スプリント」という枠組みが足かせとなるケースが増えています。元スクラムマスターの視点から、AI時代には「箱（スプリント）」よりも「流れ（カンバン）」を重視する開発スタイルが適していると分析しています。\n\nスクラムで培った「人の地図（トランザクティブ・メモリー）」や「チームの一体感」「カイゼン文化」は依然として重要ですが、それらを維持しつつ、AIによる高速なフィードバックループに合わせた柔軟な運用が求められています。","importance":7},{"title":"GPT-6.3 Astraに「絶対シュトゥーカ」を解説してもらう。｜ミトKeY(MeatKey)","url":"https://note.com/mi6242/n/n3e2077f09036","source":"Hatena","published_at":"2026-12-14 23:57","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"GPT-6.3 Astraによる「絶対シュトゥーカ」と数論難問の解説","summary":"OpenAIの最新モデル「GPT-6.3 Astra」を用い、ABC予想に関連する「絶対シュトゥーカ（absolute shtuka）」の概念を解説させた記事。Levent Alpöge氏による数論の難問解決発表を背景に、数学的対象としての絶対シュトゥーカの定義と、それがリーマン予想やディオファントス幾何とどう関連するかを考察している。\n\n物理学のゲージ場やスペクトル理論とのアナロジーを用い、純粋数学に詳しくない読者にも理解できるよう構成。Leanによる形式化の重要性や、現在の証明の公開状況についても整理されており、最新のAIモデルの数学的推論能力を試す試みとなっている。","importance":8},{"title":"LINE Messaging APIのローディングアニメーションが手軽なのにUXがぐっと良くなる話","url":"https://zenn.dev/funa_a4/articles/0b825a927527db","source":"Zenn","published_at":"2026-12-14 15:12","genre":"web","genre_label":"Web開発・言語","headline":"LINE BotのUXを向上させる「ローディングアニメーション」実装のすすめ","summary":"AI応答や重い処理を伴うLINE Botにおいて、ユーザーの不安を解消する「ローディングアニメーション」機能が有効です。APIを1回叩くだけで導入でき、返信メッセージが届くと自動で消えるため、終了処理が不要でコストもかかりません。\n\n「少々お待ちください」といったテキストを連投するよりも履歴が汚れないため、UX向上に直結します。ただし、案内メッセージを送るタイミングや、API失敗時のエラーハンドリング、処理時間に応じた秒数設定など、本番運用に向けた細かな配慮が重要です。","importance":5},{"title":"空でないことを保証したいだけだったのに","url":"https://zenn.dev/yaito3014/articles/invariance-and-relocation","source":"Zenn","published_at":"2026-12-14 18:14","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"皆さん、 std::vector や std::unique_ptr を使っていますか？","summary":"皆さん、 std::vector や std::unique_ptr を使っていますか？C++ を触るならもはや使わない方が珍しくなっているかもしれません。\n\nところで、 Haskell の Data.List.NonEmpty や Scala の Cats における NonEmptyList 、 Rust の std::boxed::Box はご存知でしょうか。これらは「空でない」という不変条件が課された型となっています。\n\nC++ でもこういった型がしばしば欲しくなるので、実際に作ってみることを考えたいと思います。non_empty_vector 簡易的な実装を以下に示します。\n\nコンストラクタで要素数をチェックし、ゼロなら例外を投げるようにしました。これで、 front() や back() は要素が存在しないことによる未定義動作を踏むことなく、安全に呼び出せるようになるはずです。\n\nただ、一つ問題があります。ムーブ元のオブジェクトは、ムーブされた後にどのような状態になっているべきでしょうか？","importance":5}]};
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
