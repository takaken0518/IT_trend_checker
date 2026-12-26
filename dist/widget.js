// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-27 08:28:51 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"AIどうしのレビューで不具合はどこまで減るか：ブラウザゲーム7条件の比較で17件→2件","url":"https://zenn.dev/localai_lab/articles/ai-review-chain-browser-game","source":"Zenn","published_at":"2026-12-27 02:47","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIによるコードレビューの多段化でブラウザゲームの不具合を大幅削減","summary":"AIが書いたコードを別のAIがレビューし、修正を繰り返すことでコードの完成度がどこまで向上するかを検証。ブラウザゲームを題材に、レビューなしから2段（2回）のレビューまで7条件で比較した結果、不具合件数が17件から2件まで減少しました。\n\n検証では、レビュー役のAIが指摘し、作り手が修正するプロセスを繰り返すことで、重大なバグの撲滅や品質向上が確認されました。一方で、レビューの「段数」だけでなく、修正役のAIによる採否判断も品質に大きく影響することが判明。AIエージェントによる開発フローにおいて、多段レビューと適切な品質ゲートの重要性が示されました。","importance":9},{"title":"WordPress風と業務アプリ風のハニーポットで、AIの攻撃を見分けようとした話","url":"https://zenn.dev/gumilian/articles/6208f01e20fcf3","source":"Zenn","published_at":"2026-12-26 22:02","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AI攻撃基盤（AOF）の検知に向けたハニーポットによる実態調査","summary":"AIエージェントを用いた攻撃（AOF）が個人サーバーにまで及んでいるかを検証するため、3種類のハニーポットを運用して約232万件のログを分析。現時点ではAIが自律的に進めたと断定できる攻撃は未確認ですが、応答を読み取って次の攻撃に繋げる自動ツールの動きを観測しました。\n\n攻撃者の動きに合わせた検知ルールを構築し、AI攻撃の兆候を捉えるためのアプローチを提案。AIペンテストツール「ARTEX」などの脅威が広がる中、攻撃者の行動パターンを分析して防御策を講じる重要性を強調しています。","importance":9},{"title":"さよならローカルCLI、Claude Projectsへようこそ","url":"https://zenn.dev/karamage/articles/0ef44d8437e7b7","source":"Hatena","published_at":"2026-12-26 19:29","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"CLIからクラウド進行管理へ：Claude Projectsによる開発スタイルの変革","summary":"ターミナルでのCLI操作から、Claude Projectsを活用したクラウドベースのプロジェクト管理への移行事例。単なるGUIへの乗り換えではなく、エンジニアが個々のエージェントを制御する段階から、プロジェクト全体をマネジメントする段階へ抽象レベルが向上したと指摘しています。\n\nProjectsを「クラウド進行管理基盤」と捉え、ゴール・判断原則・自己検証手段（Quality Gate）をAIに渡す運用を推奨。テストハーネスや設計ドキュメントをリポジトリに同梱し、AIが自律的に判断できる環境を整えることで、開発効率が劇的に向上する様子を解説しています。","importance":9},{"title":"「もしこのゲームをパクったら？」人気ストリーマーが配信中にAIでインディゲームを複製。開発者の不安広がる | テクノエッジ TechnoEdge","url":"https://www.techno-edge.net/article/2026/12/26/6177.html","source":"Hatena","published_at":"2026-12-26 19:11","genre":"other","genre_label":"総合・その他IT","headline":"人気ストリーマーによるAIゲーム複製騒動と開発者の不安","summary":"人気ストリーマーが配信中にAIを用いて未発売のインディゲームを複製し、物議を醸した事例。開発者は、影響力のある人物によるクローン作成が、自身のゲームの発売前に模倣を助長することを懸念しています。\n\nAIによるコード生成が容易になったことで、小規模開発者が長年かけて作り上げた作品が短時間で複製されるリスクが現実化しています。Valveもこの脅迫行為を認識しており、AI時代の著作権や開発者の権利保護が業界全体の喫緊の課題となっています。","importance":8},{"title":"AIに作ってもらったWebアプリを公開停止した話と、「ローカルDB正本＋本番同期」への作り替え設計","url":"https://zenn.dev/rightear2mmman/articles/aa0b8768b1f762","source":"Zenn","published_at":"2026-12-27 06:02","genre":"web","genre_label":"Web開発・言語","headline":"無料枠の限界を突破した個人開発アプリの「ローカル正本＋本番同期」への再設計","summary":"個人開発のWebアプリが、Neonの無料転送量上限に達し公開停止に追い込まれた事例の報告。原因は本番DBへの直接アクセスや定期ジョブによる転送量過多でした。再発防止のため、ローカルDBを正本として管理・承認を行い、本番環境は読み取りとキャッシュに特化させ、差分のみを同期する構成へと刷新しました。\n\nこの設計変更により、重い処理を手元で完結させつつ、本番環境の負荷を最小限に抑えることが可能になりました。また、公開停止時のSEO対策として503ステータスの適切な運用や、無料枠の制約下での開発における「長く止まらない設計」の重要性を強調しています。","importance":7},{"title":"Meta Muse Gadgets｜ESP32やRaspberry PiでAIエージェント用デバイスを自作できるオープンソースSDK - TALPKEYBOARD BLOG","url":"https://www.talpkeyboard.com/entry/meta-muse-gadgets-open-source-esp32-raspberry-pi-ai","source":"Hatena","published_at":"2026-12-26 12:39","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"MetaのAIエージェント「Muse」用デバイスを自作できるSDK公開","summary":"MetaがパーソナルAIエージェント「Muse」と連携するデバイスを自作するためのプロジェクト「Muse Gadgets」を公開。ESP32やRaspberry Piなどの既存ハードウェアを活用し、音声対話やコマンド実行が可能なAIインターフェースを開発できる。\n\nESP32 Device SDKやLinux Device SDKが提供され、M5Stackなどの開発ボードでの製作例も豊富。ローカルHTTP API経由での連携や、ブラウザからのファームウェア書き込みにも対応しており、個人開発の幅を広げるプロジェクトとなっている。","importance":7},{"title":"Gemini Live APIやGPT-Liveの日本語は、文字起こしと声が違うことがある","url":"https://zenn.dev/koromo_io/articles/realtime-voice-api-japanese-phone-benchmark","source":"Zenn","published_at":"2026-12-27 05:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"音声対話APIの日本語認識における「文字起こし」と「実際の音声」の乖離","summary":"Gemini Live APIやGPT-Liveなどの音声対話モデルにおいて、APIが返す「文字起こし」と、実際にユーザーが耳にする「音声」が一致しないケースがあることが判明しました。240回の対話検証の結果、文字起こしでは正解でも、音声では誤った日時や氏名を復唱している事例が複数確認されました。\n\nこの乖離は、ログの文字情報だけを信頼して「正しく復唱した」と判断することの危険性を示唆しています。音声認識モデルの精度向上や、自動採点における音声データの直接確認の重要性が浮き彫りとなりました。開発者は、APIの出力テキストだけでなく、実際の音声出力の品質を検証プロセスに組み込む必要があります。","importance":8},{"title":"3Dモデルを235MBから8.8MBに軽量化。見た目をほぼ維持して96%削減できた理由","url":"https://zenn.dev/kuramasa/articles/f0f8f6e143fce8","source":"Zenn","published_at":"2026-12-27 01:44","genre":"other","genre_label":"総合・その他IT","headline":"3Dモデルのテクスチャ最適化で容量を96%削減した実証実験","summary":"3Dモデルのデータ容量を、形状を維持したまま235MBから8.8MBへ96%削減した事例。ポリゴン数ではなく、容量の大部分を占めていたテクスチャ画像の解像度最適化と材質管理が鍵となりました。\n\nブラウザでの表示用途に合わせてテクスチャを適切な解像度に縮小し、不要な高解像度データを排除することで、見た目を損なわずに劇的な軽量化を実現。3D制作において、形状の削減を検討する前にデータ容量の内訳を分析し、テクスチャや材質の共用を優先すべきという実用的な判断基準を提示しています。","importance":6},{"title":"韓国関税庁がAI活用のサイバー攻撃を受け推定86万人の個人情報が流出したと発表","url":"https://gigazine.net/news/20261226-860000-exposed-ai-assisted-hack-korea/","source":"Hatena","published_at":"2026-12-26 09:03","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"韓国関税庁がAIハッキング被害、推定86万人の個人情報流出","summary":"韓国関税庁が運営する旅行者向け税関申告サイトが、AIを利用したとみられるサイバー攻撃を受け、推定86万人の個人情報が流出した。2026年12月22日に異常アクセスを検知し、緊急措置が取られたが、氏名やパスポート番号の一部などが漏えいした可能性がある。\n\n近年、AIエージェントを活用したサイバー攻撃が急増しており、金融機関や政府機関を標的とした被害が世界的に深刻化している。韓国政府は年末年始に向けてサイバーセキュリティ対策を強化しており、AI時代の新たな脅威に対する防御体制の再構築が急務となっている。","importance":9},{"title":"AI時代のエンジニアのキャリアを考える: 計算をやめた人間は、何をするようになったか","url":"https://zenn.dev/deepgroove_blog/articles/89eb867105ef99","source":"Zenn","published_at":"2026-12-25 14:23","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代のエンジニアキャリア：実装から「価値と体験の設計」へ","summary":"AIがコードを書くことが当たり前になった現在、エンジニアの役割は「計算（実装）」から「価値と体験の設計」へとシフトしている。歴史的な計算機の普及と人間の役割変化を例に、AI時代に求められるエンジニアのキャリアを考察する。\n\n結論として、AIは「方法の実現」を担い、人間は「何をするか（理想）」の判断と、その結果に対する責任を負うべきである。業務の当事者として課題を整理し、理想の状態を定義する能力こそが、これからのエンジニアにとって不可欠なスキルとなる。","importance":9},{"title":"Cloudflare Containers でコーディング面接の練習サイトを作った","url":"https://zenn.dev/dribble1234/articles/4dcacbd7fe8dd4","source":"Zenn","published_at":"2026-12-27 01:30","genre":"web","genre_label":"Web開発・言語","headline":"Cloudflare Containersを活用したコーディング面接練習サイトの構築","summary":"Cloudflareの技術をフル活用して構築した、コーディング面接練習サイトの事例。ユーザーが提出したコードを安全に実行するため、Cloudflare Containersを使い捨ての実行環境として利用しています。\n\nコンテナ起動の遅延を解消するため、エディタ操作時に先読みでコンテナを立ち上げる「ウォームアップ」戦略を採用し、実行時間を9.5秒から0.37秒まで短縮しました。サーバー管理や隔離の複雑さをCloudflareのインフラで解決し、個人開発でスケーラブルな実行環境を実現した好例です。","importance":8},{"title":"「ブラありとブラなし」生成AIに「おっぱいの物理演算したい」と質問したら「実測」を求められたので、本格的に解析した人の投稿が興味深い","url":"https://togetter.com/li/2789920","source":"Hatena","published_at":"2026-12-26 16:19","genre":"other","genre_label":"総合・その他IT","headline":"生成AIに「おっぱいの物理演算」を質問した結果、本格的なFEM解析へ","summary":"生成AI（Opus5.6）に対して「おっぱいの物理演算」を質問したところ、AIから実測値との比較を求められたことをきっかけに、有限要素法（FEM）を用いた本格的な解析が行われた事例。\n\nブラジャーの有無やスポーツブラとの比較など、真面目な工学手法を極めてユニークなテーマに適用する「無駄な本気」が注目を集めた。AIとの対話を通じて専門的な解析を深掘りする過程や、その結果に対するコミュニティの反応が興味深い。","importance":4},{"title":"macOSアプリの年齢確認対応、Declared Age Rangeを実機で試してわかったこと","url":"https://zenn.dev/kyome/articles/cf1105e122d9ee","source":"Zenn","published_at":"2026-12-27 02:09","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"macOSアプリの年齢確認対応：Declared Age Range実装の注意点","summary":"2027年施行のカリフォルニア州法に伴う年齢区分要求機能「Declared Age Range」を、macOSアプリに実装した際の実機検証レポート。SwiftUIでの実装方法や、Developer ID配布アプリにおけるプロビジョニングプロファイルの必要性、OS側の挙動について解説しています。\n\n特に、年齢確認画面の表示フラグをアプリ側で独自に保持せずOSに任せるべき点や、CI環境でのXcodeバージョンによるSDKの差異など、実運用で直面する課題を共有しています。年齢による機能制限がないアプリでも、法対応としてOSの標準機能を活用する実装のベストプラクティスが示されました。","importance":6},{"title":"16GBのMacBook Air、19.5GBのAIが4.8GBで動く。毎秒102トークン、無料で使える","url":"https://gori.me/macbookair/174212","source":"Hatena","published_at":"2026-12-26 11:14","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"MacBook Airで高速推論を実現する軽量AIモデル「Neutrino-2」","summary":"Fermion Researchが公開した軽量推論モデル「Neutrino-2」を紹介。19.5GBのモデルを4.8GBまで圧縮し、16GBメモリのMacBook Airでも毎秒100トークン超の速度で動作させる。\n\n公式版の98.8%の精度を維持しつつ、メモリ使用量を大幅に削減。Appleシリコンへの最適化により、ローカル環境でのAI活用を加速させる。ただし、本格的なAI利用には32GB以上のメモリが推奨されるなど、実用上の注意点も示されている。","importance":9},{"title":"CBOMはPQC移行に使えるのか？ 暗号を仕込んだコードで確かめた","url":"https://zenn.dev/ponpokoponsan/articles/6147dbdde39bee","source":"Zenn","published_at":"2026-12-26 22:01","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"耐量子計算機暗号（PQC）移行に向けたCBOMの有効性と限界","summary":"システム内の暗号利用状況を可視化するCBOM（Cryptography Bill of Materials）が、PQC移行に役立つかを検証。JavaScriptとPythonのコードを用いてツール（cdxgen, CBOMkit）の検出能力を調査しました。\n\n結果として、ツールによって見落としが発生し、同じ暗号でも識別子が異なるなど課題が浮き彫りになりました。CBOMは移行の出発点にはなるものの、自動ツールだけで完璧なインベントリを作ることは困難であり、見落としを前提とした運用が必要であることを示唆しています。","importance":8},{"title":"アキバの2026年10大ニュース投票結果発表、首位は秋以降に急騰が止まらないメモリの相場に関するニュース","url":"https://akiba-pc.watch.impress.co.jp/docs/sp/2168247.html","source":"Hatena","published_at":"2026-12-26 08:52","genre":"other","genre_label":"総合・その他IT","headline":"アキバの2026年10大ニュース：DDR5メモリの価格高騰が首位","summary":"AKIBA PC Hotline!が実施した「アキバの2026年10大ニュース」投票結果が発表され、1位には「DDR5メモリの価格高騰」が選ばれた。秋以降、大容量モデルを中心に急騰が止まらず、ショップ側も再生品メモリの採用など苦肉の策を講じている。\n\n2位以降にはビデオカードの価格高騰や店舗のリニューアルなどがランクインしており、PCパーツ市場の不安定さが読者の強い関心を集めた。メモリチップのスポット価格には下落の兆しも見えるが、店頭価格への反映は不透明であり、自作PC市場にとって厳しい1年となったことが浮き彫りになった。","importance":4},{"title":"ビル・ゲイツが警鐘「AIで仕事は永久に失われる」　リスキリングが無意味になる時代の生存戦略 | Forbes JAPAN 公式サイト（フォーブス ジャパン）","url":"https://forbesjapan.com/articles/detail/109990","source":"Hatena","published_at":"2026-12-26 16:39","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代におけるリスキリングの限界と人間力の重要性","summary":"AIが急速に進化する中で、単なるAIスキルの習得やリスキリングだけでは不十分であるという警鐘を鳴らす。AIエージェントが業務を代替する時代において、キャリアを維持するための生存戦略を考察する。\n\n効率化を超えた経営の機動力や、AIには代替できない「人間力」の価値を再定義。AIを使いこなすだけでなく、大局的な視点や独自の価値観を持つことの重要性を説き、これからの時代に求められるリーダーシップやキャリア形成のあり方を問いかけている。","importance":7},{"title":"A2UIを触って、使い所を考えてみた","url":"https://zenn.dev/siino/articles/a2ui-akiya-catalog-domain","source":"Zenn","published_at":"2026-12-26 21:00","genre":"web","genre_label":"Web開発・言語","headline":"GenerativeUIの概念とA2UIを用いた動的UI生成の可能性","summary":"AIが文脈に応じてUIを動的に生成する「GenerativeUI」の概念を整理し、その実装仕様の一つであるA2UIを試用したデモサイトの構築事例。AIがJSONを返し、アプリ側が用意した部品でUIを描画する仕組みの利点と課題を考察しています。\n\nユーザーの状況に合わせて必要な項目だけを表示するフォームなど、従来の固定UIでは困難だった柔軟な対話体験の実現が強みです。ただし、カタログにある部品しか出せないという制約があり、MCP Appsのようなiframeベースの手法との使い分けが重要であると結論づけています。","importance":7},{"title":"「脱React Native」の時代に、あえてネイティブアプリをReact Nativeで全部書き直した","url":"https://zenn.dev/tellernovel_inc/articles/native-to-react-native","source":"Zenn","published_at":"2026-12-25 13:05","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ネイティブアプリをReact Nativeで全面刷新、開発効率と運用負荷を改善","summary":"9年間SwiftとKotlinで運用してきた小説投稿プラットフォーム「テラーノベル」のアプリを、React Native（Expo）で全面書き直した事例。少人数体制での運用負荷軽減と、技術スタックのTypeScript統一を目的に実施された。\n\n既存のネイティブコードをサブモジュールとして参照し、AIを活用して画面ごとに移植を進めることで、実質3ヶ月で開発を完了。ロジックの共通化による安心感や、WebのStorybookを活用した開発体験の向上など、クロスプラットフォーム化によるメリットが強調されている。","importance":7},{"title":"Claude レビューで「指摘なし」の 93% に、実際には指摘があった話","url":"https://zenn.dev/beyond/articles/0e6cf192db31a0","source":"Zenn","published_at":"2026-12-27 01:52","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeのレビューで「指摘なし」と誤認される設定の落とし穴","summary":"Claude Codeのコードレビュー機能において、デフォルト設定で「軽微な指摘」や「既存のバグ」が隠される仕様により、実際には指摘があるのに「指摘なし」と報告される問題について解説。最新モデルでは効率化のために一部の指摘が省略されるようになり、自動化フローでこの挙動が誤解を招くリスクを指摘しています。\n\n解決策として、重要なバグを見逃さないためにオプションの明示的な指定や、終了条件を「指摘なし」ではなく「重要度が高い指摘が0件」と定義し直すことを推奨。AIエージェントに依存した開発フローにおいて、設定の変更や報告の仕様を定期的に見直す重要性を説いています。","importance":8},{"title":"CloudNativePG で Just Use Postgres する","url":"https://zenn.dev/nnaka2992/articles/just-use-postgres-on-cnpg","source":"Zenn","published_at":"2026-12-26 15:56","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"CloudNativePGを活用したPostgreSQLの拡張機能統合運用","summary":"Kubernetes上でPostgreSQLを運用する「CloudNativePG（CNPG）」を用い、pgvectorやTimescaleDB、PostGISなどの多様な拡張機能を単一のDBクラスタでホストする方法を解説。\n\n書籍『Just Use Postgres!』の内容を実践し、宣言的な設定で拡張機能を導入・運用する手順を紹介。マネージドサービスに近い運用負荷で、AIや時系列データなど多様なニーズに対応する柔軟なデータストアを構築する手法として有用である。","importance":7},{"title":"AI 時代のソフトウェアエンジニアの生き方と学び方","url":"https://zenn.dev/knowledgework/articles/5ac6eb1e8ad4b2","source":"Hatena","published_at":"2026-12-25 23:47","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代のエンジニア：記憶と思考の外部化に抗う主体性","summary":"AIがコードを書く時代において、ソフトウェアエンジニアが何を学ぶべきかを考察。AIへの依存は「思考の外部化」を招き、主体性を失うリスクがある。AIを「何でも答えてくれる友人」と捉え、対等に議論するためにこそ、基礎知識や論理力、そして自分自身の経験が不可欠であると説く。\n\n知識は頭の中で「発酵」させることで初めて独自の知見となる。AIには代替できない「狂気（どうしてもやりたいこと）」を持ち続けることこそが、AI時代のエンジニアにとっての生存戦略であると結論づけている。","importance":8},{"title":"継続・限定継続・エフェクトを備えた言語のtree-walkingインタプリタをRustで作る","url":"https://zenn.dev/todesking/articles/14085748d850d5","source":"Zenn","published_at":"2026-12-26 15:58","genre":"web","genre_label":"Web開発・言語","headline":"Rustで継続・限定継続・エフェクトを備えた言語インタプリタを実装","summary":"言語実装Advent Calendar 2026の記事。再帰的な構文木走査（tree-walking）方式のインタプリタで、継続や代数的エフェクトといった複雑な制御機構を実現する手法を解説。\n\n中心となるアイデアは、eval関数をコルーチン化し、中断した状態をクローン可能な値として扱うこと。Rustのクレート「diapause」を活用し、コールスタックをデータ構造として表現することで、抽象機械を明示的に書かずに高度な制御フローを実現する実装例を示している。","importance":7},{"title":"会議用イヤホンは「マイク」で選ぶ ── Claudeに評価アプリを作らせて店頭で20分比較した","url":"https://zenn.dev/ux_xu/articles/dd0640f9ac4c33","source":"Zenn","published_at":"2026-12-25 11:40","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AIに評価アプリを作らせて会議用イヤホンを店頭で20分比較","summary":"会議用イヤホンのマイク性能を比較するため、Claudeに専用の評価アプリを作成させ、家電量販店で短時間で検証を行った事例。会議アプリと同じ通話用プロファイル（HFP/SCO）で録音し、スペクトログラムで比較することで、Anker Soundcore Liberty 5 Proが圧倒的に優れていることを突き止めた。\n\n既製のツールがない状況でも、AIを活用して自分専用の検証環境を構築することで、作業を素早く正確に完了させた。AIエージェントの発展により、個人の業務効率化や意思決定の質が劇的に向上する可能性を示している。","importance":7},{"title":"ChatGPTとClaudeからつながるカスタムMCPの認証を自前で作った。CIMD対応と、許可したのに接続できなかった話","url":"https://zenn.dev/numekudi/articles/mcp-oauth-chatgpt-claude","source":"Zenn","published_at":"2026-12-26 18:54","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ChatGPT/Claude向けカスタムMCPサーバーの認証実装とCIMD対応の知見","summary":"個人開発サービスをChatGPTやClaudeから操作可能にするため、MCP（Model Context Protocol）を用いた認証機能を自前で実装した事例。OAuthの仕組みを応用し、認可サーバーとしてトークン発行を行う構成をとった。\n\n実装過程で、DCR（Dynamic Client Registration）からCIMD（Client Initiated Metadata Discovery）への対応変更や、リバースプロキシ環境下でのURL解決、SSRF対策などの技術的課題を解決。MCPの仕様に準拠しつつ、安全かつ確実にAIエージェントと連携させるための実践的な知見がまとめられている。","importance":8},{"title":"マネージャーからプレイヤーに転生した僕が、2027 年に向けて押さえておきたい Google Cloud の 4 つの技術領域","url":"https://zenn.dev/google_cloud_jp/articles/82a7572741c218","source":"Zenn","published_at":"2026-12-25 18:26","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"2027年に向けたGoogle Cloud活用：AIエージェント基盤の構築とガバナンス","summary":"AI活用の主軸が個人利用から業務ワークフローへの組み込みへ移行する中、Google Cloudエンジニアが現場で重要視する4つの技術領域を解説。Model Gardenによるモデルの柔軟な使い分け、Gemini Platformによるエージェントの実行基盤とガバナンス、VPC-SCによるネットワーク境界の保護、そしてBigQueryを中心としたデータ分析基盤の構築が鍵となる。\n\n特に、特定のモデルに依存しない設計や、エージェントが増えるほど重要になる統制層の構築が実務上のポイント。AIが業務を支援する時代において、技術的なキャッチアップだけでなく、AIを安全かつ効率的に管理・運用するためのアーキテクチャ設計がエンジニアに求められている。","importance":8},{"title":"ダークファクトリーを作るためのメンタルモデルと実装例","url":"https://zenn.dev/ito/articles/a1631a5b666a67","source":"Hatena","published_at":"2026-12-26 13:24","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"ソフトウェア開発の完全自動化を目指す「ダークファクトリー」の概念","summary":"ソフトウェアファクトリーの概念をさらに推し進め、無人での業務遂行を目指す「ダークファクトリー」のメンタルモデルと実装例を考察。個人の業務を抽象化し、設定可能な共通基盤に落とし込むアプローチを提案する。\n\nロールやタスクの出どころ、ルーチンワークなどを定義する「work profile」を設計し、イベント駆動や定期実行でAIエージェントを稼働させる仕組みを解説。個人の生産性を最大化するための自動化基盤構築の視座を提供している。","importance":6},{"title":"AI駆動開発 CIとE2Eがボトルネックになったので、E2E Analyzerを作った","url":"https://zenn.dev/egu777/articles/why-i-built-e2e-analyzer","source":"Zenn","published_at":"2026-12-26 13:51","genre":"web","genre_label":"Web開発・言語","headline":"AI駆動開発のCI/E2Eボトルネックを解消する「E2E Analyzer」","summary":"AIエージェントによる並行開発でCIやE2Eテストがボトルネックとなる問題に対し、Playwrightの実行結果を診断するCLIツール「E2E Analyzer」を開発した事例。\n\nCIの待ち時間やテスト失敗の傾向を分析し、修正すべき箇所を効率的に特定する。テストの再試行回数や所要時間を可視化することで、エージェントへの修正依頼を最適化し、開発サイクルの高速化を実現する実践的なツールとなっている。","importance":7},{"title":"ｽﾀｯｸﾁｬﾝを3Dプリントするときのコツ：フィラメント選びから冬の定着対策、サポート外しまで","url":"https://zenn.dev/mongonta/articles/mongonta-stackchan-3dprint-tips","source":"Zenn","published_at":"2026-12-26 18:18","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ｽﾀｯｸﾁｬﾝを3Dプリントする際のフィラメント選びと造形トラブル対策","summary":"人気ロボット「ｽﾀｯｸﾁｬﾝ」のケースを3Dプリントする際のノウハウを、長年の試行錯誤に基づき解説。プリンタの選定から、ノズルの摩耗対策、設置環境による仕上がりの違いまでを網羅している。\n\n特にフィラメント選びでは、マットPLAの強度不足や、色による性質の違いに注意が必要と指摘。PLA+や耐熱PLAの活用、カーボンファイバー入り素材の取り扱いなど、強度と造形品質を両立させるための具体的な実践ガイドとなっている。","importance":5},{"title":"Tenstorrent p150a向け・超高速推論エンジン「RapidTT」公開のご案内","url":"https://drednauts.com/news/rapidtt.html","source":"Hatena","published_at":"2026-12-26 16:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Tenstorrent p150a向け超高速推論エンジン「RapidTT」公開","summary":"株式会社Drednautsが、Tenstorrent社のAIアクセラレータ「p150a」向けのオープンソース推論エンジン「RapidTT」を公開。高価なGPUに頼らず、安価なハードウェアで高性能なLLM推論環境を構築可能にする。\n\nDeepseekやMistralなどのモデルに対応し、一般的なデスクトップPC構成でも高いトークン生成速度を実現。ハードウェアのコストパフォーマンスを最大限に引き出すソフトウェア最適化の事例として、LLM導入の選択肢を広げる技術となっている。","importance":8},{"title":"モンスト DB の Aurora 移行奮闘記","url":"https://zenn.dev/mixi/articles/3f3206091ff47f","source":"Zenn","published_at":"2026-12-25 16:01","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"モンストのMariaDBからAuroraへの大規模移行、AWS DMS活用とトラブル対応","summary":"数百台規模のオンプレミスMariaDBで運用されていた「モンスト」のデータベースを、AWS Auroraへ移行した事例。AWS DMS（FullLoad + CDC + Validation）を主軸に、切り戻し用手順やPercona Toolkitによる検証体制を整備して実施した。\n\n移行中には、オンプレ側のタイムアウト設定やIsolation Levelの差異、DMSのバージョン起因のエラーなど複数の課題が発生したが、設定調整や検証の徹底により、ユーザーデータの消失や破損なく完了。大規模かつ複雑なデータベース移行における、計画的なメンテナンスとトラブルシューティングの重要性が示されている。","importance":8},{"title":"大半の現役世代は社会に支えられていない｜八月革命","url":"https://note.com/clean_macaw118/n/n3b44cacd76d0","source":"Hatena","published_at":"2026-12-26 03:09","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"現役世代の負担超過を経済的帰着から読み解く日本の再分配制度","summary":"日本の税・社会保障制度において、誰が実質的に負担し、誰が受益しているのかを「経済的帰着」の観点から推計。既存の法定帰着に基づく議論とは異なり、法人税や社会保険料の多くが最終的に労働者の賃金低下を通じて負担されていると仮定している。\n\n推計の結果、独身男性は生涯平均年収277万円を超えると負担超過に転じるなど、現役世代と高齢者、独身と子育て世帯の間で大きな収支格差が存在することが示された。日本の再分配制度は単なる高所得者から低所得者への移転ではなく、世代間や属性間の格差を内包している点が指摘されている。","importance":7},{"title":"なぜ「全部E2Eにする」という考えにこれほど心を躍らされているのか","url":"https://zenn.dev/ubie_dev/articles/42b611fb439c4b","source":"Zenn","published_at":"2026-12-25 10:08","genre":"web","genre_label":"Web開発・言語","headline":"「全部E2Eテスト」の潮流：自動操作技術とAIによるテストの進化","summary":"単体テストを減らし、E2Eテストを主軸にするという近年の開発トレンドについて、その背景と技術的進歩を解説。E2Eテストは「実際の使われ方」を検証できるため、ユーザー体験の保証において重要であると主張する。\n\nかつてE2Eテストが敬遠されていた理由は、UI自動操作の不安定さと遅さという技術的制約にあった。しかし、現在はブラウザ制御プロトコルの進化や、AIによるテスト記述・判断の自動化により、E2Eテストを大量に回すことが現実的になっている。テストの目的を「ユーザー価値」で記述できるようになったことが、大きな転換点である。","importance":8},{"title":"Googleフォトは使いにくい──ありがたいけどね。","url":"https://ascii.jp/elem/000/004/464/4464599/","source":"Hatena","published_at":"2026-12-26 09:25","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Googleフォトの使いにくさを解消するChrome拡張「HG3トレイ」","summary":"Googleフォトは写真管理には優れているが、SNS投稿や資料作成といった「写真を使って何かをする」作業には不向きであるという課題に対し、Chrome拡張「HG3トレイ」が開発された。\n\nブラウザの右側に一時的な作業スペース（トレイ）を設けることで、GoogleフォトやローカルPCからドラッグ＆ドロップで画像を収集・整理できる。動画からの静止画切り出し機能も備えており、AI時代において自分のワークフローに合わないUIを自ら拡張機能で作り変えるという、エンジニアらしい解決策を提示している。","importance":5},{"title":"さくらのAI Engineで学ぶナレッジグラフとオントロジー","url":"https://zenn.dev/sakura_internet/articles/40f1f3884c0d59","source":"Hatena","published_at":"2026-12-26 15:32","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RAGの限界を突破するナレッジグラフとオントロジーの活用","summary":"ベクトル検索型RAGが抱える「複数文書にまたがる質問への対応」や「帳票データの構造理解」の弱点を克服するため、ナレッジグラフとオントロジーを導入する手法を解説。\n\nノードとエッジで情報を網目状につなぐことで、マルチホップ質問にも対応可能にする。また、情報の種類や関係性を定義する「オントロジー」を設計することで、データの整合性を保ち、推論を可能にする仕組みをハンズオン形式で紹介している。","importance":8},{"title":"40年以上前の端末を最新Debianにつないだらsystemdが勝手に情報を送信していた話 ―Debian開発者が遭遇した“新旧技術の接触事故” | gihyo.jp","url":"https://gihyo.jp/article/2026/12/daily-linux-261225","source":"Hatena","published_at":"2026-12-25 19:01","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"systemdの端末制御仕様が引き起こした新旧技術の接触事故","summary":"Debian開発者が1983年製の古いシリアル端末を最新のDebianに接続した際、systemdが端末に対して勝手に情報を送信し、表示が崩れるというトラブルが発生。原因はsystemdが実装していた端末制御仕様「OSC 3008」であった。\n\nこの仕様は端末エミュレータの利便性を高めるためのものだが、古いハードウェアや対応していない環境に対してデフォルトで制御シーケンスを送ることが問題となった。新旧技術が交差する現場で、暗黙の前提が崩れることで発生した「接触事故」であり、標準仕様の適用範囲に対する注意喚起となっている。","importance":7},{"title":"デザイナーとエンジニアは筋トレをしなさい","url":"https://zenn.dev/appleworld/articles/53a1b755ef810c","source":"Zenn","published_at":"2026-12-25 20:32","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"デザイナーとエンジニアにこそ筋トレが必要な5つの理由","summary":"デスクワークで首や肩を酷使し、頭を使い続けるデザイナーやエンジニアに対し、筋トレを推奨する記事。健康維持だけでなく、集中力の維持や判断力の向上、メンタルケアといった仕事のパフォーマンスに直結するメリットを解説している。\n\n週30〜60分程度の運動でもリスク低減効果があるため、忙しい時期でもゼロにせず継続することが重要である。筋トレを通じて「しんどいことに慣れる」ことで、新しい技術への挑戦心やルーティン化の力が養われるという、エンジニアのキャリア形成にも通じる視点が示されている。","importance":5},{"title":"AI機能は未搭載の無料・オープンソースのペイントソフト「Ink Studio」、ver2.3.0がリリース。macOSにベータ対応｜ゲームメーカーズ","url":"https://gamemakers.jp/article/2026_12_25_155492/","source":"Hatena","published_at":"2026-12-26 09:24","genre":"web","genre_label":"Web開発・言語","headline":"AI機能非搭載のオープンソースペイントソフト「Ink Studio」v2.3.0公開","summary":"イラストや2Dアニメーション制作に対応したオープンソースのペイントツール「Ink Studio」がバージョン2.3.0にアップデートされた。最大の特徴はAI機能を一切搭載していない点であり、ローカル環境で完結するツールとして提供されている。\n\n今回の更新ではmacOS版のベータ提供が開始されたほか、11種類の新規フィルターやブラシの拡充、ショートカットプリセットの追加など、実用的な描画機能が大幅に強化された。AI生成ツールが台頭する中で、純粋な描画ツールとしての利便性を追求する姿勢が注目される。","importance":6},{"title":"iPhone Duoでマクドナルド公式アプリにUI崩れや機能制限が多発　折りたたみ時代のアプリ最適化が突きつける課題","url":"https://www.itmedia.co.jp/mobile/articles/2612/24/news014.html","source":"Hatena","published_at":"2026-12-24 11:04","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"iPhone DuoでマクドナルドアプリのUI崩れが多発、折りたたみ端末の課題","summary":"Apple初の折りたたみスマホ「iPhone Duo」発売後、日本マクドナルド公式アプリでUI崩れや機能制限が相次いで報告されている。閉じた状態での決済不具合や、開いた状態での表示見切れなど、ハードウェアの革新にアプリ側の最適化が追いついていない現状が浮き彫りになった。\n\n背景には、折りたたみ端末特有の画面切り替えや、iOS 27の新UIとの干渉がある。開発者向けにAPIが提供されているものの、既存アプリのレイアウト設計が新しいハードウェア特性に完全に対応するには時間がかかるという、過渡期特有の課題が示されている。","importance":6},{"title":"GitHub - GoogleCloudPlatform/knowledge-compiler: Give AI coding agents persistent, local memory across sessions: compile decks, PDFs, docs, and chats into an OKF v0.3 Markdown wiki and 3D WebGL graph.","url":"https://github.com/GoogleCloudPlatform/knowledge-compiler","source":"Hatena","published_at":"2026-12-26 14:35","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントのセッション間メモリを構築する「Knowledge Compiler」","summary":"AIエージェントに永続的かつローカルなメモリを提供するためのツール「Knowledge Compiler」を紹介。スライド、PDF、ドキュメントなどをOKF v0.3形式のMarkdownライブラリと3D WebGLグラフに変換する。\n\nコンテキスト制限を回避し、プロジェクトの知識をセッション間で蓄積・再利用可能にする。クラウドバックエンドに依存せず、ローカル環境で完結する設計であり、GitHub CopilotやClaude Codeなど主要なAIツールとの相互運用性を備えている。","importance":8},{"title":"デジタル庁デザインシステムを Claude に渡したら、色を名前で話せるようになった","url":"https://zenn.dev/gixo/articles/ai-digital-design-system","source":"Hatena","published_at":"2026-12-26 02:30","genre":"web","genre_label":"Web開発・言語","headline":"デジタル庁デザインシステムをAIに学習させ、色指定を具体化する","summary":"AIによるUI生成において、色指定が抽象的になりがちで手戻りが発生する課題に対し、デジタル庁デザインシステムのデザイントークンをAIに渡すことで解決を図った事例。システムを指針として与えることで、AIは色を名前で正確に指定し、コントラスト比などのアクセシビリティ基準を満たすUIを生成できるようになった。\n\nデザインシステムをAIのコンテキストとして組み込むことで、感覚的な指示から脱却し、一貫性のある高品質なUIを効率的に生成できることが実証された。開発現場におけるAI活用において、デザインシステムとの連携は重要なベストプラクティスとなる。","importance":7},{"title":"Give your cursor a purrsonality","url":"https://www.catcursor.space/","source":"Hatena","published_at":"2026-12-25 17:38","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"デスクトップのカーソルを猫に変える「Cat cursor」","summary":"マウスカーソルを小さな猫に置き換えるデスクトップカスタマイズツール。猫はポインターに合わせて歩き、クリックで叩き、停止すると昼寝をするなど、愛らしい挙動を見せる。\n\n5ドルの買い切り型で、色やサイズの変更、サウンドの追加も可能。Linux（X11/Wayland）環境に対応しており、デスクトップ環境に遊び心を取り入れたいユーザー向けのツールである。","importance":2},{"title":"マケデコアドベントカレンダー2026 まとめ＆考察","url":"https://zenn.dev/gamella/articles/cc5422b3edc4bf","source":"Zenn","published_at":"2026-12-26 11:13","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI投資戦略の限界と人間の介在価値：マケデコアドベントカレンダー考察","summary":"マケデコアドベントカレンダー2026の投稿を分析し、AIを活用した投資戦略の現状を考察。AIによる自律的な探索ループだけでは実運用で脆い戦略になりがちであり、ドメイン知識や市場構造の仮説といった「人間のエッセンス」をどのタイミングで注入するかが実用化の鍵となっている。\n\n過去に通用したエッジの供養や、AIに異分野の知識で揺さぶりをかけるアプローチなど、人間の介在価値が再評価されている。AIが苦手とする「平均からの逸脱」や「メタゲームの設計」において、人間がどのような枠組みを構築できるかが、今後の投資AI開発における重要なテーマとなる。","importance":8},{"title":"CI/CD をコツコツ改善したら、半分の時間になった","url":"https://zenn.dev/my_vision/articles/2026-ci-improvement","source":"Zenn","published_at":"2026-12-25 16:41","genre":"web","genre_label":"Web開発・言語","headline":"CI/CD改善でデプロイ時間を6割短縮、開発効率を向上させた取り組み","summary":"開発チームがCI/CDのボトルネックを解消し、CIを4割、デプロイを6割高速化した事例。検証環境へのデプロイとE2Eテストの待ち時間を削減し、合計約30分かかっていたプロセスを11分まで短縮した。\n\n具体的な施策として、ビルドキャッシュの最適化、タスク切り替えの最小化、E2Eテストの並列実行、フロントエンドのビルドツール移行（oxfmt/oxlint）などを実施。AIを活用したコードレビューやテスト戦略の見直しも並行して進めており、開発基盤の改善がチーム全体の生産性に大きく寄与している。","importance":7},{"title":"なぜ「Muse」にハマるのか　ChatGPTに飽きた人も使い続ける3つの理由 (1/6)","url":"https://ascii.jp/elem/000/004/461/4461974/","source":"Hatena","published_at":"2026-12-25 10:29","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"MetaのAIエージェント「Muse」が支持される3つの理由","summary":"Metaが提供するパーソナルAIエージェント「Muse」が、AI初心者層も含めて急速に普及している背景を分析。モデルの性能以上に、ユーザー体験（UX）の細かな作り込みが成功の要因であると指摘する。\n\n支持される理由は、「何をすればいいか分からない」という迷いを消す能動的な提案、ユーザーの情報を勝手に覚えるメモリー機能、そしてパーソナライズされた提案の3点。ChatGPTなどの既存AIとは異なり、日常に溶け込むエージェントとしての使い勝手が、多くのユーザーを惹きつけている。","importance":9},{"title":"【GitHub Copilot】GitHubでここまでできる！HTML機能を活用して、人が見やすい開発フローを生み出そう - APC 技術ブログ","url":"https://techblog.ap-com.co.jp/entry/2026/12/25/175147","source":"Hatena","published_at":"2026-12-25 22:00","genre":"web","genre_label":"Web開発・言語","headline":"GitHub CopilotとHTMLを活用した見やすい開発フローの構築","summary":"GitHub Copilot CLIやGitHubの機能を活用し、AIとの会話や調査結果をHTML形式で共有することで、開発フローを可視化・効率化する方法を紹介。ターミナル上の長いログをブラウザで振り返ることで、情報の検索性やレビューの質を向上させる。\n\nCopilot CLIの `/share html session` コマンドや、Issue/Pull Requestへのアーティファクト活用により、チーム内での認識合わせを円滑にする。AIの作業結果を「人が見やすい」形式に変換する工夫は、開発チームの生産性を高めるための重要なプラクティスである。","importance":6},{"title":"LLM は token ID をどうやってベクトルにするのか","url":"https://zenn.dev/dt6m6t9/articles/llm-token-embedding","source":"Zenn","published_at":"2026-12-27 01:55","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"LLMがtoken IDをベクトルに変換する「埋め込み（Embedding）」の仕組み","summary":"LLMが入力された整数のtoken IDを、計算可能な小数の並びであるベクトルに変換する「埋め込み（Embedding）」のプロセスを解説。GPT-2を例に、モデルファイル内の表からtoken IDに対応する行を取り出す仕組みを具体的に説明しています。\n\ntoken ID自体には意味がなく、学習を通じて獲得されたベクトルがトークンの使われ方の情報を保持していることを示しました。また、コサイン類似度を用いて似た意味を持つトークンが空間上で近い位置にあることを確認。LLMの内部処理における数値化の基礎を理解するための技術的解説です。","importance":7},{"title":"LLM に入力した文字列がトークンになるまで","url":"https://zenn.dev/dt6m6t9/articles/llm-tokenizer-string-to-token","source":"Zenn","published_at":"2026-12-26 23:43","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"文字列がトークンに変換されるまでのtokenizerの仕組みと規則","summary":"LLMに入力された文字列が、tokenizerによってどのようにトークン化され、整数（token ID）に変換されるのかをGPT-2を例に解説。文字列をバイト列に変換し、結合規則（BPE）に基づいて段階的にトークンを生成するプロセスを詳細に追っています。\n\n語彙表の役割や、空白文字の扱い、結合規則がどのように適用されるかを技術的に説明。LLMの入力処理の根幹となるtokenizerの仕組みを理解することで、モデルが文章をどのように認識しているかの解像度を高める内容となっています。","importance":7},{"title":"Gemini Live API で音声入力アプリを自作――Rust から SDK なしで接続するときのはまりどころ5つ","url":"https://zenn.dev/zenkoku/articles/20c3ced7a3824f","source":"Zenn","published_at":"2026-12-26 22:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RustからGemini Live APIへSDKなしで接続する際の実装ポイント","summary":"公式SDKが存在しないRust環境から、WebSocketを用いてGemini Live APIの文字起こし機能を利用する方法を解説。APIとの通信仕様をキャプチャし、JSONメッセージの送受信を独自実装する際のはまりどころを5つにまとめました。\n\n特に、サーバからのバイナリメッセージの扱い、無音時の挙動、手動VAD（プッシュトゥトーク）の実装におけるactivityStart/Endの適切な制御が重要です。SDKに依存せずAPIの仕様を直接理解して実装することで、Tauriなどの環境でも柔軟にAI音声入力アプリを構築できることを示しました。","importance":7},{"title":"QAのAIエージェントエンジニアリングの理想と現実 ～制約ごとのプラクティスについて～","url":"https://zenn.dev/barus_qa/articles/8a10b397cb1789","source":"Zenn","published_at":"2026-12-26 18:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI駆動テストプロセス構築における制約とアーキテクチャ設計の現実","summary":"AIエージェントを活用したQAプロセス構築において、理想と現実のギャップを埋めるための設計思想を解説。トークン予算や既存資産、SDLCといった制約下で、いかに効率的なテストプロセスを構築するかが焦点となる。\n\nコンテキストからファクトリーエンジニアリングに至るまでの階層構造を整理し、各段階で直面する制約と対策を提示。AIの出力精度を維持しつつ、コストを最適化するためのハーネス設計や、SSoT（唯一の正となる情報源）の重要性について論じている。","importance":7}]};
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
