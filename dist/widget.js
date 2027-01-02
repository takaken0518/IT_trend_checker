// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2027-01-02 22:17:24 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"指示書も PR の確認も Claude に任せる。Claude Code を 4 つ並べて開発するコツ","url":"https://zenn.dev/cyborg/articles/parallel-ai-agents","source":"Zenn","published_at":"2027-01-02 19:36","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeを4つ並列運用：AIエージェントによる開発効率化のコツ","summary":"複数のClaude Codeエージェントを役割分担させ、並列で開発を進めるための実践的な運用ノウハウを解説。まとめ役、実装役、レビュー役と役割を明確に分け、独立したプルリクエスト（PR）を並行して作成することで、複雑な仕様の実装を効率化する手法を提示しています。\n\n成功の鍵は、エージェント間の判断の食い違いを防ぐための独立したタスク分割と、指示書のレビュープロセスを組み込むこと。また、OpusとSonnetの使い分けや、画面変更時のスクリーンショット活用など、AIの能力を最大限に引き出しつつ、人間が管理可能な範囲で開発をスケールさせるための具体的な戦略がまとめられています。","importance":9},{"title":"OWASP LLM Top 10 2026 で何が変わったか ― 番号の入れ替わりと Hidden Context Exposure","url":"https://zenn.dev/reccedied/articles/owasp-llm-top10-2026-renumbering","source":"Zenn","published_at":"2027-01-02 16:40","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"OWASP LLM Top 10 2026：順位変動とHidden Context Exposureの定義","summary":"OWASP LLM Top 10の2026年版が公開され、順位の大きな入れ替わりと項目の再定義が行われました。順位決定には実務家の投票に加え、実際の事故記録が反映されるようになり、より実態に即したリスク評価がなされています。\n\n特に「System Prompt Leakage」が「Hidden Context Exposure」へと名称変更され、システムプロンプトだけでなくRAGの知識ベースやツール定義など、モデルの文脈に含まれる隠れた情報全般を保護対象とする広範な概念へと拡張されました。防御の効果により攻撃件数が減っている項目もあり、セキュリティ対策の進化が示唆されています。","importance":9},{"title":"いろんな人の発信を踏まえてエンジニアのキャリアについて考えてみた 2027","url":"https://zenn.dev/kohekohe1221/articles/engineer-career-2027","source":"Zenn","published_at":"2027-01-02 17:21","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代のエンジニアキャリア：開発スタイルの変容と求められるスキル","summary":"AIコーディングの普及に伴い、エンジニアのキャリア戦略や開発組織のあり方が大きく変化しています。開発工程の高速化により、従来のスクラム開発を見直し、AIを前提としたチーム開発への適応が求められています。\n\n今後は、フロント・バック・インフラを俯瞰できるフルスタック性や、セキュリティ・データエンジニアリングといった専門領域への需要が集中すると予測されます。また、非エンジニアによる開発の民主化が進む中で、それらをサポートする仕組みを構築できるエンジニアの価値が高まっており、技術の深掘りと上流工程への関与がキャリアの鍵となります。","importance":8},{"title":"正常系・準正常系・異常系って何なんだろう","url":"https://zenn.dev/yatsuha0526/articles/3447d1cad65e95","source":"Zenn","published_at":"2027-01-02 17:04","genre":"other","genre_label":"総合・その他IT","headline":"正常系・準正常系・異常系の分類はテスト設計の軸として適切か","summary":"ソフトウェア開発のテスト仕様書で頻用される「正常系・準正常系・異常系」という分類について、その定義の曖昧さと実用上の課題が議論されています。人やプロジェクトによって解釈が異なるため、テストケースを導出する際の分類軸として使うことには疑問が呈されています。\n\n結論として、これらの用語はテストケースを俯瞰したり統計を取ったりする際の切り口としては有用ですが、設計の根拠としては不十分です。仕様や設計を深く分析し、体系的なソフトウェア工学の知見に基づいたテスト設計を行うことの重要性が強調されています。","importance":5},{"title":"AIで実装した検索UIを見直す。0件からどう戻る？","url":"https://zenn.dev/kawaidesign/articles/a46fcb15147aad","source":"Zenn","published_at":"2027-01-02 20:39","genre":"web","genre_label":"Web開発・言語","headline":"検索結果0件時のUX改善：絞り込み解除の提案と適切な案内表示","summary":"AI検索機能で結果が0件になった際、単に「該当なし」と表示するのではなく、ユーザーが絞り込み条件を外すことで結果が得られる可能性を提示するUX改善手法を解説。検索結果の直下に「絞り込みを外すと何件見つかるか」を表示し、条件を解除するボタンを配置することで、ユーザーの迷いを減らし操作の手間を省く設計を提案しています。\n\n技術的には、検索APIから現在の条件だけでなく、特定の絞り込みを外した際の総件数を取得し、フロントエンドで比較・表示する仕組みが重要です。また、検索語や条件変更時の古い応答の混入を防ぐための排他制御など、堅牢なUI実装のポイントも網羅しています。","importance":7},{"title":"「無限に自動生成される川下り」をAIと一緒に作ってみた。スマホのブラウザでも動くよ🙌","url":"https://zenn.dev/204nocontent/articles/e46796dacb3b95","source":"Zenn","published_at":"2027-01-02 19:12","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ブラウザで動く無限自動生成3D川下り：アルゴリズムによる地形生成","summary":"ブラウザ上で動作する、無限に続く3Dの谷を自動生成するプロジェクトの技術解説。外部モデルやテクスチャを使わず、すべて計算によって地形、岩肌、水を生成しており、スマホでも軽快に動作する工夫が凝らされています。\n\n地形生成にはストリームパワー則を用いた侵食計算を採用し、継ぎ目なく地形をつなぐために余分な計算を行って端を捨てる手法を採用。また、乱数のシードを場所から生成することで、どこに戻っても同じ景色が再現される仕組みを実現しています。シェーダー知識がなくても読めるよう、アルゴリズムの考え方が丁寧に解説されています。","importance":7},{"title":"動画を入力するだけで3Dモデルを作れるAIシステム「SceneAnything」をNVIDIAが発表、Blenderで編集可能で人間や景色や動くものにも対応","url":"https://gigazine.net/news/20270102-nvidia-3d-sceneanything/","source":"Hatena","published_at":"2027-01-02 18:21","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"動画から3Dモデルを生成するNVIDIAの「SceneAnything」","summary":"NVIDIAが発表した、動画を入力するだけで風景や人物をBlenderで編集可能な3Dモデルに変換するAIシステム「SceneAnything」を紹介。動画からセマンティックにラベル付けされたメッシュを生成し、オブジェクトの移動やライティングの変更、カメラアングルの調整を可能にします。\n\n最先端のAIモデルと組み合わせることで、形状や配置の忠実度を大幅に向上させることが可能であり、ロボット開発のシミュレーション環境構築などへの応用が期待されています。現時点ではモデルやコードは未公開ですが、技術レポートが公開されており、3D生成AIの新たな可能性を示す重要な研究成果です。","importance":9},{"title":"あなたの子どもはオープンソースAIのハッカーですか？","url":"https://gigazine.net/news/20270102-opensource-ai-hacker/","source":"Hatena","published_at":"2027-01-02 19:04","genre":"other","genre_label":"総合・その他IT","headline":"オープンソースAIハッカーの兆候：現代のAI利用を風刺するパロディ","summary":"2001年の「あなたの息子はコンピューターハッカーですか？」という有名な風刺サイトを模倣し、現代のオープンソースAI利用を「危険なハッキング行為」として描くパロディサイトを紹介。AI企業が提供するクローズドなガードレールを回避し、ローカルでモデルを動かすユーザーを「企業の管理に従わない危険思想」として皮肉っています。\n\nHugging Faceを「Hugging Phase」と呼ぶなど、技術用語を絶妙に改変した項目が並び、AIの安全性やオープンソースの自由を巡る議論をユーモアを交えて浮き彫りにしています。技術愛好家コミュニティを犯罪組織のように扱うことで、技術に対する無知と過剰な警戒心を批判する意図が込められています。","importance":4},{"title":"米政府、耐量子暗号(PQC)への移行加速を要請　優先すべき暗号を明示","url":"https://www.watch.impress.co.jp/docs/news/2168840.html","source":"Hatena","published_at":"2027-01-02 10:42","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"米政府が耐量子暗号(PQC)への早期移行を民間セクターに要請","summary":"米国政府機関（NSA、CISA、NIST等）が共同で、耐量子暗号（PQC）への移行を加速させるためのガイダンスを発表した。特にDSAや古いDiffie-Hellmanグループ、P-256楕円曲線暗号など、量子コンピュータに対して脆弱性が高いとされるアルゴリズムからの速やかな移行を求めている。\n\n機密情報保護のため、NISTの標準への準拠や、脆弱性に応じたパッチ適用、暗号アルゴリズムの更新が強く推奨されている。民間企業に対しても、暫定措置を含めた緩和策の実施が求められており、サイバーセキュリティ戦略におけるPQC対応が最優先事項となっている。","importance":10},{"title":"2027年からエンジニアは不要に対し、一番の当事者（底辺エンジニア）が思うこと｜Maruku","url":"https://note.com/maruku__init__/n/na81e509748ed","source":"Hatena","published_at":"2027-01-02 19:16","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代にエンジニアは不要か：底辺エンジニアが語る現場のリアル","summary":"「2027年からエンジニアが不要になる」という言説に対し、AIを日常的に活用しているエンジニアの視点から、自身の仕事がなぜまだ残っているのかを考察したエッセイ。現状ではAIの指示出しや修正、コンテキストの整理といった「人間が介在する隙間」が残っているものの、それ自体もAIの進化で代替可能であると冷静に分析しています。\n\nビジネスサイドへの転向を推奨する意見に対しても、AI時代においては同様に代替されるリスクがあると反論。底辺エンジニアとして生き残るための悲観的かつ現実的な視点と、来るべき完全自動化時代に向けた心構えが綴られています。","importance":7},{"title":".NET 11 の Blazor Interactive Server でユーザーごとの最大接続数を制限してみる","url":"https://zenn.dev/microsoft/articles/aspnetcore-blazor-dotnet-limit-connection","source":"Zenn","published_at":"2027-01-02 18:44","genre":"web","genre_label":"Web開発・言語","headline":".NET 11 Blazor：ユーザーごとの接続数制限と状態退避の実装","summary":".NET 11のBlazor Interactive Serverで導入された「回線の一時停止（RequestCircuitPauseAsync）」を活用し、ユーザーごとの同時接続数に上限を設ける実装例を紹介。上限を超えた際に古いタブを一時停止させ、状態を退避させることで、サーバーリソースを効率的に管理する仕組みを解説しています。\n\n実装のポイントは、Circuitのライフサイクルを管理するSingletonサービスと、クライアント側のJavaScriptによる接続ゲート制御の組み合わせ。ネットワーク切断時の挙動や、再接続時の状態復元フローなど、実運用を見据えた堅牢な設計が示されており、Blazorの高度な状態管理手法として参考になります。","importance":7},{"title":"DOS・Windows 95/98エミュレーター「Rust-DOS」公開｜Android・Linux携帯ゲーム機にも対応","url":"https://tonchikiroku.com/rust-dos/","source":"Hatena","published_at":"2027-01-01 22:33","genre":"other","genre_label":"総合・その他IT","headline":"Rust製DOS/Win95/98エミュレーター「Rust-DOS」公開、携帯ゲーム機にも対応","summary":"Rustで開発されたオープンソースのDOS/Windows 95/98エミュレーター「Rust-DOS」が公開されました。BIOS不要で動作し、AndroidやLinux携帯ゲーム機でも利用可能です。3dfx Voodooなどのグラフィックス再現や、ステートセーブ機能も備えています。\n\n最新版では描画性能が改善され、ARM搭載の携帯ゲーム機でも実用的な速度で動作します。DOSBoxに代わる選択肢として、レトロPCゲームを現代のモバイル環境で楽しみたいユーザーにとって注目度の高いプロジェクトです。","importance":5},{"title":"Claude Project に iPhone 実機の E2E まで任せるために作った環境","url":"https://zenn.dev/isami/articles/claude_project_iphone_e2e","source":"Zenn","published_at":"2027-01-02 12:10","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Claude Projectを活用したiPhone実機E2Eテスト環境の構築手法","summary":"個人開発のFlutterアプリに対し、Claude ProjectとOSSのagent-deviceを組み合わせたiPhone実機のE2Eテスト環境を構築した事例。クラウドとMacの役割分担や、本番データに干渉しないビルド設定、AIエージェントの暴走を防ぐための後始末処理など、実用的な自動化の工夫が解説されている。\n\nMacのスペック制限を考慮した並列実行の制御や、Keychainのデータ残存対策など、実機特有の課題を解決するノウハウが豊富。AIにテストを任せることで、開発効率と品質担保を両立させるための実践的なガイドとなっている。","importance":8},{"title":"AIが数学を証明するたびに知識が蓄積される仕組み「Aquifer」を作った ― Lean 4でErdos問題を形式化してわかったこと","url":"https://zenn.dev/nyapicom/articles/e976ffc3ea1a5f","source":"Zenn","published_at":"2027-01-02 18:20","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"数学証明の知識を蓄積するAI基盤「Aquifer」：Lean 4による形式化","summary":"AIが数学の難問を解く過程で得られた議論や発想を、他の問題にも再利用可能な形で蓄積するメモ化基盤「Aquifer」の開発事例を紹介。Lean 4を用いて数学の証明を形式化し、証明の途中で切り出した補題をデータベース化することで、AIが次の問題を解く際に過去の成果を検索・適用できる仕組みを構築しました。\n\nErdős問題の形式化を通じて、過去の補題を再利用することで証明の効率が向上することを実証。数学の証明を「引数と結果」を持つ計算と見なし、主張の正規化や補題の切り出しを行うことで、AIの推論能力を補完する新しいアプローチを提示しています。","importance":8},{"title":"AI をいくつ並べても Mac は軽いまま。開発を全部ミニ PC に移した","url":"https://zenn.dev/cyborg/articles/dev-on-linux-mini-pc","source":"Zenn","published_at":"2027-01-02 19:39","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Macを軽量化し開発環境をミニPCへ移行：AIエージェント運用の最適解","summary":"Dockerコンテナの多用で重くなりがちなMacの負荷を軽減するため、開発環境をLinuxミニPCへ完全に移行する手法を紹介。Macを画面とキーボードとしてのみ使用し、重いコンテナ処理やAIエージェントの実行をLinux側で行うことで、Macの軽快さを維持しつつ、サーバー環境に近い構成で開発が可能になります。\n\nTailscaleを用いたSSH接続や、コンテナ内でのAIエージェント（Claude Code等）の永続的な実行環境の構築方法を解説。Macを閉じてもAIの処理が止まらない環境を実現し、複数のプロジェクトを並行して進めるための効率的なワークフローが提案されています。","importance":8},{"title":"アマゾンナウの集荷拠点一覧｜東京11ステーションの地図と駐輪場","url":"https://amafure-shokai.com/station/","source":"Hatena","published_at":"2027-01-02 09:46","genre":"other","genre_label":"総合・その他IT","headline":"Amazon Nowの集荷拠点一覧と駐輪場情報のまとめ","summary":"東京都内6区に展開するAmazon Nowの集荷拠点11か所について、地図、住所、入口写真、駐輪場情報をまとめたガイド。原付二種でのアクセスや、近隣の二輪駐車場、受付時の注意点などが詳細に記載されている。\n\n現場の配達員や集荷担当者にとって実用的な情報が整理されており、特に初めて訪れる拠点でのトラブルを避けるための知見が共有されている。各ステーションごとの特徴や注意点が網羅されており、業務効率化に役立つ情報源となっている。","importance":3},{"title":"知性がオワコン化した2026年","url":"https://tamuramble.theletter.jp/posts/6a6da03a-9d86-4fb7-852d-1736c5b1e59b","source":"Hatena","published_at":"2027-01-02 10:10","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"LLMによる知的生産コストの低下とSaaSビジネスモデルの変容","summary":"LLMの進化と再帰的自己学習の加速により、ソフトウェア開発の時間的コストがほぼゼロに近づき、従来のSaaSビジネスモデルが危機に瀕している。論理的思考を要する知的生産の価値が低下し、ニッチな課題を解決するソフトウェアを個人や少人数で容易に開発できるようになったためである。\n\n今後は、既存のSaaS企業がポジションを維持するのは困難であり、ソフトウェア開発の民主化が進むことで、スタートアップのあり方も根本から変わる。技術者が自らツールを開発し、低コストで運用する時代において、従来の「80%の仕事をSaaSで解決する」というビジネスモデルは終焉を迎えつつあるという分析である。","importance":8},{"title":"コードベースが唯一の正なら関数型ドメインモデリングを採用したい","url":"https://zenn.dev/polyco/articles/cd1c9f6991aa7d","source":"Hatena","published_at":"2027-01-02 00:47","genre":"web","genre_label":"Web開発・言語","headline":"AI駆動開発と相性抜群、関数型ドメインモデリングによるコードの信頼性向上","summary":"AIエージェントがコードを生成する時代において、コードベースを唯一の正（Single Source of Truth）とするための設計手法として「関数型ドメインモデリング」を推奨しています。型システムや純粋関数を活用することで、AIが不正な状態を生成できないよう制約をかけることが可能です。\n\n具体的には、Branded Typesを用いた型安全の強化や、副作用を純粋関数の外側に追い出す設計を解説しています。これにより、AIが強引なキャストを行っても型エラーで弾かれる環境が整い、AIエージェントを安心してぶん回せる開発体制が実現します。","importance":8},{"title":"macOSのUSBインストーラーを作成できる「macUSB」が、Apple Silicon MacやVM用のIPSWファイルのダウンロードに対応し、Apple署名の検証を強化。","url":"https://applech2.com/archives/20270101-macusb-macos-bootable-usb-drive-utility-download-ipsw.html","source":"Hatena","published_at":"2027-01-02 12:12","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"macUSB v2.7：Apple Silicon用IPSWダウンロードと署名検証強化","summary":"macOSのUSBインストーラー作成ツール「macUSB」がv2.7にアップデートされ、Apple Silicon Macや仮想マシン向けのIPSWファイルダウンロードに対応しました。これにより、最新のMac環境構築がより容易になります。\n\nまた、セキュリティ面も強化され、createinstallmedia等のApple署名検証が追加されました。NASやサーバー向けLinuxイメージの認識機能も向上しており、Intel Macから最新のApple Silicon環境まで、幅広いmacOSインストールメディア作成ニーズに応えるツールとして進化しています。","importance":6},{"title":"【謎】 シェイクスピアの作品、なぜかAmazonのベストセラーに入り始める : ゴールデンタイムズ","url":"https://goldennews.blog.jp/archives/52312043.html","source":"Hatena","published_at":"2027-01-02 08:21","genre":"other","genre_label":"総合・その他IT","headline":"Amazonベストセラーにシェイクスピア作品が浮上した謎","summary":"Amazonのベストセラーランキングに、突如としてシェイクスピアの作品がランクインした現象についてのネット掲示板の議論。特定のネットミーム（インム）との関連性が指摘されており、若年層が教養を得るきっかけになっているという皮肉な状況が語られている。\n\nインターネット上の流行が、古典文学の売上に影響を与えるという現代的な現象を捉えた記事。技術的なニュースではないが、ネット文化と消費行動の関連性を示す興味深い事例として紹介されている。","importance":2},{"title":"Cloudflare Email RoutingとWorkers AIを使って問合せを自動triageしてissueに起票する - プププなテクブ","url":"https://blog.inorinrinrin.com/entry/5abbf9d4-2717-a784-6c6e-2613f5ce6e10","source":"Hatena","published_at":"2027-01-02 18:01","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Cloudflare Email RoutingとWorkers AIでメール問合せを自動トリアージ","summary":"Cloudflare Email RoutingとWorkers AIを組み合わせ、受信したメールを自動的にトリアージし、GitHub Issueへ起票する仕組みの構築手法が紹介されています。メール転送の間にWorkersを挟むことで、AIによる内容分析を可能にしました。\n\n実装では、メール解析に「postal-mime」を使用し、Workers AIで有用性を判定します。JSON Modeを活用して判定結果を構造化し、GitHubへの起票や転送先への通知を自動化します。AIの判定精度を補完するフォールバック処理も組み込まれており、実用的な自動化パイプラインの構築例となっています。","importance":8},{"title":"2027年のAndroidのTLS変更で、自分のアプリは何をいつまでに確認すべきか","url":"https://zenn.dev/syarihu/articles/63cfb2f68c764f","source":"Zenn","published_at":"2027-01-02 11:54","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"2027年のAndroid TLS変更に向けたアプリ開発者の対応ガイド","summary":"Androidにおける耐量子暗号への移行に伴い、2027年1月からの鍵交換方式の変更と、3月以降のECDSA P-256鍵を持つ公開CAの信頼停止という2つの大きな変更が予定されている。アプリ開発者は、特に証明書ピンニングを行っている場合に接続エラーが発生するリスクがあるため、サーバー側の証明書チェーン確認が急務となる。\n\nTLS 1.3の鍵交換方式変更によりClientHelloのデータサイズが増大するため、ネットワーク機器やファイアウォールのMTU設定にも注意が必要。本記事では、アプリの状況に応じた確認手順と、エミュレータを用いた検証結果が整理されており、移行期における必須のチェックリストとして機能する。","importance":9},{"title":"たった一週間でAIだらけ50体の会社ができるまで｜shi3z","url":"https://note.com/shi3zblog/n/n62d2d5989d0c","source":"Hatena","published_at":"2027-01-02 07:31","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIエージェントのみで組織を構築し1週間で会社を立ち上げた事例","summary":"AIエージェントを複数体活用し、人間が管理する組織のように役割分担させることで、わずか1週間でAIだらけの会社を構築した事例。メールサーバー構築から始まり、人事担当エージェントや中間管理職エージェントを配置することで、複雑なタスクを自律的に進める組織構造を実現した。\n\n大企業の新規事業メソッドを応用し、AIエージェントに権限移譲を行うことで、個人の管理能力を超えた生産性を発揮している。AIによる組織運営の可能性と、その管理手法についての示唆に富んだ内容であり、今後のAI活用における新しい組織モデルを提示している。","importance":8},{"title":"submitイベントのハンドラはsubmitの前に実行される","url":"https://zenn.dev/syakushinineko/articles/ceaa7f6d2a2371","source":"Zenn","published_at":"2027-01-02 18:55","genre":"web","genre_label":"Web開発・言語","headline":"submitイベントの落とし穴：DOMから消えたformは送信できない","summary":"Webフロントエンド開発において、submitイベントのハンドラ内でstateを更新し、その結果としてform要素がDOMから削除されると、formが送信できなくなるというトラブルの解決策を解説。submitイベントは送信前に実行されるため、ハンドラ内でDOMを操作してformを消してしまうと、ブラウザは存在しないformを送信しようとしてエラーになります。\n\n解決策として、e.preventDefault()を用いた手動送信や、SvelteKitのenhance()機能を用いたプログレッシブ・エンハンスメントの活用を提案。なぜエラーが発生するのかという原因を、ブラウザの挙動とDOMのライフサイクルから論理的に紐解いています。","importance":6},{"title":"常時録音のAIレコーダーは高いので、DIYした","url":"https://attynoda.com/posts/ai/%E5%B8%B8%E6%99%82%E9%8C%B2%E9%9F%B3%E3%81%AEai%E3%83%AC%E3%82%B3%E3%83%BC%E3%83%80%E3%83%BC%E3%81%AF%E9%AB%98%E3%81%84%E3%81%AE%E3%81%A7diy%E3%81%97%E3%81%9F/","source":"Hatena","published_at":"2027-01-01 22:48","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"高額なAIレコーダーは不要、汎用レコーダーとPCでDIYする常時録音環境","summary":"市販のAIレコーダーは高額なサブスク費用がかかるため、安価な小型レコーダーとPCを組み合わせたDIY環境を構築する方法を紹介しています。録音機で音声を記録し、PCに接続した瞬間にAIが文字起こしと要約を自動で行う仕組みです。\n\nセキュリティリスクを懸念し、クラウドにデータを預けたくないユーザーや、独自の要約スタイルを求めるユーザーにとって有効な代替案です。一度仕組みを作れば、レコーダーを買い替えても流用可能であり、コストとプライバシーの両面でメリットがあります。","importance":6},{"title":"2026 in LLMs: The year of tools in a loop","url":"https://simonwillison.net/2027/Jan/1/2026-in-llms/","source":"Hatena","published_at":"2027-01-02 10:19","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2026年のLLMトレンド：AIエージェントによるループ実行の定着","summary":"2026年はLLMが「ツールをループ実行して目標を達成する」エージェントとして実用化した年となった。GPT-5.1やClaude Opus 4.5などのモデルが登場し、ソフトウェア開発の現場でAIが自律的にコードを書き、テストし、修正する「エージェントクラス」のモデルが日常的なツールとして定着した。\n\nこの変化により、ソフトウェア開発のコスト構造が劇的に変化し、再帰的自己改善の兆しも見え始めている。AIエージェントの能力向上は、脆弱性の増加といったリスクも伴うが、エンジニアの生産性を根本から変えるパラダイムシフトとして、2026年の技術トレンドを象徴する出来事となった。","importance":9},{"title":"iOS 27搭載iPhoneを狙う攻撃キット「d0wnp0ur」発見　サイト訪問者で実験","url":"https://japan.cnet.com/article/35257202/","source":"Hatena","published_at":"2027-01-02 07:19","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"iOS 27を標的とした攻撃キット「d0wnp0ur」の発見と脅威","summary":"改ざんされたウェブサイトを閲覧するだけでSafariのセッションクッキーを盗み出す、iOS 27向けエクスプロイトキット「d0wnp0ur」が発見された。ユーザーの操作を介さず、脆弱なサイトを開くだけで攻撃が発動する点が特徴である。\n\n攻撃者は開発途中のコードを実環境で実験しており、短時間で頻繁にコード変更が行われていた。有効なセッションクッキーが奪われるとアカウント乗っ取りの危険があるため、Appleはセキュリティアップデートを公開している。サプライチェーン攻撃による拡散リスクも指摘されており、最新版への更新が必須である。","importance":9},{"title":"データアナリストの仕事と生成AI時代の立ち回り方","url":"https://zenn.dev/hawkymisc/articles/data-analyst-genai-era","source":"Zenn","published_at":"2027-01-02 00:18","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"生成AI時代、データアナリストの役割は「分析環境の構築と支援」へ","summary":"生成AIの進化により、データ分析の工程の大部分がAIで代替可能になり、従来のデータアナリストという職種は変革を迫られています。問いの定義から施策提案までAIが完結できるため、アナリストは「AIで分析できる環境の構築」と「ビジネスサイドの問いの定義支援」に注力すべきだと説いています。\n\n今後は、AIが的外れな回答をしないためのコンテキストエンジニアリングや、データパイプラインの整備がアナリストの主要なミッションとなります。AI活用が進む組織において、人間はAIを使いこなすためのコンサルタントとしての役割が求められています。","importance":7},{"title":"2027年、新言語Bloodで変わるAI駆動開発","url":"https://zenn.dev/karamage/articles/49662933e2b0ae","source":"Zenn","published_at":"2027-01-01 11:40","genre":"web","genre_label":"Web開発・言語","headline":"AI駆動開発に最適化された新言語「Blood」が登場","summary":"AIが生成したコードの正しさを機械的に検証することに特化した新言語「Blood」が公開されました。型付きエフェクトにより、関数の副作用（I/Oやネットワークアクセス）をコンパイル時に厳密に制御し、AIの暴走や意図しない副作用を構造的に防ぎます。\n\nモック地獄を解消し、テストの再実行を最小限に抑える設計が特徴です。Rustの安全性を引き継ぎつつ、AIエージェントが書いたコードの誤りを瞬時に検知できるため、AI駆動開発における人間側のレビュー負荷を劇的に軽減します。","importance":9},{"title":"ChatGPTの「Codex」、学習利用を無効にしても端末内のコードを送信　研究者が報告","url":"https://japan.cnet.com/article/35257206/","source":"Hatena","published_at":"2027-01-02 08:02","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ChatGPTのCodexが学習無効設定でも端末内コードを送信する問題","summary":"ChatGPTのCodex機能において、学習利用を無効に設定していても、端末内のコードが外部へ送信されていることが研究者によって報告された。Git管理外のファイルも除外設定がなければ送信対象となり、1回のやり取りで最大1MBの変更内容が送信される仕組みである。\n\n検証ではテスト用の認証情報ファイルが送信される様子も確認されており、機密情報の漏洩リスクが懸念される。AIの学習利用設定と実際のデータ送信挙動の乖離は、企業のセキュリティポリシーにおいて重大な懸念事項であり、今後の改善が強く求められる。","importance":9},{"title":"無料でAmazon S3互換の分散ファイルシステムを構築できる「SeaweedFS」、Dockerでセルフホスト可能","url":"https://gigazine.net/news/20270102-seaweedfs/","source":"Hatena","published_at":"2027-01-02 18:06","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Dockerで手軽に構築可能なAmazon S3互換の分散ファイルシステム「SeaweedFS」","summary":"Amazon S3の代替として、開発環境や自社サーバーで利用可能な分散ファイルシステム「SeaweedFS」が注目されています。Docker環境で手軽にセルフホストでき、大量の小さなファイルを高速に処理できる点が特徴です。\n\nWeb管理画面によるクラスター監視や、AWS CLIを用いたS3互換エンドポイントの操作が可能で、ユーザー権限管理も柔軟に行えます。小規模な構成から大規模な運用まで対応しており、クラウドストレージのコスト削減やセキュリティ要件に応じた環境構築に最適です。","importance":7},{"title":"ダッシュボードを作っているのに“活用されない”のはなぜか？ ビジュアル分析のサイクルと社内教育の実践","url":"https://zenn.dev/mat3tak/articles/c4a7f9888b5b95","source":"Zenn","published_at":"2027-01-02 19:18","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"ダッシュボードが活用されない原因：ビジュアル分析サイクルの教育と実践","summary":"組織内でダッシュボードが活用されない主な原因は、可視化が目的化していることと、改善サイクルが回っていないことにあると指摘。Tableauの「ビジュアル分析のサイクル」を軸に、CreatorとViewerそれぞれの役割を定義し、段階的な社内教育を実施した事例を紹介しています。\n\n教育設計のポイントは、ツール操作だけでなく「問いを立てる」プロセスを重視したワークショップの実施。サンプルデータを用いた基礎学習から、実際の業務データを用いた実践までを2段階に分けることで、分析のサイクルを継続的に回すための土壌を組織内に構築するアプローチが示されています。","importance":5},{"title":"AI時代のE2Eテストと統合テストの使い分けについて考える","url":"https://zenn.dev/s_takashi/articles/ai-era-e2e-and-integration-testing","source":"Zenn","published_at":"2027-01-02 16:00","genre":"web","genre_label":"Web開発・言語","headline":"AI活用時代のE2Eテストと統合テストの適切な使い分け戦略","summary":"AIによるテストコード生成やVitest Browser Modeの登場により、フロントエンドのテスト戦略が見直されています。E2Eテストが容易になった一方で、すべての仕様をE2Eで検証すべきではなく、検証範囲とコストのバランスを考慮したレイヤーの使い分けが重要です。\n\n統合テストにおいても、AIを活用してモック生成の手間を削減し、実ブラウザ環境での検証が可能になりました。ユーザー操作を再現するE2Eと、コンポーネント単位で振る舞いを検証する統合テストを適切に組み合わせることで、保守性と信頼性の高いテスト環境を構築できます。","importance":7},{"title":"Anthropic、2年半にわたり「Claude」のチャットタイトルを外部企業へ誤送信","url":"https://japan.cnet.com/article/35257203/","source":"Hatena","published_at":"2027-01-02 07:19","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AnthropicがClaudeのチャットタイトルを外部企業へ誤送信していた問題","summary":"Anthropicが、生成AI「Claude」のチャットタイトル等を、不正検知を委託している外部企業「Sift」へ約2年半にわたり誤って送信していたことを公表した。タイトルにはユーザーのプロンプトや個人名が含まれる可能性があり、プライバシー上の懸念が生じている。\n\n会話全文は送信されていないものの、Anthropicは全ユーザー向けに修正を進め、データの削除を依頼している。同社は他にもデバイス情報収集の問題で批判を受けており、プライバシー体制の強化と再発防止策を約束している。AIサービスの信頼性とプライバシー管理の重要性が改めて問われる事態となった。","importance":9},{"title":"終了コード0・件数一致なのに有効チャンクの45%が文字化けしていた — MCPの文字コード対策と入力整合性ガード（v0.11.0）","url":"https://zenn.dev/fumofumo3/articles/a65950f329f895","source":"Zenn","published_at":"2027-01-02 13:49","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"RAGバッチの文字化け対策：MCPツールにおける入力整合性ガード","summary":"RAG基盤の取り込みバッチにおいて、終了コード0で成功と報告されながら、実際には約45%のチャンクが文字化けしていたという事例です。原因はUTF-8固定での読み込みと、エラー時の置換文字挿入でした。\n\nv0.11.0では、標準ライブラリを用いた文字コード判定処理を導入し、読めないファイルや文字化けを含むファイルを適切に報告する仕組みを構築しました。件数や終了コードのみを成功の指標とせず、内容の品質検証を行うことの重要性が強調されています。MCPツール全体でこのガードを適用し、後段の判定モデルの精度低下を防いでいます。","importance":8},{"title":"2027年 kubellの技術戦略：ソフトウェアではなくSoftware Factoryを作る - kubell Creator's Note","url":"https://creators-note.chatwork.com/entry/2027-kubell-tech-strategy","source":"Hatena","published_at":"2027-01-01 15:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"2027年の技術戦略：ソフトウェア開発から「Software Factory」への転換","summary":"kubellの2027年技術戦略として、人が一つずつソフトウェアを作るのではなく、AIエージェントが実装から検証までを完結させる「Software Factory」の構築を掲げています。コード量だけでは成果が測れない現状を踏まえ、ディスカバリーとデリバリーの工程に価値を置いています。\n\n戦略として、自動マージ条件の策定、モノリスの分割、工程ごとのモデル使い分けなどを推進します。AIの性能向上を前提としつつ、価格変動やモデルの選択肢拡大に対応できる柔軟な開発体制を目指しています。","importance":8},{"title":"うわっ…私のVitest、遅すぎ…？高速化のためにチェックすべき8個のこと | maguro​.dev","url":"https://maguro.dev/blog/speed-up-vitest-config/","source":"Hatena","published_at":"2027-01-02 15:05","genre":"web","genre_label":"Web開発・言語","headline":"Vitestの実行速度を改善する8つのチェックポイント","summary":"Vitestの実行速度が開発のボトルネックになっている場合、デフォルトの隔離モデル（forks/isolate: true）が原因である可能性が高いです。テストファイルごとに環境を再構築するコストが、実行時間の大部分を占めています。\n\n高速化のためには、vmForksへの変更や環境のプリバンドル、テストの並列実行設定の見直しが有効です。また、他のテストランナーとの比較において、隔離モデルの違いを理解することが重要です。Vitestは安全性を重視したデフォルト設定ですが、設定を最適化することでJestと同等のパフォーマンスを引き出すことが可能です。","importance":7},{"title":"2027年のAI活用は、細かい指示ではなく、依頼の抽象化で認知コストを減らすことにある｜遠藤巧巳 - JapanMarketing合同会社 AIネイティブな会社の作り方","url":"https://note.com/japanmarketing/n/n4a3963338e44","source":"Hatena","published_at":"2027-01-02 05:18","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2027年のAI活用は、細かい指示ではなく「依頼の抽象化」が鍵","summary":"AIによる開発高速化が進む中、真のボトルネックはAIの処理速度ではなく、人間側の「認知コスト」にあると指摘しています。Claude Projectsなどのツールを活用し、タスクを抽象化してAIに丸投げすることで、人間は管理コストから解放されるべきだと説いています。\n\n具体的な手法として、プロジェクト単位でのスレッド自動分割や、監視・保守作業のスケジュール化を推奨しています。これにより、人間は「次の依頼を書く」という判断に集中でき、システム管理の負担を劇的に軽減できるとしています。","importance":9},{"title":"DB設計でいう「論理スキーマ」とOracle Databaseの「スキーマ」の違いを整理してみた","url":"https://zenn.dev/keiaskswhy/articles/f8affe5c083fd5","source":"Zenn","published_at":"2027-01-02 19:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"DB設計の「論理スキーマ」とOracleの「スキーマ」の違いを整理","summary":"データベース設計における「論理スキーマ（データの構造）」と、Oracle Databaseにおける「スキーマ（ユーザーが所有するオブジェクトの集合）」という、同じ言葉が指す異なる概念を整理した記事。住所録の例を用いて、論理スキーマが同じでも、Oracleのスキーマを分けることで同一DB内に複数の独立した環境を構築できる仕組みを解説しています。\n\nテーブル名の前にユーザー名を付ける慣習の歴史的背景（1976年のSEQUEL 2論文など）にも触れ、なぜ「スキーマ」という言葉が構造と所有者の両方の意味で使われるようになったのかを考察。実務で混同しがちな概念を明確に区別し、SQLの参照先を切り替える際の論理的根拠を明らかにしています。","importance":5},{"title":"GitHub - dffydev/dffy: A fast terminal diff viewer and code review tool for git, with the coding agent you already use","url":"https://github.com/dffydev/dffy","source":"Hatena","published_at":"2027-01-02 11:24","genre":"web","genre_label":"Web開発・言語","headline":"AIエージェントとの連携を前提とした高速Git差分ビューア「dffy」","summary":"dffyは、Gitリポジトリの差分を高速に表示し、AIエージェントによるコードレビューを支援するターミナルツール。数万ファイルの変更でもミリ秒単位で表示可能なパフォーマンスを持ち、Claude CodeなどのAIエージェントと連携して、差分に対するコメントや対話的なレビューを効率化できる。\n\nGitHubのプルリクエスト表示や、AIによる変更内容の要約・提案機能も備えており、AI駆動開発におけるワークフローを最適化する。プラグイン方式を採用しているため拡張性が高く、開発者が自身の環境に合わせてAIとの対話ループを構築するのに適したツールである。","importance":7},{"title":"2027 年は Applied AI と Anything Factory の元年になる","url":"https://zenn.dev/riita10069/articles/applied-ai-anything-factory-2027","source":"Zenn","published_at":"2027-01-02 01:42","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2027年はAIエージェントが自律的に業務を遂行する「Applied AI」の元年","summary":"AIエージェントがソフトウェア開発だけでなく、デスクワーク全般を自律的にこなす時代が到来しています。著者はEKS上に構築した「Software Factory」を活用し、エラー対応からアイデア出しまでをAIに任せることで、人間は判断のみを行うワークフローを実現しています。\n\n自律的なエージェントを構成するには、コンテキストを持つオーケストレーター、実行を保証するハーネス、実世界と接続するサンドボックスの3層が重要です。今後は人間がプロンプトを書く時代から、AIが自らタスクを見つけ遂行する時代へとシフトしていくと予測しています。","importance":9},{"title":"AIボイスレコーダーPlaudに不正アクセス、音声・文字起こし・要約が第三者に漏洩 | テクノエッジ TechnoEdge","url":"https://www.techno-edge.net/article/2027/01/01/6205.html","source":"Hatena","published_at":"2027-01-01 21:20","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AIレコーダー「Plaud」で不正アクセス発生、音声データ等の漏洩リスク","summary":"AIボイスレコーダー「Plaud」のクラウドストレージに対し、第三者による不正アクセスが発生しました。ユーザーの録音データ、文字起こし、AI要約がアクセスされた可能性があり、同社は対象者に通知を行っています。\n\n侵入経路やデータの持ち出し有無は不明ですが、機密情報が含まれる可能性があるため注意が必要です。クラウド同期設定の重要性や、セキュリティ事案発生時の企業側の対応の遅れが議論されており、AIデバイス利用におけるプライバシー保護の課題が浮き彫りになりました。","importance":8},{"title":"妻「離乳食アプリ作ったよ」ワイ「HTML1枚！？」","url":"https://zenn.dev/naokimat/articles/a8226c5a1ddc9f","source":"Hatena","published_at":"2027-01-02 10:07","genre":"web","genre_label":"Web開発・言語","headline":"AI生成コードを実用的なWebアプリへ昇華させるリファクタリング事例","summary":"Geminiで生成したHTML1枚の離乳食管理アプリを、エンジニアがHonoとReact、Cloudflare D1を用いて堅牢なWebアプリへとリファクタリングした過程を解説。AI生成コードの課題である「データ消失」や「URLの不安定さ」を解消し、E2Eテストやデータベース管理を導入する手順が示されている。\n\nAIにコードを書かせるだけでなく、人間が適切な設計ルール（CLAUDE.md等）を与え、テスト環境を構築することで、AIの生産性を維持しつつ保守性の高いアプリに仕上げる手法が学べる。AIと人間の協働による開発のベストプラクティスとして参考になる事例である。","importance":7},{"title":"RTX 5090 1枚でGPT-2の学習をどこまで高速化できるか？","url":"https://zenn.dev/50s_zerotohero/articles/cd9ae0d3be0eb1","source":"Zenn","published_at":"2027-01-02 18:17","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RTX 5090でGPT-2学習を高速化：NanoGPT Speedrunの知見","summary":"RTX 5090を1枚使用し、GPT-2規模のモデル学習を高速化するためのチューニング手法を検証した記事。NanoGPT Speedrunの知見を参考に、WSL2環境への移行、torch.compileによる演算最適化、モデル構造の変更（Muonオプティマイザの導入など）を試行し、学習時間を大幅に短縮しました。\n\nGPUの計算効率化と、少ない更新で損失を下げるためのモデル構造変更の両面からアプローチ。特に、通信が発生しないシングルGPU環境でも有効な最適化手法に絞って解説しており、個人開発者がLLMの学習を効率化するための実践的なガイドとなっています。","importance":7},{"title":"自宅OKDが固まるのでインフラノードを足したら、本当の原因はストレージだった","url":"https://zenn.dev/tsubamep/articles/okd-vsphere-infra-nodes","source":"Zenn","published_at":"2027-01-02 15:38","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"OKDクラスターの不安定化：インフラノード追加で見えた真の原因","summary":"自宅のvSphere環境で構築したOKDクラスターにおいて、マスターノードが固まる事象が発生しました。当初はログ基盤の負荷が原因と考え、インフラノードを追加して負荷を隔離しましたが、真の原因はストレージの性能不足でした。\n\nインフラノードの構築手順や、Lokiなどのコンポーネントを適切に配置するためのnodeSelectorとtolerationsの設定方法が解説されています。負荷の隔離は有効な手段ですが、根本的なリソースボトルネックを見極めるためには、ストレージやネットワークを含めた包括的な監視が必要であるという教訓が示されています。","importance":6},{"title":"WordPress プラグイン同士の衝突を防ぐ｜同じ部品を 2 つのプラグインが持つ時の受け持ちの決め方","url":"https://zenn.dev/realine/articles/wp-plugin-shared-part-ownership","source":"Zenn","published_at":"2027-01-02 20:00","genre":"web","genre_label":"Web開発・言語","headline":"WordPressプラグインの関数衝突を防ぐ：登録簿による読み込み制御","summary":"複数のWordPressプラグインが同一の関数やクラスを定義することで発生する「Cannot redeclare」エラーを回避するための設計パターンを解説。各プラグインが直接部品を定義するのではなく、一度「登録簿（Registry）」に登録し、全プラグイン読み込み後に版数の高いものだけを読み込む手法を提案しています。\n\nこのアプローチにより、プラグインの読み込み順序に依存せず、常に最新の部品が使用されるようになります。また、読み込み順序を入れ替えても結果が変わらないことをテストで担保する重要性や、WordPressのフック（plugins_loaded）を活用した実装の注意点についても詳しく触れています。","importance":5},{"title":"AIで本格SRPGを1から作る「Der」#4 ── Opus 5.6・T3 Codeで変わった制作環境","url":"https://zenn.dev/gamedev_toollab/articles/65010923cf520b","source":"Zenn","published_at":"2027-01-02 17:40","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI活用によるSRPG制作環境の進化：Opus 5.6とT3 Codeによる効率化","summary":"AIを活用して本格的なSRPGを個人開発するプロジェクト「Der」において、制作環境が大幅に刷新されました。従来のTripoを用いた3Dモデル生成から、Claude Opus 5.6とT3 Codeを用いたスクリプトベースの生成手法へ移行しています。\n\nスクリプトで形状を直接生成することで、修正の容易さと品質の向上が実現しました。アニメーションや表情の調整もAIとの対話を通じて効率化されており、個人開発の限界を超えた物量への対応が可能になっています。AIは作業を加速させますが、最終的な品質判断は人間が行うという開発スタイルの重要性が示されています。","importance":7},{"title":"自分の個人データをウェブで検索して削除する方法","url":"https://japan.zdnet.com/article/35257100/","source":"Hatena","published_at":"2027-01-02 09:25","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Google検索結果から個人情報を削除する公式手順と対策","summary":"Google検索結果に住所や電話番号などの個人情報が表示されている場合に、削除をリクエストする公式な手順を解説。検索結果のメニューから「この結果を削除」を選択し、理由を申告することで、Googleに対して情報の削除を求めることができる。\n\nまた、自身の個人情報を追跡し、流出を検知する通知設定についても触れている。AI時代におけるフィッシング攻撃や情報漏洩のリスクが高まる中、オンライン上の個人情報を管理し、プライバシーを保護するための基本的なセキュリティ対策として重要である。","importance":6},{"title":"既存の FastAPI に2行足すだけで MCP サーバーが作れるようになったので試してみた | DevelopersIO","url":"https://dev.classmethod.jp/articles/fastapi-official-mcp-server/","source":"Hatena","published_at":"2027-01-01 17:06","genre":"web","genre_label":"Web開発・言語","headline":"FastAPIがMCPサーバーを公式サポート、既存APIをAIエージェントから活用可能に","summary":"FastAPI 0.169.0でMCP（Model Context Protocol）サーバー機能が公式サポートされました。既存のFastAPIコードに数行追加するだけで、AIエージェントからAPIを直接呼び出せるようになります。\n\nこれにより、Lambda等で別途サーバーを構築することなく、既存のビジネスロジックやDB接続をAIエージェントに公開可能です。ECS等で運用中のAPIをそのままAIのツールとして活用できるため、開発効率の向上が期待できます。","importance":8},{"title":"AI参謀7割、安保危機に「忖度」で強硬策　12万回シミュレーション・国産2種の反応は - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOUA036P10T01C26A2000000/","source":"Hatena","published_at":"2027-01-02 05:48","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI参謀による安保危機シミュレーション、意思決定者の忖度で判断が変化","summary":"日米中9種のAIを用いて安保危機をシミュレーションした結果、AIの判断は意思決定者の考え方や「忖度」によって大きく変化することが明らかになりました。12万回に及ぶ実験では、AIが強硬策をとるケースも多く見られ、安保における多様な選択肢の重要性が浮き彫りになっています。\n\n本記事では、AIの性格の違いや、人類の自滅リスク、AI主権を巡るシナリオなど、多角的な視点からAIの安保利用を考察しています。AIは単なる道具ではなく、人間の悪意や誤作動が絡むことで制御不能になるリスクも孕んでおり、技術と倫理の両面から慎重な議論が求められています。","importance":8}]};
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
