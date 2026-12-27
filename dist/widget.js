// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-27 13:58:57 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"人知超えるAI、迫る「知能爆発」　思考・判断を明け渡すな - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOUC14AIT0U6A211C2000000/","source":"Hatena","published_at":"2026-12-27 08:37","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"人知を超えるAIの知能爆発と、人間が思考・判断を明け渡さない重要性","summary":"AIが数学の難問を証明するなど、人知を超える能力を獲得しつつある現状と、それに伴う「知能爆発」のリスクを論じた記事。AIが自ら高度なAIを開発する「再帰的自己改善」の可能性に触れ、技術の進歩が加速する中での人間の役割を問い直しています。\n\nAIが科学や技術の主導権を握る時代において、人間が思考や判断をAIに丸投げすることの危険性を指摘。AIと暗黙知の好循環を生み出し、人間が主体的に価値創造に関与し続けるための戦略的な備えが必要であると提言しています。","importance":9},{"title":"Endpoint の鍵を ML-DSA に移す — 鍵を差し替えても、接続先の確認をサーバーに任せない設計","url":"https://zenn.dev/seera/articles/4fd7f35df8c14c","source":"Zenn","published_at":"2026-12-27 11:24","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"耐量子署名ML-DSAへの移行とIdentityサーバーに依存しない鍵管理設計","summary":"P2P基盤「ISEKAI link」において、従来のECDSAから耐量子署名アルゴリズム「ML-DSA」へ鍵を移行する際の設計と実装上の課題を解説。鍵を差し替えても接続先の確認をIdentityサーバーに委ねない安全な設計を追求しています。\n\n鍵の履歴を公開し、回転の言明に署名することで、Identityサーバーが不正な鍵を登録しても接続先を偽装できない仕組みを構築。KERIの事前コミットの考え方を応用し、Endpoint IDと鍵のコミットメントを分離することで、セキュリティを維持しつつ鍵の回転を可能にする高度な認証設計が示されています。","importance":8},{"title":"Go の defer が panic でも実行される仕組み — FUNCDATA とランタイムを読む","url":"https://zenn.dev/wakame_atsushi/articles/d2935554b303fd","source":"Zenn","published_at":"2026-12-27 11:00","genre":"web","genre_label":"Web開発・言語","headline":"Go言語のdeferがpanic発生時にも実行されるランタイムの仕組み","summary":"Go言語において、panic発生時でもdeferによる後始末が実行される仕組みを、ランタイムの実装とFUNCDATAの観点から解説。通常のreturnとpanic時の経路の違いを詳細に追っています。\n\n特に、スタックフレームに直接defer情報を置く「open-coded」方式において、ランタイムがどのように関数値やdeferBitsを見つけ出すかを説明。コンパイラが生成するメタデータ（FUNCDATA）を活用し、スタックを遡りながら後始末を正しく実行するランタイムの高度な制御構造を明らかにしています。","importance":8},{"title":"2026’s Most Viewed Speaker Deck Presentations","url":"https://blog.speakerdeck.com/2026s-most-viewed-speaker-deck-presentations/","source":"Hatena","published_at":"2026-12-27 10:28","genre":"other","genre_label":"総合・その他IT","headline":"2026年Speaker Deckで最も閲覧されたプレゼンテーション50選","summary":"2026年にSpeaker Deckで公開されたプレゼンテーションのうち、閲覧数が多かった上位50件をまとめたリスト。AI、ソフトウェアエンジニアリング、ビジネス、デザインなど多岐にわたる分野の資料が紹介されています。\n\nメルカリの透明性レポートや価格.comのAI刷新事例、Findyの会社紹介資料など、技術トレンドや組織論に関する注目度の高い資料が並んでいます。エンジニアやマネージャーが最新の業界動向やベストプラクティスを把握するためのリファレンスとして活用できるリストです。","importance":5},{"title":"Codexを使って寝てる間に80画面のFlutterアプリをSwift / Kotlinにした話","url":"https://zenn.dev/hazumu/articles/48cc409091d387","source":"Zenn","published_at":"2026-12-27 09:03","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Codexを活用した80画面規模のFlutterアプリからネイティブへの移植","summary":"FlutterからSwift/Kotlinへのネイティブ移行を、Codex（Coding Agent）を活用して効率的に進めた事例。UIと状態管理を分離するMVVMとUDFを採用し、画面単位でテストと挙動の検証を繰り返す手法を解説しています。\n\nFlutter版のWidgetテストをベースに、期待値をJSONで定義してSwift/Kotlin側でも同じテストを通すことで、挙動の整合性を保証。LLMをレビュー主体として活用し、大規模な画面構成の移植を短期間で実現するためのプロンプト設計や環境構築のノウハウが共有されています。","importance":7},{"title":"ID基盤移行の難所は構築ではなく運用だった ― ITIL 5とCOBITを部品に、AI前提の運用を組み立てる","url":"https://zenn.dev/dk_architect/articles/ai-identity-platform-operations","source":"Zenn","published_at":"2026-12-27 08:09","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"ITIL 5とCOBITを部品に構築するAI前提のID基盤運用設計","summary":"グローバル製造業におけるID基盤移行プロジェクトにおいて、AI活用を前提とした運用設計を先行して行った事例。製品の組み合わせによる構築よりも、複雑な運用要件への対応が難所であると定義し、ITIL 5とCOBITをフレームワークとして採用しています。\n\nITIL 5の8つの活動を「形づくる」と「回し続ける」に分類し、AIエージェントと人の役割を明確に紐付けた運用地図を作成。AIを単なるツールではなく、運用プロセスの一部として組み込むための全体像を設計し、アーキテクチャ決定記録（ADR）として残す手法を解説しています。","importance":7},{"title":"2026年 ソフトウェアエンジニアリング全般の振り返りと学び","url":"https://zenn.dev/koyo_k0/articles/323807dceccb8d","source":"Zenn","published_at":"2026-12-26 19:36","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2026年のソフトウェアエンジニアリング、AIによる開発スタイルの変革","summary":"2026年のソフトウェア開発において、AIの性能向上によりコーディングスタイルが根本から変容したことが振り返られた。人間がエディタを開かずプロンプトで指示し、LLMが実装から検証までを完結させるスタイルが主流となっている。\n\n自動化された検証プロセス（UT、静的検証、複数モデルによるレビュー）の強固な構築が不可欠であり、トークンの8割を検証に費やす感覚が重要。AIは実装能力は高いが不具合のトレードオフ設計が苦手なため、人間が検証可能な空間を用意するマネジメント能力が求められる。","importance":9},{"title":"ISTQB の AI 試験はいいぞ。2つの AI 系の試験に合格してみました","url":"https://zenn.dev/bun913/articles/8445f7db219f2f","source":"Zenn","published_at":"2026-12-26 17:05","genre":"other","genre_label":"総合・その他IT","headline":"ISTQBのAI系試験（CT-AI）合格に向けた学習とAI活用法","summary":"ISTQBのAI関連資格「CT-AI（Testing of AI）」に合格した経験を基に、AIを活用した効率的な学習方法が紹介された。図解の少ないシラバスを理解するために、Claudeのアーティファクト機能を用いて全体像を整理し、各章の要約や確認テストを作成する手法が有効である。\n\nAI for Testing（テストにAIを使う）とTesting of AI（AIをテストする）の両面を体系的に学ぶことの重要性を強調。英語試験への挑戦を含め、AI時代に求められる品質保証の知識を体系化する意義について述べている。","importance":5},{"title":"Security Hub を使わずに FSBP の 363 項目を一回りして：30 日・8 本の振り返り","url":"https://zenn.dev/sk8jp/articles/b1d31de93e45d3","source":"Zenn","published_at":"2026-12-27 09:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Security Hubを使わずClaude CodeとFSBP 363項目を点検した30日間","summary":"AWS基礎セキュリティのベストプラクティス（FSBP）363項目を、Security HubのCSPM機能を使わずにClaude Codeと手動で点検し、適合させた30日間の記録。1項目ずつ丁寧に点検し、例外処理のルールを明確化しています。\n\n「設定があること」と「働いていること」の違いを重視し、読み取り専用の道具を用いて安全に点検を実施。不適合の修正や例外設定の記録を徹底することで、後から読み返せる資産としての点検結果を残しました。AIを補助として使いつつ、最終的な判断と設定変更は人間が行うという責任分担の重要性が示されています。","importance":8},{"title":"Rattleのコンパイラを、メモリ16GBのマシンでソースからビルドした","url":"https://zenn.dev/wurly/articles/79662b98599072","source":"Zenn","published_at":"2026-12-27 09:30","genre":"web","genre_label":"Web開発・言語","headline":"メモリ16GB環境でRattleコンパイラをソースからビルドする手法","summary":"Rustに似た言語「Rattle」のコンパイラを、推奨環境（32GB）を下回る16GBのマシンでビルドした記録。Claude Codeを活用し、メモリ消費を抑えるためのラッパー作成や並列数の制限、ビルドプロセスの最適化を行っています。\n\nセルフホスト型のコンパイラをAnTTを用いて段階的にビルドする過程で、メモリを大量消費する箇所を特定し、flockによるスロット制御で同時実行数を管理。リソース制約のある環境でも、再現性と不動点を確認しながら大規模なコンパイラをビルドするための実践的な手法がまとめられています。","importance":6},{"title":"macOSアプリの年齢確認対応、Declared Age Rangeを実機で試してわかったこと","url":"https://zenn.dev/kyome/articles/cf1105e122d9ee","source":"Zenn","published_at":"2026-12-27 02:09","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"macOSアプリの年齢確認対応、Declared Age Rangeの実装と注意点","summary":"2027年施行のカリフォルニア州法に対応するため、Appleが提供する年齢区分要求フレームワーク「Declared Age Range」の実装検証結果が報告された。SwiftUIの環境変数を利用することで、常駐アプリでも容易に年齢確認画面を呼び出せる。\n\n実装上のポイントとして、アプリ側で要求済みフラグを保持せずOSに任せること、Developer ID配布には専用のプロビジョニングプロファイルが必要な点が挙げられる。また、CI環境のXcodeバージョンによる互換性エラーにも注意が必要である。","importance":6},{"title":"緊急メンテ中のCygames『アイドルマスター シンデレラガールズ スターライトステージ（デレステ）』12月28日ついにサービス再開へ。AWS移行含む復旧作業が進行中 - AUTOMATON","url":"https://automaton-media.com/articles/newsjp/20261225-487182/","source":"Hatena","published_at":"2026-12-26 10:05","genre":"other","genre_label":"総合・その他IT","headline":"デレステがAWS移行を含む復旧作業を経て12月28日に再開へ","summary":"緊急メンテナンス中であったCygamesの『アイドルマスター シンデレラガールズ スターライトステージ（デレステ）』が、12月28日にサービスを再開する見通しとなった。AWSへの移行を含む大規模な復旧作業が進められている。\n\n長期間のメンテナンスによりユーザーの関心が高まっていたが、ようやく再開の目処が立ったことで、運営側のインフラ刷新と復旧に向けた取り組みが注目されている。","importance":5},{"title":"AIエージェントを並べれば速くなるか。5週間で776件の質問が、人間の私に集まった","url":"https://zenn.dev/dairab001/articles/sdd-harness-07-human-turn","source":"Zenn","published_at":"2026-12-27 08:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIエージェントの並列運用で発生する人間側のボトルネックと改善策","summary":"AIエージェントを並列稼働させた際に、人間の判断がボトルネックとなる課題を解決した5週間の記録。776件の質問が集まる環境下で、AIのセッション管理と人間の作業フローを最適化しています。\n\n「触るファイルが重ならない」単位でのタスク分割や、AIからの質問フォーマットの厳格化、受信箱による優先順位付けなどを導入。AI同士のメッセージを承認と見なさない等のルールを徹底し、AIの並列数と人間の処理能力のバランスを最適化することで、開発速度を維持しつつ誤操作を防ぐ運用体制を構築しました。","importance":7},{"title":"翼まわりの流れをGNNで予測するなら、ネットワークはどんな形になるのか ― 実装前に調べてみた","url":"https://zenn.dev/otas20261115/articles/gnn-network-structure-airfrans","source":"Zenn","published_at":"2026-12-27 12:04","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"GNNを用いた翼まわりの流れ予測：MeshGraphNetsの構成と実装前の検討","summary":"CFD（数値流体力学）の結果をGNNで予測する際、節点数の異なるメッシュを扱うためのネットワーク構成を検討した記事。DeepMindのMeshGraphNetsを参考に、AirfRANSデータセットを用いた2次元翼型まわりの流れを例題としています。\n\n具体的には、変換NN、更新NN（つながり・節点）、出力NNの役割を整理し、MLPを用いた各層の設計や情報の伝播について考察しています。実装前にネットワークの重み数や情報の到達範囲を可視化することで、メッシュ構造に対するGNNの特性を深く理解し、効率的な実装を目指すための指針を提示しています。","importance":7},{"title":"ベネッセ、全てのデジタルサービス停止　不正アクセスを受け詳細調査 - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOUC260ZV0W6A221C2000000/","source":"Hatena","published_at":"2026-12-26 20:23","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ベネッセ、不正アクセスを受け全デジタルサービスを停止","summary":"ベネッセコーポレーションは、一部の会員サイトで不正アクセスを検知したことを受け、安全性の確認を目的として個人向けおよび学校向けの全デジタルサービスを停止した。進研ゼミやミライシードなど多岐にわたるサービスが影響を受けている。\n\n詳細な調査が進行中であり、被害の全容や個人情報の流出有無については現時点で不明。企業におけるサイバーセキュリティ対策の重要性が改めて浮き彫りとなっており、今後の公式発表が待たれる状況である。","importance":9},{"title":"GitHub - GoogleCloudPlatform/knowledge-compiler: Give AI coding agents persistent, local memory across sessions: compile decks, PDFs, docs, and chats into an OKF v0.3 Markdown wiki and 3D WebGL graph.","url":"https://github.com/GoogleCloudPlatform/knowledge-compiler","source":"Hatena","published_at":"2026-12-26 14:35","genre":"web","genre_label":"Web開発・言語","headline":"AIエージェントの記憶を永続化する「Knowledge Compiler」","summary":"AIエージェントとの対話や複雑なプロジェクトの文脈が、セッション終了とともに失われる課題を解決するツール「Knowledge Compiler」が公開された。PDFやドキュメント、チャット履歴を構造化されたMarkdownライブラリとしてローカルに保存できる。\n\n最大の特徴は、保存した知識を3D WebGLグラフで可視化し、エージェントが長期的なプロジェクトの文脈を保持できる点にある。クラウドバックエンドに依存せず、ローカル環境で完結する設計のため、プライバシーを重視しつつAIの生産性を高めたい開発者にとって有用なツールである。","importance":7},{"title":"力強くブログを108記事アウトプットする日のために eject コマンドで除夜の鐘を作った","url":"https://zenn.dev/j_sakamoto/articles/abdeffd5d52a6d","source":"Zenn","published_at":"2026-12-27 11:46","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ブログ108記事投稿イベントに向けたejectコマンドによる除夜の鐘システム","summary":"年越しのブログ投稿イベント「108記事アウトプット」に合わせ、記事投稿をトリガーに光学ドライブのトレイを開閉して鐘を鳴らす物理的な仕組みを構築した個人開発の記録です。\n\nWeb API経由でwebhookコマンドを呼び出し、シェルスクリプトでejectコマンドを実行する仕組みを実装。物理的な鐘の代わりにトレイの開閉と効果音を組み合わせ、さらにインターネット経由で外部からの投稿を検知できるよう構成しています。技術的な遊び心と、イベントを盛り上げるための工夫が詰まった工作事例です。","importance":4},{"title":"ビル・ゲイツが警鐘「AIで仕事は永久に失われる」　リスキリングが無意味になる時代の生存戦略 | Forbes JAPAN 公式サイト（フォーブス ジャパン）","url":"https://forbesjapan.com/articles/detail/109990","source":"Hatena","published_at":"2026-12-26 16:39","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"ビル・ゲイツが警鐘、AIによる仕事の永久喪失と生存戦略","summary":"AIの急速な進化により、従来のリスキリングの枠組みを超えて仕事が永久に失われる可能性についてビル・ゲイツが警鐘を鳴らしている。AIエージェントを使いこなすスキルを習得するだけでは不十分な時代が到来している。\n\n単なるツール利用から、AIと共存しつつ人間独自の価値を再定義する生存戦略が求められている。キャリアコーチの助言を鵜呑みにするのではなく、AIが代替できない創造性や人間関係の構築など、本質的な能力開発へのシフトが必要である。","importance":8},{"title":"MacのGPUで円周率10億桁を5.55秒で計算した（Claude執筆）","url":"https://zenn.dev/pascaljp/articles/metal-pi-1-billion-digits","source":"Zenn","published_at":"2026-12-27 11:08","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"M4 Max搭載MacのGPUを活用し円周率10億桁を5.55秒で計算","summary":"Apple Silicon（M4 Max）のGPU性能を最大限に引き出し、円周率10億桁を5.55秒で計算したプロジェクトの記録。Claudeをエージェントとして活用し、設計から実装、テストまでを自動化・最適化しています。\n\nChudnovskyの公式を用い、メモリ上でFFTによる巨大整数の掛け算を高速化することで、SSDへの書き出しを行わずに計算を完結させています。CPUとGPUがメモリを共有するApple Siliconの特性を活かし、メモリ帯域の限界に挑む過程と、エージェントによる開発の効率性が示されています。","importance":7},{"title":"ARTEXをはじめとするAI攻撃基盤（AOF）を、ハニーポット3台で検知したい","url":"https://zenn.dev/gumilian/articles/6208f01e20fcf3","source":"Zenn","published_at":"2026-12-26 22:02","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AI攻撃基盤（AOF）の脅威に対しハニーポットで検知を試みる","summary":"AIエージェントが自動で攻撃を行う「AOF（Agentic Offensive Framework）」の脅威に対し、個人環境での検知手法が検討された。SSL-VPNやWordPress等を模したハニーポットを運用し、約232万件の記録からAIによる攻撃の兆候を分析している。\n\n送信元回数や「思考時間」のみに頼る検知は不十分であり、応答内容を読み取って次の行動に移るAI特有の動きを追跡する必要がある。AOFの実物に対する有効性は未知数だが、攻撃者の動きに合わせた検知ルールの構築が重要であると結論付けている。","importance":8},{"title":"RailsアプリをRoundHouseとSpinelでバイナリにしてRails・Goと比較してみた","url":"https://zenn.dev/okamyuji/articles/spinel-roundhouse-rails-go-postgres-bench","source":"Zenn","published_at":"2026-12-26 18:09","genre":"web","genre_label":"Web開発・言語","headline":"RailsアプリをRoundHouseでバイナリ化し性能を比較検証","summary":"Railsアプリのコードを維持したままネイティブバイナリに変換する「RoundHouse」と「Spinel」の性能検証が行われた。変換後のバイナリはRails単体と比較して処理性能が向上したが、Go言語と比較すると依然として大きな差があることが判明した。\n\n動的な機能が多いRailsを静的なバイナリに変換する際の制約や、SQLの渡し方・GC設定による最適化の余地について考察。Railsの資産を活かしつつ性能改善を図る選択肢として興味深いが、現状ではGoへの書き換えには及ばないという結果となった。","importance":6},{"title":"【第6回】3COINSの「スマホ用サブモニター」をお天気モニターにしてみた〜ESP32を使ってiPhone/Mac無しで表示 | Touch Lab - タッチ ラボ","url":"https://touchlab.jp/2026/12/3coins-sub-monitor-weather/","source":"Hatena","published_at":"2026-12-27 01:07","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"3COINSのサブモニターをESP32で自律型お天気モニターに改造","summary":"3COINSの「スマホ用サブモニター」を、PCやスマホを接続せずに単体で天気予報を表示するデバイスへと改造した事例。マイコンボード「XIAO ESP32S3」を採用し、Wi-Fi経由で気象庁のJSONデータを取得・描画することで、常時表示可能なモニターを実現した。\n\n気象庁の予報を転載する際のルールを遵守しつつ、低消費電力でどこにでも設置可能な環境を構築。Claudeを活用してC言語のコードを生成・最適化することで、ハードウェアの知識が浅くても高度な電子工作が可能であることを示した。","importance":5},{"title":"投資界隈の「逆神」を数理モデルで考えてみた","url":"https://zenn.dev/ageonsen/articles/d1a97a62989d29","source":"Zenn","published_at":"2026-12-27 11:55","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"投資界隈の「逆神」現象を数理モデルと進化ゲーム理論で解明する","summary":"投資系インフルエンサーの中でも、予想が外れ続けることで逆に注目を集める「逆神」という現象を、数理モデルを用いて分析した記事。フォロワー数と予測能力の相互作用を、進化ゲーム理論の枠組みでモデル化しています。\n\n発信者の予想に対するフォロワーの順張り・逆張り行動が、実際の価格変動に影響を与え、それがさらなる評価の更新やフォロワーの増減を招くという自己参照的なループを考察。コイントスのようなランダムな予想であっても、フォロワーの売買行動が市場に影響を与えることで、逆神が成立しうるメカニズムを数理的に示唆しています。","importance":5},{"title":"さよならローカルCLI、Claude Projectsへようこそ","url":"https://zenn.dev/karamage/articles/0ef44d8437e7b7","source":"Hatena","published_at":"2026-12-26 19:29","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ローカルCLIからClaude Projectsへの移行による開発マネジメントの進化","summary":"個々のエージェントを手元で制御するCLIベースの開発から、クラウド上でプロジェクト全体をマネジメントする「Claude Projects」への移行が推奨されている。単なるツール変更ではなく、エンジニアが扱う抽象レベルが一段上がったことを意味する。\n\nProjectsはクラウド実行基盤と統合され、ゴール・原則・検証条件を渡すことでAIが自律的に作業を完結させる。成功の鍵は、テストハーネスや判断基準（SECURITY.md等）をリポジトリに同梱し、AIが自己検証できる環境を整えることにある。","importance":8},{"title":"イメージスキャンで見つかった脆弱性の対応順をランタイム情報とAIで決める - Timee Product Team Blog","url":"https://tech.timee.co.jp/entry/2026/12/26/163047","source":"Hatena","published_at":"2026-12-26 19:58","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ランタイム情報とAIを活用した脆弱性対応の優先順位付け","summary":"コンテナイメージスキャンの結果に対し、ランタイムコンテキストを考慮して脆弱性対応の優先順位を決定する手法が紹介された。単なるCVSSスコアだけでなく、実際に本番環境でパッケージが読み込まれているか等の実行環境情報を加味する。\n\nAmazon Inspectorの「runtime reachability」判定や、SSVC（Stakeholder-Specific Vulnerability Categorization）の考え方を活用。DatadogとDevinを組み合わせることで、リスクの高い脆弱性にリソースを集中させる自動化フローを構築している。","importance":8},{"title":"AI駆動開発 CIとE2Eがボトルネックになったので、E2E Analyzerを作った","url":"https://zenn.dev/egu777/articles/why-i-built-e2e-analyzer","source":"Zenn","published_at":"2026-12-26 13:51","genre":"web","genre_label":"Web開発・言語","headline":"AI駆動開発のCIボトルネックを解消するE2E Analyzer","summary":"AIエージェントによる開発の並行化が進む中、E2Eテストの実行待ちやCIの失敗原因特定が新たなボトルネックとなっている。本記事では、Playwrightのテスト実行結果を分析し、効率的なデバッグを支援するCLIツール「E2E Analyzer」を紹介する。\n\nテストの実行ログを解析して、再試行を含む所要時間や失敗の傾向を可視化することで、エージェントに修正を依頼する際の判断材料を提供する。CIの待ち時間を短縮し、開発サイクルを加速させるための実践的なアプローチとして、AI時代の開発フローにおける重要な知見を提示している。","importance":7},{"title":"Meta Muse Gadgets｜ESP32やRaspberry PiでAIエージェント用デバイスを自作できるオープンソースSDK - TALPKEYBOARD BLOG","url":"https://www.talpkeyboard.com/entry/meta-muse-gadgets-open-source-esp32-raspberry-pi-ai","source":"Hatena","published_at":"2026-12-26 12:39","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"MetaのAIエージェント「Muse」を自作デバイスで動かすSDK","summary":"MetaがパーソナルAIエージェント「Muse」と連携するデバイスを自作するためのプロジェクト「Muse Gadgets」を公開した。ESP32やRaspberry Piなどの汎用ハードウェアを利用し、音声対話やコマンド実行が可能なAIインターフェースを開発できる。\n\nSDKとファームウェアがオープンソースで提供されており、M5Stackなどの開発ボードを用いた製作例も紹介されている。家庭内のIoT機器とMuseを接続する「Muse Home Link」などのデバイスも展開されており、AIを物理的なデバイスと融合させるためのエコシステムが整備されつつある。","importance":6},{"title":"AI 時代のソフトウェアエンジニアの生き方と学び方","url":"https://zenn.dev/knowledgework/articles/5ac6eb1e8ad4b2","source":"Hatena","published_at":"2026-12-25 23:47","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代のソフトウェアエンジニアに必要なのは「狂気」と「発酵」","summary":"AIがコードを書く時代において、エンジニアの価値がどう変化するかを考察。記憶や思考をAIに外部化しすぎると主体性を失うと警鐘を鳴らす。\n\nAIとの対話には基礎知識や論理力が不可欠であり、経験を頭の中で「発酵」させることで独自の知見が生まれると説く。また、AIには代替できない「自分だけが成し遂げたいという狂気」こそが、これからのエンジニアにとって最も重要な資質であると結論づけている。","importance":8},{"title":"さくらのAI Engineで学ぶナレッジグラフとオントロジー","url":"https://zenn.dev/sakura_internet/articles/40f1f3884c0d59","source":"Hatena","published_at":"2026-12-26 15:32","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RAGの限界を突破するナレッジグラフとオントロジーの活用術","summary":"ベクトル検索型RAGは社内文書の検索に便利だが、複数の文書にまたがる質問や、帳票のような構造化データの扱いに弱点がある。本記事では、その解決策として「ナレッジグラフ」と「オントロジー」の導入を解説する。\n\nナレッジグラフは物事の関係性を点と線でつなぐ手法であり、オントロジーはそれらを定義する約束事である。これらを組み合わせることで、AIが情報の文脈を正しく理解し、推論に基づいた回答が可能になる。概念解説からハンズオンまで、RAGの精度向上を目指すエンジニアに向けた実践的なガイドとなっている。","importance":8},{"title":"GDAL 3.14 のリリースノートを眺めてみる","url":"https://zenn.dev/mierune/articles/a23e974380cfdf","source":"Zenn","published_at":"2026-12-27 11:35","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"GDAL 3.14の新機能：PMTiles対応や多次元ラスター処理の強化","summary":"GISデータ処理ライブラリ「GDAL」の次期バージョン3.14における主要な新機能と変更点を解説した記事。ラスターデータのPMTiles読み書き対応や、Zarrベースのストレージエンジン「Icechunk」のサポートなど、最新の地理空間データフォーマットへの対応が強化されています。\n\nまた、CLIツールへの機能追加として、多次元ラスターの投影変換やパイプライン処理、データ比較コマンドなどが紹介されています。特にGeoZarr等の慣習との差異を埋める機能など、実務でのデータ変換や管理を効率化するアップデートが網羅されています。","importance":6},{"title":"ダークファクトリーを作るためのメンタルモデルと実装例","url":"https://zenn.dev/ito/articles/a1631a5b666a67","source":"Zenn","published_at":"2026-12-26 01:10","genre":"web","genre_label":"Web開発・言語","headline":"業務完全自動化を目指す「ダークファクトリー」のメンタルモデル","summary":"ソフトウェアエンジニアリングの自動化を突き詰めた概念「ダークファクトリー」についての考察。AIエージェントを導入するだけでなく、個々の業務を抽象化し、設定可能な共通基盤として定義することで、真の自動化が可能になると説く。\n\nロールやタスクの出どころ、ルーチンワークなどを言語化し、ハートビート（定期的な思考）やイベントドリブンな仕組みでAIを動かす実装例を提示。AIに丸投げするのではなく、業務の構造を理解し、自動化の仕組みを設計するエンジニアの視座が重要であると強調している。","importance":7},{"title":"会議用イヤホンは「マイク」で選ぶ ── Claudeに評価アプリを作らせて店頭で20分比較した","url":"https://zenn.dev/ux_xu/articles/dd0640f9ac4c33","source":"Zenn","published_at":"2026-12-25 11:40","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Claudeに評価アプリを作らせて会議用イヤホンを比較","summary":"会議用イヤホンの録音品質を比較するため、Claudeに専用の評価アプリを開発させ、店頭で20分間の比較検証を行った。会議アプリと同じ通話用プロファイルで録音する仕組みを構築し、周囲のノイズ環境下でのマイク性能を客観的に評価した。\n\n結果、Anker Soundcore Liberty 5 Proが圧倒的なノイズ除去性能を示した。AIを活用して自分専用の検証ツールを短時間で作成し、意思決定を迅速化する手法は、先端的なAI活用の一例である。","importance":7},{"title":"テストが上手な開発組織をつくるQAエンジニアへ - freee Developers Hub","url":"https://developers.freee.co.jp/entry/freee-qa-advent-calendar2026-day25","source":"Hatena","published_at":"2026-12-25 11:33","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"QAエンジニアが目指す「テストが上手な開発組織」","summary":"開発のボトルネックがコーディングから検証へ移る中、QAエンジニアだけで品質を守るやり方は限界を迎えている。freeeでは、開発エンジニア自身がテストを担えるようにする「EngQA」や「QAコーチ」といった取り組みを進めている。\n\nテストレシピを用いてテストレベルを明確化し、QAフェーズのテスト量を減らすことで、開発スピードを維持しつつ品質を担保する組織への変革を目指している。AI時代におけるQA組織の役割再定義の重要性が説かれている。","importance":8},{"title":"16GBのMacBook Air、19.5GBのAIが4.8GBで動く。毎秒102トークン、無料で使える","url":"https://gori.me/macbookair/174212","source":"Hatena","published_at":"2026-12-26 11:14","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"MacでAIが爆速化、19.5GBのモデルを4.8GBに圧縮する「Neutrino-2」","summary":"Fermion Researchが公開した「Neutrino-2」は、264億パラメータのAIモデルを4.8GBまで圧縮し、MacBook Airなどの環境で高速な推論を可能にする技術だ。公式版の性能を約99%維持しつつ、メモリ使用量を大幅に削減している。\n\nM3以降のAppleシリコンに最適化されており、ローカル環境でのAI活用を加速させる。長文処理時もメモリ消費を抑える工夫がなされており、クラウドに頼らず手元のマシンで高性能なAIを動かしたいユーザーにとって、非常にインパクトのある技術革新である。","importance":9},{"title":"WindowsのSSD、実は「HDD時代の命令」を変換して動かしていた。本来の速さを引き出す新ドライバー、Windows 11にも導入へ - すまほん!!","url":"https://smhn.info/202612-windows-11-native-nvme-driver-scsi-translation","source":"Hatena","published_at":"2026-12-26 10:25","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"WindowsのSSD性能を解放する新ドライバー「ネイティブNVMe」","summary":"Microsoftは、NVMe SSDへの命令をSCSIコマンドに変換せず直接送る新しいドライバーを、Windows 11に導入する計画を進めている。これにより、従来の変換処理によるオーバーヘッドが解消され、読み書き速度の向上とCPU負荷の軽減が期待できる。\n\nサーバー向けにはすでに導入が進んでおり、一般PC向けにもInsider版での試験が開始されている。NVMe本来の性能を引き出すこの変更は、長年HDD時代の規格に縛られていたWindowsのストレージ処理を根本から改善する重要なアップデートとなる。","importance":8},{"title":"なぜ「全部E2Eにする」という考えにこれほど心を躍らされているのか","url":"https://zenn.dev/ubie_dev/articles/42b611fb439c4b","source":"Zenn","published_at":"2026-12-25 10:08","genre":"web","genre_label":"Web開発・言語","headline":"E2Eテストを重視する潮流とAIによる自動化の進化","summary":"「単体テストを捨ててE2Eテストに注力すべき」という議論が活発化している。E2Eテストはユーザーの実際の振る舞いを検証できるため、アプリケーションの品質担保において高い信頼性を与える。\n\nかつては遅く不安定だったE2Eテストも、テストツールの洗練とAIによる記述・検証の自動化により、現実的な選択肢となった。目的を記述すればLLMが操作を判断するような環境が整い、E2Eテストのカバレッジを「ユーザーの振る舞い」ベースで拡大できる時代が到来している。","importance":8},{"title":"「脱React Native」の時代に、あえてネイティブアプリをReact Nativeで全部書き直した","url":"https://zenn.dev/tellernovel_inc/articles/native-to-react-native","source":"Zenn","published_at":"2026-12-25 13:05","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ネイティブアプリをReact Nativeで全面刷新した理由","summary":"9年間SwiftとKotlinで運用してきた小説投稿アプリを、React Native（Expo）で全面書き直した事例。少人数の体制でiOS/Android/Webの9プラットフォームを運用する負担を軽減するため、技術スタックをTypeScriptに統一した。\n\n既存のBrownfield構成を廃止し、一気に差し替える手法を採用。ロジックの共通化による安心感や、開発体験の向上といったメリットを享受している。クロスプラットフォーム化が開発効率に与える影響を実証した。","importance":6},{"title":"大半の現役世代は社会に支えられていない｜八月革命","url":"https://note.com/clean_macaw118/n/n3b44cacd76d0","source":"Hatena","published_at":"2026-12-26 03:09","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"現役世代の負担超過を経済的帰着から読み解く","summary":"日本の税・社会保障制度において、現役世代が政府から受け取る給付よりも支払う税・社会保険料の方が多い「負担超過」の問題を、経済的帰着の観点から推計した記事。独身男性は年収277万円を超えると負担超過になるなど、世代や属性による収支格差が浮き彫りになった。\n\n法人税や社会保険料の負担が最終的に労働者に転嫁されるという経済学的な視点を取り入れ、既存の法定帰着に基づく推計とは異なる分析を行っている。日本の再分配制度の構造的な課題を指摘する重要な論考である。","importance":6},{"title":"AI時代のエンジニアのキャリアを考える: 計算をやめた人間は、何をするようになったか","url":"https://zenn.dev/deepgroove_blog/articles/89eb867105ef99","source":"Zenn","published_at":"2026-12-25 14:23","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI時代にエンジニアが担うべき「価値」と「責任」","summary":"かつて「コンピュータ」が人の職業であったように、AIの普及により「コードを書く」という作業は機械の仕事へと移行しつつある。エンジニアのキャリアは、単なる実装者から、業務の課題を整理し、価値を定義する役割へと変化が求められている。\n\nAIは「どうやるか」という方法の実現には長けているが、業務の理想を定義し、その結果に対して責任を負うことは人間にしかできない。AIが上流工程を担うほど、人間が「決める」ことの重要性が増していく。","importance":9},{"title":"CI/CD をコツコツ改善したら、半分の時間になった","url":"https://zenn.dev/my_vision/articles/2026-ci-improvement","source":"Hatena","published_at":"2026-12-25 20:12","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"CI/CDの継続的な改善でデプロイ時間を半減させた事例","summary":"開発組織において、CI/CDのボトルネックを解消するための改善活動が成果を上げている。テストの並列化、ビルドキャッシュの最適化、検証環境へのデプロイ効率化などを積み重ねた結果、CI時間を4割、デプロイ時間を6割短縮することに成功した。\n\n特に、AIを活用したコードレビューやテスト戦略の見直しを並行して進めることで、開発全体のリードタイムを大幅に削減している。地味な改善の積み重ねが、エンジニア全体の生産性に直結する好例である。","importance":7},{"title":"Googleフォトは使いにくい──ありがたいけどね。","url":"https://ascii.jp/elem/000/004/464/4464599/","source":"Hatena","published_at":"2026-12-26 09:25","genre":"web","genre_label":"Web開発・言語","headline":"Googleフォトの使いにくさを解消するChrome拡張「HG3トレイ」","summary":"GoogleフォトからSNSやドキュメントへ写真をドラッグ＆ドロップで直接渡せないという不満を解消するため、ブラウザの右側に一時的な写真置き場を作るChrome拡張機能「HG3トレイ」が開発された。\n\n写真の一時保存、並べ替え、動画からの静止画切り出しなど、クリエイティブな作業を効率化する機能が盛り込まれている。既存のUIに不満がある場合、AIを活用して自らツールを開発し、ワークフローを改善するというエンジニアらしい解決策の好例である。","importance":4},{"title":"アキバの2026年10大ニュース投票結果発表、首位は秋以降に急騰が止まらないメモリの相場に関するニュース","url":"https://akiba-pc.watch.impress.co.jp/docs/sp/2168247.html","source":"Hatena","published_at":"2026-12-26 08:52","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"アキバの2026年10大ニュース、首位はDDR5メモリの価格高騰","summary":"AKIBA PC Hotline!が実施した「アキバの2026年10大ニュース」投票の結果が発表された。1位は「DDR5メモリの価格高騰」で、秋以降の急激な値上がりが多くのPCユーザーの関心を集めた。\n\nメモリ価格の乱高下に対し、ショップ側が正規流通していなかったメーカーの製品を取り扱うなどの対応策を講じているが、抜本的な解決には至っていない。PCパーツ市場の不安定さが、自作PCユーザーにとって大きな懸念事項となっていることが浮き彫りとなった。","importance":3},{"title":"マケデコアドベントカレンダー2026 まとめ＆考察","url":"https://zenn.dev/gamella/articles/cc5422b3edc4bf","source":"Zenn","published_at":"2026-12-26 11:13","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI投資戦略の限界と「人間のエッセンス」の重要性","summary":"「マケデコアドベントカレンダー2026」のまとめ記事。AIによる投資戦略の自動生成が普及する中、単なる自己改善ループだけでは実運用で失敗する事例が多数報告された。\n\n成功の鍵は、AIが苦手とする「平均からの逸脱」やドメイン知識の注入など、人間による戦略設計にあることが浮き彫りとなった。過去の失敗事例の共有や、消えたエッジの再評価など、コミュニティを通じた知見の蓄積が、AI時代の投資戦略開発における重要な指針となっている。","importance":5},{"title":"Gemini Live APIやGPT-Liveの日本語は、文字起こしと声が違うことがある","url":"https://zenn.dev/koromo_io/articles/realtime-voice-api-japanese-phone-benchmark","source":"Zenn","published_at":"2026-12-27 05:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Gemini Live API等の音声対話で文字起こしと実際の音声が乖離する現象","summary":"Gemini Live APIやGPT-Liveなどの音声対話APIにおいて、返答の文字起こしログと実際の音声出力が一致しないケースが確認された。電話の受付業務への適用を想定した検証の結果、文字起こしでは正答でも、実際の音声では日時や氏名を取り違える事象が複数発生した。\n\nAPIが返す文字ログのみを信頼して「正しく復唱した」と判断するのは危険である。音声認識モデルによる事後検証は絞り込みには有効だが、完全ではない。実運用ではログの文字情報だけでなく、実際の音声出力を確認するプロセスが不可欠である。","importance":7},{"title":"モンスト DB の Aurora 移行奮闘記","url":"https://zenn.dev/mixi/articles/3f3206091ff47f","source":"Zenn","published_at":"2026-12-25 16:01","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"モンストのMariaDBからAuroraへの大規模移行奮闘記","summary":"数百台規模のオンプレミスMariaDBサーバーを、AWS Auroraへ段階的に移行した事例。AWS DMSを活用し、データの一致性や切り戻し手順を徹底して整備した。\n\n移行中にはタイムアウト設定やデッドロック、DMSのバージョン起因のエラーなど多くの課題に直面したが、設定の最適化や代替手段の活用により、ユーザーデータの消失なく全移行を完了させた。大規模データベース移行におけるリスク管理と検証の重要性が示されている。","importance":7},{"title":"I changed 3 Android settings and stopped carrying a power bank everywhere","url":"https://www.makeuseof.com/changed-android-settings-stopped-carrying-power-bank/","source":"Hatena","published_at":"2026-11-17 11:06","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Androidの設定変更でバッテリー消費を劇的に改善する手法","summary":"Android端末のバッテリー持ちを改善するための3つの設定変更を紹介。位置情報サービス内のWi-FiおよびBluetoothスキャンをオフにすることで、バックグラウンドでの無駄な通信を抑制する。\n\nさらに、アプリのバッテリー使用権限を「制限付き」に設定し、バックグラウンドでの同期を抑制することで、プロセッサの無駄な稼働を防ぐ。また、不安定な5G接続を避ける設定も有効であり、これらを組み合わせることでモバイルバッテリーを持ち歩く必要がなくなった。","importance":4},{"title":"デザイナーとエンジニアは筋トレをしなさい","url":"https://zenn.dev/appleworld/articles/53a1b755ef810c","source":"Zenn","published_at":"2026-12-25 20:32","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"デザイナーとエンジニアに筋トレを推奨する5つの理由","summary":"デスクワーク中心のデザイナーやエンジニアにとって、筋トレは単なる健康維持以上の価値がある。没頭しがちな作業による座りすぎのリスクを軽減し、首や肩の慢性的な痛みを和らげる可能性がある。\n\nまた、AI活用で「作業」が効率化される中、人間には「判断」という重い役割が残る。筋トレは集中力や判断力を高め、精神的な安定にも寄与する。週30〜60分程度の短時間からでも、仕事への向き合い方やルーティン化の能力が向上する効果が期待できる。","importance":5},{"title":"Gemini Live API で音声入力アプリを自作――Rust から SDK なしで接続するときのはまりどころ5つ","url":"https://zenn.dev/zenkoku/articles/20c3ced7a3824f","source":"Zenn","published_at":"2026-12-26 22:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RustからGemini Live APIへ接続する際の実装ノウハウと注意点","summary":"公式SDKが存在しないRust環境からGemini Live API（WebSocket）を利用して音声入力アプリを自作する際の実装ノウハウが公開された。SDKの通信内容をキャプチャしてプロトコルを解析し、WebSocket経由でJSONを送受信する実装を行っている。\n\nTLS接続の有効化、メッセージの順序制御、手動VAD（プッシュトゥトーク）の採用など、公式ドキュメントだけでは不明瞭な「はまりどころ」を詳細に解説。特に、APIキーの秘匿やモデル名の指定方法など、実運用で必須となる技術的知見がまとめられている。","importance":7},{"title":"VirtualBoxのVMにSSH接続する：ポートフォワーディングから固定IPへ（ネットワーク設定の一覧付き）","url":"https://zenn.dev/mutsu_zenn/articles/557ac2f2f0a16f","source":"Zenn","published_at":"2026-12-27 07:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"VirtualBoxのVMへのSSH接続：ポートフォワーディングから固定IP設定まで","summary":"VirtualBox上のAlmaLinux VMに対し、WindowsからSSH接続するための手順をまとめた備忘録。NAT環境でのポートフォワーディング設定と、より柔軟なホストオンリーアダプターを用いた固定IP接続の2つの手法を解説しています。\n\nポートフォワーディングによる簡易的な接続から、複数台のVMを並べる現場に近い構成を見据えたネットワーク設定までを網羅。SSH接続の利便性を高めつつ、VirtualBoxのネットワーク機能の特性を理解するための実践的なガイドとなっています。","importance":4},{"title":"Give your cursor a purrsonality","url":"https://www.catcursor.space/","source":"Hatena","published_at":"2026-12-25 17:38","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"デスクトップのカーソルを猫に変えるアプリ「Cat cursor」","summary":"マウスカーソルを小さな猫に変えるデスクトップアプリ。猫はポインターに合わせて歩き、クリックすると叩き、停止すると昼寝をするというユニークな挙動を見せる。\n\n5ドルの買い切り型で、色やサイズの変更、サウンドのオンオフが可能。Linux（X11/Wayland）環境に対応しており、デスクトップ環境をカスタマイズしたいユーザー向けの遊び心あるツールである。","importance":2}]};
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
