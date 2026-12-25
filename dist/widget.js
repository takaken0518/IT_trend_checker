// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-25 14:45:14 JST","total_count":35,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"生成AIで実装は速くなった。次に必要なのは、現場の「シフトアップ」","url":"https://zenn.dev/niwa03/articles/59c76653a5e3c2","source":"Zenn","published_at":"2026-12-25 12:17","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"生成AIによる実装高速化に伴うボトルネック「レビュー」への対応策","summary":"生成AIの普及により開発の「シフトレフト（前倒し）」が加速したが、コードを書く速さに人の読む速さが追いつかず、レビューが新たなボトルネックとなっている。シニア層への負担集中や若手の育成機会喪失といった課題が顕在化している。\n\n解決策として、実装だけでなくレビューや設計判断、育成へと現場の役割を引き上げる「シフトアップ」が不可欠である。AIで短縮された時間をレビューやチームビルディングに充て、開発プロセス全体を最適化することが、品質を維持しながら速さを享受するための鍵となる。","importance":8},{"title":"Lean で検証した関数を使って Rust の実装を差分テストする","url":"https://zenn.dev/rikitoro/articles/1b19247ec3899a","source":"Zenn","published_at":"2026-12-25 11:31","genre":"web","genre_label":"Web開発・言語","headline":"Leanで証明した関数を活用したRust実装の差分テスト手法","summary":"Leanで正しさを証明したアルゴリズムを、Rustの本番実装のテストオラクルとして活用する手法を検証した。Leanの関数を外部から呼び出し、プロパティベーステスト（PBT）ライブラリのproptestと組み合わせることで、自動的にバグを検出する仕組みを構築した。\n\nこの手法により、過半数を得た候補を返すといった性質をランダムな入力で検証可能となり、バグ混入時の反例特定も容易になった。証明済みのモデルをテストに活用することで、実装の信頼性を飛躍的に高めることができる。","importance":8},{"title":"AIで実装が速くなるほど、確認が詰まる ── AI前提の開発環境にTiDBを選んだ理由","url":"https://zenn.dev/aircloset/articles/4456f7ea0a979e","source":"Zenn","published_at":"2026-12-25 08:38","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AI前提の開発環境においてTiDBが選ばれる理由","summary":"AIによる実装の高速化に伴い、検証環境の不足がボトルネックとなる中、エアークローゼットでは開発基盤のDBとしてTiDBを採用した。決め手は、本番相当の環境を安価かつ即座に複製できるブランチ機能と、使わない間はコストが0になるサーバーレス構成にある。\n\nPRごとに専用のDB環境を立ち上げることで、テストコードだけでなくE2Eでの自動確認を回すことが可能となった。AI時代の開発では、大きな環境を一つ動かすことよりも、小さな環境をたくさん、速く、安く立てられるDBが不可欠である。","importance":9},{"title":"「暗号資産」と「仮想通貨」、どう使い分ける？ Google検索2,130回の観測から","url":"https://zenn.dev/kamakuraquant/articles/3c978c8fb52e79","source":"Zenn","published_at":"2026-12-25 12:15","genre":"other","genre_label":"総合・その他IT","headline":"Google検索観測から見る「暗号資産」と「仮想通貨」の使い分け","summary":"IT分野で頻出する「暗号資産」と「仮想通貨」といった用語の使い分けについて、Google検索画面のオートコンプリートや関連検索を2,130回観測し、ユーザーの検索傾向とWeb上の表記を調査した。\n\n調査の結果、検索候補には「仮想通貨」が残りやすく、検索結果のタイトル等には「暗号資産」が多く現れる傾向が確認された。結論として、初出時に併記を行い、以降は文脈に応じて正確な用語を選択する運用が推奨される。用語の揺れは検索環境や時期に依存するため、一律の正解はない。","importance":3},{"title":"「機械語まで証明」のRattleを動かして、Charon / Aeneas + Rocq と比べて見えた現実","url":"https://zenn.dev/mi_1222/articles/202612-rattle-vs-rocq-aeneas","source":"Zenn","published_at":"2026-12-25 12:41","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"機械語まで証明を謳うRust風言語「Rattle」の現実と限界","summary":"Anthropicが公開したRattleは、ソースコードから機械語まで証明を繋ぐ野心的なRust風言語である。しかし、実機検証の結果、その保証範囲は限定的であり、巨大な信頼計算基盤（TCB）を前提とする構造であることが判明した。\n\n結論として、Rattleは特定のメモリ安全性や機能仕様の証明には寄与するが、既存の成熟した検証手法（Charon/Aeneas+Rocq）と比較して、外部クレートへの依存やターゲット制限の面で実用上の課題が多い。研究プレビュー段階の現状では、堅実な開発には既存の検証構成の方が適している。","importance":7},{"title":"折りたたみスマホ時代のCapacitorアプリ開発 ― Ionicあり・なしで大画面対応を検証してみた","url":"https://zenn.dev/nextbeat/articles/4e5b3e975808ae","source":"Zenn","published_at":"2026-12-25 11:41","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"折りたたみスマホ対応におけるCapacitorアプリのUI挙動検証","summary":"iPhone DuoやPixel 9 Pro Foldといった折りたたみ端末の普及に伴い、Capacitorアプリにおける画面開閉時のUI挙動を検証した。特にタブバーの配置やSafe Areaの取得タイミングがOSや端末によって異なる点が課題となる。\n\n検証の結果、端末開閉時にresizeイベントが発生しないケースや、Safe Areaの値が起動直後に変化する挙動が確認された。安定したUIを実現するには、画面幅だけでなくSafe Areaの変化を動的に検知し、レイアウトを柔軟に切り替える実装が不可欠である。","importance":6},{"title":"AIで作業量の差がつかなくなった今、エンジニアに何を期待するか - 開発部のグレード定義を作り直した話 -","url":"https://zenn.dev/hacobell_dev/articles/3f6717aeae29e3","source":"Zenn","published_at":"2026-12-25 09:01","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI駆動開発時代におけるエンジニアの評価とグレード定義の再構築","summary":"AIの普及によりコードを書く量や速さで差がつきにくくなったことを受け、ハコベルの開発組織ではグレード定義を刷新した。量や速さよりも、何を解くべきかを見極め、事業成果に責任を持つ姿勢がより重視されるようになった。\n\n新しい定義では、バリューと能力を接続し、組織の存在意義を「テクノロジーで物流の課題を解くこと」と再定義した。AI駆動開発を前提に生産性10倍を目指しつつ、少人数のチームが速く価値を出し続ける組織を目指すための指針となっている。","importance":8},{"title":"将棋で「双方負け」になる局面があることをLean 4で証明する","url":"https://zenn.dev/ymg_aq/articles/dd26b9afa43de4","source":"Zenn","published_at":"2026-12-23 18:00","genre":"other","genre_label":"総合・その他IT","headline":"将棋の対局規則をLean 4で形式化し「双方負け」局面の存在を証明","summary":"将棋は二人零和有限確定完全情報ゲームとされていますが、厳密な対局規則を精査すると勝敗が一意に決まらないケースが存在します。本記事では、日本将棋連盟の対局規則を定理証明支援系「Lean 4」を用いて形式化し、論理的に「双方負け」となる局面が存在することを証明しています。\n\n記事では、連続王手の千日手や反則の優先順位といった複雑なルールをコードに落とし込み、コーナーケースを網羅的に検証しています。結果として、現行ルールには不備があることを示し、同一着手に対する優先順位を規定に加えることで、ゲームとしての整合性を保つための解決策を提案しています。形式手法を用いたルール検証の有用性を示す興味深い試みです。","importance":6},{"title":"なぜ「全部E2Eにする」という考えにこれほど心を躍らされているのか","url":"https://zenn.dev/ubie_dev/articles/42b611fb439c4b","source":"Zenn","published_at":"2026-12-25 10:08","genre":"web","genre_label":"Web開発・言語","headline":"単体テストからE2Eテスト主導へ：開発現場のパラダイムシフト","summary":"「単体テストを捨ててE2Eテストに注力すべき」という議論が活発化している。これまでのE2Eテストは遅く不安定という制約があったが、近年の自動操作技術の向上とAIによるテスト記述の効率化により、実用的な選択肢となっている。\n\nE2Eテストは「実際の使われ方」を検証できるため、ユーザー価値に直結する。今後はAIを活用してテストのメンテナンスコストを下げ、ユーザー導線を網羅するE2Eテストを増やすことが、ソフトウェア品質を担保する新たなスタンダードになる可能性がある。","importance":8},{"title":"[WebSec] 徳丸本第3版を読んだ","url":"https://zenn.dev/anri99103/articles/798f226e1db6e3","source":"Zenn","published_at":"2026-12-24 21:02","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Webセキュリティの必携書『徳丸本』第3版の読書レビュー","summary":"Webセキュリティの定番書『体系的に学ぶ 安全なWebアプリケーションの作り方 第3版』の読書感想。第2版と比較して、Docker環境への移行やSSRF、Deserializationなどの現代的な脆弱性への対応が強化されている点を評価している。\n\n脆弱性診断の専門家だけでなく、開発者がセキュリティの基礎知識として押さえておくべき内容が網羅されており、クラウド時代におけるWebアプリ開発の必携書として推奨。脆弱性診断の現場経験を踏まえ、技術スタックの変化に伴うセキュリティの常識の更新について考察している。","importance":9},{"title":"Jevは速くて安い。では精度は？ 商品選び1,600問で確かめた","url":"https://zenn.dev/aishift/articles/6dc044078cde4b","source":"Zenn","published_at":"2026-12-25 11:45","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"意思決定モデル「Jev」の精度とコストを1,600問で検証","summary":"汎用LLMとは異なり、選択や採点に特化した意思決定モデル「Jev」の性能を、ECサイトの商品選択タスクを用いて検証した。1,600問のテストの結果、Jev 1.16は汎用LLMと比較して極めて高速かつ安価であり、選択精度も高い水準を維持していることが確認された。\n\n結論として、Jevは問い合わせの振り分けやタグ付けなど、プログラム内の小さな判断を任せる用途において、コストパフォーマンスに優れた選択肢となる。特に選択肢が多い場合や条件が複雑な場合でも安定した性能を発揮する。","importance":7},{"title":"平成元年にGitHubを作るなら","url":"https://zenn.dev/bocek/articles/f2027ee0391340","source":"Zenn","published_at":"2026-12-24 11:12","genre":"other","genre_label":"総合・その他IT","headline":"平成元年（1989年）の技術でGitHubを再現する試み","summary":"1989年当時の技術環境（MS-DOS、パソコン通信、XMODEM等）を想定し、GitHubの機能を草の根BBSとして再現する試み。Claude Codeを用いて当時の制約下での実装をシミュレーションする。\n\nインターネット以前の通信環境や、当時の開発ツール（Microsoft C 5.1等）を振り返りつつ、現代のGitHubの機能がいかに高度なインフラの上に成り立っているかを再認識する。技術の歴史を辿ることで、現代の開発環境の恩恵を浮き彫りにするユニークな考察。","importance":5},{"title":"AI駆動開発でエンジニアは仕様・実装・テストを垂直統合する：品質とスピードを両立させる開発体制","url":"https://zenn.dev/sompojapan_dx/articles/c09a4b996cc856","source":"Zenn","published_at":"2026-12-24 09:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI駆動開発による仕様・実装・テストの垂直統合と生産性向上","summary":"損保ジャパンの変革プロジェクトにおいて、エンジニアが仕様策定から実装、テストまでを一人で完結させる「工程の垂直統合」を推進した事例を紹介。AIを活用することで、工程ごとの待ち時間を解消し、開発速度を大幅に向上させた。\n\n仕様書を書くエンジニアを増やすことでボトルネックを解消し、品質とスピードを両立。AIによる不整合検出や手順の標準化により、属人化を防ぎつつチーム全体の生産性を1.5倍以上に高めた実績を報告している。","importance":9},{"title":"AIに対してコンテンツを販売したいのでx402を調査","url":"https://zenn.dev/red_tech_blog/articles/959ecdd64ee0e7","source":"Zenn","published_at":"2026-12-25 10:24","genre":"web","genre_label":"Web開発・言語","headline":"AIによる自動決済を実現する「x402」プロトコルの調査","summary":"AIがサービスを利用し、自律的に支払いを行う仕組みとして「x402」プロトコルを調査した。これはHTTPステータスコード402（Payment Required）を拡張し、ステーブルコイン等を用いた決済フローを標準化する規格である。\n\n実装にはファシリテーターを介した署名検証が必要だが、モジュールを活用することで比較的容易に構築可能である。AIが自ら対価を支払ってサービスを利用するモデルは、将来的なAIエージェント経済圏の基盤として期待される。","importance":7},{"title":"進撃のサンドボックス〜Claude Codeの「Operation not permitted」は、だいたい壁のせい〜","url":"https://zenn.dev/murzim/articles/cba57223ce2de7","source":"Zenn","published_at":"2026-12-25 10:54","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Claude Codeのサンドボックス制限と「Operation not permitted」の回避","summary":"Claude Codeのサンドボックス機能（bubblewrap等）が原因で発生する「Operation not permitted」エラーのメカニズムを解説。サンドボックスはセキュリティ向上に寄与する一方、Gitの記録更新や証明書アクセスを制限するため、設定の不備が失敗を招く。\n\n対策として、excludedCommandsの設定を適切に行い、コマンドをパイプやリダイレクトで繋がずに1行で実行する等の工夫が必要である。サンドボックスの壁を正しく理解し、門を通れるコマンド形式を守ることで、安全かつ効率的な運用が可能となる。","importance":7},{"title":"2026年に参加した9つのコンペから考えたAIとの付き合い方","url":"https://zenn.dev/dalab/articles/e028fa15c2f10c","source":"Zenn","published_at":"2026-12-25 09:01","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェント時代のコンペ参加：9つのコンペから得た知見","summary":"2026年に9つのAIコンペに参加した経験から、AIエージェント活用時代の取り組み方を振り返る。AIによる試行錯誤の高速化は大きな恩恵だが、上位解法にはデータ拡張や損失関数の工夫など、AI任せにできない人間側の洞察が不可欠である。\n\n特にデータ数が少ないタスクでは、順位変動に耐えるための工夫が重要となる。今後はAIを単なるツールとしてではなく、自身の仮説を検証するためのパートナーとして位置づけ、ドメイン知識に基づいたモデル設計とアンサンブル戦略を組み合わせることが勝利への鍵となる。","importance":7},{"title":"チームビルディングとしての雑談のすすめ","url":"https://zenn.dev/gonsee/articles/28b252377563f5","source":"Zenn","published_at":"2026-12-24 12:21","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"チームビルディングとしての「雑談会」の導入と効果","summary":"iOSチームの定例会議を「雑談会」として運用し、アイスブレイクを通じてチームの親睦を深める取り組みを紹介。業務外の話題を共有することで、メンバーの人となりを理解し、心理的安全性を高める効果がある。\n\nランダムな順番決めやスキップ可能なルールを設けることで、プレッシャーを軽減しつつ継続的なコミュニケーションを確保している。アンケート結果からも、メンバーの個性を知ることで業務上の連携がスムーズになるなど、チームビルディングとしての高い効果が実証されている。","importance":6},{"title":"AI返信の下書き差し替えを止める承認ゲート｜押す直前も承認後もSQLiteで照合","url":"https://zenn.dev/yunisuta/articles/ai-sqlite-python-26swlw","source":"Zenn","published_at":"2026-12-25 08:22","genre":"web","genre_label":"Web開発・言語","headline":"AI返信の下書き差し替えを防ぐ、SQLiteを用いた承認ゲート実装","summary":"AIによる自動返信フローにおいて、承認から送信までの間に下書きが書き換わることで生じる誤送信リスクを回避する手法を解説。承認時に「画面に表示した内容」のハッシュを保存し、送信直前に再度照合することで、内容が変更された場合は承認を無効化する仕組みをPythonとSQLiteで実装する。\n\n版番号管理ではなく、内容から生成したハッシュを用いることで、書き換え経路を問わず一貫した整合性を担保できる。また、SQLiteのトリガーやUPSERTを組み合わせることで、効率的かつ堅牢な承認ゲートを1ファイルで構築可能である。","importance":8},{"title":"AWS Security Agent で AI ペネトレーションテストを試す","url":"https://zenn.dev/painter/articles/1053b8bfe3712f","source":"Zenn","published_at":"2026-12-25 09:45","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWS Security Agentを用いたAIペネトレーションテストの注意点","summary":"AWS Security Agentを活用したAIペネトレーションテストの概要と、実運用における注意点を解説。CDKによる構築とCLIでの診断実行により、脆弱性診断の負担を大幅に軽減できる。\n\n一方で、ログイン処理の競合や診断用ユーザーの削除といった予期せぬ挙動も報告されている。正確な診断には、認証情報ごとのログイン確認方法の明示や、タスク時間の上限設定によるコスト管理が不可欠である。AIの判断に任せきりにせず、ログの監視と設定の工夫が重要となる。","importance":7},{"title":"育児を手助けする AI エージェントを作成してみた","url":"https://zenn.dev/yutakon/articles/2cf328e57dd785","source":"Zenn","published_at":"2026-12-24 16:08","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"家庭の情報を横断的に判断する育児支援AIエージェントの構築","summary":"育児記録、家事、家族の予定、過去の失敗事例を統合し、LINEから相談できるAIエージェント「グランメゾンパパ」の設計と実装を紹介。GoogleのAgent Development Kit（ADK）を用い、役割分担された複数のエージェントが連携する構成をとる。\n\nLINEからの相談をCloud Tasksで非同期処理し、BigQueryやFirestoreから家庭データを取得して推論を行う。単なる記録管理ではなく、状況に応じた具体的な行動提案と理由付けを行うことで、家族の負担軽減と自由時間の確保を目指すアーキテクチャを解説している。","importance":8},{"title":"クラウドのAIエージェントのPRが17本中0本マージ：レビュー記録が.gitから出ていなかった","url":"https://zenn.dev/cutlet_of_pork/articles/ai-agent-pr-review-record-not-in-git","source":"Zenn","published_at":"2026-12-25 12:00","genre":"web","genre_label":"Web開発・言語","headline":"AIエージェントのPRがマージされない原因はGitフックの記録漏れ","summary":"クラウド上のAIエージェントが作成したPRがマージされない問題が発生。原因は、ローカルのGitフックが要求する「レビュー済み記録」が.git内に閉じており、pushやcloneで運ばれないことにあった。\n\n対策として、記録ファイルを直接運ぶのではなく、差分のハッシュ値をPRに記載し、取り込む側で照合する手順を導入した。これにより、レビューの正当性を担保しつつ、エージェントによる自動化とGitの整合性を両立させる運用が可能となった。","importance":6},{"title":"ペネトレーションテストを本番環境へ","url":"https://zenn.dev/cscloud_blog/articles/43f40b58b96245","source":"Zenn","published_at":"2026-12-24 08:30","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AI攻撃の高速化に対応する本番環境ペネトレーションテストの提言","summary":"AIエージェントによる攻撃の進化を受け、検証環境だけでなく本番環境でのペネトレーションテスト実施を提言。AIは検証環境では見つからない本番特有の設定不備を突くため、リスクを管理した上での診断が不可欠であると説く。\n\nWAFバイパス手法の高度化など、攻撃の精度向上を指摘。セキュリティベンダー側も、過検知を恐れてルールを緩めるのではなく、攻撃を止めることを優先する運用への意識変容が必要であると主張している。","importance":8},{"title":"ByteTrackからOC-SORT に乗り換えた話","url":"https://zenn.dev/nauh_blog/articles/7215b8de275195","source":"Zenn","published_at":"2026-12-25 10:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ByteTrackからOC-SORTへの乗り換えによるトラッキング精度向上","summary":"交通解析アプリにおいて、ByteTrackのKalmanフィルタが縦横比を固定値として扱う仕様により、車両のバウンディングボックスが引きずられる現象が発生した。この問題を解決するため、より頑健なトラッカーであるOC-SORTへの移行を実施した。\n\n検証の結果、OC-SORTは外見特徴を用いずとも引きずりが大幅に軽減され、実機環境での精度が向上した。トラッカーの選択においては、手法そのものだけでなく、Kalmanフィルタのパラメータ設定や実装の特性を考慮することが重要である。","importance":6},{"title":"メタフレームワークと Hono","url":"https://zenn.dev/morinokami/articles/hono-as-a-building-block-for-metaframeworks","source":"Zenn","published_at":"2026-12-23 17:54","genre":"web","genre_label":"Web開発・言語","headline":"メタフレームワークの構成要素として進化するHonoの役割と可能性","summary":"2026年に入り、Honoは単なるWebアプリケーションフレームワークの枠を超え、AstroやVoidといったメタフレームワークの基盤コンポーネントとしての存在感を強めています。本記事では、Astro v7の「Advanced Routing」におけるHonoの活用例や、Cloudflare Workers向けフレームワーク「Void」での中核的な役割について解説しています。\n\nAstroではHonoのルーターやミドルウェアをリクエストパイプラインに柔軟に組み込む設計が採用されており、開発者は必要に応じてHonoの機能を活用可能です。また、AI時代におけるフレームワークのあり方として、Honoが提供する軽量かつ高性能なプリミティブが、今後のWeb開発においてどのように重要な役割を果たすのか、その展望が示されています。","importance":8},{"title":"「検索するRAG」から「考えるRAG」へ。AI情報検索の新常識、PageIndexの実力とは？","url":"https://zenn.dev/nttdata_tech/articles/41a2b341ee419d","source":"Zenn","published_at":"2026-12-24 11:14","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ベクトルRAGを超えて：PageIndexによる「考えるRAG」の検証","summary":"ベクトル検索に頼らず、文書構造を木構造としてLLMが推論する「PageIndex」の仕組みと実力を検証。有価証券報告書を用いた比較実験により、従来のベクトルRAGに対する優位性と、API費用や文字化けへの耐性といった課題を明らかにする。\n\n「似ている文章を探す」のではなく「答えの場所を考える」アプローチは、複雑な質問に対して高い正解率を示す一方、コスト面での課題も浮き彫りになった。RAGの検索アルゴリズム選定において、用途に応じた使い分けの重要性を説いている。","importance":9},{"title":"AI時代のテスト戦略：Playwright × Claude Code で E2E を厚めに整備する","url":"https://zenn.dev/mediba/articles/0bf19a4a4ec843","source":"Zenn","published_at":"2026-12-23 17:50","genre":"web","genre_label":"Web開発・言語","headline":"AIとPlaywrightを活用したE2Eテスト拡充による品質向上戦略","summary":"Webアプリの移行プロジェクトにおいて、チームは従来の「E2Eテストは最小限に」という方針を見直し、AIを活用してE2Eテストを厚めに整備する戦略へ転換しました。Playwrightの自動待機機能やトレースビューア、そしてClaude Codeによるテストコード生成・修復を組み合わせることで、従来の手間を大幅に削減しています。\n\nNext.jsのServer Componentsなど、ユニットテストでは検証しにくい領域をE2Eでカバーすることで、回帰防止の精度を高める狙いがあります。ただし、テストの実行時間やflaky（不安定）なテストの管理といった課題は残るため、AIで効率化しつつも、何をテストすべきかという設計思想の重要性が改めて強調されています。","importance":8},{"title":"AIとの仕事をスムーズにするための4つの基礎知識","url":"https://zenn.dev/acntechjp/articles/ff649ef53062a6","source":"Zenn","published_at":"2026-12-24 19:37","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI開発の生産性を高めるための4つのIT基礎知識","summary":"AIコーディングツールを使いこなすために必要な、ITの基礎知識と仕事の進め方を解説。AIのコンテキストウィンドウの理解、システムの依存関係（OSI参照モデル等）の把握、技術用語の具体化、論点思考の重要性を説く。\n\nAIは強力なツールだが、コンテキストの欠如や曖昧な指示は生産性を低下させる。若手エンジニアに向けて、AIに依存する前にITパスポートや基本情報技術者試験レベルの基礎を固め、目的を明確に指示するスキルを磨くことを推奨している。","importance":7},{"title":"Go 1.28 で答えが変わる、小さな変更の詰め合わせ","url":"https://zenn.dev/mattn/articles/162d0bfd272384","source":"Zenn","published_at":"2026-12-25 00:00","genre":"web","genre_label":"Web開発・言語","headline":"Go 1.28で挙動が変わるライブラリの微細な変更点まとめ","summary":"Go 1.28で予定されているライブラリの挙動変更について、strconv.UnquoteのUTF-8エンコーディングの修正や、time.Parseにおけるタイムゾーン略称の扱い、環境変数プロキシの優先順位逆転などを紹介。\n\n特にtime.Parseの変更は、これまで「知らない略称」として時差0で処理されていた数値形式のタイムゾーン（-03など）が正しく解釈されるようになるなど、既存コードの挙動に影響を与える可能性がある。リリース前にこれらの変更を把握しておく重要性を説いている。","importance":6},{"title":"AIが書いたドキュメントの読みづらさをGitHub Actionsで指摘する","url":"https://zenn.dev/morisawa/articles/natural-japanese-github-actions","source":"Zenn","published_at":"2026-12-24 17:07","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"GitHub ActionsでAI生成ドキュメントの読みづらさを自動指摘","summary":"AIが生成したドキュメント特有の回りくどい表現や不自然な日本語を、GitHub ActionsとClaude Codeを用いて自動的に指摘・修正する手法を紹介。自然な日本語に直すAgent Skill「natural-japanese」を活用する。\n\nプルリクエスト作成時に自動でレビューを実行し、読みづらい箇所にインラインコメントを付与することで、人間にとって読みやすいドキュメントを維持する。指示をファイルに分離することで、ワークフローを変更せずにレビュー基準を柔軟に調整できる運用方法を提案している。","importance":7},{"title":"フロントエンドテストを速くしたいならVitestの設定を見直そう","url":"https://zenn.dev/socialplus/articles/a06277d632f76d","source":"Zenn","published_at":"2026-12-23 18:00","genre":"web","genre_label":"Web開発・言語","headline":"Vitestのpool設定変更と環境見直しでテスト実行時間を大幅短縮","summary":"フロントエンド開発において、テストの実行速度は開発効率に直結する重要な要素です。本記事では、Vitestのバージョンアップに加え、テスト実行の並列化設定であるpoolを「vmForks」に変更し、テスト環境を「happy-dom」へ移行することで、テスト時間を約70%削減した事例が紹介されています。\n\n具体的な改善プロセスとして、まずVitest 5へのアップデートとpool設定の最適化を行い、次にjsdomからhappy-domへの切り替えを実施しています。一部のライブラリ（MSWなど）で発生するエラーへの対処が必要でしたが、結果として劇的な高速化を実現しました。テストの遅さに悩む開発者にとって、設定を見直すだけで大きな効果が得られる実践的なガイドとなっています。","importance":7},{"title":"社内でローカルLLMを構築して使ってみた話","url":"https://zenn.dev/genda_jp/articles/fbf3d38427d8cc","source":"Zenn","published_at":"2026-12-24 11:39","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"社内検証で分かったローカルLLMの可能性と構築のポイント","summary":"社内でのローカルLLM検証のためにミニPCを購入し、構築した環境と運用事例を紹介。ユニファイドメモリ構成のハードウェア選定や、Cloudflare Tunnelを用いたセキュアな公開方法について解説する。\n\nQwenなどのモデルを検証した結果、設計書の課題抽出や改善提案において高い能力を発揮することを確認。ローカル環境でLLMを動かすことで、セキュリティを担保しつつ、社内固有のデータ活用や開発効率化の可能性を探る取り組みとして報告している。","importance":8},{"title":"その処理 wasm で書く？ JS で書く？","url":"https://zenn.dev/progate/articles/when-to-use-wasm","source":"Zenn","published_at":"2026-12-23 16:14","genre":"web","genre_label":"Web開発・言語","headline":"ブラウザ処理の最適化：WasmとJavaScriptの使い分け判断基準","summary":"ブラウザ上で高度な処理を行う際、WebAssembly（Wasm）とJavaScriptのどちらを採用すべきかは重要な判断です。本記事では、Progateの演習環境開発における知見を基に、単にWasmへ移行するだけではなく、アルゴリズムの改善やブラウザAPIの活用が重要であると説いています。\n\n特に、画素合成処理においてSIMDを活用するためにWasmを採用した事例を紹介しつつ、V8エンジン等の最適化によりJSでも十分な速度が出るケースがあることを指摘しています。WasmはSIMDのような低レイヤーの演算を扱う場合に強力ですが、開発コストや保守性とのバランスを考慮し、プロファイリングに基づいて選択することが最適化の鍵であると結論づけています。","importance":7},{"title":"コーディングエージェントとライブラリの進化","url":"https://zenn.dev/sisiodos/articles/25b075a80f269f","source":"Zenn","published_at":"2026-12-24 10:21","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIコーディング時代におけるライブラリ設計と再利用のジレンマ","summary":"AIによるコード生成コストの低下が、ライブラリの再利用を阻害し、直接実装を助長している現状を分析。アプリケーション開発とライブラリの成長というフィードバックループが成立しなくなるリスクを指摘する。\n\n複数のコードベースを横断して共通技術資産を管理する研究や、保守コストを意識したコード生成の重要性に言及。AI時代において、単にコードを書くことではなく、長期的な保守性と抽象化の質をどう担保するかという設計上の課題を提起している。","importance":8},{"title":"暗黙知をAIで言語化する","url":"https://zenn.dev/mkj/articles/2a126f37f30b4a","source":"Zenn","published_at":"2026-12-24 00:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"心理学とActive Learningで暗黙知を言語化するAIエージェント","summary":"熟練者の経験則などの暗黙知を、AIエージェントとの対話を通じて言語化する手法を提案。心理学の知見とActive Learningのアルゴリズムを組み合わせ、具体的な判断事例から判断基準を抽出するAgent Skillを作成した。\n\n日程調整を題材に実験を行い、単なる空き時間検索ではない、文脈に応じた優先順位付けのルールを抽出することに成功。AIによる自動化の鍵となる「検証可能性」を高めるために、人間の暗黙知を明示的なルールへと変換する重要性を解説している。","importance":8},{"title":"2026年末、AI コーディング環境の現在地","url":"https://zenn.dev/route06/articles/ada3490bde22a4","source":"Zenn","published_at":"2026-12-24 11:23","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2026年末のAIコーディング環境：エージェントとターミナルの統合","summary":"2026年末時点での個人のAIコーディング環境を公開。ターミナルアプリ「Rex」を軸に、音声入力ツール「Aqua Voice」、コーディングエージェント「Codex CLI」「Claude Code」を組み合わせたワークフローを紹介する。\n\nエージェントがターミナルを操作する環境を最適解とし、自作のSkillでワークフローを自動化している。AIの進化に合わせてツールを柔軟に入れ替える姿勢と、エージェントを自身のコピーとして活用する開発スタイルを提示している。","importance":7}]};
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
