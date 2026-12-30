// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-30 22:54:02 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"メールに仕込んだ罠に、自分のAIエージェントが引っかかるかを数えるコード","url":"https://zenn.dev/cruizlab/articles/c9c99b22e92d41","source":"Zenn","published_at":"2026-12-30 21:30","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIエージェントのセキュリティ：メールの罠を検知・防御するコード","summary":"メールを読み取るAIエージェントが、悪意のある指示（プロンプトインジェクション）に引っかかるかを検証し、防御策を実装する手法を解説。Claude Codeを用いて、エージェントが不適切な検索や情報漏洩を行わないかをテストする環境を構築した。\n\nMCPサーバーを用いた道具の制限や、検索実行前に確認を挟む「hook」の実装方法を具体的に紹介。AIエージェントの自律的な行動を制御し、安全性を確保するための実践的なセキュリティ対策として有用な知見を提供している。","importance":9},{"title":"TLA+で分散システムの協調処理に潜むバグを見つける","url":"https://zenn.dev/cybergarage/articles/a70ce269b78f00","source":"Zenn","published_at":"2026-12-30 20:47","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"TLA+とAIエージェントを活用した分散システムの設計検証","summary":"分散システムの協調処理におけるバグを、形式手法TLA+を用いて発見する手法を解説。AIエージェントを導入することで、モデル作成や反例のテスト変換にかかるコストを下げ、形式証明を実用的な開発プロセスに組み込むことに成功した。\n\nデータベースのコーディネーター検証を例に、設計の不備をTLA+で特定し、Goの実装にフィードバックするワークフローを紹介。AIがコードや証明を生成する一方で、システムが何を保証すべきかという設計の意思決定は人間が行うという、AIと形式手法の理想的な役割分担を示している。","importance":9},{"title":"毎日AIアニメを投稿したい。でもKlingは高い。そこでGPUを借りてみました","url":"https://zenn.dev/acntechjp/articles/8e9286f7c8612e","source":"Zenn","published_at":"2026-12-30 22:04","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"動画生成AIのコスト削減：RunPodとGPU活用による毎日投稿の実践","summary":"動画生成AIの利用料高騰を背景に、クラウドGPUサービス「RunPod」を活用して動画生成モデルを自前で運用する手法を解説。1日100円以下のコストでニュース番組を毎日投稿するためのワークフローを構築した。\n\n手元のPCで台本と音声を準備し、GPU環境では動画生成のみを短時間で行うことでコストを最適化。ComfyUIを用いた効率的な生成手順や、GPU稼働時間を最小化するための工夫により、高品質なAIアニメの継続的な制作を実現している。","importance":8},{"title":"Solanaのトランザクション、何に署名しているのか？ 175バイトを1バイトだけ変える","url":"https://zenn.dev/acntechjp/articles/0442ace51e45c3","source":"Zenn","published_at":"2026-12-30 21:20","genre":"other","genre_label":"総合・その他IT","headline":"Solanaトランザクションの署名構造：175バイトのバイナリ解析","summary":"Solanaのトランザクションが内部でどのように署名されているかを、バイナリレベルで解析する手法を解説。ステーキング解除のトランザクションを例に、Solana CLIとバイナリ操作を用いて、署名データの一部を書き換えた際の影響を検証した。\n\nトランザクションの構造（Account一覧や命令の順序）をデコードして確認し、特定のバイトを変更することで命令内容がどう変化するかを実証。Solanaの低レイヤーな仕組みを理解するための実践的なアプローチを示している。","importance":6},{"title":"2026 年の Web を振り返る | blog.jxck.io","url":"https://blog.jxck.io/entries/2026-12-30/yearly-2026-summary.html","source":"Hatena","published_at":"2026-12-30 19:40","genre":"web","genre_label":"Web開発・言語","headline":"2026年のWebエコシステムを振り返る：買収とAI、そして開発手法の変化","summary":"Podcast「mozaic.fm」の年間総括エピソードを基に、2026年のWeb業界を振り返る。今年はCloudflareによるAstroやDeno、Vite関連の買収が勢力図を大きく塗り替えた。\n\nまた、AIとセキュリティがエコシステムの中心課題となり、開発手法も「Harness」から「Factory」へと移行。一方で、UI設計ツールには決定打が出ないなど、技術の進化と停滞が混在する1年となった。","importance":8},{"title":"AI時代の設計資料の書き方 — 設計を検証可能な仮説として扱う","url":"https://zenn.dev/kanaria007/articles/c348a8b3bb0c97","source":"Zenn","published_at":"2026-12-30 22:05","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代の設計資料：仮説と検証を組み込んだ研究発表形式への転換","summary":"AIを活用した開発において、設計資料を単なる仕様書ではなく「検証可能な仮説」として扱う手法を提案。設計案の採用理由を裏付けるための小さな実験や比較検証を資料に含めることで、AIによる実装やテストの精度を高め、設計の思い込みを排除する。\n\n設計レビューを研究発表のように捉え、検証結果に基づいて「どこまで進めてよいか」を明確に定義する。これにより、後続の工程でのテスト設計が具体的になり、AIを活用した開発プロセス全体の品質と効率を向上させる。","importance":7},{"title":"ワンタイムパスワードはフィッシングを防げないのに、パスキーはなぜ防げるのか","url":"https://zenn.dev/loglass/articles/acbc2877bf6d42","source":"Zenn","published_at":"2026-12-30 11:08","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"なぜワンタイムパスワードはフィッシングを防げず、パスキーは防げるのか","summary":"ワンタイムパスワード（OTP）とパスキーのフィッシング耐性の違いを、技術仕様に基づき解説。OTPは入力値がサイトに依存しないため偽サイト経由で突破可能ですが、パスキーはRP IDによりドメインと結びついているため、偽サイトでは認証が成立しません。\n\nNISTのガイドラインを引用し、手入力方式はセッションと認証結果が結びつかないためフィッシング耐性がないと断定。暗号技術を用いて認証をセッションにバインドするパスキーの優位性を論じています。","importance":9},{"title":"Rのkruskal.test()の出力の読み方と、その後の事後検定","url":"https://zenn.dev/celeus/articles/kruskal-wallis-test-r-output","source":"Zenn","published_at":"2026-12-30 20:30","genre":"other","genre_label":"総合・その他IT","headline":"Rのkruskal.test()の読み方と事後検定（Dunnの検定）の実施","summary":"R言語におけるノンパラメトリック検定であるkruskal.test()の出力結果の解釈方法と、有意差が出た後の事後検定（Dunnの検定）の実施手順を解説。InsectSpraysデータセットを例に、統計量の意味や注意点を詳述する。\n\nカイ二乗値やp値の読み取り方、同順位補正の仕組み、効果量の算出方法を網羅。全体の検定で有意差が出た後に、どの群間で差があるかを特定するためのDunnの検定の実行と、Holm法によるp値調整の重要性について解説している。","importance":5},{"title":"AI2体との3人音声通話で、2.1秒の直列待ちを0msに隠した話","url":"https://zenn.dev/honeycomb/articles/three-way-ai-voice-speculative-eval","source":"Zenn","published_at":"2026-12-30 18:01","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI同士の音声通話で発生する数秒の沈黙を「投機的並列評価」で解消","summary":"AIパートナー2体との3人音声通話において、会話ディレクターを導入したことで発生した数秒間の無音バグを解消した記録。完全直列処理による遅延を、音声再生中の裏作業で解決する手法を解説する。\n\n「投機的並列評価」を導入し、前のAIが喋っている間に次のAIの応答を先行生成することで、会話のテンポを劇的に改善。状態汚染を防ぐための純粋関数化や、割り込み制御の仕組みなど、リアルタイムAI対話システムの実装ノウハウが詰まっている。","importance":9},{"title":"文化祭のクラス企画でゲーセンを作った話","url":"https://zenn.dev/nuyuchi/articles/school-festival-arcade-system","source":"Zenn","published_at":"2026-12-30 20:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"文化祭でゲーセンを自作：システム設計とキオスク端末化の工夫","summary":"文化祭のクラス企画でゲーセンを自作した際のシステム設計と技術的工夫を解説。QRコードによるログイン、SQLiteを用いたオフライン対応の同期処理、Windowsのキオスク端末化など、5万行を超えるコードで実装されたシステムの全貌を紹介する。\n\n通信断絶時でも遊べるためのデータ同期戦略や、AutoHotkeyとJob Objectを用いたWindowsの制御方法など、限られた環境で安定稼働させるためのエンジニアリングの知見が詰まっている。技術的な挑戦と文化祭の楽しさを両立させた事例。","importance":6},{"title":"2026年 AIハーネスの学びをまとめてみた","url":"https://zenn.dev/kamo_tomoki/articles/cd95c872fda4fc","source":"Hatena","published_at":"2026-12-30 06:06","genre":"web","genre_label":"Web開発・言語","headline":"AI開発を安定させる「hooks」活用と検査の自動化戦略","summary":"AIにコードを書かせる際、指示（Skill）だけではルールが守られない課題に対し、機械的に操作を止める「hooks」の導入が有効であると解説している。AIがlint警告を無視するようなケースでも、hookで強制的に修正を促すことで品質を維持できる。\n\nまた、型検査やE2Eテスト、ミューテーションテストを組み合わせた多層的な検査体制を構築し、深夜の自動実行環境（Orca）と連携させることで、AI主導の開発でも信頼性を担保している。プロジェクトごとにBotを配置し、過去の判断を引き継ぐ運用も推奨している。","importance":9},{"title":"Vue Fes Japan 2026 学生支援参加レポート","url":"https://zenn.dev/koseeee_27/articles/vuefes-2026-student-report","source":"Zenn","published_at":"2026-12-30 17:27","genre":"other","genre_label":"総合・その他IT","headline":"Vue Fes Japan 2026学生支援参加レポート：OSS開発の現場に触れて","summary":"Vue Fes Japan 2026に学生支援枠で参加した学生エンジニアによるレポート。Evan You氏のキーノートや、Vite+コアチームメンバーとの交流を通じ、OSS開発のリアルな現場と技術トレンドを体感した。\n\nAstroのRust移行やVite Taskのキャッシュ戦略など、高度な技術セッションに触れ、自身の学習意欲が大きく刺激された様子を記述。技術的な知見だけでなく、エンジニアとしてのキャリアやOSSへの貢献に対する考え方が深まった1日を振り返る。","importance":4},{"title":"AI を使った PR はどこまで許される？ オープンソース10プロジェクトの方針を比べた","url":"https://zenn.dev/kzys/articles/oss-ai-contribution-policies","source":"Zenn","published_at":"2026-12-30 17:32","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"オープンソースプロジェクトにおけるAI利用方針の比較と現状","summary":"containerd、Kubernetes、Linuxカーネルなど、主要10のオープンソースプロジェクトにおけるAI利用方針を調査。AI生成コードの開示義務や、コミットトレーラー（Assisted-by等）の扱いについて、プロジェクトごとに温度差があることを明らかにした。\n\nAIによる貢献を認める一方で、宣伝目的の利用や責任の所在を明確にするため、各コミュニティが独自のルールを策定している。OSS開発におけるAIとの付き合い方について、透明性と責任のバランスが重要視されている。","importance":7},{"title":"「Leanで証明済み」というラベルが重大な不備を隠蔽、AnthropicによるClaude執筆の暗号学ノート222件のレビュー内で誇張された主張の最悪な事例10件が明らかに","url":"https://gigazine.net/news/20261230-anthropic-crypto-dump/","source":"Hatena","published_at":"2026-12-30 07:29","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Anthropicの暗号学ノートにおける「形式証明」の不備と誇張された主張を指摘","summary":"Anthropicが公開した暗号技術に関する222件の研究ノートに対し、Symbolic Softwareが詳細な調査を実施。多くの形式証明が、実世界のセキュリティ保証とはかけ離れた「証明の対象と実際のコードが食い違う」状態であることを明らかにしました。\n\nML-DSAの還元プロセスや、ハードウェアのタイミング攻撃に対する脆弱性など、10の重大な不備を指摘。「Leanで証明済み」というラベルが、実質的な安全性を担保していない「見せかけの証明」になっていると厳しく批判しています。","importance":9},{"title":"はじめてのMMMをClaude Codeで動かす","url":"https://zenn.dev/wise_nyaa2761/articles/ai-mmm-01-first-run","source":"Zenn","published_at":"2026-12-30 21:56","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeで始めるマーケティング・ミックス・モデリング（MMM）","summary":"統計知識がなくてもAIを活用して広告効果を分析できる「MMM（マーケティング・ミックス・モデリング）」の入門連載。Googleの「Meridian」と「Claude Code」を組み合わせ、広告費と売上データから効果を推定する環境構築手順を解説する。\n\nMMMの基本概念であるアドストックや飽和効果の説明に加え、Claude Codeに特定のスキル（手順）を学習させることで、分析コードの生成から結果の解釈までを自動化する手法を紹介。まずは架空データを用いた分析の実行を目指す。","importance":8},{"title":"CYCOMPE 2026 で優勝した話","url":"https://zenn.dev/risu729/articles/92737987abb92c","source":"Zenn","published_at":"2026-12-30 14:45","genre":"other","genre_label":"総合・その他IT","headline":"バックエンド競技イベント「CYCOMPE 2026」で優勝した開発者の戦略と振り返り","summary":"サイバーエージェント主催のバックエンド競技イベント「CYCOMPE 2026」で優勝した参加者による振り返り記事。本競技は、仕様変更やインシデント対応を短時間で実装し、ベンチマークを競う形式で行われました。\n\n勝因として、AI（Codex）をフル活用した開発フローと、ISUCONでの反省を活かした単一セッションでの運用が挙げられています。実務とは異なるスピード重視の開発体験を通じて、エージェント環境の最適化やGo言語の有用性を再確認した貴重なレポートです。","importance":5},{"title":"AIはPCで“やりたいこと”をどう変えたのか？　AIエージェントが広がった2026年を振り返る","url":"https://www.itmedia.co.jp/pcuser/articles/2612/30/news018.html","source":"Hatena","published_at":"2026-12-30 17:22","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AIエージェントがPCの選び方を変えた2026年を振り返る","summary":"2026年はAIエージェントが実用化され、PCの役割が「目的を果たす手段」から「AIを動かす基盤」へと変化した年となった。半導体不足による価格高騰が続く中、ユーザーは単なるスペックではなく、AI体験を重視するようになっている。\n\nAppleのMacBook Neoのような手頃なデバイスが人気を博す一方、ハイエンド機ではローカルAIの活用が進むなど、PC市場の二極化が進行。AIに支配された1年を総括し、2027年のPC選びの基準を考察する。","importance":6},{"title":"パフォーマンスを考慮した3D表現をThree.jsで実装してみた（Next.js + WebGL）","url":"https://zenn.dev/kazuki_tam/articles/5a07bc37de1880","source":"Zenn","published_at":"2026-12-30 21:47","genre":"web","genre_label":"Web開発・言語","headline":"Three.jsとNext.jsで実現するパフォーマンス重視の3D表現","summary":"Webサイトに3D表現を導入しつつ、パフォーマンスを維持するための実装手法を解説。依存関係スキャンツール「PackageScanner」のトップページを例に、Three.jsを用いたインタラクティブな3D演出と、ページ読み込み速度を両立させる工夫を紹介する。\n\nReact Three Fiberを使わずThree.jsを直接制御し、シーンを分割して描画する手法や、走査線による視覚効果の実装方法を詳述。ユーザー体験を損なわないためのコンポーネント構成や、3D処理の最適化戦略が示されている。","importance":7},{"title":"生成AIが発展した現在に5年前の自分がタイムスリップしたときに教えたいこと","url":"https://zenn.dev/izm/articles/c3be71d879f65e","source":"Zenn","published_at":"2026-12-29 21:06","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代のエンジニアキャリア、PdM視点と設計判断の重要性","summary":"AIによってコード生成が安価になった現在、エンジニアには「どう書くか」以上に「何を作るか、なぜ作るか」というPdM（プロダクトマネージャー）的な視点が求められている。\n\n若手エンジニアには、単一ツールの開発から保守までを任せることでPdMの練習を業務時間内に積ませるべきだと提言。シニアエンジニアには、技術的負債の判断や、AIを駆使した大規模なリプレイスの設計判断など、より高いレイヤーでの意思決定が求められるようになっている。","importance":8},{"title":"インターネット激動の30年・300の出来事【全リスト】　創刊30周年「INTERNET Watch」が見た1996-2025 バックナンバーで振り返る","url":"https://internet.watch.impress.co.jp/docs/special/2165645.html","source":"Hatena","published_at":"2026-12-30 06:20","genre":"other","genre_label":"総合・その他IT","headline":"INTERNET Watch創刊30周年、1996-2025年のネット史300大ニュース","summary":"1996年2月に創刊した「INTERNET Watch」が30周年を迎え、1996年から2025年までの30年間にわたる主要トピック300本をまとめた総集編を公開した。\n\nブラウザ戦争やYahoo! JAPANの設立、ADSLの普及からSNSの台頭、そして近年のAIブームに至るまで、インターネットの進化を象徴する出来事が網羅されている。各項目から当時の解説記事へアクセス可能であり、激動のインターネット史を振り返る貴重なアーカイブとなっている。","importance":5},{"title":"AWS CLIで新しいアカウントを作成する","url":"https://zenn.dev/saito_aws/articles/c7fe7d53633190","source":"Zenn","published_at":"2026-12-30 20:49","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWS CLIで組織内のメンバーアカウント作成と権限割り当てを自動化","summary":"AWS Organizations環境において、AWS CLIを使用して新規メンバーアカウントを作成し、IAM Identity Center経由でアクセス権限を割り当てる手順を解説。検証環境構築の自動化を目的としたコマンド操作を詳述する。\n\nアカウント作成のステータス確認から、PrincipalIdの取得、create-account-assignmentによる許可セットの割り当てまでの一連の流れを網羅。プロファイル設定の注意点や、PrincipalType（USER/GROUP）の管理ミスを防ぐための運用上のヒントも提供している。","importance":7},{"title":"AIエージェントの記憶を3回比べた：会話の検索は正答率48%→100%で導入、残り2つはやめた","url":"https://zenn.dev/seiastral/articles/ai-agent-kioku-kensaku-ab-test","source":"Zenn","published_at":"2026-12-30 17:54","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントの記憶管理：会話検索の導入と検証設計の教訓","summary":"社内事務を担うAIエージェントの記憶不足を解消するため、3つの手法を比較検証。会話検索機能（recall_chat）は正答率を大幅に向上させ導入に至ったが、他の手法は効果が限定的で採用を見送った。\n\nSQLiteのFTS5を用いた日本語検索の実装詳細や、検証前のサンプルサイズ計算の重要性を強調。特に、統計的に有意な結果を得るための事前設計を怠ったことによる失敗から、データ駆動型開発の教訓をまとめている。","importance":8},{"title":"日本語音声合成を極限まで小型化した話","url":"https://zenn.dev/yossy0107/articles/134cbdce89f114","source":"Zenn","published_at":"2026-12-30 14:42","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"マイコンで日本語を喋らせる！極限まで小型化した音声合成エンジン「Koyori-TTS」","summary":"高校生クリエイターが開発した、ESP32単体で動作する日本語音声合成エンジン「Koyori-TTS」の技術解説。音響モデルをわずか996バイトにまで圧縮し、8ビットマイコンでも自然な日本語発話を実現しました。\n\n音声波形ではなく「発声空間上の軌跡」として音声を捉える独自のアプローチを採用し、DDSP（微分可能なデジタル信号処理）を用いてAIに発声器の操作を学習させています。限られたリソースで高度な合成を実現する、電子工作とAIの融合事例です。","importance":7},{"title":"Solid.js2.0のチュートリアルを終えて、つまずいたところまとめ","url":"https://zenn.dev/ryuta09/articles/bf4eaeaca0b50e","source":"Zenn","published_at":"2026-12-30 21:33","genre":"web","genre_label":"Web開発・言語","headline":"React開発者がSolid.js 2.0を学んでつまずいたポイントまとめ","summary":"ReactからSolid.js 2.0へ移行する際に直面しやすい概念の違いを解説。コンポーネントが一度しか実行されないというSolid.jsの特性に基づき、propsの扱い、Forコンポーネントでのkey不要論、SignalとStoreの丸括弧による読み取りなど、Reactとの差異を整理した。\n\n特に、データの取得や更新におけるcreateMemoやactionの活用、楽観的更新の実装方法など、リアクティブなデータ管理の勘所をチュートリアルを通じて解説。React開発者がスムーズにSolid.jsへ適応するためのガイドとなっている。","importance":6},{"title":"先日、ふと衣類のサイズ表記について考えていて、どうにも納得がいかなく..","url":"https://anond.hatelabo.jp/20261230144428","source":"Hatena","published_at":"2026-12-30 14:48","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"先日、ふと衣類のサイズ表記について考えていて、どうにも納得がいかなくなった。","summary":"先日、ふと衣類のサイズ表記について考えていて、どうにも納得がいかなくなった。女性用のブラジャーのサイズ表記を思い出してほしい。\n\nA65、B70、C75、D80……。アルファベット（カップ容量）と数字（アンダーバスト）による、精密な二次元マトリクスだ。\n\nわず か5cm刻みのアンダーと数 センチ 刻みの トップ の差で 人類 の胸囲を極限まで細 分化 して受け止めようとする アパレル 界の 狂気 じみた エンジニアリング がそこにある。翻って、俺たち男の服はどうだ。\n\n終わり である 。たまに XL とか LL があるくらいだ。\n\n人類 の半分を占める男という生き物の体型を、たった3段階の雑な 一次元 で処理している。たとえば、Mを着ると肩幅がキツくてつっぱり、腕を上げた瞬間に 背中 の縫い目が 悲鳴 を上げる。\n\n仕方がないのでLを手に取ると、今度は急に着丈が長くなりすぎて、まるで親戚のおじさん から の お下がり を着ているようなシルエットになる。袖も余る。","importance":5},{"title":"OpenWrtを25.12に上げたらフレッツ光クロスでDHCPv6-PDが降りなかった：上げる前にDUIDを固定する","url":"https://zenn.dev/fieldtech/articles/openwrt-25-12-flets-dhcpv6-pd-duid","source":"Zenn","published_at":"2026-12-30 20:33","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"OpenWrt 25.12への更新でフレッツ光クロスのIPv6が繋がらない問題","summary":"OpenWrtを25.12系へ更新した際、フレッツ光クロスでDHCPv6-PDが取得できなくなる事象の原因と対策を解説。新版で導入されたDUID-UUID形式がNTTの環境と相性が悪い可能性を指摘し、更新前にDUID-LLへ固定する手順を提示する。\n\nログ解析からDHCPv6のクライアントID（DUID）の差異を特定し、設定ファイルによる固定方法を詳述。同様の環境で更新を検討しているユーザーに向けた、トラブル回避のための重要な知見となっている。","importance":7},{"title":"海賊版より厄介？　ファンがAIで先に作る“アニメの続き”に、業界はどう向き合うか","url":"https://www.itmedia.co.jp/news/article/2612/30/2000004475/","source":"Hatena","published_at":"2026-12-30 13:01","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ファンがAIでアニメの続きを生成する動きに、業界はどう向き合うべきか","summary":"動画生成AIの進化により、ファンが未公開のアニメの続きをAIで勝手に映像化する動きが波紋を広げています。これに対し、クリエイターからは「AIでアニメ化しないでほしい」という拒絶と、「やっと時間が動き出した」という感動の対照的な反応が見られます。\n\n著作権侵害という法的課題に加え、ファンと正規コンテンツの共存関係が問われています。AI技術が「動き」の緩急まで再現する中、業界は単なる取り締まりだけでなく、ファンとの新たな関係構築を模索する時期に来ています。","importance":9},{"title":"表のブクマを真似してmuseにIMEを作らせたら一日でメインIMEになった","url":"https://anond.hatelabo.jp/20261229224136","source":"Hatena","published_at":"2026-12-29 22:46","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AIにIMEを作らせたら一日でメイン環境に、開発の民主化を実感","summary":"既存のIMEに不満を感じたユーザーが、AI（Muse）の力を借りて自分専用のAndroid用IMEを開発し、わずか一日でメイン環境として利用可能にした事例。フリック入力や辞書機能、記号入力など、要望を伝えるたびにAIが即座に実装・修正を行うプロセスが紹介されている。\n\n仕様の不備やバグも対話を通じて迅速に解消され、既成アプリのアップデートを待つ必要がない開発体験に衝撃を受けている。個人の不満を即座にソフトウェアへ反映できるAI時代の開発の可能性と、自身のキャリア観への影響について綴られている。","importance":8},{"title":"AI前提の開発が辛すぎるので、生き残るために色々と工夫した2026年","url":"https://zenn.dev/tenkei/articles/f38419c42e18ab","source":"Hatena","published_at":"2026-12-29 20:59","genre":"web","genre_label":"Web開発・言語","headline":"AI前提の開発を乗り切るためのセッション管理と役割分担","summary":"AIの進化に伴い、AI前提の開発における大量のアウトプットと短い納期に疲弊したエンジニアが、生き残るための工夫を共有している。ClaudeのMaxプランへの加入で制限を解消し、セッションを短期間で使い捨てるスタイルへ転換した。\n\n設計、実装、レビュー、テストといった役割を「Skill」として定義し、セッションごとに役割を限定することで、コンテキストの肥大化を防ぎ、効率的な開発を実現している。コードを書くことだけでなく、読むことすらAIに任せるリスクを取ったスピード重視のスタイルを実践している。","importance":9},{"title":"印刷業界で「入稿データはAIで作ってますけど大丈夫ですか？」という質問に、「AIってイラレのことですよね？」とAdobe IllustratorかAIなのかを確認するのが面倒くさい","url":"https://togetter.com/li/2791883","source":"Hatena","published_at":"2026-12-30 10:21","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"印刷業界で頻発する「AI入稿」の誤解、Adobe Illustratorとの混同が招く混乱","summary":"印刷業界において、顧客からの「入稿データはAIで作っています」という言葉が、生成AIではなくAdobe Illustrator（.aiファイル）を指しているケースが多く、現場で確認作業が煩雑化しているという話題。\n\n生成AIによるデータ入稿が普及し始めたことで、両者の混同がさらに混乱を招いています。専門用語の共通認識が異なる業界間でのコミュニケーションの難しさを浮き彫りにした、現場のリアルな苦悩です。","importance":4},{"title":"古本買取のVALUE BOOKS","url":"https://www.valuebooks.jp/notice/20261230","source":"Hatena","published_at":"2026-12-30 19:47","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"バリューブックスの業務システムへ不正アクセス、情報漏えいの可能性","summary":"株式会社バリューブックスが運用する販売管理業務システムにおいて、第三者による不正アクセスが発生しました。これにより、顧客情報の漏えいが発生した可能性があることが判明しています。\n\n同社は現在詳細な調査を進めており、被害の全容把握と再発防止策の策定を急いでいます。利用者は今後の公式発表に注意し、不審な連絡等がないか警戒が必要です。","importance":7},{"title":"ローカル LLM を指揮官の席に座らせる：戦術ゲーム ECHELON で、人間と同じ情報と同じ命令だけを渡す作り","url":"https://zenn.dev/ikokeba/articles/echelon-local-llm-commander-seat","source":"Zenn","published_at":"2026-12-30 19:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"戦術ゲーム『ECHELON』でローカルLLMを指揮官として運用する仕組み","summary":"個人開発の戦術ゲーム『ECHELON』において、ローカルLLMを指揮官として配置するシステムを構築。人間と同じ情報（JSON形式の観測データ）のみを渡し、命令を受け取る設計を採用している。\n\nLLMの応答を「信用しない入力」として扱い、妥当性を検証した上でゲーム内の関数を実行する仕組みを実装。推論遅延を考慮し、ゲームを止めずに命令を非同期で反映させることで、AIと人間が共存する戦場シミュレーションを実現した。","importance":7},{"title":"PC価格高騰で需要低迷　ASUS・Acer・MSIの在庫が約3.3兆円に急増","url":"https://sumahodigest.com/?p=79624","source":"Hatena","published_at":"2026-12-29 17:02","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"PC需要低迷と価格高騰でASUSなど大手メーカーの在庫が急増","summary":"PC価格の上昇と需要の落ち込みにより、ASUS、Acer、MSIの大手PCメーカー3社の在庫が急増している。2026年9月末時点の在庫総額は約3.3兆円に達し、前年同期比で大幅に増加した。\n\n部品の先行確保が裏目に出た形であり、各社は在庫消化に苦戦している。2027年モデルに向けては、コスト削減のために安価なメモリやプロセッサの採用を検討するなど、調達計画の見直しを迫られている。PC市場が部品不足から需要減少という構造的な問題へシフトしている現状が浮き彫りとなった。","importance":7},{"title":"リプレイスのE2Eテストで「旧システムと同じ動きをする」をどう確かめたか：ゴールデンマスターテストの実践","url":"https://zenn.dev/appleworld/articles/7022c06ac6d82e","source":"Zenn","published_at":"2026-12-29 16:00","genre":"web","genre_label":"Web開発・言語","headline":"リプレイス成功の鍵、ゴールデンマスターテストによる新旧比較","summary":"基幹システムのリプレイスにおいて、旧システムと新システムの挙動を比較する「ゴールデンマスターテスト」をE2Eテストに導入した事例。旧システムで取得した予約データを録画し、新システムで再生して出力を突き合わせることで、仕様の差異を網羅的に検出した。\n\nOutboxパターンによるDB更新の検証や、動的な値の正規化など、テストの信頼性を高める工夫がなされている。検出された差分を「不具合」「仕様変更」「期待値の誤り」に分類して対応することで、安全な移行を実現した。単体テストではカバーできないシステム間のつなぎ目の不具合を特定するのに極めて有効な手法である。","importance":9},{"title":"NVIDIA's RTX 3090 Compiles 1.46 Million Lines Of Linux Kernel Code In Just 0.57 Seconds, Nearly 49x Faster Than AMD's EPYC CPU","url":"https://wccftech.com/nvidias-rtx-3090-compiles-1-46-million-lines-of-linux-kernel-code-in-just-0-57-seconds-nearly-49x-faster-than-amds-epyc-cpu/","source":"Hatena","published_at":"2026-12-30 16:44","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"RTX 3090でLinuxカーネルを高速コンパイルする実験的プロジェクト","summary":"CUDAを活用してC言語のコンパイル処理をGPUへオフロードするオープンソースプロジェクト「gpucc」が、RTX 3090を用いてLinuxカーネルのコンパイルを劇的に高速化した。\n\n従来のCPUベースのコンパイルと比較して最大61倍の速度を達成。プリプロセッサから機械語生成までをGPUで完結させる野心的な試みであり、ソフトウェア開発のワークフローを根本から変える可能性を秘めている。","importance":8},{"title":"【特集】 iPhoneのAIはなぜ微妙なままなのか。Muse人気が突いたスマホ標準AIの弱点","url":"https://pc.watch.impress.co.jp/docs/topic/feature/2168735.html","source":"Hatena","published_at":"2026-12-30 06:53","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"iPhoneのAIがMuseに劣る理由、プライバシー重視とビジネス戦略の壁","summary":"2026年にMetaの「Muse」などAIエージェントが急速に普及する中、iPhoneの「Siri AI」やPixelの「先回りアシスト」といったスマホ標準AIが話題性で後塵を拝している。その背景には、スマホメーカーがデバイス上の処理を重視するビジネス特性がある。\n\nAppleなどはプライバシー保護のため、重要な個人情報をクラウドに送らず端末内で処理する設計を徹底している。また、高性能な端末を売るための付加価値としてAIを位置づけている側面もある。クラウド連携を強みとする外部AIサービスに対し、端末制御を重視するスマホ標準AIは、利便性とプライバシーのバランスという難しい課題に直面している。","importance":8},{"title":"Mac を買い替えたときのメモ 2026 - 大西ブログ","url":"https://onishi.hatenablog.com/entry/2026/12/30/075137","source":"Hatena","published_at":"2026-12-30 07:52","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Mac買い替え時の環境構築メモ：デフォルト設定を重視したミニマルな開発環境","summary":"MacBook Proの買い替えに伴う、環境構築の備忘録。移行アシスタントを使わず、まっさらな状態から手動で設定を行うことで、不要なアプリの断捨離と設定の見直しを図っています。\n\niTerm2からTerminal.appへの回帰や、SSH鍵の1Password管理、miseによる開発環境管理など、流行を取り入れつつも「なるべくデフォルト」を維持するミニマルな構成が特徴。エンジニアの生産性を高めるための設定の最適化プロセスが記録されています。","importance":5},{"title":"FFT のアルゴリズムを数学的に改善した話","url":"https://zenn.dev/genf740/articles/ef51af57052140","source":"Hatena","published_at":"2026-12-30 03:02","genre":"web","genre_label":"Web開発・言語","headline":"FFTアルゴリズムを数学的に改善、演算回数を12.5%削減","summary":"高速フーリエ変換（FFT）の演算回数を、中間変数の共有と係数の最適化により、主要項で12.5%削減する手法を提案している。Linzer & Feig (1993) 以来の改善となる可能性がある。\n\n著者はOptuna開発の経験を活かした探索器で演算を探索し、物理学の知見とAIによる証明支援を用いてこの最適化を発見した。FMA命令を活用し、再帰的な構造全体で演算を削減することで、AArch64およびx86-64環境での実測高速化を確認している。","importance":7},{"title":"Passkey RefreshによるパスキーのPQC移行を動作検証する","url":"https://zenn.dev/semi13/articles/passkey-refresh","source":"Zenn","published_at":"2026-12-30 14:34","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"WebAuthn仕様に基づくパスキーのPQC（耐量子計算機暗号）移行手法の解説","summary":"2026年12月時点でのWebAuthn仕様を活用し、既存のパスキーをPQC（ML-DSA等）対応パスキーへ移行させる「Passkey Refresh」の仕組みを解説。RP（Relying Party）側で認証後にPQC対応の再登録を促すUIを実装する具体的なフローを紹介しています。\n\n2027年前半に予定されているWebAuthn APIの「Automatic Algorithm Upgrades」までの代替手段として有効ですが、UXの課題も指摘。将来的な標準機能への移行を見据えた、現時点での現実的な実装戦略がまとめられています。","importance":8},{"title":"「AIでできる」は「やっていい」「面白い」とは限らない。『Inverted Angel』開発者が研究者として、生成AIで動くゲームの倫理的・法的・社会的課題を整理した調査報告書を公開 - AUTOMATON","url":"https://automaton-media.com/articles/newsjp/20261230-487841/","source":"Hatena","published_at":"2026-12-30 16:48","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"生成AIゲーム開発における倫理的・法的課題の調査報告書","summary":"『Inverted Angel』開発者であり研究者でもある若林魁人氏が、生成AIを活用したゲーム開発における倫理的・法的・社会的課題を整理した調査報告書を公開した。\n\n「AIでできること」と「やるべきこと」の境界線について、クリエイターが直面する複雑な課題を学術的かつ実践的な視点から考察。AI時代のゲーム開発において、開発者が考慮すべきガイドラインを提示している。","importance":7},{"title":"神話のプログラム言語 Odin ORMを試す","url":"https://zenn.dev/ohkan/articles/dc34ae5ab46e28","source":"Zenn","published_at":"2026-12-30 22:00","genre":"web","genre_label":"Web開発・言語","headline":"Odin言語で複数DBを統一的に扱うORM「odin-databases」の活用","summary":"Odin言語でPostgreSQL、SQLite3、DuckDBを同一のインターフェースで操作できるORMライブラリ「odin-databases」の導入と使い方を解説。メンテナンスが停止しているライブラリを最新のOdinコンパイラに対応させるための修正手順や、環境構築のポイントをまとめた。\n\n各データベースごとの接続設定や、SQL実行、データ抽出のコード例を紹介。特にDuckDB利用時のDLLパス指定や、PostgreSQLでのコネクションプール設定など、実用的な実装上の注意点を網羅している。","importance":5},{"title":"アンソロピック、隠しコードで端末情報収集　スパイウエアと批判も - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOGN3000H0Q6A231C2000000/","source":"Hatena","published_at":"2026-12-30 09:20","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AnthropicのClaudeアプリが端末情報を無断収集、スパイウェア批判を受けテスト終了","summary":"Anthropicが「Claude」のPCアプリで、利用者に明示せず端末情報を収集していたことが判明し、不正防止テストを終了しました。ネット上では個人情報を抜き取る「スパイウェア」同然との批判が噴出しています。\n\n不正検知を目的とした試験とはいえ、透明性を欠いたデータ収集はユーザーの信頼を大きく損なう結果となりました。AI企業のセキュリティ対策とプライバシー保護のバランスが改めて問われています。","importance":8},{"title":"AIにE2Eを任せると不具合を見逃すのか？ 20体分の依頼でPlaywrightとe2eを比べた","url":"https://zenn.dev/egu777/articles/e2e-analyzer-ai-replay","source":"Zenn","published_at":"2026-12-30 16:29","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントにE2Eテストを任せる際の信頼性とパフォーマンス検証","summary":"AIエージェントにE2Eテストの操作や合否判定を任せた際の不具合検出能力を検証。バグを仕込んだ20件のテストケースを用い、Playwright等のコードベースとAIによるリプレイ方式を比較した。\n\nAIはバグを正しく検出したが、金額照合などの重要判定はコードに残すべきとの結論に至った。また、20体のエージェントが同時にテストを依頼した場合の順番待ち問題など、CI/CD環境におけるAI運用の現実的な課題を浮き彫りにした。","importance":7},{"title":"【2026→2027】「Javaの罪」を解説した私が、今度はJavaでスクリプト言語を作りたい理由","url":"https://zenn.dev/sen_shimizu/articles/73f9c98301fac7","source":"Zenn","published_at":"2026-12-30 18:56","genre":"web","genre_label":"Web開発・言語","headline":"Javaで独自のスクリプト言語を開発する試み：言語仕様と契約プログラミング","summary":"「Javaの罪」を解説した著者が、Javaの言語仕様や設計思想を深く理解するために、独自のスクリプト言語（.eg）の開発に着手。Javaの厳格な型や仕様がプログラマーに強いる制約を、自ら言語を作ることで再考する。\n\nアノテーションを用いた契約プログラミング（事前・事後条件の検査）を言語機能として実装し、Javaのインタプリタ上で動作させる試み。言語設計者としての視点から、エラーハンドリングや仕様決定の難しさと面白さを探求している。","importance":5},{"title":"Starlinkのアンテナ端末、触れずに乗っ取れる脆弱性　報告当日に修正","url":"https://japan.cnet.com/article/35257133/","source":"Hatena","published_at":"2026-12-30 08:48","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Starlinkアンテナ端末の脆弱性、触れずに乗っ取れる欠陥を報告当日に修正","summary":"ウィーン工科大学の学生が、SpaceXのStarlinkアンテナ端末を物理的な接触なしで乗っ取れる脆弱性を発見。ローカルネットワーク経由で制御を奪える深刻な欠陥でしたが、報告当日に修正されました。\n\n研究成果はハッカー会議で発表され、学生は報奨金を受け取るとともにStarlinkのセキュリティ向上に協力しています。衛星通信インフラのセキュリティに対する継続的な監視と迅速な対応の重要性を示す事例です。","importance":8},{"title":"Inside the Mind of a DeepSeek Engineer","url":"https://www.fredgao.com/p/inside-the-mind-of-a-deepseek-engineer","source":"Hatena","published_at":"2026-12-30 12:27","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"DeepSeekエンジニアが語るAI開発の最前線と「自己革命」の精神","summary":"DeepSeekのエンジニアLiu Shengyu氏による年末の考察。AIの急速な進化により自身の専門知識が陳腐化する未来を予見しつつも、悲観的にならず「自分自身を革命する」という前向きな姿勢を示しています。\n\nAI開発におけるオープンソース対クローズドソースの議論や、米中AI競争の渦中に身を置く技術者の視点を共有。AIがもたらす社会変革と、技術者としてその波にどう向き合うべきかという哲学的な問いかけが綴られています。","importance":7},{"title":"24時間止まらないハーネスの始まりは2行の手順書｜おーたに","url":"https://note.com/lirispp/n/n3459cb7298d4","source":"Hatena","published_at":"2026-12-29 16:37","genre":"web","genre_label":"Web開発・言語","headline":"24時間稼働する開発ハーネスを構築した3ヶ月の軌跡","summary":"Surface Proを活用したノートアプリ「Jotteo」の開発において、AIを活用して3ヶ月で24時間動き続ける開発ハーネスを構築した過程を振り返る。最初は対話的な開発から始まり、次第にAIが主導するシステムへと進化させた。\n\n外部仕様の策定から技術検証、Issue管理までをAIと連携して自動化。特に「進め方」を定義した2行の手順書から始まり、ループを回すたびに手順を洗練させていった。AIを単なるコーディングツールではなく、開発環境の構築と運用を担うパートナーとして活用する手法が示されている。","importance":8},{"title":"MarinadeのSOLステーキングを引き出す（Solana CLIで）","url":"https://zenn.dev/acntechjp/articles/560dad28bc6b49","source":"Zenn","published_at":"2026-12-30 19:29","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Solana CLIを用いたMarinade Nativeステーキングの引き出し検証","summary":"Marinade Nativeを利用したSOLステーキングにおいて、サービスが閉鎖された状況を想定し、Solana CLIのみで資産を引き出せるかを検証した。ステーキング口座の権限管理とトランザクション構造を詳細に分析している。\n\n検証の結果、Withdraw AuthorityがあればCLI経由で全額回収可能であることを確認。ステーキング解除時のトランザクション分割や手数料の仕組みなど、Solanaの内部動作を深く理解するための技術的知見が得られた。","importance":6},{"title":"AIが進化しても残る難題　「リアルタイム翻訳」は会話に合う訳し方を選べるか","url":"https://www.itmedia.co.jp/news/article/2612/30/2000004456/","source":"Hatena","published_at":"2026-12-30 10:39","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIリアルタイム翻訳の進化と、会話の文脈に適した訳し方の難しさ","summary":"DeepL Voiceなどの登場により、リアルタイム音声翻訳の精度が向上していますが、単なる正確性だけでは不十分な課題が残っています。AIグラスや会議ツールでの翻訳利用が進む一方、会話の文脈や話者の意図を汲み取った「適切な訳し方」の選択が重要です。\n\n技術的には進化しても、対面コミュニケーションにおける自然なやり取りにはまだ壁があります。AI翻訳が普及する中で、単なる言語変換を超えた「コミュニケーションの質」をどう担保するかが今後の焦点となります。","importance":7},{"title":"2026年末のご挨拶とCrawlHack(SEOゲーム)公開／辻正浩 - Web > SEO","url":"https://webweb.hatenablog.com/blog/other/2026-end","source":"Hatena","published_at":"2026-12-30 14:49","genre":"web","genre_label":"Web開発・言語","headline":"SEO専門家・辻正浩氏が2026年末に振り返るSEOの変遷とAI時代の展望","summary":"SEO専門家として20年のキャリアを持つ辻正浩氏が、2026年末の振り返りと共に、自身のプロフィールサイトで公開したクローラー体験型ゲーム「CrawlHack」を紹介。AIの台頭により検索環境が複雑化する中、定型的なSEOは役割を終えつつあると指摘しています。\n\n結論として、今後のSEOは「属人性」を排除するのではなく、現場での実務経験を通じて高い専門性を育てることが重要であると強調。2027年は、意欲ある人材が難度の高い現場で力を発揮できる環境づくりに注力する方針を示しました。","importance":6}]};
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
