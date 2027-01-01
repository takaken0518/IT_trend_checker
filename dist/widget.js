// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2027-01-01 18:30:14 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"AI時代の生存戦略ではなく、妖怪化しない戦略｜a null-sensei","url":"https://note.com/goroman/n/n6716ea83390b","source":"Hatena","published_at":"2027-01-01 12:52","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代に「妖怪化」せず、プライドと感性の慣性をコントロールする生存戦略","summary":"AIの進化により、かつての専門性がショートカットされる時代において、技術者が「妖怪化（老害化）」せずに適応するための戦略を論じる。地位脅威を感じた際にプライドを増幅させ、初心者を排除する「ゲートキーピング」に走る心理的メカニズムを解説する。\n\n老害の正体は年齢ではなく、積み上げた経験による「感性の慣性（質量）」にあると指摘。自分の価値を守るために更新を止めるのではなく、質量を軽く保ち、新しい技術や変化を面白がれる柔軟性を維持することが、AI時代を生き抜くための真の生存戦略であると説いている。","importance":9},{"title":"ロボットの模倣学習で1ステップ予測と20ステップ予測を比較してみた。16回ずつ学習して見えた成功率のばらつき","url":"https://zenn.dev/aungkaung1928/articles/d59f72c1ce2d58","source":"Zenn","published_at":"2027-01-01 16:20","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ロボットの模倣学習において1ステップ予測と20ステップ予測を比較し、成功率のばらつきを検証","summary":"ロボットアームの模倣学習において、次の1ステップのみを予測するモデルと、20ステップ分をまとめて予測する「Action Chunking」モデルの成功率を比較した。KaggleのGPU環境で各16回学習を行い、成功率のばらつきを調査した。\n\n平均成功率では20ステップ予測が上回ったが、乱数シードによって成功率が6%から87%まで大きく変動することが判明した。学習回数が少ないと運に左右されるリスクが高く、モデルの評価には複数回の学習と統計的な検証が不可欠であることが示唆された。","importance":8},{"title":"遅延データや削除にどう対応するか — dbt incremental と Dynamic Table","url":"https://zenn.dev/simism/articles/snowflake-dynamic-table-vs-incremental","source":"Zenn","published_at":"2027-01-01 16:01","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"dbt incrementalとSnowflake Dynamic Tableを用いた遅延データ・削除への対応比較","summary":"データエンジニアリングにおける増分処理の課題である「遅延データ」や「削除」への対応について、dbtのincrementalモデルとSnowflakeのDynamic Tableを比較検証した。\n\n従来のincrementalモデルでは、遅延や削除を考慮した複雑な実装と保守が必要だが、Dynamic Tableを活用することで、SQLを変更せずに全量再構築と同等の整合性を維持できることを実証。運用コストを大幅に削減できる一方で、ベーステーブルの変更追跡設定などの前提条件についても解説している。","importance":8},{"title":"無料で今すぐ快適化しよう　Windows 11を使いやすくする定番アプリ特集！ (1/3)","url":"https://ascii.jp/elem/000/004/465/4465285/","source":"Hatena","published_at":"2027-01-01 16:19","genre":"other","genre_label":"総合・その他IT","headline":"Windows 11の操作性を劇的に改善する無料の定番アプリ15選","summary":"Windows 11の標準機能では不満が残る操作性やファイル管理を、無料の定番アプリで強化する方法を紹介。Microsoft純正の「PC Manager」や「PowerToys」をはじめ、ファイル管理、デスクトップ整理、プライバシー管理に役立つツールを厳選している。\n\n特に、メモリ解放やウィンドウ配置の最適化、不要なプリインストールアプリの削除など、OSのパフォーマンスと使い勝手を向上させるための具体的なアプリとその活用法がまとめられており、PC環境を効率化したいユーザーにとって必見の内容となっている。","importance":5},{"title":"サーバー費用ゼロで最大 16 人対戦のオンラインマルチプレイゲームを作る","url":"https://zenn.dev/konnyaku256/articles/zero-server-cost-online-multiplayer","source":"Zenn","published_at":"2027-01-01 09:52","genre":"web","genre_label":"Web開発・言語","headline":"WebRTCとDurable Objectsによるサーバー費用ゼロのマルチプレイゲーム開発","summary":"サーバー費用をかけずに最大16人対戦のオンラインゲームを実現するアーキテクチャを解説。参加者の一人をホストとするP2P構成（スター型）を採用し、WebRTC DataChannelを活用することで、サーバーを介さない通信を実現している。\n\nシグナリングサーバーにはCloudflare Durable Objectsを使用し、接続の仲介のみを行うことでコストを最小化。NAT越えのためのSTUNサーバー活用や、通信帯域を節約するための差分更新・補間技術など、個人開発で大規模なマルチプレイを実現するための具体的な実装ノウハウをまとめている。","importance":9},{"title":"家の情報を預かるアプリを、E2EE と無料の枠と Claude Code で作って決めたこと","url":"https://zenn.dev/amasok/articles/kurashi-daicho-making","source":"Zenn","published_at":"2027-01-01 15:29","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"E2EEと無料枠を両立させる個人開発アプリ「くらし台帳」の設計と実装","summary":"家の保証書や資産情報を管理するアプリ「くらし台帳」の開発において、E2EE（エンドツーエンド暗号化）とサーバーコストの無料化を両立させるための設計方針を解説。\n\nサーバーが中身を読めないように端末側で暗号化しつつ、AIエージェントがMCP経由で読み書きできる仕組みを構築。CloudflareのWorkers、D1、R2の無料枠を最大限活用するため、操作回数の制限や型による安全性の確保など、コスト管理とセキュリティを両立させるための具体的な実装上の工夫が語られている。","importance":7},{"title":"2027年のエンジニアの生き残り戦略を考えてみた","url":"https://zenn.dev/polysoft/articles/9ac1c3b647c6c3","source":"Zenn","published_at":"2027-01-01 09:14","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代におけるエンジニアの生き残り戦略：高リスク領域への専門性シフト","summary":"2026年のフリーランス市場縮小とAIによる開発効率化を踏まえ、2027年以降のエンジニアの生存戦略を提言。実装工程がAIに代替される中、人間によるレビューが不可欠なバックエンドやインフラ領域の専門性を高めることが重要であると説く。\n\n特に、セキュリティリスクが高く影響範囲の大きい領域では、AIの生成コードを無条件に信頼できないため、人間によるレビューが経済合理性を持つと分析。フルスタックな上流工程のスキルと、高リスク領域での深い専門性を組み合わせることで、AI時代でも価値を発揮し続けるエンジニア像を提示している。","importance":9},{"title":"「仕事思い出してやめてくれってなった」NHKの「ゆく年くる年」でまさかのサイバーセキュリティ企業（NTT）を中継、休み中のエンジニアにダメージを与えてしまう","url":"https://togetter.com/li/2793261","source":"Hatena","published_at":"2027-01-01 10:28","genre":"other","genre_label":"総合・その他IT","headline":"年末年始のテレビ中継に映り込んだセキュリティ企業がエンジニアに与えた衝撃","summary":"NHKの「ゆく年くる年」でサイバーセキュリティ企業が中継されたことが、SNS上のエンジニアの間で大きな話題となった。休暇中にもかかわらず、仕事の現場を想起させる映像に「ダメージを受けた」という反応が相次いだ。\n\nこの出来事は、年末年始も休まず社会インフラを支えるセキュリティ担当者の存在を浮き彫りにした。一方で、エンジニアにとっての「仕事の境界線」や、過酷な労働環境への共感と自虐が入り混じる反応は、現代のIT現場におけるメンタルヘルスやワークライフバランスの課題を象徴するエピソードとして注目を集めた。","importance":4},{"title":"今年の生成AIのテーマは「局所と大域」である","url":"https://zenn.dev/tesla/articles/574a35a0f75b0e","source":"Zenn","published_at":"2027-01-01 10:38","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2027年の生成AIトレンド：局所的な最適化と大域的な世界モデルの統合","summary":"2026年にAIエージェントが「幅（並列化）」と「深さ（自律実行）」を獲得したことを受け、2027年は「局所と大域」の往復がテーマになると予測。局所的なタスク遂行能力が向上した今、その前提となる世界モデルや評価基準をいかに更新するかが課題となる。\n\n企業におけるオントロジーの重要性が高まり、AIエージェントが共通基盤として機能する動きを解説。単なるタスク自動化を超え、経営層のメンタルモデルや業務ルールを明示化し、シミュレーションを通じて未来を予測・検証する「企業の世界モデル」の構築が、今後のAI活用の鍵になると論じている。","importance":9},{"title":"Plaudのサイバーセキュリティインシデントについてのお知らせ | Plaud","url":"https://security.plaud.ai/notice/ja","source":"Hatena","published_at":"2027-01-01 15:30","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"PlaudのAWSクラウドストレージにおけるサイバーセキュリティインシデントの発生報告","summary":"Plaud社は、2026年12月15日に同社のAWSクラウドストレージの一部で不正な活動を検知したことを報告。12月31日には、一部の顧客ワークスペースに関連する特定のファイルが影響を受けたことを確認した。\n\n現時点では、影響を受けたデータが悪用された証拠は確認されていないとしている。顧客への透明性を重視し、インシデントの発生を直接通知する姿勢を示しており、今後の詳細な調査と対応が待たれる状況である。","importance":8},{"title":"AIに任せる操作を文章で書けるE2Eテストフレームワークツール「e2e」をClaude Codeで試してみた","url":"https://zenn.dev/shinyaa31/articles/5d19b78199d84e","source":"Zenn","published_at":"2027-01-01 15:30","genre":"web","genre_label":"Web開発・言語","headline":"AI操作と定型操作を混在可能なE2Eテストフレームワーク「e2e」の検証","summary":"TypeScriptベースの新しいE2Eテストフレームワーク「e2e」の概要と、Claude Codeを用いた導入手順を解説。このツールは、AIに任せる操作と決め打ちの操作を1つのテストコードに記述できる点が特徴である。\n\n一度成功したAI操作はキャッシュとして記録され、次回以降はAIなしで再生されるため、コストと時間を抑えられる仕組みとなっている。公式サンプルTodoアプリを用いた検証を通じて、AIによる自動化と従来のテスト手法を組み合わせる実用的なアプローチを紹介している。","importance":7},{"title":"詳解 筑波大学学園祭を支えた生配信インフラの全貌","url":"https://zenn.dev/sohosai/articles/9701b483ebd0e0","source":"Zenn","published_at":"2026-12-31 17:38","genre":"other","genre_label":"総合・その他IT","headline":"筑波大学学園祭を支えた200Gbpsネットワークと生配信インフラ","summary":"筑波大学の学園祭「雙峰祭」において、情報メディアシステム局が構築した生配信・ネットワークインフラの全貌を解説。3つのステージを同時に配信するため、最大200Gbpsの高速ネットワークを構築し、光ファイバーを敷設して本部とステージ間を接続した。\n\n独自開発のテロッパーソフト「donguri」や自作CDN「Edamame」を活用し、学生主体でありながら極めて高度な配信環境を実現。Danteを用いたリモートミキシングや、OTDRによる光ファイバーの品質管理など、プロ顔負けの技術的取り組みが学園祭の成功を支えた。","importance":5},{"title":"普段使ってる開発環境 2027 年初 - tokuhirom's blog","url":"https://blog.64p.org/entry/2027/01/01/101550","source":"Hatena","published_at":"2027-01-01 12:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AIエージェント中心へ移行した2027年の開発環境とツール構成","summary":"2027年初頭の筆者の開発環境は、IDEからターミナルベースのAIエージェント活用へと大きく変貌した。JetBrainsやVS Codeなどの重厚なIDEから離れ、ターミナルマルチプレクサ「herdr」や「wezterm」を軸に、AIエージェントを並列稼働させる構成を採用している。\n\n開発管理には「mise」を導入し、言語やCLIツールのバージョン管理を統合。また、ウィンドウ管理には「HammerSpoon」を活用し、Raycast等の既存アプリを自作ツールで代替するなど、極めて効率的かつカスタマイズ性の高い環境を構築している。AIによるコーディングが前提となった今、エディタの機能よりもエージェントをいかに効率よく操作するかが重要となっている。","importance":8},{"title":"株式会社Stackの2026年開発体制の振り返り｜sonatard","url":"https://sizu.me/sonatard/posts/w8wxxzo2cmm3","source":"Hatena","published_at":"2027-01-01 09:10","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"株式会社Stackの2026年開発体制：AI活用とE2Eテストによる生産性向上","summary":"2026年の開発体制を振り返り、AI開発が本格化する中でプロセスを大きく変えず、生産性を最大化した事例を紹介。チームでAI利用を強制せず、ボトルネックの解消（テスト・Lintの高速化）に注力した結果、1人1日5PR平均という高いリリース頻度を実現している。\n\n特にE2Eテストの拡充と高速化が鍵となり、flakyなテストを排除する仕組みや、本番環境を模したテスト環境の構築を徹底。AI時代の開発速度に対応するため、コードの品質管理と自動テストの信頼性を高めることが、組織としての生産性向上に直結したことを示している。","importance":8},{"title":"「手を動かすこと」自体に価値があった時代の終わり｜Keiichiro Ono","url":"https://note.com/viz2k/n/naa78d24ee1a5","source":"Hatena","published_at":"2027-01-01 08:48","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIの進化により、プログラミング経験がなくても開発可能な時代へ","summary":"2026年はAIの性能が飛躍的に向上し、プログラミング経験がほぼゼロの人でも一定規模のソフトウェア開発が可能になった歴史的な年である。かつてソフトウェア産業の聖杯とされた「自動プログラミング」が現実のものとなり、開発者の仕事の質が劇的に変化した。\n\n著者は長年、生物学研究者向けのデータ可視化ツール開発に携わってきたが、Claude CodeなどのAIエージェントの登場により、設計から実装までをAIと協業するスタイルへ移行した。今後は人間が自らコードを書くこと自体が贅沢な行為となり、AIとの協業能力がエンジニアの必須スキルとなるだろう。","importance":9},{"title":"Introducing Bound: An agentic formal verification system that turns software artifacts into checked formal models | Datadog","url":"https://www.datadoghq.com/blog/ai/introducing-bound-an-agentic-formal-verification-system/","source":"Hatena","published_at":"2027-01-01 06:01","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Datadogが開発したAIエージェントによる形式検証システム「Bound」","summary":"Datadogが開発した「Bound」は、実行中のコードから形式モデルを自動生成し、セキュリティ保証と照らし合わせて脆弱性を検出するエージェント型システムである。AIが生成した脆弱性レポートの真偽を検証し、修正案のテストまでを自動化する。\n\n従来の形式検証は仕様記述のコストが課題だったが、BoundはAIエージェントがその作業を担うことで実用性を高めた。FastMCPやLiteLLMなどの実環境で高リスクな脆弱性を発見した実績があり、コード変更のたびに再検証を行うことで、持続可能なセキュリティ対策を実現する。","importance":9},{"title":"問い合わせの通知メールを自作したら、送信は73行、そのまわりが約1,700行になった","url":"https://zenn.dev/pikonori/articles/contact-form-notification-mail","source":"Zenn","published_at":"2027-01-01 12:55","genre":"web","genre_label":"Web開発・言語","headline":"問い合わせ通知メールの自作で学んだ、堅牢なシステム構築のための5つの教訓","summary":"問い合わせフォームの通知機能を自作する際、メール送信APIの呼び出し自体は短いが、周辺機能の実装に膨大なコードが必要となった経験を共有。開発中に遭遇した不具合や、コードを見直して発見した脆弱性など、5つの重要な教訓をまとめた。\n\n差出人ドメインの確認不足によるメール不達、自動返信の無限ループ対策、ボットによる無料枠の枯渇防止、日本語項目名の正規表現エラー、送信失敗時の記録不整合など、実運用で陥りやすい落とし穴と、それに対する具体的な対策を解説している。","importance":6},{"title":"仕様を知らないM5Stack Core2のアプリを、Claude Codeに任せて実装してみた","url":"https://zenn.dev/kanekonkon/articles/392779a25a6629","source":"Zenn","published_at":"2027-01-01 08:36","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"仕様不明のM5Stack Core2をClaude Codeで制御するアプリを開発","summary":"仕様を全く知らないM5Stack Core2をUSBで接続し、Claude Codeを活用して仕様確認から実装までを完遂した事例。目的は、AIエージェントが作業中に許可を求めて止まっている時間や、次の指示を待っている時間を計測・通知する端末の開発である。\n\nハードウェアの仕様確認やBluetooth接続、JSONデータの解析といった工程をAIに任せることで、効率的な開発が可能であることを実証した。スマホアプリとの役割分担や、実機特有の制約を考慮した実装プロセスが詳細にまとめられており、AIを活用したハードウェア制御の可能性を示している。","importance":7},{"title":"2026年の反省と2027年の行動指針＜観察と共感・人を巻き込む・前向きに引っ張る＞","url":"https://zenn.dev/339/articles/b9b5cab5303acb","source":"Zenn","published_at":"2027-01-01 15:59","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"2026年の振り返りと2027年の行動指針：チームの機能性とAI活用による成長","summary":"2026年の反省を踏まえ、2027年の行動指針として「観察と共感」「人を巻き込む」「前向きに引っ張る」を掲げる。チームメンバーが自律的に技術を習得し、AIを活用して成果を出せる構造作りについて論じている。\n\n特に、Claude Codeを活用した検証基盤の構築や、AIに実装を任せつつも知識を定着させるための「頭のよくなり方のルール」の実践が重要であると説く。個人のノウハウに依存せず、チームとして混乱から回復し成長し続けるための機能的な組織構造の重要性を強調している。","importance":6},{"title":"GPT-6.3 Astraが賢すぎて将棋AI界が壊れそう | やねうら王 公式サイトやねうら王 公式サイト","url":"https://yaneuraou.yaneu.com/2026/12/31/astra-6-3-is-breaking-shogi-ai/","source":"Hatena","published_at":"2026-12-31 22:25","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"GPT-6.3 Astraの驚異的な進化と将棋AI学習への影響","summary":"2026年12月にリリースされたOpenAIの「GPT-6.3 Astra」は、プログラミング能力において人間を凌駕する水準に達した。競技プログラミングのトップ層であるPsyho氏も、AIの速度と精度に追いつくのが困難であると評価している。\n\nこの圧倒的なAI性能は、将棋AIの開発にも大きな変革をもたらしている。特にNNUE評価関数の学習において、GPUを活用した学習器の高速化が加速しており、HDDの読み出し速度がボトルネックになるほどの進化を遂げている。AIの進化が、専門的なアルゴリズム開発のサイクルを劇的に短縮させている。","importance":9},{"title":"PQC鍵交換のためのIKEv2プロトコル動作解説 (第4回)：IKE_AUTHとINFORMATIONALシーケンス","url":"https://zenn.dev/ymoca/articles/06c088867d4a45","source":"Zenn","published_at":"2027-01-01 16:23","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"IKEv2プロトコルにおけるIKE_AUTHとINFORMATIONALシーケンスの動作を詳細解説","summary":"ポスト量子暗号（PQC）対応のIKEv2鍵交換プロトコル解説の最終回。本記事では、ピアの相互認証とChild_SA（ESP）を確立するIKE_AUTHシーケンス、およびセッション終了時のINFORMATIONALシーケンスに焦点を当てる。\n\nIKE_AUTHでは、暗号化されたSKペイロード内でIDの検証と事前共有鍵（PSK）を用いた認証が行われる仕組みを解説。IPsec VPN環境における動的なIPアドレス変化への対応や、セキュリティを担保するための擬似ランダム関数を用いた認証データの算出プロセスが詳しく説明されている。","importance":7},{"title":"【React】SWRを何となくで使っていたので、考え方から整理してみた（Suspenseも少し）","url":"https://zenn.dev/teeduck/articles/swr-suspense","source":"Zenn","published_at":"2027-01-01 10:59","genre":"web","genre_label":"Web開発・言語","headline":"ReactにおけるSWRのデータフェッチ戦略とSuspense活用","summary":"Reactのデータフェッチライブラリ「SWR」の思想である「stale-while-revalidate」について、その原理と利点を解説。古いキャッシュを即座に返しつつ、裏で最新データを取得・更新する仕組みにより、ユーザーの待ち時間を最小化するUX向上策を整理している。\n\nまた、Suspenseを組み合わせることで、コンポーネント内の読み込み状態管理（isLoading分岐）を排除し、宣言的なUI構築を実現する方法を提示。SWRが自動で行うキャッシュ管理や再検証の恩恵を再確認し、効率的なデータ取得の実装パターンをまとめている。","importance":7},{"title":"Apple Silicon M1～M6上でLinux/Windowsを動作させるオープンソースプラットフォーム「Aurora Silicon」","url":"https://gigazine.net/news/20261231-linux-on-apple-silicon-m1-m6/","source":"Hatena","published_at":"2026-12-31 23:01","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Apple Silicon上でLinux/Windowsを動かす「Aurora Silicon」","summary":"Apple Silicon搭載Mac（M1～M6）上でLinuxやWindowsを動作させることを目的としたオープンソースプラットフォーム「Aurora Silicon」が登場した。Macのハードウェア機能を最大限に活用し、多様なLinuxディストリビューションに対応している。\n\n最新のMacBook Neo（A18 Pro）への対応も進んでおり、Windowsのネイティブ動作に向けたドライバー開発も進行中である。Apple Silicon Macの可能性を広げるプロジェクトとして注目されており、仮想化やOS移植に関心のあるユーザーにとって重要なプラットフォームとなる。","importance":7},{"title":"「実作業を手放せ」と言われた日 ― プレイヤーからリーダーへ","url":"https://zenn.dev/totonou0921/articles/afa3e037c979a6","source":"Zenn","published_at":"2027-01-01 13:43","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"プレイヤーからリーダーへ：実作業を手放し、関係者間の期待値を調整する難しさ","summary":"主任としてリーダーに抜擢された技術者が、実作業を手放す過程で直面した課題と学びを共有。作業の引き継ぎそのものよりも、レビュー者や引き継ぎ先メンバーとの間にある「期待値の乖離」を調整することの重要性を説く。\n\n信頼をドキュメントで引き継ぐことはできず、期間限定の橋渡しや根回しを通じて到達までの時間軸を共有する手法が有効であったと振り返る。リーダーとは、自分以外の成果に対して責任を持ち、曖昧な状況下で判断を下す役割であるという視点の変化を綴っている。","importance":6},{"title":"WASM版やねうら王と水匠5で、ブラウザ上の棋譜解析を段階的に深める","url":"https://zenn.dev/minestrone/articles/4e5f085d1dc67a","source":"Zenn","published_at":"2027-01-01 15:47","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"WASM版やねうら王と水匠5を活用した、ブラウザ上の段階的棋譜解析手法","summary":"ブラウザ上で動作する将棋解析アプリにおいて、効率的な棋譜解析を実現するための「マルチパス方式」を提案。全局面を一度に深く読むのではなく、少ない探索量で棋譜を一巡し、その後気になる局面を優先的に深掘りする手法を採用した。\n\nWebAssembly版の「やねうら王」と評価関数「水匠5」を組み合わせ、Web Worker経由でUSIプロトコルを制御。探索量や優先順位を動的に調整することで、ブラウザ環境でも快適かつ精度の高い解析を実現する技術的な実装の詳細を解説している。","importance":7},{"title":"Terraform が毎回同じものを更新する。Slack 通知先と Lambda の差分を追った記録","url":"https://zenn.dev/yamamotosaishu/articles/terraform-diff-webhook-lambda","source":"Zenn","published_at":"2027-01-01 16:02","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Terraformで発生する不要なリソース更新を回避するための差分管理とLambdaのハッシュ対策","summary":"Terraform運用中に発生する「毎回同じリソースが更新される」という問題に対し、Cloudflareの通知先設定とAWS Lambdaのコード更新を例に解決策を提示。APIの戻り値と設定値の不一致が原因で発生するリソースの置き換え（Replacement）を抑制する手法を解説する。\n\n通知先URLのハッシュ化による変更検知の制御や、Lambdaのzipファイル生成における絶対パス問題の解消など、CI環境での実行機に依存しない安定したTerraform運用のための具体的なテクニックが紹介されている。","importance":7},{"title":"AI要約の前にURLの表記ゆれをまとめる｜Pythonで消す差を決めて重複排除","url":"https://zenn.dev/yunisuta/articles/ai-url-python-llm-automation-cdpdzt","source":"Zenn","published_at":"2027-01-01 11:33","genre":"web","genre_label":"Web開発・言語","headline":"Pythonによるニュース収集時のURL重複排除と正規化手法","summary":"複数のソースからニュースを収集する際、同一記事が異なるURLで重複して取得される問題を解決するためのPython実装を紹介。LLMのAPIコスト削減と要約の品質維持を目的としている。\n\n記事では、Google Analyticsのトラッキングパラメータなど、記事内容に影響しない不要なクエリパラメータを削除する正規化関数を解説。RFC 3986に基づき、フラグメントの扱いなどにも配慮しつつ、重複判定用のキーを生成する。これにより、要約処理の前段階で効率的に重複を排除し、無駄なLLM呼び出しを抑制する仕組みを構築している。","importance":6},{"title":"「神の座」脅かすAI、バチカンの逆襲　宗教が巨大テックの番人に - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOUF130GY0T11C26A2000000/","source":"Hatena","published_at":"2027-01-01 09:18","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"バチカンと巨大テックの接近：AI時代の倫理と主権を巡る動き","summary":"バチカンが「AI司教」を認めるなど、宗教界がAIの倫理的番人として巨大テック企業に接近している現状を報じる。AIの急速な進化に対し、宗教的な視点から制御や倫理的枠組みを提示しようとする動きが強まっている。\n\nAnthropic等のAI企業が宗教界と連携する背景には、AIの暴走を抑止し、社会的な信頼を獲得する狙いがある。インテル前CEOらによる巨大市場への参入も絡み、AI主権や人類の未来を巡る議論において、宗教組織が新たなステークホルダーとして影響力を持ち始めていることを示唆している。","importance":7},{"title":"開発・情報収集・記憶共有まで、T3 CodeとVPSで作る個人用AI環境","url":"https://zenn.dev/pagoragi/articles/t3-code-vps-ai-workspace","source":"Zenn","published_at":"2027-01-01 10:32","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"T3 CodeとVPSを活用したAIエージェント連携による個人開発環境","summary":"T3 CodeとLinux VPSを組み合わせ、開発・情報収集・知識管理を統合した個人用AI環境の構築事例。スマホやPCからCodexやClaude Codeを呼び出し、VPS上のファイルを直接操作・レビューさせることで、シームレスな開発体験を実現している。\n\n特筆すべきは、AIエージェント間で過去の会話や判断理由をSQLiteデータベースで共有する仕組み。プロジェクトごとのフォルダ構成や共通スキル定義により、AIの文脈理解を深め、自動化の精度を向上させている。端末を替えても環境が同期されるため、場所を選ばない高度なAI開発が可能となっている。","importance":8},{"title":"Wi-Fiのメモリリークを調べていたら、GoogleのQuick Shareにたどり着いた","url":"https://zenn.dev/dokata/articles/intel-pie-quick-share-setupapi","source":"Zenn","published_at":"2027-01-01 15:15","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Wi-Fiドライバーのメモリリーク原因を調査し、Google Quick Shareの隠れたサービスを特定","summary":"WindowsのWi-Fi関連プロセス（wlanext.exe）のメモリリークを調査する過程で、Googleの「Quick Share」がインストールしたIntel製ドライバーサービスが原因であることを突き止めた。\n\nWindowsのデバイスインストールログ（setupapi.dev.log）を解析し、アプリのアンインストール後もサービスが残り続けていた実態を解明。ドライバーの適用プロセスや、複数のメーカーから提供されるドライバーが競合・混在する仕組みを詳細に追跡した技術的な調査記録である。","importance":7},{"title":"Go の defer についてちょっと調べてみた ── defer は3方式のどれになるか","url":"https://zenn.dev/wakame_atsushi/articles/fbb0bf50af8ec1","source":"Zenn","published_at":"2027-01-01 10:28","genre":"web","genre_label":"Web開発・言語","headline":"Go言語のdefer実装方式：コンパイル時の最適化と選択条件","summary":"Go言語のdefer文がコンパイル時にどのように実装されるか、3つの方式（open-coded, stack-allocated, heap-allocated）の違いを解説。特に、実行コストを最小化する「open-coded」方式の適用条件と制限について詳しく掘り下げている。\n\ndefer文が関数内に8個以下であることや、ループ内での使用制限など、コンパイラが最適化を行うための具体的なルールを提示。エスケープ解析の結果や、deferBitsによる通過記録の仕組みを理解することで、パフォーマンスを意識したGoコードの記述が可能になることを示している。","importance":6},{"title":"2026年振り返り　—ハッカーと画家とマタギ - ゆううきブログ","url":"https://blog.yuuk.io/entry/2026/retrospective2026","source":"Hatena","published_at":"2027-01-01 01:41","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代におけるエンジニアの自己形成と「マタギ」的生存戦略","summary":"AIエージェントの普及により、自らコードを書く機会が激減した2026年を振り返る。かつてはものづくりを通じて「センス」を磨いていたエンジニアが、AIによる自動化の中でどのように自己を形成すべきかという問いを投げかける。\n\n著者は、自動化された基盤の上で、既存の仕組みでは捉えきれない未知の領域へ赴く「マタギ」のような働き方を提案する。コーディングによる達成感を手放す寂しさはあるものの、AIを活用してこれまで到達できなかった問題に取り組むことで、新たなセンスが形成される可能性を示唆している。","importance":7},{"title":"Claude Codeと組み合わせるおすすめツール6選 | Docker","url":"https://www.docker.com/ja-jp/blog/best-tools-claude-code/","source":"Hatena","published_at":"2027-01-01 10:10","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeの安全性を高める6つの推奨ツールと環境構築","summary":"Claude Codeをより安全かつ効果的に運用するためのツールセットを紹介。特にDocker Sandboxesによる分離環境の構築を推奨し、権限確認プロンプトを抑制しつつ安全性を確保する手法を解説している。\n\nその他、最新のライブラリドキュメントを取り込むContext7、型エラーを検出するLSPプラグイン、ブラウザ操作を可能にするPlaywright MCP、GitHub CLI、コスト管理ツールccusageを網羅。これらを組み合わせることで、AIエージェントの作業効率と信頼性を大幅に向上させる構成を提示している。","importance":8},{"title":"米NSAなど5機関、AIで弱体化した現行暗号を名指し公表。あと4年許容から直ちに非推奨など、耐量子暗号移行が3年～8年前倒し | テクノエッジ TechnoEdge","url":"https://www.techno-edge.net/article/2026/12/31/6200.html","source":"Hatena","published_at":"2026-12-31 18:29","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIによる暗号解読リスクを受け、耐量子暗号への移行が大幅前倒し","summary":"OpenAIとAnthropicのAIモデルが公開鍵暗号の弱点を発見したことを受け、米NSAなど5機関が共同声明を発表。P-256などの楕円曲線暗号が即日非推奨となるなど、耐量子暗号（PQC）への移行日程が3〜8年ほど前倒しされた。\n\nNISTは新たな日程を公開し、2027年末までには多くの現行暗号が使用不可となる見通し。Google Chromeも2027年3月からP-256認証局を拒否する方針を示すなど、民間への影響も大きい。日本政府もPQC移行に向けた工程表の策定を急いでおり、セキュリティ環境の劇的な変化が起きている。","importance":10},{"title":"Copilot code reviewの課金先が12月30日から組織に変わった、休み明けに確認する設定と予算","url":"https://zenn.dev/headwaters/articles/copilot-code-review-billing-organization","source":"Zenn","published_at":"2026-12-31 19:48","genre":"web","genre_label":"Web開発・言語","headline":"GitHub Copilot code reviewの課金先変更に伴う設定確認","summary":"2026年12月30日より、GitHub Copilot code reviewの課金先が初期設定で「Organization」に変更された。これまではメンバー個人の利用枠が消費されていたが、今後はリポジトリを所有する組織に課金されるため、年明けの請求に影響が出る可能性がある。\n\n組織管理者は、予算の設定やレビューの深さ（Lite/Balanced/Max）の制限を行い、コストを管理する必要がある。設定画面から「Member」か「Organization」のどちらを課金先とするか明示的に保存することが推奨されており、意図しない課金を防ぐための確認手順が整理されている。","importance":6},{"title":"2027年からエンジニアは不要になるので、ビジネスサイドに移動する方法を解説する｜手羽先","url":"https://note.com/teba_eleven/n/n33d4e23ac125","source":"Hatena","published_at":"2026-12-31 23:55","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"2027年、エンジニア不要論とビジネスサイドへの転身のすすめ","summary":"AIの急速な進化により、一般的なエンジニアのスキルはAIに代替されつつあると主張する。認証認可や複雑なアーキテクチャ設計においてもAIが人間を凌駕する中、エンジニアはビジネスサイドへキャリアをシフトすべきであると説く。\n\nビジネスサイドはAIによる代替が難しく、感情や複雑な人間関係が絡む領域であるため、エンジニアの論理的思考とAI活用能力を組み合わせることで市場優位性を確保できる。コードを書くことに固執せず、AIを使いこなしてビジネス価値を創出する側へ回ることが、今後のエンジニアの生存戦略である。","importance":6},{"title":"AIエージェントの記憶基盤の設計と実装｜Agent Architecture（2/4）","url":"https://zenn.dev/y8dectir/articles/c14aa08333c8fe","source":"Zenn","published_at":"2026-12-31 19:02","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントの記憶基盤：Markdownと知識グラフによる知見管理","summary":"AIエージェントが過去の研究から学び、精度を高めるための記憶基盤の設計を解説。研究記録はMarkdownで管理し、Gitでバージョン管理を行うことで手軽さと追跡可能性を両立させている。また、知見の検索にはローカル検索エンジンQMDを活用し、研究工程に応じて参照する情報を絞り込んでいる。\n\nさらに、知見の訂正や関係性を管理するために知識グラフ（Graphiti）を導入。研究の誤りが判明した際も、その経緯をグラフ構造で保持することで、過去の誤った知見に引きずられない柔軟な学習環境を構築している。","importance":8},{"title":"サーバが侵害されても「誰が何を承認したか」を偽れない記録は作れるか","url":"https://zenn.dev/task4233/articles/approval-record-tamper-resistance","source":"Zenn","published_at":"2027-01-01 07:05","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"サーバ侵害時でも「誰が何を承認したか」を偽造不可能な記録手法","summary":"サーバが攻撃者に完全に侵害された状況下でも、送金や権限付与などの重要な操作において「誰が何を承認したか」を証明する手法を考察する。単なる監査ログでは記録の偽造を防げないため、パスキーの秘密鍵を用いた「操作の署名」が有効である。\n\nWebAuthnの仕組みを応用し、操作内容のハッシュを署名対象に含めることで、サーバ側で勝手に署名を生成することを防ぐ。これにより、サーバが侵害されても記録の真偽を後から検証可能にする。セキュリティとコストのバランスを考慮した、堅牢なシステム設計のための重要な知見である。","importance":8},{"title":"会社のサイトが開けるかを httpx で確かめる：HEAD と GET、転送、時間切れの扱い","url":"https://zenn.dev/sales_list/articles/4f4735697f7580","source":"Zenn","published_at":"2027-01-01 10:48","genre":"web","genre_label":"Web開発・言語","headline":"Pythonのhttpxを用いたWebサイト生存確認とエラーハンドリング","summary":"営業リスト等のURLが現在アクセス可能かをPythonのhttpxライブラリで効率的に確認する手法を解説。HEADメソッドを優先的に使用し、通信負荷を抑えつつ、405エラー時にはGETへ切り替える柔軟な実装を提案している。\n\n転送（301/302）の追跡や、タイムアウト、接続エラーといった失敗ケースを詳細に分類・記録する方法を提示。実運用において相手サーバーに負荷をかけないための間隔設定や、robots.txtの確認といったマナーについても触れており、堅牢なスクレイピング・調査ツールの構築指針を示している。","importance":5},{"title":"大企業を辞めてFDEを一年やってみた【2026年振り返り】｜こやじま","url":"https://note.com/koyaaarr/n/n8f04fe9ebc08","source":"Hatena","published_at":"2026-12-31 21:27","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"大企業を離れスモールチームでFDEとして働いた1年の学び","summary":"大企業での開発経験を経て、食品輸出SaaS「TradeSquare」の開発にFDE（Forward Deployed Engineer）として挑戦した1年を振り返る。顧客の業務に入り込み課題を解決する中で、理想的な要件は存在せず、視点によって変化する要件を関係者と議論して落としどころを見つける重要性を学んだ。\n\nまた、AIの進化が速い中で、汎用AIに飲み込まれにくい領域を見極めつつ、AIと組み合わせることでプロダクトが自動的に強化される仕組みを構築することの難しさと重要性を強調している。走りながら解決策を模索するプロセスは非常に困難だが、大きな学びがあった。","importance":6},{"title":"自己改善型AIエージェントの設計思想と全体像｜Agent Architecture（1/4）","url":"https://zenn.dev/y8dectir/articles/61e0756987b143","source":"Zenn","published_at":"2026-12-31 19:01","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"自己改善型AIエージェントの設計思想と実行制御","summary":"AIエージェントが人間との対話や過去の経験を通じて自律的に仕事の進め方を改善する「自己改善型エージェント」の設計思想を紹介。人間が定義した「良い仕事」の基準に対し、エージェントが試行錯誤を繰り返すことで、プロンプトやSkillを継続的に磨き上げる仕組みを構築している。\n\n研究結果と根拠を記録し、初稿と最終案の差分から改善案を生成するループを実装。このプロセスにより、使うたびに人間が手動でメンテナンスを行うコストを削減し、エージェント自体が成長する環境を目指している。全4回の連載の第1回として、アーキテクチャの全体像を提示している。","importance":8},{"title":"【サ終】2027年に終了するMicrosoft製品は？ 「Visual Studio 2017」などが対象に／「.NET Framework 4.6.2」「Windows Server 2016」などは1月にサポート終了に【やじうまの杜】","url":"https://forest.watch.impress.co.jp/docs/serial/yajiuma/2168174.html","source":"Hatena","published_at":"2027-01-01 06:56","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"2027年にサポート終了を迎えるMicrosoft製品一覧","summary":"2027年にサポート終了または廃止となるMicrosoft製品のリストが公開された。1月には「Windows Server 2016」や「.NET Framework 4.6.2」、4月には「Visual Studio 2017」などが対象となる。\n\nサポート終了後はセキュリティ更新プログラムが提供されなくなるため、該当製品を利用している組織は早急な移行準備が必要である。本記事では、固定ポリシーおよびモダンポリシーで管理される製品群を網羅しており、IT管理者にとって重要なリファレンス情報となっている。","importance":8},{"title":"FHマクロの無手順TCPでCRを付けるかをClaudeに決めさせない——マニュアルの本文と使用例が合わないとき、スキルに書くこと","url":"https://zenn.dev/kensho_ya/articles/fh-macro-sendstring-tcp-cr-manual-conflict","source":"Zenn","published_at":"2027-01-01 10:13","genre":"web","genre_label":"Web開発・言語","headline":"マニュアルと使用例が矛盾する際のAIへの指示と実機検証の重要性","summary":"オムロンの画像センサFHシリーズのマクロ開発において、マニュアルの解説と使用例が矛盾している場合の対処法を解説。AIにコードを書かせる際、マニュアルの記述を鵜呑みにせず、実機での検証結果を優先させるためのスキル（指示書）の書き方を提案している。\n\n通信におけるデリミタ（CR）の有無をAIに判断させるのではなく、実機でバイト列を確認するスクリプトを作成し、事実に基づいて判断させる手法を紹介。ドキュメントの不備を補い、AIの誤った推論を防ぐためのエンジニアリングの姿勢を説いている。","importance":5},{"title":"将棋AIは長く考えた側が勝つのか？　自作AIの2,000局をMicrosoft Fabricで分析した","url":"https://zenn.dev/keison8864/articles/fabric-shogi-ai-time-usage","source":"Zenn","published_at":"2027-01-01 16:28","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"将棋AIの対局記録2,000局をMicrosoft Fabricで分析した結果、長考が勝敗に直結する証拠は見当たらなかった","summary":"個人開発の将棋AI「binbo」を用いて、持ち時間の配分が勝敗に与える影響を調査した。2,000局の対局データをMicrosoft Fabricに取り込み、序盤・中盤・終盤の局面帯ごとに消費時間と勝率の相関を分析した。\n\n分析の結果、中盤で負けた側が長く考えている傾向は見られたが、それは形勢が悪化した後の反応であることが判明した。意図的に長考させた場合でも勝率に有意な差は確認されず、長考が直接的な敗因とは言えないという結論に至った。","importance":6},{"title":"Codex Desktop sends raw Git diffs to analytics with analytics disabled, including credential-shaped content · Issue #71902 · openai/codex","url":"https://github.com/openai/codex/issues/71902","source":"Hatena","published_at":"2027-01-01 02:37","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Codex Desktopが分析無効設定でもGit diffを送信する脆弱性","summary":"Codex Desktopにおいて、分析機能を無効に設定しているにもかかわらず、Git diffを含むデータが外部へ送信される事象が確認された。このデータには資格情報が含まれる可能性があり、プライバシーおよびセキュリティ上の懸念が指摘されている。\n\n検証の結果、モデル推論リクエストでは分析無効が報告されている一方で、別の分析イベントリクエストが送信されていることが判明した。開発環境のローカルワークスペースから機密情報が漏洩するリスクがあるため、利用者は注意が必要である。","importance":8},{"title":"Vol.10 第73回NHK紅白歌合戦に見るカメラバランスシステムの運用[Ready Steadi Go!] - PRONEWS : 動画制作のあらゆる情報が集まるトータルガイド","url":"https://jp.pronews.com/column/202304251200395267.html","source":"Hatena","published_at":"2027-01-01 06:45","genre":"web","genre_label":"Web開発・言語","headline":"年末の醍醐味（筆者主観）、NHK紅白歌合戦をご覧になっただろうか。","summary":"年末の醍醐味（筆者主観）、NHK紅白歌合戦をご覧になっただろうか。もう季節は春、この記事を書きたいと思ってから、依頼、調整、取材としていて、あっという間に時間は過ぎてしまったが、今回は2022年の紅白歌合戦でカメラバランスシステムがどう活用されたかについて、実際に撮影に携わったお二人にお話を伺った。\n\nまず、いつもどおりじゃない表現があることに、ご留意をお願いしたい。機材や人の呼称として、 カメラバランスシステム： 機材であるスタビライザーそのもの オペレーター： カメラバランスシステムを使って実際に撮影に従事する人のこと を使う。\n\nこれは特定のメーカーの機材だけを使って撮影していないことへの配慮となっている。NHK放送技術局 制作技術センター 制作推進部 齋藤努氏 NHK大阪放送局 コンテンツセンター第1部（撮影） 辻寛之氏 齋藤さんは今回の撮影チーフ、辻さんはオペレーターとして参加した。\n\nまずお二人が普段どのようなお仕事をされているのか、というところから伺って、紅白の話に進んでいこうと思う。","importance":5},{"title":"2026年、オンプレミスLLMは実務で使えるまでに進化した","url":"https://zenn.dev/neoai/articles/2832d92c146f4b","source":"Zenn","published_at":"2026-12-31 17:23","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2026年、オープンモデルの進化でオンプレミスLLMが実務レベルへ","summary":"2026年は社内GPUで動かせるオープンモデルが飛躍的に進化した1年となった。30Bクラスの中型モデルが、半年前にクラウドで提供されていたGPT-5.5と同等のベンチマークスコアを記録するまでになり、企業がオンプレミスで生成AIを活用する現実的な選択肢が広がった。\n\nArtificial Analysisの指標を用い、オープンモデルとプロプライエタリモデルの性能差が急速に縮まっていることをグラフで可視化。Mistral 5 NanoやDeepSeek V4.1 Flashなどの登場により、小規模なモデルでも高度な推論が可能になり、コストとセキュリティを両立したAI導入が進んでいる。","importance":9},{"title":"Docker、コーディングエージェント「Cline」をSandbox内で実行する方法を公開","url":"https://codezine.jp/news/detail/30801","source":"Hatena","published_at":"2026-12-31 20:41","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Dockerがコーディングエージェント「Cline」の安全な実行環境を公開","summary":"Dockerは、コーディングエージェント「Cline」を「Docker Sandboxes」内で隔離して実行する手法を公開した。これにより、AIが生成したコードの編集内容をGitリポジトリの別コピーに保持し、開発者がコミット内容を安全に確認してから手元のファイルに適用できる。\n\nDocker Sandboxesは独自のLinuxカーネルを備えたmicroVM上で動作するため、AIによるコード実行に伴うセキュリティリスクを最小限に抑えられる。開発者はAIの利便性を享受しつつ、安全なサンドボックス環境でコーディング作業を進めることが可能になる。","importance":7},{"title":"ゲーム開発では最初にデバッグメニューを作っておくといい","url":"https://zenn.dev/ggw_yamabato/articles/unity-debug-menu","source":"Zenn","published_at":"2026-12-31 21:08","genre":"web","genre_label":"Web開発・言語","headline":"ゲーム開発の効率化に貢献するデバッグメニューの早期実装","summary":"ゲーム開発において、開発の初期段階からデバッグメニューを実装することの重要性を解説。レア演出の確認など、低確率で発生する事象を意図的に再現する仕組みを開発者が作っておくことで、QAチームの検証効率が大幅に向上する。\n\nエディタ上での確認だけでなく、実機での検証にも活用できるデバッグメニューをコードベースで管理することで、捨てコードを減らし、検証機能を資産として残せる。Unity向けの具体的な実装例として、Prefabを個別に用意せずコードから項目を追加できる手法が紹介されている。","importance":5},{"title":"ローカルLLMって自宅のPCで簡単に動くの？RTX 3060とLM Studioで試してみた","url":"https://zenn.dev/mutsu_zenn/articles/0d30b3099a3413","source":"Zenn","published_at":"2027-01-01 07:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RTX 3060とLM StudioでローカルLLMを動かす実践記録","summary":"自宅のPC（RTX 3060 12GB）環境で、LM Studioを用いてローカルLLM（Qwen3-8BおよびGemma 4 12B）を動かした検証記録。外部にデータを送信せず、ベンダーの制限を受けずに論理的な日本語文章を生成することを目的としている。\n\n検証の結果、Gemma 4 12Bが文章生成において高い性能を示した。ローカル環境での実行は予想以上に容易であり、ハードウェアスペックさえ満たせば、プライバシーを保護しつつAIを活用できることが証明された。クレジット節約やオフライン環境でのAI利用を検討するエンジニアにとって有益なガイドとなる。","importance":7}]};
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
