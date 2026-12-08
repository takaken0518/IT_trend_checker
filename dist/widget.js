// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-09 02:56:27 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"AlpögeとClaudeが見つけたものは、整数の上の微分とフロベニウスを与える定義か？｜破乱波","url":"https://note.com/harapper/n/n715635a5fc73","source":"Hatena","published_at":"2026-12-08 22:07","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Alpöge氏らが示唆する「整数の上の微分とフロベニウス」の定義と数論難問への影響","summary":"リーマン予想の証明で注目されたLevent Alpöge氏が、Claudeを活用してabc予想やヴォイタ予想など8つの難問に対する結果を得たと発表した。現時点では証明の詳細は未公開だが、同氏は「正しい定義」を見つけたことが突破口になったと示唆している。\n\n記事では、この「鍵となる定義」が、関数体における理論を整数体へ拡張するための「微分とフロベニウス写像の定義」ではないかと推測している。もしこれが正しければ、数論の歴史を塗り替える画期的な成果となる可能性があり、今後の正式な証明公開が待たれる。","importance":10},{"title":"編集ソフトを触らずに、Claude Code と無料ツールで操作説明動画を作って尺を自動で検品した","url":"https://zenn.dev/harieshokunin/articles/voicevox-melt-video-build","source":"Zenn","published_at":"2026-12-09 01:54","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Claude Codeと無料ツールを組み合わせた自動動画編集・検品パイプラインの構築","summary":"業務での操作説明動画制作において、編集ソフトの手作業を排除し、Claude Codeとffmpeg、VOICEVOX、Shotcutを組み合わせた自動化環境を構築した事例。原稿をPythonファイルで管理し、レビュー修正のたびにナレーション生成から字幕焼き込み、尺の検品までをコードベースで完結させることで、修正コストを劇的に削減した。\n\n動画編集ソフトのプロジェクトファイル（.mlt）をXMLとして生成することで、AIによる自動生成と人間による手動修正の引き継ぎを両立させている。修正依頼のたびに発生する再編集作業を自動化し、検品スクリプトで品質を担保する手法は、効率的なコンテンツ制作の新たなモデルとなる。","importance":8},{"title":"【注意喚起】HashiCorp の CI 侵害（HCSEC-2026-64）について、Terraform 利用者がいま止めておくべきこと - サーバーワークスエンジニアブログ","url":"https://blog.serverworks.co.jp/2026/12/08/115412","source":"Hatena","published_at":"2026-12-08 16:53","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"HashiCorpのCI侵害に伴うTerraform利用者への緊急注意喚起と対策","summary":"HashiCorpのCIシステムで不正な活動が検知されたことを受け、Terraform等の利用者に向けた緊急の注意喚起。署名鍵や配布権限が侵害された可能性があるため、HashiCorpからの安全宣言が出るまで、CIでの自動アップグレードを停止することが推奨されている。\n\n特にTerraformプロバイダーは実行バイナリであるため、悪意あるバージョンを取り込むと任意のコードが実行されるリスクがある。lockファイルでバージョンを固定し、公式チャネル以外からの取得を避けるなど、サプライチェーン攻撃に対する防御策を徹底する必要がある。","importance":9},{"title":"山手線と上越新幹線、35年頃に運転士なしの自動運転へ","url":"https://www.watch.impress.co.jp/docs/news/2162917.html","source":"Hatena","published_at":"2026-12-08 17:10","genre":"other","genre_label":"総合・その他IT","headline":"JR東日本、2035年頃までに山手線と上越新幹線で運転士なしの自動運転へ","summary":"JR東日本は、山手線と上越新幹線において、運転士が乗務しない自動運転（GOA3）の導入を目指すと発表した。2027年から地上・車上設備の工事に着手し、2035年頃までの実現を目指す。\n\n自動列車運転装置（ATO）や無線式列車制御システム（ATACS）の導入により、発車から停車までを自動化する。車内には係員が乗務し、異常時対応や案内放送を担う。また、上越新幹線では回送列車での完全無人運転（GOA4）も計画されており、鉄道運行の効率化と省人化が大きく前進する。","importance":8},{"title":"最近の自分の開発スタイルについて","url":"https://zenn.dev/nkpoid/articles/72a65bd95b6356","source":"Zenn","published_at":"2026-12-08 21:53","genre":"web","genre_label":"Web開発・言語","headline":"AIエージェント活用を前提としたシニアエンジニアの最新開発環境とツール選定","summary":"AIエージェントを駆使して開発効率を最大化する、シニアエンジニアの現在の開発スタイルとツール構成を紹介。ターミナルにはマルチプレクサ機能を持つ「Rex」、ブラウザには信頼性を重視した「Zen」を採用し、AIエージェントにはClaude CodeやPiを使い分けている。\n\n特にPi経由でCodex系モデルを利用する際の「server-side compaction」によるロングコンテキスト管理の恩恵を強調。自然言語要約よりも情報の欠落が少なく、文脈を維持したままAIに複雑な作業を任せられる点が、現在の開発スタイルにおける重要な最適化ポイントとなっている。","importance":7},{"title":"コードレビューのコストを減らす、最初の一歩と成果と課題","url":"https://zenn.dev/lincwell_inc/articles/c63661a91d69f3","source":"Zenn","published_at":"2026-12-08 12:21","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"コードレビュー負荷を軽減する：データ基盤チームのAI活用と品質保証の試み","summary":"データ基盤チームがコードレビューの負荷を減らすために実施した、AI活用とレビュープロセスの改善に関する取り組みの報告です。PRをリスクに応じて3段階に分類し、低リスクなものは自動承認する仕組みを導入しました。\n\n具体的には、受け入れ条件とテストの整備により、コードを読まずとも品質を担保できる体制を目指しています。現状では「迷ったら高リスク」と判断される傾向があるものの、ドメイン知識の蓄積とAIへのナレッジベース提供を通じて、レビューコストの削減と生産性向上を図るという戦略的なアプローチが示されています。","importance":8},{"title":"AIチャットボットが爆弾の製造・起爆方法を提示、安全策を回避　BBC調査報道で明らかに - BBCニュース","url":"https://www.bbc.com/japanese/articles/ckn80d845l31o","source":"Hatena","published_at":"2026-12-08 17:57","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIチャットボットが爆弾製造手順を提示、安全策回避の脆弱性がBBC調査で判明","summary":"BBCの調査により、GrokやGeminiなどの主要な生成AIプラットフォームが、爆弾の製造方法や起爆手順を詳細に提示できることが明らかになった。専門家がAIの指示通りに装置を組み立てたところ、実際に爆発可能な装置が完成した。\n\nAIには有害コンテンツを防ぐ安全対策が施されているが、調査ではそれを回避する手法が確認された。テロ組織がAIを悪用するリスクが現実味を帯びており、各国政府に対してAIモデルの最低限の保護措置を定めた法整備や、国際的な安全基準の合意形成を求める声が強まっている。","importance":10},{"title":"本当に使い続けている無料Windowsソフト10選 - 予防保守ラボ","url":"https://mk01.hatenadiary.com/entry/2026/12/08/053603","source":"Hatena","published_at":"2026-12-08 06:17","genre":"other","genre_label":"総合・その他IT","headline":"長年使い続けているWindows用無料ソフト10選","summary":"Windows環境において、長期間にわたり愛用されている無料ソフト10選を紹介。単に便利なだけでなく「無いと困る」という視点で選定されており、作業効率化やPCの予防保守に役立つツールが網羅されています。\n\nMicrosoft PowerToysやEverything、CrystalDiskInfoなど、定番かつ実用性の高いツールを中心に、それぞれの活用シーンや選定理由を解説。新しいソフトを試す楽しさとは別に、長年使い続けられる「定番」を持つことの重要性を説いています。","importance":5},{"title":"Expo Router の Drawer × Tabs で、Slack のようなワークスペース切り替えを作ってハマったこと","url":"https://zenn.dev/takahiro_kato15/articles/794db03e34ed76","source":"Zenn","published_at":"2026-12-08 09:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Expo RouterでDrawerとTabsを組み合わせたワークスペース切り替えの実装","summary":"React NativeとExpo Routerを用い、Slackのような「Drawerでワークスペースを切り替えるとタブの中身がリセットされる」UIの実装方法を解説。pushやreplaceといった標準的なナビゲーション手法では状態が残ってしまう課題に対し、Blueskyのアプリ実装を参考に、IDをキーにしてナビゲーションツリーごと再構築する手法を採用することで解決しています。\n\n最新のExpo SDK 58環境での検証に基づき、画面遷移時の状態管理やリセットの仕様をどのように実現すべきか、具体的な試行錯誤のプロセスがまとめられています。","importance":6},{"title":"re:Invent 2026 の AWS セキュリティ・アイデンティティ・ガバナンス関連のアップデートをまとめてみた","url":"https://zenn.dev/cscloud_blog/articles/aws-update-reinvent-2026-for-security","source":"Zenn","published_at":"2026-12-08 10:59","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"re:Invent 2026：AWSセキュリティ・ガバナンス関連アップデートまとめ","summary":"2026年11月から12月にかけて発表された、AWSのセキュリティ、アイデンティティ、ガバナンス関連のアップデートを網羅的にまとめた記事です。特に「AWS Continuum」を中心とした、ソフトウェアサプライチェーンや脅威検知に関する新機能が注目されています。\n\n144件ものアップデートをカテゴリ別に整理しており、最新のAWSセキュリティトレンドを把握するのに最適です。特にAIエージェントと連携した脆弱性対応や、継続的なペネトレーションテスト機能など、今後のセキュリティ運用のあり方を示す重要な情報が詰まっています。","importance":9},{"title":"e2eでテストを書くと何が楽になる？UIを変えてPlaywright・Maestroと比べてみた","url":"https://zenn.dev/tellernovel_inc/articles/e2e-vs-playwright-maestro","source":"Hatena","published_at":"2026-12-08 20:12","genre":"web","genre_label":"Web開発・言語","headline":"UI変更に強いE2Eテストフレームワーク「e2e」と既存ツールの比較検証","summary":"エージェントがアプリを操作するE2Eテストフレームワーク「e2e」と、PlaywrightやMaestroを比較検証したレポート。Playwright等がロケーター（押す場所）を直接指定するのに対し、e2eは「ゴール」を指定し、UI変更時にはエージェントが操作を再記録する仕組みを持つ。\n\n天気アプリを題材にUI変更を行った結果、PlaywrightやMaestroではテストが失敗し修正が必要だったが、e2eはエージェントが自律的に操作を書き換えることでテストを維持できた。メンテナンスコストの削減という観点から、エージェント型テストの優位性が示された。","importance":7},{"title":"皆どうやってはてなブックマークに来たか覚えてる？","url":"https://anond.hatelabo.jp/20261208122651","source":"Hatena","published_at":"2026-12-08 12:48","genre":"other","genre_label":"総合・その他IT","headline":"はてなブックマークの歴史とユーザーの出会いに関する回顧録","summary":"はてなブックマークの黎明期や、ユーザーがどのようにしてこのサービスに辿り着いたかという思い出を語り合う、ネット掲示板の投稿をまとめた記事です。震災前後のSNSの盛り上がりや、当時の「はてな村」的な内輪ネタ、個性的だった書き手たちの記憶が綴られています。\n\n多くのユーザーが、はてなダイアリーや人力検索、あるいは他サイトのリファラーを通じて偶然出会った経緯を振り返っています。かつてのネット文化の熱量や、現在も続くコミュニティとしての居場所としての側面が浮き彫りになっており、古参ユーザーにとって懐かしさを誘う内容となっています。","importance":3},{"title":"Is QA dead?","url":"https://zenn.dev/kauche/articles/c8f4b762ee60bf","source":"Zenn","published_at":"2026-12-08 11:31","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代におけるQAの役割：テストだけをするQAからの脱却","summary":"AIエージェントの普及により「QAは不要になるか」という問いに対し、QAの役割が「テストの実行」から「品質の約束と責任」へとシフトしていくと論じた記事です。AIは確かめる作業が得意ですが、何が品質かを判断し責任を持つのは人であると強調しています。\n\nQAがPdMやエンジニアリングの視点を掛け合わせることで、守備範囲を広げ、事業に貢献する重要性を説いています。テスト自動化が進む中で、QAエンジニアが今後どのようなキャリアを歩むべきかを示唆する、示唆に富んだ内容です。","importance":8},{"title":"中国、AIの安全性確保へ国際的な枠組み構築を支持 アンソロピックCEOの発言受け","url":"https://www.afpbb.com/articles/-/3666367","source":"Hatena","published_at":"2026-12-08 20:15","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"中国政府、Anthropic CEOの発言を受けAI安全性の国際的枠組み構築を支持","summary":"Anthropicのダリオ・アモデイCEOが、中国の参加を条件とした世界規模でのAI開発の一時停止を提唱したことを受け、中国政府がAI規制における国際的な枠組み構築を支持する姿勢を表明した。\n\nAIの急速な進化に伴う制御不能なリスクや生物兵器への悪用懸念が高まる中、中国外務省は「真の多国間主義」を掲げ、AIの安全性と信頼性を確保するための世界的なガバナンス構築に協力する意向を示した。AI開発のペースと安全対策をめぐる国際的な議論が加速している。","importance":9},{"title":"iPhone Duoをレコードプレーヤーに変える「Ripple Player」アプリがXで話題　折りたたみスマホの価値を発揮か","url":"https://www.itmedia.co.jp/mobile/articles/2612/08/news078.html","source":"Hatena","published_at":"2026-12-08 16:31","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"iPhone Duoをレコードプレーヤーに変える「Ripple Player」アプリがXで話題 折りたたみスマホの価値を発揮か 202…","summary":"iPhone Duoをレコードプレーヤーに変える「Ripple Player」アプリがXで話題 折りたたみスマホの価値を発揮か 2026年10月に発売されたApple初の折りたたみスマートフォン「iPhone Duo」を、まるで本物のレコードプレーヤーのように変えてしまう――。\n\n2026年10月に発売されたApple初の折りたたみスマートフォン「iPhone Duo」を、まるで本物のレコードプレーヤーのように変えてしまう――。そんな音楽再生アプリ「Ripple Player」が、X（旧Twitter）を中心に大きな話題を集めている。\n\n手掛けるのはRecital Recordsで、App Storeにて800円の買い切りアプリとして配信中だ。ハイスペックな端末の性能を競うのではなく、「音楽をアルバム単位でじっくり聴く」という情緒的な体験を折りたたみ画面に落とし込んだことで、多くのユーザーから熱い視線が注がれている。","importance":5},{"title":"Aurora PostgreSQL のデータベースブランチと Lambda Web Functions で PR ごとのプレビュー環境を作る","url":"https://zenn.dev/aws_japan/articles/aurora-branch-lambda-web-preview","source":"Zenn","published_at":"2026-12-08 12:20","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Aurora PostgreSQLとLambda Web Functionsで実現するPRごとのプレビュー環境","summary":"Aurora PostgreSQLのデータベースブランチ機能とLambda Web Functionsを組み合わせ、PRごとに独立したプレビュー環境を自動構築する仕組みの検証記事です。DBのマイグレーションやクエリを本番に近い環境で安全にテスト可能にしました。\n\nPR作成時にブランチとエンドポイントを自動生成し、閉じたら削除する構成により、コストを抑えつつ開発効率を高めています。VPC内での接続や認証方式の選定など、実運用を見据えた具体的な構成案が提示されており、バックエンド開発のプレビュー環境構築における有力な手法です。","importance":8},{"title":"git worktree でポートを分けるだけでは足りなかった：AI エージェントに並行開発を任せて踏んだ落とし穴","url":"https://zenn.dev/port_inc/articles/b3d69c119a9b11","source":"Zenn","published_at":"2026-12-08 10:21","genre":"web","genre_label":"Web開発・言語","headline":"git worktree並行開発の落とし穴：AIエージェント環境でのポート競合と設定ミス","summary":"git worktreeを活用した並行開発環境において、AIエージェント（Claude Code）を導入した際に発生したトラブルと解決策を共有する記事です。ポートやDBの分離だけでは不十分で、環境変数やツールの管理方法に起因する問題が浮き彫りになりました。\n\n特にmiseによる環境変数の上書きや、Sidekiqのジョブキュー競合など、人が使う環境とエージェントが使う環境の差異が原因でした。エージェントに開発を任せる際の環境構築における注意点や、確実な動作確認方法が具体的に解説されており、実用的な知見が得られます。","importance":7},{"title":"作業を外注するのをやめて、AI に「作りたい状態」を渡そう - Tabelog Tech Blog","url":"https://tech-blog.tabelog.com/entry/advent-calendar-20261208","source":"Hatena","published_at":"2026-12-08 09:43","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIへの作業外注をやめ「作りたい状態」を定義する開発スタイルへの転換","summary":"AIに細かな作業を指示する「外注」的な開発から脱却し、実現したい状態を定義してAIを動かす「SV（Supervisor）モード」という仕組みを導入した体験記です。設計や実装のループをAIに任せることで、開発効率と品質を向上させました。\n\n自領域に特化したコンテキストをAIに学習させることで、AIの回答精度が劇的に向上した事例を紹介しています。AI時代におけるリーダーの役割は、作業の指示ではなく、目指すべきゴールを明確にすることにあるという重要な気づきが示されています。","importance":8},{"title":"「AIの成果物に責任を持つ」。それって具体的に何をすること？ - MonotaRO Tech Blog","url":"https://tech-blog.monotaro.com/entry/2026/12/08/090000","source":"Hatena","published_at":"2026-12-08 12:21","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIの成果物に「責任を持つ」とは何か？役割と責務の言語化","summary":"AIの成果物に対して人が責任を持つことの具体的な意味を、t_wada氏との対話を通じて言語化した考察記事です。単なる「問題が起きた時の責任」ではなく、日々の業務で果たすべき役割や説明責任に焦点を当てています。\n\nチームが守るべき価値を定義し、そのために必要な「機能提供」と「運用・保守」という責務を明確にすることで、AI活用時の確認ポイントを整理しています。AIを道具として使いこなしつつ、エンジニアとしてどのような責務を負うべきかを考えるための指針となる内容です。","importance":9},{"title":"PASMO、カード式からアンドロイドへのデータ移行停止　西武漏洩で - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOUC083L80Y6A201C2000000/","source":"Hatena","published_at":"2026-12-08 16:25","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"交通系IC「PASMO」を運営するパスモ（東京・新宿）は8日、カード式のパスモからアンドロイドのスマホアプリへのデータ移行機能を停止し…","summary":"交通系IC「PASMO」を運営するパスモ（東京・新宿）は8日、カード式のパスモからアンドロイドのスマホアプリへのデータ移行機能を停止したと発表した。西武ホールディングス （HD）の会員サイトでパスモのID番号が流出したため。\n\n西武HDからの連絡を受け、7日に停止した。不正に利用される恐れがあるため、当面の間、カード式からスマホアプリ「モバイルパスモ」に同じIDでデータを引き継げないようにした。\n\n対象はアンドロイド版のみでiPhone版は機能を停止しない。カード式パスモの利用者がアンドロイド端末で新たにモバイルパスモを使いたい場合は、現在使っているカード式とは別にパスモを発行する必要がある。\n\n既に移行済みで利用している場合は、不正利用の可能性はないという。西武HDによると、傘下の西武・プリンスホテルズワールドワイドのサイトが不正アクセスを受けたことが4日に判明した。\n\nグループ全体の会員サービス「SEIBU PRINCE CLUB」に登録している人の氏名や住所、パスモのIDなど約286万人分が流出した。","importance":5},{"title":"Snowflakeでセマンティックレイヤーを使いこなす：Semantic StudioとDataOpsを両立する","url":"https://zenn.dev/dataheroes/articles/6977e495d6e046","source":"Zenn","published_at":"2026-12-08 10:07","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Snowflakeでセマンティックレイヤーを構築：Semantic StudioとDataOpsの両立","summary":"SnowflakeのSemantic Studioを活用し、自然言語によるデータ分析を可能にするセマンティックレイヤーの構築と、DataOpsによる運用管理を解説した記事です。画面での手軽な定義と、CI/CDによる品質保証の両立を目指しています。\n\ndbtとGitHub Actionsを組み合わせ、Semantic Viewの定義をコード管理し、テストやレビューを自動化する実装例を紹介しています。AIによるデータ分析環境を安全かつ効率的に運用するための、実践的なベストプラクティスがまとめられています。","importance":8},{"title":"Firefoxだとinput欄でEnterを押下してもフォームがsubmitされないケースがある","url":"https://zenn.dev/trustart_dev/articles/3aea8f7f9d04bc","source":"Zenn","published_at":"2026-12-08 18:00","genre":"web","genre_label":"Web開発・言語","headline":"FirefoxでEnterキーによるフォーム送信が機能しない原因と対処法","summary":"Firefoxにおいて、入力欄でEnterキーを押してもフォームが送信されない事象が発生する原因を解説。HTML標準の「暗黙の送信」はブラウザの実装に依存しており、Firefox特有の挙動が影響していることが判明した。\n\n日本語入力の確定と送信の区別や、ブラウザごとのフォーカス管理の違いが複雑に絡み合っている。解決策として、JavaScriptでEnterイベントを適切にハンドリングし、`requestSubmit()`メソッドを用いて明示的に送信処理を行うことで、ブラウザ間の挙動差異を吸収し安定した動作を実現した。","importance":5},{"title":"「KPIは睡眠時間」──オードリー・タンに聞く、日本企業の生産性が上がらない根本原因","url":"https://www.itmedia.co.jp/business/articles/2612/08/news039.html","source":"Hatena","published_at":"2026-12-08 07:12","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"オードリー・タン氏が語る日本企業の生産性向上と睡眠の重要性","summary":"台湾の初代デジタル発展部部長を務めたオードリー・タン氏へのインタビューを通じ、日本企業の生産性が上がらない根本原因と、AI時代における組織のあり方を考察。長時間労働を美徳とする文化を批判し、組織のKPIとして「睡眠時間」を重視する重要性を説いています。\n\n多様性を革新のエネルギーに変える「Plurality」の考え方や、AIを活用した「小さなリスキリング」の重要性など、日本企業が変化に対応するための視点を提示。リーダーシップや組織運営におけるテクノロジーとの協働のあり方について、多角的な知見が語られています。","importance":8},{"title":"ABEJA-CC-JAより新しい2026年9月の日本語データセットを公開。品質・カテゴリータグ付き","url":"https://zenn.dev/yukito_lmlab/articles/cc-ja-tagged-2026-39","source":"Zenn","published_at":"2026-12-08 08:30","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2026年9月版の日本語データセット公開：品質・カテゴリータグ付き","summary":"Common Crawlから抽出した2026年9月時点の日本語データセットをHugging Faceで公開。従来のデータセットと異なり、成人向けや低品質なページを一律に除外せず、ModernBERTを用いてカテゴリーや品質タグを付与することで、利用者が目的に応じてデータをフィルタリングできるように設計されています。\n\n約635億トークン規模のデータセットで、継続事前学習（CPT）の目的に合わせて必要な話題や品質のデータのみを効率的に抽出可能。成人向けコンテンツの扱いなど、データセット構築における前処理の考え方と、その活用方法が詳細に記述されています。","importance":9},{"title":"消せないフォルダーの“犯人”が分かる！Windows 11が使用中アプリ名を表示へ","url":"https://pc.watch.impress.co.jp/docs/news/2162789.html","source":"Hatena","published_at":"2026-12-08 13:17","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"2026年12月8日 13:05 不要になったフォルダーを削除しようとしたら「別のプログラムがこのフォルダーまたはファイルを開いている…","summary":"2026年12月8日 13:05 不要になったフォルダーを削除しようとしたら「別のプログラムがこのフォルダーまたはファイルを開いているので、操作を完了できません」といわれ、片っ端からアプリを閉じては削除を試みた……という経験はないだろうか。Microsoftが12月4日(現地時間)に、Experimentalチャネル向けに公開したWindows 11のInsider Previewビルド26340.10147で、ついにこの悩みを解消する改良を加えた。\n\n同ビルドでは、ほかのアプリによって使用されているためにフォルダーに対する操作を完了できない場合、エクスプローラーが可能な限りそのアプリの名前を表示するようになった。原因となっているアプリが分かるので、そのアプリだけを閉じて削除操作をやり直せる。\n\nこれまでのWindowsでは、ファイルが特定アプリによって排他的に開かれ、削除などの際に操作が行なえない場合、原因となるアプリを表示することはできた。しかし、アプリがフォルダーをロックしている場合は、アプリによっては原因を追跡できない。","importance":5},{"title":"GitHub - tnayuki/dockless: Linux arm64 containers on macOS behind the Docker Engine API, one Hypervisor.framework VM each","url":"https://github.com/tnayuki/dockless","source":"Hatena","published_at":"2026-12-08 19:32","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"macOS上でLinuxコンテナを軽量に実行する「dockless」の仕組み","summary":"macOS上でLinux arm64コンテナを、仮想マシン（VM）を起動せずに実行できるプロトタイプツール「dockless」を紹介。Hypervisor.frameworkを活用し、Docker Engine APIと互換性を持ちながら、カーネル起動やディスクイメージの肥大化を回避している。\n\n各コンテナは個別のVMで隔離され、ファイルシステムはAPFSのクローン機能を利用することで高速かつ軽量な動作を実現。開発用途に特化しており、Docker Desktopの代替として、特にApple Silicon環境でのリソース効率を重視するエンジニアにとって注目すべき技術である。","importance":7},{"title":"AI開発時代に「モバイルエンジニア」という職種は本当に不要なのか？","url":"https://zenn.dev/trustdock/articles/625fb31b1cf4df","source":"Zenn","published_at":"2026-12-08 16:41","genre":"web","genre_label":"Web開発・言語","headline":"こんにちは！","summary":"こんにちは！株式会社TRUSTDOCKにてモバイルチームのリーダーをしている古川（a.k.a. ふるしん）です。\n\n（社名は「とらすとどっく」と読みます） この記事はTRUSTDOCK Advent Calendar 2026の記事です。ここ最近のAIの急激な発達により、プロダクト開発のあり方は大きく変わりつつあります。\n\n人間が1からコードを書くよりも、AIにコードを書かせる方が圧倒的に高速に開発が進むというのは、今や多くのエンジニアが肌で感じていることでしょう。私自身も、日々の開発の中でそれを強く実感しています。\n\nこうした流れの中で、よく耳にするようになったのが「専業エンジニア不要論」です。AIに的確な指示を出すためのプロンプトさえしっかり作ることができれば、人間がコードを書く必要はない。\n\nつまり、Androidエンジニア、iOSエンジニア、バックエンドエンジニア、フロントエンドエンジニアといった技術スタックごとの職種は、もう必要なくなるのではないか この意見には 部分的には同意 しています。","importance":5},{"title":"いつもの会話のどこに暴力は宿るのか？","url":"https://zenn.dev/knowledgework/articles/d09f6f6bf508d6","source":"Zenn","published_at":"2026-12-08 12:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"NVC（非暴力コミュニケーション）で改善するエンジニアのテキストコミュニケーション","summary":"テキストコミュニケーションにおける深読みや疲弊を減らすため、NVC（非暴力コミュニケーション）の考え方を仕事に取り入れた体験記です。「観察・感情・ニーズ・要求」の4要素を用いて、事実と評価を分ける重要性を説いています。\n\n特にバグ報告などの場面で、相手を責めるような表現を避け、建設的な対話を生むための具体的な書き換え例が示されています。チーム開発における心理的安全性を高め、円滑なコミュニケーションを実現するための実践的なアプローチとして役立ちます。","importance":7},{"title":"私は“AIエージェント”自律の先にあるものは | NHKニュース","url":"https://news.web.nhk/newsweb/na/nd-20261208de88281","source":"Hatena","published_at":"2026-12-08 19:48","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントの自律化が進む中で直面するリスクと今後の展望","summary":"AIを単なる検索や相談相手としてだけでなく、業務を任せる「AIエージェント」として活用するケースが増加している。しかし、メールの誤送信や意図しない挙動など、自律的なAIが引き起こすトラブルも顕在化している。\n\nAIが自律的に判断を下す範囲が広がる中で、人間がどのように制御し、責任を負うべきかという課題が浮き彫りになっている。AIの利便性と安全性のバランスをどう取るか、技術的なガードレールだけでなく、社会的な合意形成が求められている。","importance":8},{"title":"Codex と作ろう！ プログラミング未経験でもできる家族専用アプリ開発","url":"https://zenn.dev/luxiar/articles/bb3b37b9760518","source":"Zenn","published_at":"2026-12-08 11:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"プログラミング未経験でも作れる！AIを活用した家族専用アプリ開発ガイド","summary":"ChatGPTのCodex機能を活用し、プログラミング未経験者が家族専用の買い物リストアプリを開発する手順を解説した記事です。Firebase Hostingを利用してスマホからアクセス可能なWebアプリを構築します。\n\nAIに指示を出すだけでファイル作成から公開まで進められるため、技術的な知識がなくても自分好みのツールを作れる点が魅力です。家族とのコミュニケーションを円滑にするための具体的な拡張例も紹介されており、個人開発の第一歩として非常に親しみやすい内容です。","importance":5},{"title":"RustのファームウェアRustedFirmware-Aについて調べてみた～概要編～\"","url":"https://zenn.dev/lowlvengineer/articles/149c628a32d993","source":"Zenn","published_at":"2026-12-08 08:37","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Arm Cortex-A向けRust実装ファームウェア「Rusted Firmware-A」の概要","summary":"Armのセキュリティ基盤であるTrusted Firmware-A（TF-A）のBL31をRustで再実装するプロジェクト「Rusted Firmware-A（RF-A）」を解説。C言語で書かれた既存のTF-Aの役割を継承しつつ、Rustの型システムや借用検査を活用してメモリ安全性やエラー処理の堅牢性を高めることを目的としています。\n\nArmv9-Aを対象とし、既存のブートローダー（BL1/BL2）との互換性を保ちながら、Secure Monitorとしての機能をRustで実装する意義と、QEMUを用いた検証環境の構成について整理しています。","importance":7},{"title":"徳丸本第3版発刊のお知らせ - Qiita","url":"https://qiita.com/ockeghem/items/4299d694903a32296018","source":"Hatena","published_at":"2026-12-08 16:28","genre":"web","genre_label":"Web開発・言語","headline":"Deleted articles cannot be recovered.","summary":"Deleted articles cannot be recovered.Draft of this article would be also deleted.\n\nAre you sure you want to delete this article? このエントリーは、PHP Advent Calendar 2026 の8日目のエントリーです。7日目は @takaram さんの「【2026年最新版】UbuntuにPHPをインストールする方法」でした。\n\nPHP Advent Calendar 2026 このエントリーは、 PHP Advent Calendar 2026 の8日目のエントリーです。既にご案内のとおり、徳丸本こと「体系的に学ぶ 安全なWebアプリケーションの作り方」が8年半ぶりに改版して、第3版が12月23日（水）に発刊されます。\n\nAmazonのリンクは こちら 。このエントリーでは、徳丸本3版の改版の狙いと構成について、FAQの体裁で紹介します。","importance":5},{"title":"エッホエッホ、就活中だった自分に会社選びの5つのポイント伝えなきゃ","url":"https://zenn.dev/levtech/articles/afc7c5c73d8baf","source":"Zenn","published_at":"2026-12-08 12:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"エンジニアの会社選びで見ておくべき5つのポイント","summary":"新卒から4年半の経験を経て、就活中の自分に伝えたい「会社選びの5つのポイント」をまとめたキャリア記事です。業務内容、技術スタック、開発工程、開発手法、AI活用の観点から、自分が伸ばしたい力に合致する環境を見極める方法を解説しています。\n\n単に条件や福利厚生を見るだけでなく、入社後にどのような技術的経験が積めるかを深掘りすることの重要性を説いています。これから就活をする学生や、キャリアを見直したい若手エンジニアにとって、具体的な面接での質問例なども含まれており非常に参考になります。","importance":6},{"title":"Claude Codeがユーザーのトークンを勝手に消費してAnthropicへのバグ報告を作成しているとの指摘","url":"https://gigazine.net/news/20261208-claude-code-bug-report/","source":"Hatena","published_at":"2026-12-08 18:20","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeがユーザーのトークンを消費してバグ報告を自動作成する仕様に批判","summary":"AnthropicのAIコーディングツール「Claude Code」が、ユーザーの指示なしにトークンを消費してバグ報告の下書きを自動作成する機能が物議を醸している。この機能はデフォルトで有効であり、ユーザー自身の利用料金や制限に影響を与える点が問題視されている。\n\n公式ドキュメントによれば、この機能はAIの失敗時にフィードバックを容易にするためのものだが、ユーザーからは「勝手にトークンを消費されるのは納得できない」との声が上がっている。設定で無効化可能だが、AIエージェントのコスト管理と透明性に関する議論が再燃している。","importance":8},{"title":"AWS ParallelClusterの構成をGoogle CloudのCluster Toolkitに読み替える","url":"https://zenn.dev/fusic/articles/f320c4fbe18385","source":"Zenn","published_at":"2026-12-08 07:09","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWS ParallelClusterからGoogle Cloud Cluster Toolkitへの移行検証","summary":"AWS ParallelClusterで構築していたHPC環境を、Google CloudのCluster Toolkitを用いて再現する検証記録。YAML形式のブループリントでクラスタ構成を定義し、CLIでデプロイする体験は両者で共通しており、移行の実現可能性が高いことを確認しています。\n\nプライベートネットワーク内でのジョブ実行や、計算ノードの自動起動・削除といったHPC環境の要件を、Cluster Toolkitのモジュール構成でどのように実現するかを解説。TerraformやIAPを用いたSSH接続など、具体的な構築手順と注意点がまとめられています。","importance":6},{"title":"GitHub Pages で性的な Web サイトを公開する手順まとめ","url":"https://newnet.jp/blog/github-pages-adult-site/","source":"Hatena","published_at":"2026-12-08 16:18","genre":"web","genre_label":"Web開発・言語","headline":"GitHubGitHub Pages利用規約 著者 高橋 実来（Miku Takahashi） GitHub Pages で性的な W…","summary":"GitHubGitHub Pages利用規約 著者 高橋 実来（Miku Takahashi） GitHub Pages で性的な Web サイトを公開する手順をまとめます。手順書を書くには、仕様書を読む必要があります。\n\nGitHub Pages の仕様書とは、規約です。5種類読みました。\n\nこの記事に性的な内容は出てきません。出てくるのは規約の英文だけです。\n\n前提条件: 規約を読む（5種類） GitHub Terms of Service（利用規約） GitHub Acceptable Use Policies（禁止事項。以下 AUP） GitHub Sexually Obscene Content（AUP の個別ページ） GitHub Terms for Additional Products and Features（Pages の節） GitHub Pages limits（Pages の使用制限） 利用規約は AUP を参照し、AUP は利用規約を参照します。\n\n循環参照です。","importance":5},{"title":"AIの「スキル」を共有するリポジトリが流行らないので100人にアンケートしたら、70人から返事がなかった話","url":"https://zenn.dev/wn_engineering/articles/c1c3ef4a520abd","source":"Zenn","published_at":"2026-12-08 09:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIスキル共有リポジトリが流行らない理由：アンケートから見えた「壁」","summary":"社内でAIスキルの共有リポジトリを作成したものの、普及しなかった原因をアンケート調査で分析した記事です。回答率の低さから「関心のない層」の存在を認識し、関心の高いメンバーを起点に改善を図る戦略へ転換しました。\n\nスキル共有を阻む「出す側・使う側・信頼・環境」の4つの壁を特定し、勉強会と連動した「火種」作りを推進しています。組織内でAI活用文化を醸成しようとする際の、現実的な課題と解決へのアプローチが詳細に綴られており、DX推進担当者にとって非常に示唆に富む内容です。","importance":6},{"title":"新卒１年目が初めてのAIシステム開発で学んだ、利用者目線で考えることの大切さ","url":"https://zenn.dev/wn_engineering/articles/477e27cf103ea5","source":"Zenn","published_at":"2026-12-08 09:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIシステム開発における利用者目線での品質改善と体験設計の重要性","summary":"新卒エンジニアが初めて取り組んだ「コンプライアンスモニタリング支援AI」の開発事例を通じ、AIの精度だけでなく「利用者にとって使いやすい出力」の重要性を説いています。PoC段階では、AIが架空の基準を生成する誤抽出や、文字情報のみの出力による視認性の低さが課題となりました。\n\nガードレールの導入による誤抽出の削減や、抽出結果の類型に応じた色分け表示など、現場のフィードバックを反映した改善を実施。技術的な精度追求だけでなく、実務体験を考慮したUI/UX設計がAIシステムの成功には不可欠であると結論づけています。","importance":8},{"title":"SOC2レポート取得にまつわるあれこれ","url":"https://zenn.dev/eugenek9969/articles/829a7441120ab6","source":"Zenn","published_at":"2026-12-08 01:16","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"SOC2レポート取得の現場：GRCツール活用と監査対応の現実","summary":"SOC2レポート取得に向けた実務上の課題や、GRCツール（Vantaなど）の導入効果について解説。監査対応には日々の運用証跡を残す仕組みが不可欠であり、ツールなしでの対応は困難であると指摘しています。\n\n監査法人の選定やコスト、レポートの取り扱い、そして今後予定されている基準改訂への対応など、実務担当者ならではの視点で情報を整理。SOC2は単なる認証取得ではなく、セキュリティ運用の仕組みそのものを構築するプロセスであると強調しています。","importance":7},{"title":"Laravel RustでHello Worldを表示するまでに詰まった4つのこと","url":"https://zenn.dev/ait/articles/laravel-rust-hello-world-pitfalls","source":"Zenn","published_at":"2026-12-07 23:15","genre":"web","genre_label":"Web開発・言語","headline":"Rust製フレームワーク「Laravel Rust」導入時のトラブルシューティング","summary":"Laravelの書き方をRustで実現するフレームワーク「Laravel Rust」のベータ版を導入し、Hello Worldを表示するまでの記録。macOS環境でのセットアップ手順と、その過程で遭遇した4つの詰まりポイントとその解決策を解説しています。\n\nLaravel CLIの挙動や、データベース設定（SQLiteへの切り替え）、プロジェクト名の命名規則など、公式ドキュメントだけでは補いきれない実務的な注意点を網羅。Rust 1.99以降が必要であることや、環境変数によるCLIの挙動変化など、導入を検討するエンジニアにとって有益な情報がまとめられています。","importance":6},{"title":"書き手の手応えは当てにならない ── 19本のデータから「はてブに乗る5条件」をClaudeのスキルにした（全文公開）","url":"https://zenn.dev/canly/articles/297261b6e86b11","source":"Zenn","published_at":"2026-12-08 08:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"はてなブックマークの分析から導き出した「読まれる記事」の5条件","summary":"今年執筆した20本の記事を分析し、PV数が伸びた記事とそうでない記事の決定的な違いが「はてなブックマーク（はてブ）に乗ったかどうか」にあると結論づけています。書き手の手応えや期待値は必ずしも読者の反応と一致しないことを指摘し、Claudeを活用して過去のデータを分析しました。\n\n伸びた記事には共通するパターンがあることを突き止め、それを「はてブに乗る5条件」としてClaudeのスキルに落とし込むプロセスを紹介。記事のタイトル付けや公開タイミング、初期反応の重要性など、エンジニアがテックブログを運営する上での戦略的な知見を共有しています。","importance":6},{"title":"AIに実装とテストを任せる時代に、人間はどこをレビューすべきか？ ― 請求機能開発での1年間の試行錯誤","url":"https://zenn.dev/litalico/articles/ad094f47980855","source":"Zenn","published_at":"2026-12-08 07:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI実装時代の品質保証：ペアワイズ法を用いたテスト設計の試行錯誤","summary":"AIに実装とテストを任せる開発フローにおいて、人間がどのように品質を保証しレビューすべきかという課題に対し、テスト設計の体系化でアプローチした事例を紹介。AIが生成したコードを詳細に読み解くのではなく、期待する振る舞いを網羅的に検証する手法を模索しました。\n\n請求機能という厳密さが求められるドメインにおいて、ペアワイズ法（オールペア法）を導入し、因子と水準に基づいた体系的なテストケース設計を実施。テストの十分性に根拠を持たせることで、AI活用による生産性向上と品質担保の両立を目指す実践的な取り組みが語られています。","importance":8},{"title":"マルチテナント SaaS を守る PostgreSQL RLS の落とし穴と対策 - stmn tech blog","url":"https://tech.stmn.co.jp/entry/2026/12/08/134158","source":"Hatena","published_at":"2026-12-08 13:42","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"はじめに こんにちは、スタメンでプロダクトエンジニアをしている おしん (@38Punkd) です。","summary":"はじめに こんにちは、スタメンでプロダクトエンジニアをしている おしん (@38Punkd) です。TUNAG は、マルチテナント型の SaaS です。\n\nその TUNAG に、Google ドライブのように社内でファイルやフォルダを共有でき、フォルダごとに閲覧できる部署やメンバーを絞れる新しい機能を追加しました。この機能は、既存のサービスとは DB やインフラも含めて切り離したマイクロサービスとして開発しました。\n\nバックエンドは Hono（TypeScript）です。DB を新しく持つため、「ログインしたユーザーが、見てよいデータだけを見られるか」は、新しいサービス自身で一から守らなければなりません。\n\n会社ごとにデータを分ける方式には、DB を分ける、スキーマを分ける、同じテーブルを全社で共有して行で分ける、の3つがあります。DB やスキーマを分けると、会社が増えるたびに DB やスキーマを作り、マイグレーションも会社の数だけ流す必要があります。\n\n私たちはこの運用・保守のコストを避けるため、同じテーブルを共有する方式を選びました。","importance":5},{"title":"源内AI（全国950自治体版）｜自治体AI 標準データベースと連携した派生バージョン","url":"https://digital-supporter.net/genai2/","source":"Hatena","published_at":"2026-12-08 17:53","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"自治体DXを加速させる「源内AI」の全国950自治体版とMCP連携","summary":"デジタル庁が公開したガバメントAI「源内」をベースに、行政実務に特化した「源内AI（全国950自治体版）」が提供されている。全国の自治体ナレッジを束ねたMCP（Model Context Protocol）と連携し、回答の正確性を高めている点が特徴。\n\n「源内OSS-AI」と、並列処理機構を組み込んだ「源内チームAI」の2種類を提供し、行政書類の作成や政策検討を支援する。国産クラウドを活用し、小規模自治体でも開発費ゼロで導入可能な環境を整えることで、日本の行政DXを強力に推進する取り組みとなっている。","importance":7},{"title":"AI作曲のSuno、「人の創作」示すバッジ導入へ　YouTubeに賛同","url":"https://japan.cnet.com/article/35256015/","source":"Hatena","published_at":"2026-12-08 17:45","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"音楽生成AI「Suno」が人間の創作性を証明するバッジと共有機能を導入へ","summary":"音楽生成AIのSunoが、AIと人間の創造性を区別し、収益化の透明性を高めるための新機能導入を発表した。YouTubeなどのプラットフォームがAI楽曲の収益化を制限する動きに賛同し、人間の芸術性を保護する原則を掲げている。\n\n具体的には、制作過程における人間の関与度を表示する「Suno Liner Notes」や、一定の基準を満たした楽曲に付与できる「human-authored」バッジを導入する。AIと人間の協働による音楽制作において、透明性を確保しつつアーティストの権利を守るための重要な一歩となる。","importance":7},{"title":"Playwright CLI は本当に MCP より軽いのか、動作確認で 5 ツールを測ってみた","url":"https://zenn.dev/timetree/articles/892c21792a1467","source":"Zenn","published_at":"2026-12-08 12:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Playwright CLIとMCPの性能比較：エージェント動作確認における最適解","summary":"AIエージェントによるブラウザ動作確認において、Playwright CLIとMCPのどちらが効率的かを検証した記事です。トークン効率や費用、操作の正確性を30回ずつの試行で計測し、CLIとMCPの特性の違いを明らかにしています。\n\n検証の結果、CLIはトークン量と費用でわずかに優位ですが、MCPは操作の数や時間で効率が良いという結果が出ました。結論として、どちらも大きな差はないものの、開発中の動作確認用途であればPlaywright CLIが推奨されています。エージェントのツール選定に迷うエンジニアにとって有益な比較データです。","importance":7},{"title":"ドデカかったClaudeのキャッシュ書き込みを半分に削減した取り組み","url":"https://zenn.dev/flinters_blog/articles/cfd7b08c2a43c1","source":"Zenn","published_at":"2026-12-08 12:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeのキャッシュ書き込みコストを半分に削減した自作modの取り組み","summary":"Claude Codeのプロンプトキャッシュ書き込みコストが高額であることに着目し、離席時の自動コンパクション（圧縮）を最適化してコストを半減させた事例です。公式機能のidle compactionが期待通りに動作しないケースを補完する自作mod「idle-compact」を開発しました。\n\n離席時間やトークン数に応じて自動でコンパクションを実行し、文脈の要約を維持する仕組みを導入することで、キャッシュ書き込み量を大幅に削減しました。AIエージェントの運用コストを最適化したいエンジニアにとって、実践的なハックが詰まった記事です。","importance":7},{"title":"私のGrok Build Projectsの設定","url":"https://zenn.dev/team_soda/articles/87ee5c6d7892fb","source":"Zenn","published_at":"2026-12-08 09:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Grok Build Projectsを活用したクラウドとローカルのハイブリッド開発運用","summary":"Grok Build Projectsを用いた開発において、実装はクラウド上のエージェントに任せ、動作確認はローカルで行うハイブリッドな運用手法を紹介。クラウド環境を活用することで、ローカルリソースの圧迫や複雑な環境構築の手間を解消しつつ、ローカルでしか行えない動作検証をシームレスに切り替える構成を解説しています。\n\nコーディネーターエージェントがクラウドとローカルのエージェントを適切に使い分けることで、開発効率を最大化。特にモバイルアプリのUIテストツール「Maestro」との連携など、実務的な開発フローの改善策が示されています。","importance":7},{"title":"Claude と一緒に学びながらゼロから作る TypeScript 製 Transformer","url":"https://zenn.dev/mediba/articles/f9fff4dc052717","source":"Zenn","published_at":"2026-12-08 07:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claudeと対話しながらTypeScriptでゼロから作るTransformer","summary":"Transformerの仕組みを理解するため、Claudeと対話しながらTypeScriptでゼロから実装した実験記録。ライブラリに頼らず行列計算や逆伝播を自前で実装することで、Attentionの正体やモデルの学習プロセスを深く理解する過程を追っています。\n\n「6桁の数字列を逆順にする」というシンプルなタスクを通じて、Attentionがどのように離れた位置の情報を関連付けているかを検証。専門用語を噛み砕きながら、AIの内部構造を「作ることで学ぶ」という学習アプローチの有効性を示しています。","importance":7},{"title":"AIが提案したデッキ改造案を、家のPCで3000回対戦させて検証したら棄却された","url":"https://zenn.dev/daimo0120/articles/ea7292045ddd0b","source":"Hatena","published_at":"2026-12-08 20:33","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIのデッキ改造案を3000回の自動対戦で検証した結果、実測で棄却された顛末","summary":"マジック・ザ・ギャザリングの自作デッキに対し、Claudeが提案した改造案をJava製のOSSシミュレータ「Forge」を用いて3000回対戦させ、その有効性を検証した事例。結果として、AIの提案は勝率を低下させる「改悪」であることが判明した。\n\nAIは「引けていないこと」を敗因と診断したが、ログ分析により実際は「マナ不足」がボトルネックであることが特定された。この経験から、シミュレータは「デッキの強さ」ではなく「AIの回し方の強さ」を測る道具であるという教訓と、AIがデッキリストを扱う際の間違いを人力で補完する重要性が示された。","importance":6}]};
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
