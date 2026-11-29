// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-11-29 15:31:43 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"コーディングエージェントに「いま変えた関数の複雑さ」を毎ターン伝えると、複雑さが集中したコードが減り、正しさには差が出なかった（論文解説）","url":"https://zenn.dev/alu_programming/articles/paper-2611-23817-metrics-in-the-loop","source":"Zenn","published_at":"2026-11-29 13:15","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"コーディングエージェントへの複雑度フィードバックがコード品質を改善","summary":"コーディングエージェントが生成するコードは、テストは通っても関数が肥大化しがちである。論文「Metrics-in-the-Loop」は、エージェントに毎ターン「複雑すぎる関数」をフィードバックすることで、コードの複雑度を抑制できるか検証した。\n\n結果として、正しさを損なうことなく、複雑さが一部の関数に集中する現象を大幅に低減できた。特に、複雑度を指標としてフィードバックするだけで、モデルが自律的に関数分割を行う効果が確認された。エージェントの出力品質を制御する手法として、メトリクスをループに組み込む有効性が示されている。","importance":9},{"title":"一億総“標的”時代　Googleアカウントを「高度な保護」で死守する","url":"https://www.watch.impress.co.jp/docs/topic/2158618.html","source":"Hatena","published_at":"2026-11-29 11:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Googleアカウントをフィッシングから守る「高度な保護機能」","summary":"AIを駆使した巧妙なフィッシング攻撃が増加する中、Googleアカウントを保護するための「高度な保護機能プログラム」の導入を解説。パスキーやセキュリティキーを必須化することで、パスワード入力に依存しない強固な認証を実現する。\n\nプログラムを有効にすると、ログイン時の認証強化に加え、Chromeでのファイルダウンロード制限やサードパーティアプリのアクセスチェックが厳格化される。Android 16以降との連携によるデバイス保護機能の強化についても触れ、個人の重要アカウントを守るための現実的な対策を提示している。","importance":9},{"title":"ISUCON2026に参加して119,387点で133位でした","url":"https://zenn.dev/ken_hashimoto/articles/7d302918af2626","source":"Zenn","published_at":"2026-11-28 22:49","genre":"web","genre_label":"Web開発・言語","headline":"ISUCON2026でAIを駆使した改善ループを構築し133位を獲得","summary":"ISUCON2026に単独参加したエンジニアが、Claudeを最大限に活用して改善ループを自動化した記録。計測、ボトルネック特定、仮説検証、デプロイという一連の手順をスクリプト化し、AIに改善を任せることで効率的な立ち回りを実現した。\n\nサーバー構成の特性を考慮し、AIに過去のノウハウを学習させた上で、管理画面から指示を出すスタイルで競技に臨んだ。結果は133位だったが、AIエージェントを競技プログラミング的な環境でいかに使いこなすかという、次世代のISUCONの戦い方を示す貴重な事例となっている。","importance":9},{"title":"すべてのものはパッチである / YAPC::Tokyo2026","url":"https://speakerdeck.com/fujiwara3/yapc-tokyo2026","source":"Hatena","published_at":"2026-11-29 09:53","genre":"other","genre_label":"総合・その他IT","headline":"「すべてのものはパッチである」：デプロイツール開発の系譜","summary":"YAPC::Tokyo 2026の基調講演より、ecspressoなどのデプロイツール開発を通じて得られた知見を共有。特定のフレームワークに依存せず、既存の優れたツールをモデルに、各環境に最適化したツールが次々と生まれるエコシステムについて考察している。\n\nAIによるコード生成が普及する中で、設計の方向付けや調整といった「人間によるパッチ」の重要性を強調。ecspressoから派生した様々なツール群の事例を通じ、OSS開発における模倣と進化のサイクルを論じている。","importance":7},{"title":"125ccで通れない道は「避ける」より「消す」：OSMと県警データで作る原付二種ナビの地図","url":"https://zenn.dev/tamai_hideyuki/articles/osm-remove-roads-for-125cc-navigation","source":"Zenn","published_at":"2026-11-29 14:20","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"OSMと県警データで原付二種が通れない道を地図から消すナビ開発","summary":"原付二種（125cc以下）は、自動車専用道路や二輪通行禁止区間など、車のナビでは回避しきれない通行規制が多い。著者は、OpenStreetMap（OSM）のデータを加工し、通行不可な道を地図データから物理的に削除することで、どのような経路探索条件でも安全なルートを導き出すiPhone用ナビを開発した。\n\nOSMのタグの揺れや、公式規制データとの突き合わせによる「消し忘れ」を防ぐため、機械的な抽出と資料に基づく手動確認を組み合わせている。保証をルート計算の条件ではなくデータ側に持たせることで、安全性を担保する手法は、特殊な車両向けナビ開発における有効なアプローチである。","importance":7},{"title":"価格.comのAI駆動による全面刷新の現在地と振り返り","url":"https://speakerdeck.com/tkyowa/kakaku-com-ai-driven-system-renewal-202611?slide=41","source":"Hatena","published_at":"2026-11-28 13:48","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"価格.comのAI駆動による大規模システム刷新「DODAIプロジェクト」の現在地","summary":"約960万行の巨大レガシーシステムをAIで全面刷新する「DODAIプロジェクト」の半年間の振り返りです。ワークフロー型と自律エージェント型を比較し、大規模リプレイスにおける「ハーネス（テストコード等）の薄さ」の是非や、AI時代における技術選定の前提変化について議論しています。\n\n人間がコードを読み書きする機会が減る中で、技術と人のメンタルモデルをどう同期させるかという、AIネイティブな開発組織への転換事例として注目されます。","importance":9},{"title":"Kiroと Lambda MicroVMs で Software Factory を作る（実践編）：IssueからPRまで任せる","url":"https://zenn.dev/aws_japan/articles/kiro-factory-manual-first-try","source":"Zenn","published_at":"2026-11-29 10:20","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"KiroとLambda MicroVMsでIssueからPRまで自動化するSoftware Factory","summary":"Kiro CLIとLambda MicroVMsを組み合わせ、Issueからプルリクエスト作成までを自動化する「Software Factory」の実践編。スケジュール実行により、人が介入せずにバグ修正のサイクルを回す仕組みを構築した。\n\nワーカーごとに権限を絞った一時認証情報を発行し、使い捨てのMicroVMで実行することでセキュリティを確保。Issueのラベル管理による状態遷移や、設計承認から実装までのフローを自動化し、開発効率を大幅に向上させる実証実験の結果を報告している。","importance":9},{"title":"光が遅すぎて困るという話、星間通信でのタイムラグがわかりやすいが、半導体周りでも課題になる。 今主流のPC用CPUの周波数が5GHz、計算の間隔が0.2ナノ秒。この間に光は6cmしか進めないため、計算結果を置いておくメモリはこの空間内にないといけない。物理的に。→「そりゃそうだわ、深く考えてなかったけど」","url":"https://posfie.com/@kalofollow/p/A3KLKTQ","source":"Hatena","published_at":"2026-11-29 12:42","genre":"other","genre_label":"総合・その他IT","headline":"光速の壁とコンピュータ設計：物理的距離が計算速度を制限する","summary":"5GHzで動作するCPUにおいて、0.2ナノ秒の計算間隔で光が進める距離はわずか6cmである。この物理的制約により、メモリやキャッシュの配置が計算性能に直結するという議論が展開されている。\n\n記事では、光速の遅さが半導体設計や通信レイテンシに与える影響を解説。現在のCPU限界は熱設計や配線遅延が主因だが、将来的な光集積回路や量子コンピュータへの期待も含め、物理法則が計算機アーキテクチャに課す制約の重要性を再認識させる内容となっている。","importance":6},{"title":"[Architecture] iPhoneの盗難デバイス保護に見る認証と信頼境界","url":"https://zenn.dev/anri99103/articles/71b394b27177ee","source":"Zenn","published_at":"2026-11-29 13:40","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"iPhoneの盗難デバイス保護とTouchID認証の技術的信頼境界","summary":"iPhoneの「盗難デバイス保護」機能が有効な状態でTouchIDが認識不能になると、設定変更やデバイス信頼の解除ができなくなる循環に陥る。本記事は、このトラブルシューティングを通じて、iOSの認証アーキテクチャと信頼境界を技術的に考察している。\n\n通常のペアリング認証（lockdownd）と、リカバリーモードにおけるiBootレベルでのUSB通信の違いを解説。セキュリティ機能がハードウェアレベルの認証を要求する仕組みと、それが故障時にいかに強力なロックとして機能するかを、実体験と技術仕様の両面から紐解いている。","importance":8},{"title":"GitHub Actions の lockfile と workflow 定義がずれたとき何が起こるのか - blog.re-taro.dev","url":"https://blog.re-taro.dev/p/01M7MSE6RTX3ZBPPK94XZC6ZZW/","source":"Hatena","published_at":"2026-11-28 21:43","genre":"web","genre_label":"Web開発・言語","headline":"GitHub Actionsのlockfileと定義がずれた時の挙動を検証","summary":"GitHub Actionsに導入された「workflow dependency lockfile」について、lockfileとworkflow定義が一致しない場合の挙動を検証。結論として、GitHub Actionsはlockfileを正として実行することが判明した。\n\ntagやbranchの書き換えによる悪意あるコードの実行を防ぐためのSHA pinningの進化系として、lockfileの重要性が増している。検証を通じて、lockfileをCIで検証する仕組みの必要性と、GitHub Actionsが実行時にどのように依存関係を解決しているかの仕様が明確になった。","importance":7},{"title":"ウクライナの高校2年生、GPS不要のAIドローン自動操縦システムを開発。ゼレンスキー大統領が栄誉賞授与 | テクノエッジ TechnoEdge","url":"https://www.techno-edge.net/article/2026/11/28/5843.html","source":"Hatena","published_at":"2026-11-28 23:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ウクライナの高校生がGPS不要のAIドローン自動操縦システムを開発","summary":"ウクライナの高校生が、GPSや遠隔操縦に依存せずに目的地まで飛行可能なAI支援型自動操縦システムを開発し、大統領から栄誉賞を授与された。このシステムは電波妨害下でも飛行経路を維持でき、低空飛行によるレーダー回避も可能にする。\n\n具体的な技術詳細は非公開だが、光電子式スタビライザー技術と組み合わせることで、過酷な環境下でのドローン運用を可能にする革新的な成果として注目されている。若き才能による防衛技術への貢献は、ウクライナの未来を支える重要な資産として高く評価されている。","importance":8},{"title":"iPhoneやアンドロイドは脆弱…！「最強のOS」の名前","url":"https://gendai.media/articles/-/173207","source":"Hatena","published_at":"2026-11-28 10:57","genre":"other","genre_label":"総合・その他IT","headline":"高セキュリティOS「GrapheneOS」の注目と犯罪利用の懸念","summary":"サイバー攻撃の急増に伴い、Androidをベースにセキュリティを極限まで高めた「GrapheneOS」が注目を集めています。イスラエルの解析企業もアクセス不能と評するほどの堅牢性を持ち、プライバシー保護を重視するユーザーから支持されています。\n\n一方で、その高い匿名性とセキュリティ性能が犯罪組織に悪用される懸念も指摘されており、セキュリティ防衛の救世主か、あるいは犯罪ツールかという議論が巻き起こっています。日本国内でも情報漏洩事案が多発する中、OSレベルでのセキュリティ対策の重要性が再認識されると同時に、技術の光と影について考えさせられる内容です。","importance":6},{"title":"ChatGPTは6割使うのに、なぜ内製AIは「みんな使わない」のか？　ひろぎんHDが直面した企業文化の壁","url":"https://www.itmedia.co.jp/business/articles/2611/27/news018.html","source":"Hatena","published_at":"2026-11-27 11:33","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"汎用AIと業務特化型AIの利用格差に見る企業文化の壁","summary":"ひろぎんホールディングスが内製した融資稟議書作成AIが、現場で活用されていない現状を分析しています。汎用的なChatGPTやCopilotは社員の6割が利用している一方で、業務特化型AIが浸透しない背景には、業務フローへの組み込みの難しさと企業文化の壁があるようです。\n\nAIが作成した下書きを「お手本」として活用する仕組みは構築されているものの、現場の業務プロセスとの親和性や、AIに対する信頼感の醸成が課題となっています。AIの民主化と業務への組み込みという2つの軸で進めるDXにおいて、技術導入だけでなく、現場の意識変革がいかに重要であるかを浮き彫りにしています。","importance":6},{"title":"Bedrock Knowledge BasesでRAG構築！ダミーデータで検索を試してみた","url":"https://zenn.dev/sf_tech_1026/articles/bedrock-knowledgebase-rag","source":"Zenn","published_at":"2026-11-29 11:49","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Amazon Bedrock Knowledge BasesでRAG環境を構築するハンズオン","summary":"AWS CDKとAmazon Bedrock Knowledge Bases、S3 Vectorsを用いて、社内規程やFAQを根拠とするRAG環境を構築するハンズオン記事。架空の社内ドキュメントを用いて、ハルシネーションを抑えた回答生成の精度を検証した。\n\n実装では、CDKによるインフラ構築の依存関係管理や、uvによるパッケージ管理を採用。テストの結果、類似度スコアに基づいた正確な回答が得られることを確認した。RAG構築にはインフラだけでなく、プロンプトエンジニアリングやチャンク設定の調整が不可欠であると結論づけている。","importance":8},{"title":"GGUF LLM Models with Hidden Malware on Hugging Face Reached 2400+ Victims | Malspark","url":"https://malspark.com/blog/malicious-gguf-models-hugging-face/","source":"Hatena","published_at":"2026-11-28 21:44","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Hugging FaceのGGUFモデルにマルウェアが混入、2400人以上が被害","summary":"Hugging Face上の公開モデルリポジトリをスキャンした結果、Windows向けの遠隔操作トロイの木馬を隠し持ったGGUFモデルが発見された。Mir2kと名乗るキャンペーンにより、2400回以上のダウンロードが確認されている。\n\n攻撃者はGGUFファイルの末尾に悪意のあるコードを隠し、チャットテンプレートを改ざんしてユーザーにコマンドを実行させる手法をとっている。オープンソースツール「gguf-radar」による検出とクリーンなモデルへの再構築が推奨されており、AIモデルの配布におけるセキュリティリスクが浮き彫りとなった。","importance":9},{"title":"「女がコンテンツを廃らせる原因が研究で証明された！！」の真偽をAIに聞いてみた","url":"https://anond.hatelabo.jp/20261129001818","source":"Hatena","published_at":"2026-11-29 01:31","genre":"other","genre_label":"総合・その他IT","headline":"「女がコンテンツを廃らせる」説の真偽をAIに検証させた結果","summary":"ネット上で拡散された「女性がコンテンツを廃らせる原因が研究で証明された」という主張に対し、AIを用いて真偽を検証した事例。元となったレゴ社の調査は、子供の遊び方の傾向差を分析したものであり、成人女性の創作活動やIPの衰退を直接証明するものではないことが判明した。\n\nこの主張は、限定的な事実を針小棒大に解釈し、クリック稼ぎのために誇張されたものであると結論付けられている。AIを活用することで、感情的な議論に流されず、元の調査内容と主張の乖離を客観的に整理できることが示された。","importance":4},{"title":"CQRS+ES実践ガイド / CQRS+ES Practice Guide","url":"https://speakerdeck.com/nrslib/cqrs-es-practice-guide","source":"Hatena","published_at":"2026-11-28 18:23","genre":"web","genre_label":"Web開発・言語","headline":"CQRS+ES実践ガイド：イベントを軸にしたモデリングとシステム構築","summary":"JJUG CCC 2026 Fallの講演資料で、複雑なドメイン要件に応えるためのアーキテクチャ「CQRS+ES（Command Query Responsibility Segregation + Event Sourcing）」の実践手法を解説しています。\n\n現在の値だけを保持する従来のDB設計では対応困難な「変更経緯の追跡」や「読み取り要件による書き込みモデルの複雑化」を、責務分離とイベント履歴によって解決するアプローチを体系的にまとめています。","importance":7},{"title":"会社のエアコンを会議室のOutlookと連動して、M5Stackで自動運転しようとしている話","url":"https://zenn.dev/dokusy/articles/0c12156dfc1eba","source":"Zenn","published_at":"2026-11-29 10:43","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"M5StackとLoRaで会議室のOutlook予約と連動したエアコン自動制御","summary":"会議室のOutlook予約状況に合わせてエアコンを自動制御するシステムを、M5Stackを用いて構築するプロジェクト。PCからBLEで親機へ指示を送り、LoRa無線で子機へ転送して赤外線リモコン信号を再生する構成をとっている。\n\n当初のMicroPythonでの受信不安定をC++（Arduinoフレームワーク）で解決し、波形データの効率的な転送と保存を実現。OutlookのFreeBusy情報取得と組み合わせることで、会議室の利用状況に応じた空調管理を自動化する試みである。","importance":6},{"title":"Ollamaの使い方と関連知識の整理：ローカルLLMを始めるためのメモ","url":"https://zenn.dev/972697325291316/articles/6d7fa8942a443f","source":"Zenn","published_at":"2026-11-29 10:53","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ローカルLLM実行ツール「Ollama」の導入と活用ガイド","summary":"ローカル環境でLLMを動かすためのツール「Ollama」のインストールからモデル管理、API利用までを網羅した入門記事。CLIとAPIの使い分けや、GPUメモリへのモデル収容の考え方など、実用的な知識が整理されている。\n\nクラウドモデルとの違いや、モデルの量子化による速度変化、メモリ解放のコマンドなど、初心者が躓きやすいポイントを解説。ローカルLLMを開発や実験に活用したいエンジニアにとって、環境構築の指針となる内容である。","importance":8},{"title":"思いのままに変換したい〜日本語入力のためのVimプラグインCaskkを作った","url":"https://zenn.dev/ni57721/articles/vim-caskk-ime","source":"Zenn","published_at":"2026-11-27 20:00","genre":"other","genre_label":"総合・その他IT","headline":"日本語入力の効率化を実現するVim向けSKKプラグイン「Caskk」","summary":"Vimユーザー向けに開発されたSKKプラグイン「Caskk」は、画面を見ずに思い通りに変換できることを目指したIMEです。候補の並び替えや、動詞・形容詞の語幹変換など、SKKの入力方法をベースに独自の機能が多数実装されています。\n\nAZIKユーザーに配慮した入力テーブル設定や、非同期での辞書読み込み機能により、大規模な辞書を使用してもVimの操作性を損なわない設計が特徴です。単語登録時の活用タグ補完など、日本語入力を快適にするための工夫が凝らされており、Vim環境での日本語入力環境を改善したいユーザーにとって有用なツールです。","importance":4},{"title":"再起動と異常終了からは人の手なしで戻す。固まったときは戻らなかった","url":"https://zenn.dev/propagandist/articles/0031-headless-session-recovery","source":"Zenn","published_at":"2026-11-29 11:34","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Linux常駐AIエージェントの異常終了から自動復旧する仕組み","summary":"AIコーディングエージェントを動かすLinux環境において、再起動やセッション終了時に人の手を介さず復旧させるためのsystemd設定を解説。特に、セッションが固まった場合の対応に焦点を当てている。\n\ngnome-shellのメモリ制限や、systemd-oomdの活用、ユニットの階層化による影響範囲の限定など、常時稼働環境を維持するための具体的な手法を提示。実機での検証に基づき、止まり方に応じた復旧メカニズムを整理しており、自動化運用の参考になる。","importance":7},{"title":"社名の表記ゆれを unicodedata でそろえる：株式会社の前後と、そろえ過ぎの数え方","url":"https://zenn.dev/sales_list/articles/823d5b3b4cf8c3","source":"Zenn","published_at":"2026-11-29 12:31","genre":"web","genre_label":"Web開発・言語","headline":"Pythonのunicodedataで社名の表記ゆれを正規化する手法","summary":"営業リスト等で発生する「株式会社」の前後や旧字体などの表記ゆれを、Pythonの標準ライブラリを用いて統一する手法を解説。NFKC正規化と正規表現を組み合わせ、社名を「名前」「法人の種類」「位置」に分解して管理するアプローチを提案している。\n\n国税庁の法人番号データを用いた検証では、正規化を強くしすぎると別の法人が同一文字列として判定されるリスクがあることを指摘。実務では、正規化を候補抽出に留め、住所や電話番号と組み合わせて一意に特定する運用が推奨されている。","importance":5},{"title":"Claude Code で KiCad 基板を設計して JLCPCB に発注し、Codex とも同じ条件で比べた","url":"https://zenn.dev/kzchd/articles/ai-kicad-pihat-claude-codex","source":"Zenn","published_at":"2026-11-27 19:30","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Claude Codeを活用したKiCad基板設計と自動検査の仕組み","summary":"AIにRaspberry Pi用I/O基板を設計させ、JLCPCBに発注するまでのプロセスを解説しています。単にAIに設計させるだけでなく、回路図や製造データの品質を担保するための「機械的な検査ゲート」を導入した点が特徴です。\n\nAIの出力を鵜呑みにせず、接続表との突き合わせや設計ルールチェック（DRC）を自動化する仕組みを構築することで、設計ミスを未然に防いでいます。CodexとClaude Codeの比較検証も行われており、AI駆動開発におけるハードウェア設計の可能性と、人間による承認プロセスの重要性が示されています。","importance":7},{"title":"Kiroと Lambda MicroVMs で Software Factory を作る（準備編）：AWSへのデプロイ","url":"https://zenn.dev/aws_japan/articles/kiro-factory-manual-aws-setup","source":"Zenn","published_at":"2026-11-29 10:20","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Software Factory構築のためのAWSデプロイと準備ガイド","summary":"Kiro CLIを用いた自動開発環境「Software Factory」をAWS上に構築するための準備編。GitHub Appの作成からCDKによるデプロイ、疎通確認までの手順を解説している。\n\nエージェントがコードを書く速さに人のレビューが追いつかない課題に対し、判断が必要な箇所のみ人に委ねる仕組みとして設計。Lambda MicroVMsを活用した実行環境の構築方法と、ワーカーが実行するプロンプトの仕組みを詳解しており、自律的な開発パイプラインを構築したいチームにとっての技術的基盤となる。","importance":8},{"title":"Cloudflare Mesh で Android から Mac の RustDesk 自前サーバーへつなぐ","url":"https://zenn.dev/serotoninmax/articles/cloudflare-mesh-rustdesk-android-mac","source":"Zenn","published_at":"2026-11-29 10:09","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Cloudflare Meshを用いたAndroidからMacへのセキュアなリモートアクセス","summary":"AndroidからMac上のRustDeskサーバーへアクセスする環境を、TailscaleからCloudflare Meshへ移行した事例。Cloudflare One Client（WARP）を利用し、Mesh IPを用いた端末間通信を構築している。\n\nGatewayポリシーによるアクセス制御や、Split Tunnelsの設定、MASQUEプロトコルの利用など、ゼロトラスト環境でのネットワーク構築ノウハウを共有。AndroidとMacそれぞれの設定手順や、移行時に直面したポリシー設定のトラブルシューティングが詳細に記録されている。","importance":7},{"title":"古い PHP / Laravel の脆弱性対応は、Rector と AI でだいたい簡単に終わる","url":"https://zenn.dev/miraizuk/articles/ae8db2bc3ff561","source":"Zenn","published_at":"2026-11-28 01:15","genre":"web","genre_label":"Web開発・言語","headline":"RectorとAIを活用した古いPHP/Laravelの脆弱性対応術","summary":"サポートが終了した古いPHPやLaravelのシステムにおいて、脆弱性対応の基本は「サポートされているバージョンへのアップグレード」です。本記事では、Rectorによる自動書き換えとAIによる修正を組み合わせ、効率的にバージョンアップを行う手順を解説しています。\n\n既知の脆弱性の洗い出しから、テスト環境の構築、Rectorを用いた段階的なコード変換、そしてAIを活用したエラー修正まで、具体的なステップが示されています。特に、Laravelのバージョンアップに伴う仕様変更や型エラーの解消において、AIを補助的に使うことで、従来は困難だったレガシーシステムの刷新を現実的な工数で実現する方法を提案しています。","importance":8},{"title":"I started using NFC tags at home and they changed everything","url":"https://www.makeuseof.com/nfc-tags-home-automation/","source":"Hatena","published_at":"2026-11-29 01:55","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"NFCタグとiPhoneショートカットで実現する、生活の自動化術","summary":"NFCタグを自宅や車内に配置し、iPhoneのショートカット機能と連携させることで、日常の煩雑な設定変更を自動化する活用術が紹介されている。タグにスマホをかざすだけで、音楽再生、集中モードへの切り替え、照明制御などが瞬時に実行される。\n\n物理的なトリガーを生活空間に埋め込むことで、アプリを開く手間や設定の切り替え忘れを解消できる。生産性を高めるデスク環境や、就寝時のルーチンを一括実行する仕組みなど、身近な技術で生活の質を向上させる具体的なアイデアが示されている。","importance":5},{"title":"ルールを増やすな、検証を自動化しろ","url":"https://zenn.dev/karamage/articles/506ee10c5fdc59","source":"Hatena","published_at":"2026-11-29 08:03","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIの暴走を防ぐには、指示書への追記ではなく検証の自動化が不可欠","summary":"AIエージェントへの指示をMarkdown（CLAUDE.md等）で管理する手法は、ルールが増えるほど形骸化し、AIが指示を無視するリスクが高まる。著者は、AIのミスを「お願い」で防ぐのではなく、lintやテスト、型チェックといった決定論的な検証機構（ハーネス）を構築すべきだと説く。\n\nAIの出力品質を維持するには、同じミスを繰り返すたびに注意書きを増やすのではなく、コードベースの検証環境を強化する「逆さまの信頼ピラミッド」の考え方が重要である。人間がルールを貼り紙し続けるのではなく、機械的に処理を止める仕組みを導入することで、AIの自律的な開発を安全かつ効率的に運用できる。","importance":9},{"title":"パスキーは最強で美しいよ、正しく実装すればね","url":"https://zenn.dev/kantacky/articles/b5a03eab70c7b1","source":"Hatena","published_at":"2026-11-28 17:31","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"パスキー（Passkey）の仕組みと安全な実装の勘所","summary":"フィッシング耐性の高い次世代認証方式「パスキー」について、その仕組みと実装上の注意点を解説しています。公開鍵暗号方式を採用し、生体認証で安全かつシームレスなログインを実現するパスキーは、従来のパスワード認証の課題を根本から解決します。\n\n自前での認証基盤構築にはリスクが伴うため、可能な限り外部IdPの活用を推奨しつつ、パスキー導入のメリットと実装のポイントを体系的に整理しています。","importance":8},{"title":"GitHub - benoitpetit/xsh: Twitter/X CLI without API keys. xsh is a command-line interface for Twitter/X that works with cookie-based authentication. No developer account, no API keys, no rate limit headaches. Just log in with your browser and go.","url":"https://github.com/benoitpetit/xsh","source":"Hatena","published_at":"2026-11-29 08:16","genre":"web","genre_label":"Web開発・言語","headline":"APIキー不要でX（Twitter）を操作するCLIツール「xsh」","summary":"ブラウザのクッキーを利用してX（Twitter）を操作するGo製のCLIツール「xsh」の紹介。APIキーや開発者アカウントが不要で、レート制限の制約を受けずにツイート、DM、検索、メディアダウンロードなどが可能。\n\nJSON/YAML出力に対応しており、スクリプトやAIエージェントからの利用にも適している。MCPサーバー機能も備えており、ClaudeやCursorなどのクライアントから直接Xを操作できる点が特徴。認証情報の管理や安全な操作方法についても言及されている。","importance":6},{"title":"人類はまだWin+Shift+Tで画像に表示された文字をOCRでコピー出来ることを知らない…ただしMicrosoft PowerToysを入れる必要がある","url":"https://togetter.com/li/2776106","source":"Hatena","published_at":"2026-11-28 21:07","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Windowsの隠れた便利機能：PowerToysで画像内の文字をOCRコピー","summary":"Windowsの公式拡張ツール「Microsoft PowerToys」に含まれる「Text Extractor」機能が、画像内の文字をOCRでコピーできるとして注目を集めています。「Win + Shift + T」のショートカットで起動し、画面上の任意の領域からテキストを抽出可能です。\n\nAIに画像を貼り付けて解析させる手間を省けるため、ローカル環境で完結する効率的な小技としてエンジニアの間で話題となっています。Snipping Toolの機能と併せて活用することで、作業効率を大きく向上させられます。","importance":5},{"title":"生成AIは知的労働能力を「ドーピング」することはできるが、「定着」させることはできない - 渋谷駅前で働くデータサイエンティストのブログ","url":"https://tjo.hatenablog.com/entry/2026/11/28/185602","source":"Hatena","published_at":"2026-11-28 19:03","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"生成AIによる知的労働能力向上は「ドーピング」であり定着しない","summary":"生成AIを用いた知的労働のアシストが、個人のスキルとして定着するのか、それとも一時的な補助に過ぎないのかを検証した論文が話題です。BCGのコンサルタントを対象としたRCTの結果、AIは確かにタスク遂行能力を向上させましたが、それは「外骨格」のように一時的なドーピング効果に留まりました。\n\nAIに依存することで、かえって自力での概念的理解や知識獲得が疎かになる可能性を示唆しており、AI時代のリスキリングのあり方に一石を投じています。","importance":9},{"title":"CloudRunの前にCloudflareを置くなら、LBはグローバルかリージョンか。8万回測ってみた","url":"https://zenn.dev/malt03/articles/159a49382c10f8","source":"Zenn","published_at":"2026-11-29 05:05","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"CloudflareとCloudRunの構成、レイテンシを8万回計測して判明した最適解","summary":"CloudRunの前段にCloudflareを配置する際、GCP側の受け口をグローバルLBにするかリージョンLBにするかでレイテンシがどう変わるかを検証。8万リクエストの計測の結果、リージョン直結構成が最も低レイテンシであることが判明した。\n\nCloudflareを挟む場合でも、リージョンLBを選択する方がグローバルLBよりも中央値で約18ms高速という結果が出た。余計なネットワークホップを避ける合理性が示された一方、p99の安定性など構成ごとの特性も明らかになり、特定の条件下での意思決定に役立つ知見となっている。","importance":7},{"title":"君たち、Reactが好きなんじゃなくてtsxが好きなんでしょ","url":"https://zenn.dev/numekudi/articles/tsx-after-react","source":"Zenn","published_at":"2026-11-28 23:52","genre":"web","genre_label":"Web開発・言語","headline":"Reactの真価はフレームワークではなくTSXの型安全性にある","summary":"Reactから離れたいと思っても、TSXの利便性から離れられないという開発者の視点から、Solid 2やRemix 3といった最新フレームワークにおけるTSXの活用を比較。型のついたデータをその場で絞り込み、UIに反映させる体験が開発者に支持されている理由を分析している。\n\nTypeScriptの型検査とJSXの変換プロセスを理解することで、フレームワークごとのリアクティビティモデルの違いを超えて、TSXという共通言語の強みが浮き彫りになる。UI構築における型安全性の重要性と、モダンなWeb開発におけるフレームワークの役割について考察している。","importance":6},{"title":"ESP32の横長液晶を4種のレトロ調の置き時計にするソフト「Phosphor」 - FabScene（ファブシーン）","url":"https://fabscene.com/new/make/phosphor-waveshare-esp32-s3-touch-lcd-3-49-retro-desk-clock-firmware/","source":"Hatena","published_at":"2026-11-28 18:45","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"横長の液晶を載せたESP32のボードを、時計やネットラジオ、ゲームを備えた卓上の小物に変えるソフトが「Phosphor」として公開され…","summary":"横長の液晶を載せたESP32のボードを、時計やネットラジオ、ゲームを備えた卓上の小物に変えるソフトが「Phosphor」として公開された。作ったのはMelih Koray氏で、机に置く画面が欲しくてボードを買い、ソフト一式を書いたという。\n\nMelih Koray氏が、Waveshareの横長液晶付きESP32ボードを時計・ネットラジオ・ゲームの卓上小物に変えるソフト「Phosphor」を公開した。画面をVFD風やC64風など4通りで描き、机をたたく操作にも対応する。\n\nブラウザーから書き込め、ライセンスはGPL-3.0だ。2026年11月20日に最初のバージョンをGitHubで公開し、11月24日のv2.0.3まで更新を重ねている。\n\n対象はWaveshareの開発ボード「ESP32-S3-Touch-LCD-3.49」だ。Waveshareによると、3.49インチ、172×640ドットのタッチ液晶に、ESP32-S3と6軸の姿勢センサーを組み合わせている。","importance":5},{"title":"Lean と TLA+ の再調査: 形式手法はソフトウェア開発にどう役立ちそうか","url":"https://zenn.dev/shoyataguchi/articles/a5f99862f29e7f","source":"Zenn","published_at":"2026-11-29 01:51","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"形式手法（Lean/TLA+）とLLMの融合によるバグ発見の現在地","summary":"近年、LeanやTLA+といった形式手法を用いてソフトウェアのバグを特定する事例が増えている。これらは、論理式による自動検証やモデル検査、証明支援系を用いて、プログラムの正当性を機械的に保証する技術である。\n\nLLMと形式手法を組み合わせることで、仕様が明確な暗号ライブラリやメモリ安全性の検証だけでなく、仕様が曖昧な既存コードのバグ発見にも活用され始めている。LLMが証明の手順や型注釈を生成し、形式手法が決定的な判定を行うことで、従来の手動レビューでは見逃されていたバグを効率的に検出できる可能性が示されている。","importance":8},{"title":"Amazon CloudFrontで固定IPあるいは証明書を持つユーザーのみのアクセスを許可する構成","url":"https://zenn.dev/aws_japan/articles/cloudfront-mtls-ip-or-cert","source":"Zenn","published_at":"2026-11-28 11:37","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"CloudFrontでクライアント証明書とIP制限を組み合わせたアクセス制御","summary":"社内向けWebアプリのセキュリティ強化として、IP制限だけでは不十分なケースが増えています。本記事では、Amazon CloudFrontのviewer mTLS（相互TLS）とConnection Functionを組み合わせ、クライアント証明書と特定のIPアドレスの両条件でアクセスを制御する構成を紹介しています。\n\nCloudFront FunctionsのConnection Functionを活用することで、TLSハンドシェイクの段階で接続元IPと証明書の有無を判定し、条件を満たさない接続を即座に遮断可能です。これにより、オリジンサーバーに負荷をかけず、セキュアなアクセス制御を実現できます。具体的な設定手順と、CloudWatch Logsを用いた接続判定の検証結果も詳細にまとめられています。","importance":8},{"title":"なぜ、Rustは未来永劫普及しないと言えるのか？","url":"https://zenn.dev/pdfractal/articles/b554fa07e969cc","source":"Hatena","published_at":"2026-11-28 20:28","genre":"web","genre_label":"Web開発・言語","headline":"AI進化下におけるRust普及の限界：覇権言語化への懐疑的考察","summary":"Rustはメモリ安全性を備えた強力な言語ですが、生成AIの登場後もC言語などの既存言語を圧倒する普及には至っていません。本記事では、AIがコード生成を担うことでRustの学習コストという弱点が緩和される一方、AIが複数言語を使い分けることでRustへの統一の合理性が低下していると指摘します。\n\nLinuxカーネルやAndroidでの採用は進んでいるものの、ソフトウェア産業全体を支配する言語になるには、普及速度とAI進化のバランスにおいて課題があるという論考です。","importance":6},{"title":"[tauri] Android で端末内のメディアファイルの一覧を読み取る","url":"https://zenn.dev/oka_yu/articles/7da254086a2986","source":"Zenn","published_at":"2026-11-28 18:19","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"TauriでAndroidのメディアファイル一覧を安全に読み取る実装手法","summary":"Tauriを用いたAndroidアプリ開発において、公開ディレクトリのメディアファイルへアクセスする際の複雑な権限管理と実装方法を解説しています。Android独自のContent URIやContentProviderを直接扱うのは困難ですが、プラグインを活用することでRust側から安全にアクセス可能です。\n\n権限の許可状態（Full/Partial）や永続拒否時の対応など、実用的なアプリ開発で直面する課題への対処法が示されています。","importance":5},{"title":"Claude Code の判断を育てる仕組み：確認に推奨を付けさせ、後で答え合わせする","url":"https://zenn.dev/activecore/articles/ai-ask-recommend-answer-check","source":"Zenn","published_at":"2026-11-28 21:38","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIの確認作業を減らす：推奨付きの問いと事後検証による判断の最適化","summary":"AIエージェントによる開発支援において、過剰な確認作業（承認疲れ）は生産性を低下させる大きな課題です。著者は、AIに「私ならこうする」という推奨案を必ず提示させ、後からその判断が適切だったかを答え合わせする仕組みを構築しました。\n\nこの手法により、AIが聞くべき内容と自分で進めてよい内容の境界を明確化し、AIの判断癖を修正することで確認回数を大幅に削減しました。AIの自律性を高めつつ、人間が納得感を持って制御するための実践的なアプローチです。","importance":8},{"title":"Innovation Sandbox on AWS v1.4 がリリースされました！","url":"https://zenn.dev/aws_japan/articles/innovation-sandbox-on-aws-v140-changes","source":"Zenn","published_at":"2026-11-27 15:44","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Innovation Sandbox on AWS v1.4によるAI開発環境の統制","summary":"AWSのサンドボックス環境をセルフサービスで払い出し、自動クリーンアップする「Innovation Sandbox on AWS (ISB)」がv1.4にアップデートされました。今回の目玉は、AIエージェントによる作業代行と、AI利用の費用・権限を管理する仕組みの導入です。\n\n「Sandbox Spaces」により、利用者は対話を通じてAWSリソースの構築が可能となり、初心者でも環境構築のハードルが下がりました。また、MCPサーバーの追加により、Claude Codeなどの外部ツールからISBを操作できるようになり、開発フローとの統合が強化されています。セキュリティと利便性を両立させた、組織的なAI開発環境の好例です。","importance":8},{"title":"リファクタリング再入門 - AI時代の価値考察","url":"https://speakerdeck.com/nagise/2026-jjug-ccc-fall","source":"Hatena","published_at":"2026-11-28 14:40","genre":"web","genre_label":"Web開発・言語","headline":"JJUG CCC 2026 Fall, Room A&B 13:15 - 14:00 セッション資料","summary":"JJUG CCC 2026 Fall, Room A&B 13:15 - 14:00 セッション資料 Annual Pro sale · Save $30 Have presentations of your own? Share with private links, password protection, and more control over your work. リファクタリング再入門 ―AI時代の価値考察 ― 2026.11.28 JJUG CCC Fall 株式会社クレディセゾン エンタープライズ開発センター なぎせゆうき @nagise CONFIDENTIAL © 2024 CREDIT SAISON CO., LTD.","importance":5},{"title":"GitHub - melihkoray/phosphor: Retro VFD-style desk gadget for the Waveshare ESP32-S3-Touch-LCD-3.49: clock, weather, internet radio, focus timer, pixel scenes. Browser installer.","url":"https://github.com/melihkoray/phosphor","source":"Hatena","published_at":"2026-11-28 18:48","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ESP32液晶をレトロな卓上ガジェットに変えるソフト「Phosphor」","summary":"WaveshareのESP32開発ボードを、時計やネットラジオ、ゲームを備えた多機能ガジェットに変身させるソフトウェア「Phosphor」が公開されました。VFDやC64、Amigaといったレトロな表示スタイルを再現し、机を叩く振動を検知する操作などユニークな機能も搭載しています。\n\nブラウザから簡単に書き込み可能で、個人開発のハードウェア活用事例として非常に完成度が高いプロジェクトです。","importance":4},{"title":"Google Antigravity で耐久性の高いエージェント システムを構築する方法: 指示からループまで | Google Cloud 公式ブログ","url":"https://cloud.google.com/blog/ja/topics/developers-practitioners/how-to-build-durable-agentic-systems-with-google-antigravity-from-instructions-to-loops","source":"Hatena","published_at":"2026-11-28 09:22","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Google Antigravityを用いた耐久性の高いエージェントシステムの構築","summary":"AIエージェントの活用が個別のタスクからシステム設計へと移行する中、モデルそのものよりも「エージェントループ」を支えるハーネス（枠組み）の構築が重要になっています。本記事では、Google Antigravityを活用し、単純な指示から耐久性のあるエージェントループへ移行する手法を解説しています。\n\nエージェントの作業を5つの階層に分類し、人間の注意力をボトルネックとしないためのオーケストレーションの重要性を説いています。ReAct論文から続く技術的系譜を踏まえ、システムレベルでの責任を負うエンジニアが、どのように認知負荷を管理しつつ生産性を向上させるべきか、その設計指針が示されています。","importance":9},{"title":"GitHub ActionsからPATもGitHub App Private Keyも駆逐する","url":"https://zenn.dev/tmknom/articles/github-app-token-exchange-system","source":"Zenn","published_at":"2026-11-27 11:51","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"GitHub Actionsから長命なクレデンシャルを排除する「GATES」","summary":"GitHub ActionsでGitHub App Tokenを利用する際、Private Keyの管理はセキュリティ上の大きな課題です。本記事では、Private Keyをワークフローから排除し、キーレスでトークンを払い出すシステム「GATES」を紹介しています。\n\nGATESはAWS LambdaとKMSを活用し、GitHub OIDCと連携することで、長命なクレデンシャルを一切使用せずに一時的なトークンを発行します。KMSの署名機能を活用することで、LambdaすらPrivate Keyの平文を参照しない設計を実現しており、組織のセキュリティリスクを大幅に低減する画期的なソリューションです。","importance":9},{"title":"1時間で作るPerlOS: Yet Another Perl Computer","url":"https://zenn.dev/takesako/articles/8623cbed6c1bb6","source":"Zenn","published_at":"2026-11-28 08:32","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"microperlを組み込んだ自作OS「PerlOS」の構築手順","summary":"C言語の標準ライブラリやOSの仕組みを深く理解するために、組み込み用Perl処理系「microperl」を自作OSに組み込む「PerlOS」の開発手順を解説しています。QEMUを用いたエミュレーションから、最終的にはRaspberry Pi Pico 2の実機動作を目指します。\n\nベアメタル環境でのカーネル構築、ベクタテーブルの設定、リンカスクリプトの作成といった低レイヤーの技術要素を網羅しています。特に、メモリ制約の厳しい環境でのmalloc実装の改善や、CPUの浮動小数点演算への対応など、実機開発ならではの工夫が盛り込まれており、OS自作の学習教材として非常に実践的です。","importance":5},{"title":"RTX 3070 1枚で4B→9BのLLMルーターを実測して分かったこと","url":"https://zenn.dev/rozwer/articles/b7a825c224d497","source":"Zenn","published_at":"2026-11-28 23:58","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RTX 3070でLLMカスケード構成を実測、単一GPUでは9B単独が優位","summary":"RTX 3070（VRAM 8GB）環境で、4Bモデルと9Bモデルを組み合わせたカスケード構成（ルーター）の有効性を検証。小規模モデルで判定し、怪しい回答のみ大規模モデルへ回す構成を試したが、単一GPUではモデル切替のロード待ちがボトルネックとなり、応答時間が大幅に悪化した。\n\n実験の結果、単一GPU環境ではカスケード処理よりも9Bモデル単独で推論する方が高速かつ正確であることが判明した。また、プロンプトの工夫が精度向上に最も寄与することも確認され、リソース制約下でのLLM運用における現実的な最適化手法が示された。","importance":7},{"title":"無料で使えるブラウザベースのファイルマネージャー「FileBrowser Quantum」、超高速検索・複数ユーザー管理・アクセス制御・期限やパスワード付き共有・ファイルプレビュー・編集などができてローカルでセルフホスト可能","url":"https://gigazine.net/news/20261128-filebrowser-quantum/","source":"Hatena","published_at":"2026-11-28 18:25","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"セルフホスト可能な高機能ファイルマネージャー「FileBrowser Quantum」","summary":"「FileBrowser Quantum」は、ブラウザベースで動作する高速なファイルマネージャーです。インデックス機能による高速検索、画像・動画のプレビュー、パスワードや期限付きのファイル共有など、クラウドストレージ並みの機能をローカル環境でセルフホストできます。\n\nユーザーごとのアクセス制御やWebDAV対応など、開発環境や社内サーバーでのファイル管理ツールとして非常に実用的です。","importance":6},{"title":"OpenWiki は Claude Code の探索を助けるのか、精度と費用を確かめてみた","url":"https://zenn.dev/kenny2017/articles/openwiki-sakura-eval-reader-agent","source":"Zenn","published_at":"2026-11-28 22:13","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"OpenWikiはClaude Codeの探索を助けるか？精度と費用を検証","summary":"Claude CodeにWiki情報を与えることで、ソースコード探索の精度やコストがどう変化するかを検証。結果として、OpenWikiを配置しただけではClaude Codeは自発的にWikiを参照せず、精度や費用に大きな変化は見られなかった。\n\n明示的に参照させれば根拠に基づく回答率は向上するが、総費用はWikiなしの約1.4倍に増加した。AIエージェントの自律的なツール利用には、指示の出し方やコンテキストの与え方が重要であり、単に情報を置くだけでは効率化に繋がらないという実務的な知見が得られた。","importance":7},{"title":"Kubernetesをどれで動かすか - 選択肢を比べてみる","url":"https://zenn.dev/r4ynode/articles/kubernetes-distributions","source":"Zenn","published_at":"2026-11-28 12:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Kubernetesディストリビューションの選び方とマネージドサービスの役割","summary":"Kubernetesの構築手法は多岐にわたり、EKSやGKEなどのマネージドサービスから、オンプレミス向けのディストリビューションまで選択肢が豊富です。本記事では、これらを「クラウド事業者がどこまで運用を肩代わりするか」という視点で整理し、それぞれの特徴を解説しています。\n\nマネージドサービスはコントロールプレーンの運用を自動化し、利用者の負担を大幅に軽減しますが、その分ブラックボックス化する部分もあります。一方、オンプレミス環境では、インフラの管理範囲を自ら定義する必要があり、ディストリビューションごとの特性を理解することが重要です。クラウドとオンプレミスの違いを理解することで、最適なKubernetes環境を選択する指針が得られます。","importance":7}]};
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
