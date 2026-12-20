// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-20 16:46:36 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"三井住友銀行、iPhone版アプリの更新呼びかけ　前日に数百万円の不正出金報道","url":"https://japan.cnet.com/article/35256666/","source":"Hatena","published_at":"2026-12-20 13:36","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"三井住友銀行アプリの不正出金報道と最新版への更新呼びかけ","summary":"三井住友銀行は、iPhone向けアプリの最新版「12.7.0」への更新を公式に呼びかけた。この背景には、アプリの更新を促すメッセージに応じたユーザーの口座から数百万円が不正に引き出されたという報道がある。被害者は更新メッセージ後に画面が暗転し操作不能になったと報告しており、正規の案内かどうかの見分けが困難な状況がユーザーの不安を招いた。\n\n同行は、今回の更新が「ことら送金」の不具合修正であるとし、不正出金との直接的な関連には言及していない。しかし、セキュリティ対策としてOSやアプリを最新に保つ重要性を強調している。フィッシング詐欺や不正送金の手口が巧妙化する中、公式情報の確認とOS・アプリのアップデート管理が改めて重要視されている。","importance":9},{"title":"AIが設計書を書ける今、それでも自分の言葉で書く理由","url":"https://zenn.dev/littletake/articles/20261220-spec-in-own-words","source":"Zenn","published_at":"2026-12-20 11:21","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIに設計を任せる時代だからこそ、自分の言葉で「見立て」を書く重要性","summary":"AIによる設計書作成が当たり前になった今、AIが提案した設計の理由を説明できないという課題に対し、開発工程を見直した。AIにすべてを任せるのではなく、実装前に「見立て（どこをどう直すか）」を自分の言葉で1行書く工程を導入した。\n\nこの「見立て」をAIに渡し、AIの調査結果と食い違う部分を特定することで、自分の理解の抜け漏れを防ぐ。設計書完成後も「やること」「設計の判断」「やらないこと」を自分の言葉でまとめることで、技術選定の咀嚼と振り返りを可能にした。AIの速さと、エンジニアの理解の確実性を両立させるための実践的なワークフローである。","importance":9},{"title":"LLMも本質的にプログラムであることを実験で確かめてみた","url":"https://zenn.dev/usudonsdev/articles/llm-determinism-experiment","source":"Zenn","published_at":"2026-12-20 14:10","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"LLMは決定論的プログラムである：同一環境・同一条件での再現性実験","summary":"LLMは確率的に言葉を選ぶため毎回答えが変わると思われがちだが、本質的には重みと計算式に基づく決定論的な関数である。本記事では、コンテナ環境、モデル、シード値、推論設定を完全に一致させた実験を行い、条件を揃えればLLMの出力が完全に一致することを実証した。\n\n実験では、事実質問、創作、コード生成の3パターンで計7,200件の推論を実施。推論エンジンや並列処理の設定など、外部要因を一つずつ排除していくことで、LLMが入力から出力を一意に決定する仕組みであることを確認した。LLMの挙動を理解する上で、実行環境の再現性が重要であることを示唆している。","importance":8},{"title":"Discordサーバー復活と説明や今後のいろいろ｜nyalra","url":"https://note.com/nyalra2/n/n6dc58e9759bf","source":"Hatena","published_at":"2026-12-19 21:37","genre":"other","genre_label":"総合・その他IT","headline":"DiscordサーバーBAN問題と運営による異議申し立ての顛末","summary":"運営していたDiscordサーバーが児童ポルノ関連の疑いでBANされたものの、その後Discord側から誤判定として認められ、サーバーとアカウントが復活した事例が報告されました。\n\n大規模プラットフォームにおけるAIによる機械的な検閲と、それに伴う誤BANのリスクが浮き彫りになりました。現代のネット環境では、通報の連鎖やAIの曖昧な判定基準により、健全なコミュニティでも突如として排除されるリスクがあることが示唆されています。","importance":5},{"title":"【個人開発】AIのパーソナリティがしゃべり続ける、自分用の作業用ラジオを作ってみた","url":"https://zenn.dev/tildesleep/articles/claude-radio-overview","source":"Zenn","published_at":"2026-12-20 12:30","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ClaudeとVOICEVOXで構築する、AIパーソナリティが話し続ける作業用ラジオ","summary":"AIが台本を書き、音声合成で読み上げる、自分専用のラジオWebアプリを個人開発した。Claude APIで台本を生成し、VOICEVOXで音声化、ブラウザで途切れずに再生する構成である。先読み技術により、生成の待ち時間を隠蔽し、シームレスな放送を実現している。\n\n番組は「チャンネル」単位で設定可能で、お便り機能やAIの記憶機能により、放送をまたいだ会話の継続性も持たせている。技術的にはWeb Audio APIを活用し、タブが非アクティブになっても再生が途切れない工夫がなされている。AI同士の対話に音声を付与することで、実用性とエンターテインメント性を両立させた個人開発の好例である。","importance":7},{"title":"Unity Editor を操作する MCP サーバー兼 CLI ツールを作った","url":"https://zenn.dev/veryon_sakai/articles/f0ac7d454e000c","source":"Zenn","published_at":"2026-12-20 00:00","genre":"web","genre_label":"Web開発・言語","headline":"Unity Editorを外部から操作するMCPサーバー「UniCortex」","summary":"AIエージェントがUnity Editorを直接操作し、コンパイルやテスト実行を自動化するためのMCPサーバー兼CLIツール「UniCortex」が紹介されています。Unity 2022.3以降に対応し、C#で実装された100以上の組み込みツールを提供します。\n\n従来、AIがコードを書いても動作確認は人間がEditorを操作する必要がありましたが、本ツールによりエージェントが自律的にPlay Modeでの動作確認やUI操作を行えるようになります。業務プロジェクトで10ヶ月以上の運用実績があり、安定した開発環境の構築に貢献しています。OSSとして公開されており、AIによるUnity開発の効率化を強力に支援します。","importance":7},{"title":"「1Password」の情報流出、発端は開発者が応募した偽の採用面接。AIが用いられた形跡も／不正コードは稼働開始から24分でサービスをロールバック、保管庫は無事【やじうまの杜】","url":"https://forest.watch.impress.co.jp/docs/serial/yajiuma/2166281.html","source":"Hatena","published_at":"2026-12-20 08:31","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"1Passwordへの不正アクセス、偽の採用面接が発端と判明","summary":"パスワード管理サービス「1Password」で発生したセキュリティインシデントの詳細が明らかになりました。攻撃の発端は、LinkedIn経由で開発者に接触した偽の採用面接であり、ライブコーディング課題として渡されたリポジトリに悪意あるコードが仕込まれていました。\n\n攻撃者はこのコードを足がかりに社内システムへ侵入し、GitHubのOAuthトークンを盗用して本番環境へ不正コードをデプロイしました。一部のユーザー情報が流出したものの、パスワード保管庫は無事でした。AIコーディングエージェントが攻撃に利用された形跡があり、同社はリモート接続の制限やセキュリティツールの強化などの対策を講じています。","importance":9},{"title":"気づいたら会社でも OSS でも落ち穂拾いをしていた","url":"https://zenn.dev/snaka/articles/5523c6e20c2714","source":"Zenn","published_at":"2026-12-18 17:18","genre":"other","genre_label":"総合・その他IT","headline":"OSSと業務での「落ち穂拾い」、地味な改善が支える開発環境","summary":"CAMPFIREでのエンジニア業務やOSS活動を通じて、誰も手を付けていない地味な改善（落ち穂拾い）に取り組む意義を綴る。CIの修正や並列化、ドキュメントの更新など、一見目立たない作業が、長期的な開発環境の安定と効率化に大きく貢献していることを実体験から語る。\n\nGo製のCLIツール「ecschedule」の並列化や、RubyのA/Bテスト用gem「split」のキャッシュ問題修正など、具体的なPR事例を紹介。互換性を保ちつつ、慎重に既存の仕組みを改善していく姿勢は、OSSコミュニティやチーム開発において非常に重要であるというメッセージが込められている。","importance":5},{"title":"チーム開発でドメイン知識に向き合う","url":"https://zenn.dev/edash_tech_blog/articles/835c639218fd36","source":"Zenn","published_at":"2026-12-20 08:24","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代にエンジニアがドメイン知識を深めるべき理由","summary":"AIの台頭により実装効率が飛躍的に向上する中、エンジニアが「ドメイン知識」を習得することの重要性が増しています。CO2排出量算定プロダクトを開発するチームの事例を通じ、単なる仕様の実装者から、背景や業務ルールを理解したプロジェクトのリード役への転換が求められていると説いています。\n\nチーム内での勉強会を通じ、ドメイン知識を「あると便利なもの」から「判断するために必要なもの」へと再定義しました。AIがコードを書く時代だからこそ、エンジニア自身がプロダクトの目的やユーザーの業務を深く理解し、自分の言葉で判断の根拠を説明できる能力が、キャリアにおいて不可欠なスキルとなっています。","importance":6},{"title":"e2e bench、人間(ﾜｲ)がやってみた","url":"https://zenn.dev/gesu/articles/e2e-bench-dashboard-qa","source":"Zenn","published_at":"2026-12-20 11:27","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIのe2eテスト性能を測る「e2e bench」を人間が実際に試してみた","summary":"AIがWebアプリのe2eテストを正しく実行できるかを評価するベンチマーク「e2e bench」を、実際に人間が操作して検証した。AIは単にPASS/FAILを返すだけでなく、正しい操作ログを残す必要がある。本ベンチマークは、正常なアプリだけでなく、不具合を含むアプリやノイズがある状態でも正しく判断できるかを問う。\n\n実際に「不具合あり」の環境で請求書の承認テストを実行し、期待結果と実際の挙動を突き合わせた。AIが陥りやすい「似た項目での誤判断」や「手順の省略」といった課題を、人間が追体験することで、AIのテスト自動化における限界と、ベンチマークの重要性を明らかにしている。","importance":8},{"title":"ESP32-C3のフラッシュメモリを読み出して中身を解析してみた","url":"https://zenn.dev/saku0512/articles/esp32-c3-flash-firmware-analysis","source":"Zenn","published_at":"2026-12-20 13:48","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ESP32-C3のフラッシュメモリをダンプし、プログラムの保存形式を解析","summary":"マイコンのプログラムを書き戻す可能性や、内部でのデータ保持形式への興味から、ESP32-C3のフラッシュメモリを読み出し（ダンプ）解析した。Flash EncryptionやSecure Bootが無効な環境で、4MiBのフラッシュ全体をPCに読み戻し、バイナリレベルでの検証を行った。\n\n解析の結果、ビルドしたバイナリとフラッシュ上のデータが完全に一致することを確認。また、プログラム中の文字列データはそのまま残る一方、関数呼び出しなどのロジックはCPU命令に変換されていることを確認した。パーティションテーブルの構造や、SPIFFS領域の活用など、マイコン内部のデータ配置を実体験として理解する好例である。","importance":6},{"title":"AgentCore Gatewayで考えるユーザーの権限でのOAuth連携","url":"https://speakerdeck.com/hironobuiga/20261219-ai-builders-day-agentcore-gateway-oauth","source":"Hatena","published_at":"2026-12-19 20:58","genre":"web","genre_label":"Web開発・言語","headline":"AgentCore Gatewayにおけるユーザー権限でのOAuth連携","summary":"AIエージェントが外部サービス（GitHubや工数システムなど）を呼び出す際、どのような権限でアクセスすべきかという課題について、AgentCore Gatewayを用いた構成が解説されています。\n\nGatewayがAPIやMCPサーバーを統合し、Identityがトークンを管理する仕組みにより、ユーザーのJWTを利用したセキュアな連携が可能です。エージェントがユーザーの権限を適切に継承し、安全に外部ツールを操作するための設計指針が示されています。","importance":7},{"title":"AIにデプロイを任せるなら、承認と実行の間でコードを比べ直す","url":"https://zenn.dev/cruizlab/articles/c787013d9886d8","source":"Zenn","published_at":"2026-12-20 12:32","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIによる自動デプロイの安全性を高める：承認と実行時のコード検証","summary":"AIエージェントにデプロイを任せる際、承認から実行までの間にコードが書き換わるリスクを回避するための仕組みを構築した。ポイントは、承認ボタンを「デプロイしてよい」という抽象的な許可ではなく、「このハッシュ値の中身をデプロイしてよい」という具体的なコードの固定化に変換することである。\n\n実行係のスクリプトをAIが触れない場所に配置し、承認時にコードのハッシュ値を署名することで、不正な書き換えを防止する。また、Dockerコンテナの特権設定やマウント先もハッシュで検証し、承認したコード以外が反映されないよう厳格に管理している。AIの自律的な作業を安全に運用するための実践的なセキュリティ設計である。","importance":7},{"title":"複数プロジェクトを並行で回すときに意識していたこと","url":"https://zenn.dev/edash_tech_blog/articles/5f6726b16ffd0c","source":"Zenn","published_at":"2026-12-19 20:41","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"複数プロジェクト並行開発を成功させるための工夫","summary":"1スプリントで3〜4つのプロジェクトを並行して進める環境において、開発効率を維持するための実践的な知見が共有されています。AIの並列活用や、バックログリファインメントでの仕様合意の徹底が鍵となります。\n\n脳のリソースとAIの出力レートを調整する並列稼働の工夫や、予期せぬタスクを見越したスプリントの余白管理など、スクラム開発における現実的な負荷調整手法が具体的に語られています。","importance":6},{"title":"「AIがより賢いAIを作る」連鎖を警戒　Anthropic、Claudeの能力を意図的に制限","url":"https://japan.cnet.com/article/35256655/","source":"Hatena","published_at":"2026-12-20 09:03","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AnthropicがAIによるAI開発を制限、再帰的自己改善のリスクを警戒","summary":"Anthropicは、対話型AI「Claude」を用いてより高性能なAIを開発する研究に対し、新たな制限を設けると発表しました。AIが効率的な学習手法を自ら発見し、それが連鎖的に繰り返されることで、人間が制御不能になる「再帰的自己改善」のリスクを懸念しています。\n\n具体的には、次期モデル「Claude Opus」において、LLMの事前学習に関する研究を制限し、AI開発能力の向上を意図的に抑制します。この措置は、論文やコードを通じて安全対策のない強力なAIが拡散することや、中国勢による技術追随を防ぐ狙いもあります。一方で、業界からは競争阻害や技術の集中化を招くとの批判も上がっています。","importance":9},{"title":"Nokiaに育てられ、折りたたみスマホが手放せなくなった25年　世界中で海外端末を追い続けた歩み","url":"https://www.itmedia.co.jp/mobile/articles/2612/20/news007.html","source":"Hatena","published_at":"2026-12-20 12:09","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Nokiaから折りたたみスマホへ：モバイルジャーナリストの25年を振り返る","summary":"2004年からITmediaで海外モバイル事情を伝え続けてきたジャーナリストが、自身の25年を振り返る。香港を拠点に、Nokiaなどの海外端末を追い続けた経験から、モバイルデバイスが「人と人をつなぐ」という理念の重要性を説く。かつては最先端だった日本のケータイ市場と、世界市場の乖離を現地で体験した貴重な視点を持つ。\n\nNokiaの「誰にでもつながる道具を届ける」という姿勢に感銘を受け、現在の折りたたみスマホ愛用に至るまでの変遷を語る。AIエージェントが操作の中心となる5年後の未来を見据え、デバイスの進化に対する期待を述べている。モバイル技術の歴史と、それに対するジャーナリストの深い洞察が詰まった回顧録である。","importance":5},{"title":"大富豪エンジンの革命・2回目からの札交換・CPUの打ち方","url":"https://zenn.dev/atelierflowlab/articles/ariadne-a200","source":"Zenn","published_at":"2026-12-20 12:00","genre":"web","genre_label":"Web開発・言語","headline":"大富豪ゲームエンジンの実装：革命・札交換・CPUの打ち方","summary":"カードゲーム「大富豪」のゲームエンジンを、純粋関数を用いて実装した。特に「革命（強さの逆転）」、「2回目以降の札交換」、「CPUの思考ロジック」の3点に焦点を当てて解説している。\n\n革命はフラグ1つで比較の向きを反転させることで実現し、ジョーカーの最強判定を比較処理の前に置くことで革命の影響を受けないようにしている。札交換は、ゲームのフェーズ管理とpendingGivesという状態保持により、人間とCPUの非同期的な操作を安全に処理する。UIに依存しない純粋なロジック設計により、Webとモバイルで共通のコードベースを利用可能にしている。","importance":5},{"title":"Google、アクセス制御などに使う式言語「CEL」のスキル集を紹介 ——CEL Skills v0.5.0で式の最適化と形式検証に対応 | gihyo.jp","url":"https://gihyo.jp/article/2026/12/cel-skills","source":"Hatena","published_at":"2026-12-20 10:25","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Google、AIエージェント向け式言語「CEL」のスキル集「CEL Skills」を公開","summary":"Googleは、アクセス制御やデータ検証に用いられる式言語「CEL」のスキルとツールをAIエージェント向けにまとめた「CEL Skills」を公開した。v0.5.0では、式の最適化と形式検証を行う「cel-optimize」が追加された。\n\nAIエージェントがセキュリティポリシーを書く際に発生しやすい、存在しない関数の使用やエッジケースの見落としを防ぐため、エージェントが環境設定を確認し、テストで動作を確かめるワークフローを提供する。Kubernetesの検証ポリシーやGoogle CloudのIAM Conditionsなど、CELは広く利用されており、AIによる安全なポリシー作成を支援する重要なツールとなる。","importance":8},{"title":"業務のPPTXは、Agentで作りきれる。画像生成と編集可能化のループで作るハーネス","url":"https://zenn.dev/nttdata_tech/articles/94c9b55922c4e6","source":"Zenn","published_at":"2026-12-18 18:13","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIエージェントでPPTX資料を自動生成、編集可能なハーネス構築","summary":"生成AIを用いて、手直し不要なレベルのPowerPoint資料を自動生成するワークフローを構築。画像生成によるレイアウト設計と、編集可能なPPTXへの組み直しをループさせることで、企業の様式に合わせた資料作成をAgentに完結させる手法を提案する。\n\n「ハーネス」と呼ぶ手順・規則・検査スクリプトの一式を整備し、人間は骨子と画像の承認のみを行う分担を実現。文字の正確性や整合性は組み直し段階で担保し、画像生成には図解の質を求めるという役割分担がポイント。資料作成の自動化を目指すビジネスパーソンにとって、非常に実用的なフレームワークである。","importance":7},{"title":"Google DeepMindのAI安全性研究責任者が退社　「AI版チェルノブイリ」を警告、開発の減速訴え","url":"https://www.itmedia.co.jp/news/article/2612/20/2000004210/","source":"Hatena","published_at":"2026-12-20 08:24","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"DeepMindの安全性研究責任者が退社、AI開発の減速を警告","summary":"Google DeepMindでAIモデルの内部動作解明チームを率いてきたニール・ナンダ氏が退社を表明しました。AIの高性能化に安全性研究が追いついていない現状を危惧し、「AI版チェルノブイリ」のような重大事故を防ぐために業界全体の開発ペースを落とすよう訴えています。\n\nナンダ氏は、高性能なAIが推論過程を言語化せずに処理するようになり、人間による監視が困難になっている点を指摘しています。今後はAIリスク評価を行う非営利組織METRに参加し、安全性確保に向けた活動を継続する予定です。AI業界では、安全性軽視を理由とした主要人材の離脱が相次いでおり、開発競争と安全性のバランスが大きな課題となっています。","importance":9},{"title":"M5Stack との蜜月を目指して","url":"https://zenn.dev/micchiebear/articles/58f75b779194bb","source":"Zenn","published_at":"2026-12-19 16:46","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"M5StackとTinyGoで構築するAIパートナー「モンチ」","summary":"M5Stack CoreS3-LiteとTinyGoを用いて、対話可能なAIパートナー「モンチ」を開発するプロジェクトの記録です。癒しを目的として、音声認識とOpenAI APIによる返答機能を実装しています。\n\nTinyGoのライブラリ改修や、ESP32-S3のメモリ制限を回避するための画像圧縮など、組み込み開発特有の苦労と工夫が綴られています。ハードウェアとLLMを組み合わせた個人開発の楽しさが伝わる内容です。","importance":6},{"title":"メモリ割当量を条件にしてDustMiteで原因を絞り込む","url":"https://zenn.dev/lempiji/articles/dustmite-memory","source":"Zenn","published_at":"2026-12-20 09:44","genre":"web","genre_label":"Web開発・言語","headline":"D言語のソースコード削減ツール「DustMite」を用いたメモリ割当原因の特定","summary":"プログラムのメモリ使用量が多い原因を特定するため、D言語のソースコード削減ツール「DustMite」を活用する手法を紹介した。DustMiteは、指定した条件（コンパイルエラーや特定の挙動）を満たす範囲でソースコードを自動的に小さくするツールである。\n\n本記事では、コンパイルエラーの再現から始め、後半ではGC割当量が多い処理を条件に加えて、過剰な割当を再現するコードまで削減する手順を解説した。削減されたコードと元のコードを比較することで、修正すべき箇所を効率的に特定できる。大規模なコードベースから問題箇所を絞り込むための強力なデバッグ手法である。","importance":6},{"title":"SBI系の銀行アプリ、提供先13行すべてが停止　原因はアプリ基盤Volt MXの脆弱性と判明（ビジネス＋IT） - Yahoo!ニュース","url":"https://news.yahoo.co.jp/articles/d699258b5591e1d69a4db8481a6e1a67b8912dc3","source":"Hatena","published_at":"2026-12-20 00:23","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"SBI系銀行アプリ停止、基盤ソフトの脆弱性が原因と判明","summary":"SBIネオバンキングシステムが提供する金融機関向けバンキングアプリが、基盤システム「Volt MX」の脆弱性を突かれ不正アクセスを受けました。この影響で、提供先の13行すべてでアプリサービスが停止する事態となりました。\n\n不正アクセスにより、氏名や口座番号、取引メモなどの個人情報が流出した可能性があると複数の銀行が公表しています。開発元のHCL社から脆弱性の報告を受けた後、各行は即座にサービスを停止し、安全性の確認を進めています。金融機関における委託先管理や、共通基盤の脆弱性リスクが改めて浮き彫りとなりました。","importance":8},{"title":"引越し管理アプリを個人開発する②：論理設計 編","url":"https://zenn.dev/densuke828/articles/208fbc2ba9f02a","source":"Zenn","published_at":"2026-12-20 09:43","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"個人開発における論理設計の悪戦苦闘と、辿り着いた「マトリクス」による設計手法","summary":"引越し管理アプリの個人開発において、論理設計に約1か月を費やした悪戦苦闘の記録。当初は箇条書きで設計していたが、NULLの扱い、テーブル間の制約、考慮漏れといった壁にぶつかった。\n\n最終的に、テーブルの1行を一文で定義する手法、列を8分類して決めるべきことをマトリクス化する手法、そしてNotion等で管理する表形式の論理設計表という3つの道具立てを確立した。物理設計と論理設計を分離し、制約を明確にすることで、設計の迷いを減らすことに成功した。個人開発における設計の試行錯誤と、その過程で得られた知見を共有する。","importance":5},{"title":"GitHub - githubnext/pdd-kit: PDD Kit makes formal verification practical for software engineers by giving coding agents the skills and tools to specify, prove, and ship verified software.","url":"https://github.com/githubnext/pdd-kit","source":"Hatena","published_at":"2026-12-19 22:26","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"GitHub Nextが形式検証を支援する「PDD Kit」を公開","summary":"GitHub Nextが公開した「PDD Kit」は、コーディングエージェントを活用してソフトウェアの形式検証を実用化するツールです。開発者はプログラムが満たすべき仕様を定義し、エージェントがその仕様を満たすことを数学的に証明します。\n\n従来のテストでは見落としがちな論理的な誤りを、数学的な証明によって排除できる点が最大の特徴です。Rust、TypeScript、C、C#、Leanに対応しており、CIに検証を組み込むことで、コード変更後も仕様が守られていることを継続的に保証します。","importance":8},{"title":"RTX 3060 12GB で Sync-Strata を実測：Qwen4 が4倍速の約100トークン/秒, 125B も約40","url":"https://zenn.dev/bpf/articles/c226ce9dea6851","source":"Zenn","published_at":"2026-12-19 22:37","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Sync-Strata とは Sync-Strata は, 大きな MoE のモデルを家庭のPC1台で動かすための, 個人開発のアプリ…","summary":"Sync-Strata とは Sync-Strata は, 大きな MoE のモデルを家庭のPC1台で動かすための, 個人開発のアプリです（ GitHub ）. コードのライセンスは MIT です. エンジンは Strata という別のエンジンを元にしていて, モデルもエンジンも独自の形式です. llama.cpp や本家の Strata とは互換がありません. 今の版（0.2.1, 2026年12月14日）で使えるモデルは2つの系統です.\n\nSync : Qwen3.8-Flash-Next（125B の MoE）を作者が量子化し直したもの.RAM の量に合わせて XS・S・M・L の4つ Melc : Qwen4-35B-A3B を作者が量子化し直したもの（0.2.0 で追加）. 今は Melc-L の1つ Sync-XS は, 専門家ごとにビット幅を変えて量子化し直してあります（ Sync-XS の model card ）.","importance":5},{"title":"Next.js 16.5 の route.go と Go 製 next start を動かして計測してみた","url":"https://zenn.dev/finatext/articles/advent-calendar-2026-nextjs-route-go","source":"Zenn","published_at":"2026-12-19 00:04","genre":"web","genre_label":"Web開発・言語","headline":"Next.js 16.5のGo実験的機能を検証、route.goの速度と可能性","summary":"Next.js 16.5で導入されたGo関連の実験的機能「route.go」と「Go製next start」の性能を実測検証した。単純なレスポンスや計算処理ではroute.goがTypeScript版より2.5〜5倍速い結果となったが、JSON処理ではCPU使用量が増えるなど、Goの並列処理特性が大きく影響していることが判明した。\n\nGo製サーバーへの移行は、軽いルートではスループットを約2.8倍向上させるが、複雑な処理やTypeScript依存のルートでは逆に遅延が生じるケースもある。本記事は、Next.jsにおけるネイティブ言語導入の現状と、パフォーマンス最適化のための具体的な条件を明らかにする貴重なベンチマークレポートである。","importance":7},{"title":"MCPの認証・認可はどこまでゲートウェイに任せられる？","url":"https://zenn.dev/hacobu/articles/17f781c819b233","source":"Zenn","published_at":"2026-12-20 10:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"MCP Gatewayを用いた認証・認可の共通化と権限管理の限界","summary":"Model Context Protocol (MCP) を利用する際、各サーバーで個別に認証・認可を実装する負担を減らすため、Gatewayを配置して認可を共通化する構成を検証した。Keycloakとagentgatewayを組み合わせ、ツール利用の可否判定をGatewayに集約することを目指した。\n\n実験では、最初から権限を持たないユーザーのアクセスは拒否できる一方、ログイン中に権限を剥奪されたユーザーが既存のトークンでアクセスし続けられるという課題が確認された。Gatewayによる認可の共通化は運用負荷を軽減するが、トークンの有効期限やリアルタイムな権限変更への対応には限界がある。MCP環境におけるセキュリティ設計の現実的な落とし所を探る試みである。","importance":7},{"title":"徒然研究室✍🏻 on X: \"Webメディアの自社PVが減少しています。日本ABC協会が公開する出版社のWebメディア69サイトでは、半数のサイトで自社PV（自社サイトで読まれたページ数）が2021年度の56%以下に減り、中央値で見ると2021年度からの減り幅の4割が2025年の1年間に集中しています。 さらに、ジャンル別では 「モノ・トレンド」と「ビジネス」が、年代別では「若い女性向け」が大きく減る一方で、ティーン向けのサイトは2倍以上に伸びています。「どんな記事を、どの年代に向けたサイトか」で差がは","url":"https://x.com/tsurezure_lab/status/2134116509421068523","source":"Hatena","published_at":"2026-12-19 13:47","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"Webメディアの自社PV減少傾向とジャンルによる差","summary":"日本ABC協会のデータに基づき、出版社のWebメディアにおける自社PVが減少傾向にあることが報告されています。特に「モノ・トレンド」や「ビジネス」ジャンルで減少が顕著です。\n\n一方でティーン向けサイトは成長しており、ターゲット層やコンテンツの性質によって明暗が分かれています。Webメディアの運営戦略において、読者層の年齢や興味関心に合わせたコンテンツ提供の重要性が改めて浮き彫りになっています。","importance":5},{"title":"GitHub Next、形式検証を支援する「PDD Kit」をMITライセンスで公開 ――コードが仕様どおりに動くことをAIエージェントが証明し、仕様が開発者の意図に沿っているかも確認 | gihyo.jp","url":"https://gihyo.jp/article/2026/12/pdd-kit-mit-license","source":"Hatena","published_at":"2026-12-19 21:02","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"GitHub NextのPDD Kit：AIエージェントによる形式検証","summary":"GitHub Nextが公開した「PDD Kit」は、AIエージェントと協力してコードの形式検証を行うためのツールです。開発者が定義した仕様に基づき、エージェントがコードの正当性を数学的に証明します。\n\nAIが生成するコードの量が増大する中、人間によるレビューの限界を補う手法として注目されます。仕様のレビューを人間が重点的に行い、証明をエージェントが担当することで、開発者の意図と実際の動作の乖離を防ぎ、ソフトウェアの信頼性を高めることを目指しています。","importance":8},{"title":"無料でやることリストを管理できる「OpenTodo」、iOS・AndroidアプリやWindows・macOS・LinuxのPWAに対応しオフライン起動・複数ユーザー同期・セルフホスト可能","url":"https://gigazine.net/news/20261219-opentodo/","source":"Hatena","published_at":"2026-12-19 19:09","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"セルフホスト可能なオープンソースタスク管理「OpenTodo」","summary":"「OpenTodo」は、iOS・AndroidアプリやPWAに対応し、オフライン起動や複数ユーザー同期が可能なセルフホスト型のタスク管理アプリです。外部サービスにデータを預けたくないユーザーに適しています。\n\nGoとSQLiteで構成され、自然言語によるタスク追加やフォーカスタイマー、プロジェクト共有など商用アプリ並みの機能を備えています。IndexedDBを活用したオフライン同期や、複数端末での競合しにくいデータ統合など、技術的にも興味深い実装が特徴です。","importance":5},{"title":"onto-ts Documentation","url":"https://takeshy.github.io/onto-ts/","source":"Hatena","published_at":"2026-12-20 08:46","genre":"web","genre_label":"Web開発・言語","headline":"onto-ts — Infer TypeScript object capabilities from ontology rules …","summary":"onto-ts — Infer TypeScript object capabilities from ontology rules with 3-valued classification, explanations, citations, and JSON-LD support Loading...","importance":5},{"title":"〇〇証明書ってなんなんだ？","url":"https://zenn.dev/bita/articles/2feaf35cdc9f8b","source":"Zenn","published_at":"2026-12-20 09:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Webの信頼を支える「証明書」の仕組みと検証プロセスを解説","summary":"WebサイトのHTTPS通信で利用される「サーバ証明書」や「CA証明書」などのデジタル証明書について、その役割と検証の仕組みを解説しています。証明書は、第三者機関である認証局（CA）がドメイン名と公開鍵の対応関係を保証するもので、ブラウザはこれを用いて接続先が正当なサーバであることを確認します。\n\n記事では、公開鍵暗号とデジタル署名の基礎から、ルート証明書から始まる「証明書チェイン」の検証プロセスまでを詳述しています。また、認証局の秘密鍵漏洩や失効問題など、近年のセキュリティインシデントを例に挙げ、トラストストアの重要性や証明書管理の難しさについても触れています。","importance":7},{"title":"ロボット未経験の機械学習エンジニアが、Claude Codeと実機を用いて車載コネクタを「カチッ」と差し込むまでの3日間（前編）","url":"https://zenn.dev/exwzd/articles/20261219_claude_code_ur5e_connector_part1","source":"Zenn","published_at":"2026-12-19 17:19","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeとロボットアームによるコネクタ差し込み","summary":"ロボット未経験の機械学習エンジニアが、Claude Codeと協働ロボット（UR5e）を用いて、車載コネクタの自動差し込み（嵌合）に挑戦した体験記です。\n\n力覚センサーのデータを活用し、コネクタの「クリック感」を検知して完全嵌合を実現するまでの試行錯誤が記録されています。Physical AIの文脈において、LLMエージェントがロボット制御の専門知識を補い、未経験者が高度なタスクを達成できる可能性を示しました。","importance":8},{"title":"Nano Banana 3のレイヤーでLive2Dバ美肉","url":"https://zenn.dev/acntechjp/articles/zenn-nb3-live2d-babiniku","source":"Zenn","published_at":"2026-12-19 01:02","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Nano Banana 3のレイヤー分解でLive2Dアバターを自動生成","summary":"Googleの画像生成モデル「Nano Banana 3」のレイヤー分解機能を活用し、1枚のイラストからLive2D用のアバターを制作する手法が紹介されている。モデルが隠れていた部分を描き足す機能を使い、パーツ分けの手間を大幅に削減。Live2D Cubismでの組み立てを経て、配信アプリで動かせるバ美肉アバターを完成させた。\n\n絵が描けない初心者でも、プロンプトとPythonスクリプトを組み合わせることで、首振りや表情差分を備えた高品質なアバターが作成可能であることを実証。レイヤー分解の精度や、マスク編集による表情の描き直しなど、AIを活用したクリエイティブなワークフローの可能性を示している。","importance":6},{"title":"Lindera による日本語係り受け解析と、全文検索・テキストマイニングへの応用","url":"https://zenn.dev/mosuka/articles/4a8164d318c70c","source":"Zenn","published_at":"2026-12-20 06:00","genre":"web","genre_label":"Web開発・言語","headline":"Lindera は、日本語のテキストを語に分ける、形態素解析のライブラリです。","summary":"Lindera は、日本語のテキストを語に分ける、形態素解析のライブラリです。バージョン 7.1.0 から、日本語の係り受け解析も行えるようになりました。\n\n係り受け解析は、文の中のそれぞれの語句が、どの語句を修飾しているかを求める処理です。係り受けを使うと、自然文のクエリ（検索の条件）から、語だけでなく、「誰が誰に何をしたか」の関係も手がかりにして文書を探せます。\n\nGPU も埋め込みモデルも使わず、CPU だけで今あるキーワード検索に足せます（インデックスは作り直します）。ベクトル検索やリランカーの代わりにはなりませんが、文書がクエリと同じ言い方なら、それらの誤りを減らせます。\n\n大量の文書から、「何が、どうした」を数える分析（テキストマイニング）にも使えます。この記事のコマンドと出力は、公開している Lindera 7.4.2 のバイナリ、辞書、モデルで実行したものです。\n\nLindera 7.4.2 は、日本語の係り受け解析を行えます 。","importance":5},{"title":"1.PostgreSQLでデータレイク！？2026年現在の状況を確認する","url":"https://zenn.dev/nttdata_tech/articles/pg-lake-series-01-htap-ltap","source":"Hatena","published_at":"2026-12-19 10:02","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"PostgreSQLでHTAPを実現、オブジェクトストレージ活用による無限の拡張","summary":"PostgreSQLを基盤とし、オブジェクトストレージを組み合わせることで、OLTPとOLAPを両立するHTAP（Hybrid Transactional Analytical Processing）データベースを構築する手法が解説されている。クラウドネイティブな構成において、ComputeとStorageを分離し、データの鮮度に応じてストレージを階層化するアプローチが鍵となる。\n\n過去のCitus ColumnarやAlloyDBの事例を振り返りつつ、PostgreSQLが単なるRDBMSを超えて、データレイク的な役割を担うための技術的変遷を追う。本シリーズでは、実機検証を通じて、PostgreSQLがどのようにして無限のキャパシティを獲得し、分析ワークロードを効率化できるかを具体的に解説する。","importance":8},{"title":"LLMと親子丼、どっちが検索されている？ Google TrendsでAI用語と身近な言葉を比べてみた","url":"https://zenn.dev/kosyamada/articles/4eda3aa5de252d","source":"Zenn","published_at":"2026-12-20 10:53","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Google Trendsで分析するAI用語の検索トレンドと世間とのギャップ","summary":"AI関連用語が世間でどの程度検索されているかを、身近な単語（親子丼、枕など）と比較して分析した。AI研究者やエンジニアのタイムラインで流行しているものが、必ずしも一般社会で同じように検索されているわけではないという仮説のもと、Google Trendsを用いて調査した。\n\nLLMと親子丼、生成AIと枕といった比較を行い、検索ボリュームの推移を製品発表や報道のタイミングと照らし合わせた。Gemini、ChatGPT、Claudeなどの主要モデルの検索動向や、Claude Code、Codexといった特定の機能に関する検索の急増要因を分析。AIのトレンドが、特定のニュースや機能リリースによってどのように形成されるかを可視化した。","importance":6},{"title":"Raspberry Pi Pico の動かし方","url":"https://zenn.dev/megeton/articles/c534f700abf98d","source":"Zenn","published_at":"2026-12-19 13:32","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Raspberry Pi PicoのArduino IDEでの動かし方","summary":"Raspberry Pi PicoをArduino IDEで開発するための環境構築と、基本的なLED点滅（Blink）の実装手順を解説した技術メモです。\n\nボードマネージャの追加から、ピン配置、PWM制御によるLEDの明るさ調整まで、具体的なコード例を交えて紹介しています。Arduino UNOとの違いや、開発時に遭遇しやすいトラブルへの対処法など、初心者向けのTipsがまとめられています。","importance":4},{"title":"人に見せるREADMEをもっとリッチにしよう","url":"https://zenn.dev/9me/articles/a56f10b524878f","source":"Zenn","published_at":"2026-12-19 12:59","genre":"web","genre_label":"Web開発・言語","headline":"READMEをSVGでリッチに、プロダクトの世界観を伝える表現手法","summary":"GitHubのREADMEを単なる説明書きではなく、プロダクトの世界観を伝える「体験」として昇華させる手法が紹介されている。Markdown内にSVG画像を埋め込むことで、アニメーションやレスポンシブ対応、高画質な図解を実現し、読み手の興味を惹きつける工夫が解説されている。\n\nSVGはベクター形式のため拡大縮小に強く、AIによる生成・編集も容易であるという利点がある。また、GitHubのpicture要素を活用したライト・ダークモード対応や、画面幅に応じたレイアウト切り替えなど、Webデザインに近いアプローチでREADMEを構築する面白さと、その価値についての実践的な知見がまとめられている。","importance":5},{"title":"Zero-Copy TCP(io_uring ZCRX)の概要と仕組み - NTT docomo Business Engineers' Blog","url":"https://engineers.ntt.com/entry/20261219-adventcalender-day19/entry","source":"Hatena","published_at":"2026-12-19 08:03","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"io_uring ZCRXによるZero-Copy TCPでCPU効率を大幅改善","summary":"Linux 6.15で導入されたio_uringの受信Zero-Copy機能「ZCRX」を活用し、TCP受信時のCPUオーバーヘッドを削減する手法が評価された。従来のTCP受信ではカーネルからユーザー空間へのメモリコピーが発生するが、ZCRXではNICのヘッダー/データ分離機能を利用し、ペイロードを直接ユーザー空間のメモリへDMA転送する。\n\n実験の結果、従来TCPと比較して受信側のCPU使用量を約47％削減し、受信帯域あたりのCPU効率を約1.9倍に向上させた。RDMAや他のZero-Copy技術との比較を通じ、カーネルのTCPスタックを維持しつつ、いかにして高速通信を実現するかという実装上のポイントと、NIC設定やパッチ適用などの詳細が共有されている。","importance":8},{"title":"デジタル庁「AI駆動開発実践ガイドブック」（DS-930）を整理する","url":"https://zenn.dev/gekal/articles/digital-agency-ai-driven-development-guidebook","source":"Zenn","published_at":"2026-12-19 13:40","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"デジタル庁「AI駆動開発実践ガイドブック」の要点","summary":"デジタル庁が公表した「AI駆動開発実践ガイドブック（DS-930）」の要約です。政府システム開発におけるAIコーディングエージェントの活用指針がまとめられています。\n\n「作業はAI、判断と責任は人間」という原則のもと、セキュリティ、品質保証、権限管理、ログ記録などのルールが定義されています。政府案件に限らず、企業におけるAI開発ツールの導入やガバナンス構築の参考となる包括的なガイドラインです。","importance":9},{"title":"米Amazon、旧型FireタブレットでのAmazonアプリストアの提供を終了。日本はどうなる？【やじうまWatch】","url":"https://internet.watch.impress.co.jp/docs/yajiuma/2165922.html","source":"Hatena","published_at":"2026-12-18 17:57","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"米Amazonが旧型Fireタブレットのアプリストア提供を終了","summary":"米Amazonが2012年以前に発売された古いFireタブレット向けに、Amazonアプリストアの提供を2027年1月15日で終了すると発表した。対象機種は「Kindle Fire」「Kindle Fire 2」「Fire HD 7」などで、閉鎖後はアプリのインストールやアップデートが不可能になる。\n\n日本での対応は現時点で不明だが、海外では代替案として新型タブレットの割引提供が提示されている。十数年前の製品を現役で利用しているユーザーにとっては、アプリ利用が困難になるリスクがあるため、今後の動向に注意が必要であるという注意喚起である。","importance":4},{"title":"SSA取得後、初めてAWS Lambdaを使ってWebサイト監視に挑戦！気づいた3つのこと","url":"https://zenn.dev/nictechcloud/articles/4aa7503650f10b","source":"Zenn","published_at":"2026-12-20 09:57","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWS Lambda初挑戦：Webサイト監視で学んだデプロイ・例外処理・コールドスタート","summary":"AWS資格勉強で学んだLambdaを、Webサイト監視という実践的な用途で初めて利用した。PythonでWebサイトのステータスコードを取得する関数を作成し、AWS環境で実行した。\n\n学習を通じて、コード変更後のデプロイ忘れ、HTTP 404エラー発生時の例外処理の重要性、CloudWatch Logsでの大文字小文字の区別、そしてコールドスタートとウォームスタートの実行時間の違いを実体験として学んだ。資格の知識を実際の環境で数値として確認することで、Lambdaの挙動と監視システムの設計に必要な要素を深く理解できた。","importance":6},{"title":"How we built Intelligent UI in ChatGPT","url":"https://openai.com/index/how-we-built-intelligent-ui/","source":"Hatena","published_at":"2026-12-19 12:25","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ChatGPTが「Intelligent UI」を導入、対話型UIの限界を突破","summary":"OpenAIは、ChatGPTの回答フォーマットを刷新し、対話内容に応じて動的にUIを生成する「Intelligent UI」を導入した。従来のテキストベースの回答では表現しきれなかった複雑なタスクに対し、図解や専用ツール、インタラクティブなUIを提供することで、モデルの有用性を最大化する狙いがある。\n\nこのシステムは、新しいレスポンスフォーマット、サーバーサイドコンパイラ、クライアントランタイム、およびプラットフォームネイティブなレンダラーで構成されている。これにより、ユーザーは単なるテキスト以上の直感的な操作が可能となり、ChatGPTの回答システムとしてはリリース以来最大級のアップデートとなった。","importance":9},{"title":"Recommended WAF Rule Order - AWS Security Services Best Practices","url":"https://aws.github.io/aws-security-services-best-practices/guides/waf/recommended-waf-rule-order/docs/","source":"Hatena","published_at":"2026-12-19 21:28","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWS WAFのルール評価順序に関するベストプラクティス","summary":"AWS WAFの保護パックにおいて、ルール評価順序はセキュリティとコストに直結する重要な決定事項です。ルールは記述順に評価され、終了アクション（Allow/Block）が適用されると以降の評価は停止します。\n\n推奨される順序は、コストが低く広範囲に適用できるルールを上位に配置し、特定の条件や従量課金が発生するルールを後方に配置することです。これにより、不要なコストを抑えつつ、効率的に脅威をブロックする構成が可能になります。","importance":6},{"title":"ローカルLLMを学習なしで魔改造　日本の首都を大阪と答えるように","url":"https://xtech.nikkei.com/atcl/nxt/mag/nc/18/052100112/120900153/","source":"Hatena","published_at":"2026-12-19 22:15","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"LLMの重みを直接書き換える「Weight-Space Programming」","summary":"大規模言語モデル（LLM）の内部挙動を別のLLMで解析し、モデルのパラメーター（重み）を直接変更することで、追加学習なしで挙動を制御する「Weight-Space Programming（WSP）」という技術が登場しました。\n\nこの手法は、AIがAIを直接操作する「魔改造」とも呼べるアプローチです。特定の知識や回答傾向を学習プロセスを経ずに強制的に変更できるため、LLMのカスタマイズや特定の挙動の注入において、従来のファインチューニングとは異なる新しい可能性を示しています。","importance":7},{"title":"Ceph から学ぶストレージ入門","url":"https://zenn.dev/r4ynode/articles/ceph-storage-intro","source":"Zenn","published_at":"2026-12-19 21:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"分散ストレージCephから学ぶストレージの基礎と仕組み","summary":"オープンソースの分散ストレージ「Ceph」を題材に、ストレージの仕組みを解説する入門記事です。ブロック、ファイル、オブジェクトという3種類のストレージの特性や、集中型と分散型の違いを詳述しています。\n\nクラウドサービスが隠蔽しているデータの複製や復旧、スケーリングの裏側を、Cephのクラスタ構築を通じて具体的に学べます。Kubernetes環境でのRookを用いたデプロイ方法など、実践的なSDS（Software-Defined Storage）の理解に役立つ内容です。","importance":6},{"title":"Goodbye TensorFlow 〜コミュニティ運営を通じた11年を振り返る〜","url":"https://zenn.dev/ohtaman/articles/goodbye-tensorflow","source":"Zenn","published_at":"2026-12-19 13:09","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"TensorFlowがメンテナンスモードへ、11年の歴史とコミュニティの変遷","summary":"2015年の公開から11年、TensorFlowが重大なバグ修正とセキュリティ対応に注力するメンテナンスモードへ移行した。かつて深層学習のデファクトスタンダードとして一世を風靡し、TFUGなどのコミュニティを熱狂させたTensorFlowの歴史を、全盛期からPyTorchへの移行、そして現在のJAXシフトに至るまで、当時のコミュニティ運営者の視点から振り返る。\n\nTensorFlowは、Google Brainの知見を基に分散処理基盤として誕生し、Kerasの統合やEdge TPUへの展開などエコシステムを拡大した。しかし、PyTorchの台頭や研究開発の主戦場の変化により、その役割は一区切りを迎えた。本記事は、技術の栄枯盛衰とコミュニティの熱量を記録する貴重な回顧録である。","importance":7},{"title":"VPNをプロトコルレベルで理解する","url":"https://zenn.dev/gorugoo/articles/fe963211a08f90","source":"Zenn","published_at":"2026-12-19 00:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"VPNの仕組みをプロトコルレベルで解説、TCP meltdownの回避策","summary":"VPNの内部構造を、トンネリング、暗号化、認証の3要素から紐解く。特に「トンネリング」の概念を、パケットの中にパケットをカプセル化する仕組みとして解説し、仮想NIC（TUN）がOS上でどのように機能するかをWireshark実験とコードレベルで検証している。\n\nなぜVPNの外側でTCPを使わないのかという疑問に対し、TCP over TCPで発生する「TCP meltdown」現象を論理的に説明。パケットロス時の再送制御が引き起こすスループット低下を防ぐため、UDPが推奨される理由を明確にしている。VPNの基礎を深く理解したいエンジニアにとって必読の内容である。","importance":6}]};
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
