// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-01 19:30:53 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"［速報］AWS、数学的に厳密なデバッグを行える「Project C2」発表。AIエージェントに仕様とコードからLeanコードを生成させて論理的に検証","url":"https://www.publickey1.jp/blog/26/awsproject_c2ailean.html","source":"Hatena","published_at":"2026-12-01 16:53","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AWSが「Project C2」発表、AIと数学的検証でバグを根絶","summary":"AWSが「AWS re:Invent 2026」にて、AIエージェントと数学的論理検証を組み合わせたデバッグ手法「Project C2」を発表した。AIがコードと仕様からLean言語による形式的定義を生成し、境界付きモデル検査を用いてコードの正しさを数学的に証明する。\n\nこの手法により、人間や従来のAIでは発見困難な分散システムの競合状態やスレッドセーフの問題を特定・修正できる。既にAmazon AuroraやDynamoDB等の主要サービスでバグ修正に貢献しており、品質と開発速度の両立を実現する次世代のデバッグ基盤として期待される。","importance":10},{"title":"RSA-2048がAIで破られたとする噂についてまとめてみた - piyolog","url":"https://piyolog.hatenadiary.jp/entry/2026/12/01/141605","source":"Hatena","published_at":"2026-12-01 14:16","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"RSA-2048がAIで破られたという噂の真相と現状まとめ","summary":"2026年11月下旬にX上で拡散された「フロンティアAI研究所がRSA-2048を破った」という噂について、ドイツ連邦情報セキュリティ庁（BSI）の対応や専門家の見解をまとめた報告。現時点でRSA-2048が破られたという公的な証拠は確認されておらず、噂は伝言ゲームや誤解によるものとみられる。\n\nAnthropicが公開した論文は格子暗号に関するものであり、RSAとは無関係であると指摘。未検証の噂がパニックを招く現状を残念視し、セキュリティ専門家による冷静な精査の重要性を説いている。","importance":9},{"title":"マルチプロダクト SaaS における認証基盤の立ち上げ 〜人と AI エージェントが混在する環境で基盤が担う責務〜","url":"https://speakerdeck.com/dada4386/loglass-multi-product-auth-platform-ai-agent","source":"Hatena","published_at":"2026-12-01 13:36","genre":"web","genre_label":"Web開発・言語","headline":"マルチプロダクトSaaSにおける認証基盤の設計とAIエージェント対応","summary":"ログラスにおけるマルチプロダクトSaaSの認証基盤立ち上げに関する登壇資料。プロダクト増加に伴う認証のバラつきを解消するため、認証基盤への集約と標準化を進めた過程を紹介している。\n\n特にAIエージェントが加わったことで、従来の「人のログイン」を前提とした認証では対応困難になった課題を解説。「権限の持ち主」と「実行者」を分離して内部JWTで伝える設計や、Envoy Gateway等の技術選定の理由を詳述し、人とAIが混在する環境での認証基盤の責務を定義し直している。","importance":8},{"title":"「ローカルで再現しません」の前に疑うこと ── QAが実際に踏んだ“環境の差”5選","url":"https://zenn.dev/sdb_blog/articles/ooba-blog-009","source":"Zenn","published_at":"2026-12-01 09:00","genre":"other","genre_label":"総合・その他IT","headline":"ローカルで再現しない不具合の裏にある「環境の差」5選","summary":"QAエンジニアが実際に遭遇した、ローカル環境では再現しない本番環境特有の不具合事例を5つ紹介します。古いデータ形式の残存、設定の不一致、ログの反映遅延、Gitの更新漏れ、ライブラリのバージョン差異など、環境の差が引き起こす問題の深層を解説します。\n\nAIによる開発スピード向上に伴い、環境確認がおろそかになりがちな現代において、手元で再現しないからといって問題がないとは限らないという教訓を提示しています。トラブルシューティングにおいて、前提条件を疑い、環境の差異を徹底的に調査することの重要性を説いています。","importance":7},{"title":"ソフトウェアファクトリーのセカンドシステム症候群 - ちなみに","url":"https://blog.nishimu.land/entry/2026/11/28/140708","source":"Hatena","published_at":"2026-12-01 17:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"ソフトウェアファクトリー構築が目的化する「セカンドシステム症候群」への警鐘","summary":"AI時代において各社が競って構築する「ソフトウェアファクトリー」が、本来の目的である開発プロセス（SDLC）の改善から逸脱し、ツール構築自体が目的化している現状を指摘する考察記事。過去のソフトウェア工場の歴史を振り返りつつ、AI導入を「二つ目のシステム」と捉え、過剰設計やゼロからの書き直しという罠に陥るリスクを警告している。\n\n結論として、AIによるボトルネックの変化を正しく認識し、既存のプロセスを改善してプロダクトを早く届けるという本来の目的を見失わないことが重要であると説いている。","importance":7},{"title":"自分専用のGoogleフォトを作ってみた（Immich + Tailscale）","url":"https://zenn.dev/wlyuki/articles/2026-12-01-mini-pc","source":"Zenn","published_at":"2026-12-01 14:18","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ミニPCとImmichで構築する自分専用のGoogleフォト代替環境","summary":"スマホのストレージ不足とクラウド課金への懸念から、ミニPCとImmich、Tailscaleを組み合わせて自分専用のフォトストレージ環境を構築した事例。Linux未経験者でもUbuntu ServerとDockerを活用することで、写真の自動バックアップ環境を構築できることを実証した。\n\nハードウェア選定からOSインストール、BIOS設定、Immichの導入までの一連の流れを解説。自宅サーバー構築の入門として、AIを活用しながらトラブルを解決していくプロセスが詳しくまとめられている。","importance":6},{"title":"3D Gaussian Splatting の学習アルゴリズムを理解する","url":"https://zenn.dev/abist_inno/articles/f37b3e90678e05","source":"Zenn","published_at":"2026-12-01 13:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"3D Gaussian Splattingの学習アルゴリズムをRustで実装・解説","summary":"Rustとwgpuを用いて、複数の撮影画像から3D Gaussian Splatting（3DGS）データを生成するアプリケーションを開発した知見を共有。3D空間に配置したGaussianのパラメータを、正解画像との差分を最小化するように学習させるアルゴリズムの仕組みを解説している。\n\n初期化の手順、Forward Passにおける投影と色の計算、勾配を用いたパラメータ更新の工夫（logitの利用など）を詳細に記述。新規視点合成を実現するための学習工程を理解するための技術資料として構成されている。","importance":7},{"title":"OSS貢献はプルリクだけじゃない！1ヶ月でOpenTelemetryのTriagerになるまで","url":"https://zenn.dev/satoshikamiyama/articles/otel-advent-calendar-2026","source":"Zenn","published_at":"2026-12-01 09:00","genre":"other","genre_label":"総合・その他IT","headline":"OSS貢献の第一歩：OpenTelemetryで1ヶ月でTriagerになる方法","summary":"OpenTelemetry Collector Contribプロジェクトにおいて、約1ヶ月でTriagerの役割を担うまでのプロセスを紹介します。プルリクエストによるコード貢献だけでなく、Issueのトリアージや再現検証、ドキュメントの改善など、OSSコミュニティへの多様な貢献方法を解説します。\n\n技術的な学習とコミュニティ運営への参加を両立させるためのロードマップが明文化されており、未経験からでも継続的な貢献を通じて役割を拡大できることを示しています。オブザーバビリティという重要技術領域で、OSS活動を通じてスキルを磨くための実践的な知見です。","importance":6},{"title":"「ロリポップ!」漏えい、なぜパスワードを平文保存？　GMOペパボに聞いてみたけれど……","url":"https://www.itmedia.co.jp/news/article/2612/01/2000003585/","source":"Hatena","published_at":"2026-12-01 11:35","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ロリポップ！でパスワード平文保存が発覚、セキュリティ対策に批判","summary":"GMOペパボが運営する「ロリポップ！レンタルサーバー」への不正アクセスにより、約12万件のパスワードが平文で保存されていたことが判明。SNS等で「2026年にあり得ない実装」と強い批判を浴びている。\n\n同社は現在調査中としているが、データ分析基盤を経由した漏えいであると公表。退会者の個人情報も含まれていた。パスワードのハッシュ化を行わない運用体制の不備が浮き彫りとなり、老舗サービスにおけるセキュリティガバナンスの欠如が大きな問題となっている。","importance":9},{"title":"AIエージェント時代のE2E自動テストフレームワーク \"e2e\" について","url":"https://zenn.dev/tsuemura/articles/81194bee65de6a","source":"Zenn","published_at":"2026-12-01 08:04","genre":"web","genre_label":"Web開発・言語","headline":"AIエージェントを活用したE2Eテストフレームワーク「e2e」の登場","summary":"自然言語でE2Eテストコードを記述できる新しいテストフレームワーク「e2e」を紹介します。決定論的なスクリプトとAIエージェントによる柔軟な操作を組み合わせ、キャッシュ機能によって実行コストを低減している点が特徴です。\n\nAIによるセルフヒーリング的なテスト実行が可能で、従来のPlaywright等と比較しても実用的なレベルに達しています。探索的テストを自律的に行う機能など、AI時代の自動テストのあり方を再定義するツールとして注目されており、今後の開発現場での活用が期待されます。","importance":8},{"title":"SES「エンジニアのミカタ」自己破産へ　Xで「経歴詐称」告発後、約2カ月で破綻","url":"https://www.itmedia.co.jp/news/article/2612/01/2000003584/","source":"Hatena","published_at":"2026-12-01 11:16","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"SES「エンジニアのミカタ」が経歴詐称告発後に自己破産","summary":"エンジニアへの高還元を掲げていたSES企業「エンジニアのミカタ」が、経歴詐称疑惑の告発から約2ヶ月で事業停止・自己破産に至った。負債総額は約13億7000万円に上る。\n\n急激な売上拡大の一方で赤字経営が続いており、SNSでの告発を機に信頼が失墜。追加出資が得られず資金繰りが悪化し、事業継続が困難となった。労働債権を含む多くの債権者が影響を受ける事態となっており、SES業界の採用・コンプライアンス体制に警鐘を鳴らす事例となった。","importance":8},{"title":"Googleアカウントがバンされた時に取るべき行動をまとめた「bannedfromgoogle」","url":"https://gigazine.net/news/20261201-bannedfromgoogle/","source":"Hatena","published_at":"2026-12-01 08:05","genre":"other","genre_label":"総合・その他IT","headline":"Googleアカウント停止時のデータ移行を支援する「bannedfromgoogle」","summary":"Googleアカウントが停止（バン）された際、または将来的な停止に備えてGoogleサービスから他サービスへ移行するための手順をまとめたサイト「bannedfromgoogle」を紹介します。Gmailやドライブなど、各サービスごとの代替案と移行のポイントを提示しています。\n\nアカウント復旧が困難な状況において、重要なデータのエクスポートや他サービスへの移行を計画的に進めるためのガイドとして役立ちます。Google依存からの脱却や、リスク管理を考えるユーザーにとって、具体的なアクションプランを立てるための有用なリソースです。","importance":6},{"title":"ESP32-S3をeSIMにするファームウェア「esp32-euicc」 - FabScene（ファブシーン）","url":"https://fabscene.com/new/make/esp32-euicc-esp32-s3-esim-firmware/","source":"Hatena","published_at":"2026-12-01 12:19","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ESP32-S3をeSIMとして動作させるファームウェアが登場","summary":"ESP32-S3をeSIMチップ（eUICC）として機能させるオープンソースファームウェア「esp32-euicc」が公開された。SIMトレイに接続してiPhoneなどで利用可能だが、試験用証明書のみ対応しており、商用キャリアのeSIMは利用できない。\n\nUSB、Bluetooth、SIM端子の3つの管理インターフェースを持ち、プロファイルの管理が可能。ただし、セキュリティ上の暗号化は実装されておらず、あくまで試験網や研究目的での利用を想定したプロジェクトである。","importance":7},{"title":"AIが書く前提で、開発プロセスとレビューを学び直した ― 新規事業、ゼロから1年の実録","url":"https://zenn.dev/atamaplus/articles/2026-11-26-architecture-conference","source":"Zenn","published_at":"2026-12-01 13:12","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI前提の開発プロセス：新規事業立ち上げ1年の実録","summary":"AIがコードを書くことを前提とした新規事業立ち上げの1年を振り返る実録記事。開発体制やリポジトリ管理、ドキュメント作成のすべてをAIと人が同じ情報を扱えるように設計し、アジリティを高めた。\n\n開発のボトルネックが「実装」から「レビュー」、そして「意思決定」へと移り変わる過程を分析。AIによるプロトタイプ作成を活用したステークホルダーとのすり合わせや、型と関数による契約ベースの開発手法など、AI駆動開発における実践的な学びを共有している。","importance":8},{"title":"国費1480億円の“日本版スターリンク”始動　主導・楽天が挑む2年4カ月の大勝負","url":"https://www.itmedia.co.jp/news/article/2612/01/2000003451/","source":"Hatena","published_at":"2026-12-01 10:45","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"楽天が主導する「日本版スターリンク」J-LEO事業が始動","summary":"総務省が1480億円を補助する衛星ダイレクト通信サービス「J-LEO」に向け、楽天モバイルとAST SpaceMobileが新会社を設立。日本が主体となって運用する衛星ネットワークの構築を目指す。\n\n既存のStarlinkが海外主導であるのに対し、J-LEOは日本国内に運用体制を置き、災害時や防衛用途での優先利用を可能にする点が特徴。携帯電話と衛星が直接通信するD2D技術により、山間部や離島の通信エリア拡大を狙う、日本の通信インフラにおける重要な戦略プロジェクトである。","importance":9},{"title":"正確すぎて正しくない ― 完璧なレトロゲームエミュレーターが作れない理由 - iimon TECH BLOG","url":"https://tech.iimon.co.jp/entry/2026/12/01","source":"Hatena","published_at":"2026-12-01 12:52","genre":"other","genre_label":"総合・その他IT","headline":"レトロゲームエミュレーターで「完璧」が作れない技術的理由","summary":"レトロゲーム機のエミュレーター開発において、実機と挙動がズレる原因を解説。CPUやPPUの基本的なエミュレーション手法に加え、特に「タイミング」の再現が困難であることを指摘している。\n\n現代のディスプレイと異なり、ブラウン管（CRT）の走査線に依存した描画タイミングや、ハードウェア間の微妙な同期がエミュレーションの壁となる。コミュニティが解明を進めてもなお、未知の挙動が見つかるレトロゲーム機の奥深さが語られている。","importance":5},{"title":"数値配列の正規化はWasmで速くなる？ ブラウザでJavaScriptと比べてみた","url":"https://zenn.dev/emoba_tech/articles/ca0c72628b4ef2","source":"Zenn","published_at":"2026-12-01 17:21","genre":"web","genre_label":"Web開発・言語","headline":"ブラウザでの数値配列正規化、JavaScriptとWasmの速度比較検証","summary":"経済データ可視化サービスにおける数値配列の正規化処理において、Rustで実装したWebAssembly（Wasm）版とJavaScript版のパフォーマンスを比較検証した記事。1,000件から1,000万件のデータサイズで計測した結果、配列の受け渡しコストを含めるとWasmによる劇的な高速化は得られず、両者は近い結果となった。\n\n結論として、ブラウザ環境での計算処理においては、単純なWasm化よりもFloat64Arrayの活用や、データの受け渡し回数を減らすアーキテクチャの工夫が重要であると指摘している。Wasm導入を検討する際は、計算のバッチ処理やメモリ配置の最適化まで考慮する必要がある。","importance":6},{"title":"社員みんなで育てるコンテキストレイヤを作った話","url":"https://zenn.dev/kazushi6/articles/c7e41a9d03b5f2","source":"Zenn","published_at":"2026-12-01 07:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"データチームではなく社員全員で育てるAI用コンテキストレイヤの構築","summary":"AIによるデータ分析の精度を高めるため、業務用語の定義を社員全員で管理・育成する「コンテキストレイヤ」の仕組みが導入されました。データチームが定義を独占するのではなく、分析を行う現場の社員がAIとの会話を通じて定義の提案や修正を行えるように設計されています。\n\nこの仕組みでは、Claude Codeのプラグインやデスクトップ拡張機能を活用し、分析フローの中で自然に定義のズレを修正できる動線を確保しています。これにより、AIが常に最新かつ現場の実態に即した定義で回答できるようになり、データ活用における定義の属人化やタイムラグを解消することを目指しています。","importance":8},{"title":"AndroidアプリのネイティブE2Eテスト自動化ツールの実行基盤をGitHub Actions上に構築した","url":"https://zenn.dev/wn_engineering/articles/introducing-android-e2e-test-to-android-apps","source":"Zenn","published_at":"2026-12-01 13:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AndroidアプリのE2Eテスト自動化基盤をGitHub Actions上に構築","summary":"ウェルスナビのQAチームが、AndroidアプリのE2Eテスト自動化を商用サービスから自社構築の基盤へ移行した事例。UI AutomatorとJetpack Compose testingを組み合わせ、OSレベルの操作やCompose画面のテストを実現した。\n\nGitHub Actions上のAndroid Emulatorを活用し、テストスクリプトをPOM（Page Object Model）で構造化することで、可読性と保守性を向上。Allureによるレポート出力や失敗時のスクリーンショット保存など、開発者が効率的にデバッグできる環境を整備した。","importance":6},{"title":"pstackのアーキテクチャ解説と日本語リファレンス：スキル設計を読み解き、別ドメインへ移植する","url":"https://llyql57e4w.artifactshare.link/","source":"Hatena","published_at":"2026-12-01 07:46","genre":"other","genre_label":"総合・その他IT","headline":"pstackのアーキテクチャ解説と別ドメインへの移植リファレンス","summary":"pstackのアーキテクチャを詳細に解説し、そのスキル設計を読み解いて別ドメインへ移植するための日本語リファレンスを提供します。システムの構造を理解することで、異なる環境や用途への応用を可能にします。\n\n技術的な深掘りと移植性の確保に焦点を当てており、既存のシステムを再利用・拡張したいエンジニアにとって有益な情報です。アーキテクチャの設計思想を学ぶことで、より柔軟なシステム開発が可能になります。","importance":5},{"title":"テスト設計を自動化！Claude Artifactsを利用したQA基盤『MirraQ』 - Mirrativ Tech Blog","url":"https://tech.mirrativ.stream/entry/2026/12/01/110310","source":"Hatena","published_at":"2026-12-01 11:07","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Artifactsを活用したQA基盤『MirraQ』によるテスト設計自動化","summary":"ミラティブが導入したQA基盤「MirraQ」は、ClaudeのスキルとArtifactsを組み合わせ、テスト分析から設計・実装までをAIと共に行う仕組み。属人化していたテスト設計を標準化し、品質保証の効率を劇的に向上させた。\n\n要件や過去の知見を集約し、AIが質問表や観点表を生成することで、テストの漏れを防ぐ。AIに作業を任せ、人は「品質を創り込む」ことに注力する体制を構築。シニアQAの知見をAIスキルとして組織全体に展開し、誰もが質の高いテストを設計できる環境を実現している。","importance":8},{"title":"RSA暗号、破られていませんでした","url":"https://japan.cnet.com/article/35255620/","source":"Hatena","published_at":"2026-12-01 08:38","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIによるRSA暗号解読の噂と耐量子計算機暗号の現状","summary":"最先端AIがRSA暗号を破ったという噂が駆け巡りましたが、実際には現行の暗号方式を脅かすものではなく、耐量子計算機暗号の基盤となる「格子暗号」に関する研究成果であったことが判明しました。金融システムへの即時的な脅威はないとの見解が専門家から示されています。\n\nAIを活用した数学的難問の証明が進む一方で、既存の暗号技術を直ちに無効化するものではないことが確認されました。しかし、将来的な量子コンピューターの脅威に備え、耐量子計算機暗号への移行が急務であるという課題は依然として重要です。","importance":9},{"title":"Webサイト公開前のチェックリスト – TAKLOG","url":"https://www.tak-dcxi.com/article/website-pre-launch-checklist/","source":"Hatena","published_at":"2026-12-01 09:42","genre":"web","genre_label":"Web開発・言語","headline":"Webサイト公開前に確認すべきセキュリティ・品質チェックリスト50選","summary":"Webサイト公開時に必須となるセキュリティ、運用、SEO、品質、パフォーマンス、法務の7分野・50項目のチェックリストを公開しました。秘密鍵の漏洩防止、TLS証明書、セキュリティヘッダー、Bot対策、依存パッケージの脆弱性管理など、現代のWeb開発で欠かせない項目を網羅しています。\n\nAIエージェントを活用してこれらの項目を自動化・効率化する手法も提案されており、手動での確認漏れを防ぐための具体的なツールやコマンドも紹介されています。公開前の最終確認として、信頼性の高いサイト運営を支えるための実践的なガイドです。","importance":7},{"title":"「学マス」をやっていることを彼女に冷笑されたので、軽い感じでいさめたら、そのままエスカレートして本当に別れることになった→結末について意見・反応さまざま","url":"https://togetter.com/li/2777118","source":"Hatena","published_at":"2026-12-01 10:59","genre":"other","genre_label":"総合・その他IT","headline":"趣味を冷笑されたカップルの破局事例にネットで議論百出","summary":"「学園アイドルマスター」をプレイしていることを彼女に冷笑され、いさめた結果破局に至ったというSNSの投稿が話題に。趣味の否定を巡る価値観の相違について、ネット上で様々な意見が交わされている。\n\n「別れて正解」という擁護派と、「推し活を理解し合えないなら難しい」という冷静な分析派に分かれ、趣味の尊重とパートナーシップのあり方が議論されている。個人の趣味嗜好に対する寛容さが、現代の人間関係において重要な要素であることを浮き彫りにした。","importance":3},{"title":"開発組織のコミュニケーション設計","url":"https://zenn.dev/levtech/articles/e4ac67a467ca40","source":"Zenn","published_at":"2026-12-01 12:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"開発組織の生産性を高めるコミュニケーションパスの設計手法","summary":"開発組織において、慣習や場当たり的な対応ではなく、意図的にコミュニケーションパスを設計することの重要性を説く。トップダウンとボトムアップの情報経路を確保し、組織の生産性を最大化する仕組みを提案している。\n\n事業と開発の意思決定を統合するポイントの明確化や、全社的なシステム意思決定を行う場の設置が鍵となる。特に部長・リードエンジニア・グループリーダーの3者が参加する企画開発会議の重要性を強調し、組織の分化と統合を両立させるための指針を示している。","importance":7},{"title":"M5Stack StopWatchで作る自作スマートウォッチ","url":"https://zenn.dev/jigjp_engineer/articles/m5stack-stopwatch-watch","source":"Zenn","published_at":"2026-12-01 00:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"M5Stack StopWatchを自作ファームウェアでスマートウォッチ化","summary":"M5Stack StopWatchのハードウェアを活用し、独自のファームウェアと3Dプリンター製アダプタを用いてスマートウォッチへ改造するプロジェクトが紹介されています。タッチ操作や各種センサーを搭載したデバイスを、日常的に使用可能な時計として最適化しました。\n\n特に省電力化と手首上げによる点灯判定に注力しており、加速度センサーのFIFOバッファを活用した独自の姿勢判定アルゴリズムを実装しています。コーヒーを飲むなどの誤動作を排除しつつ、Apple Watchと同等の使い勝手を目指したハードウェアハックの事例として、組み込み開発の知見が詰まっています。","importance":6},{"title":"「RAGは死んだ」←むしろ増えてね？ 2026年RAG大全 - Qiita","url":"https://qiita.com/kikuziro/items/580da6efb303b01d9ec0","source":"Hatena","published_at":"2026-12-01 10:46","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"「RAGは死んだ」論を否定する2026年版RAG手法大全","summary":"「RAGは死んだ」という言説に対し、むしろ手法が多様化・進化している現状を解説。ベクトル検索、グラフRAG、エージェント型RAG、ロングコンテキスト活用など、6つの系統に分けて2026年現在のRAG技術を網羅的に紹介している。\n\n検索とLLMの推論を組み合わせる手法や、インデックスを持たないgrep方式など、用途に応じた選択肢が広がっている。RAGは単なる検索技術から、エージェントによる自律的な情報収集・判断プロセスへと進化しており、今後も重要な技術であり続けると結論づけている。","importance":8},{"title":"「目的」って、そんなに重要ですか？","url":"https://blog.tinect.jp/?p=91634","source":"Hatena","published_at":"2026-11-30 10:16","genre":"other","genre_label":"総合・その他IT","headline":"「目的」と「手段」の分解がもたらす遊びの本質への問いかけ","summary":"ビジネスにおいて「目的」と「手段」を明確に分ける価値観が浸透する一方で、趣味や遊びの本質について再考するエッセイです。効率化を求める現代社会において、目的を持たずに楽しむ行為が「遊び」の本質であるという視点が提示されています。\n\n合気道やゲームといった例を通じ、すべてを目的達成のための手段とみなすことへの違和感が語られています。人生そのものを「何かの目的のための手段」と捉えるのではなく、その時々の経験を楽しむことの重要性を示唆しており、過度な効率化に対する人間的な視点からの問いかけとなっています。","importance":4},{"title":"検索リランキングの推論基盤の改善","url":"https://zenn.dev/dmmdata/articles/search-reranking-inference-platform","source":"Zenn","published_at":"2026-12-01 16:16","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"DMMの検索リランキング基盤、構成見直しでコスト40%削減","summary":"DMMのパーソナライズ検索におけるリランキング推論基盤の改善事例。従来は特徴量取得と推論を同一のAPIで行っていたが、I/Oバウンドな特徴量取得処理をGo言語側のAPIへ分離し、Python側の推論APIと責務を分けることで、スケーラビリティとレイテンシを改善した。\n\nこの構成変更により、リソースの最適化が可能となり、基盤全体の月額コストを約40%削減することに成功した。また、学習と推論で共通のPythonモジュールを使用することで、開発効率と保守性も向上させている。","importance":7},{"title":"A Better UTF-8 Automaton | orlp.net","url":"https://orlp.net/blog/utf8-dfa/","source":"Hatena","published_at":"2026-12-01 16:55","genre":"web","genre_label":"Web開発・言語","headline":"UTF-8バリデーションを高速化する新しい状態遷移機械（DFA）の提案","summary":"UTF-8文字列のバリデーションを高速に行うための新しいDFA（決定性有限オートマトン）の実装手法を紹介。従来の手法と比較して、分岐を減らした効率的な遷移や、SIMD命令を使わずとも高速に動作するスカラーコードでの実装が特徴である。\n\nこの手法は、エラー発生時のリカバリが容易である点や、並列評価に適した設計である点が強み。SIMD最適化には及ばないものの、一般的な環境で高いパフォーマンスを発揮する実用的なアルゴリズムとして提示されている。","importance":5},{"title":"QAの指摘が「ありがたい」と言われる組織は、何が違うのか？","url":"https://zenn.dev/kauche/articles/dbfa4dc0f6e619","source":"Zenn","published_at":"2026-12-01 11:15","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"QAがボトルネックにならないための組織コミュニケーション設計","summary":"カウシェにおけるQA組織の取り組みを紹介。QAを「品質を盾に口うるさく言う人」ではなく「組織全体に安心・安全を届ける役割」と定義し、心理的安全性を高めることで生産性を向上させている。\n\n既存のAPIテスト資産を活かしつつ、AIを活用してPRDやデザイン、実装をQA観点で突き合わせることで、シフトレフトを効率化。根拠に基づいた具体的な指摘を行うことで、開発チームとの健全な関係を築き、テスト工数の大幅削減と品質維持を両立させている。","importance":7},{"title":"新潟のラーメン情報を自動で収集する「新潟ラーメンマップ」について","url":"https://zenn.dev/watahaya/articles/niigata-ramen-map-overview","source":"Zenn","published_at":"2026-12-01 00:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"新潟ラーメンマップの個人開発における自動収集と運用の工夫","summary":"新潟県内のラーメン新店情報を自動収集し、地図上で管理できる個人開発アプリ「新潟ラーメンマップ」の全体構成と運用上の工夫が紹介されています。Web版とiOSアプリを展開し、訪問記録や消費カロリー計算などの機能を備えています。\n\nインフラにはGoogle Cloudを採用し、Cloud RunとCloud Tasksを組み合わせた連鎖的なジョブ実行フローを構築することで、収集プロセスの安定化とテストの容易性を実現しました。また、ユーザーの利用ログに基づき、使われない機能を廃止して写真ベースの記録機能へ刷新するなど、プロダクト改善のプロセスが詳述されています。","importance":5},{"title":"Orca Botsが便利すぎたので色々作ってみた","url":"https://zenn.dev/contrea/articles/8f46067b3071da","source":"Zenn","published_at":"2026-12-01 10:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Orca Botsで実現する自律型AIエージェントの常駐と自動化","summary":"Orcaは複数のAIコーディングエージェントを管理・並列実行できるIDE（ADE）であり、新機能「Orca Bots」は役割と記憶を持つ常駐型エージェントを実現します。Botごとに環境（フォルダ）と記憶媒体（MEMORY.md）を持ち、自己改善サイクルを回せる点が特徴です。\n\nスケジュール実行やWebhook連携が可能で、進捗管理やPRの一次レビュー、コード修正の自動反映など、個人の開発ワークフローを大幅に効率化できます。AIエージェントを複数使い分けるエンジニアにとって、自由度と自動化の幅を広げる強力なツールです。","importance":8},{"title":"Amazon Connect で会社の代表電話を「留守電 + Slack 通知」に自動化した話","url":"https://zenn.dev/xf6adbfh/articles/amazon-connect-voicemail-slack","source":"Zenn","published_at":"2026-12-01 14:49","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Amazon Connectで代表電話を「留守電＋Slack通知」に自動化","summary":"Amazon Connectを活用し、会社の代表電話を自動応答・留守電録音・文字起こし・Slack通知へと自動化した事例。電話を同期的な連絡手段として排除し、必要な用件のみをテキストで受け取る運用に切り替えることで、業務効率化を実現した。\n\n着信拒否リストの管理やAmazon Pollyによる音声ガイダンス、Contact Lensによる通話分析など、AWSのマネージドサービスを組み合わせた具体的な構成を紹介。営業電話をフィルタリングしつつ、重要な連絡を見逃さない仕組みとして機能している。","importance":7},{"title":"Web 標準動向 2026年11月版","url":"https://zenn.dev/cybozu_frontend/articles/web_standards_trends_202611","source":"Zenn","published_at":"2026-12-01 12:00","genre":"web","genre_label":"Web開発・言語","headline":"2026年11月のWeb標準動向：HTMLやCSSの新機能提案","summary":"W3CやWHATWGにおける最新のWeb標準化トピックをまとめたレポート。HTMLの`<input type=\"checkbox\">`における`defaultindeterminate`属性の提案や、`<select>`内への`<input>`ネスト許可など、フロントエンド開発に影響を与える仕様変更が紹介されている。\n\nまた、リンクを分割タブで開く`window.open()`の拡張提案や、DOM構造に応じた見出しレベルの制御を行う「Context Aware Headings」など、ブラウザのUIやアクセシビリティを向上させる技術動向が網羅されている。","importance":6},{"title":"社内秘書botコンテスト「A1グランプリ」開催！","url":"https://zenn.dev/deepgroove_blog/articles/56f99a77a963e2","source":"Zenn","published_at":"2026-12-01 09:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"エンジニア全員が秘書botを開発する社内大会「A1グランプリ」","summary":"株式会社Deep Grooveが開催する、エンジニア全員が自分専用の秘書botを開発し、その性能を競う社内大会「A1グランプリ」を紹介します。AIを「試す」段階から「業務を任せる」段階への移行を促すことが目的で、Slack連携や業務効率化を条件としています。\n\n秘書bot同士が相談し合って課題を解決する様子など、AI活用の新たな可能性が見えてきています。AIを使い倒す文化を醸成し、エンジニアの生産性を根本から変えるためのユニークな取り組みであり、組織的なAI活用推進のモデルケースとして注目されます。","importance":7},{"title":"青空文庫ビューアー（Windows・Mac）｜hamp Novel Viewer","url":"https://hamp.ai/about/novel-viewer","source":"Hatena","published_at":"2026-12-01 15:14","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"青空文庫を縦書きで快適に読めるWindows・Mac向けビューアー","summary":"青空文庫の作品を検索し、縦書きで閲覧できるWindowsおよびMac向けの無料ビューアー「hamp Novel Viewer」の紹介。ルビ表示に対応しており、ブックマークした作品のオフライン読書も可能である。\n\nPC環境で青空文庫の文学作品を快適に読みたいユーザーに向けた、シンプルかつ実用的なツールとして提供されている。","importance":3},{"title":"Claude たちの伝書鳩になっていたので、ハーネスを1から作り直してみた","url":"https://zenn.dev/trust/articles/claude-code-harness-redesign","source":"Zenn","published_at":"2026-12-01 10:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeを活用した自律的なエージェント組織の構築手法","summary":"複数のClaude Codeエージェントを連携させ、人間が「伝書鳩」になる状況を脱却するための組織的ハーネス設計を紹介します。案件ごとにPM役のClaudeを配置し、全体地図を共有することで、エージェント同士が自律的に連携できる仕組みを構築しました。\n\nディレクトリ構成を組織図に見立て、CLAUDE.mdによる情報共有と、Herdrアプリを用いた判断カードによる人間への通知を組み合わせることで、効率的な開発フローを実現しています。エージェントを単なるツールではなく「組織のメンバー」として扱う設計思想が重要です。","importance":8},{"title":"CKAを受験して合格しました【2025年改訂後カリキュラム対応】","url":"https://zenn.dev/takarin/articles/cka-exam-experience","source":"Zenn","published_at":"2026-12-01 15:34","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"CKA合格体験記：2025年改訂カリキュラムへの対策と学習法","summary":"Kubernetes管理者資格「CKA」に2ヶ月の学習で合格した体験記。実技試験であるCKAにおいて、操作の不慣れやコマンドの曖昧な記憶が不合格の原因であったと分析し、ローカル環境での徹底的な反復練習とトラブルシューティング対策を強化することで合格を勝ち取った。\n\n2025年の改訂で追加されたHelmやKustomize、Gateway APIへの対策についても言及。試験環境特有の操作感への慣れや、公式ドキュメントの参照効率を上げるための学習戦略が、実務的なスキル向上にも直結したと述べている。","importance":6},{"title":"最近のWebサイトやスマホアプリで使用されているレイアウト、コンポーネント、インタラクションのまとめ -UI Terms","url":"https://coliss.com/articles/build-websites/operation/work/dictionary-of-ui-patterns-and-components.html","source":"Hatena","published_at":"2026-12-01 09:54","genre":"web","genre_label":"Web開発・言語","headline":"Web UIのパターンとコンポーネントを網羅したオンライン辞典「UI Terms」","summary":"Webサイトやスマホアプリで頻出するレイアウト、コンポーネント、インタラクション、アニメーションなど91種類の用語をまとめたオンライン辞典「UI Terms」を紹介します。各項目には名称や役割、歴史的背景が解説されており、デザインの言語化に役立ちます。\n\nレイアウトからアニメーションまで5つのカテゴリで構成され、デザインの歴史やトレンドも網羅されています。感覚的なデザインから論理的な設計への転換を助けるリソースとして、UIデザインの品質向上やインスピレーションの獲得に活用できます。","importance":6},{"title":"アウトプットをアウトカムに昇華させる覚悟","url":"https://zenn.dev/kubell/articles/9d10af80187fd4","source":"Zenn","published_at":"2026-11-30 19:45","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"アウトプットをアウトカムへ昇華させるための覚悟と責任","summary":"AIプロダクト開発において、単なる機能実装（アウトプット）で終わらせず、顧客の事業変化（アウトカム）を生み出すために必要な「覚悟」について論じられています。技術的な裁量やAIの活用能力があっても、失敗のリスクを引き受ける意思がなければ事業は成功しないという主張です。\n\n著者は、過去の経験から反発や失敗を恐れて提案を止めてしまった反省を述べ、作る人自身が最後まで主導権を持ち、関係者と調整しながらアウトカムまで責任を持つ重要性を説いています。AI時代だからこそ、人間が担うべき「判断と責任」の重みが増していることが強調されています。","importance":6},{"title":"はてブのiPhoneアプリのデザインがリニューアルされたけど","url":"https://anond.hatelabo.jp/20261201063246","source":"Hatena","published_at":"2026-12-01 08:44","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"はてなブックマークiPhoneアプリのリニューアルに対するユーザーの反応","summary":"はてなブックマークのiPhoneアプリがリニューアルされ、人気エントリと新着エントリの切り替えUIが変更されたことに対するユーザーの戸惑いや反応を紹介しています。UIデザインの難易度や、スマホアプリにおけるUXデザインの重要性について議論が交わされています。\n\n狭い画面領域での操作性向上は常に課題であり、ユーザーの慣れと新しいUIの使い勝手のバランスが問われています。アプリのアップデートが既存ユーザーの体験に与える影響と、UI/UXデザインの難しさを示す一例です。","importance":4},{"title":"エージェントサンドボックスに弾力性を与える2026","url":"https://zenn.dev/aishift/articles/68d54381a86d21","source":"Zenn","published_at":"2026-12-01 13:20","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントのサンドボックス環境に弾力性を与える技術潮流","summary":"AIエージェント構築プラットフォームにおけるサンドボックス環境の再設計と、その背景にある技術トレンドを解説。DockerからmicroVMへの移行など、サンドボックスの「脱コンテナ化」が進む中で、いかにして計算資源の弾力性を確保するかが重要であると説く。\n\nエージェントワークロード特有の断続的かつ予測困難なリソース要求に対し、プロビジョニング速度の改善とコスト効率を両立させるためのアーキテクチャ設計を論じている。SaaS環境における資源効率の最大化と、安全なスクリプト実行環境の構築が今後の鍵となる。","importance":7},{"title":"ClickHouseにClaude Codeのテレメトリログを集約して可視化した話","url":"https://zenn.dev/syamashita/articles/6229d366dc4908","source":"Zenn","published_at":"2026-12-01 15:31","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ClickHouseを活用したコーディングエージェントのテレメトリ可視化","summary":"コーディングエージェントのテレメトリログをClickHouseに集約し、SQLで柔軟に分析・可視化する手法を紹介。一般的なLGTM構成（Loki, Grafana, Tempo, Mimir）ではなく、SQLによるJOINや複雑な集計を重視したアーキテクチャを採用している。\n\nDocker Composeで完結する環境構築手順や、OpenTelemetry Collectorを用いたデータ収集の設定方法を解説。SQLによる分析が可能なデータベースを選択することで、プロンプトごとのコストやツール呼び出し回数などの詳細な分析が容易になるメリットを強調している。","importance":6},{"title":"並列開発していたら http.ServeMux の二重登録で panic した話","url":"https://zenn.dev/handy_inc/articles/5328a133042b68","source":"Zenn","published_at":"2026-12-01 06:00","genre":"web","genre_label":"Web開発・言語","headline":"Goのhttp.ServeMux重複登録によるpanicを防ぐための実装改善","summary":"Go言語で並列開発を行っていた際、複数のPRで同じハンドラー定義が重複して登録され、実行時にpanicが発生するトラブルが発生しました。原因は、ハンドラー定義をsliceリテラルで管理していたため、重複登録がコンパイル時に検知できなかったことにあります。\n\nこの教訓から、ハンドラー定義の管理をsliceからmapリテラルに変更する改善が行われました。Goの言語仕様上、mapリテラルでは定数キーの重複がコンパイルエラーとなるため、重複登録を未然に防ぐことが可能になります。コーディングエージェントを活用した並列開発において、型安全性を高める設計の重要性が示されています。","importance":6},{"title":"Android エミュレータの「3D の部屋」の壁にバーコードを貼って、AI にスキャン画面を動作確認させる","url":"https://zenn.dev/zaico/articles/f5eb7e8eb07909","source":"Zenn","published_at":"2026-12-01 12:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Androidエミュレータのカメラにバーコードを映しAIで自動テスト","summary":"Androidエミュレータの「3Dの部屋」機能を利用し、壁にバーコード画像を投影することで、AIによるスキャン機能の自動テストを実現した事例。実機を人が操作する手間を省き、Claude Codeによる自動動作確認に組み込んだ。\n\nエミュレータの仮想シーン機能で動的にバーコードを貼り替えることで、連続スキャンテストも可能に。iOSシミュレータではVisionフレームワークの制約で困難だったが、AndroidではML KitとCameraXの組み合わせにより、アプリコードを大きく変えずに実現できた。","importance":7},{"title":"SendGrid Event Webhook で 届かなかったメールを拾う","url":"https://zenn.dev/porters_tech/articles/c0c9ff0c92eecd","source":"Zenn","published_at":"2026-12-01 10:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"SendGrid Event Webhookによるメール未達検知と配信基盤の構築","summary":"SendGridの送信APIレスポンスだけではメールの真の到達可否を判断できない課題に対し、Event Webhookを活用して未達イベントを検知・管理する仕組みを構築しました。バウンスやブロックなどのイベントを適切に分類し、配信履歴へ反映させることで、無効なアドレスへの送信を抑止します。\n\nAWSを用いた受信基盤として、API GatewayとSQSを組み合わせることで、データベース障害時にもイベントを取りこぼさない堅牢なアーキテクチャを実現しました。冪等性の確保や、一時的なエラーと恒久的なエラーの判定ロジックが実装のポイントです。","importance":7},{"title":"コードを変えていないのに日付のテストが落ちる理由を調べてみた","url":"https://zenn.dev/timetree/articles/c8e40e7957a41c","source":"Zenn","published_at":"2026-12-01 00:00","genre":"web","genre_label":"Web開発・言語","headline":"実行環境の依存関係更新による日時テスト失敗の原因と対策","summary":"コードを変更していないにもかかわらず、日付や時刻のテストが失敗する現象について、その原因が実行環境（Node.js、OS、ライブラリ）の依存関係にあることが解説されています。特にタイムゾーンやロケールデータの更新が、予期せぬ出力の差異を生む要因となります。\n\nJavaScriptのIntl APIなどが依存するtz databaseやCLDRなどのコンポーネントは、それぞれ異なるタイミングで更新されます。Node.jsのバージョンアップがこれらを一括で更新するため、テストが落ちるリスクがあります。環境依存を理解し、テストの期待値管理や依存関係の固定を行う重要性が示されています。","importance":6},{"title":"AI エージェント時代の個人ナレッジ管理を見直した","url":"https://zenn.dev/luup_developers/articles/ai-agent-personal-knowledge-design","source":"Zenn","published_at":"2026-12-01 00:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェント時代の知見を階層的に蒸留する個人ナレッジ管理基盤","summary":"AIエージェントとの協働が前提となる開発現場において、従来のメモ管理手法では効率が悪いという課題に対し、Basic MemoryとMarkdownを基盤とした個人ナレッジ管理プラグインが開発されました。AIと人間が双方向に読み書きできる透明性の高い設計が特徴です。\n\n本手法では、知見を「生の記録」「整理された理解」「規範の候補」「ナレッジベースの外」という4つの層に分け、AIによる蒸留プロセスを経て知識を定着させます。単なるメモの蓄積ではなく、AIの判断根拠となるルールを段階的に昇格させることで、エージェントの自律的な作業精度を向上させる仕組みです。","importance":7},{"title":"Google、アカウントの誤凍結対策を強化　AI利用による停止騒動を受け、SMS認証を拡大","url":"https://www.itmedia.co.jp/news/article/2612/01/2000003579/","source":"Hatena","published_at":"2026-12-01 07:30","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Google、AI誤検知によるアカウント停止対策を強化しSMS認証を拡大","summary":"Googleは、不正利用検知システムの誤作動によりアカウントが停止される問題を受け、対策を強化すると発表しました。AI開発環境の利用が原因でアカウントが停止されたとの報告を受け、同社はAI利用とは無関係であると説明しつつ、ユーザーがSMS認証を用いて迅速にアカウントを復旧できる仕組みを大幅に拡大します。\n\n今回の対応は、自動検知システムの誤検知によるユーザーの利便性低下を防ぐためのものです。Googleは誤検知そのものを減らす改善も進めており、一時的な停止中もデータは保持されると強調しています。ユーザーは、アカウントが無効化された場合でも再審査請求が可能ですが、重要なデータは日頃からバックアップを取ることが推奨されています。","importance":7}]};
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
