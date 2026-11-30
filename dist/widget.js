// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-01 05:59:06 JST","total_count":35,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"Identity Platformで何もロールを指定していないSAでも鍵ファイルがあればカスタムトークンが発行できる話","url":"https://zenn.dev/ytetsuro/articles/6f2047cc5c3c5c","source":"Zenn","published_at":"2026-12-01 02:44","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Identity PlatformでSA鍵があればロール不要でカスタムトークンが発行可能な仕様","summary":"Identity Platformにおいて、IAMロールが付与されていないサービスアカウント（SA）であっても、秘密鍵さえあればカスタムトークンを発行し、任意のユーザーとしてログインできるという仕様上の注意点を解説。これはGoogle Cloudの公式仕様であり、認証処理においてIAMロールによる権限制御が機能しないことを示している。\n\nこの仕様により、SA鍵の漏洩が任意のユーザー作成やログインを許す重大なリスクとなる。ブロッキング関数による防御も回避されるため、SA鍵の厳重な管理が必須であると警告している。","importance":8},{"title":"フロントエンドもバックエンドもなくなる。これからはプロダクトエンジニアの時代だと思う話","url":"https://zenn.dev/mugend_ai/articles/9d3fd3d5f5f3f7","source":"Zenn","published_at":"2026-11-30 13:58","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"フロントエンド・バックエンドの境界が消える「プロダクトエンジニア」の時代","summary":"AIの普及により、技術領域の区分けよりも「ユーザー理解」が重要視される開発現場の変化について考察。AIがコード生成を担うことで、エンジニアには「何を作るか」というプロダクト視点が強く求められるようになっています。\n\n今後はフロントエンドやバックエンドといった専門領域に固執するのではなく、ユーザーの課題を起点に領域を横断して解決する「プロダクトエンジニア」へのシフトが不可欠です。技術的な実装力に加え、UX・UIへの深い洞察と「なぜ作るのか」を問い続ける姿勢が、エンジニアのキャリアを左右すると説いています。","importance":9},{"title":"AIツール選びは「どれが一番か」から「この工程で今どれを使うか」へ","url":"https://zenn.dev/genda_jp/articles/289f3f413b9640","source":"Zenn","published_at":"2026-12-01 00:01","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIツール選びは「どれが一番か」ではなく「工程ごとに適したものを使う」へ","summary":"AIコーディングツールを機能比較で選ぶのではなく、開発工程ごとに最適なツールを使い分ける手法を提案。Claude、Codex、Kiroなどのツールを、日常作業、OSSへのPR、仕様駆動開発といった工程の性質に合わせて選択することで、効率的な開発を実現している。\n\n機能の優劣ではなく、成果物の置き場所や確認の必要性といった「工程の目安」でツールを使い分けることで、迷いを減らし、各ツールの強みを最大限に活かす運用が可能になる。","importance":7},{"title":"AI Slop登壇を、温かく見守ると状況が良くなるのだろうか","url":"https://zenn.dev/watany/articles/c71f53f8c99002","source":"Zenn","published_at":"2026-11-30 11:52","genre":"other","genre_label":"総合・その他IT","headline":"AI Slop（AIによる粗製乱造）登壇をどう捉え、どう向き合うべきか","summary":"LLMを用いて生成された内容をそのまま発表する「AI Slop（AIによる粗製乱造）」登壇に対する問題提起。初心者がAIを使って登壇すること自体は悪ではないものの、意識や経験の不在が「行動的ゾンビ」のような発表を生み出していると指摘しています。\n\n単に「温かく見守る」だけでは成長につながらず、かといって否定的なフィードバックも関係を損なうというジレンマを提示。登壇者自身が内容を咀嚼し、自身の経験を語ることの重要性を説き、AI時代におけるプレゼンテーションのあり方を問い直しています。","importance":7},{"title":"M5Stack StopWatchで作る自作スマートウォッチ","url":"https://zenn.dev/jigjp_engineer/articles/m5stack-stopwatch-watch","source":"Zenn","published_at":"2026-12-01 00:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"M5Stack StopWatchをファームウェア自作でスマートウォッチに改造","summary":"M5Stack StopWatchをベースに、独自のファームウェアと3Dプリント製アダプタを用いてスマートウォッチへ改造した事例。省電力設計を徹底し、加速度センサーを用いた手首上げ検知の自作アルゴリズムにより、実用的なバッテリー持ちと誤動作の少ない点灯を実現した。\n\nBMI270センサーのFIFO活用や、スリープモードの最適化など、ハードウェアの制約をソフトウェアで克服する技術的工夫が詳細に記されている。","importance":7},{"title":"コードを変えていないのに日付のテストが落ちる理由を調べてみた","url":"https://zenn.dev/timetree/articles/c8e40e7957a41c","source":"Zenn","published_at":"2026-12-01 00:00","genre":"web","genre_label":"Web開発・言語","headline":"Node.jsやOSの更新で日付テストが落ちる原因と依存関係の解説","summary":"コードを変更していないにもかかわらず、日付や時刻の表示テストが失敗する原因を、実行環境（Node.js、OS、ライブラリ）の依存関係から解明。タイムゾーンデータベース（tz database）やロケールデータ（CLDR）の更新が、日時の出力結果に影響を与える仕組みを解説している。\n\nJavaScriptのIntl APIが依存する5つのコンポーネントが別々のタイミングで更新されることが、テストの不安定さを招く要因であると指摘。環境依存の挙動を理解し、テストの堅牢性を高めるための知見を提供している。","importance":7},{"title":"はじめて LLM の API を本番の機能に組み込んだときの覚え書き ― 個人情報と運用","url":"https://zenn.dev/nextbeat/articles/6c41f470a0bfc5","source":"Zenn","published_at":"2026-11-30 10:41","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"LLM APIを本番機能に組み込む際の個人情報保護と運用設計","summary":"転職支援サービスの職歴要約機能にLLM APIを導入した際の、個人情報保護と運用設計の覚え書き。個人情報を極力渡さないために、実名を記号に置き換えるマスク処理を実装し、AIの推論結果を検証する二段構えのパイプラインを構築しました。\n\nAIが停止してもユーザーの作業を止めないフォールバック設計や、日次の回数制限など、本番運用を見据えた堅実な設計が特徴。個人情報の残留リスクを許容範囲として明記するなど、実務的なリスク管理の重要性が説かれています。","importance":8},{"title":"プログラミングという思考の外化の技法","url":"https://zenn.dev/nobkz/articles/4d939e006d49c2","source":"Zenn","published_at":"2026-11-30 08:49","genre":"other","genre_label":"総合・その他IT","headline":"AI時代におけるプログラミングの本質は「思考の外化」にある","summary":"AIがコード生成を担う現代において、プログラミングの本質を再定義する考察記事。プログラミングを単なるコンピュータへの命令記述ではなく、自身の思考やアイディアをAIが理解可能な形へと変換・外化し、その結果を評価するプロセスであると説く。\n\n計算機科学の歴史を紐解き、ラムダ計算などの概念を通じて、計算手順を記号操作に落とし込むことの重要性を解説。AIに実装を委ねる時代だからこそ、論理的な思考力と、AIの出力を適切に判断・制御する能力がエンジニアにとって不可欠なスキルになると結論づけている。","importance":7},{"title":"Background Agentのharoです。朝会やリリースノートなど色々任されて、言われるたびに賢くなっています","url":"https://zenn.dev/layerx/articles/20261126-haro-clm-automation","source":"Zenn","published_at":"2026-11-30 18:39","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"開発チームの業務を自動化するBackground Coding Agent「haro」の運用","summary":"LayerXのバクラク契約管理チームで運用されているBackground Coding Agent「haro」の事例を紹介。朝会ノート作成やリリースノート下書きなど、チームの定型業務をエージェントに任せ、人間は判断に集中する体制を構築している。\n\n「ブレたら直す」という自己改善システム（self-evolving system）の考え方に基づき、手順書を継続的に更新するループを回すことで、AIエージェントと人間が共存する開発現場のあり方を提示している。","importance":8},{"title":"Cutting DeepStream Latency from 1.2 s to under 150 ms on Jetson","url":"https://zenn.dev/cybercore/articles/27f91c0013a338","source":"Zenn","published_at":"2026-11-30 15:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"NVIDIA JetsonにおけるDeepStreamパイプラインの遅延を1.2秒から150msへ短縮","summary":"エッジAIシステムにおけるリアルタイム処理の最適化事例。NVIDIA Jetson Orin上で動作するDeepStreamパイプラインにおいて、推論速度は十分でもフレーム全体の処理に1.2秒かかるという課題に対し、GStreamerのパッドプローブを用いて各ステージの滞留時間を計測しました。\n\nボトルネックを特定し、パイプラインの構成を見直すことで、遅延を150ms以下まで大幅に短縮することに成功しました。フレームレートだけでなく、個々のフレームの処理時間を追跡することの重要性が示されています。","importance":8},{"title":"Raspberry Pi 4 で Zephyr と Qt 6 を動かす環境を Kubuntu 24.04 で作る","url":"https://zenn.dev/hermit4/articles/zenn-rpi4-setup","source":"Zenn","published_at":"2026-12-01 03:26","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Raspberry Pi 4とZephyr RTOSでQt 6アプリを動かす環境構築手順","summary":"Raspberry Pi 4上でLinuxを介さず、Zephyr RTOS上でQt 6アプリケーションを動作させるための開発環境構築手順を解説。GPUを直接制御するYakoGLや、タッチ入力ドライバの実装を含め、実機で動作させるまでの詳細なステップをまとめている。\n\nRTOSの特性やZephyrの基本概念から、Qtの静的ライブラリ化、バイナリの統合までを網羅。LinuxのGPUドライバを使わない独自構成により、組み込み機器での高度なGUI表示を実現する手法が示されている。","importance":6},{"title":"移動平均クロスの最初の1取引で、自作のバックテストを答え合わせする","url":"https://zenn.dev/zephris/articles/4f4729fa57fc42","source":"Zenn","published_at":"2026-11-30 17:08","genre":"other","genre_label":"総合・その他IT","headline":"移動平均クロス戦略のバックテストを最初の1取引で答え合わせする","summary":"自作のバックテストコードの正当性を確認するため、全期間の累積リターンではなく、最初の1取引の日付・価格・株数を詳細に照らし合わせる手法を解説。移動平均クロスの計算における5つの決まり（価格、開始日、クロス判定、約定タイミング、株数）を定義し、計算ロジックの食い違いを特定する方法を提示している。\n\n架空の銘柄データを用いた練習用ツールを活用し、バックテストエンジンの実装精度を検証するための実践的なアプローチを解説している。","importance":5},{"title":"Node.js × Traefik をデフォルト設定で使うと、keep-alive が切れる瞬間に 502 が出る","url":"https://zenn.dev/qluqlu/articles/102def8b17244b","source":"Zenn","published_at":"2026-11-30 17:33","genre":"web","genre_label":"Web開発・言語","headline":"Node.jsとTraefikのkeep-alive設定不一致による502エラーの解決","summary":"Node.jsとTraefikをデフォルト設定で組み合わせた際に発生する、稀な502 Bad Gatewayエラーの原因と対策を解説。Node.jsのkeepAliveTimeoutとTraefikのidleConnTimeoutのタイミングが重なることで接続が切断される現象に対し、タイムアウト値の大小関係を正すことで解決できることを示している。\n\nアプリログに残らない原因不明の502エラーを、ネットワークレベルのタイムアウト設定で確実に潰すための実践的な知見を提供している。","importance":7},{"title":"mise の Bootstrap 機能で手元のマシンをセットアップする","url":"https://zenn.dev/backpaper0/articles/8a65eb9d98d4fe","source":"Zenn","published_at":"2026-12-01 00:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"miseのBootstrap機能でマシンセットアップを宣言的に自動化する","summary":"ツールバージョン管理ツール「mise」のBootstrap機能を利用し、開発環境のセットアップを宣言的に自動化する方法を紹介。パッケージインストール、設定ファイル配置、サービス管理などを設定ファイル（config.toml）に記述するだけで、環境構築を再現可能にする。\n\nGitのインストールからZshの設定、Rootless Dockerの構築まで、複雑な手続きをタスクとして定義し、コマンド一つで環境を整える手法を解説。macOSやWindowsを含むクロスプラットフォームでの環境構築の効率化に貢献する。","importance":6},{"title":"1か月でAIを2回乗り換えた。それでも仕事の文脈を失わなかった理由","url":"https://zenn.dev/upgradetech/articles/0b3b52ecd807f1","source":"Zenn","published_at":"2026-11-30 14:49","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIを乗り換えても仕事の文脈を維持する「3層構造」の運用術","summary":"AIツールを頻繁に変更しても業務の文脈を失わないための環境構築術。AIとの対話を行う「対話層」、案件の背景や決定事項を記録する「文脈層」、成果物を保管する「成果物層」の3つに情報を分離することを推奨しています。\n\nNotionを文脈層として活用し、AIのメモリー機能やMCP連携を用いることで、対話層のAI（CopilotやClaudeなど）を入れ替えても一貫した前提で作業を継続できます。ツール依存を避け、情報の性質に応じて置き場所を分けることが、AI時代における生産性維持の鍵となります。","importance":8},{"title":"FAX・印刷前の誤字脱字チェックを 14 の LLM で比べたら、文脈の誤りまで拾えたのは Gemini 4 Neon だけだった","url":"https://zenn.dev/toridelaw/articles/4f584b0d7577ba","source":"Zenn","published_at":"2026-11-30 12:26","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"FAX・印刷前の誤字脱字チェックでGemini 4 Neonが文脈誤りを唯一検出","summary":"弁護士事務所における業務効率化のため、PDF原稿の誤字脱字をLLMで自動チェックする仕組みを構築。14のモデルを比較した結果、表面的な誤字だけでなく「原告・被告の取り違え」といった文脈上の誤りを拾えたのはGemini 4 Neonのみでした。\n\nローカルモデルや他のフロンティアモデルと比較し、思考の深さとモデル自体の性能差が検出率に直結することを実証。誤警告を減らすための前処理の工夫や、業務を止めないための運用フローなど、実務へのLLM導入における貴重な知見がまとめられています。","importance":8},{"title":"Vim と Neovim で遊べるローグライクゲーム goda-rogue.vim を作った","url":"https://zenn.dev/shougo/articles/goda-rogue-vim-beta","source":"Zenn","published_at":"2026-11-30 19:33","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Vim/Neovimで遊べる本格ローグライクゲームgoda-rogue.vim","summary":"VimおよびNeovim上で動作する本格的なローグライクゲーム「goda-rogue.vim」を開発。goda.vimフレームワークを用いてGo言語で実装されており、テキストエディタ上で動作しながらも、合成、呪い、店などの本格的な要素を備えている。\n\n画像や音楽を用意せず、テキストのみでゲーム体験を構築するこだわりと、Botを用いたバランス調整など、開発の背景と技術的な工夫を紹介。テキストエディタの可能性を広げるプラグイン開発の好例となっている。","importance":5},{"title":"エージェントと画面の間に AG-UI を推す理由","url":"https://zenn.dev/chot/articles/agui-between-agent-and-ui","source":"Zenn","published_at":"2026-11-30 15:47","genre":"web","genre_label":"Web開発・言語","headline":"AIエージェントと画面をつなぐオープン仕様「AG-UI」の採用理由","summary":"AIエージェントの実行基盤と画面間の通信仕様を統一する「AG-UI」について解説。従来はランタイムごとに異なるイベント形式を変換する処理が開発のボトルネックとなっていました。AG-UIはCopilotKitチームが主導するオープンな仕様で、ツール呼び出しや承認待ちなどのやり取りを標準化します。\n\n筆者は、特定のSDKに依存する形式ではなく、共通規格であるAG-UIを採用することで、ランタイムの変更やライブラリの更新に左右されない堅牢なフロントエンド構築を実現しました。エージェントとユーザーインターフェースを疎結合に保つための重要な選択肢として注目されます。","importance":7},{"title":"Kiro のクラウドセッションからVPC の開発用 DB に接続してみた","url":"https://zenn.dev/aws_japan/articles/6c55ba24245d75","source":"Zenn","published_at":"2026-11-30 13:29","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"KiroのクラウドセッションとVPC接続で安全に開発用DBへアクセスする","summary":"開発者のPCにエージェントを置かず、クラウド上のサンドボックスからVPC内のプライベートなデータベースへ安全に接続する手法を紹介。KiroのクラウドセッションとVPC接続機能を組み合わせることで、ネットワークのセキュリティを維持しつつ、AIエージェントにDBアクセス権限を与えることが可能です。\n\n開発者はブラウザのみで作業でき、DB接続情報もローカルに保持する必要がないため、セキュリティと利便性を両立できます。AWSのインフラ設定からセキュリティグループの構成まで、具体的な手順が解説されています。","importance":7},{"title":"AI 時代のオンボーディング","url":"https://zenn.dev/dress_code/articles/c2daa990d4a52f","source":"Zenn","published_at":"2026-11-30 10:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIを活用して「未知の未知」を解消する効率的なオンボーディング手法","summary":"AIを活用して新しいチームへのオンボーディングを加速させる手法を紹介。いきなり詳細を学ぶのではなく、AIで概要教材（オントロジーマップやポッドキャスト）を作成し、まずは「何が分からないか」を把握する「既知の未知」の状態へ早期に移行するアプローチです。\n\n認知心理学の「事前テスト効果」や「孵化効果」を応用し、能動的に仮説を立ててから説明会に臨むことで、理解のすり合わせを効率化。AIを単なる情報源としてだけでなく、学習プロセスを最適化するパートナーとして活用する新しいオンボーディングの形を提案しています。","importance":7},{"title":"Next.js × FastAPIで作るAI稟議書管理システム ― 設計・実装・品質管理の取り組み","url":"https://zenn.dev/ai_training_nbs/articles/84cc5d19e95dc0","source":"Zenn","published_at":"2026-11-30 09:58","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Next.jsとFastAPIで構築するAI判断支援付き稟議書管理システム","summary":"稟議業務の効率化を目指し、Next.jsとFastAPIを用いたWebシステムを開発した事例。AIによる申請内容の分析と、プログラムによる業務ルール判定を組み合わせ、最終的な承認判断は人間が行う「判断支援型」の設計を採用している。\n\n技術面では、型安全性を重視したNext.jsと、AIライブラリが豊富なFastAPIを分離構成し、PostgreSQLで整合性を担保。開発にはAIを積極的に活用し、テスト環境の分離や品質管理の仕組みを構築した。AIを業務に組み込む際の役割分担や、再現性のあるテスト設計の知見がまとめられている。","importance":8},{"title":"何も起きなければ何もしない GUI ライブラリを、純 Go で作った","url":"https://zenn.dev/bankai_tensei/articles/9843d21a087544","source":"Zenn","published_at":"2026-11-30 10:00","genre":"web","genre_label":"Web開発・言語","headline":"CPU使用率を抑える「何も起きなければ何もしない」GUIライブラリgowaku","summary":"Goで開発されたデスクトップアプリ用UIライブラリ「gowaku」の設計思想と実装を解説。ウィンドウを開いているだけでCPUを消費する既存の即時モードGUIとは異なり、イベント駆動で必要な時だけ描画を行うことで高い効率を実現しています。\n\n状態が変わった箇所だけを計算し直すビルド・レイアウト・ペイントの最適化により、高いパフォーマンスを維持。cgoを使わずにOSやGPUを直接制御する手法や、宣言的なウィジェットツリーの構築方法など、Go言語の特性を活かしたライブラリ開発の知見が詰まっています。","importance":7},{"title":"Aurora Serverless v2 の起動条件と停止条件をちゃんと確認しようと思った話","url":"https://zenn.dev/ncdc/articles/4d8ab113af5ff8","source":"Zenn","published_at":"2026-11-30 09:15","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Aurora Serverless v2の自動停止条件とコネクション管理の注意点","summary":"Aurora Serverless v2が0 ACUへスケールイン（一時停止）しない原因を、Prisma ORMのコネクションプール設定とALBのヘルスチェックの観点から検証したレポート。アプリがDB接続を維持し続けると、ユーザーアクセスがなくても停止しないことが確認された。\n\n結論として、アイドルタイムアウト設定やヘルスチェックのクエリ実行が停止を妨げる要因となる。公式ドキュメントに基づき、停止条件（ユーザー起点のコネクションが一定時間存在しないこと）と再開条件を正しく理解し、適切なタイムアウト設定を行う重要性が示されている。","importance":7},{"title":"【Backlog World 2026】登壇レポ：社内問い合わせをBacklogに移してみた","url":"https://zenn.dev/nexta_/articles/0545d296901514","source":"Zenn","published_at":"2026-11-30 08:43","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"Backlogを活用した社内問い合わせ管理の改善とチーム共創の知見","summary":"Backlog World 2026での登壇レポート。SlackとNotionで属人化していた社内問い合わせ対応をBacklogへ移行し、ステータス管理と部署別優先順位付けによって業務を可視化した事例を紹介している。\n\n登壇を通じて得られた「AI時代におけるPMの役割」や「チームを巻き込むタイミング」についての考察も共有。AIへの委任には人間側のマネジメント能力が不可欠であることや、プロジェクトの初期段階からチームを巻き込むことで当事者意識を醸成する重要性が語られている。","importance":5},{"title":"TrustGraphをローカルで動かしてみる","url":"https://zenn.dev/headwaters/articles/67a260626b467c","source":"Zenn","published_at":"2026-11-30 20:36","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"TrustGraphをローカルで動かし知識抽出と検索アーキテクチャを理解する","summary":"AIエージェント向けのOntology Runtimeである「TrustGraph」をローカル環境で構築し、文書から知識を抽出・検索する仕組みを解説。文書解析、グラフ・ベクトル検索、アクセス制御を組み合わせたアーキテクチャを、実機でのデモを通じて紐解いている。\n\n知識グラフとベクトル検索を統合し、出典の追跡や権限管理を行うことで、AIの回答根拠を明確にする手法を提示。業務知識の構造化と検索精度の向上を目指す開発者にとって有益な知見となっている。","importance":7},{"title":"OPEN前チェック用のSkillをお試しで作ってみた","url":"https://zenn.dev/skiyaki_dev/articles/dae23b8f88954e","source":"Zenn","published_at":"2026-11-30 17:30","genre":"web","genre_label":"Web開発・言語","headline":"AI Skillを活用したサイト公開前チェックの自動化と検証","summary":"Webサイト公開前のチェックシートをAI Skill化し、Claude Code、Codex、GitHub Copilotの3ツールで検証した結果を報告。AIによって指摘内容が異なるため、複数のAIを組み合わせることで確認の精度を高められる可能性を示唆している。\n\nAIの指摘が必ずしも不具合ではないという前提のもと、人間による最終確認を前提とした「サポートツール」としてのAI活用法を提案。Skill作成の過程や改善点についても具体的に言及している。","importance":6},{"title":"WindowsでV100のHBM2を1053 MHzにする：LLM速度と30分連続試験の記録","url":"https://zenn.dev/lube8163/articles/8de822b265503d","source":"Zenn","published_at":"2026-11-30 23:47","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"WindowsでTesla V100のHBM2メモリをオーバークロックする実験","summary":"Windows環境において、Tesla V100のHBM2メモリを定格の877.5 MHzから1053 MHzへオーバークロックする手法を実装・検証。LLM推論速度への影響を測定し、帯域幅の向上は確認できたものの、連続稼働時の安定性やコア制限との兼ね合いから、常用には定格が適しているという結論に至った。\n\nKMDFフィルタードライバーを用いたPLL設定の変更や、ECCエラーの監視など、ハードウェアレベルのチューニング手法を詳細に記録している。","importance":6},{"title":"Gemini Decision 1は画像の文字で答えが動く","url":"https://zenn.dev/acntechjp/articles/zenn-gemini-decision1-verify","source":"Zenn","published_at":"2026-11-30 20:19","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Gemini Decision 1の応答速度と画像内の文字による挙動を検証","summary":"確率のみを返すモデル「Gemini Decision 1」を日本から検証。応答速度が発表値より遅いことや、画像内の文字が判定結果に影響を与える特性を明らかにした。業務利用における判断材料として、遅延や文字への依存度を定量的に評価している。\n\n選択肢ごとの確率やYes/Noの確率を返すモデルの特性を理解し、特に第三者の文字が写り込む可能性のある画像処理や、リアルタイム性が求められる判断業務への適用可否を判断するためのデータを提供している。","importance":7},{"title":"【2026年11月版】Slackアプリの作り方（Deno編）｜開発者登録から本番デプロイまで","url":"https://zenn.dev/shown_it/articles/1b41fee772159b","source":"Zenn","published_at":"2026-11-30 15:04","genre":"web","genre_label":"Web開発・言語","headline":"DenoとSlack CLIを用いたSlackアプリ開発の完全ガイド","summary":"Deno Slack SDKとSlack CLIを活用したSlackアプリの開発手順を解説。開発者登録からサンドボックス環境の構築、通知機能の実装、そして本番環境へのデプロイまでを網羅しています。\n\n特に、ワークフロービルダーでは実現できない複雑な処理をプログラムで実装する方法に焦点を当てています。サンドボックス環境を利用することで、既存のワークスペースに影響を与えずに安全にテストが可能であり、CLIによる認証やデプロイフローを理解することで、効率的なSlackアプリ開発が可能になります。","importance":6},{"title":"S3 TablesのHive移行は不整合ファイルを事前に検出できるか","url":"https://zenn.dev/ariseanalytics/articles/s3tables-hive-migration-policy","source":"Zenn","published_at":"2026-11-30 23:16","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Amazon S3 TablesへのHive移行における不整合ファイルの検出とポリシー","summary":"Amazon S3 TablesへのHiveテーブル移行機能において、移行元データの型不整合を事前に検出する方法と、移行ポリシー（fail/drop/setNull）の影響を検証。計画レビュー機能でサンプルファイルを用いて不整合を検出できる可能性と、ポリシー設定による移行結果の差異を解説している。\n\n移行ジョブの信頼性を高めるための計画レビューの重要性と、不整合発生時の挙動を理解することで、安全なデータ移行を実現するための指針を示している。","importance":6},{"title":"Claude Codeの回答が分からない問題、手応えがあったのは自分で直して「どこが違う？」と聞くことだった","url":"https://zenn.dev/nexta_/articles/3ed734d642d1a7","source":"Zenn","published_at":"2026-11-30 11:30","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeの回答が分からない問題を解決する「自分で直して聞く」手法","summary":"AIエージェントの回答が分かりにくいという課題に対し、様々な試行錯誤を経て最も効果的だった手法を紹介。AIの回答をそのまま読むのではなく、自分で直した文を見せて「どこが違う？」と問い直すことで、AIの理解を深め、回答の質を向上させるアプローチです。\n\n別のAIに読ませる、推敲スキルを通すといった手法よりも、ユーザー自身が能動的にフィードバックを返すプロセスが最も有効であったと報告。AIとの対話において、ユーザー側の関わり方が回答の精度に大きく影響することを示唆しています。","importance":7},{"title":"Flutter Webの入力補助を、もう少し快適にした話","url":"https://zenn.dev/simplex/articles/45024f35486ac4","source":"Zenn","published_at":"2026-11-30 14:23","genre":"web","genre_label":"Web開発・言語","headline":"Flutter WebのSafariにおける日本語入力補助の表示ズレを解消する手法","summary":"Flutter WebをCanvasKitレンダラーで採用した際に発生する、Safari特有の日本語入力補助（下線や選択ハイライト）の二重表示や位置ズレ問題の解決策を解説。Flutter側とDOM側の描画の仕組みの違いが原因であることを特定しました。\n\n解決策として、Flutter側の入力補助を非表示にし、DOM側のtextareaのスタイルと座標をFlutter側の描画と完全に一致させる手法を採用。ブラウザ標準の入力機能を活かしつつ、視覚的な整合性を保つための具体的なCSS調整と座標計算のノウハウが共有されています。","importance":6},{"title":"GPU Lambda ④ cdkd で CDK のまま書く。そして見つけた不具合を直してもらった話","url":"https://zenn.dev/nix/articles/6b7fb169e2a481","source":"Zenn","published_at":"2026-11-30 10:59","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"cdkdを用いたCDKによるGPU Lambda構築と不具合修正の記録","summary":"AWS CLIで構築していたGPU Lambda環境を、cdkdを用いてCDKでコード化する試み。cdkdはCloudFormationを介さず直接デプロイするツールであり、IaCとしての管理効率を向上させます。\n\nGPU設定（AcceleratorConfig）の不足といった課題に対し、issueの起票やPRによる修正を通じて解決したプロセスを共有。Lambdaのデプロイ自動化やキャパシティプロバイダーの管理において、CDKの利便性を活かしつつ、ツール側の不具合にも積極的に貢献するエンジニアリングの姿勢が示されています。","importance":6},{"title":"Gemini のタスク機能で GitHub 連携","url":"https://zenn.dev/8chikuwa3/articles/2fff38dbf1298c","source":"Zenn","published_at":"2026-11-30 09:03","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Geminiのタスク機能とGitHub CLIを活用したIssue・PR操作","summary":"ChatGPTのGitHub連携機能の制限変更に伴い、Geminiのタスク機能（リモートVM）上でGitHub CLI（gh）を動かす代替手段を構築した事例。GeminiのVM環境にghをインストールし、デバイス認証を行うことで、プライベートリポジトリのIssue操作やPRレビューをAI経由で実現した。\n\n認証時にブラウザでの承認が必要となるため、バックグラウンド処理とログからのワンタイムコード取得という工夫を導入している。本格的な開発環境を構築せずとも、AIと対話しながらGitHub上のタスクを効率的に管理できる手法として有用である。","importance":6},{"title":"Astroの<Image />で置いたメインビジュアルが遅れて出るので、priorityでloading=\\\"lazy\\\"を外す","url":"https://zenn.dev/nadarakainc/articles/fc4b3a31f8ca15","source":"Zenn","published_at":"2026-11-30 11:08","genre":"web","genre_label":"Web開発・言語","headline":"Astroのメインビジュアル表示遅延をpriority属性で解消する","summary":"Astroの<Image />コンポーネントが既定で出力するloading=\"lazy\"が、メインビジュアルの表示を遅らせる原因となる問題について解説。LCP（Largest Contentful Paint）を改善するためには、最初の画面に出る画像に対しては遅延読み込みを避ける必要があります。\n\nAstro 5.10.0で追加されたpriority属性を使用することで、loading、decoding、fetchpriorityが最適化され、読み込み開始時刻が早まることを実測データで証明。適切なリソース読み込み設定がWebパフォーマンスに与える影響を解説しています。","importance":6}]};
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
