// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-06 22:03:01 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"AI企業が開示した暗号解析進展と耐量子暗号への移行前倒しについてまとめてみた - piyolog","url":"https://piyolog.hatenadiary.jp/entry/2026/12/06/182337","source":"Hatena","published_at":"2026-12-06 19:14","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AI企業が暗号の脆弱性を発見、耐量子暗号への移行を前倒しへ","summary":"OpenAIとAnthropicの研究者が、インターネット通信を保護する暗号技術の一部に脆弱性を発見したと公表しました。両社は差し迫った脅威ではないとしつつも、米政府の勧告を受け、耐量子暗号（PQC）への移行計画を2027年上半期へと大幅に前倒しすることを決定しました。\n\nこの発見は、AIモデルが数学的な難問を解く能力を示した一例であり、NSA（米国家安全保障局）は重要インフラ保護のため、企業や組織に対して耐量子暗号への即時移行を強く推奨しています。Mozillaなどのブラウザベンダーも対応を急いでおり、インターネットのセキュリティ基盤を量子計算機時代へ適応させる動きが加速しています。","importance":10},{"title":"Fable 5.2のReact習熟度を測ったら限界突破した","url":"https://zenn.dev/uhyo/articles/react-profession-bench-22","source":"Zenn","published_at":"2026-12-06 16:10","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Fable 5.2がReact習熟度ベンチマークで最高スコアを記録","summary":"Claudeシリーズの最新モデル「Fable 5.2」のReact習熟度を測定した結果、effort=high設定において前王者のOpus 5.5を上回り、新たな最高スコアを記録しました。特にコンポーネント設計以外のカテゴリで高水準な性能を示しています。\n\n一方で、最上位のeffort=max設定では1ターンの出力上限（128Kトークン）に達する実装失敗が見られるなど、極めて高度な推論を行っていることが示唆されました。コストと精度のバランスを考慮しつつ、AIエージェントによる開発支援能力が着実に向上していることが証明された形です。","importance":8},{"title":"My second-hand 5G router came with a Tailscale backdoor named after me","url":"https://blog.euhe.eu/posts/second-hand-router-backdoor/","source":"Hatena","published_at":"2026-12-06 09:23","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"中古5Gルーターに仕込まれていたTailscaleバックドアの解析と対策","summary":"中古で購入したTelstra 5Gルーターに、購入者の名前を冠したTailscaleのバックドアが仕込まれていた事例が報告されました。ルーターは購入前から第三者のTailscaleネットワークにエグジットノードとして接続されており、LANへのアクセス権限が与えられていました。\n\nさらに、パスワードなしのrootシェルが全インターフェースで待機しているなど、ファームウェア自体にも深刻な脆弱性が存在していました。中古ネットワーク機器の購入時には、ファームウェアの完全な初期化やOpenWrtへの書き換えなど、徹底したセキュリティ対策が必要であることを示唆しています。","importance":9},{"title":"OpenAI「P=BQP証明」説で量子株・ビットコイン急落、研究者は否定（ビジネス＋IT） - Yahoo!ニュース","url":"https://news.yahoo.co.jp/articles/f707798eed00754dfbd44bf052ad224fb231179f","source":"Hatena","published_at":"2026-12-05 21:54","genre":"other","genre_label":"総合・その他IT","headline":"OpenAIのP=BQP証明説を巡る騒動と現代暗号への影響","summary":"OpenAIが計算量理論の難問「P=BQP」を証明したという未確認情報が拡散し、量子関連銘柄やビットコインが急落する騒動が発生しました。OpenAIの研究者らは直ちにこれを否定し、現時点で公式声明はありません。\n\nこの騒動は、現代の暗号技術が量子コンピューターの脅威に対してどれほど脆弱かという市場の不安を浮き彫りにしました。技術的な真偽以上に、耐量子暗号への移行やセキュリティ対策の重要性が改めて再認識されるきっかけとなりました。","importance":9},{"title":"TrustedHTML - Web API | MDN","url":"https://developer.mozilla.org/ja/docs/Web/API/TrustedHTML","source":"Hatena","published_at":"2026-12-06 18:15","genre":"web","genre_label":"Web開発・言語","headline":"TrustedHTMLインターフェイスの概要とDOMベースXSS対策","summary":"TrustedHTMLは、Web開発においてDOMベースのクロスサイトスクリプティング（XSS）脆弱性を防ぐための「信頼型API」インターフェイスです。開発者はTrustedTypePolicy.createHTML()を通じて、安全にレンダリング可能な文字列オブジェクトを作成できます。\n\nこのオブジェクトは作成後に変更不可であり、Element.innerHTMLなどの注入先に安全に挿入できるため、悪意のあるスクリプトの実行を確実に防止します。最新のブラウザやWebワーカー環境で利用可能であり、セキュアなフロントエンド開発における重要な標準技術となっています。","importance":6},{"title":"PRレビューのダブルミートプロキシ問題","url":"https://zenn.dev/karamage/articles/9448158b5e898f","source":"Zenn","published_at":"2026-12-05 17:02","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIエージェント時代のコードレビュー「ダブルミートプロキシ」問題","summary":"AIが生成したコードを人間が理解せずにレビューし、指摘もAIに任せる「ダブルミートプロキシ」現象がGitHub上で増えています。AIによる膨大なPR量に対し、人間が全てを精査するのは物理的に不可能です。\n\n解決策として、人間がループの外へ降り、AI同士で検証・修正を完結させる「自律閉ループ」の構築が提案されています。人間はAIが正しく動くための環境整備や検証スキームの構築に注力すべきという、開発組織のあり方への提言です。","importance":9},{"title":"AnthropicとOpenAIが共同声明　AIによる暗号の弱点発見は「差し迫った脅威ではない」としつつ自社のPQC移行を前倒し","url":"https://www.itmedia.co.jp/news/article/2612/06/2000003749/","source":"Hatena","published_at":"2026-12-06 07:47","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AnthropicとOpenAIがAIによる暗号弱点発見を受け耐量子暗号移行を前倒し","summary":"AnthropicとOpenAIは、未公開AIモデルのテスト中に既存の暗号技術の基盤となる数学的弱点を発見したと共同声明を発表しました。一般市民への差し迫った脅威ではないとしつつも、米国家安全保障局（NSA）の勧告を支持し、耐量子暗号（PQC）への移行を2027年前半に大幅前倒しすることを決定しました。\n\nAIの急速な進歩が暗号技術の安全性に新たな課題を突きつけており、開発企業と政府が連携して防御策を講じる重要性が浮き彫りになりました。両社は研究成果へのアクセスを制限し、商用モデルの安全対策を強化しています。","importance":10},{"title":"仕様書を、AI が読める形にした：取得・整形・振り分けの設計","url":"https://zenn.dev/mediba/articles/8ac621d40b67da","source":"Hatena","published_at":"2026-12-06 13:59","genre":"other","genre_label":"総合・その他IT","headline":"AIエージェントが仕様書を正しく探索するための設計手法","summary":"社内のwikiに散乱する仕様書をAIが正確に探索・理解できるようにするための、ローカルMarkdown化と管理設計の手法です。AIが根拠のない推測で回答するリスクを抑え、回答の根拠を人間が確認できるようにすることを目標としています。\n\nwikiから取得した仕様書を整形し、ディレクトリごとに「AGENTS.md」を配置することで、Claude CodeなどのAIエージェントに作業の前提や探索の起点となる指示を伝えます。既存の開発環境と親和性が高く、Gitで履歴管理も可能なため、導入コストを抑えつつAIの回答精度を向上させる現実的なアプローチです。","importance":6},{"title":"英MI6長官、AIの「再帰的自己改善」が目前に迫っていると警告　開発企業に3つの要請","url":"https://www.itmedia.co.jp/news/article/2612/06/2000003754/","source":"Hatena","published_at":"2026-12-06 15:57","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"英MI6長官がAIの「再帰的自己改善」のリスクと対策を警告","summary":"英MI6のメトレウェリ長官は、AIが自らの能力を向上させる「再帰的自己改善（RSI）」が目前に迫っており、サイバー混乱を招く恐れがあると警告しました。これに対し、AI開発企業へ3つの安全対策を要請しています。\n\n具体的には、公開前の第三者による安全性評価、攻撃能力の高いモデルの防御側への優先提供、そして人間の監督維持を求めています。AIによる暗号技術への脅威が現実味を帯びる中、国際的な協力体制と開発企業による責任あるAI開発が、国家安全保障の観点から急務となっています。","importance":9},{"title":"履歴学習を実現するニューラルかな漢字変換モデル「nagamochi-v1」","url":"https://zenn.dev/azookey/articles/1f566c7167b6e4","source":"Zenn","published_at":"2026-12-06 11:01","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"履歴学習を改善したニューラルかな漢字変換モデル「nagamochi-v1」","summary":"かな漢字変換アプリ「azooKey」向けに、履歴学習を大幅に改善した新しいニューラルモデル「nagamochi-v1」が構築されました。従来のGPT-2ベースのモデルでは困難だった、ユーザーの入力履歴を反映した変換精度の向上が実現されています。\n\nnagamochi-v1では、RNNの一種であるRWKV-7アーキテクチャを採用することで、長文脈の言語モデリングを効率化しました。これにより、変換速度を維持しながら、個々のユーザーの入力傾向を学習し、よりパーソナライズされた快適なかな漢字変換体験を提供することが可能になりました。","importance":6},{"title":"ISUCON 2026 Perl実装の技術選定 あるいはPerlでの非同期Webアプリケーションについて - 酒日記 はてな支店","url":"https://sfujiwara.hatenablog.com/entry/perl-async-await","source":"Hatena","published_at":"2026-12-06 09:43","genre":"web","genre_label":"Web開発・言語","headline":"ISUCON 2026のPerl実装がKossyからMojoliciousへ移行した理由","summary":"ISUCON 2026の参考実装において、長年採用されていたKossyからMojoliciousへの移行が行われました。背景には、今回の問題で初期状態からSSE（Server-Sent Events）が採用されており、従来のprefork型サーバーではワーカー不足に陥るという技術的課題がありました。\n\nMojoliciousとMojo::Pgを組み合わせ、Future::AsyncAwaitを活用することで、必要な箇所のみを非同期処理化し、効率的なリソース管理を実現しました。また、PSGIの後継を目指す非同期Webアプリケーション仕様「PAGI」の登場など、Perlにおける非同期開発環境の進化も注目されています。","importance":7},{"title":"2026年版 PDE（Personal Development Environment）のすすめ:私こそが工場長だぞ - じゃあ、おうちで学べる","url":"https://syu-m-5151.hatenablog.com/entry/2026/12/04/220721","source":"Hatena","published_at":"2026-12-04 23:52","genre":"other","genre_label":"総合・その他IT","headline":"2026年版のPDE：AI時代におけるソフトウェア工場の工場長としての役割","summary":"PDE（Personal Development Environment）の概念を拡張し、AI時代におけるエンジニアの役割を「ソフトウェア工場の工場長」と定義する考察記事です。\n\n単にエディタ環境を整えるだけでなく、AIに複数の実装を並行して任せ、その成果を判断・評価するフローの構築こそが現代のPDEであると説いています。AIがコードを書く時代において、エンジニアの仕事は「良いソフトウェアを作るための工場を設計し、その成果を責任を持って確かめること」にシフトしていると強調しています。","importance":6},{"title":"業務理解をSkill化し、二度と考えなくてよい状態へ。開発投資に充てる割合を50%増やした話 - Speee DEVELOPER BLOG","url":"https://tech.speee.jp/entry/solve-once-never-again","source":"Hatena","published_at":"2026-12-06 11:31","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"定常業務をSkill化し開発投資時間を4割から6割へ引き上げた事例","summary":"開発基盤チームが依頼対応に追われる状況を脱却し、開発投資の時間を増やすために取り組んだ業務改善の記録です。当初の「全自動化」構想は要求整理の難しさから失敗しましたが、個別の定常業務を「Skill（AI向け手順書）」として型化する方針へ転換しました。\n\nClaude Codeを活用し、毎回同じ作業をAIに実行させることで、人間が考える工数を削減しました。この結果、定常業務を効率化し、基盤の価値を高める投資時間を約4割から6割近くまで引き上げることに成功しました。現場の課題を一つずつ丁寧に型化するアプローチの有効性が示されています。","importance":7},{"title":"Aurora MySQL のシャーディング検証","url":"https://zenn.dev/shinji_bk/articles/60ee2ce9a6796a","source":"Zenn","published_at":"2026-12-06 17:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Aurora MySQLのシャーディングによる書き込み性能検証","summary":"Aurora MySQLにおける書き込み性能の限界と、シャーディングの効果を検証した技術レポートです。単一のWriterインスタンスでは、保存の返事待ち（コミット待ち）や行ロックがボトルネックとなり、処理能力に限界があることが確認されました。\n\n検証の結果、DBを2台に分割することで書き込み性能は理論通り2倍に向上しましたが、全員が同一行を更新するような競合環境では分割の効果が得られないことも判明しました。DBの内部処理であるロックやAZ間の同期待ちを理解し、負荷特性に応じた適切なアーキテクチャ選定を行う重要性が示されています。","importance":7},{"title":"米AI、ネットの脆弱性発見　大手2社が声明、将来的に影響も（共同通信） - Yahoo!ニュース","url":"https://news.yahoo.co.jp/articles/973496e0defe4ffbf6e36c7163220e6239f66f8e","source":"Hatena","published_at":"2026-12-06 11:19","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"米AI大手2社が暗号技術の脆弱性を発見、政府と連携し対応","summary":"AnthropicとOpenAIが、先端AIモデルのテスト中にインターネットの暗号技術に関する脆弱性を発見しました。両社は即時の脅威ではないとしつつも、米政府へ報告し、耐量子暗号への移行計画を前倒しすることを発表しました。\n\nこの事態を受け、NSAは政府機関や企業に対し、次世代暗号技術への移行を強く要請しています。AIの進化が既存のセキュリティ基盤を揺るがす可能性が現実のものとなっており、ビジネス取引や通信の秘密を守るための技術的転換が急ピッチで進められています。","importance":9},{"title":"Pornhubが『GTA6』発売1時間後にアメリカからのアクセスが激減したことを明らかに","url":"https://gigazine.net/news/20261206-gta-6-pornhub-traffic/","source":"Hatena","published_at":"2026-12-06 11:01","genre":"other","genre_label":"総合・その他IT","headline":"GTA6発売でPornhubの米国アクセスが激減、ゲームの影響力証明","summary":"2026年11月19日に発売された『グランド・セフト・オートVI（GTA6）』の影響により、世界最大級の成人向けサイトPornhubの米国からのアクセスが発売直後に急減したことが明らかになりました。\n\n発売時刻には通常を7.5％下回り、その後もアクセスが低迷する時間帯が発生しました。また、サイト内での「GTA6」関連の検索数は前日比で1万6000％以上増加しており、超大型タイトルの発売がネット全体のトラフィックやユーザーの行動パターンに多大な影響を与えることが改めて証明されました。","importance":4},{"title":"AIに任せて作った個人ツールたち","url":"https://zenn.dev/babyjob/articles/introduction-to-personal-tools","source":"Zenn","published_at":"2026-12-06 00:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AI活用で個人開発のハードルが低下、手軽なツール作成のすすめ","summary":"AIの普及により、これまで実装コストがネックで放置されていた「あったら嬉しい」レベルの個人ツールが、短時間で開発可能になりました。Google Meetの自動サンキュー送信スクリプトやGASを用いたタスク管理カンバンなど、実用性と遊び心を兼ね備えた事例が紹介されています。\n\n可用性や拡張性を過度に求めず、自分やチームの課題を即座に解決する「使い捨て」の精神が、開発の楽しさと効率化を両立させるポイントです。AIをペアプログラマーとして活用し、作るハードルを下げることで、日常の小さな不満を解消する文化が推奨されています。","importance":6},{"title":"定性評価を通じたパーソナライズ検索の改善","url":"https://zenn.dev/dmmdata/articles/839b9cfadc4bf9","source":"Zenn","published_at":"2026-12-06 00:00","genre":"web","genre_label":"Web開発・言語","headline":"定性評価ツールの導入によるパーソナライズ検索の改善手法","summary":"検索結果のパーソナライズ改善において、定量評価だけでなく定性評価の重要性が高まっています。DMMの事例では、ユーザーの行動履歴と検索結果を並べて比較できる定性評価ツールを開発し、検索エンジンの重み付けを見直すことで改善を実現しました。\n\n単なる指標の向上だけでなく、ユーザーの文脈に沿った検索結果になっているかを可視化することが、精度の高い改善仮説を生む鍵となります。チームで評価基準を共有し、再現性のある分析環境を整えることの重要性が示されています。","importance":7},{"title":"Why AI Software Factories Fail: Mine Was a Mistake","url":"https://tej.as/blog/ai-software-factories-were-a-mistake","source":"Hatena","published_at":"2026-12-05 10:46","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AIソフトウェアファクトリーの限界と「InProgress」の墓場","summary":"AIエージェントによる自動開発体制を構築したものの、70件ものチケットが「進行中」のまま停滞し、開発が破綻した事例が報告されています。AIはコードを書けますが、文脈の理解や意思決定、人間との信頼関係構築においてボトルネックが生じました。\n\nAIに作業を丸投げするのではなく、人間が文脈を把握し、適切に介入・検証する仕組みが不可欠です。AIによる自動化の夢と、現実の運用における「人間不在」の限界を浮き彫りにする教訓的な事例です。","importance":8},{"title":"Claude Code のセキュリティ診断 Skill で銀行サンプルを見直したら、怪しかったのはコードの外側だった","url":"https://zenn.dev/kensudo1203/articles/3e3967097eb70a","source":"Zenn","published_at":"2026-12-06 09:25","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Claude Codeを用いた銀行システムのセキュリティ診断で判明したコード外の脆弱性","summary":"銀行サンプルアプリ「bank-sample」に対し、Claude Codeのセキュリティ診断スキルを用いて全体的な脆弱性評価を実施しました。認証・認可・SQLインジェクション対策などのコード中心部は堅牢でしたが、初期データやデプロイ設定、ログ出力といった周辺部分にリスクが潜んでいることが判明しました。\n\n特に、デモ用の初期データが本番環境でもそのまま適用される設定や、ロードバランサー経由のログ取得におけるIP偽装の可能性などが指摘されました。AIによる診断はコードの堅牢性を確認するだけでなく、運用環境や設定の不備を洗い出す上で極めて有効であることが示されました。","importance":8},{"title":"人工網膜の情報、AIが音声で補足　大阪大学が生活改善の効果検証へ - 日本経済新聞","url":"https://www.nikkei.com/article/DGXZQOSG160VW0W6A011C2000000/","source":"Hatena","published_at":"2026-12-06 08:03","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"大阪大学が人工網膜とAIを組み合わせた視覚補完技術の検証へ","summary":"大阪大学の研究チームは、失った視覚を補う人工網膜技術にAIを統合し、日常生活の改善を目指す取り組みを発表しました。従来の人工網膜は物体の位置や大まかな形状の把握に留まっていましたが、AIが周囲の状況を音声で補足することで、より詳細な環境認識を可能にします。\n\n2027年度から健常者を対象とした模擬装置での検証を開始し、2028年度には実際の患者を対象とした臨床研究へ進む予定です。AI技術が医療分野、特に視覚障害者のQOL向上に大きく貢献する可能性を示しています。","importance":9},{"title":"YouTubeの煽りすぎのタイトルとサムネイル画像を自動的に置き換えるブラウザ拡張機能「DeArrow」","url":"https://gigazine.net/news/20261206-dearrow/","source":"Hatena","published_at":"2026-12-06 12:11","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"YouTubeのクリックベイトを排除する拡張機能「DeArrow」","summary":"YouTube動画の扇情的なタイトルやサムネイルを、ユーザーコミュニティの投稿によって適切なものに置き換えるブラウザ拡張機能「DeArrow」が注目されています。クリックベイトに業を煮やした開発者が、SponsorBlockの知見を活かして作成しました。\n\nクラウドソーシングにより、動画内容に即した正確なタイトルやスクリーンショットが管理されており、ユーザーは設定により表示を細かく制御可能です。煽りすぎた表現を排除し、コンテンツの本質に集中したい視聴者にとって、YouTubeの視聴体験を劇的に改善するツールとなっています。","importance":5},{"title":"無料でAIコーディングエージェント向けに配色・書体・余白・構図を題材から決める日本語のフロントエンドデザインスキル「Anything Frontend Art Direction」、247作品の調査データと単体HTMLの映画祭作例を収録","url":"https://gigazine.net/news/20261206-anything-frontend-art-direction/","source":"Hatena","published_at":"2026-12-06 18:06","genre":"web","genre_label":"Web開発・言語","headline":"AIコーディングの質を高めるフロントエンドデザインスキル集","summary":"AIコーディングエージェントが生成するWebページの画一的なデザインを打破するための、無料のフロントエンドデザインスキル「Anything Frontend Art Direction」が公開されました。247作品の調査データと、単体HTMLで動作する映画祭などの作例を収録しています。\n\n配色・書体・余白・構図を題材から論理的に決定する手法を提示しており、SQLite形式のデータベースや12分野の索引も同梱されています。ブラウザ標準機能のみで実装された検証用テンプレートを活用することで、AIに具体的なデザイン指針を与え、より洗練されたUIを自動生成させることが可能になります。","importance":5},{"title":"フロントエンドリプレイスのつまずきから考える、AI時代のテスト設計","url":"https://zenn.dev/hacobell_dev/articles/frontend-replace-ai-test-design","source":"Zenn","published_at":"2026-12-04 09:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"フロントエンドリプレイスにおけるAIテスト設計の限界と教訓","summary":"フロントエンドリプレイスでAIを活用したテスト設計を行った結果、障害を引き起こした経験から、AI時代のテスト設計のあり方を考察しています。\n\nAIは仕様書からテストケースを生成できますが、業務知識や過去の障害経験といった「コンテキスト」までは補完できません。特にデータを書き換える操作や、利用者は少なくても影響度が大きい機能の検証には、人間による深い判断が不可欠であると指摘。AIを過信せず、テストオラクルの定義や検証の重み付けを人間が主導することの重要性を説いています。","importance":8},{"title":"TerraDart で実現する、Flutter アプリ × IaC の型安全な連携","url":"https://zenn.dev/nozomi_cobo/articles/terradart-flutter-iac","source":"Zenn","published_at":"2026-12-06 00:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"TerraDartによるFlutterアプリとIaCの型安全な連携","summary":"TerraDartは、Dart言語でインフラ定義を行い、Terraform/OpenTofuの設定を生成するライブラリです。本記事では、Flutterアプリとバックエンド（Cloud Run/Cloud SQL）の構成をTerraDartで管理し、APIのURLなどを型安全に受け渡す手法を解説しています。\n\nCDKTFがDartをサポートしない中、フルスタックDart開発におけるインフラ管理の選択肢として注目されます。インフラとアプリの連携をコードレベルで統合することで、設定変更時のミスを早期に検知できるメリットがあります。","importance":7},{"title":"富士通の新技術「PHOTON」を論文から自力で再現したら、LLMが6.4倍速くなった件！！！｜Kiyoyuki Shingu","url":"https://note.com/kiyo_shin/n/n65182286adea","source":"Hatena","published_at":"2026-12-06 07:35","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"富士通の「PHOTON」を独自実装しLLM推論を6.4倍高速化","summary":"富士通のLLM推論高速化技術「PHOTON」の論文を基に、独自に再構築・実装した実験結果が報告されました。PHOTONはコンテキストを階層的に圧縮し、KVキャッシュのアクセス負荷を抑えるアーキテクチャです。\n\n実験では、約2万トークンの入力においてKVキャッシュ確保量を90%削減し、生成完了までの時間を6.4倍高速化することに成功しました。特に長文コンテキストにおいて高い効果を発揮しており、メモリ効率と推論速度の向上において極めて有望な技術であることが示されました。","importance":9},{"title":"【ミニレビュー】新型「iPad mini」は\"悲願\"の極小PCなるか? フォルダブル使いが試した作業力","url":"https://www.watch.impress.co.jp/docs/review/minireview/2160558.html","source":"Hatena","published_at":"2026-12-06 11:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"新型iPad miniのNano-textureガラスとPCライクな作業性","summary":"A20 Proチップを搭載した新型iPad miniのレビューです。特にシリーズ初採用のNano-textureガラスは、反射防止性能とApple Pencil Proでの書き心地を高いレベルで両立しており、メモ帳や手帳としての価値が非常に高いと評価されています。\n\nまた、外部モニターとキーボードを組み合わせることで、DaVinci Resolveなどの本格的なアプリも動作する「極小PC」としての可能性も示されています。画面サイズ単体での編集には限界があるものの、携帯性とPCライクな運用を両立できるデバイスとして、フォルダブル端末とは異なる独自の立ち位置を確立しています。","importance":5},{"title":"Functional Vertical Slice Architecture というフロントエンドアーキテクチャのすすめ","url":"https://zenn.dev/imaimai17468/articles/c786a7991bc272","source":"Zenn","published_at":"2026-12-05 11:59","genre":"web","genre_label":"Web開発・言語","headline":"フロントエンド設計の最適解「Functional Vertical Slice Architecture」","summary":"現代のフロントエンド開発における複雑性を解消するため、機能単位の分割（Vertical Slice）と純粋な処理の分離（FCIS）を組み合わせた「Functional Vertical Slice Architecture（FVSA）」が提案されています。\n\n「配置（Colocation）」「依存関係（Layering）」「振る舞い（FCIS）」の3軸で設計を整理することで、機能変更の影響範囲を局所化し、テストや予測可能性を高めます。既存の設計思想を統合した、現代的なWeb開発のための体系的なアプローチです。","importance":8},{"title":"駐日デンマーク大使「日本人はもっと誇りを持って努力しろ。観光で稼ぐとか言ってる場合か」 : アルファルファモザイク＠ネットニュースのまとめ","url":"https://alfalfalfa.com/articles/11138062.html","source":"Hatena","published_at":"2026-12-06 00:15","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"35年以上前に日本で暮らした経験を持ち、2024年12月に駐日デンマーク大使として再び日本へやってきた、ヤール・フリース＝マスンさん。","summary":"35年以上前に日本で暮らした経験を持ち、2024年12月に駐日デンマーク大使として再び日本へやってきた、ヤール・フリース＝マスンさん。これまでカナダ、オランダ、ノルウェー、アメリカなど、世界各国で外交官としてのキャリアを積んできました。\n\n日本の技術や人材を生かし、経済大国であり続けるよう提言した。平和宣言したプーチンさん、デンマークで暗殺を計画するも阻止される パスワード「123456」で流出か デンマーク版「マイナンバー」約880万人分に不正アクセス 【悲報】デンマーク「中国を最大の脅威と考えてるのは世界で日本だけだよwwwww 」 【悲報】トランプ「デンマークよ500年前にグリーンランド見つけたからと言って領有権主張するなよ！」 【速報】デンマーク「男女の完全な平等を2025年7月1日に前倒しする」 18歳女性に対し徴兵登録を義務化 【悲報】女さん「3人で南米に行ってきます〜! 51日間楽しむぞ〜」 →炎上 【画像】菅野美穂っぽい女子アナ「あかん…着替えが間に合わん！","importance":5},{"title":"なぜパスキーは安全だと言われている？自分の言葉で説明できますか？ - Qiita","url":"https://qiita.com/TooMe/items/d7a8c1821456a5db8464","source":"Hatena","published_at":"2026-12-05 07:54","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"認証と認可の基礎から学ぶパスキーの安全性","summary":"パスワードに代わる認証手段として普及する「パスキー」の安全性を理解するため、認証（本人確認）と認可（権限付与）の概念を整理しています。パスワードは「秘密の共有」という構造的な弱点がありますが、パスキーは公開鍵暗号を用いることでこの問題を解決します。\n\nフィッシングや中間者攻撃が高度化する中、認証の仕組みを正しく理解することは開発者にとって必須の教養です。ホテルでのチェックインとルームキーの例えを用いて、認証と認可の役割分担を分かりやすく解説しています。","importance":8},{"title":"AIエージェントに大型機能を任せて、初回実装でチェックリスト一致率97.6%を出した開発プロセス","url":"https://zenn.dev/hukusuke/articles/8ad9b1a07c64a9","source":"Zenn","published_at":"2026-12-06 00:38","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェント活用で機能実装の一致率97.6%を達成した開発プロセス","summary":"Web SaaSプロダクトの開発において、AIコーディングエージェントをフル活用した開発プロセスを構築し、高い成果を上げています。設計とチェックリスト作成をGemini 4 Neon、実装・レビューをClaudeに分担させることで、初回実装の一致率97.6%を達成しました。\n\n成功の鍵は、受け入れ要件の固定、人間による設計・チェックリストの入念な確認、そしてPRごとの厳格な検査ゲートの設置です。AIに丸投げするのではなく、プロセスを構造化し、人間とAIが役割を分担することで、大規模機能開発でも安定した品質を維持できることを証明しました。","importance":9},{"title":"マンションの屋上にStarlinkを置かせてもらった話","url":"https://zenn.dev/oukoda/articles/d3f7bfa8771698","source":"Zenn","published_at":"2026-12-04 05:00","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"マンションの通信速度改善のためStarlinkを屋上に設置した記録","summary":"夜間の通信速度低下に悩まされていたマンション居住者が、管理会社やオーナーと交渉し、屋上にStarlinkを設置するまでの3ヶ月間の記録です。\n\n速度計測データを用いて現状の課題を客観的に示し、丁寧な交渉を重ねることで設置許可を獲得。建物に穴を開けない設置方法を工夫し、自前でStarlinkを導入することで、夜間の通信速度を約20倍に改善しました。個人の技術的解決策を組織的な合意形成によって実現した貴重な事例です。","importance":5},{"title":"バラバラだったUIコンポーネントをReact Ariaで揃えていく - Timee Product Team Blog","url":"https://tech.timee.co.jp/entry/Introduction-react-aria","source":"Hatena","published_at":"2026-12-06 07:29","genre":"web","genre_label":"Web開発・言語","headline":"React Aria導入によるUIコンポーネントの共通基盤化とアクセシビリティ向上","summary":"タイミーのWebアプリ開発において、バラバラだったUIコンポーネントを整理するため、ヘッドレスUIライブラリ「React Aria」を導入した事例を紹介しています。アクセシビリティやキーボード操作の管理をライブラリに任せ、見た目はTailwind CSSで自由に定義する方針を採用しました。\n\n比較検討の結果、コンポーネントの豊富さとドキュメントの充実度からReact Ariaを選定。classNameの合成ヘルパーを作成することで、既存のデザインシステムとの親和性を高めています。保守性と開発体験を両立させるための実践的なアプローチです。","importance":6},{"title":"伸びるやつはやってくる - そーだいなるらくがき帳","url":"https://soudai.hatenablog.com/entry/2026/12/04/124252","source":"Hatena","published_at":"2026-12-05 14:49","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"ソフトウェア開発で成長し続けるための「行動」と「投資」","summary":"1on1やカンファレンスでの知見を実践し、成長し続けるエンジニアには共通して「行動」と「投資」のサイクルがあります。20代は体力と時間、30代は経験とお金、40代はコネクションを投資し、抽象と具体を往復する経験を積むことが重要です。\n\n才能の有無を悩む前に、圧倒的な時間を費やして汗を流すことが「頭が良い」状態への近道です。AI活用を含め、まずは手を動かして結果を振り返るという、成長のためのマインドセットが説かれています。","importance":6},{"title":"AI特徴量や分析ログが飽和する時代に DuckDB × S3 で作る低コスト時系列データレイクとその活用方法","url":"https://zenn.dev/gamella/articles/4b5cdb7db100fc","source":"Zenn","published_at":"2026-12-05 07:15","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"DuckDBとS3で構築する低コスト時系列データレイクの活用","summary":"AWSの分析基盤で標準エンジンとなりつつあるDuckDBとS3を組み合わせ、低コストで時系列データレイクを構築する手法が紹介されています。AIエージェントの分析ログやDecisions APIで生成した特徴量を蓄積する受け皿として、データレイクの重要性が高まっています。\n\n非構造化データを数値化し、タイムスタンプ付きで保存・分析することで、再現性の高いAI活用が可能になります。個人レベルでも数百円で運用可能なこの構成は、データ駆動型の開発において強力な武器となります。","importance":8},{"title":"各社 ontology プロダクトの思想を比較する","url":"https://zenn.dev/aishift/articles/22a98ea5311bed","source":"Zenn","published_at":"2026-12-06 09:00","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"PalantirやSnowflakeなど各社Ontologyプロダクトの設計思想比較","summary":"LLMの性能を引き出すための「Ontology Engineering」が注目される中、主要なプロダクトの設計思想を比較分析しています。Ontologyは、ビジネス上の概念や関係性をグラフ構造で定義し、AIエージェントをビジネスに接地させるための重要な層として位置づけられています。\n\nPalantir Foundryは「組織のデジタルツイン」として意思決定と書き戻しを重視し、Snowflakeはデータ基盤との統合を強みとしています。各社ともAIによる構築支援を強化しつつ、人間がプロセスに関与する「Human-in-the-loop」の仕組みをどのように組み込むかが、今後の差別化要因となります。","importance":8},{"title":"Google Apps Scriptをローカルで開発する","url":"https://zenn.dev/bita/articles/a78c1aac88a69b","source":"Zenn","published_at":"2026-12-06 09:00","genre":"web","genre_label":"Web開発・言語","headline":"claspを活用したGoogle Apps Scriptのローカル開発環境構築手順","summary":"Google Apps Script（GAS）をブラウザ上のエディタではなく、ローカル環境で開発・管理するための手法を解説しています。Google公式のCLIツール「clasp」を導入することで、TypeScriptを用いた開発やバージョン管理が可能になります。\n\n具体的な手順として、claspのインストールからプロジェクトの作成、TypeScriptのコンパイル設定、そしてデプロイまでのフローを紹介しています。ローカルでコードを編集し、clasp pushで反映させることで、開発効率とコードの品質を大幅に向上させることができます。","importance":5},{"title":"自分で作ったものをやめた話","url":"https://zenn.dev/genda_jp/articles/35b17f3aa32b76","source":"Zenn","published_at":"2026-12-05 08:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"内製ツールの運用と「やめる」判断の重要性","summary":"AIの普及により開発が容易になった一方で、作ったものを運用し、必要なくなれば「やめる」という判断もエンジニアの重要なスキルです。検証用途で構築した監視基盤やDifyセルフホスト版を、役割終了やSaaSへの移行に伴い停止した事例が紹介されています。\n\n内製には「すぐにやめられる」というメリットがありますが、作る際の要件定義と、運用後の撤退基準を明確にすることが求められます。作る責任とやめる責任の両方を意識することが、持続可能な開発には不可欠です。","importance":6},{"title":"全社のゼロトラストプロキシとSSL VPNをCloudflare One（Cloudflare Zero Trust）に移行した話","url":"https://zenn.dev/mixi/articles/6ac0b875241771","source":"Zenn","published_at":"2026-12-04 07:04","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"全社のゼロトラストプロキシとSSL VPNをCloudflare Oneへ移行","summary":"既存のゼロトラスト製品とSSL VPNの運用課題を解決するため、Cloudflare One（Cloudflare Zero Trust）へ移行した事例を紹介しています。\n\n従来の製品ではIaC対応や監視、VPNの物理的な運用負荷が課題でしたが、Cloudflare Oneへの集約により、L7プロキシとVPN代替の両方をマネージドで実現。認証・認可の統合や出口IPの固定など、要件をすべて満たしつつ運用負荷を大幅に軽減することに成功しました。14ヶ月にわたる検討と検証のプロセスが詳細に記されています。","importance":9},{"title":"AIで「自律化」するドローン兵器　開発者が「死ぬほど恐れる」未来：朝日新聞","url":"https://www.asahi.com/articles/ASVD342CDVD3UEFT00BM.html","source":"Hatena","published_at":"2026-12-06 07:13","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIによるドローンの自律化が戦場にもたらす技術革新とリスク","summary":"ウクライナの防衛テック企業が開発する、AIによるドローンの自律飛行システムが注目されています。従来のドローンは電波妨害（ジャミング）に弱く、通信途絶が最大の課題でしたが、AIを搭載することで標的の認識・追尾・終末誘導を自律的に行えるようになります。\n\nこの技術は通信環境が遮断された状況下でも攻撃を継続可能にする一方、兵器の自律化がもたらす倫理的リスクや制御不能な未来への懸念も指摘されています。防衛産業におけるAI活用は、戦術を根本から変える大転換期を迎えています。","importance":8},{"title":"【おい、MVCに騙されるな】メディプロのゲーム制作を振り返って","url":"https://zenn.dev/sasori_256/articles/20261128-media-prog-practice-reflection","source":"Zenn","published_at":"2026-12-05 00:00","genre":"web","genre_label":"Web開発・言語","headline":"MVCアーキテクチャを全体設計に適用する際の落とし穴と教訓","summary":"大学の演習でのゲーム開発経験を基に、MVCアーキテクチャをプロジェクト全体の骨格として採用した際に陥った「リファクタリング地獄」の教訓を共有しています。\n\nMVCはUI層の道具であり、全体設計に無理に適用すると破綻しやすいと指摘。層単位ではなく実機能単位で分割し、MVCはその内側で活用すべきだと結論付けています。また、実装前に構造を固定することの危険性や、役割分担の難しさについて、実際の開発プロセスを振り返りながら解説しています。","importance":5},{"title":"「設計書って何を書いたらいいの？」と思ったときに読む本で考えたこと","url":"https://zenn.dev/yoshipon_tech/articles/e075532c1e9b71","source":"Zenn","published_at":"2026-12-06 08:48","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"ソフトウェア開発における設計書の役割とコミュニケーションの本質","summary":"ソフトウェア開発において「設計書は何のために書くのか」という問いに対し、技術書典で購入した書籍を基に考察しています。設計書は単なる実装の補助資料ではなく、チーム開発における合意形成のためのコミュニケーション手段であると定義しています。\n\n個人開発や代替手段がある場合は不要であるとし、重要なのは「なぜそうするのか」という理由の理解です。エンジニアがビジネスの目的を意識し、組織の一員として最適なコミュニケーション手段を選択することが、円滑な開発プロジェクトの推進には不可欠であると結論づけています。","importance":4},{"title":"「使っているライブラリで脆弱性あるみたいなんだけどどうする」から始める脆弱性対応","url":"https://zenn.dev/babyjob/articles/mackey0225-library-vulnerability-first-steps","source":"Zenn","published_at":"2026-12-04 00:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ライブラリの脆弱性対応：CVE・CVSSの基礎からリスク分析まで","summary":"OSSライブラリの脆弱性対応について、エンジニアが最初の一歩を踏み出すための基礎知識を整理しています。\n\nCVE（識別子）、CWE（分類）、CVSS（深刻度）、KEV（悪用報告）といった脆弱性対応の共通言語を解説。対応フローを「情報収集・リスク分析・評価・対応」のステップに分け、自組織の環境を前提としたリスクコミュニケーションの重要性を説いています。日頃からの備えとバッドシナリオの想定が、有事の際の冷静な判断に繋がると強調しています。","importance":9},{"title":"【速報】ユーチューブ、AI生成楽曲を収益対象外に","url":"https://www.47news.jp/15335759.html","source":"Hatena","published_at":"2026-12-06 00:04","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"YouTube、AI生成楽曲の収益化を停止しアーティスト保護を強化","summary":"YouTubeは、AIのみで生成された楽曲を定額課金の収益分配対象から除外すると発表しました。また、アーティスト自身の声を模倣したコンテンツを検出するツールを提供し、削除申請にも対応する方針です。\n\nAIによる著作権侵害や権利保護が課題となる中、プラットフォーム側が生成AIコンテンツに対する規制を強める動きです。クリエイターの権利を守りつつ、健全なコンテンツエコシステムを維持するための重要な施策となります。","importance":8},{"title":"今、Storybookのコードレビューでやっていること","url":"https://zenn.dev/skiyaki_dev/articles/a24dc6513b735e","source":"Zenn","published_at":"2026-12-04 18:46","genre":"web","genre_label":"Web開発・言語","headline":"Storybookのコードレビューで人間が注力すべき「使いやすさ」の観点","summary":"UIコンポーネントのStorybookレビューにおいて、コードの正しさはAIに任せ、人間は「実際に触って確認しやすいか」という観点に注力する手法を紹介しています。\n\n具体的には、状態ごとのStory分割、Controlsの適切な設定、ダミーデータのリアリティなどをチェックリスト化。デザイナーやエンジニアがStorybookを閲覧する際の体験を向上させるため、コード差分だけでは判断できない「人間にとっての使いやすさ」を重視したレビューの重要性を説いています。","importance":6},{"title":"脆弱性検知ツール作ってみた","url":"https://zenn.dev/wwwave/articles/25eedc6bb7a468","source":"Zenn","published_at":"2026-12-05 18:14","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"GASとLLMを活用した脆弱性検知ツールの自作と運用","summary":"脆弱性情報のキャッチアップと対応判断を効率化するため、GASを用いた脆弱性検知ツールを開発しました。SBOMを基にOSV.devやNVDから情報を取得し、LLMで要約・判定を行う仕組みです。\n\nCVSSだけでなく、KEVやEPSSを活用した多角的な判定を行うことで、対応優先度の判断を自動化しています。既存ツールを使うだけでなく、自作を通じて脆弱性への理解が深まるという副次的効果も得られています。","importance":7},{"title":"LLMを利用したクリプトbotに関する考察・注意点｜あいかわ　ひびき(Hibiki Aikawa)","url":"https://note.com/brave_acacia668/n/nfa0a46d09e0b","source":"Hatena","published_at":"2026-12-06 13:51","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"LLMを活用したクリプトbot開発と運用における収益化の考察","summary":"LLMにbot開発を自動化させる「Botterer」という手法で、2ヶ月で15ドルから2万ドル以上の利益を上げた知見が共有されました。90チェーン、1日1.8億トランザクションを監視する広範なシステムを構築しています。\n\n成功の鍵は、LLMコストと収益を比較する「Profit per Token（PPT）」の可視化と、低コストな前処理による水平スケールです。毎日安定して稼ぐのではなく、ボラティリティの高い市場で機会を捉える「botの群れ」を管理する運用スタイルが、現代のクリプト投資における有効な戦略として提示されています。","importance":7},{"title":"ASP.NET Core Blazor 公式 Agent Skills を使おう！","url":"https://zenn.dev/microsoft/articles/aspnetcore-blazor-dotnet-skills","source":"Zenn","published_at":"2026-12-04 17:05","genre":"web","genre_label":"Web開発・言語","headline":"ASP.NET Core Blazor開発を効率化する公式Agent Skillsの活用","summary":".NETチームが提供する「.NET Agent Skills」を活用し、AIによるBlazor開発を効率化する方法を解説しています。\n\nこれらはAgent Plugins形式で提供され、コンポーネント作成や認証設定、Aspire連携など、Blazor特有のタスクをAIが適切に支援するための知識や手順が含まれています。一般的な知見を世間の標準に委ねることで、プロジェクト固有の課題に集中できる環境を構築できる点が大きなメリットです。","importance":6},{"title":"プリレンダリング基盤をつくりました","url":"https://zenn.dev/moshjp/articles/46f1b6fcdbcabb","source":"Zenn","published_at":"2026-12-05 09:10","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"コスト削減とSEO最適化を実現する内製プリレンダリング基盤","summary":"外部サービスの価格改定に伴い、コスト最適化と柔軟なキャッシュ制御を目的に、Cloudflare Browser Runを活用したプリレンダリング基盤「sazanami」を内製しました。\n\nページ更新時やbotアクセス時にのみレンダリングを行うことでコストを大幅に削減し、アプリケーション側との連携によりSEOを最適化しています。OpenAPIによるクライアント自動生成など、社内基盤としての運用性も考慮された設計です。","importance":7},{"title":"脆弱性判断AI Agentのおかげで安眠できる","url":"https://zenn.dev/wwwave/articles/9ceb0469e24c1e","source":"Zenn","published_at":"2026-12-04 23:58","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"脆弱性判断をAIエージェントに任せてエンジニアの精神的負荷を軽減する","summary":"増加する脆弱性情報に対し、エンジニアが手動で影響調査を行う負荷を軽減するため、脆弱性判断を補助するAIエージェントを構築・運用した事例を紹介しています。\n\nこのエージェントは、インフラ図やAWS CDKコード、プロダクト固有の知見ファイルを読み込み、外部からの到達可能性や影響度を自動調査します。Slack通知と連携して即座に調査を開始し、人間が最終判断を行うフローを構築したことで、対応の優先順位付けが迅速化し、精神的な安心感を得られたとしています。","importance":8}]};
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
