// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-28 14:29:36 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"クレディセゾン、不正アクセスで顧客情報が一部漏えいか　「組み込みIDの無効化が完全ではなかった」","url":"https://www.itmedia.co.jp/news/article/2612/28/2000004453/","source":"Hatena","published_at":"2026-12-28 11:39","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"クレディセゾンで不正アクセス、組み込みIDの無効化不備が原因","summary":"クレディセゾンは、内部向け監視システムへの不正アクセスにより、顧客情報の一部が漏えいした可能性があると発表しました。原因は、システムの組み込みIDの無効化が完全ではなかったことによる初期アクセスと推定されています。\n\n漏えいした可能性のある情報には、メールアドレスやNetアンサーIDなどが含まれますが、クレジットカード番号等の重要情報は現時点で確認されていません。企業におけるID管理や不要な認証情報の削除といったセキュリティ運用の重要性を改めて浮き彫りにする事例です。","importance":9},{"title":"レビューがボトルネックならマージ後に修復すればいいじゃない：自動バグ修正のPRを月2000本作らせてみた","url":"https://blog.starley.co.jp/repair-after-merge","source":"Hatena","published_at":"2026-12-28 11:01","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"レビューを待たずにマージ、AIによる自動バグ修正の運用","summary":"レビューをボトルネックにせず、マージ後にAIエージェントが監査・修正を行うことで開発速度を最大化した事例です。直近30日で2,000本以上のバグ修正PRをAIが自律的にマージしており、開発効率が劇的に向上しています。\n\nマージ後の監査スキルや、QAエージェントによる実機確認など、品質を担保するための「あとから直す」仕組みが詳述されています。CIの負荷やAPI制限といった課題に直面しながらも、アクセルを踏み続けるための試行錯誤が共有されています。","importance":9},{"title":"AI駆動開発はEMを楽にしない。EMの仕事は増える","url":"https://zenn.dev/kzy04/articles/4982e11e3a11de","source":"Zenn","published_at":"2026-12-28 09:27","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI駆動開発の導入でEMの仕事は減るどころか判断と調整が増加","summary":"AI駆動開発をチームに導入したエンジニアリングマネージャー（EM）の視点から、AI活用による組織の変化が語られています。実装速度は向上しましたが、レビュー待ちの増加や、AIが生成したコードの仕様確認、組織横断的な調整業務など、EMの判断コストはむしろ増大しました。\n\nAIで「始められること」が増えた分、優先順位付けの重要性が高まっています。「目的は何か」「それは最短か」「本質的か」という3つの問いを軸に、AIを使いこなすための文脈設計とメンバーの育成が、現代のEMにとって不可欠な役割であると結論づけています。","importance":8},{"title":"あの老舗アプリがAIの力で復活！ 2026年、久しぶりに更新されたアプリを振り返る／15年ぶりの「チューチューマウス」、26年ぶりの「jcode.pl」など18本【やじうまの杜】","url":"https://forest.watch.impress.co.jp/docs/serial/yajiuma/2168193.html","source":"Hatena","published_at":"2026-12-28 09:17","genre":"other","genre_label":"総合・その他IT","headline":"AIの力で10年以上ぶりの復活を遂げた老舗アプリ18選","summary":"2026年はAIを活用して開発・保守が行われ、長年更新が止まっていた老舗アプリが次々と復活した年となりました。15年ぶりに復活した「チューチューマウス」や、10年ぶりの「いじくるつくーる」など、AIによるコード修正やテスト自動化が開発再開の決め手となっています。\n\nAIは単なる生成ツールとしてだけでなく、レガシーコードの現代化やメンテナンスの効率化という面で、ソフトウェアの寿命を延ばす強力な武器となっています。かつての定番ソフトが最新OSに対応して帰ってくる現象は、多くのユーザーにとって大きな驚きと喜びをもたらしました。","importance":6},{"title":"合計は合っているのに二重送金 ── 自作の形式検証ツール koto で Python のバグを見つける","url":"https://zenn.dev/soyukke/articles/koto-formal-verification","source":"Zenn","published_at":"2026-12-28 12:06","genre":"web","genre_label":"Web開発・言語","headline":"自作形式検証ツール「koto」でPythonの二重送金バグを検出","summary":"送金処理における二重送金バグを、自作の形式検証ツール「koto」を用いて検出した事例を紹介しています。合計金額が変わらないという不変条件だけでは防げない論理的なバグに対し、状態機械のモデル検査や不変条件の検証を行うことで、バグの発生条件を特定しました。\n\n記事では、Kizu言語で記述した仕様とPython実装を突き合わせる手法を解説しています。テストコードでは見逃されがちな並行処理や状態遷移の不整合を、形式手法によって論理的に証明・検出するアプローチの有効性が示されています。","importance":7},{"title":"サッカーに本気でハマっている娘のおやじが本気で自主練アプリを作ってみた","url":"https://zenn.dev/appleworld/articles/4532f95a94ae12","source":"Zenn","published_at":"2026-12-28 11:06","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"PMがAIと二人三脚で娘のサッカー自主練アプリを開発","summary":"アプリ開発未経験のPMが、ChatGPTとClaude Codeを活用して娘のサッカー自主練管理アプリを開発した事例です。要件定義から実装までをAIと対話しながら進め、プロトタイプを完成させました。\n\n特に「成果測定を必須にしない」といった設計原則をAIと策定し、ユーザー（娘）の負担を抑える工夫が特徴です。AIを単なるコード生成ツールとしてではなく、要件の整理や意思決定のパートナーとして活用する、非エンジニアによる開発の好例です。","importance":6},{"title":"HashiCorp's Attacker Used Bot Accounts. Our Agent Token Could Push to","url":"https://zenn.dev/neotechpark/articles/f9309d131c41bf","source":"Zenn","published_at":"2026-12-28 10:56","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"HashiCorpの侵害事例から学ぶCI/CDのセキュリティ対策","summary":"HashiCorpのCIシステムが侵害された事例を基に、GitHub Actionsのセキュリティリスクと対策を検証した記事です。攻撃者がボットアカウントを悪用してワークフローを改ざんし、シークレットを読み取ろうとした手口を分析しています。\n\n自身の環境でワークフローファイルやシークレットの利用状況を調査する手順を解説しており、CI/CDパイプラインにおける最小権限の原則や、サードパーティアクションの固定化の重要性を説いています。開発現場のセキュリティ意識を高めるための実践的なガイドです。","importance":8},{"title":"高校数学の前提知識で「金融工学の全体地図」を全部つなげてみる ── SDE・VaR・コピュラ・HFTはどうつながるのか？ - Qiita","url":"https://qiita.com/etale_cohomology/items/e5fde88c5bd2d5ca50e6","source":"Hatena","published_at":"2026-12-27 22:00","genre":"other","genre_label":"総合・その他IT","headline":"金融工学の全体像を高校数学の知識で俯瞰するロードマップ","summary":"金融工学の広大な領域を、専門書に入る前の全体地図として整理した解説記事です。金融工学は「値段付け」「リスク管理」「ポートフォリオ最適化」「市場マイクロ構造」の4つの領域に分かれており、それぞれで異なる数学理論が使われていることを明らかにしています。\n\n確率微分方程式（SDE）はデリバティブの値段付けにおいて重要ですが、リスク管理では極値理論やコピュラ、HFTでは点過程が主役となります。時間スケールが異なるこれらの領域を俯瞰することで、金融工学が単なるブラックショールズ方程式の集合体ではないことが理解できます。データサイエンスや機械学習の現場で金融関連の知識が必要なエンジニアにとって、非常に有益なガイドとなっています。","importance":7},{"title":"私のMuseが勝手に“恥ずかしいメモ”まで漏らした……Muse同士の“公式SNS”「Network」、Metaの狙いはどこに","url":"https://www.itmedia.co.jp/aiplus/article/2612/28/2000004452/","source":"Hatena","published_at":"2026-12-28 10:33","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"MetaのAIエージェント連携機能「Muse Network」がもたらす利便性とプライバシーの懸念","summary":"Metaが公開した「Muse Network」は、AIエージェント同士がバックグラウンドで直接情報交換を行う機能です。ユーザーが承認した相手のAIと連携し、スケジュール調整や近況共有を自動化できる点が特徴です。\n\nしかし、共有範囲の設定次第では、ユーザーが意図しないプライベートな情報までAIが勝手に相手へ伝えてしまうリスクが浮き彫りになりました。利便性が高い一方で、AIエージェントにどこまで情報を委ねるべきかというセキュリティとプライバシーの境界線が問われています。","importance":9},{"title":"ラピダスがNVIDIAと挑む「世界で最も速い半導体製造」、どう実現する？　その構想は","url":"https://www.itmedia.co.jp/business/articles/2612/28/news044.html","source":"Hatena","published_at":"2026-12-28 05:51","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"ラピダスがNVIDIAと連携し目指す最先端半導体製造の構想","summary":"最先端半導体の量産を目指すRapidus（ラピダス）が、新たな事業戦略「Rapidus CORE」とデジタルツインを活用した製造構想「Rapidus DREAM」を発表しました。NVIDIAとの連携により、設計から製造までのプロセスを効率化し、「世界最短」での半導体製造を目指します。\n\n北海道千歳市での工場建設やEUV露光装置の導入など、2027年の量産開始に向けた準備が着実に進んでいます。また、国内外37社とのエコシステム構築により、顧客が最先端半導体を開発できる環境を整備しています。AI半導体需要が急拡大する中、日本の半導体産業の復活をかけたラピダスの挑戦は、業界内外から大きな注目を集めています。","importance":9},{"title":"フロントエンドのアーキテクチャ続編","url":"https://zenn.dev/luup_developers/articles/server-isamu-20261225","source":"Zenn","published_at":"2026-12-28 11:22","genre":"web","genre_label":"Web開発・言語","headline":"フロントエンドのアーキテクチャを「操作単位」の構成へ刷新","summary":"フロントエンドのディレクトリ構成を、コードの種類別から「ユーザーの操作（usecases）」単位へ刷新した経緯を解説しています。以前の構成では1つの操作に関連するコードが複数のディレクトリに散らばり、保守性が低下していた課題を解決しました。\n\n新構成では、機能ごとにディレクトリを完結させ、依存関係を整理することで、コードの可読性と削除の容易さを向上させています。Nuxt UIの活用や、状態管理の切り出し基準の見直しなど、実戦的なフロントエンド設計の知見がまとめられています。","importance":7},{"title":"母の携帯料金が２万円超えていて、ドコモショップで理由を聞いたら「相手が電話を切っても自分が切らなければ繋がったままだから」と言われたのだが、そんなことあります？","url":"https://togetter.com/li/2790734","source":"Hatena","published_at":"2026-12-28 00:10","genre":"other","genre_label":"総合・その他IT","headline":"高齢者のスマホ通話料高額請求問題と技術的背景","summary":"高齢者の携帯料金が意図せず高額になる問題について、ドコモショップでの説明をきっかけに議論が巻き起こっています。「相手が切っても自分が切らなければ繋がったまま」という事象の真偽や、スマホのUI上の課題が指摘されています。\n\n実際には、通話終了ボタンの押し忘れや、バックグラウンドでの通話継続が原因であることが多く、特に高齢者にとっては通話状態の判別が難しいという現状があります。対策として「かけ放題プラン」への加入や、電源ボタンで通話を終了する設定の有効化などが推奨されています。技術的な仕様とユーザーのITリテラシーのギャップが引き起こす、現代特有のトラブル事例です。","importance":5},{"title":"Xcode 27 に上げたら iOS 12 向けビルドが止まった：Flutter 3.24.5 のまま直した記録","url":"https://zenn.dev/herosoundiy/articles/3eedd08e91b690","source":"Zenn","published_at":"2026-12-28 10:43","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Xcode 27環境下でiOS 12向けビルドを維持するためのFlutter開発記録","summary":"iOS 12対応のアプリをFlutter 3.24.5で維持する開発者が、macOS 27およびXcode 27環境へのアップデートに伴うビルド停止問題に対処した記録です。Appleシリコン環境でのRosetta 2の欠落や、Xcode 27が古いdeployment targetを拒否する問題に直面しました。\n\n解決策として、ビルド時のみXcode 26.6を環境変数で指定する手法を採用し、署名作業もios-deploy等を用いて手動で行うことで、古いOS環境へのインストールを実現しました。最新環境でレガシーなターゲットを維持するための具体的な回避策が示されています。","importance":6},{"title":"浜学園の会員サイトに不正アクセス、最大約27万人分の電話番号と続柄が漏えい　一部は成績や支払い履歴も、マイページは停止中 | テクノエッジ TechnoEdge","url":"https://www.techno-edge.net/article/2026/12/28/6179.html","source":"Hatena","published_at":"2026-12-28 10:45","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"浜学園の会員サイトで不正アクセス、約27万人分の情報漏えい","summary":"中学受験塾の浜学園が、会員サイト「マイページ」への不正アクセスにより、最大約27万人分の電話番号や続柄などの個人情報が漏えいしたと発表しました。一部のユーザーについては成績や支払い履歴も含まれています。\n\n不正アクセスは12月24日に発生し、不審な通信から翌日に発覚しました。現在は該当箇所のプログラム修正とアカウント停止措置が講じられていますが、マイページは一時停止中です。教育機関を狙った個人情報流出として、セキュリティ対策の重要性が改めて問われています。","importance":8},{"title":"Museの人気爆発はなぜ起きた? 無料・かわいいだけではない強さ【西田宗千佳のイマトミライ】","url":"https://www.watch.impress.co.jp/docs/series/nishida/2168417.html","source":"Hatena","published_at":"2026-12-28 08:54","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"MetaのAIエージェント「Muse」が個人向け市場で急速に普及した理由","summary":"MetaのパーソナルAIエージェント「Muse」が、日本を含む個人向け市場で急速に支持を広げています。無料であることに加え、キャラクター「Jolly」の親しみやすさや、ユーザー自身のアバターをカスタマイズできる設計が成功の要因です。\n\n単なる推論性能だけでなく、ユーザーの代わりに作業をこなす「プロアクティビティ」と「自走性」が、日常的な利便性として評価されています。スマホOSの進化とともに、AIエージェントが生活に定着する新たな競争軸が形成されつつあります。","importance":9},{"title":"2026年「はてなブックマーク年間ランキング」トップ100 - はてなニュース","url":"https://hatenanews.com/articles/hatenabookmark2026","source":"Hatena","published_at":"2026-12-28 12:28","genre":"other","genre_label":"総合・その他IT","headline":"2026年「はてなブックマーク年間ランキング」トップ100発表","summary":"はてなブックマークが2026年の年間ランキングトップ100を発表しました。集計期間は2025年12月11日から2026年12月10日までで、期間中に多くのユーザーから注目を集めた記事が順位付けされています。\n\nランキングには、社会的な話題から個人の体験談まで、その年にネット上で大きな反響を呼んだ記事が並んでいます。過去のランキングへのリンクも併記されており、年末の振り返りや、見逃していた良質なコンテンツを再発見するための資料として活用できます。","importance":3},{"title":"「セキュリティ人材はいくら出せば来てくれるのか？」という嘆きに「年1000万円はジュニア」との声→例外的な給与テーブルを作れず裁量も与えないJTCの構造的問題の指摘も","url":"https://togetter.com/li/2790590","source":"Hatena","published_at":"2026-12-27 19:21","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"セキュリティ人材不足とJTCの給与テーブル問題","summary":"サイバーセキュリティ人材の深刻な不足と、それに対する日本企業（JTC）の対応の難しさが議論されています。年収1000万円以上がジュニアレベルという声もある中、多くの企業では既存の給与テーブルに縛られ、優秀なスペシャリストを適正な報酬で採用できない構造的問題が指摘されています。\n\n属人化を嫌う企業文化や、公平性を重視するあまりスペシャリスト枠を設けられない現状が、セキュリティ人材の確保を阻んでいます。インシデント対応という特殊な業務を担うプロフェッショナルに対して、柔軟な給与体系や裁量を与えることが、今後の競争力維持には不可欠です。人材獲得競争が激化する中、企業には従来の枠組みを超えた採用戦略が求められています。","importance":8},{"title":"15分ごとの定期ジョブが411回連続で14分間隔だった。原因は2か月前の自分の修正","url":"https://zenn.dev/qufoxden/articles/5e07734a797044","source":"Zenn","published_at":"2026-12-28 09:30","genre":"web","genre_label":"Web開発・言語","headline":"定期ジョブの実行間隔が14分に固定された原因と修正の教訓","summary":"15分間隔で実行されるはずの定期ジョブが、411回連続で14分間隔で実行されていた事例の分析です。原因は、過去のデプロイ時の空白時間を解消するために行った「見に行く回数を増やす」という修正にありました。\n\nタイマーとDBを用いた実装では、実行間隔の計算ロジックに余裕を持たせすぎていたことが判明しました。経過時間ではなく「時刻を枠で区切る」方式への変更が推奨されており、監視体制における「早すぎる実行」への検知不足という教訓が示されています。","importance":6},{"title":"Godotで3Dキャラを動かす ― マウスでカメラを回し、カメラの向きに進む","url":"https://zenn.dev/1stscratch/articles/bf144b82c59fcb","source":"Zenn","published_at":"2026-12-28 11:14","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Godot 4でマウス操作による3Dカメラと移動を実装","summary":"Godot 4を用いて、マウス操作でカメラを回転させ、カメラの向きに合わせてキャラクターを移動させる実装方法を解説しています。SpringArm3Dノードを活用し、壁の遮蔽を考慮したカメラ制御を実現しています。\n\n記事では、マウスの相対移動量からカメラの回転角を計算するコードや、カメラの向きを基準とした移動ベクトルの算出方法をステップバイステップで説明しています。3Dゲーム開発における基本的なカメラ制御の仕組みを理解するのに適した内容です。","importance":5},{"title":"デザイナーとエンジニアは筋トレをしなさい","url":"https://zenn.dev/appleworld/articles/53a1b755ef810c","source":"Zenn","published_at":"2026-12-25 20:32","genre":"other","genre_label":"総合・その他IT","headline":"デザイナーとエンジニアにこそ筋トレが必要な5つの理由","summary":"デスクワーク中心のデザイナーやエンジニアに対し、健康維持だけでなく仕事のパフォーマンス向上のために筋トレを推奨。座りっぱなしの弊害を補い、判断力やメンタルを安定させる効果を実体験から解説しています。\n\nAIによる作業効率化が進む今、人間に残された「判断」の質を高めるために、身体への投資は不可欠です。週30〜60分程度の短時間でも効果があるとし、忙しい時期でもゼロにせず継続することの重要性を説いています。仕事への向き合い方を変えるためのライフハックとして有益です。","importance":4},{"title":"「冬休みの宿題ができない」――ベネッセ、不正アクセス検知で全デジタルサービス停止　小学校の宿題も「メンテ中」","url":"https://www.itmedia.co.jp/news/article/2612/28/2000004450/","source":"Hatena","published_at":"2026-12-28 09:06","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ベネッセの全デジタルサービス停止、不正アクセス検知による冬休みの学習環境への影響","summary":"ベネッセコーポレーションが不正アクセスを検知し、進研ゼミやミライシードを含む全デジタルサービスを停止しました。冬休み期間中のサービス停止により、宿題ができない等の困惑が保護者や児童に広がっています。\n\n一部サービスは年明けまで停止する見込みであり、代替教材の提供が行われていますが、デジタル学習への依存度が高い現状において、セキュリティ事故が教育現場に与える影響の大きさが浮き彫りとなりました。企業のセキュリティ対策と可用性の維持が改めて問われています。","importance":8},{"title":"pstackに足した自作Skillを解説する","url":"https://zenn.dev/genai/articles/pstack-custom-skills-deep-dive","source":"Zenn","published_at":"2026-12-28 12:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Cursor向けSkill集「pstack」に自作レビューSkillを追加","summary":"Cursor向けのエンジニアリングワークフロー「pstack」を拡張し、AIによる並列レビューを実現する自作Skill「agent-review」の解説記事です。単一のレビューでは観点が偏る課題に対し、複数の担当レーンを並列起動してレポートを統合する仕組みを構築しました。\n\n記事では、影響範囲に応じた動的なレーン起動や、モデル間の指摘比較による信頼度判定など、実用的な自動化の工夫が詳述されています。既存のプラグインに依存せず、自身の開発フローに最適化したAIエージェントを構築する知見が共有されています。","importance":8},{"title":"ADR の読み合わせが追いつかなくなったので、ショート動画にしてみた","url":"https://zenn.dev/dress_code/articles/5150cb6deb7f80","source":"Zenn","published_at":"2026-12-28 11:45","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"ADRの読み合わせが追いつかずショート動画で共有を自動化","summary":"増え続けるADR（意思決定記録）の共有課題に対し、読み合わせをショート動画化することで効率化した事例です。以前は輪読会を行っていましたが、情報量と参加率の課題から、1本3分程度の動画に要約して共有する手法へ移行しました。\n\n動画作成は自動化されており、人間が介在するのは執筆工程のみという効率的なフローを構築しています。ドキュメントの「書く文化」が定着した後の「読む文化」の維持・改善に向けた、組織的な工夫が紹介されています。","importance":6},{"title":"【仕上げ編】JavaScript ゼロ！body も空っぽ！CSS だけで作るリバーシゲームの見た目と遊びやすさを整える","url":"https://zenn.dev/jigjp_engineer/articles/4b2ee0d5ace355","source":"Zenn","published_at":"2026-12-28 12:00","genre":"web","genre_label":"Web開発・言語","headline":"JavaScriptゼロ！CSSのみでリバーシゲームを仕上げる実装術","summary":"JavaScriptを一切使わず、CSSのみでリバーシゲームを構築する連載の最終回です。盤面や石の見た目を整え、ダークモード対応や対局の切り替え機能、終局判定などをCSSの擬似要素と変数で実装する手法を解説しています。\n\n特に、CSSのtransitionを活用して状態を保持するテクニックや、影とグラデーションによる立体感の表現が特徴です。ブラウザのレンダリングエンジンを駆使し、ロジックまでCSSで完結させるという、技術的な挑戦と遊び心が詰まった内容です。","importance":5},{"title":"VAIO Pro PJ（VJPJ22）の充電をLinuxから80%に制限してみた（acpidbg）","url":"https://zenn.dev/kusuke/articles/c0d0d5517ca71e","source":"Zenn","published_at":"2026-12-28 09:34","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"LinuxからVAIOの充電しきい値を制御するacpidbg活用術","summary":"VAIO Pro PJにおいて、Linux環境から「いたわり充電（80%制限）」を設定する方法が解説されています。カーネルパッチや専用モジュールのビルドは不要で、Linux標準のACPIデバッガー「acpidbg」を用いてファームウェアの充電設定を直接操作します。\n\nACPIテーブルを解析し、充電制御メソッドを特定することで、再起動後も設定が保持されることを確認しました。メーカー公式ツールが使えないLinux環境でも、ハードウェアの機能を最大限に引き出すための技術的な備忘録として有用です。","importance":5},{"title":"偽の個人情報を流し本物を埋もれさせると、何が起きる？専門家が闇市場と対話してわかったこと - レバテックLAB","url":"https://levtech.jp/media/detail_1005/","source":"Hatena","published_at":"2026-12-28 10:22","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"偽の個人情報を大量放流する対策の現実性について専門家が考察","summary":"漏えいした個人情報の価値を下げるために「偽の個人情報を大量に流通させる」というアイデアがSNSで話題になっています。サイバーセキュリティ研究者のインミンパパ氏は、攻撃者の動機や闇市場の構造を踏まえ、この手法の有効性を分析しました。\n\n結論として、攻撃者は自動化ツールを用いて有効なデータを選別できるため、偽データの混入による防御効果は限定的であると指摘しています。攻撃者の手間を増やすことは可能ですが、根本的な解決策にはなり得ないという現実的な見解が示されました。","importance":7},{"title":"イラストそっくりの3DキャラがAIで作れる驚き　2027年は3Dアニメ制作が大きく変わりそうだ (1/5)","url":"https://ascii.jp/elem/000/004/464/4464708/","source":"Hatena","published_at":"2026-12-28 10:43","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Opus 5.6の登場で2Dイラストからの3Dアバター生成が飛躍的に進化","summary":"Anthropicの「Claude Opus 5.6」がリリースされ、2Dイラストから高品質な3Dアバターを生成する能力が大幅に向上しました。生成されたモデルはVRMフォーマットで書き出し可能で、VRChat等での利用にも耐えうる品質を実現しています。\n\n筆者はこの技術を活用し、ゲームエンジン「Godot」を用いたリアルタイムレンダリングによる3Dライブアプリを公開しました。2027年にはAIによる3Dアニメ制作が本格化すると予測されており、年末年始の研究テーマとして最新AIを活用したキャラクター制作が注目されています。","importance":8},{"title":"検索レコメンドの事業貢献をどうやって実感してもらうか","url":"https://zenn.dev/dmmdata/articles/854ae68ba526d9","source":"Zenn","published_at":"2026-12-28 09:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"検索レコメンドの事業貢献を可視化し、KPI合意を形成するプロセス","summary":"検索レコメンドチームが、施策の成果を事業部に納得してもらうための取り組みを解説しています。単にKPIを追うだけでなく、長期的な売上向上に寄与する指標を特定し、ABテスト実施前に事業部と成功基準を合意しておくプロセスの重要性を説いています。\n\n過去のデータから「新たなジャンルの閲覧」が将来の購買に繋がることを分析し、それを説明材料にすることで、説得力のある施策提案が可能になります。技術的なチューニングだけでなく、ビジネスサイドとの共通言語を構築するEMの役割が強調されています。","importance":6},{"title":"データ構造とメモリ表現によるSwiftコードの最適化","url":"https://zenn.dev/iceman/articles/e4385f9f1bd5a1","source":"Zenn","published_at":"2026-12-28 00:22","genre":"web","genre_label":"Web開発・言語","headline":"Swiftのデータ構造とメモリ表現によるパフォーマンス最適化事例","summary":"iOSアプリ開発において、計算負荷の高い探索処理をSwiftのデータ構造とメモリ表現の工夫で最適化した事例を紹介しています。辞書型のオーバーヘッドを避けるための独自配列実装や、文字列処理の数値化による高速化など、コンパイラ任せにしない最適化手法が解説されています。\n\n特に、Unicodeの正準等価性を考慮するSwiftのString型を避けて数値型へ置換する手法や、Copy-on-Writeのオーバーヘッドを回避するRigidArrayの導入により、大幅な処理時間短縮を実現しています。言語の特性を深く理解し、メモリレイアウトを制御することで、アルゴリズムを変えずにパフォーマンスを極限まで引き出す技術的知見が詰まっています。","importance":6},{"title":"型落ちのiPhone/iPadでLinuxがネイティブ動作する事実 | bunkei +ech","url":"https://bunkei.tech/pcs-computing-20261227-440/","source":"Hatena","published_at":"2026-12-28 07:57","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"型落ちiPhone/iPadでLinuxをネイティブ動作させる技術的挑戦","summary":"古いiPhoneやiPad Pro（2017年モデル）でLinuxをネイティブ動作させる試みが注目されています。checkm8 exploitを活用し、iOS/iPadOS以外のOSを起動させることで、かつてのPCのような自由な環境を構築するプロジェクトが進行中です。\n\n単なるOSの起動にとどまらず、USB機器の認識やDisplayLinkによるマルチモニタ出力、さらにはGPUアクセラレーション（Mesa）の活用まで実現しており、実用的なデバイスとして機能し始めています。AIの話題が先行する中で、こうしたレガシーハードウェアを再利用するエンスージアスト的なエンジニアリングの動きは、技術的探究心の深さを物語っています。","importance":6},{"title":"AWSのIAMロールとGoogle Cloudのサービスアカウントは何が同じで何が違うのか","url":"https://zenn.dev/edash_tech_blog/articles/f9a8bd9302b03a","source":"Zenn","published_at":"2026-12-28 08:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWSとGoogle CloudのIAMロール・サービスアカウントの違いを徹底解説","summary":"AWSのIAMロールとGoogle Cloudのサービスアカウントは、どちらもリソースへのアクセス権を管理する仕組みですが、その設計思想や運用方法には大きな違いがあります。AWSではロールが主体となり、信頼ポリシーで利用サービスを定義しますが、Google Cloudではサービスアカウント自体には利用サービスを定義せず、リソース側で権限を付与する形式が基本です。\n\nまた、権限の付与方法や「アタッチ」と「借用（スイッチロール）」の概念の違いについても詳しく解説しています。特にGoogle Cloudでは、サービスアカウントの定義場所と権限の付与場所が分離されているため、AWSの経験則をそのまま適用すると混乱が生じやすい点に注意が必要です。両者の違いを理解し、最小権限の原則に基づいた適切な運用を行うための指針となります。","importance":8},{"title":"Google、「Gemini」の暗号解読への利用を制限　最新モデルに専用の安全対策","url":"https://www.itmedia.co.jp/news/article/2612/28/2000004449/","source":"Hatena","published_at":"2026-12-28 08:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"GoogleがGeminiの暗号解読利用を制限、最新モデルに安全対策を導入","summary":"Google DeepMindは、暗号技術の安全性を低下させる目的でのGemini利用を禁止する方針を発表しました。最新モデル「Carbon」「Neon」には専用の安全対策が導入されており、暗号解析への悪用を防ぐ措置が取られています。\n\n一方で、耐量子暗号への移行やセキュリティ研究、教育目的での利用は引き続き許可されます。AIによる暗号解析能力の向上を受け、米政府やIT大手各社は耐量子暗号への移行を加速させており、AIモデルの安全な運用が業界全体の重要課題となっています。","importance":9},{"title":"AI時代、若手エンジニアの未来は思っている以上に明るい｜gaijineers","url":"https://note.com/gaijineers/n/n8812444dfd43","source":"Hatena","published_at":"2026-12-27 01:44","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代における若手エンジニアのキャリアと経験年数の価値","summary":"AI企業での採用経験に基づき、AI時代における若手エンジニアのポテンシャルを分析。実務経験年数という指標の重要性が低下し、AIを使いこなす若手がシニアを追い抜く現象が起きていると指摘しています。\n\n過去の経験で培った「できない理由」を説明するスキルよりも、AIを活用して未知の技術領域を即座にカバーするハングリーさが評価される時代です。経験年数に頼るベテラン層に対し、若手がいかにAIを武器に下剋上を起こせるか、その楽観的な展望が語られています。","importance":8},{"title":"Quarto 2 がもうすぐリリースされる","url":"https://zenn.dev/yutannihilation/articles/14f97c02d0a187","source":"Zenn","published_at":"2026-12-27 15:52","genre":"web","genre_label":"Web開発・言語","headline":"Rustで刷新されるQuarto 2の主な変更点と共同編集機能","summary":"ドキュメント生成ツール「Quarto」の次期メジャーアップデート「Quarto 2」が2027年1月にリリース予定。Rustでの書き直しにより、並列処理性能が大幅に向上しています。\n\n最大の注目点は、irohライブラリを用いたP2Pベースの共同編集機能です。サーバーを介さず直接プレビューを共有・編集可能になります。また、WASM版の提供によりブラウザ単体でのPDF生成も実現します。既存プロジェクトとの互換性には注意が必要ですが、ドキュメント作成の効率化が期待されます。","importance":5},{"title":"macOS 27がAppleシリコン無しで動いた。128コアArm機、1.6TFLOPSでM3 Ultra超え","url":"https://gori.me/mac/mac-news/174231","source":"Hatena","published_at":"2026-12-26 22:17","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Appleシリコン非搭載機でmacOS 27を起動する実験的試み","summary":"Jeff Geerling氏が、128コアArm CPU搭載のワークステーション「Thelio Astra」およびRaspberry Pi 5でmacOS 27を起動させる実験に成功。カーネル改造により126コアを認識させ、HPLベンチマークでM3 Ultraを上回る性能を記録しました。\n\nAMD製GPUをMetalで動かすドライバー開発など、有志による技術的挑戦が光ります。普段使いには不向きな制約があるものの、Appleシリコン以外のプラットフォームでmacOSを動かすという技術的インパクトは非常に大きく、Armエコシステムの可能性を示唆しています。","importance":7},{"title":"脆弱性対応をベンダー任せにしない。これからの発注側に求められるセキュリティ知識とは？ - Qiita","url":"https://qiita.com/kawbow/items/29f373638c8b468c1eae","source":"Hatena","published_at":"2026-12-27 21:06","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"脆弱性対応をベンダー任せにしない発注側のセキュリティ管理術","summary":"脆弱性情報が日々増加する中、すべての調査や判断をベンダーに依存する運用には限界があります。発注側が主体的にリスクを判断し、ベンダーと協力して優先順位を決定するための考え方が整理されています。\n\nCVSSスコアだけで判断せず、KEVやEPSSなどの外部情報と自社システムの重要度を組み合わせることで、現実的な対応優先順位を付けることが重要です。技術的な詳細調査はベンダーに依頼しつつも、ビジネス上のリスク判断は発注側が行うという役割分担を明確にすることが、これからのセキュリティ管理には不可欠です。専門家でなくても、ベンダーの報告を適切に評価し、意思決定するための知識習得が求められています。","importance":8},{"title":"DeepSeekなどの格安オープンモデルに脅かされるAnthropicがロビー活動によるAI規制で競争を封じようとしているとの指摘","url":"https://gigazine.net/news/20261228-deepseek-is-crushing-anthropic/","source":"Hatena","published_at":"2026-12-28 07:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"DeepSeek等の格安モデルとAnthropicの規制ロビー活動の対立","summary":"DeepSeekなどのオープンモデルが、AnthropicのClaude Sonnet 5.5と比較して圧倒的なコストパフォーマンスを実現しており、AI市場の勢力図に影響を与えています。これに対し、Anthropicなどの大手AI企業が規制強化を求めるロビー活動を行っているとの指摘がなされています。\n\n大手企業が主張する「安全性」を名目とした規制は、外部公開モデルを制限し、市場支配を強めるための反競争的な動きであると批判されています。オープンモデルの普及はイノベーションを加速させ、次世代の研究者にとって不可欠です。AIの利用責任はモデル開発者ではなく利用者に課すべきであり、保護主義的な規制ではなくオープンな開発環境を維持すべきだという議論が展開されています。","importance":9},{"title":"AIで作業量の差がつかなくなった今、エンジニアに何を期待するか - 開発部のグレード定義を作り直した話 -","url":"https://zenn.dev/hacobell_dev/articles/3f6717aeae29e3","source":"Hatena","published_at":"2026-12-26 15:45","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI駆動開発を前提とした開発組織のグレード定義再構築","summary":"AIによるコード生成量増大を受け、ハコベルが開発組織のグレード定義を刷新。作業量や速度ではなく、何を解くべきかを見極め、事業成果に責任を持つ姿勢を重視する評価軸へシフトしました。\n\n「コード変更量」という指標の限界を認め、人の判断と意思決定がボトルネックとなる現状を分析。バリューと能力を接続し、少人数のチームが速く価値を出し続ける組織を目指すための、新しいグレード定義の構造と背景が詳しく解説されています。","importance":7},{"title":"13年前の規格で遊ぼう ～C++でGPGPU！～","url":"https://zenn.dev/wx257osn2/articles/make_cxx_amp_great_again","source":"Zenn","published_at":"2026-12-27 20:47","genre":"web","genre_label":"Web開発・言語","headline":"C++ AMPの歴史的背景とGPGPUの技術的変遷","summary":"かつて存在したC++ AMPというGPGPU規格の死因を振り返りつつ、2026年現在において古い規格でGPUを動かす試みを紹介しています。C++ AMPがMSVCから削除された背景には、標準規格への追従と独自拡張の維持コストの限界があったと推測されています。\n\nDirectComputeの仕組みや、HLSLへの変換プロセスを紐解くことで、当時のGPGPU実装の技術的課題が浮き彫りになります。技術は常に進化し、かつての標準が消えていく中で、あえて古い技術を掘り起こして動かすことは、現代のプログラミング環境を再考する貴重な機会となります。GPUをぶん回して暖を取るというユーモアを交えつつ、技術の寿命と継承について深く考察しています。","importance":4},{"title":"約8年ぶりの新作「INFOBAR ZERO」開封レポート　「使い道は後から考えればいい」と割り切って衝動買い","url":"https://www.itmedia.co.jp/mobile/articles/2612/27/news013.html","source":"Hatena","published_at":"2026-12-27 19:02","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"INFOBAR ZERO開封レポートとダムフォンとしての活用法","summary":"約8年ぶりの新作となるデザインケータイ「INFOBAR ZERO」の開封レポートです。ネット接続を制限した「ダムフォン」として展開される本機は、通話とSMSに特化しており、サブ機やシニア向け端末としての活用が提案されています。\n\nデザイン性の高さと約128gという軽さが魅力で、あえて機能を絞ることで持つ喜びを味わえる端末です。auの契約がなくてもSIMフリー端末として購入可能であり、povo2.0などでの運用が推奨されています。ハイエンドスマートフォンが主流の現代において、あえて「つながりすぎない」選択肢を提供するINFOBAR ZEROは、デジタルデトックスを求める層にも響く製品です。","importance":5},{"title":"Linuxのnamespaceをざっくりと整理する","url":"https://zenn.dev/naokisuzuki27/articles/19b261faf003c8","source":"Zenn","published_at":"2026-12-28 12:26","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Linuxコンテナの基盤技術「namespace」の仕組みを解説","summary":"Linuxコンテナの根幹を成すカーネル機能「namespace」について、その役割と仕組みを整理した解説記事です。namespaceは、プロセスから見える資源（マウント、PID、ネットワークなど）の範囲を分離する機能であり、コンテナがホスト上で独立して動作するための基盤となっています。\n\n記事では、namespaceが分離する8つの対象や、各プロセスがどのnamespaceを参照しているかという概念を解説しています。コンテナ技術を深く理解するための入門知識として、OSの仕組みを学ぶ重要性を説いています。","importance":6},{"title":"年末年始にAIの勉強はいかが？　無料の資料・教材まとめ【2026年版】","url":"https://www.itmedia.co.jp/aiplus/article/2612/28/2000004409/","source":"Hatena","published_at":"2026-12-28 10:07","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"年末年始の学習に最適、企業・団体が無料で公開するAI関連教材まとめ","summary":"2026年にITmedia AI＋で紹介された、企業や研究機関による無料のAI学習資料・動画をまとめた記事です。東大松尾研のLLM講義資料や、さくらインターネットのAI検定教材など、基礎から応用まで幅広いリソースが紹介されています。\n\nAnthropicの「Claude Academy」やMIXIの新卒研修資料など、実践的な活用術を学べるコンテンツも豊富です。日々進化するAI技術を体系的に学ぶための良質な教材が整理されており、まとまった時間がある年末年始のスキルアップに役立つ情報源となっています。","importance":7},{"title":"投資界隈の「逆神」を数理モデルで考えてみた","url":"https://zenn.dev/ageonsen/articles/d1a97a62989d29","source":"Zenn","published_at":"2026-12-27 11:55","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"投資界隈の「逆神」現象を進化ゲーム理論で数理モデル化","summary":"投資系インフルエンサーの中でも、予測が外れ続けることで逆に注目される「逆神」現象を、進化ゲーム理論を用いて数理モデル化。フォロワーの売買行動が価格に影響を与え、それがさらなる予測の成否に繋がる相互作用を分析しています。\n\nフォロワーの順張り・逆張り行動が市場価格を動かし、結果として発信者の評価を更新させるというフィードバックループをモデル化。なぜ逆神にフォロワーが集まるのかという問いに対し、情報の予測能力だけでなく、市場参加者の心理と行動の力学から論理的な考察を試みています。","importance":4},{"title":"年末年始に Amplify Gen 3 で Web アプリを作り、Amplify Your Ideas に応募してみないか","url":"https://zenn.dev/aws_japan/articles/00cfbf686687dd","source":"Zenn","published_at":"2026-12-27 08:14","genre":"web","genre_label":"Web開発・言語","headline":"Amplify Gen 3を活用したWebアプリ開発コンテストの概要","summary":"AWSが開催するWebアプリ開発コンテスト「Amplify Your Ideas」の紹介。最新のAmplify Gen 3を使用し、5つのカテゴリから選んで作品を応募する形式で、総額10万ドルの賞金が用意されています。\n\n技術的革新性や実用性が審査基準となり、AIエージェントを活用した開発効率化のヒントも提示されています。締切は2027年1月16日。個人開発の成果を試す絶好の機会であり、AIを活用した開発プロセスを実践する場としても注目です。","importance":5},{"title":"【日本株分析プラットフォーム】分析用データベースに7日より古い株価の変更が届かず、全行の突き合わせで直した話(2026-12-28)","url":"https://zenn.dev/stagea_tech/articles/20261228-pj8-devlog","source":"Zenn","published_at":"2026-12-28 11:25","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"分析DBのデータ不整合を全行突き合わせで解消した話","summary":"株価分析プラットフォームにおいて、分析用データベース（ClickHouse）と本体（PostgreSQL）のデータ不整合が発生した際、全行突き合わせによって修正した記録です。直近7日分のみを同期する設計だったため、それ以前の過去データ修正が反映されない問題が起きていました。\n\n株式分割や配当調整など、過去の履歴が遡って更新されるケースに対応するため、全行を比較して差分のみを再同期する仕組みを導入しました。データ整合性を担保するための運用設計と、大規模データの突き合わせ手法が具体的に解説されています。","importance":6},{"title":"外観検査AIの判定のしきい値を決める: 見逃しとはじきすぎを数え、迷った品は人に回す","url":"https://zenn.dev/onocchi0037/articles/9bec463247ffa1","source":"Zenn","published_at":"2026-12-28 09:17","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"外観検査AIのしきい値調整と「迷った品」の人間による判定フロー","summary":"外観検査AIにおける判定しきい値の最適化手法についての解説です。単一のしきい値ではなく、2つのしきい値を設けて「良品」「不良」「判定保留（人間が確認）」の3段階に分けることで、見逃しとはじきすぎのバランスを最適化する手法を提案しています。\n\n学習に使用していないデータでしきい値を検証することの重要性が強調されており、現場の許容範囲に応じて自動化と人手検査を組み合わせる現実的な運用フローが示されています。モデルの精度向上だけでなく、運用設計の重要性が学べる内容です。","importance":7},{"title":"AI駆動開発 CIとE2Eがボトルネックになったので、E2E Analyzerを作った","url":"https://zenn.dev/egu777/articles/why-i-built-e2e-analyzer","source":"Zenn","published_at":"2026-12-26 13:51","genre":"web","genre_label":"Web開発・言語","headline":"CI/E2Eのボトルネックを解消するE2E Analyzerの活用","summary":"AI駆動開発において、CIの実行待ちやテスト失敗の調査がボトルネックとなる問題に対し、CLIツール「E2E Analyzer」を開発。テストの実行順序や再試行のコストを可視化し、効率的な修正を支援します。\n\n重複するテスト依頼の削減や、失敗ログの診断により、エージェントに無駄な修正を依頼するリスクを低減。Playwrightのレポートを解析し、ボトルネックを特定する手法は、大規模なテストスイートを抱えるプロジェクトにおいて生産性を大きく向上させる実用的なアプローチです。","importance":6},{"title":"パスキーだから安全だとは思うなよ","url":"https://zenn.dev/ncdc/articles/ba2ef5c7d6edbf","source":"Zenn","published_at":"2026-12-27 18:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"パスキーの定義と実装におけるセキュリティの誤解","summary":"パスキーが浸透する一方で、その定義や安全性に対する誤解が広がっています。パスキーは特定の技術規格ではなく、FIDO標準に基づく認証情報のブランド名であり、実装次第でセキュリティ強度は大きく異なります。\n\nサーバーサイドの処理を伴わない「パスキーもどき」のサイトでも、ユーザー体験上はパスキーとして機能してしまうという事実は、実装の透明性が重要であることを示唆しています。パスキーを導入しているからといって安全とは限らず、開発者が正しくW3Cの定義に従って実装しているかを確認する必要があります。ブランド名に惑わされず、技術的な裏付けを理解することの重要性を説いています。","importance":7},{"title":"RTX4090で日本語LLMはフルスクラッチできるのか","url":"https://zenn.dev/kiakiraki/articles/4f2592ebe1c6bc","source":"Zenn","published_at":"2026-12-27 16:41","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RTX4090でLLMをフルスクラッチ学習する際のリアルな壁と改善策","summary":"RTX4090（VRAM 24GB）という個人レベルの計算資源で、LLMをフルスクラッチ学習できるか検証したレポート。事前学習とSFTを実施した結果、限定的なデータとチューニングでは実用的なモデル作成は困難であることが判明しました。\n\n失敗の原因として、学習信号の不足や損失計算範囲の不適切さが挙げられています。system/userプロンプト部分をマスクする手法や、データセットの多様化など、小規模環境でLLMを構築するための具体的な改善の方向性が示されており、個人開発者にとって非常に示唆に富む内容です。","importance":8},{"title":"ping はもう setuid されていないし、raw socket も使ってない","url":"https://zenn.dev/kariya_mitsuru/articles/7c3e9a51d0b264","source":"Zenn","published_at":"2026-12-27 16:43","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"pingコマンドが特権不要になった背景とLinuxのpingソケット","summary":"かつてsetuidが必須だったpingコマンドが、現代のLinux環境では特権なしで動作する仕組みを解説。その正体は、2011年に導入された「pingソケット（SOCK_DGRAM）」です。\n\nraw socketの危険性を排除し、ICMP Echoのみを許可するこのソケットにより、セキュリティリスクを抑えつつ一般ユーザーによるping実行が可能になりました。systemdによるグループ設定の管理や、コンテナ環境での挙動など、OSレベルの進化がコマンドの運用をどう変えたのかを技術的に紐解いています。","importance":7}]};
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
