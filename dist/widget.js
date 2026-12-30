// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-31 08:30:14 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"グーグル、不正アクセスでGeminiのコードが流出　「Gemini 4 Carbon」など","url":"https://www.watch.impress.co.jp/docs/news/2168741.html","source":"Hatena","published_at":"2026-12-30 15:09","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Googleのテスト環境への不正アクセスでGeminiコードが流出","summary":"Googleは、従業員の認証情報が悪用された不正アクセスにより、AIモデル「Gemini 4 Hydrogen」および「Gemini 4 Carbon」のコードが流出したと発表しました。テスト環境への侵入であり、ユーザーデータやトレーニングデータへの影響はないとしています。\n\n最新のフロンティアモデルのコード流出は、AI企業を標的とした攻撃の深刻さを浮き彫りにしました。Googleはセキュリティフレームワーク「SAIF」による防御強化と、業界全体での脅威インテリジェンス共有の重要性を強調しています。","importance":10},{"title":"Claude Code の hook で git push と .env の読み取りを止める設定","url":"https://zenn.dev/bytekiln/articles/a9ed5f2c65357d","source":"Zenn","published_at":"2026-12-31 06:20","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeでgit pushや.env読み取りを機械的に防ぐ設定","summary":"AIエージェントにコードを任せる際、誤操作を防ぐための安全対策を解説。設定ファイル（.claude/settings.json）のdeny設定だけではサブコマンドのオプション指定などを防げないため、PreToolUse hookを併用してシェルコマンドを監視する手法を提案しています。\n\n具体的には、BashやPowerShellで実行されるコマンドをフックし、特定の操作を終了コード2でブロックする仕組みを構築します。また、設定が正しく機能するかを確認するためのテストコードの作成方法や、AIが動く環境に認証情報を置かないといった根本的なセキュリティ対策の重要性についても言及しています。","importance":8},{"title":"AIでブラウザゲームを作ってみた。戦闘機の3Dモデル生成からCloudflareでの公開まで","url":"https://zenn.dev/fmbro0203/articles/8c7f9a3187b629","source":"Zenn","published_at":"2026-12-31 02:54","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AIエージェントと作るブラウザゲーム：3Dモデルから公開まで","summary":"AIエージェント（Codex）を活用し、戦闘機で飛行するブラウザゲームを開発した過程を詳述。3Dモデルの生成から、WebGL 2とCanvas 2Dを用いた描画、物理演算、敵機の挙動実装までをAIと対話しながら進めています。\n\nAIに丸投げするのではなく、Playwrightを用いたテストコードの作成や、検証結果のドキュメント化を指示することで品質を担保。Cloudflareでの公開までの一連の流れを通じて、AIを活用した個人開発の可能性と、人間による仕様策定・検証の重要性を実証しています。","importance":8},{"title":"色つきアニメの可逆圧縮を自作して、既存7形式と比べた","url":"https://zenn.dev/shiba_prog/articles/0aa43184676ee5","source":"Zenn","published_at":"2026-12-31 00:16","genre":"other","genre_label":"総合・その他IT","headline":"色つきアニメの可逆圧縮コーデックを自作し既存形式と比較","summary":"白黒線画アニメの可逆圧縮手法を24bit RGBの色つきアニメに拡張した自作コーデック「linecodec」の検証結果。コンテキスト混合を用いた予測と算術符号化により、既存の7形式（JPEG XLやAV1など）と比較して高い圧縮率を達成しました。\n\nベタ塗り部分の効率的な圧縮や、動き補償の工夫により、特定の素材で既存形式を上回る性能を示しています。実用的な動画形式ではないものの、圧縮技術の探求として、AIを活用した試作や評価設計のプロセスが詳細に記録されています。","importance":6},{"title":"AIにE2Eを任せると不具合を見逃すのか？ 20体分の依頼でPlaywrightとe2eを比べた","url":"https://zenn.dev/egu777/articles/e2e-analyzer-ai-replay","source":"Hatena","published_at":"2026-12-30 21:35","genre":"web","genre_label":"Web開発・言語","headline":"AIエージェントによるE2Eテストの精度と課題を検証","summary":"AIエージェントにE2Eテストを任せた際の不具合検出能力を、Playwrightを用いた従来手法と比較検証した実験レポート。AIはバグを仕込んだテストを正しく失敗させたが、テストが止まる理由や応答速度に課題があることが判明した。\n\n結論として、金額計算などの重要な判定はコードで記述し、操作の一部をAIに任せるハイブリッドなアプローチが現実的であると示唆。また、多数のエージェントが同時に検証を依頼する場合の実行待ち時間についても分析している。","importance":8},{"title":"26年の成果ご報告 今年累計340万冊以上 きんどうは成長メディアでした","url":"https://kindou.info/28030.html","source":"Hatena","published_at":"2026-12-31 04:59","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代でも成長を続ける個人メディア「きんどう」の運営戦略","summary":"出版社系WebメディアのPVが減少傾向にある中、個人メディア「きんどう」が前年比で大幅な成長を遂げた実績を報告。検索流入に依存せず、ブックマークやRSS、X（旧Twitter）経由の固定ファンを重視する構造が功を奏していると分析しています。\n\nAIによる要約やゼロクリック検索の影響を受けにくい「毎日見に来る」読者との関係構築が重要であり、今後はリニューアルを通じて回遊性を高める方針です。メディアの価値をPV数だけでなく、読者との継続的なエンゲージメントに見出す戦略が示されています。","importance":6},{"title":"NVIDIA's RTX 3090 Compiles 1.46 Million Lines Of Linux Kernel Code In Just 0.57 Seconds, Nearly 49x Faster Than AMD's EPYC CPU","url":"https://wccftech.com/nvidias-rtx-3090-compiles-1-46-million-lines-of-linux-kernel-code-in-just-0-57-seconds-nearly-49x-faster-than-amds-epyc-cpu/","source":"Hatena","published_at":"2026-12-30 16:44","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"CUDAベースのCコンパイラでLinuxカーネルのビルドが49倍高速化","summary":"オープンソースプロジェクト「gpucc」が、NVIDIAのGPUを活用してC言語のコンパイルを劇的に高速化する実験に成功しました。RTX 3090を使用し、Linuxカーネルの146万行のコードをわずか0.57秒でコンパイルし、従来のCPUベースのビルドと比較して約49倍の速度を達成しています。\n\nGPUの並列処理能力をプリプロセスから機械語生成までフル活用するこの手法は、ソフトウェア開発のビルド時間を大幅に短縮する可能性を秘めています。ただし、現時点では最適化の質やビルドの完全性においてCPUコンパイラとのトレードオフが存在します。","importance":9},{"title":"先日、ふと衣類のサイズ表記について考えていて、どうにも納得がいかなく..","url":"https://anond.hatelabo.jp/20261230144428","source":"Hatena","published_at":"2026-12-30 14:48","genre":"other","genre_label":"総合・その他IT","headline":"衣類のサイズ表記に見るアパレル業界のエンジニアリングへの考察","summary":"女性用下着の精密なサイズ表記と、男性用服のSMLという大雑把な表記を比較し、アパレル業界におけるサイズ設計の思想を考察するエッセイです。\n\n人類の体型を二次元マトリクスで細分化する下着の設計を「狂気じみたエンジニアリング」と称し、男性服の画一的なサイズ展開が抱える課題をユーモラスに指摘しています。多様な体型をカバーする設計の難しさと、効率化のトレードオフについて考えさせられる内容です。","importance":2},{"title":"自宅PCに自作キャラを召喚した ― ローカルLLMを脳に、耳・口・目・記憶・Web UIまで作った話","url":"https://zenn.dev/kerobot/articles/a0df658316cbf0","source":"Zenn","published_at":"2026-12-31 02:02","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ローカルLLMで構築するデスクトップ上の自作キャラクター","summary":"自宅PCのGPU環境で完結する、自作キャラクターとの会話アプリの構築事例。音声認識（Whisper）、ローカルLLM（Gemma系）、音声合成（Irodori-TTS）を組み合わせ、クラウドAPIに頼らずに人格と記憶を持つキャラクターをデスクトップに召喚しています。\n\nRadeon GPU環境におけるVulkanやROCmの制約を克服し、VRAM最適化や推論速度の改善を行った技術的詳細を公開。プライバシーを考慮したローカル完結型の構成と、キャラクターの「人格」を重視した実装アプローチが特徴です。","importance":9},{"title":"AIはPCで“やりたいこと”をどう変えたのか？　AIエージェントが広がった2026年を振り返る","url":"https://www.itmedia.co.jp/pcuser/articles/2612/30/news018.html","source":"Hatena","published_at":"2026-12-30 17:22","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AIエージェントがPCの選び方を変えた2026年を振り返る","summary":"2026年はAIエージェントが実用化され、PCの役割が「目的を果たすための手段」から「どのようなAIエージェントを動かすか」という基準へ変化した1年でした。半導体不足による価格高騰で出荷台数は減少したものの、MacBook Neoのような手頃で快適なデバイスが人気を博すなど、ユーザーがPCに求める本質的な価値が再定義されています。\n\nクラウド上のAIエージェントが仕事のやり方を根本から変え、ローカルAIの進化も加速しました。2027年に向けては、単なるスペック競争ではなく、AIをいかに使いこなすかという視点がPC選びの鍵となるでしょう。","importance":7},{"title":"2026 年の Web を振り返る | blog.jxck.io","url":"https://blog.jxck.io/entries/2026-12-30/yearly-2026-summary.html","source":"Hatena","published_at":"2026-12-30 19:40","genre":"web","genre_label":"Web開発・言語","headline":"2026年のWebエコシステムを振り返る総括","summary":"Web開発のプラットフォームとエコシステムにおける2026年の動向を振り返る総括記事。Cloudflareによる買収劇、Viteファミリーの台頭、Rustへの移行、そしてAIエージェントによる開発スタイルの変化が主要なトピックとして挙げられている。\n\nAIとセキュリティがエコシステム全体に深く浸透した1年であり、従来の開発手法が大きく変容したことが示唆されている。デザインツール周りの停滞など、技術トレンドの光と影を俯瞰できる内容。","importance":8},{"title":"2026年、仕事とプライベートでのAI活用を振り返る","url":"https://zenn.dev/shunta_furukawa/articles/df74877dac5c11","source":"Zenn","published_at":"2026-12-30 23:42","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"2026年のAI活用振り返り：開発スタイルとエージェントの進化","summary":"ソフトウェアエンジニアが2026年の1年間、Claude CodeやCodexをどのように活用してきたかを時系列で振り返る記事。開発の初期段階から、エージェントとの協調によるプロトタイピング、活動レポートの自動生成まで、具体的な活用事例を紹介しています。\n\n一度に生成できるコード量が増えても、人間が確認できる量は変わらないという課題に対し、タスクの細分化やセッション管理の工夫で対応してきた経験を共有。AI時代における開発コストの変化と、エンジニアの役割の変化を考察しています。","importance":7},{"title":"ワンタイムパスワードはフィッシングを防げないのに、パスキーはなぜ防げるのか","url":"https://zenn.dev/loglass/articles/acbc2877bf6d42","source":"Zenn","published_at":"2026-12-30 11:08","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"パスキーがフィッシングに強い理由とTOTPとの決定的な違い","summary":"ワンタイムパスワード（TOTP）は認証コードを手入力する仕組み上、偽サイトへ転送されると突破される脆弱性があり、NISTもフィッシング耐性がないと定義しています。一方、パスキーはドメイン（RP ID）と暗号学的に結びついた署名を行うため、偽サイトでは認証が成立しません。\n\nパスキーは認証器がサイトごとに秘密鍵を管理し、サーバー側の公開鍵で検証する仕組みです。手入力ではなくブラウザと認証器が自動でセッションを検証するため、利用者が偽サイトに気づかなくても認証情報が攻撃者に渡らない「フィッシング耐性」を実現しています。","importance":9},{"title":"TLA+で分散システムの協調処理に潜むバグを見つける","url":"https://zenn.dev/cybergarage/articles/a70ce269b78f00","source":"Zenn","published_at":"2026-12-30 20:47","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"TLA+とAIエージェントによる分散システムの設計検証","summary":"分散データベース「PuzzleDB」のコーディネーター設計において、TLA+を用いた形式検証をAIエージェントと共に行った事例。AIを活用することで、モデル検査のコストを下げ、設計上のバグを早期に発見・修正できた経験を共有する。\n\nAIは証明の作成コストを下げるが、何を保証すべきかの設計は人間が担う必要がある。TLA+は設計の不備を反例として提示するため、実装前の設計検証において非常に強力なツールとなることが示された。","importance":9},{"title":"2026年、Macに入れたアプリとやめたアプリ","url":"https://zenn.dev/sangikousenuser/articles/ab832df60053b1","source":"Zenn","published_at":"2026-12-30 01:07","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"2026年版Mac環境：AIエージェント活用とアプリの入れ替え記録","summary":"2026年にMacで使用したアプリの変遷を「やめた」「入れた」「使い続けている」に分類して紹介しています。特にAIエージェントを活用した開発環境への移行が顕著です。\n\nブラウザはArcからCraへ、ターミナルはWezTermやGhosttyベースのRexへ移行するなど、AIとの親和性や効率を重視した選定が行われています。また、ファイル管理やウィンドウ操作など、OSの標準機能を補完するツールをAI時代に合わせて最適化している点が特徴です。","importance":5},{"title":"とあるプロジェクトのバックエンド開発振り返り①DB編（PostgreSQL）","url":"https://zenn.dev/ncdc/articles/6906bb70e7e41e","source":"Zenn","published_at":"2026-12-30 17:27","genre":"web","genre_label":"Web開発・言語","headline":"PostgreSQLを用いたバックエンド開発のDB設計ガイドライン","summary":"実際のバックエンド開発プロジェクトにおいて、チームの設計基準を統一するために作成した「PostgreSQL設計ガイドライン」の振り返り。データ型やインデックス、論理削除の方針などを標準化することで、開発効率と品質の安定化を図った。\n\n特にデータ型の絞り込みやタイムゾーンの扱いを厳格化したことで、結合テスト時の不具合を抑制できたという成果を報告。チーム開発における設計ガイドラインの重要性と、実務での活用ノウハウがまとめられている。","importance":7},{"title":"生成AIが発展した現在に5年前の自分がタイムスリップしたときに教えたいこと","url":"https://zenn.dev/izm/articles/c3be71d879f65e","source":"Zenn","published_at":"2026-12-29 21:06","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"生成AI時代に5年前の自分へ伝えたい、エンジニアの生存戦略","summary":"AIがコードを生成する現代において、エンジニアが価値を発揮し続けるためのキャリア戦略を考察しています。コードを書くこと以上に「何を作るか」「なぜ作るか」という意思決定の重要性が増しています。\n\n若手には単一ツールのPdM的な役割を任せ、シニアは技術的負債の監査や設計のゼロベース刷新など、より高いレイヤーでの判断が求められます。AIを部下のように使いこなし、仮説検証とプロダクトの改善を繰り返す能力が、これからのエンジニアの生存に不可欠です。","importance":8},{"title":"コスト削減のために Terraform destroy で検証環境を削除する：AI と組むときの落とし穴と分担","url":"https://zenn.dev/harieshokunin/articles/terraform-destroy-staging-teardown","source":"Zenn","published_at":"2026-12-31 03:14","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Terraform destroyによる検証環境削除の安全な手順とAI活用","summary":"不要になった検証環境をTerraformで削除する際、AIエージェント（Claude Code）と人間が役割分担して作業を進める手法を解説。コマンド実行は人間が行い、AIは出力の解析や計画作成を担うことで、破壊的変更のリスクを最小化しています。\n\n依存関係の調査不足や、権限設定の落とし穴など、実作業で直面した課題を共有。特に、plan結果の件数だけで判断せず、エラーログや依存リソースを詳細に確認することの重要性を強調しています。本番環境削除に向けた予行演習としての有用な知見です。","importance":7},{"title":"AI駆動開発をリードする6人と振り返る、激動の2026年","url":"https://zenn.dev/isamisushi/articles/597133d71880c6","source":"Zenn","published_at":"2026-12-30 13:34","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI駆動開発の最前線に立つ6人が語る2026年の技術的転換","summary":"AI駆動開発をリードする6人のエンジニアが、2026年の激動を振り返りました。コードを書く時間が激減した一方で、テストによる動作確認や、AI同士を対話させる「リレー」手法など、開発の質を担保する仕組みの重要性が増しています。\n\nOSSの移植や大規模なフロントエンド移行をAIで短期間に成し遂げた事例を通じ、エンジニアの役割が「コードを書くこと」から「AIの出力を検証し、仕組みを構築すること」へシフトしている現状が浮き彫りになりました。","importance":9},{"title":"Mac を買い替えたときのメモ 2026 - 大西ブログ","url":"https://onishi.hatenablog.com/entry/2026/12/30/075137","source":"Hatena","published_at":"2026-12-30 07:52","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"M4 Pro搭載MacBook Proへの移行と開発環境構築の自分用メモ","summary":"4年ぶりにM1 MaxからM4 Proへ買い替えた際の環境構築記録です。移行アシスタントを使わず、デフォルト設定をベースに手動で環境を再構築することで、不要なアプリの断捨離と設定の見直しを行っています。\n\nセキュリティポリシーに従いつつ、iTerm2からTerminal.appへの回帰、SSH鍵の1Password管理、miseによる開発環境管理など、モダンかつミニマルな構成を追求しています。開発環境の簡略化と、設定のコード化（dotfiles）による再現性の確保がポイントです。","importance":4},{"title":"CYCOMPE 2026 で優勝した話","url":"https://zenn.dev/risu729/articles/92737987abb92c","source":"Zenn","published_at":"2026-12-30 14:45","genre":"web","genre_label":"Web開発・言語","headline":"バックエンド競技イベント「CYCOMPE 2026」優勝者が語るAI駆動開発","summary":"サイバーエージェント主催のバックエンド競技イベント「CYCOMPE 2026」の優勝者が、AIを活用した実装プロセスを振り返りました。仕様変更やインシデント対応を、Codexを用いたAI駆動開発で迅速に処理した経験が語られています。\n\nサーバーのパフォーマンスチューニング以上に、エージェント環境の最適化が勝敗を分けたと分析。AIを単一セッションで活用し、スピードを重視した開発スタイルが、ISUCON等の競技プログラミングにおいても有効であることを示唆しています。","importance":7},{"title":"メタのAI責任者が謝罪、人間とAIの比較で侮蔑的表現用いる（CNN.co.jp） - Yahoo!ニュース","url":"https://news.yahoo.co.jp/articles/1ecf1eab4e21802a8b6b4025bb15b0c3d8630f7e","source":"Hatena","published_at":"2026-12-30 23:08","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"メタのAI責任者が人間を侮蔑する発言で謝罪","summary":"メタの最高AI責任者（CAO）アレクサンドル・ワン氏が、非公開イベントで人間を侮蔑する表現を用いたことについて謝罪した。報道によると、同氏はAIと比較して人間の知性を貶める発言を行っており、これがAIの安全性や開発ペースに対する懸念が高まる中で公になり波紋を呼んでいる。\n\nワン氏は発言を「愚かで間違っていた」と認めつつ、文脈が切り離されていると主張。AIのリスクについては深刻に受け止めつつも、技術による前向きな変化には依然として楽観的であるという姿勢を示している。","importance":6},{"title":"Ubuntu 26.04 の Pod で nslookup が落ちる: AppArmor の仕組みと stack による拒否","url":"https://zenn.dev/yuta7/articles/ubuntu2604-apparmor-stack-signal","source":"Zenn","published_at":"2026-12-31 01:36","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Ubuntu 26.04のPodでnslookupが失敗するAppArmorの仕組み","summary":"Kubernetes環境において、Pod内のnslookupやdigがシグナル拒否により失敗する事象の原因と解決策を解説。AppArmorのプロファイルが自分自身へのシグナル送信を制限していることが原因であり、Ubuntu 26.04における挙動の変化を詳細に追っています。\n\nAppArmorのプロファイル、ラベル、シグナル判定の仕組みを紐解き、なぜ特定の環境で通信が拒否されるのかを技術的に解明。セキュリティ機能がプログラムの動作に与える影響を理解するための実践的なガイドとなっています。","importance":7},{"title":"同じコードを 3 回レビューさせて分かった、エージェントの検証を規則とテストに残す理由","url":"https://zenn.dev/kompiro/articles/agent-verification","source":"Zenn","published_at":"2026-12-31 00:02","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIレビューのばらつきを抑える：規則とテストの重要性","summary":"AIエージェントによるコードレビューの指摘が安定しない問題に対し、同じコードを複数回レビューさせて分析。レビューの観点をREVIEW.mdに規則として記述することで、指摘の再現性が大幅に向上することを実証しました。\n\n機械で判定可能な問題はテストコードに置き換え、LLMの調子に左右されないCI環境を構築する重要性を強調。LLMによる検証と、人間が定義した規則・テストを組み合わせることで、自信を持って開発を進めるためのアーキテクチャを提案しています。","importance":8},{"title":"[just] justによる開発タスクの整理","url":"https://zenn.dev/shimarisu_121/articles/63165c22a456dc","source":"Zenn","published_at":"2026-12-30 23:39","genre":"web","genre_label":"Web開発・言語","headline":"開発タスクランナー「just」によるコマンド管理の効率化","summary":"Makeに代わるタスクランナーとして「just」を紹介。Rust製で高速かつ、プロジェクトごとに異なる言語環境でも操作の入口を統一できる利点を解説しています。\n\nレシピ（タスク）の定義、引数の受け渡し、OSごとの処理分岐、ヘルプ表示の自動化など、実用的な機能を網羅。Makefileよりも記述が直感的で、開発効率を高めるための設定例やVS Code拡張機能の活用法まで、導入を検討するエンジニアに向けたガイドとなっています。","importance":6},{"title":"メタのAI責任者が謝罪、人間とAIの比較で侮蔑的表現用いる","url":"https://www.cnn.co.jp/business/35257154.html","source":"Hatena","published_at":"2026-12-30 18:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"メタAI責任者の不適切発言に関する謝罪と背景","summary":"メタの最高AI責任者アレクサンドル・ワン氏が、非公開イベントでの人間を侮蔑する発言について謝罪した件の続報。AIが労働者に取って代わるという悲観的な見解とともに、人類の破滅シナリオについても言及していたことが報じられている。\n\nAI開発のリーダー層が抱くAIのリスクに対する認識と、それが公になった際の社会的影響の大きさを浮き彫りにした。AIの安全性と倫理を巡る議論が、企業トップの言動にも強く求められている。","importance":6},{"title":"AIペンテストツール「Strix」をJuice Shopで試してみた","url":"https://zenn.dev/mizikanikyuuri/articles/dc2862a0b19826","source":"Zenn","published_at":"2026-12-30 23:32","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIペンテストツール「Strix」でWebアプリの脆弱性を診断","summary":"AIを活用した自律的なペネトレーションテストツール「Strix」を、学習用Webアプリ「OWASP Juice Shop」に対して試用したレポート。予算上限を設定して自動診断を実行した結果、SQLインジェクションなどの脆弱性を発見し、実務的な対策レポートが出力された。\n\n結論として、Strixはコーディングエージェントに近い仕組みで動作し、脆弱性の発見や対策案の提示において一定の有用性が確認できた。一方で、LLMのAPIコストや実行時間、AIの事前知識によるバイアスの可能性など、実運用に向けた課題も浮き彫りとなった。","importance":7},{"title":"寝ているあいだも Claude Code にチケットを進めてほしいのに、すぐ止まってしまうので hook で止まらせないようにした","url":"https://zenn.dev/satoyoshi/articles/mapsmile-night-loop-pm","source":"Zenn","published_at":"2026-12-30 23:30","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeのループ実行を最適化し夜間の自動開発を実現","summary":"Claude Codeの「/loop」コマンドを活用し、夜間に自動でチケット消化やリファクタリングを進めるための運用手法を解説。単にループさせるだけでなく、サブエージェントの活用や、承認不要な作業範囲の明確化、フックを用いた停止防止策を導入することで、効率的な夜間開発を実現した。\n\nポイントは、本体エージェントにチケット選定と成果物確認を任せ、実装作業をサブエージェントに分散させる構成にある。これにより、開発者が寝ている間も安全かつ継続的にタスクを進行させることが可能となった。","importance":8},{"title":"ntw: タブだけの Wayland コンポジタを Go で作成した","url":"https://zenn.dev/shougo/articles/ntw-window-manager","source":"Zenn","published_at":"2026-12-30 20:33","genre":"web","genre_label":"Web開発・言語","headline":"Goで作成したタブ型Waylandコンポジタ「ntw」","summary":"タイリング機能を排除し、タブとワークスペース切り替えに特化したWaylandコンポジタ「ntw」をGo言語で自作したプロジェクト。wlroots 0.20をcgoで呼び出し、設定をシェルスクリプトで行うシンプルな設計が特徴。\n\nタイリング型WMの複雑な機能が不要なユーザー向けに、実装の単純さと設定の容易さを追求。セッションの自動保存機能なども備えており、日常的な開発環境として実用的なツールとなっている。","importance":6},{"title":"2026年末のご挨拶とCrawlHack(SEOゲーム)公開／辻正浩 - Web > SEO","url":"https://webweb.hatenablog.com/blog/other/2026-end","source":"Hatena","published_at":"2026-12-30 14:49","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"SEO歴20年の辻正浩氏が語る、AI時代のSEOと属人性の重要性","summary":"SEO専門家として20年活動してきた辻正浩氏が、2026年末の振り返りと今後のSEOについて語りました。AIの普及により定型的なSEOが役割を終える中、複雑化する検索環境では「属人性」を排除するのではなく、現場での実務経験を通じて育てることが重要だと説いています。\n\nまた、Geminiを活用して作成したクローラー体験ゲーム「CrawlHack」を公開。AI時代においても、実データと仕組みに向き合う現場の知見こそが、SEOの価値を担保すると強調しています。","importance":6},{"title":"Solanaのトランザクション、何に署名しているのか？ 175バイトを1バイトだけ変える","url":"https://zenn.dev/acntechjp/articles/0442ace51e45c3","source":"Zenn","published_at":"2026-12-30 21:20","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Solanaトランザクションの署名データ構造を詳細解析","summary":"Solanaのステーキング解除処理を題材に、トランザクションのバイナリデータ構造と署名の仕組みを深掘りした技術解説。Solana CLIを用いてトランザクションをデコードし、175バイトのデータのうち1バイトを変更することで、命令内容や対象口座がどう変化するかを検証した。\n\nブロックチェーンのトランザクションが具体的にどのようなデータで構成され、どのように署名されているかを理解することで、ブラックボックスになりがちなステーキング操作の透明性を高める試みである。","importance":7},{"title":"学習済み XGBoost の決定木構造を直接編集：Spaceship Titanic での実験 - u++の備忘録","url":"https://upura.hatenablog.com/entry/2026/12/30/114242","source":"Hatena","published_at":"2026-12-30 16:45","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"LLMによる学習済み決定木構造の直接編集と最適化","summary":"MIT CSAILの研究による「Weight-Space Programming」の潮流を受け、勾配ブースティング決定木（GBDT）の構造をLLMで直接編集・改善する手法が注目されています。再学習を行わず、モデルの重みや木構造を直接書き換えることで、推論性能を向上させるアプローチです。\n\n本記事では、Kaggleコンペ「Spaceship Titanic」を題材に、LLMエージェントがXGBoostモデルのJSON構造を分析・編集してスコア改善を試みる実験を紹介。従来の最適化手法とLLMによる意味的な編集を組み合わせた、新しいモデル改善の可能性を提示しています。","importance":8},{"title":"FFT のアルゴリズムを数学的に改善した話","url":"https://zenn.dev/genf740/articles/ef51af57052140","source":"Hatena","published_at":"2026-12-30 03:02","genre":"web","genre_label":"Web開発・言語","headline":"FFTアルゴリズムの数学的改善、33年ぶりの演算回数削減に成功","summary":"高速フーリエ変換（FFT）において、中間変数の共有と係数の最適化により、演算回数を主要項で12.5%削減する新しいアルゴリズムが発見されました。1993年以来の更新となる可能性があり、実機での高速化も確認されています。\n\n物理学の知見と探索器を用いたアプローチにより、FMA命令を効率的に活用する手法を導き出しました。再帰的な構造を持つFFTにおいて、わずかな演算削減が全体に大きな影響を与える好例であり、数学的な工夫が現代のCPUアーキテクチャでいかに性能を引き出せるかを示しています。","importance":7},{"title":"AI前提の開発が辛すぎるので、生き残るために色々と工夫した2026年","url":"https://zenn.dev/tenkei/articles/f38419c42e18ab","source":"Zenn","published_at":"2026-12-29 14:06","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI前提の開発で生き残るための工夫：セッション管理と役割分担","summary":"AIの大量のアウトプットと短い納期に疲弊する中、生き残るために導入した開発プロセスの工夫を紹介しています。Claude Maxプランへの加入による制限の撤廃と、セッションの短期間での使い捨てが鍵です。\n\nAIに「role-plan」「role-develop」といった役割（Skill）を割り当て、セッションをステートレスに管理することで、ワークスペースの混乱を防ぎ効率化を実現しました。コードを書くことだけでなく、読むことすら減らしていくスタートアップ的なスピード重視の開発スタイルが示されています。","importance":7},{"title":"古本買取のVALUE BOOKS","url":"https://www.valuebooks.jp/notice/20261230","source":"Hatena","published_at":"2026-12-30 19:47","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"バリューブックスの販売管理システムへの不正アクセス被害","summary":"古本買取サービス「VALUE BOOKS」が運用する販売管理システムに対し、第三者による不正アクセスが発生し、顧客情報が漏洩した可能性があると発表。現在、詳細な調査と対策が進められている。\n\n企業が管理する業務システムにおけるセキュリティインシデントの事例として、適切なアクセス管理と監視の重要性を改めて示している。","importance":7},{"title":"海賊版より厄介？　ファンがAIで先に作る“アニメの続き”に、業界はどう向き合うか","url":"https://www.itmedia.co.jp/news/article/2612/30/2000004475/","source":"Hatena","published_at":"2026-12-30 13:01","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ファンによるAIアニメ生成と著作権・クリエイターの葛藤","summary":"動画生成AIの進化により、ファンがアニメの続きをAIで勝手に映像化する動きが波紋を広げています。これに対し、クリエイターからは「作らないでほしい」という拒絶と、「やっと時間が動き出した」という感動の対照的な反応が寄せられています。\n\n無許諾利用という著作権上の課題は依然として深刻ですが、ファンの「続きが見たい」という熱量と、正規の制作現場との関係性をどう構築するかが問われています。AI時代のコンテンツビジネスにおける新たな倫理的課題です。","importance":8},{"title":"2026年 AIハーネスの学びをまとめてみた","url":"https://zenn.dev/kamo_tomoki/articles/cd95c872fda4fc","source":"Zenn","published_at":"2026-12-29 21:00","genre":"web","genre_label":"Web開発・言語","headline":"AI開発を制御する「AIハーネス」の知見とワークフロー","summary":"AIにコードを書かせる際、ルールを確実に守らせるための「AIハーネス」の構築知見です。Skill（指示）よりもHooks（強制的な制約）を活用し、lint違反や設計の矛盾を機械的に防ぐ手法を解説しています。\n\nミューテーションテストやモデル検査（Quint）を組み合わせ、AIが生成したコードの品質を担保するワークフローを構築しています。また、プロジェクトごとにBotを配置してコンテキストを分離し、深夜の自動実行やペネトレーションテスト（Strix）を組み合わせることで、開発の自律化と安全性を両立させています。","importance":7},{"title":"40代エンジニアがAIコーディングに触れてみて","url":"https://zenn.dev/shunka_zwei/articles/f4444e2723da59","source":"Zenn","published_at":"2026-12-31 01:18","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"40代エンジニアが直面するAIコーディングとの向き合い方","summary":"AIエージェントによる開発の高速化を実感しつつも、自身の存在意義やスキル成長に悩む40代エンジニアの率直な振り返り。AIへの丸投げに頼る現状に対し、あくまでAIを道具として使いこなし、理解の範囲内で適用するというスタンスを模索しています。\n\n技術の進化が速い中で、先人の失敗から学び、基本的な動作を理解し続けることの重要性を再確認。AIエージェント開発という新しい潮流の中で、自分なりの技術との付き合い方を模索し続ける姿勢が綴られています。","importance":5},{"title":"MarinadeのSOLステーキングを引き出す（Solana CLIで）","url":"https://zenn.dev/acntechjp/articles/560dad28bc6b49","source":"Zenn","published_at":"2026-12-30 19:29","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Solana CLIを用いたMarinadeステーキングの解除検証","summary":"Marinade NativeでステーキングしたSOLを、公式アプリを使わずにSolana CLIのみで引き出す検証を行ったレポート。ステーキングの仕組みや権限管理（Stake Authority/Withdraw Authority）を深く理解し、トランザクションの構造を解析することで安全な回収を実現した。\n\nサービスが万が一閉鎖された場合でも、ブロックチェーン上の権限さえあれば資産を回収できることを証明。Solanaのステーキング口座の仕組みを理解するための実践的なガイドとなっている。","importance":7},{"title":"Inside the Mind of a DeepSeek Engineer","url":"https://www.fredgao.com/p/inside-the-mind-of-a-deepseek-engineer","source":"Hatena","published_at":"2026-12-30 12:27","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"DeepSeekエンジニアが語るAI開発の未来と自己変革","summary":"DeepSeekのエンジニアLiu Shengyu氏による、AI開発の急速な進展と自身の専門性が陳腐化することへの葛藤を綴ったエッセイが紹介されました。\n\nAIが自身の仕事を奪う未来に対し、悲観するのではなく「自分自身を革命する」という前向きな姿勢を示しています。クローズドソースモデルの独占に対する懸念と、技術者としてAIの進化にどう向き合うべきかという、中国のAIエンジニアの視点が描かれています。","importance":8},{"title":"VS Code のターミナルを最大化できることを、今更ながら知った","url":"https://zenn.dev/oha_note/articles/98a6ff9d012181","source":"Zenn","published_at":"2026-12-31 01:06","genre":"web","genre_label":"Web開発・言語","headline":"VS Codeのターミナル最大化でAIエージェント開発を効率化","summary":"AIエージェント（Claude Code）をターミナルで利用する際、VS Codeのターミナル最大化機能を活用して作業効率を向上させる方法を紹介。複数のチケットを並行して進める際、エージェントごとの作業ディレクトリを分け、ターミナルを全画面表示することで集中力を維持しています。\n\n以前は拡張機能のチャット画面を利用していましたが、ターミナルでの操作に切り替えることで、より柔軟な開発環境を構築。道具の機能を再発見し、AI時代に適したワークフローを確立する重要性を伝えています。","importance":5},{"title":"OCI の Windows Server と自宅の Windows 11 を標準機能だけで VPN 接続する（IKEv2）","url":"https://zenn.dev/ora_beginner/articles/cc4135df5f482e","source":"Zenn","published_at":"2026-12-31 00:48","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"OCIと自宅PCをWindows標準機能だけでVPN接続する手順","summary":"Oracle Cloud Infrastructure（OCI）上のWindows Serverと自宅のWindows 11を、追加ソフトなしでIKEv2 VPN接続する手順を解説。セキュリティリストの設定から、RRAS（ルーティングとリモートアクセス）の構成、証明書の作成までを網羅しています。\n\nNATトラバーサルや証明書の用途指定など、ハマりやすいポイントを具体的に記述。VPN接続後にRDPを安全に閉じるまでのフローを含め、クラウドとオンプレミスをセキュアにつなぐための実践的なネットワーク構築ガイドです。","importance":6},{"title":"手元のLLMにポッドキャストから本の名前を拾わせたら間違いだらけだったので、LLMに聞くことを減らした","url":"https://zenn.dev/ont4mqz/articles/f8a60681e16acf","source":"Zenn","published_at":"2026-12-31 01:12","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"LLMの誤答を防ぐ：ポッドキャストからの書名抽出の最適化","summary":"ポッドキャストの音声から本の名前を抽出するサイトの開発において、LLMの精度不足を補うための実践的な手法を解説。LLMに「何の本か」を推測させるのではなく、候補を渡して「本の話をしているか」を判定させる手法が有効でした。\n\n読みの照合や概要欄の活用など、機械的な処理とLLMの判断を組み合わせることで、正解率を大幅に向上させています。LLMを賢くするよりも、タスクを分解し、確実な手がかりを組み合わせる設計の重要性を説いています。","importance":7},{"title":"Vue Fes Japan 2026に長崎から参加してきました！","url":"https://zenn.dev/ut42tech/articles/ut42tech-vuefes-japan-2026","source":"Zenn","published_at":"2026-12-30 23:35","genre":"web","genre_label":"Web開発・言語","headline":"Vue Fes Japan 2026参加レポート：最新フロントエンド技術","summary":"長崎からVue Fes Japan 2026に参加した学生エンジニアによるイベントレポート。HTML/CSSの進化によるJS削減、UIアニメーションの言語化、WebXRとVueの融合など、セッションで得た知見を熱量高く紹介しています。\n\n地方学生への支援制度を活用した参加体験や、つよつよエンジニアたちの議論を間近で聞いた刺激を共有。フロントエンド技術の広がりと、コミュニティの重要性を再認識する内容となっており、技術への情熱が伝わる記事です。","importance":5},{"title":"OpenWrtを25.12に上げたらフレッツ光クロスでDHCPv6-PDが降りなかった：上げる前にDUIDを固定する","url":"https://zenn.dev/fieldtech/articles/openwrt-25-12-flets-dhcpv6-pd-duid","source":"Zenn","published_at":"2026-12-30 20:33","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"OpenWrt更新時にフレッツ光クロスでDHCPv6-PDが失敗する問題","summary":"OpenWrtを25.12系へ更新した際、フレッツ光クロス環境でDHCPv6-PDが取得できなくなる事象の報告。原因はDUIDの生成形式が変更されたことであり、更新前に旧形式のDUIDを固定設定することで解決可能である。\n\nネットワーク機器のOS更新時には、識別子や設定の互換性に注意が必要であるという教訓。同様の環境でIPv6接続が切れる問題に直面しているユーザーにとって、具体的な対処法が示されている。","importance":6},{"title":"「Macの負担を減らしたい」TAKTのリモートワーカーをClaudeのクラウドで動かせるようになりました！","url":"https://zenn.dev/kanae_chaika/articles/takt-remote-worker-claude-cloud","source":"Zenn","published_at":"2026-12-30 23:24","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"TAKTのリモートワーカーをClaudeのクラウド環境で実行","summary":"ローカルMacの負荷を軽減するため、AI駆動開発ツール「TAKT」のタスクをClaudeのクラウドセッション上で実行する構成を紹介。Tailscale Funnelを用いてローカルのマネージャーとクラウド上のワーカーを接続し、重いテストやレビューをクラウドへオフロードする仕組みを構築した。\n\nこの手法により、手元のマシンリソースを節約しつつ、効率的な開発環境を実現できる。設定にはTAKTのバージョン管理やネットワーク設定が必要だが、フロントエンド開発者でも構築可能な手順としてまとめられている。","importance":7},{"title":"振る舞いを保証するテストツールの比較","url":"https://zenn.dev/muit_techblog/articles/82dab5bd68875c","source":"Hatena","published_at":"2026-12-30 12:00","genre":"web","genre_label":"Web開発・言語","headline":"Javaテストツール比較：Spock、Cucumber、Concordionの特性","summary":"Java開発における振る舞い保証テストツールとして、Spock、Cucumber、Concordionの3つを比較検証しました。Spockは単体テストでの記述性と表形式のパターン管理に優れ、CucumberはGherkin記法による非エンジニアとの仕様共有に適しています。\n\nConcordionはMarkdownで仕様を記述できる点が特徴です。テストの目的や、ビジネス側との認識合わせの必要性に応じて、これらのツールを使い分けることが重要であると結論付けています。","importance":5},{"title":"AWS Ops Agentで本番インシデントの自律調査をやってみた - サーバーワークスエンジニアブログ","url":"https://blog.serverworks.co.jp/ops-agent-insident-investigation","source":"Hatena","published_at":"2026-12-29 21:47","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWS Ops Agentによる本番インシデントの自律調査を検証","summary":"AWSが提供するエージェント型インシデント調査サービス「AWS Ops Agent」の検証レポートです。CloudWatch Logs等の情報から、インシデントの根本原因特定と対処案の提示を自律的に行う精度を評価しています。\n\n意図的にバグを仕込んだ環境で検証した結果、広範な権限なしで正確な原因特定が可能でした。一方で、GitHub連携の承認フローや自動Issue起票の安定性など、実運用に向けた注意点も整理されています。従量課金で導入しやすく、調査コスト削減に寄与するツールです。","importance":7},{"title":"私の AGENTS.md を紹介します - Qiita","url":"https://qiita.com/magicant/items/bff8b34fe1d9093b020e","source":"Hatena","published_at":"2026-12-30 16:12","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントの誤解を防ぐ個人用AGENTS.mdの活用術","summary":"AIエージェントが人間の意図を汲み取れず、期待と異なる作業を行うことを防ぐための「個人用AGENTS.md」の運用手法が紹介されました。プロンプトの前提条件を明示させ、作業開始前に計画を表明させることで、誤解を早期に発見する仕組みです。\n\nまた、勝手な環境変更やリモートリポジトリへのプッシュを制限する安全策も盛り込まれています。AIとの協働において、曖昧さを排除し、人間が制御権を保持するための実践的なプロンプトエンジニアリングの知見です。","importance":7},{"title":"LaTeX 論文のたった数文字の改行 (Runt Line) を許さない","url":"https://zenn.dev/shunk031/articles/latex-runt-line","source":"Zenn","published_at":"2026-12-30 16:33","genre":"web","genre_label":"Web開発・言語","headline":"LaTeX論文の段落末尾に残る数文字（Runt Line）を自動検出","summary":"LaTeXで論文を執筆する際、段落の最終行に数文字だけが残ってしまう「runt line」は紙面の無駄を生みます。これを自動的に検出し、視覚化するPythonスクリプトが紹介されました。\n\nPyMuPDFライブラリを使用してPDFのテキスト座標を解析し、最終行の幅が閾値以下である段落を特定して赤枠で囲む仕組みです。論文のページ制限に苦しむエンジニアにとって、推敲の効率を上げる実用的なツールです。","importance":4}]};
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
