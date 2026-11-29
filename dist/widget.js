// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-11-30 01:50:54 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"「面倒くさい」と思わせないDB踏み台を、Fargate + SSMで作った","url":"https://zenn.dev/oimo555/articles/fargate-ssm-db-bastion","source":"Zenn","published_at":"2026-11-29 22:36","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"FargateとSSMポートフォワーディングによる安全なDB踏み台構築","summary":"DBをプライベートサブネットに配置する際、安全かつ運用負荷の低い踏み台としてECS on FargateとSSMポートフォワーディングを採用した事例です。EC2と異なりOSパッチ管理が不要で、SSM経由の接続により外部へのポート開放も不要です。\n\n接続時にのみトンネルが生成され、CloudTrailにログが残るためセキュリティ面でも優れています。コスト面でも最小スペックのFargateを利用することでEC2と同等以下に抑えられ、保守性を最大化しつつ安全なDBアクセス環境を実現しています。","importance":9},{"title":"ソフトウェアファクトリーを構築する Mastra Factory を試してみた","url":"https://azukiazusa.dev/blog/mastra-factory-software-factory/","source":"Hatena","published_at":"2026-11-29 19:58","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Mastra Factoryによるソフトウェア開発ライフサイクルの自動化","summary":"Mastra Factoryは、GitHub IssueからPRマージまでをAIエージェントが自律的に進める「ソフトウェアファクトリー」を構築するためのオープンソースフレームワークです。開発者が対話的に指示を出すのではなく、継続的なプロセスとして開発をパイプライン化します。\n\nTypeScriptベースで設計されており、エージェントのセッション管理や状態管理をPostgreSQLで一元化します。開発プロセスを工場のラインのように自動化することで、人的判断が必要な要所を除き、効率的な開発サイクルを実現する次世代の開発手法です。","importance":9},{"title":"Supabase で競り下げと先着 1 人の購入を作り、10 台同時で確かめた","url":"https://zenn.dev/zennpay/articles/88c31963cfb509","source":"Zenn","published_at":"2026-11-29 23:17","genre":"web","genre_label":"Web開発・言語","headline":"Supabaseで競り下げ販売と先着購入を実装する際のDB設計と負荷対策","summary":"ハッカソンで開発した競り下げ販売アプリにおいて、Supabaseを活用した先着1名の購入処理とリアルタイム更新の実装事例です。値段計算をDBではなくクライアント側で行うことで負荷を軽減し、購入処理は条件付きUPDATEを1回発行するだけで排他制御を実現しました。\n\nまた、RLSによる時刻判定や、リアルタイム通知を「変更の合図」として利用し、データの一貫性を保つ設計を採用しています。DBの標準機能を最大限に活用することで、複雑なロック処理を避けつつ、高負荷な同時アクセスにも耐えうる堅牢なシステムを構築しています。","importance":7},{"title":"光が遅すぎて困るという話、星間通信でのタイムラグがわかりやすいが、半導体周りでも課題になる。 今主流のPC用CPUの周波数が5GHz、計算の間隔が0.2ナノ秒。この間に光は6cmしか進めないため、計算結果を置いておくメモリはこの空間内にないといけない。物理的に。→「そりゃそうだわ、深く考えてなかったけど」","url":"https://posfie.com/@kalofollow/p/A3KLKTQ","source":"Hatena","published_at":"2026-11-29 12:42","genre":"other","genre_label":"総合・その他IT","headline":"光速の壁とコンピュータアーキテクチャの物理的限界","summary":"光速の遅さが半導体やコンピュータの計算速度に与える物理的な制約について論じる。5GHzのCPUでは計算間隔が0.2ナノ秒であり、その間に光は6cmしか進めないため、メモリ配置や配線距離が性能のボトルネックとなる。\n\n量子コンピュータの研究背景や、光集積回路への期待など、現代の計算機科学が直面している物理的な限界と、それを克服するためのアーキテクチャ設計の難しさについて、技術的な視点から考察している。","importance":7},{"title":"MicroPythonとESP32で作るネットを通じてAC電源をON/OFFできるタイマー「水システム」","url":"https://zenn.dev/inufox/articles/e86046395ee40c","source":"Zenn","published_at":"2026-11-29 22:55","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ESP32とMicroPythonで構築する遠隔操作可能な自動水やりシステム","summary":"ESP32とMicroPythonを用い、家庭内LANや外出先からAC100V電源を制御して井戸ポンプを操作する自動水やりシステムを構築しました。リレーモジュールとWebサーバー機能を組み合わせることで、ブラウザからタイマー設定や手動操作が可能です。\n\n防水性を考慮したタッパーによる筐体設計や、外部アンテナによる通信安定化など、実用的なハードウェア実装の工夫が盛り込まれています。庭の自動化という具体的な課題に対し、安価なマイコンで柔軟な制御システムを実現する好例です。","importance":6},{"title":"米国で広がる「バックドアエコノミー」　AI時代、生身の人間に価値再び - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOGN040C10U6A101C2000000/","source":"Hatena","published_at":"2026-11-29 14:43","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代の採用活動：米国で広がる「バックドア」の価値","summary":"AIによる履歴書選考が普及する米国において、正面からの応募（フロントドア）ではなく、知人を通じた紹介（バックドア）による就職活動の重要性が増している現状を報じる。\n\nAIが効率的に人材をフィルタリングする一方で、人間関係や信頼に基づく「生身の人間」の価値が再評価されている。AI時代におけるキャリア形成において、ネットワークの構築がいかに重要であるかを示唆する内容である。","importance":6},{"title":"Has AI just cracked Internet encryption? Rumoured ‘bombshell’ stuns scientists","url":"https://www.nature.com/articles/d41586-026-03875-6","source":"Hatena","published_at":"2026-11-29 01:57","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIが暗号技術を破る可能性？RSA暗号への脅威と専門家の反応","summary":"AIが公開鍵暗号（RSA暗号など）を多項式時間で解読するアルゴリズムを発見したという噂が、科学者や数学者の間で波紋を呼んでいる。もし事実であれば、インターネット上の通信セキュリティが根底から覆る可能性がある。\n\n現時点では噂の域を出ないが、AIラボが「爆弾級」の発見をしているという情報が専門家から発信されており、数学界やセキュリティコミュニティに緊張が走っている。暗号解読の数学的難問がAIによって解決される可能性に対し、研究者たちは慎重ながらも警戒を強めている。","importance":10},{"title":"Xue：Zarr と STAC で作るブラウザ向けリアルタイム気象データスタック","url":"https://zenn.dev/ringsaturn/articles/fee646d0ed2f24","source":"Zenn","published_at":"2026-11-29 16:44","genre":"other","genre_label":"総合・その他IT","headline":"ZarrとSTACを活用したブラウザ向け気象データ可視化技術","summary":"気象予報・観測データをブラウザ上でリアルタイムに再生するプロジェクト「Xue」の技術的背景と最適化手法を解説する。従来のタイル画像方式では長時間の連続再生に限界があるため、Zarr v3フォーマットを採用した。\n\nuint8への量子化によるデータ圧縮と、再生時の読み込みパターンに最適化したチャンク分割（地図・時系列・カラムの3レイアウト）により、ブラウザ上での滑らかなアニメーションを実現。大規模な気象データを効率的に扱うためのデータスタック設計の知見がまとめられている。","importance":6},{"title":"LlamaIndexでPythonのRAGを作る｜最小構成の組み方","url":"https://zenn.dev/nyanchutech/articles/44103e27cf51f2","source":"Zenn","published_at":"2026-11-29 23:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"LlamaIndexを用いたRAG構築の最小構成と実装のポイント","summary":"LlamaIndexは、LLMと外部データを連携させるためのPythonフレームワークです。本記事では、ドキュメントの読み込みからインデックス作成、検索、回答生成までのRAGの基本フローを解説し、最小構成での実装コードを紹介しています。\n\n特に、パッケージ構成の理解や、モデル・チャンクサイズの明示的な設定、インデックスの永続化が重要です。また、素のPythonでRAGの骨格を再現することで、チャンク分割や検索精度の課題を理解し、実用的なRAG構築へのステップを学べます。","importance":8},{"title":"パンくずリストの設計方針の検討","url":"https://zenn.dev/tendenko/articles/fcc783a2083874","source":"Zenn","published_at":"2026-11-29 22:40","genre":"web","genre_label":"Web開発・言語","headline":"画面遷移ルートが複数ある場合のパンくずリスト設計方針","summary":"画面遷移ルートが複数存在するWebアプリにおいて、パンくずリストをどう設計すべきかを検討した結果、固定階層型と動的履歴型の使い分けを推奨しています。動的履歴型は実装コストとバグのリスクが高いため、原則として固定階層型を採用すべきです。\n\n固定階層型はURL構造に基づき、遷移履歴を保持しないことで実装を簡素化します。パンくずリストの役割を「階層の把握」に限定し、「戻る」操作は別のUIで解決する設計指針をとることで、運用コストを抑えつつユーザーの迷子感を防ぐバランスの良い解決策を提示しています。","importance":7},{"title":"Turn your Android phone into a pocket-sized PC with Dextop","url":"https://www.makeuseof.com/turn-your-android-phone-into-a-pocket-sized-pc-with-dextop/","source":"Hatena","published_at":"2026-11-29 22:40","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AndroidをポケットPC化するアプリ「Dextop」の活用と可能性","summary":"Android端末上でデスクトップ環境を構築できるオープンソースアプリ「Dextop」の紹介です。Samsung DeXとは異なり、スマホ単体の画面上でウィンドウのサイズ変更やマルチタスクが可能な仮想デスクトップ環境を提供します。\n\nShizuku等のシステムサービスを活用し、PC不要でブラウザやメモアプリを並べて表示できるため、スマホの生産性を大幅に向上させます。ワークスペースの保存やレイアウトのカスタマイズも可能で、モバイルデバイスをよりPCライクに活用したいユーザーにとって有用なツールです。","importance":6},{"title":"プロ漫画家はみんなとっくにAIを使っている？「プロ漫画家だけど使ってないです」「紙原稿の人もいるし」 - posfie","url":"https://posfie.com/@s1yu/p/su8s3eg","source":"Hatena","published_at":"2026-11-29 02:52","genre":"other","genre_label":"総合・その他IT","headline":"「プロ漫画家はみんなAIを使っている」という言説への現場からの反論","summary":"SNS上で拡散された「プロの漫画家はみんなとっくにAIを使っている」という主張に対し、現役の漫画家たちが一斉に反論した件についてのまとめ。権利関係の懸念やアナログ作画へのこだわりから、AIを一切使用していない作家が多数存在することが明らかになった。\n\n「みんな使っている」という表現は、一部の観測範囲のみを指した誇張であり、デジタル移行していないアナログ作家も依然として多い。技術の普及を妄信するあまり、現場の多様な実態を無視した言説に対する、当事者たちによる事実確認と反論の動きである。","importance":3},{"title":"持続可能なコミュニティとはなにか","url":"https://speakerdeck.com/yosuke_furukawa/jizoku-kanouna-komyuniti-toha-nanika","source":"Hatena","published_at":"2026-11-29 17:32","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"コミュニティの持続可能性を考える：カンファレンス運営の教訓","summary":"YAPC 2026での発表を基に、プログラミング言語や開発を目的としたコミュニティの持続可能性について考察する。コミュニティの重心となるカンファレンスは、運営者の病気やボランティアの限界により、意外なほど脆弱であるという現実がある。\n\nJSConf JPの運営経験を例に、カンファレンスが終了する要因や、長く続けるための難しさを解説。コミュニティを維持するためには、単なるイベント開催だけでなく、その集団が大切にする価値観や国際性をどう継承していくかが重要であると説いている。","importance":5},{"title":"IPアドレスが変わっても通信制御は維持できる？AWS Network FirewallのContext-aware Rulesを検証する","url":"https://zenn.dev/takuyousou/articles/aws-network-firewall-context-aware-rules","source":"Zenn","published_at":"2026-11-30 00:21","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWS Network FirewallのContext-aware RulesでIP依存の通信制御を効率化","summary":"AWS Network Firewallに追加されたContext-aware Rulesは、IPアドレスではなくSecurity GroupなどのAWSリソースを条件に通信を制御できる機能です。これにより、EC2の再作成やAuto ScalingでIPアドレスが頻繁に変更される環境でも、ルールを書き換えることなく一貫したセキュリティポリシーを維持できます。\n\n検証では、Transit GatewayにアタッチされたNetwork Firewallを用い、Security Groupの関連付けに基づく通信制御がIP変更後も正しく機能することを確認しました。IPベースのルール管理から脱却し、リソースのライフサイクルに依存しない柔軟なネットワーク制御を実現するための重要なアップデートです。","importance":8},{"title":"AI に Cisco Modeling Labs を自律操作させ、ネットワーク障害の原因究明・問題解決を行う仕組み","url":"https://zenn.dev/moko_nw/articles/ai-cml-network-troubleshooting","source":"Zenn","published_at":"2026-11-29 10:57","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントによるCisco Modeling Labsの自律的な障害切り分けと復旧基盤","summary":"Cisco Modeling Labs (CML) 2.10を活用し、AIエージェントがネットワーク障害の観測から設定変更、復旧までを自律的に行う仕組みの設計論。AIに直接ラボを操作させるのではなく、実行制御層とMCP中継サーバを介することで、再現性と安全性を担保するアーキテクチャを採用している。\n\nAIには「起動済みラボの調査と設定変更」のみを許可し、トポロジ構築やラボ破棄などのライフサイクル管理はオーケストレーターが担う。これにより、AIの暴走を防ぎつつ、実務に近いトラブルシューティングを安全に検証できる環境を実現している。","importance":9},{"title":"JR新宿・秋葉原駅、山手線の発車メロディが「ヨドバシカメラの歌」に","url":"https://www.watch.impress.co.jp/docs/news/2160222.html","source":"Hatena","published_at":"2026-11-29 10:44","genre":"other","genre_label":"総合・その他IT","headline":"JR新宿・秋葉原駅の山手線ホーム発車メロディがヨドバシカメラの歌に変更","summary":"JR東日本は、新宿駅と秋葉原駅の山手線ホームにおける発車メロディを、ヨドバシカメラのCMソングに変更した。新宿駅ではホーム駅名標にも「ヨドバシカメラ 新宿西口駅前」の表記が追加される。\n\nこの施策は、両駅がヨドバシカメラにとって重要な拠点であることから、地域活性化と利用客への親しみやすさを目的としている。池袋駅でビックカメラのテーマソングが採用されている例と同様に、駅と周辺店舗の連携を強化する動きである。","importance":2},{"title":"複数サービス構成でのフィーチャーフラグ導入設計","url":"https://zenn.dev/yasuakiomokawa/articles/14b996f741648f","source":"Zenn","published_at":"2026-11-29 16:03","genre":"web","genre_label":"Web開発・言語","headline":"複数サービス構成におけるフィーチャーフラグの導入設計","summary":"Cloudflare Workers上で動作する複数サービス構成において、フィーチャーフラグを導入・管理するための設計指針を解説する。星取表を用いた意思決定プロセスと、保守性を高めるための4つの原則を提示する。\n\nIaCでの定義、評価ロジックの集約、失敗時のデフォルト値設定など、運用負荷を下げつつ安全に機能を切り替えるための具体的な実装パターンを紹介。特に、外部SaaSと自前実装のバランスや、型安全性を考慮した設計が重要であると説いている。","importance":6},{"title":"rustyfiles: a file manager for Windows and macOS that never freezes","url":"https://rustyfiles.com/","source":"Hatena","published_at":"2026-11-29 14:29","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"RustでGPU描画を実現した高速ファイルマネージャ「rustyfiles」","summary":"WindowsおよびmacOS向けに開発された、Rust製かつGPU描画を採用したオープンソースのファイルマネージャ「rustyfiles」を紹介する。\n\n10万個のファイルを含むフォルダを0.2秒以下で開くという圧倒的なパフォーマンスを実現。タブ機能、デュアルペイン、アーカイブのフォルダ展開、インスタントプレビューなど、日常的なファイル操作を快適にするための機能が盛り込まれている。","importance":5},{"title":"AWS Emulator でデータ基盤のテストはどこまでできる？分析系7サービスを160項目で試してみた！","url":"https://zenn.dev/oza_ryo/articles/aws-emulator-analytics-map","source":"Zenn","published_at":"2026-11-29 20:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWS Emulatorを活用した分析系サービスのテスト精度検証","summary":"AWS Emulatorを用いて、KinesisやAthenaなど分析系7サービス・160項目を対象に、本物のAWS環境との挙動差を検証しました。取り込み系は概ね本物に近い挙動を示す一方、AthenaやRedshiftのSQL実行エンジン（SQLite）による結果の差異や、スロットリング挙動の違いが確認されました。\n\nIAMポリシーの評価など一部制限はあるものの、コード変更なしでテストを高速化できる点は強力です。エミュレータの特性を理解し、テストの自動化に活用するための実践的なガイドラインを提供しています。","importance":8},{"title":"ルールを増やすな、検証を自動化しろ","url":"https://zenn.dev/karamage/articles/506ee10c5fdc59","source":"Hatena","published_at":"2026-11-29 08:03","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIの暴走を防ぐにはルール追加ではなく検証の自動化が不可欠","summary":"AIエージェントへの指示書（CLAUDE.md等）に禁止事項を書き足すだけでは、コンテキストの増大によりAIがルールを無視する問題が発生する。これに対し、貼り紙のような「お願い」ではなく、lintや型チェック、テストといった「決定論的な仕組み」で物理的に制限をかける重要性を説く。\n\nSpaceXの事例を引用し、エージェントがミスを繰り返すたびにルールを増やすのではなく、自動検証の仕組みを構築すべきと主張。AIの出力が増大しても品質を維持するためには、自然言語の指示よりも機械的な制約（ハーネス）を優先する「逆さまの信頼ピラミッド」の考え方が有効である。","importance":9},{"title":"すべてのものはパッチである / YAPC::Tokyo2026","url":"https://speakerdeck.com/fujiwara3/yapc-tokyo2026","source":"Hatena","published_at":"2026-11-29 09:53","genre":"web","genre_label":"Web開発・言語","headline":"YAPC::Tokyo 2026基調講演：デプロイツールから見る「すべてはパッチである」","summary":"YAPC::Tokyo 2026の基調講演において、藤原俊一郎氏が「すべてはパッチである」をテーマに登壇。自身の開発したecspressoやlambrollといったデプロイツールが、多くの類似ツールを生み出すモデルとなっている現状を振り返った。\n\n特定のフレームワークに依存せずとも、似た設計思想のツールがコミュニティで自発的に作られている状況を分析。AIによるコード生成が普及する中で、優れたツールや設計が「パッチ」のように広がり、開発エコシステムを形成していく様子が語られた。","importance":6},{"title":"会社のエアコンを会議室のOutlookと連動して、M5Stackで自動運転しようとしている話","url":"https://zenn.dev/dokusy/articles/0c12156dfc1eba","source":"Zenn","published_at":"2026-11-29 10:43","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"M5StackとLoRaを活用した会議室エアコンのOutlook予約連動自動制御","summary":"会議室のOutlook予約状況と連動し、エアコンを自動制御する仕組みをM5Stackで構築するプロジェクト。赤外線リモコン信号をマイコンで記録・再生する方式を採用し、親機と子機間の通信には長距離通信が可能なLoRa無線を採用している。\n\n当初はMicroPythonを検討したが、赤外線受信の安定性を考慮しC++（Arduinoフレームワーク）を採用。OutlookのFreeBusy情報をPythonアプリで取得し、会議室の空き状況に応じてエアコンを操作する。ハードウェアの制御とクラウド連携を組み合わせた、実用的な個人開発事例である。","importance":5},{"title":"【AI に脆弱性を調べさせる前に決めておく】6つの仕組みで回す脆弱性調査と依存更新","url":"https://zenn.dev/shiro_kuma_san/articles/bdd671047f3714","source":"Zenn","published_at":"2026-11-29 15:17","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIによる脆弱性調査を効率化する6つの運用仕組み","summary":"Claude Securityを活用した脆弱性調査と依存パッケージ更新を、単発ではなく定期的な仕組みとしてチームに定着させるための手法を解説する。\n\n「AIに何を探させるか」よりも「人がどの言葉で判断するか」を定義する重要性を説き、ディレクトリ単位での調査範囲の分割、観点別のスキャン実行、トークン消費の管理など、実戦的な6つの仕組みを提示。チームで安全かつ効率的にAIセキュリティツールを運用するための具体的なノウハウがまとめられている。","importance":8},{"title":"AIエージェントの受入テストは何回必要か ― pass@k・pass^kとケース設計","url":"https://zenn.dev/agent_dev_field/articles/7eab583cfbca9d","source":"Zenn","published_at":"2026-11-29 23:50","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントの受入テストにおける試行回数と評価指標の設計指針","summary":"AIエージェントの受入テストにおいて、失敗率の見積もりとテスト回数の設計は重要です。同じケースを繰り返す「pass^k（全回成功）」と、少なくとも1回成功する「pass@k」の使い分けや、平均成功率に依存しないケースごとの評価が求められます。\n\n結論として、失敗が許されない項目は確率論ではなくシステム的な制約で防ぐべきであり、確率で評価する項目は失敗確率から試行回数を逆算します。また、前回の処理結果が残る環境でのテストでは、冪等性の確認など、状態を考慮したテスト設計が不可欠です。","importance":7},{"title":"VS CodeのDev Container環境では拡張機能: Kiro for VS Codeが使えなかった話","url":"https://zenn.dev/smori/articles/vscode-dev-container-kiro-extension-unsupported","source":"Zenn","published_at":"2026-11-29 18:44","genre":"web","genre_label":"Web開発・言語","headline":"VS Code Dev Container環境で拡張機能が動作しない原因と対策","summary":"VS CodeのDev Container環境において、特定の拡張機能「Kiro for VS Code」が動作しない問題の調査記録です。原因は、当該拡張機能がリモート環境での動作をサポートしておらず、ローカルのデスクトップウィンドウでのみ動作する設計であることでした。\n\n拡張機能の起動モード判定処理を解析し、リモート環境では機能が制限されることを特定しました。Dev Container環境で同様の機能を利用したい場合は、IDE本体の利用やCLIツールの活用といった代替手段が必要となります。","importance":5},{"title":"一億総“標的”時代　Googleアカウントを「高度な保護」で死守する","url":"https://www.watch.impress.co.jp/docs/topic/2158618.html","source":"Hatena","published_at":"2026-11-29 11:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Googleアカウントをフィッシングから守る「高度な保護機能プログラム」の活用","summary":"AIを悪用した巧妙なフィッシング攻撃が増加する中、Googleアカウントを保護するための「高度な保護機能プログラム」の導入を推奨する記事。パスキーやセキュリティキーによる認証を必須化することで、パスワードやワンタイムパスワードを盗み取る攻撃を無効化できる。\n\n本プログラムは、ログイン認証の強化に加え、Chromeでの実行ファイルダウンロード制限や、Android 16以降での盗難・紛失対策、安全でないネットワーク接続の制限など、OSレベルでの保護も強化される。ジャーナリストや企業幹部向けとされるが、誰でも利用可能であり、アカウント死守のための強力な手段となる。","importance":8},{"title":"--allowedTools Read だけでは Bash を止められなかった：claude -p の道具を絞るフラグは --tools","url":"https://zenn.dev/usagit/articles/94fb79c404dfe6","source":"Zenn","published_at":"2026-11-29 21:11","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeのツール制限における--toolsと--allowedToolsの正しい使い分け","summary":"Claude CodeのCLIにおいて、モデルが使用できる道具を制限する際は--toolsフラグを使用する必要があります。--allowedToolsは「確認なしで実行可能な道具」を指定するものであり、道具そのものを絞り込む機能ではないため注意が必要です。\n\nまた、信頼できないディレクトリでは設定ファイルによる許可が無視される仕様があるため、CLIフラグで明示的に渡すことが推奨されます。エージェント基盤開発における実測に基づいた、安全なツール制御のための重要な知見です。","importance":7},{"title":"GitHub - benoitpetit/xsh: Twitter/X CLI without API keys. xsh is a command-line interface for Twitter/X that works with cookie-based authentication. No developer account, no API keys, no rate limit headaches. Just log in with your browser and go.","url":"https://github.com/benoitpetit/xsh","source":"Hatena","published_at":"2026-11-29 08:16","genre":"web","genre_label":"Web開発・言語","headline":"APIキー不要でTwitter/XをCLI操作できる「xsh」の紹介","summary":"ブラウザのクッキーを利用してTwitter/XをCLIから操作できるツール「xsh」の紹介。開発者アカウントやAPIキーを必要とせず、レート制限の制約も受けにくい設計となっている。\n\nGo言語で書かれており、ツイート、DM、リスト管理、メディアダウンロードなど幅広い操作に対応。JSONやYAMLでの出力も可能なため、スクリプトやAIエージェントとの連携にも適している。認証情報の抽出や自動アップデート機能も備えており、XのAPI制限に悩むユーザーにとって実用的な代替手段となる。","importance":5},{"title":"HTTPの更なる高速化を支える新しい輻輳制御技術","url":"https://speakerdeck.com/kazuho/http-no-saranaru-kousokuka-o-sasaeru-atarashii-fukusou-seigyo-gijutsu","source":"Hatena","published_at":"2026-11-29 15:38","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"HTTPの更なる高速化を支える新しい輻輳制御技術の動向","summary":"HTTPサーバ「H2O」の主開発者による、HTTP/3およびQUICにおける遅延削減と輻輳制御に関する解説。接続確立のRT（ラウンドトリップ）削減によりTTFBは最小化されたが、TTLBを左右するスロースタートフェーズの最適化が次の課題である。\n\nHTTPプロトコルの標準化に携わる専門家の視点から、現在のWeb通信におけるボトルネックと、それを解消するための最新の輻輳制御技術の重要性について論じている。","importance":7},{"title":"AnythingLLM 実践：RAG 精度を高めるワークスペース設計とチューニング","url":"https://zenn.dev/flosslabs/articles/anythingllm-usage","source":"Zenn","published_at":"2026-11-29 17:24","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AnythingLLMでRAG精度を高めるワークスペース設計と運用","summary":"AnythingLLMを用いたRAG環境において、ドキュメントを登録しても回答精度が上がらないという課題に対し、RAGの仕組みに基づいた設計とチューニング手法を解説する。\n\nRAGは「検索の延長」であり、ドキュメントのベクトル化と検索精度が重要であると強調。チャット添付とワークスペース登録の使い分け、チャンク分割やEmbeddingモデルの選定、検索パラメータの調整など、実務で精度を向上させるための具体的なワークフローと設計指針を整理している。","importance":8},{"title":"Lean と TLA+ の再調査: 形式手法はソフトウェア開発にどう役立ちそうか","url":"https://zenn.dev/shoyataguchi/articles/a5f99862f29e7f","source":"Zenn","published_at":"2026-11-29 01:51","genre":"web","genre_label":"Web開発・言語","headline":"最近、X で Lean や TLA+ を使ってソフトウェアのバグを見つけた、という投稿をよく見かけるようになりました。","summary":"最近、X で Lean や TLA+ を使ってソフトウェアのバグを見つけた、という投稿をよく見かけるようになりました。私の形式手法に関する知識は、正直かなり心もとないものです。\n\n学生時代に、Prolog を書く機会があり、その流れで Coq（今は Rocq という名前に変わったそうです）の存在を知ってチュートリアルをやったくらいです。とはいえ、中身はほとんど覚えていません。\n\n社会人 2 年目くらいには、Amazon が分散システムの設計に TLA+ を活用しているという有名な論文（ How Amazon Web Services Uses Formal Methods ）を読んで本も手に取ったのですが、当時の結論は「普段のソフトウェア開発で使える領域はかなり限定的だな」というものでした。\n\nそこで調べるのをやめてしまいました。ところが最近の事例を眺めているうちに、ふと思ったことがあります。\n\nいま取り組んでいるような業務フローの改善でも、設計段階で考慮漏れや仕様の穴を見つけ出すのに使えるのではないか、と。","importance":5},{"title":"CloudRunの前にCloudflareを置くなら、LBはグローバルかリージョンか。8万回測ってみた","url":"https://zenn.dev/malt03/articles/159a49382c10f8","source":"Zenn","published_at":"2026-11-29 05:05","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Cloud Run前段のCloudflare構成：LBはグローバルかリージョンか8万回計測","summary":"Cloud Runの前段にCloudflareを配置する際、GCP側のロードバランサー（LB）をグローバル構成にするかリージョン構成にするかを比較検証した結果。合計8万リクエストの計測により、レイテンシの傾向を分析した。\n\n結果として、Cloudflareを挟む場合はリージョンLBの方がレイテンシが小さい傾向が見られた。これは、CloudflareのエッジからGCPのリージョンへ直接通信する方が、グローバルLBを経由するよりも効率的である可能性を示唆している。特定の条件下での計測ではあるが、インフラ構成の意思決定における重要なデータを提供している。","importance":7},{"title":"Kiroと Lambda MicroVMs で Software Factory を作る（実践編）：IssueからPRまで任せる","url":"https://zenn.dev/aws_japan/articles/kiro-factory-manual-first-try","source":"Zenn","published_at":"2026-11-29 10:20","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"KiroとLambda MicroVMsを用いた自律型Software Factoryの実践的構築","summary":"GitHubのIssueからプルリクエスト作成までを自動化する「Software Factory」の構築実践編。Kiro CLIとAWS Lambda MicroVMsを組み合わせ、タスクボード上のアイテムを人が介在せずにリリースまで進める仕組みを解説している。\n\nワーカーごとに権限を絞った一時認証情報を使用し、実行のたびに使い捨てのMicroVMを起動することでセキュリティを確保。バグ報告から19分でレビュー可能なPRが作成されるなど、エージェントによる開発効率化の可能性を示している。設計の承認やレビューなど、重要な判断のみを人間が行うワークフローが特徴である。","importance":8},{"title":"WixStudioTwoでコードを使う Step 2 「Data Source」を使う","url":"https://zenn.dev/niibori/articles/wixstudiotwo-code-beginner-0002","source":"Zenn","published_at":"2026-11-29 17:18","genre":"web","genre_label":"Web開発・言語","headline":"WixStudioTwoでData Sourceを活用した状態管理の実装","summary":"WixStudioTwoにおいて、ReactのContextとProviderの仕組みを利用した「Data Source」による状態管理の手法を解説する。Data Sourceは、ページ内の情報や状態を管理し、複数のコンポーネント間で共有するために不可欠な機能である。\n\n具体的な実装手順として、カスタムコードによるData Sourceの生成、ContextとProviderの定義、エディタ上での要素への接続方法をステップバイステップで紹介。これにより、ユーザー操作に応じた動的なUIギミックを効率的に構築する方法を提示している。","importance":4},{"title":"DatadogのAWS IntegrationとForwarderのセットアップを2つの進め方で比べてみた","url":"https://zenn.dev/ryomiyake/articles/datadog-forwarder-setup-patterns","source":"Zenn","published_at":"2026-11-29 17:45","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Datadog AWS IntegrationとForwarderのセットアップ手法比較","summary":"DatadogへのAWSログ転送に必要なForwarderのセットアップについて、組織の役割分担に応じた2つの進め方を比較検証しました。CloudFormationによる一括設定と、手動による段階的な設定のメリット・デメリットを整理しています。\n\nForwarderのARN登録は中央組織が手動で行う必要があるなど、実運用上の注意点を明確化しました。AWS Integration設定済み環境への追加手順も含め、組織の権限分離に適したセットアップ方法を選択するための実践的なガイドです。","importance":6},{"title":"Kiroと Lambda MicroVMs で Software Factory を作る（準備編）：AWSへのデプロイ","url":"https://zenn.dev/aws_japan/articles/kiro-factory-manual-aws-setup","source":"Zenn","published_at":"2026-11-29 10:20","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"KiroとLambda MicroVMsを用いた自律型Software FactoryのAWSデプロイ準備","summary":"エージェントによるコード生成速度に人のレビューが追いつかない課題を解決するため、判断が必要な箇所のみを人間が担う「Software Factory」の構築準備編。Kiro CLIとAWS Lambda MicroVMsを活用し、スケジュール実行でタスクを自動処理する環境を構築する。\n\n本記事では、GitHub Appの作成からCDKを用いたAWSへのデプロイ、疎通確認までの手順を解説。ワーカーが実行するプロンプトをrenderして確認する手法や、セキュリティを考慮した一時的な実行環境の設計思想が示されており、自律型開発環境の構築を目指すエンジニアにとってのガイドとなる。","importance":8},{"title":"アングラ・自由・非検閲プライバシー関連や情報収集のリンク・メモ集｜モロホスト厨","url":"https://note.com/molohostchu/n/n009e357ba1fa","source":"Hatena","published_at":"2026-11-29 00:06","genre":"web","genre_label":"Web開発・言語","headline":"※有料のものに関してはエアプなので注意 アングラサイト・コミュニティや非規制サイト同士でも、まったく異なる目的や考えで行動している。","summary":"※有料のものに関してはエアプなので注意 ※随時更新、編集 野獣ノート(ヤジュヤジュ動画関連サービス、無検閲note)版： https://beast-note.yajuvideo.st/text_contents/236245cf-260c-45d8-adcd-b0d501d75535 アングラサイト・コミュニティや非規制サイト同士でも、まったく異なる目的や考えで行動している。\n\nそのためブラックなものからクリーンなもので玉石混合である。ただ併用することはかなり多い、度合いや思想は違えど自由やプライバシーといった目的は共通しているし アングラ情報の収集に関するメモ 割れや防弾鯖の情報は英語で検索するとヒットしやすい。\n\n割れや防弾鯖の情報は英語で検索するとヒットしやすい。検索エンジンで検索すると検閲があったりヒットしにくかったりするので、ブログやフォーラム等のサイト内を使ったほうがいい。\n\nRSSを活用するといいかも。検索エンジンはgoogleだけでなくduckduckgoやyandexを活用すると良さそう。","importance":5},{"title":"ECS on EC2は管理が面倒なだけだと思っていた：レガシーアプリをリプラットフォームして見えた使い道","url":"https://zenn.dev/yoss_k3/articles/138243d2bea924","source":"Zenn","published_at":"2026-11-29 12:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"レガシーアプリ移行におけるECS on EC2の再評価","summary":"サーバーレスのFargateが主流の現在において、あえてECS on EC2を選択すべきケースを解説する。ホスト名固定が必須のライセンス認証を持つレガシーアプリをコンテナ化する際、Fargateでは解決できない課題がある。\n\nネットワークモード（bridgeモード）の活用によりホスト名を固定できるECS on EC2の利点を挙げ、運用の手間だけでなくアプリの前提条件に基づいた構成選択の重要性を説いている。サーバーレスが常に正解ではないという実務的な知見である。","importance":6},{"title":"AI VTuberはいつ話し始めるか？ コメント受信から第一声までの設計と実測","url":"https://zenn.dev/north_to_now/articles/ray-comment-to-first-voice","source":"Zenn","published_at":"2026-11-29 19:37","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI VTuberの応答速度改善：コメント受信から第一声までの設計と実測","summary":"AI VTuberの自然な会話体験を目指し、コメント受信から第一声までの応答時間を2秒未満に短縮する取り組みです。実配信での計測により、中央値1.61秒という目標を達成しました。\n\n応答時間の約6割を占めるLLMの生成待ち時間を短縮するため、音声合成の開始タイミングを最適化する手法が有効です。全文の完成を待たずに冒頭部分から音声合成を開始することで、体感的なレスポンスを大幅に向上させています。","importance":7},{"title":"リファクタリング再入門 - AI時代の価値考察","url":"https://speakerdeck.com/nagise/2026-jjug-ccc-fall","source":"Hatena","published_at":"2026-11-28 14:40","genre":"web","genre_label":"Web開発・言語","headline":"JJUG CCC 2026 Fall, Room A&B 13:15 - 14:00 セッション資料","summary":"JJUG CCC 2026 Fall, Room A&B 13:15 - 14:00 セッション資料 Annual Pro sale · Save $30 Have presentations of your own? Share with private links, password protection, and more control over your work. リファクタリング再入門 ―AI時代の価値考察 ― 2026.11.28 JJUG CCC Fall 株式会社クレディセゾン エンタープライズ開発センター なぎせゆうき @nagise CONFIDENTIAL © 2024 CREDIT SAISON CO., LTD.","importance":5},{"title":"再起動と異常終了からは人の手なしで戻す。固まったときは戻らなかった","url":"https://zenn.dev/propagandist/articles/0031-headless-session-recovery","source":"Zenn","published_at":"2026-11-29 11:34","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"常時稼働AIエージェントホストの自動復旧設計","summary":"AIコーディングエージェントを動かすLinux環境において、再起動や異常終了から人の手を借りずに自動復旧させるためのsystemd設計を解説する。\n\n再起動、異常終了、メモリ暴走、フリーズという4つの停止パターンに対し、systemdのユニット管理やoomdを活用した復旧手法を整理。特に実機でのフリーズ対策として、メモリ上限設定やセッション単位の分離など、常時稼働を維持するための具体的な運用ノウハウを提示している。","importance":6},{"title":"AI にデータを丸ごと読ませてない？","url":"https://zenn.dev/motimotinotch/articles/afa2b7300c7680","source":"Zenn","published_at":"2026-11-29 19:32","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントのコンテキスト管理：Just-in-Timeなデータ読み込み手法","summary":"AIエージェントに大量のデータを丸ごと読ませるのではなく、必要な時に必要な分だけ読み込む「Just-in-Time（JIT）」なコンテキスト管理手法の提案です。目次やタグ付けされたメタデータから必要な情報のみを特定し、ツール経由で詳細を取得します。\n\nこれにより、AIの判断精度が向上し、トークン消費も最適化されます。特に「選ぶ」という判断をコード側に移すことで、AIの迷いや取り違えを防ぎ、一貫した結果を得ることが可能になります。","importance":7},{"title":"Has AI just cracked Internet encryption? Rumoured ‘bombshell’ stuns scientists","url":"https://www.nature.com/articles/d41586-026-03875-6?utm_source=x&utm_medium=social&utm_campaign=nature&linkId=64515430","source":"Hatena","published_at":"2026-11-28 12:40","genre":"web","genre_label":"Web開発・言語","headline":"Thank you for visiting nature.com.","summary":"Thank you for visiting nature.com.You are using a browser version with limited support for CSS.\n\nTo obtain the best experience, we recommend you use a more up to date browser (or turn off compatibility mode in Internet Explorer).\n\nAI-generated algorithms could be about to break public-key cryptography, the technology central to commerce, banking and privacy.","importance":5},{"title":"Proxmox内で802.1Xの検証を完結させよう (CML/Windows VM)","url":"https://zenn.dev/5x4x7/articles/d02753e9a6974d","source":"Zenn","published_at":"2026-11-29 11:14","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Proxmox環境でCMLとWindows VMを使い802.1X検証を完結させる手法","summary":"Proxmox上でCisco Modeling Labs (CML) とWindows VMを構築し、802.1X認証の検証環境を完結させるための技術解説。EAPoL通信に必要な予約済みMACアドレスの転送制限を回避するため、Open vSwitchやLinux Bridgeの設定変更が必要となる。\n\n具体的には、OVSのforward-bpdu設定やLinux Bridgeのgroup_fwd_mask調整、CML側の外部コネクタ設定を行う。設定の永続化にはsystemdを用いた自動投入スクリプトを活用する手法が紹介されており、無線環境を構築せずともProxmox内で高度なネットワーク検証が可能になる。","importance":6},{"title":"[LLMの仕組みから理解する] Strands Decider はどう動いているのか","url":"https://zenn.dev/aws_japan/articles/strands-decider-how-it-works","source":"Zenn","published_at":"2026-11-29 16:14","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"LLMの決定モデル「Strands Decider」の仕組みを解剖する","summary":"AWSが公開したエージェント向け決定モデル「Strands Decider」の内部構造を、Qwen3.5-2B-Baseを例に解説する。本モデルは、文章と選択肢から判断確率を算出する「System One」的な役割を担う。\n\nトークナイザーによる数値化、埋め込み（Embedding）、Transformerブロックによる文脈処理、そして最終層のLM Headによる確率算出というLLMの基本フローを順に追うことで、なぜこのモデルがエージェントの小さな判断を効率的に行えるのかを技術的に解明している。","importance":7},{"title":"Amazon CloudFrontで固定IPあるいは証明書を持つユーザーのみのアクセスを許可する構成","url":"https://zenn.dev/aws_japan/articles/cloudfront-mtls-ip-or-cert","source":"Zenn","published_at":"2026-11-28 11:37","genre":"web","genre_label":"Web開発・言語","headline":"社内向けや取引先向けの Web アプリケーションを、セキュリティグループの IP 許可リストで守っていることは多いと思います。","summary":"社内向けや取引先向けの Web アプリケーションを、セキュリティグループの IP 許可リストで守っていることは多いと思います。ところが、在宅勤務や外出先の利用者のように送信元の IP を固定できない人が増えると、IP 制限だけでは運用がしんどくなります。\n\nそこで、登録済みの IP からの接続か、クライアント証明書を持っているかのいずれかの条件で通信を許可するという要件を考えます。クライアントにも証明書を出させて検証する TLS を mTLS（相互 TLS）と呼び、Amazon CloudFront では利用者と CloudFront の間の mTLS を viewer mTLS として使えます。\n\nviewer mTLS では、信頼する CA の証明書をトラストストアに登録しておき、クライアント証明書をそれで検証します。その Optional モードは、検証を通る有効な証明書の接続を通し、検証を通らない証明書の接続を拒否し、証明書を出さない接続も受け付けます [1] 。","importance":5},{"title":"Apple container で docker compose を動かす（DNS 名と SSH で簡単になった）","url":"https://zenn.dev/7kaji/articles/a9e056ced5f0c1","source":"Hatena","published_at":"2026-11-29 11:45","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Apple container環境でのDocker Compose運用が容易に","summary":"Appleのcontainer環境において、Docker Composeを動かすための最新手順を解説する。以前はカーネル差し替えや自作スクリプトが必要だったが、現在はDNS名（.machine）の利用やSSH接続により大幅に簡略化された。\n\ncontainer本体にはCompose機能は実装されない方針だが、machine内で本物のDockerを動かす構成が最も確実であると結論づけている。最新のカーネル設定やDocker公式リポジトリの活用により、安定した開発環境を構築する方法を提示している。","importance":5},{"title":"Bedrock Knowledge BasesでRAG構築！ダミーデータで検索を試してみた","url":"https://zenn.dev/sf_tech_1026/articles/bedrock-knowledgebase-rag","source":"Zenn","published_at":"2026-11-29 11:49","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Bedrock Knowledge BasesによるRAG構築ハンズオン","summary":"AWS CDKを用いてAmazon Bedrock Knowledge BasesとS3 VectorsによるRAG環境を構築するハンズオンの記録。架空の社内規程ドキュメントを用いて、正確な根拠に基づく回答生成を検証した。\n\nインフラ構築だけでなく、プロンプト設定やチャンクサイズ調整が回答精度に与える影響を実感。AWS Certified Generative AI Developerの学習の一環として、RAGの一連の流れを体験し、ハルシネーションを抑えたシステム設計の重要性をまとめている。","importance":7},{"title":"GitHub - google-gemini/demolab: Skills, prompts, and scripts used to build and reproduce Gemini model demos","url":"https://github.com/google-gemini/demolab","source":"Hatena","published_at":"2026-11-28 09:12","genre":"web","genre_label":"Web開発・言語","headline":"You signed in with another tab or window.","summary":"You signed in with another tab or window.Reload to refresh your session.\n\nYou signed out in another tab or window.You switched accounts on another tab or window.\n\nDismiss alert Skills, prompts, and scripts used to build and reproduce Gemini model demos - google-gemini/demolab A library of creative, frontend, and experimental agent skills from the Gemini team.","importance":5},{"title":"Browser tabs as a container runtime","url":"https://fzakaria.com/2026/11/25/browser-tabs-as-a-container-runtime","source":"Hatena","published_at":"2026-11-28 13:36","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"tl;dr tabc is a container runtime, like runc, that runs each contai…","summary":"tl;dr tabc is a container runtime, like runc, that runs each container in a Chromium tab. docker run --runtime tabc alpine works and starts in under a second.\n\nOn a Mac it needs no hypervisor and no Linux VM ; Linux for everyone! Despite my zealot love for Nix , there is no denying the convenience and ubiquity of Docker.","importance":5}]};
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
