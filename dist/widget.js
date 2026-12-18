// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-12-19 03:43:28 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"Next.js 16.5 の route.go と Go 製 next start を動かして計測してみた","url":"https://zenn.dev/finatext/articles/advent-calendar-2026-nextjs-route-go","source":"Zenn","published_at":"2026-12-19 00:04","genre":"web","genre_label":"Web開発・言語","headline":"Next.js 16.5の実験的機能「route.go」とGo製サーバーの性能検証","summary":"Next.js 16.5で導入されたGoによるRoute Handler（route.go）と、Go製next startの性能を検証したレポート。単純な計算やレスポンス処理ではGo版がTypeScript版を大きく上回る速度を示したが、JSON処理が中心のルートではCPU使用率が増加するなどの特性が明らかになった。\n\nGoの並列処理能力がスループット向上に寄与する一方、TypeScriptとのオーバーヘッドや実装条件による性能差も存在する。Next.jsにおけるネイティブ言語導入のインパクトと、実運用における注意点を定量的に示した重要な検証結果である。","importance":9},{"title":"Kubernetes 1.38のDynamic Podsを試す：実行中のPodにコンテナを出し入れする","url":"https://zenn.dev/hyeonjae/articles/k8s-dynamic-pods-hands-on-ja","source":"Zenn","published_at":"2026-12-18 23:08","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Kubernetes 1.38のDynamic Podsによる実行中コンテナ操作の検証","summary":"Kubernetes 1.38で導入された「Dynamic Pods」機能を検証。Podを再作成することなく、実行中のPodに対してコンテナの追加・削除を行う手法を解説した。\n\nAIエージェントによる動的なツール実行や、ジョブの柔軟な配置など、将来的なユースケースを想定した重要な機能。APIのサブリソース（pods/dynamic）を用いた権限管理や、リソース予算の設定など、実運用を見据えた技術的詳細が記録されている。","importance":9},{"title":"MuseにノリでE2Eテストを依頼したら、UXレビューまでやってくれた話","url":"https://zenn.dev/hiro_appdev/articles/87618169ee4e29","source":"Zenn","published_at":"2026-12-19 02:29","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"AIエージェント「Muse」による実機E2EテストとUXレビューの自動化事例","summary":"個人開発のAndroidアプリにおいて、AIエージェント「Muse」を活用したE2EテストとUXレビューの自動化に成功した事例。TailscaleとADBを組み合わせることで、クラウド上のAIが実機を直接操作し、シナリオ実行からスクリーンショット撮影、UX改善点の指摘までを一気通貫で実現した。\n\n開発者が気づきにくい「初見ユーザー」視点での操作や指摘が得られる点が大きなメリット。単なるテスト自動化を超え、証跡の保存や改善提案まで含めた実用的な開発支援ツールとしての可能性を示しており、個人開発におけるテスト工数削減の新たな選択肢となる。","importance":8},{"title":"4バイト文字って何？","url":"https://zenn.dev/safie_inc/articles/1a8ab52902851b","source":"Zenn","published_at":"2026-12-19 00:00","genre":"other","genre_label":"総合・その他IT","headline":"「4バイト文字」の誤解とUnicode・BMP外文字の正しい理解","summary":"絵文字や一部の漢字がデータベースでエラーになる問題をきっかけに、文字コードの仕組みを再整理した技術解説。UTF-8における「4バイト文字」という呼称の不正確さを指摘し、Unicodeの仕様に基づいた「BMP外の文字」という表現の妥当性を論じている。\n\nコードポイントと符号化方式（UTF-8/16/32）の概念を明確に分離することで、文字化けやバリデーションエラーに対する深い理解を促す。エンジニアが正確な用語を用いて仕様を定義するための必読知識である。","importance":6},{"title":"経営管理チームにおんぶに抱っこでコーポレートツールを作りまくってもらった話","url":"https://zenn.dev/reality_tech/articles/9e146968095b52","source":"Zenn","published_at":"2026-12-19 00:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"経営管理チームがAIとGASで業務ツールを内製化した組織的取り組み","summary":"エンジニアではなく経営管理チームが、Claudeを活用してGASとスプレッドシートで8つの業務ツールを内製化した事例。エンジニアの定石であるCloud Run構成をあえて避け、業務担当者が自ら修正可能な環境を優先した判断が成功の鍵となった。\n\n「業務を一番知る人が作る」という価値を最大化し、認証や認可をGoogle Workspaceに委譲することで安全性を確保している。AIをペアプログラミング相手として活用し、非エンジニアが自律的にツールを開発・運用する組織文化の好例である。","importance":8},{"title":"Claude Code Projectsにすべての作業を移して、ターミナルでClaude Codeを起動しなくなった","url":"https://zenn.dev/atamaplus/articles/04f7cca0ef37b0","source":"Hatena","published_at":"2026-12-18 22:07","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude CodeのProjects機能で開発作業をクラウドに集約し効率化","summary":"Claude CodeのProjects機能がTeamプランで利用可能になり、指示・メモリ・ファイルをプロジェクト単位で管理できるようになった。これにより、ローカル環境に依存していた作業メモや下書きもクラウド上で完結させることが可能となり、PCを閉じても作業を継続できる環境が整った。\n\nプロジェクトごとにスレッドが整理されるため、管理が容易になり、コーディネーター役のClaudeが作業を適切に振り分ける。また、PCが必要な作業もRemote Control機能でシームレスに連携できるため、クラウドとローカルの作業を統合的に管理できる点が大きなメリットである。","importance":8},{"title":"30分でわかるデータ指向アプリケーションデザイン 第2版","url":"https://xerial.org/slides/2026-12-17-ddia2-in-30min/","source":"Hatena","published_at":"2026-12-18 16:38","genre":"web","genre_label":"Web開発・言語","headline":"『データ指向アプリケーションデザイン 第2版』の要点を訳者が解説","summary":"名著『データ指向アプリケーションデザイン』が10年ぶりに改訂され、第2版が刊行されました。クラウドネイティブな設計やオブジェクトストアの活用、AI向けデータ構造など、現代の技術トレンドを反映して全面的に書き直されています。\n\n本書は分散システムやデータシステムの原理を深く掘り下げ、トレードオフの重要性を説いています。訳者による解説では、レプリケーションや一貫性、障害対応といった複雑な課題に対し、理論と実践の両面から設計の指針が示されており、エンジニアにとって必読の知見が凝縮されています。","importance":9},{"title":"2年間制作中のゲームを「AI製の粗悪品」扱いされた開発者の嘆きが話題に。でも問題は“見せ方”にもありそう - AUTOMATON","url":"https://automaton-media.com/articles/newsjp/20261218-485974/","source":"Hatena","published_at":"2026-12-18 22:44","genre":"other","genre_label":"総合・その他IT","headline":"AI製と決めつけられたゲーム開発者の嘆きと「見せ方」の重要性","summary":"2年間制作したゲームがRedditで「AI slop（粗悪なAI生成物）」と誤認され批判された開発者の事例を紹介。AI生成物への不信感が高まる中、開発者が自身の制作過程をいかに透明性を持って伝えるかという「見せ方」の重要性が浮き彫りになった。\n\nAIツールが普及する現代において、クリエイターが自身の作品の正当性を証明し、コミュニティと信頼関係を築くことの難しさと重要性を示唆している。AIと人間の創作物の境界が曖昧になる中での、開発者コミュニティの現状を映し出すトピックである。","importance":5},{"title":"Datadog OTLP Intake Endpoint を知っているか？","url":"https://zenn.dev/kauche/articles/231d74da22de76","source":"Zenn","published_at":"2026-12-19 00:32","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Cloud RunからDatadogへOTLPで直接テレメトリを送信する構成","summary":"Cloud Run環境において、Datadog AgentやOpenTelemetry Collectorを介さず、アプリケーションからDatadogのOTLP Intake Endpointへ直接テレメトリを送信する構成を選択した事例。コスト最適化と管理負荷の軽減を目的としており、サーバーレス環境における監視の効率的な実装方法を提示している。\n\nインスタンス数に応じた課金体系を考慮し、サイドカー構成を避けることでコストを大幅に抑制できる。OpenTelemetry標準への準拠とDatadogの監視機能を両立させるための、実用的なアーキテクチャ選定の判断基準として参考になる。","importance":8},{"title":"「SwitchBot ハブ4」をハブ3ユーザーが試して分かったこと　AI音声「Kata」は“割と使える”が、設定のハードルは高い","url":"https://www.itmedia.co.jp/pcuser/articles/2612/18/news086.html","source":"Hatena","published_at":"2026-12-18 16:56","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"SwitchBot ハブ4のAI音声機能と操作性の進化を検証","summary":"SwitchBot ハブ4は、AI音声アシスタント「Kata」とタッチ対応のカラー液晶を搭載したスマートリモコンである。ハブ3と比較して音声操作が本体で完結するようになった点が最大の特徴である。\n\nディスプレイのタッチ操作対応により直感的な操作が可能になったが、指紋の目立ちやすさやブラック1色のカラー展開など、デザイン面での課題も残る。音声アシスタントの性能は実用的だが、設定のハードルはやや高く、スマートホーム上級者向けのデバイスといえる。","importance":6},{"title":"決済処理をめぐるチームの境界を、どう見極めたのか？","url":"https://zenn.dev/lincwell_inc/articles/baf698482d5362","source":"Zenn","published_at":"2026-12-19 00:01","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"決済基盤リアーキテクチャにおけるチーム境界の見極めと移行プロセス","summary":"オンライン診療アプリの決済基盤刷新において、RDRAを用いた業務整理とコード調査を通じて、決済チームと他チームの境界を再定義した事例。決済サービス固有の仕様を決済側に集約し、注文側は業務ルールに集中できる設計へ段階的に移行した。\n\nチームをまたぐ調査やレビューのコストを削減し、開発効率を向上させるための組織的・技術的アプローチを詳述。複雑な決済処理を抱えるシステムにおいて、責任分界点を明確にすることの重要性と、そのための具体的な進め方を示している。","importance":7},{"title":"「VirtualBox」元開発者が“新しい名前”での存続を検討、『消えてしまうのは見たくない』／Oracleの公式声明ではないが……期待できそう【やじうまの杜】","url":"https://forest.watch.impress.co.jp/docs/serial/yajiuma/2166091.html","source":"Hatena","published_at":"2026-12-18 19:58","genre":"other","genre_label":"総合・その他IT","headline":"VirtualBox元開発者がフォークによるプロジェクト存続を検討","summary":"Oracleによる開発体制の先行きが懸念される仮想化ソフト「VirtualBox」について、元開発メンバーらが新しい名前でのプロジェクト存続を検討していることが明らかになった。\n\nVirtualBoxはGPL v3ライセンスで公開されており、主要機能はオープンソース化されているため、フォークによる継続は技術的に可能である。公式声明ではないものの、長年開発に携わってきたメンバーが製品の消滅を望まない姿勢を示しており、今後の動向が注目される。","importance":6},{"title":"「国産AI開発プロジェクト」初の成果、Noetra　LLM2種類を無償提供、非商用・国内組織限定で","url":"https://www.itmedia.co.jp/aiplus/article/2612/18/2000004177/","source":"Hatena","published_at":"2026-12-18 13:47","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"国産AI開発プロジェクト「Noetra」が初のLLM2種を無償公開","summary":"経済産業省主導の「FRONTiaプロジェクト」に参加するNoetra社が、国産LLM「Noetra-110B」および「Noetra-226B-A20B」を発表しました。非商用・国内組織限定で無償提供されます。\n\n特にMoEを採用した226Bモデルは、既存の海外モデルを上回るベンチマークスコアを記録しています。今後はロボット応用を見据えたマルチモーダル基盤モデルの開発を目指しており、国内AI技術の自立に向けた重要な一歩となります。","importance":9},{"title":"Gmailの『別のアドレスから送信』が終了するので、Cloudflareで自分専用のWebメールを構築した","url":"https://zenn.dev/numekudi/articles/cloudflare-agentic-inbox","source":"Zenn","published_at":"2026-12-19 00:30","genre":"web","genre_label":"Web開発・言語","headline":"Gmailの外部送信機能終了に伴うCloudflareでの独自ドメインメール構築","summary":"2027年のGmail仕様変更を見据え、Cloudflare Email RoutingとAgentic Inboxを組み合わせて独自ドメインのメール環境を構築した事例。Gmailへの転送機能は維持しつつ、返信や送信はCloudflare上のWebメールで行うことで、独自ドメインの運用を継続する構成を解説した。\n\nAIによるメール検索や返信下書き機能も活用可能であり、プライバシーを保護しつつ効率的なメール管理を実現している。Googleの制限に依存しない自律的なメールインフラを構築するための、現代的なサーバーレス活用事例である。","importance":7},{"title":"サーバ証明書の一斉失効、一部を22日に延期　「人命や重要インフラなどに重大な影響」の可能性　JPRS","url":"https://www.itmedia.co.jp/news/article/2612/18/2000004197/","source":"Hatena","published_at":"2026-12-18 20:48","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"JPRS、サーバ証明書の一斉失効を一部22日まで延期","summary":"日本レジストリサービス（JPRS）は、セコムトラストシステムズの証明書発行システムにおけるシリアル番号の不備を受け、19日に予定していたサーバ証明書の一斉失効の一部を22日まで延期すると発表した。\n\n延期の理由は、対象の中に医療や交通、行政などの重要インフラに関わる証明書が含まれている可能性があり、人命や社会活動への重大な影響を避けるためである。ACME対応版や再発行済みの証明書は予定通り19日に失効するが、未対応分については精査が進められる。","importance":9},{"title":"小型立体ディスプレイと新オーディオ技術。ソニーが狙う「ビジネスのタネ」【西田宗千佳のRandomTracking】","url":"https://av.watch.impress.co.jp/docs/series/rt/2165075.html","source":"Hatena","published_at":"2026-12-18 10:51","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ソニーの小型空間再現ディスプレイが狙う市場","summary":"ソニーが発売した6インチの小型空間再現ディスプレイ「ELF-MN1」は、個人ユーザーの机上で立体映像を楽しむことを目的としている。人の瞳の位置を認識し、映像をリアルタイム補正することで裸眼での立体視を実現する。\n\n高価な業務用モデルで培った技術をコンシューマー向けに展開し、クリエイターのエコシステムと個人利用の両立を図る。立体音響技術と組み合わせ、新たなエンターテインメント体験の創出を狙っている。","importance":5},{"title":"Yahoo! JAPAN ID、新規登録にLINEアカウントが原則必須に","url":"https://japan.cnet.com/article/35256616/","source":"Hatena","published_at":"2026-12-18 18:19","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"Yahoo! JAPAN IDの新規登録でLINE連携が原則必須に","summary":"LINEヤフーは、Yahoo! JAPAN IDの新規登録において、LINEアカウントとの連携を原則必須とすることを発表した。これにより、新規ユーザーはLINEアカウントを介して手続きを行う必要がある。\n\n既存のIDについては連携なしでも利用可能であり、新規登録後も連携解除は可能である。この施策は両サービスの利便性向上を目的としているが、連携解除時には一部機能や特典が利用できなくなる点に注意が必要である。","importance":7},{"title":"【速報】米アンソロピック、AIで数万の生物学仮説","url":"https://www.47news.jp/15396329.html","source":"Hatena","published_at":"2026-12-18 13:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"米アンソロピック、AIによるゲノム解析で数万の生物学仮説を導出","summary":"米アンソロピックは、AIを用いてゲノムデータ等を分析し、生物学上の仮説を数万件導出したと発表しました。この取り組みは、AIが科学的発見を加速させる可能性を示しています。\n\n同社は有望な数百の仮説に対し、最大1億ドルの助成金を提供し、研究者に検証を依頼する方針です。AIが単なる言語処理を超え、生命科学の分野で具体的な研究成果を生み出すフェーズに入ったことを示唆しています。","importance":9},{"title":"TypeScript でもデータ指向プログラミングをしたい","url":"https://zenn.dev/yamakh/articles/399a56a87e256f","source":"Zenn","published_at":"2026-12-19 02:03","genre":"web","genre_label":"Web開発・言語","headline":"TypeScriptでデータ指向プログラミングを実践するための実装パターン","summary":"オブジェクト指向と関数型プログラミングの利点を併せ持つ「データ指向プログラミング」を、TypeScriptで実現するための手法を解説。構造的型付けが主流のTypeScriptにおいて、ブランド型やReadonly、ユニオン型を活用することで、不正な状態を排除し、データと操作を分離する設計を目指す。\n\nAIによるコード生成時にも、こうした設計方針を明示することで意図したコードを得やすくなる。型安全性を高め、副作用を抑えた堅牢なコードベースを構築するための実践的なアプローチとして有用である。","importance":6},{"title":"1Passwordの自動入力機能に情報漏えいのおそれ　設定確認を","url":"https://ascii.jp/elem/000/004/462/4462158/","source":"Hatena","published_at":"2026-12-18 16:42","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"1Passwordブラウザ拡張機能に情報漏えいの恐れ、最新版への更新を推奨","summary":"パスワード管理サービス「1Password」のブラウザ拡張機能に、保存された個人情報が漏えいする脆弱性「1Leak」が発見されました。ロック解除状態で悪意あるサイトを開くと、氏名やメールアドレス、クレジットカード番号の一部が読み取られる可能性があります。\n\n既に修正版が公開されていますが、メールアドレスについては設定変更も必要です。ユーザーは拡張機能を最新版にアップデートし、設定から「自動入力の候補にメールアドレスとユーザー名を表示する」をオフにすることが推奨されています。","importance":9},{"title":"AI時代でも学び続ける｜すてぃお","url":"https://note.com/suthio/n/n0d5f1fd7ea09","source":"Hatena","published_at":"2026-12-18 11:41","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"AI時代にこそ知識と学習が不可欠である理由","summary":"AIの普及により知識や暗記が不要という意見があるが、著者はそれを否定する。知識は思考の土台であり、ワーキングメモリに余白を作ることで、複雑な事象の関連付けや違和感への気づきが可能になるからだ。\n\n知識がないと目の前の情報を処理するだけで手一杯になり、深い思考ができない。AIを使いこなすためにも、基礎知識を蓄え、思考の質を高める学習を継続することが重要である。","importance":7},{"title":"2026年のローカルLLMまとめ - きしだのHatena","url":"https://nowokay.hatenablog.com/entry/2026/12/18/030822","source":"Hatena","published_at":"2026-12-18 04:44","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2026年におけるローカルLLMの進化と現状","summary":"2026年のローカルLLMの進化を振り返る。エージェント利用の一般化、投機的デコードやn-gramエンベディング、ループTransformerといった技術の普及により、実務利用が現実的になった。\n\nハードウェア価格の高騰に対し、実行環境の最適化が進んだことで、限られたリソースでも高いパフォーマンスを発揮できるようになった。ローカルLLMが単なる実験から実用的な開発ツールへと変貌を遂げた1年を総括している。","importance":9},{"title":"Rustでホットリロードを実現する仕組みを追う","url":"https://zenn.dev/uniquevision/articles/e1509097c79e8d","source":"Zenn","published_at":"2026-12-18 18:40","genre":"web","genre_label":"Web開発・言語","headline":"Rustにおけるホットリロードの仕組みと制約を解説","summary":"Rustの長いコンパイル時間を解消する手法として、hot_lib_reloaderを用いたホットリロードの仕組みが解説されている。このツールは、ラッパー関数を介して動的に関数アドレスを解決することで、バイナリ全体を再コンパイルせずに変更を適用する。\n\n一方で、引数の変更や構造体の定義変更など、バイナリの静的な構造に影響を与える変更はホットリロードの対象外となる。仕組みを理解することで、ホットリロードが可能な範囲と、挙動が保証されないケースを適切に判断することが重要である。","importance":7},{"title":"CyberDefenders「PsExec Hunt」学習記録","url":"https://zenn.dev/duskhum/articles/f80bef8e34b022","source":"Zenn","published_at":"2026-12-19 00:33","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Wiresharkを用いたPsExecによる横展開の検知と解析手法","summary":"CyberDefendersの演習を通じ、PsExecを用いたSMB経由の横展開をPCAPファイルから解析する手法を解説。SMBプロトコルのNegotiateからSession Setup、Tree Connect、ファイル操作に至る一連の流れを追跡し、攻撃の起点や認証方式、実行されたコマンドを特定するプロセスを詳述した。\n\nNTLM認証の仕組みや管理共有（ADMIN$）の挙動を深く理解することで、インシデント調査におけるネットワーク解析の精度を高めることができる。セキュリティエンジニアにとって、攻撃者の挙動をプロトコルレベルで追跡する実践的な学習記録である。","importance":7},{"title":"「お前のそれは絶対に売れない」個人開発をリリースしたら営業職の友達に2時間説教された話","url":"https://zenn.dev/yu_yukk_y/articles/9905be6b8956ef","source":"Zenn","published_at":"2026-12-18 10:46","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"個人開発アプリを売るために必要なビジネス視点","summary":"個人開発した食材管理アプリをリリースした際、営業職の友人から受けた「売れない」という指摘を通じた学び。技術的な完成度だけでなく、ユーザーに届く「ストーリー」や、既にお金が動いている領域へのアプローチが不可欠であると説く。\n\nエンジニアがプロダクト開発だけでなく、ビジネスの仕組みやサービスの外側の世界を理解することの重要性を強調。AI時代において、単なる実装者ではなくビジネス課題を解決する視点を持つべきだと結論づけている。","importance":6},{"title":"Nano Banana 3のレイヤーでLive2Dバ美肉","url":"https://zenn.dev/acntechjp/articles/zenn-nb3-live2d-babiniku","source":"Zenn","published_at":"2026-12-19 01:02","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Geminiのレイヤー分解機能を用いたLive2Dアバター制作の検証","summary":"Googleの画像生成モデル「Nano Banana 3」のレイヤー分解機能を活用し、1枚のイラストからLive2D用のアバターを制作する手法を紹介。AIがパーツ分けと隠れた部分の描き足しを自動で行うことで、専門的な描画スキルがなくてもVTuber用アバターのベースを作成できることを実証した。\n\nLive2D特有のパーツ分けや差分作成の手間を大幅に削減できる点が画期的。AIによる画像生成と既存のLive2Dワークフローを組み合わせることで、個人クリエイターの表現の幅が大きく広がる可能性を示している。","importance":7},{"title":"PHP脆弱性で即日終了したゲーム「ワールドクエスト」　運営者に聞いた当時の葛藤──決断までの20分","url":"https://www.itmedia.co.jp/news/article/2612/18/2000004113/","source":"Hatena","published_at":"2026-12-18 17:33","genre":"web","genre_label":"Web開発・言語","headline":"PHP脆弱性を受け旅行ゲーム「ワールドクエスト」が即日終了","summary":"PHPの深刻な脆弱性公表を受け、ブラウザゲーム「ワールドクエスト」が即日でサービス終了を決定した。運営者は、古いシステム環境では修正に1カ月以上の工数が必要であり、ユーザー情報を危険にさらしたまま運営を続けることはできないと判断した。\n\n同ゲームは個人運営で利益も限定的であったため、大規模なインフラ改修を伴う脆弱性対応は困難であった。AI駆動開発による別サービスへの移行が進んでいたこともあり、迅速な終了という経営判断が下された。","importance":7},{"title":"メルカリやメルペイなどの顧客情報流出か　7216人分の氏名や住所など　APIの設定ミスで","url":"https://www.itmedia.co.jp/news/article/2612/18/2000004193/","source":"Hatena","published_at":"2026-12-18 18:43","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"メルカリの社内システムでAPI設定ミスにより顧客情報が流出","summary":"メルカリは、グループ会社のメルペイおよびメルコインを含む社内システムにおいて、APIの設定不備により顧客情報が外部からアクセス可能な状態になっていたと発表した。\n\n流出した可能性があるのは、退会者を含む7216人分の氏名、住所、電話番号などの個人情報である。同社はすでにAPIへのアクセスを遮断し、関係当局への報告と対象者への案内を開始している。現時点で不正利用の事実は確認されていない。","importance":8},{"title":"「Yahoo! JAPAN ID」新規登録時のLINEアカウント連携「必須ではない」　LINEヤフーが告知を修正【更新】","url":"https://www.itmedia.co.jp/news/article/2612/18/2000004184/","source":"Hatena","published_at":"2026-12-18 14:51","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"LINEヤフー、Yahoo! JAPAN ID登録時のLINE連携は「必須ではない」と訂正","summary":"LINEヤフーは、Yahoo! JAPAN IDの新規登録時にLINEアカウントとの連携を「原則必要」としていた告知を修正し、「おすすめ（必須ではない）」という表現に変更しました。\n\n同社は方針変更ではなく、誤解を招く表現を実態に合わせたものと説明しています。連携によりLYPプレミアム特典などが利用可能になるメリットがある一方、ユーザーの利便性とアカウント管理の透明性が改めて議論される形となりました。","importance":5},{"title":"AI駆動開発の認知負荷を下げるために自分がやっている工夫","url":"https://zenn.dev/choimake/articles/ai-dev-cognitive-load-tips","source":"Hatena","published_at":"2026-12-18 17:05","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI駆動開発における認知負荷を軽減するプロキシ活用術","summary":"AIを多用する開発現場において、増大する認知負荷を軽減するための実践的な工夫が紹介されている。AIの出力を直接読むのではなく、AIをプロキシとして経由させ、要点を抽出・加工された情報のみを人間が確認する手法が推奨される。\n\nまた、敵対的テストによるエッジケースの自動検出や、深掘りするテーマを1〜2つに絞るスコープ管理が有効である。それでも負荷が高い場合は、物理的にデバイスから離れる時間を強制的に作り、健康を維持することが長期的な開発継続の鍵となる。","importance":8},{"title":"Composable Semantic Viewで共有定義を再利用する｜Business Ontologyとの役割分担と設計思想","url":"https://zenn.dev/snowflakejp/articles/c03a47b47b5400","source":"Zenn","published_at":"2026-12-18 17:32","genre":"web","genre_label":"Web開発・言語","headline":"SnowflakeのComposable Semantic Viewによる定義再利用","summary":"SnowflakeのSemantic View（SV）において、共通のメトリクス定義を再利用するための「Composable Semantic View」の設計思想と実装方法が解説されている。\n\nIMPORTS句を用いることで、部門間で定義のずれを防ぎ、一貫性のあるデータ分析が可能になる。また、Business Ontologyを組み合わせることで、用語の正式な意味や承認状態を管理し、計算ロジックと概念管理を分離するベストプラクティスが示されている。","importance":6},{"title":"約2200台のMacの認証先を「内製IdP」へ　DeNAが挑んだ認証基盤刷新の舞台裏","url":"https://atmarkit.itmedia.co.jp/ait/articles/2612/16/news103.html","source":"Hatena","published_at":"2026-12-18 18:02","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"DeNAが約2200台のMac認証基盤をOktaから内製IdPへ移行","summary":"DeNAは、長年利用してきたOktaから自社開発のIdP（Identity Provider）へ認証基盤を移行した。このプロジェクトでは、約2200台のMacの認証先を切り替えつつ、従来のゼロタッチキッティングの流れを維持することが求められた。\n\nJamf Connectを活用し、新規端末から段階的に内製IdPへ切り替えることで、運用負荷を抑えつつ技術ノウハウの蓄積とコストコントロールを実現した。大規模環境における認証基盤刷新の成功事例として注目される。","importance":8},{"title":"「自分には書けることがない」と思っていた私が、テックブログを書く理由を見つけるまで","url":"https://zenn.dev/canly/articles/7a54d69011fbba","source":"Zenn","published_at":"2026-12-18 10:00","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"テックブログを書く心理的ハードルを乗り越える方法","summary":"「書くことがない」という悩みからテックブログを継続できるようになったエンジニアの振り返り。立派な成果を書こうとするのではなく、日々の業務での判断や思考過程を言語化することを目的としたことでハードルが下がった。\n\n自分の判断理由を整理することで振り返りやメンバーへの説明にも役立つという気づきが、執筆のモチベーションに繋がった。技術発信は誰かのためだけでなく、自分自身の成長や思考の整理にも有効であると説いている。","importance":4},{"title":"新登場『Gemini Agent』を実機検証！自律実行・承認フロー・管理コンソールまで徹底解説","url":"https://zenn.dev/softbank/articles/8263621ebd895d","source":"Zenn","published_at":"2026-12-18 16:34","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Google Workspaceの新機能『Gemini Agent』の実機検証レポート","summary":"Googleが発表した「Gemini Agent」は、ユーザーの目標に対して自律的に計画を立て、複数のアプリを横断してタスクを完遂する新製品です。従来のGemini Enterpriseとは異なり、Workspace環境で動作する点が特徴です。\n\n検証では、バックグラウンドでの自律実行能力や、セキュリティを担保するサンドボックス環境の仕組みが確認されました。PCを閉じていても処理が継続されるため、定型業務の自動化や効率化において強力なツールとなることが期待されています。","importance":8},{"title":"気づいたら会社でも OSS でも落ち穂拾いをしていた","url":"https://zenn.dev/snaka/articles/5523c6e20c2714","source":"Zenn","published_at":"2026-12-18 17:18","genre":"web","genre_label":"Web開発・言語","headline":"OSSや業務環境における「落ち穂拾い」的改善の重要性","summary":"CAMPFIREのエンジニアが、業務やOSS開発において、誰も手を付けていない地味な修正（落ち穂拾い）を行うことの意義を語っている。大きな機能追加ではなく、CIの修正や並列化、ドキュメントの整備といった小さな改善が、開発環境の健全性を保つために重要である。\n\n特にecscheduleの並列化対応では、整合性を保つための慎重な設計や、互換性を壊す変更への丁寧な対応が求められた。地味な仕事であっても、既存の仕組みを直すことはエンジニアとして価値のある活動である。","importance":6},{"title":"JR東日本、「えきねっと」への不正アクセスで1万3336人分のJRE IDが漏えい　JRE IDによるログインや一部機能が停止中","url":"https://internet.watch.impress.co.jp/docs/news/2166125.html","source":"Hatena","published_at":"2026-12-18 17:08","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"JR東日本「えきねっと」への不正アクセスでJRE IDが漏えい","summary":"JR東日本は、きっぷ予約サービス「えきねっと」への不正アクセスにより、1万3336人分のJRE ID（メールアドレス等）が漏えいしたと発表した。氏名やクレジットカード情報などの漏えいは確認されていない。\n\n被害拡大防止のため、JRE IDによるログイン機能が一時停止されている。同社は調査を進めており、不審なメールへの注意を呼びかけている。また、関連性は不明だが「びゅうトラベル」でも不審なメールが届く事象が発生しており、警戒が必要である。","importance":8},{"title":"アプリの認可判定を主要AI各社のMCPクライアントで検証","url":"https://zenn.dev/ky_iwanami/articles/agentcore-gateway-cognito-mcp-public","source":"Zenn","published_at":"2026-12-18 16:21","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェント連携におけるアプリケーション側の認可判定の実装検証","summary":"AIエージェントが業務アプリを操作する際、組織の認可要件をどう満たすかが課題となっています。本記事では、アプリ側で利用者ごとの権限を判定し、MCP（Model Context Protocol）経由で外部AIから安全に操作させる設計を検証しました。\n\nAmazon CognitoとBedrock AgentCore Gatewayを活用し、主要なMCPクライアントで権限通りに動作することを確認。AIによる操作代行が普及する中、業務ルールや権限管理をアプリ側に持たせることが、今後のアプリケーション価値の核心になると結論付けています。","importance":8},{"title":"（Lean入門）証明が通っても、実装が正しいとは限らない","url":"https://zenn.dev/knih/articles/fb3edb9ab48c4e","source":"Zenn","published_at":"2026-12-18 12:05","genre":"web","genre_label":"Web開発・言語","headline":"Lean定理証明支援系を用いたソフトウェアの正当性検証入門","summary":"Leanは、プログラムの性質を定理として記述し、機械的に証明できる言語です。本記事では、許可ポリシーの判定関数を例に、証明が通っても実装にバグが含まれる可能性があることを解説しています。\n\n「証明はプログラムである」という概念に基づき、エンジニアがLeanを学ぶための環境構築から基本的な記述方法までを紹介。数学的な基礎を扱う「Software Foundations in Lean」への入門として、論理的な正しさを保証する開発手法の重要性を説いています。","importance":6},{"title":"お客さまのサービスのご利用状態に関する確認・管理記録の情報流出の可能性について","url":"https://about.mercari.com/press/news/articles/20261218_incidentreport/","source":"Hatena","published_at":"2026-12-18 16:54","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"メルカリの社内システムでAPI設定ミスによる顧客情報流出の可能性","summary":"株式会社メルカリは、社内システムの一部APIが外部からアクセス可能な状態になっていたことで、顧客の利用状態管理記録が流出した可能性があると発表しました。流出対象は合計7,216名分で、氏名や住所、電話番号などが含まれます。\n\n現時点で不正ログインやサービス利用への影響は確認されていません。同社は当該APIを遮断し、関係当局への報告と対象者への個別案内を開始しました。今後はアクセス管理の強化と監視体制の拡充により再発防止を図るとしています。","importance":8},{"title":"大規模言語モデル(Noetra-226B-A20)の開発：事後学習と生成の高速化","url":"https://zenn.dev/noetra_techblog/articles/090c0938ed32b7","source":"Zenn","published_at":"2026-12-18 10:55","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Noetra-226B：MoEモデルの事後学習と高速化手法","summary":"Noetraが開発した226BパラメータのMoEモデル「Noetra-226B」の技術報告。日本語対話能力とエージェント性能の向上を目指し、SFTと完全非同期の強化学習（RL）を組み合わせたパイプラインを構築した。\n\n推論と学習の不一致を解消する工夫や、Speculative Decodingの導入によりスループットを最大2.15倍に向上させた。MoE特有の分散学習の課題をMegatron-Bridgeで解決し、大規模モデルの実践的な運用知見を共有している。","importance":8},{"title":"WebSocketのマスキングが必要な理由","url":"https://zenn.dev/chikina/articles/websocket-masking","source":"Zenn","published_at":"2026-12-18 11:08","genre":"web","genre_label":"Web開発・言語","headline":"WebSocketでマスキングが必須である技術的背景","summary":"WebSocket通信において、クライアントからサーバーへのデータ送信時にマスキングが必須である理由は、透過型プロキシによる誤認を防ぐためである。プロキシがWebSocketのフレームをHTTPリクエストと誤認し、キャッシュを汚染するリスクがある。\n\nRFC 6455で規定されたこの仕様は、TLS通信時であっても適用される。プロキシがプロトコルの切り替えを正しく処理できない場合、悪意のあるデータがキャッシュを操作する可能性があるため、セキュリティ上の重要な対策となっている。","importance":6},{"title":"Devin Security ではじめるペネトレーションテスト - Red Teaming 試してみた","url":"https://zenn.dev/yuimam_cog/articles/c884e158e57e04","source":"Zenn","published_at":"2026-12-18 13:40","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Devin Securityの新機能「Red Teaming」による自動ペネトレーションテスト","summary":"Devin Securityに、AIエージェントが攻撃者の立場を模倣してペネトレーションテストを行う「Red Teaming」機能が追加されました。脆弱性を発見するだけでなく、再現手順まで報告してくれる点が特徴です。\n\n従来の脆弱性診断はコストと時間が課題でしたが、本機能により高頻度なテストが可能になります。テスト対象のホストや範囲を細かく指定できるため、本番環境に近い構成でのセキュリティ検証が容易になり、開発ライフサイクルへの統合が期待されます。","importance":8},{"title":"大規模言語モデル(Noetra-110B)の開発：事前学習と長いコンテキストへの対応","url":"https://zenn.dev/noetra_techblog/articles/8636c4606ff271","source":"Zenn","published_at":"2026-12-18 10:54","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Noetra-110B：Gemma 3ベースの長文対応モデル","summary":"Noetraが開発した110BのDenseモデル「Noetra-110B」の解説。Gemma 3アーキテクチャを採用し、14Tトークンの事前学習と256kトークンの長文コンテキストに対応した。\n\nKVキャッシュ削減のためSliding Window Attentionのwindow sizeを最適化し、YaRNを用いて長文適応を実現。日本語ベンチマークで高い性能を示し、Speculative Decodingにより生成速度も大幅に向上させている。","importance":8},{"title":"RustはRustで書かれている","url":"https://zenn.dev/tika/articles/d53f169a679b7d","source":"Zenn","published_at":"2026-12-18 07:00","genre":"web","genre_label":"Web開発・言語","headline":"Rustの安全性を支えるコンパイルの仕組み","summary":"Rustがなぜ安全なのかを、コンパイラの仕組みを通じて解説。自身の言語でコンパイラを実装する「セルフホスト」の概念から、ソースコードが機械語になるまでの工程を紐解く。\n\n型チェックや中間表現（MIR）の最適化、境界チェックなどの仕組みが、開発者の安全性をどう担保しているかを説明。unsafeの役割についても触れ、低レイヤーの理解を深めることが、より安全な設計やAI活用にも繋がると説いている。","importance":6},{"title":"その個人情報、手放せます。住所を持たずに配送できる設計","url":"https://zenn.dev/pandanoir/articles/payment-token-official-name","source":"Hatena","published_at":"2026-12-18 07:02","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"個人情報を保持しない配送システムの設計思想","summary":"個人情報漏洩リスクを低減するため、住所情報をデータベースに保存せずに配送を実現する設計手法を提案。決済トークンの仕組みを応用し、住所プロバイダから発行されたトークンを利用して配送を依頼する。\n\nECサイト側は住所を直接扱わず、配送に必要な権限のみをトークンで管理することで、万が一の漏洩時にも被害を最小限に抑えられる。セキュリティを最優先したシステム設計の新たなアプローチとして注目される。","importance":8},{"title":"デザインハーネスの設計パターン｜こぎそ","url":"https://note.com/kgsi/n/n39ef074ef515","source":"Hatena","published_at":"2026-12-18 17:25","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI開発におけるデザインハーネスの7つの設計パターン","summary":"AIの出力品質を保つための「デザインハーネス」について、現場で活用できる7つの設計パターンが整理された。これらは主にUXの「表層」と「骨格」レイヤーを対象とし、再現性の高いUI構築を支援する。\n\nドキュメント駆動、既存画面模倣、静的検査、デザインツール起点、ツール内包、自動レビュー循環、スキル配布という各パターンには、それぞれ強みと限界がある。現場のフェーズに合わせてこれらを組み合わせ、コード側の制約と併用することが推奨される。","importance":7},{"title":"【TikZ・PGFPlots 入門②】基本図形（直線・四角形・円・弧・曲線）","url":"https://zenn.dev/hiroto0223/articles/tikz-pgfplots-02-shapes","source":"Zenn","published_at":"2026-12-18 23:55","genre":"web","genre_label":"Web開発・言語","headline":"TikZ・PGFPlotsによる基本図形描画の解説と早見表","summary":"LaTeX環境で図形を描画するためのTikZ・PGFPlotsの基本操作を解説。直線、四角形、円、曲線などの描画命令を網羅し、オプション指定や座標指定のコツをまとめた。\n\n論文や技術資料に高品質な図を挿入したいエンジニアにとって、TikZは強力なツールとなる。本記事は、基本的なパス操作からベジエ曲線までを体系的に学べる入門ガイドとして、後から参照する際にも役立つ構成となっている。","importance":4},{"title":"SigmaのワークブックをYAMLで別環境へ移せるか検証してみた","url":"https://zenn.dev/nttdata_tech/articles/67e77f6b242977","source":"Zenn","published_at":"2026-12-19 00:00","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Sigma ComputingのワークブックをYAMLコードで管理・移行する検証","summary":"Sigma ComputingのワークブックをYAML形式で取得・作成・更新する機能を検証。シンプルなダッシュボードの量産や更新には実用性がある一方、複雑なUIを含むワークブックの往復には課題があることが判明した。\n\nAPIを活用したダッシュボードの自動化やコード管理（Workbook as code）の可能性を探る試み。開発効率化や環境間移行の自動化を目指すエンジニアにとって、SigmaのAPI仕様と限界を把握するための貴重な検証レポートである。","importance":6},{"title":"Claude Codeの2026年の振り返りと、2027年の展望","url":"https://speakerdeck.com/oikon48/claude-code-2026-2027","source":"Hatena","published_at":"2026-12-18 13:20","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"2026年のClaude Code振り返りと2027年の展望","summary":"2026年のClaude Codeの進化を振り返るイベントが開催されました。この1年で、長時間実行やエージェントオーケストレーション、MCPによるツール連携が標準化され、AI駆動開発が大きく進展しました。\n\n2027年に向けては、単なるコード生成を超え、より自律的かつ複雑なシステム構築を担うエージェントの進化が予想されます。物理世界への干渉や、チーム開発における標準化など、AIエージェントが開発環境の基盤として定着する未来が示唆されました。","importance":7},{"title":"ファミリーマート 店頭印刷サービスで36万件余 漏えいのおそれ | NHKニュース","url":"https://news.web.nhk/newsweb/na/nd-20261218de93978","source":"Hatena","published_at":"2026-12-18 20:33","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ファミリーマートの店頭印刷サービスで36万件のデータ漏えい懸念","summary":"ファミリーマートは、スマートフォンアプリと店舗のコピー機を連携させる印刷サービスが不正アクセスを受け、約36万件の印刷データが外部に漏えいした可能性があると発表した。\n\n同社は詳細な調査を進めており、被害の拡大防止に向けた対応を行っている。利用者は自身の利用状況や公式発表に注意を払う必要がある。","importance":7}]};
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
