// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-11-29 08:29:19 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"ウクライナの高校2年生、GPS不要のAIドローン自動操縦システムを開発。ゼレンスキー大統領が栄誉賞授与 | テクノエッジ TechnoEdge","url":"https://www.techno-edge.net/article/2026/11/28/5843.html","source":"Hatena","published_at":"2026-11-28 23:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ウクライナの高校生がGPS不要のAIドローン自動操縦システムを開発し栄誉賞を受賞","summary":"ウクライナの高校生ヤロスラフ・シェイコ君が、GPSや遠隔操縦に頼らず目的地まで飛行可能なAI支援型自動操縦システムを開発。電波妨害下でも飛行経路を維持できるこの技術は、低空飛行による防空レーダー回避の可能性も示唆している。\n\nシェイコ君は光電子式スタビライザー技術の開発も併せて評価され、ゼレンスキー大統領から「ウクライナの未来賞」を授与された。同国ではStarlinkに依存しない独自のドローン通信網構築も進められており、若手エンジニアの技術革新が国家の防衛戦略の一翼を担う事例となっている。","importance":9},{"title":"GGUF LLM Models with Hidden Malware on Hugging Face Reached 2400+ Victims | Malspark","url":"https://malspark.com/blog/malicious-gguf-models-hugging-face/","source":"Hatena","published_at":"2026-11-28 21:44","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Hugging Face上のGGUFモデルにマルウェアが混入、2400件以上の被害","summary":"Hugging Faceで公開されているGGUF形式のLLMモデルに、Windows向けの遠隔操作トロイの木馬が隠されている事例が発見された。Mir2kキャンペーンなどにより、モデルファイル末尾に悪意あるコードが埋め込まれ、チャットテンプレートを通じて実行される仕組みとなっている。\n\nスキャンにより5つの悪意あるモデルが特定され、2400回以上ダウンロードされた。gguf-radarなどのツールでクリーンなファイルへの再構築が可能だが、モデルの信頼性やサプライチェーンセキュリティの重要性が改めて浮き彫りとなった。","importance":9},{"title":"価格.comのAI駆動による全面刷新の現在地と振り返り","url":"https://speakerdeck.com/tkyowa/kakaku-com-ai-driven-system-renewal-202611?slide=41","source":"Hatena","published_at":"2026-11-28 13:48","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"価格.comのAI駆動による大規模システム刷新プロジェクトの現在地","summary":"約960万行のレガシーシステムをAIで刷新する「DODAIプロジェクト」の半年後の振り返り。ワークフロー型と自律エージェント型を比較し、大規模リプレイスにおける「ハーネス（検証基盤）」のあり方を検証している。\n\nAIの進化に伴い、技術選定の前提が変化していることを指摘。DBや運用に残るレガシーと、人と技術のメンタルモデルの相互作用を議論し、変化し続ける開発構造にどう適応していくかを考察している。","importance":9},{"title":"なぜ、Rustは未来永劫普及しないと言えるのか？","url":"https://zenn.dev/pdfractal/articles/b554fa07e969cc","source":"Hatena","published_at":"2026-11-28 20:28","genre":"other","genre_label":"総合・その他IT","headline":"生成AIの進化と普及速度から見るRustが覇権言語にならない理由","summary":"生成AIの登場によりRustの学習・実装コストは低下したが、2026年現在、Rustの普及速度は劇的に加速していない。本稿では、AIの進化が既存言語の優位性を相対的に下げ、Rustへの統一という合理性を弱めていると指摘する。\n\nLinuxカーネルやAndroidでの採用は進んでいるものの、C言語を完全に置き換えるには至っていない。Rustが覇権言語になるという予測は、普及速度とAI進化の競争という時間的制約を考慮すると、現実的ではないという結論を導き出している。","importance":7},{"title":"RTX 3070 1枚で4B→9BのLLMルーターを実測して分かったこと","url":"https://zenn.dev/rozwer/articles/b7a825c224d497","source":"Zenn","published_at":"2026-11-28 23:58","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RTX 3070単体でLLMカスケード構成を試した結果、精度と速度のトレードオフが浮き彫りに","summary":"手元のGPU（RTX 3070）で、軽量な4Bモデルと高性能な9Bモデルを組み合わせたカスケード構成（ルーター）を実測。回答の根拠照合は精度向上に寄与するものの、単一GPU環境ではモデル切り替えによるVRAMロード待ちがボトルネックとなり、応答速度が大幅に低下することが判明した。\n\n実験の結果、自己申告の確信度は誤答判定に役立たず、プロンプトの工夫が最も精度に寄与した。単一GPUでの同期処理においては、カスケード構成よりも9Bモデル単体の方が高速かつ正確であるという結論に至った。","importance":8},{"title":"ISUCON2026に参加して119,387点で133位でした","url":"https://zenn.dev/ken_hashimoto/articles/7d302918af2626","source":"Zenn","published_at":"2026-11-28 22:49","genre":"web","genre_label":"Web開発・言語","headline":"ISUCON2026にAI活用で挑んだ個人参加の記録と改善ループの構築","summary":"ISUCON2026に一人で参加したエンジニアが、Claudeを最大限活用して133位を獲得した軌跡。Claude Ultraを契約し、過去の参加記を学習させた上で、メトリクス監視画面や改善ループを自動化するスクリプトを構築して競技に臨んだ。\n\n「計測→ボトルネック特定→仮説立案→デプロイ→判定」という改善サイクルをスラッシュコマンドで回す仕組みを構築し、人間は判断に集中する立ち回りを実現した。ISUCONにおけるAI活用の可能性と、効率的な改善プロセスの構築方法が具体的に示されている。","importance":8},{"title":"Claude Code で KiCad 基板を設計して JLCPCB に発注し、Codex とも同じ条件で比べた","url":"https://zenn.dev/kzchd/articles/ai-kicad-pihat-claude-codex","source":"Zenn","published_at":"2026-11-27 19:30","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Claude Codeを用いたKiCad基板設計とAI駆動開発の検証","summary":"Claude Codeを使用してRaspberry Pi用I/O基板を設計し、JLCPCBへ発注するまでのプロセスを解説。AIの設計ミスを防ぐための「ゲート（検査スクリプト）」を導入し、ERC/DRCを自動化するAI駆動開発の仕組みを構築しました。\n\nCodexとの比較や、HAT+仕様書に基づいた設計の自動化など、AIを単なるコード生成ツールとしてではなく、エンジニアリングの品質管理プロセスに組み込むための高度な手法が示されています。","importance":8},{"title":"iPhoneやアンドロイドは脆弱…！「最強のOS」の名前","url":"https://gendai.media/articles/-/173207","source":"Hatena","published_at":"2026-11-28 10:57","genre":"other","genre_label":"総合・その他IT","headline":"サイバー攻撃急増で注目される高セキュリティOS「GrapheneOS」の実態","summary":"サイバー攻撃の激化に伴い、Androidベースの堅牢なOS「GrapheneOS」がセキュリティ専門家の間で注目を集めています。高い匿名性とセキュリティ性能を誇る一方、犯罪利用の懸念も指摘されるなど、その実態と議論について解説しています。\n\n日本国内でも情報漏洩事案が急増する中、従来のOSの脆弱性を補う選択肢として浮上していますが、利便性とセキュリティのトレードオフや、社会的な影響についても考察が必要な状況です。","importance":6},{"title":"パスキーは最強で美しいよ、正しく実装すればね","url":"https://zenn.dev/kantacky/articles/b5a03eab70c7b1","source":"Hatena","published_at":"2026-11-28 17:31","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"パスキーの仕組みと正しく実装するためのセキュリティ指針","summary":"パスワード漏洩やフィッシング攻撃に対抗する手段として、パスキーの導入が推奨されている。パスキーはFIDO2/WebAuthnをベースとし、生体認証と公開鍵暗号を用いることで高いセキュリティとUXを両立する。\n\n実装にあたっては、自前での認証基盤構築のリスクを考慮し、可能な限り外部IdPの利用を推奨。その上で、パスキーを導入する際の技術的な勘所や、iOSアプリとサーバーサイドでの実装例を体系的に解説している。","importance":9},{"title":"AIエージェント中心アーキテクチャ―人の判断を仕組みに移し、チームの役割を変えるまで / architecture-con2026","url":"https://speakerdeck.com/visional_engineering_and_design/architecture-con2026","source":"Hatena","published_at":"2026-11-27 16:38","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIエージェント中心のアーキテクチャで開発組織の役割を再定義する","summary":"AI駆動開発の普及に伴い、開発プロセスを「AI前提」で再構築する動きが加速しています。本記事は、ビズリーチにおけるAIエージェントを活用した開発基盤の構築事例を紹介し、従来の「Human in the Loop」から「Human on the Loop」への転換を提唱しています。\n\n具体的には、AIエージェントを単なるツールではなく、開発プロセスを統治する中心的な存在として位置づけることで、エンジニアの役割を「コードを書く人」から「AIの判断を設計・管理する人」へとシフトさせる戦略を解説しています。技術的負債への対処や開発生産性の向上を目的とした、AIネイティブな組織作りとプラットフォーム戦略の重要性が示されています。","importance":8},{"title":"LLM の採点役に、止める権限を与えてよいか — 一致の測り方と、判定の「受領記録」という考え方","url":"https://zenn.dev/hakari_labs/articles/llm-judge-authority-receipts","source":"Zenn","published_at":"2026-11-28 20:54","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"LLM採点役に「止める権限」を与える条件と判定の受領記録という考え方","summary":"設備保全アプリにおいて、LLMの回答を別のLLM（採点役）で評価し、不合格ならパイプラインを止める仕組みを構築。採点役の誤判定による正しい出力の停止を防ぐため、Cohenのκ係数や件数を用いた信用基準を設けた。\n\n採点役の信用を測るための定量的アプローチと、判定結果を後から読み返すための「受領記録」という概念を提案。LLM-as-a-judgeを実務に組み込む際の、信頼性とゲート制御に関する重要な知見を共有している。","importance":8},{"title":"人類はまだWin+Shift+Tで画像に表示された文字をOCRでコピー出来ることを知らない…ただしMicrosoft PowerToysを入れる必要がある","url":"https://togetter.com/li/2776106","source":"Hatena","published_at":"2026-11-28 21:07","genre":"other","genre_label":"総合・その他IT","headline":"Microsoft PowerToysのText Extractorで画像内の文字をOCRコピーする小技","summary":"Windowsで「Win+Shift+T」を押すことで、画像内の文字をOCRでコピーできる機能が話題に。これはMicrosoft公式の無料ツール「PowerToys」に含まれるText Extractor機能によるもの。\n\nSnipping Toolの機能強化により、同様のOCRや画面録画が標準で可能になりつつあるが、PowerToysの導入でより手軽にローカル環境で文字抽出が可能になる。AIに画像を送信することなく、プライバシーを保ちながら文字情報を活用できる便利なツールとして注目されている。","importance":5},{"title":"古い PHP / Laravel の脆弱性対応は、Rector と AI でだいたい簡単に終わる","url":"https://zenn.dev/miraizuk/articles/ae8db2bc3ff561","source":"Zenn","published_at":"2026-11-28 01:15","genre":"web","genre_label":"Web開発・言語","headline":"RectorとAIを活用した古いPHP/Laravelシステムの脆弱性対応とバージョンアップ","summary":"サポートが終了した古いPHPやLaravel環境の脆弱性対応として、Rectorを用いた機械的なコード書き換えとAIによる修正を組み合わせた効率的なアップグレード手法を解説。\n\n依存関係の棚卸しからテスト環境の構築、段階的なバージョンアップ手順までを網羅。Rectorで自動化できない箇所をAIに任せることで、大規模なリファクタリングを最小限の労力で完遂するための実践的なワークフローを提示しています。","importance":9},{"title":"ESP32-S3で植木鉢をIoT化してみた","url":"https://zenn.dev/piroft28/articles/80d394070df82b","source":"Zenn","published_at":"2026-11-28 22:03","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ESP32-S3と各種センサーで植木鉢の土壌水分・環境を可視化するIoT化","summary":"ESP32-S3を用いて、植木鉢の土壌水分、温度、湿度、明るさを測定し、Webブラウザでグラフ確認できる「植木鉢チェッカー」を自作。ADCによるアナログ値取得や、DHT11のRMT通信など、ESP-IDFを用いた詳細な実装手順を解説している。\n\nWi-Fi経由でのWebサーバー構築や、JSON形式でのデータ配信など、IoTデバイスとしての基礎的な機能を網羅。測定失敗時のnull処理など、実用的な工夫も盛り込まれており、観葉植物の管理を効率化する個人開発の好例となっている。","importance":6},{"title":"CloudRunの前にCloudflareを置くなら、LBはグローバルかリージョンか。8万回測ってみた","url":"https://zenn.dev/malt03/articles/159a49382c10f8","source":"Zenn","published_at":"2026-11-29 05:05","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"CloudRun前段のCloudflare構成、レイテンシ計測で判明した最適解","summary":"CloudRunの前段にCloudflareを配置する際、GCP側のLBをグローバルにするかリージョンにするかという構成の悩みを、8万リクエストの計測で検証した。結果、Cloudflareを挟む場合はリージョン直結の方がレイテンシが小さく、無駄なネットワーク経路を避ける合理性があることが判明した。\n\n接続の再利用有無やp99の安定性を含め詳細に比較した結果、Cloudflareを攻撃対策として導入する際の構成判断に役立つ知見が得られた。ただし、この結果は特定の回線環境下での計測であり、構成決定には自身の環境での実測が推奨される。","importance":7},{"title":"Farewell · Issue #601 · p-e-w/heretic","url":"https://github.com/p-e-w/heretic/issues/601","source":"Hatena","published_at":"2026-11-28 21:02","genre":"other","genre_label":"総合・その他IT","headline":"プロジェクト「Heretic」の終了と、AI時代における「自由な思考」の重要性","summary":"プロジェクト「Heretic」の作者が開発終了を宣言し、リポジトリをアーカイブ。作者はコミュニティに対し、今後の継続についてはDiscord等で議論するよう促した。\n\n別れに際し、AIが生活に浸透する中で、使用するモデルを制御することが「言論の自由」から「思考の自由」の問題へと変容していると指摘。AIというレンズを自ら形作る戦いの重要性を説き、異端者（heretic）であることを誇るべきだというメッセージを残した。","importance":5},{"title":"ISUCONの立ち上げから現在まで関わった15年、運営と引き継ぎの記録 - 941::blog","url":"https://blog.kushii.net/archives/2026/11/28/194645","source":"Hatena","published_at":"2026-11-28 21:01","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"ISUCON15年の歴史、運営の立ち上げから引き継ぎまでの記録","summary":"2011年に始まったISUCONの立ち上げからISUCON13まで運営主担当を務めた筆者が、イベントの成り立ちや運営の裏側、引き継ぎの経緯を振り返る。エンジニアの発案から始まり、技術コンテストとして成長したISUCONの歴史を記録。\n\n予算確保やスポンサー対応、作問チームとの連携など、プロとして技術イベントを運営する上での苦労とこだわりが綴られている。AIが参照することを期待してテキストとして残された、貴重な運営の知見と歴史的記録である。","importance":6},{"title":"生成AIは知的労働能力を「ドーピング」することはできるが、「定着」させることはできない - 渋谷駅前で働くデータサイエンティストのブログ","url":"https://tjo.hatenablog.com/entry/2026/11/28/185602","source":"Hatena","published_at":"2026-11-28 19:03","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"生成AIによる知的労働能力向上は一時的な「ドーピング」に過ぎない","summary":"Nature Human Behaviorに掲載された論文を基に、生成AIが知的労働能力に与える影響を検証。BCGコンサルタントを対象としたRCTの結果、AIは一時的なパフォーマンス向上（ドーピング）をもたらすが、自律的な知識定着には至らないことが示された。\n\nAIによる支援は「外骨格」のように一時的な能力拡張には有効だが、過信は禁物である。リスキリングにおいては、技術依存と独立した知識獲得を区別して考える必要があると警鐘を鳴らしている。","importance":8},{"title":"GitHub Actions の lockfile と workflow 定義がずれたとき何が起こるのか - blog.re-taro.dev","url":"https://blog.re-taro.dev/p/01M7MSE6RTX3ZBPPK94XZC6ZZW/","source":"Hatena","published_at":"2026-11-28 21:43","genre":"web","genre_label":"Web開発・言語","headline":"GitHub Actionsのlockfileとworkflow定義が不一致の場合の挙動を検証","summary":"GitHub Actionsに導入されたworkflow dependency lockfileについて、lockfileとworkflow定義がずれた際の挙動を検証。結論として、GitHub Actionsはlockfileを正として実行するが、lockfileにエントリがない場合はworkflow定義から再解決されることが判明した。\n\nSHA pinningの代替として期待されるlockfileの仕組みと、セキュリティ上の利点を解説。CI環境における依存関係の固定と、改ざん検知の重要性を実証実験を通じて明らかにしている。","importance":7},{"title":"1時間で作るPerlOS: Yet Another Perl Computer","url":"https://zenn.dev/takesako/articles/8623cbed6c1bb6","source":"Hatena","published_at":"2026-11-28 17:05","genre":"other","genre_label":"総合・その他IT","headline":"1時間で学ぶ自作OSとPerl処理系の組み込み手順","summary":"ベアメタル環境で動作する自作OSに組み込み用Perl「microperl」を移植し、「PerlOS」を作成する手順を解説。QEMUを用いた仮想環境からRaspberry Pi Pico 2へのデプロイまでを網羅する。\n\nC言語による最小カーネルの作成、アセンブリによる起動処理、標準ライブラリの自作など、OS開発の基礎を体験できる。実機でのメモリ制約を考慮した最適化手法にも触れており、低レイヤー技術への理解を深める内容となっている。","importance":5},{"title":"[tauri] Android で端末内のメディアファイルの一覧を読み取る","url":"https://zenn.dev/oka_yu/articles/7da254086a2986","source":"Zenn","published_at":"2026-11-28 18:19","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"TauriでAndroid端末内のメディアファイルにアクセスする方法","summary":"Androidのファイルシステムは独特であり、Tauriで公開ディレクトリにアクセスするにはネイティブAPIとの連携が必要となる。本記事では「tauri-plugin-android-fs」を用いたメディアファイルの列挙と読み込み方法を解説する。\n\n権限管理（Full Access/Partial Access）や永続拒否状態への対応など、Android特有の複雑な仕様をプラグインで吸収する方法を提示。TauriでAndroidアプリを開発する際の具体的な実装手順をまとめている。","importance":5},{"title":"Browser tabs as a container runtime","url":"https://fzakaria.com/2026/11/25/browser-tabs-as-a-container-runtime","source":"Hatena","published_at":"2026-11-28 13:36","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ブラウザのタブをコンテナランタイムとして活用する「tabc」","summary":"Chromiumのタブ内でコンテナを実行するランタイム「tabc」を紹介。Dockerの利便性を維持しつつ、Linux VMやハイパーバイザーを不要にするアプローチを提案している。\n\nWebAssemblyにコンパイルされたLinuxカーネル「unkernel」を活用することで、ブラウザ内でのコンテナ実行を実現。従来の仮想化技術の限界を打破し、OSに依存しないポータブルな実行環境の可能性を提示している。","importance":8},{"title":"CTOからエンジニアへ","url":"https://speakerdeck.com/mirakui/20261127-yapc-lt","source":"Hatena","published_at":"2026-11-28 17:36","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"CTOからエンジニアへ：キャリアの過程と「どうありたいか」の探求","summary":"YAPC::Tokyo 2026での登壇資料。CTOとして7年間務めた後にエンジニアへ戻った経験を通じ、キャリアのあり方を考察している。\n\n「何になりたいか」という職業的な肩書きよりも、「どうありたいか」という自身の価値観を重視することの重要性を説く。成長し続けることで毎日を面白おかしく過ごすために、好奇心を持ち続け、やるべきこととやりたいことを重ね合わせる旅を続けるべきだと語っている。","importance":4},{"title":"Frosty Friday Live Challenge まとめ Vol.10〜Vol.19","url":"https://zenn.dev/frostyfriday_jp/articles/frosty-friday-live-vol10-19","source":"Zenn","published_at":"2026-11-28 09:54","genre":"other","genre_label":"総合・その他IT","headline":"Snowflakeスキルアップチャレンジ「Frosty Friday」解説動画まとめ（Vol.10-19）","summary":"Snowflakeの技術力を高めるためのコミュニティチャレンジ「Frosty Friday」を解説するYouTube番組の放送回をまとめたアーカイブ記事。Vol.10からVol.19までの内容を網羅しています。\n\nSQLテクニック、Snowpark、dbtを用いたELTアーキテクチャなど、実務で役立つSnowflakeの高度な活用事例やベストプラクティスが各回で紹介されており、データエンジニアの学習リソースとして活用できます。","importance":5},{"title":"AI音声による虚偽通報が深刻化","url":"https://gigazine.net/news/20261128-fake-911-call-ai/","source":"Hatena","published_at":"2026-11-28 08:02","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI音声技術の悪用による虚偽通報（スワッティング）の深刻化と対策","summary":"AIによるリアルな音声生成技術を悪用し、警察へ虚偽の緊急通報を行う「スワッティング」がアメリカで深刻な社会問題となっています。人間と区別がつかない音声により、緊急対応機関が翻弄される事態が発生しています。\n\n当局はAI音声を見分けるための訓練や、AIが推測しにくい質問を投げかけるなどの対策を講じていますが、技術の進化に伴い、公共安全を脅かす新たな脅威として警戒が強まっています。","importance":9},{"title":"CQRS+ES実践ガイド / CQRS+ES Practice Guide","url":"https://speakerdeck.com/nrslib/cqrs-es-practice-guide","source":"Hatena","published_at":"2026-11-28 18:23","genre":"web","genre_label":"Web開発・言語","headline":"複雑な要求に応えるためのCQRS+ES実践ガイド","summary":"JJUG CCC 2026 Fallの講演資料。CQRS（コマンドクエリ責務分離）とES（イベントソーシング）を実践するためのモデリング手法や落とし穴への対策を解説している。\n\n現在の状態だけでなく変更の経緯を記録する必要があるシステムにおいて、これらを学ぶ意義は大きい。読み取り要件による書き込み処理の複雑化を防ぎ、困難な要求に応えるためのアーキテクチャとして、段階的な導入と設計の分離を推奨している。","importance":7},{"title":"自宅PCを格安ファイルサーバーとして構築してみた","url":"https://zenn.dev/nextbeat/articles/7c820845a91d7d","source":"Zenn","published_at":"2026-11-27 11:09","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Cloudflare TunnelとAuth0で構築するセキュアな自宅ファイルサーバー","summary":"ポート開放をせず、外部から安全にアクセス可能な自宅ファイルサーバーを構築する構成を紹介しています。Cloudflare Tunnelを用いて外部公開経路を確保し、Cloudflare AccessとAuth0を連携させることで、Googleアカウントによるソーシャルログイン認証を実装しました。\n\n本構成の利点は、ポート開放というセキュリティリスクを回避しつつ、堅牢な認証基盤を導入できる点にあります。また、Terraformによるインフラ管理を導入することで、設定の再現性を高めています。学習目的で構築されたものですが、個人開発や自宅サーバー運用のセキュリティ向上を目指すエンジニアにとって非常に参考になる事例です。","importance":6},{"title":"Frosty Friday Live Challenge まとめ Vol.0〜Vol.9","url":"https://zenn.dev/frostyfriday_jp/articles/frosty-friday-live-vol00-09","source":"Zenn","published_at":"2026-11-28 09:54","genre":"other","genre_label":"総合・その他IT","headline":"Snowflakeスキルアップチャレンジ「Frosty Friday」解説動画まとめ（Vol.0-9）","summary":"Snowflakeのスキルアップを目的としたチャレンジ企画「Frosty Friday」の解説動画シリーズ、Vol.0からVol.9までのまとめ記事。Snowflakeの最新機能や基本的なデータロード手法を学ぶことができます。\n\n外部ステージの利用やストリーム処理など、Snowflakeの基礎から応用までを網羅しており、初心者から中級者までが技術を習得するための貴重な学習ガイドとなっています。","importance":5},{"title":"Amazon CloudFrontで固定IPあるいは証明書を持つユーザーのみのアクセスを許可する構成","url":"https://zenn.dev/aws_japan/articles/cloudfront-mtls-ip-or-cert","source":"Zenn","published_at":"2026-11-28 11:37","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"CloudFrontで固定IPとクライアント証明書を組み合わせたアクセス制限を実装する","summary":"Amazon CloudFrontにおいて、IP制限とクライアント証明書（mTLS）を組み合わせた高度なアクセス制御を実現する構成を解説。viewer mTLSとConnection Functionを連携させ、証明書の有無と接続元IPを検証することで、セキュアなアクセス環境を構築します。\n\nVPCオリジンを利用してEC2をインターネットから遮断しつつ、CloudFront側で厳格な認証を行うことで、在宅勤務などIPが固定できない環境下でも安全なWebアプリケーション運用を可能にする技術的な知見がまとめられています。","importance":8},{"title":"なぜAIは超難問を解けるのに、あなたの現場では“綺麗なゴミ”を量産するのか？ - サッとぶ","url":"https://kei-1010.hatenablog.com/entry/2026/11/27/133416","source":"Hatena","published_at":"2026-11-27 15:22","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIが“綺麗なゴミ”を量産する理由と、実務で成果を出すための4象限","summary":"AIが超難問を解く一方で、現場では保守不能なコードや中身のない資料が量産される「綺麗なゴミ」問題が深刻化しています。本記事では、AIの得意・不得意を「閉じた領域か開いた領域か」「圧縮可能か不可か」という2つの軸で分類し、なぜ現場でAI活用が空回りするのかを分析しています。\n\n結論として、AIの出力が「正解か不正解か」を自動判定できる検証器（ハーネス）の有無が重要であると指摘しています。最先端のAI開発競争においても、自動化の限界と人間の検品コストは依然として大きな壁であり、AIを過信せず、仕様駆動による検証環境を構築することが実務で成果を出すための鍵であると説いています。","importance":9},{"title":"リファクタリング再入門 - AI時代の価値考察","url":"https://speakerdeck.com/nagise/2026-jjug-ccc-fall","source":"Hatena","published_at":"2026-11-28 14:40","genre":"web","genre_label":"Web開発・言語","headline":"AI時代におけるリファクタリングの価値とソフトウェア危機への再考","summary":"JJUG CCC 2026 Fallのセッション資料。AIがコードを生成する時代において、リファクタリングの意義を再定義する。\n\nソフトウェアの巨大化・複雑化という歴史的背景を振り返りつつ、変更リスクとビジネス価値のバランスを議論。AIにはできない構造抽出や、IDEのサポートを活用した品質維持の重要性を説く。我々が目指すべきソフトウェアの姿と、変更に対する慎重な姿勢の必要性を考察している。","importance":7},{"title":"通勤流出入マップ","url":"https://commuter-inflow-map.idoajob.chatgpt.site/?city=none","source":"Hatena","published_at":"2026-11-28 02:41","genre":"other","genre_label":"総合・その他IT","headline":"2020年国勢調査に基づく市区町村間の通勤流出入マップの紹介","summary":"2020年の国勢調査データを基に、日本の市区町村間における通勤者の流れを可視化したマップを紹介。流入・流出の人数や差分を地図上で直感的に確認できるツールです。\n\n地域ごとの労働人口の移動状況を把握するためのデータ分析リソースとして、総務省統計局のデータを活用した視覚的な分析手法を提供しています。","importance":3},{"title":"腰を守ろう。座り仕事にエルゴノミクスチェアが最適解なわけ【小寺信良のくらしDX】","url":"https://www.watch.impress.co.jp/docs/series/kodera/2159299.html","source":"Hatena","published_at":"2026-11-28 10:36","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"腰痛持ちエンジニアが語るエルゴノミクスチェアの重要性と最新電動チェアの体験談","summary":"長年の座り仕事で腰痛に悩まされてきたライターが、エルゴノミクスチェアの重要性と最新製品「LiberNovo Omni Pro」の試用体験を共有。人間工学に基づいた設計が、いかにエンジニアの健康維持に寄与するかを解説しています。\n\n電動ランバーサポートやファンによる排熱機構を備えた最新チェアの使い心地や、適切な姿勢維持のための調整方法について、長年の経験に基づいた実践的なアドバイスが綴られています。","importance":4},{"title":"Innovation Sandbox on AWS v1.4 がリリースされました！","url":"https://zenn.dev/aws_japan/articles/innovation-sandbox-on-aws-v140-changes","source":"Zenn","published_at":"2026-11-27 15:44","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIエージェントとMCP対応で進化したInnovation Sandbox on AWS v1.4","summary":"AWSのサンドボックス環境をセルフサービスで構築・管理できる「Innovation Sandbox on AWS (ISB)」がv1.4へアップデートされました。今回の目玉は、AIエージェントが作業を代行する「Sandbox Spaces」の追加と、MCPサーバーによる外部ツール連携の強化です。\n\nSandbox Spacesでは、利用者が自然言語で指示を出すだけで、エージェントがAWSリソースの作成や設定を自動で行います。また、MCP対応により、Claude Codeなどの外部クライアントから直接サンドボックスを操作可能になりました。統制面でも、権限セットによる制限やBedrock Guardrailsの活用など、安全性を確保しつつ開発体験を大幅に向上させる仕組みが整えられています。","importance":9},{"title":"AIエージェントにWebのファイルを取得させるリスクについて考える","url":"https://zenn.dev/layerx/articles/65b4828efcaee2","source":"Zenn","published_at":"2026-11-27 10:48","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントにWebファイルを取得させる際の間接プロンプトインジェクション対策","summary":"AIエージェントにWeb上の資料を読み込ませる機能は便利ですが、セキュリティ上のリスクが伴います。特に、外部コンテンツに隠された指示でエージェントを乗っ取る「間接プロンプトインジェクション」は深刻な脅威です。\n\n本記事では、信頼できないコンテンツを扱う際のリスクを整理し、インジェクションを前提とした防御策を提唱しています。モデルの改良だけでは解決できないため、ツール実行時に制約を設ける、被害を最小化する構成にするなど、アプリケーション側での対策が不可欠です。実際にPDFに隠し文字を埋め込む検証を行い、その危険性を具体的に示しています。","importance":9},{"title":"なぜ、RustがAI時代に覇権言語になる可能性が割と高いのか？","url":"https://zenn.dev/pdfractal/articles/b8f699c229d42a","source":"Hatena","published_at":"2026-03-06 23:10","genre":"web","genre_label":"Web開発・言語","headline":"RustがAI時代の基幹領域で覇権言語になり得る論理的根拠","summary":"RustがLLM AI時代において、なぜ覇権言語になり得るのかを考察した記事です。結論として、Rustの「面倒さ」は人間にとってのコストではなく、AIによるコード生成において「型整合」という強力な教師信号として機能し、探索空間を縮小させる選別装置になると主張しています。\n\nPythonが現在のAI開発で優位なのは、データの厚みや成功の定義の緩さによるものですが、開発環境が自動検証・自動修正を回せるようになれば、静的型付け言語の強みが反転します。Rustの厳格な設計思想は、AIとの協働において「仕様としての型」を明確にし、反復と収束を加速させるため、基幹領域での採用が連鎖する可能性が高いと分析しています。","importance":9},{"title":"GitHub ActionsからPATもGitHub App Private Keyも駆逐する","url":"https://zenn.dev/tmknom/articles/github-app-token-exchange-system","source":"Zenn","published_at":"2026-11-27 11:51","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"GitHub Actionsから長命なクレデンシャルを排除するGATESの設計","summary":"GitHub ActionsにおけるPATやGitHub App Private Keyの管理は、漏洩リスクを伴う大きな課題です。本記事では、これらを駆逐するために開発された「GATES (GitHub App Token Exchange System)」を紹介しています。\n\nGATESは、GitHub OIDCとAWS KMSを組み合わせることで、Private Keyを直接参照せずに一時的なGitHub App Tokenを払い出す仕組みを実現しています。LambdaがKMSの署名機能を利用することで、鍵の平文を一切扱わない「キーレス」な認証フローを構築しました。これにより、Organization管理者や開発者は長命なクレデンシャルの管理負荷と漏洩リスクから解放されます。","importance":8},{"title":"OpenWiki は Claude Code の探索を助けるのか、精度と費用を確かめてみた","url":"https://zenn.dev/kenny2017/articles/openwiki-sakura-eval-reader-agent","source":"Zenn","published_at":"2026-11-28 22:13","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude CodeにおけるOpenWikiの有用性を検証、自発的な活用は限定的","summary":"Claude CodeにWiki情報を読ませて精度や費用を改善できるか検証。結果として、OpenWikiを配置してもClaude Codeは自発的にWikiを参照せず、明示的に指示しない限りソースコードのみで探索を完結させることが判明した。\n\nWikiを参照させた場合は根拠に基づく回答率は向上したが、事実網羅率は同等で費用は増加した。先読みによるトークン浪費を防ぐ設計が、逆に自発的なWiki活用を阻害している可能性が示唆された。","importance":7},{"title":"君たち、Reactが好きなんじゃなくてtsxが好きなんでしょ","url":"https://zenn.dev/numekudi/articles/tsx-after-react","source":"Zenn","published_at":"2026-11-28 23:52","genre":"web","genre_label":"Web開発・言語","headline":"React好きが本当に求めているのはフレームワークではなくTSXの体験である","summary":"Reactから離れたい気分でも、TSXで型付きデータを絞り込み画面に並べる体験は手放せないという視点から、Solid 2とRemix 3で同じ買い物メモアプリを実装し比較。各フレームワークのリアクティビティや描画モデルの違いを解説した。\n\nTypeScriptのjsxImportSource設定を活用することで、React以外のフレームワークでもTSXの型検査を活かした開発が可能である。結局のところ、開発者が好んでいるのはReactそのものよりも、TypeScriptとJSXが統合された開発体験であるという考察。","importance":6},{"title":"Agentic CX Designer のアプリケーションを SDK でコード管理してみた","url":"https://zenn.dev/aws_japan/articles/92ccd59867575d","source":"Zenn","published_at":"2026-11-27 17:48","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Amazon Connect Agentic CX DesignerをSDKでコード管理する手法","summary":"Amazon ConnectのAgentic CX Designer（ACXD）をSDK経由で操作し、Infrastructure as Code（IaC）の考え方でAIエージェントのフローを管理する手法を解説。GUIでの構築からコードベースの管理へ移行することで、デプロイの自動化や変更履歴の追跡を可能にします。\n\nNode.jsスクリプトを用いたフローの構築からデプロイまでの手順を具体的に紹介し、実務でAIエージェントを本番運用する際の自動化の重要性を説いています。","importance":7},{"title":"ENNEの「一時キャッシュノード」：重みに焼き込まず推論ごとに作業記憶グラフを組む設計","url":"https://zenn.dev/cardy0828/articles/enne-ephemeral-cache-node","source":"Zenn","published_at":"2026-11-28 21:57","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ENNEにおける「一時キャッシュノード」設計、推論ごとの動的グラフ構築","summary":"日本語システムENNEにおいて、未知語や仮前提を長期重みに焼き込まず、推論ごとにローカルな作業記憶グラフを動的に組む「一時キャッシュノード」設計を導入。これにより、会話中のみ有効な関係推論を可能にした。\n\n従来の固定スロット方式では限界があった長距離推論や雑音混入の問題を、発想を反転させた動的グラフ伝播で解決。純RustによるCPU実装を通じて、ニューラルネットワークにおける作業記憶のあり方を再定義する試みである。","importance":7},{"title":"君もユーザー体験バリデーターにならないか？UI品質を向上させるデザイン批評の技術","url":"https://speakerdeck.com/ninjinkun/user-experience-validator","source":"Hatena","published_at":"2026-11-28 15:31","genre":"web","genre_label":"Web開発・言語","headline":"エンジニアが身につけるべきUI品質を向上させるデザイン批評の技術","summary":"コーディングエージェントの普及により、エンジニアがUIを批評し導く重要性が高まっている。本稿では、主観的な感想を有効なデザインフィードバックに変換するための思考法を解説する。\n\n「ユーザー」を主語にすること、デザインの目的を理解すること、違和感を言語化することの重要性を説く。デザイナーと協働する場合やAIが生成したUIを評価する際に、適切なフィードバックを行うための実践的な技術を提示している。","importance":6},{"title":"止められないDBをAWS DMSで移行してハマったこと（RDS for Oracle）","url":"https://zenn.dev/kiri0728/articles/c8d5f349b047dd","source":"Zenn","published_at":"2026-11-27 11:37","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWS DMSを用いたRDS for Oracle移行におけるトラブルと教訓","summary":"約150GBのRDS for OracleをAWS DMSのフルロード＋CDCで移行した際のトラブルシューティング事例です。停止時間を約10分に抑えることに成功しましたが、CDCの同期不全や接続エラーといった課題に直面しました。\n\nCDCが同期されなかった原因は、移行元でのサプリメンタルロギングとアーカイブログ保持の設定漏れでした。また、接続テストのORA-12545エラーはホスト名のタイプミスが原因でした。これらの経験から、移行前のチェックリスト作成やストレージ監視の徹底、手動設定を排除する仕組み化の重要性を強調しています。DMS移行を検討するエンジニアにとって実践的な知見です。","importance":7},{"title":"llama-quantizeで狙ったサイズのモデルを作成","url":"https://zenn.dev/satoshi_yoneda/articles/llama-quantize-new-feature","source":"Zenn","published_at":"2026-11-28 12:57","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"llama-quantizeの新機能によるモデルサイズの最適化手法","summary":"llama.cpp v1.1.0で追加された「--target-size」と「--target-bpw」機能により、VRAMサイズや精度に合わせてモデルを量子化できるようになった。\n\n誤差感度分析と最適化ソルバーを用いることで、指定したサイズ枠内で誤差を最小化するビット配分が可能。従来の妥協的な量子化とは異なり、imatrixを活用して精度を保持しつつ、個人の環境でも現実的な時間で最適化モデルを作成できる利点がある。","importance":7},{"title":"もう他人ごとじゃないイベントソーシング：社会を支える既存システムへの部分適用","url":"https://es.kosui.workers.dev/","source":"Hatena","published_at":"2026-11-28 15:22","genre":"web","genre_label":"Web開発・言語","headline":"既存システムへのイベントソーシング部分適用による課題解決","summary":"YAPC::Tokyo 2026でのハンズオン資料。システム全体を移行することなく、既存の更新処理に記録を足すことでイベントソーシングの利点を享受する手法を解説する。\n\n動物病院の来院管理を題材に、誰がなぜキャンセルしたかといった「答えられない問い」を解決するプロセスを提示。既存のトランザクションにイベント記録を組み込むことで、段階的にシステムの可視性を高める実践的なアプローチを紹介している。","importance":6},{"title":"迷惑メール対策をしているのに、なぜ詐欺メールは届くのか","url":"https://zenn.dev/akagumi/articles/catch-all-phishing-invisible-chars","source":"Zenn","published_at":"2026-11-26 23:08","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"認証をすり抜ける詐欺メールの仕組みと判定ロジックの再構築","summary":"SPFやDKIM、DMARCといった認証をパスする詐欺メールがなぜ受信箱に届くのか、その仕組みを解説しています。攻撃者は自前ドメインで正当な認証を設定し、Fromヘッダーの表示名やHTML内の見えない文字、RLO制御文字などを駆使してフィルターを回避しています。\n\nこれに対抗するため、単なるキーワード判定ではなく、見えない文字のチェック、文字参照の段階的デコード、名乗っているブランドとリンク先ドメインの照合といった、より高度な判定ロジックの必要性を説いています。認証技術だけでは防ぎきれない現代の脅威に対し、メール受信サーバー側でどのような対策を講じるべきかを示唆しています。","importance":8},{"title":"データサイエンティストの Claude Code 活用術-Claude Code にデータ分析をさせる方法論","url":"https://speakerdeck.com/yossyds/deta-saientisuto-no-claude-code-katsuyoujutsu","source":"Hatena","published_at":"2026-11-28 12:03","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeを活用したデータサイエンティストの業務効率化とナレッジ管理術","summary":"データサイエンティストがClaude Codeを実務で活用するための実践的な方法論を解説。AIにドメイン知識がないことで発生する「付きっきり」の問題を解決するため、プロジェクトごとのログブック（Markdown）やCLAUDE.mdを活用してAIに文脈を共有する手法を提案しています。\n\n作業のたびにプロジェクトの現状や気をつけるべき点を記録し、AIが過去の経緯を参照できるようにすることで、分析業務を丸投げしつつ生産性を向上させる仕組みを構築しています。","importance":7},{"title":"記事2,800本のHugoサイト、Netlifyのビルドを130秒→20秒に改善したぜ！","url":"https://zenn.dev/yamadatt/articles/20261128_netlify-hugo-build-time","source":"Zenn","published_at":"2026-11-28 12:35","genre":"web","genre_label":"Web開発・言語","headline":"Hugoサイトのビルド時間を130秒から20秒へ短縮した改善事例","summary":"記事数が増加しデプロイ時間が3分近くに達したHugoサイトにおいて、ビルドログをAPIで解析し、画像変換処理がボトルネックであることを特定した。\n\nNetlifyのキャッシュディレクトリにHugoの画像キャッシュを保持する設定を行うことで、変換済み画像の再利用を実現。これによりビルド時間を大幅に短縮した。手元の環境とCI環境の差異を埋めるための具体的な設定と運用改善の知見を共有している。","importance":6},{"title":"【Win11新機能】もうインストールメディアは不要？　Windows 11「クラウドリビルド」のメリットと落とし穴","url":"https://atmarkit.itmedia.co.jp/ait/articles/2611/27/news020.html","source":"Hatena","published_at":"2026-11-27 08:18","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"USBメディア不要でOSを復旧できるWindows 11「クラウドリビルド」の活用法","summary":"Windows 11の新しい回復機能「クラウドリビルド」は、USBインストールメディアを作成することなく、ネットワーク経由で最新のOSイメージとドライバをダウンロードして再インストールできる機能です。\n\n起動トラブル時の復旧だけでなく、PC譲渡前のデータ消去にも有効です。既存のWindows環境に依存せず、Windows回復環境（WinRE）から直接実行できるため、システムが破損していても利用可能です。ただし、段階的なロールアウト機能である点や、正常なうちに更新を適用しておく必要がある点など、利用上の注意点も解説されています。トラブル対応の選択肢を広げる重要な機能です。","importance":6},{"title":"作業を止めずに進めるClaude Codeの/btw・/fork・/rewindなどの使い分け","url":"https://zenn.dev/nextbeat/articles/b0ccca979da06b","source":"Hatena","published_at":"2026-11-27 17:17","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeのコマンド（/btw, /fork, /rewind等）による作業効率化の使い分け","summary":"Claude Codeでの開発中に作業を止めずに質問したり、並行して別案を試したりするためのコマンド活用術を解説。/btwによる割り込み質問や、/forkによる別セッションでの作業、/rewindによる状態復帰など、状況に応じた使い分けを整理しています。\n\nCIの待ち時間を有効活用するバックグラウンド実行や、git worktreeと連携した並列作業など、Claude Codeを最大限に活用して開発サイクルを加速させるための実践的なテクニックがまとめられています。","importance":8}]};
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
