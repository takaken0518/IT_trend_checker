// __EMBEDDED_NEWS_START__
globalThis.__IT_TREND_EMBEDDED_DATA__ = {"updated_at":"2026-11-29 01:44:04 JST","total_count":50,"config":{"selected_genres":["ai","web","infra","mobile","biz"],"other_genre_min_ratio":0.25,"max_age_hours":72.0,"genres":{"ai":"AI・LLM・機械学習","web":"Web開発・言語","infra":"インフラ・クラウド・セキュリティ","mobile":"モバイル・ガジェット・個人開発","biz":"ITビジネス・キャリア・マネジメント","other":"総合・その他IT"}},"articles":[{"title":"GGUF LLM Models with Hidden Malware on Hugging Face Reached 2400+ Victims | Malspark","url":"https://malspark.com/blog/malicious-gguf-models-hugging-face/","source":"Hatena","published_at":"2026-11-28 21:44","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Hugging Face上の悪意あるGGUFモデルによるマルウェア感染被害","summary":"Hugging Faceで公開されているGGUF形式のLLMモデルに、Windows用トロイの木馬が隠蔽されている事例が報告されました。モデルのチャットテンプレートを悪用し、ユーザーに悪意あるコマンドを実行させる手口で、2400件以上のダウンロードが確認されています。\n\n対策として、モデルの末尾に隠されたペイロードを検知・除去するツール「gguf-radar」の活用が推奨されます。オープンソースモデルの利用時には、信頼できるソースからの入手と、実行前のスキャンが不可欠です。","importance":9},{"title":"LLM の採点役に、止める権限を与えてよいか — 一致の測り方と、判定の「受領記録」という考え方","url":"https://zenn.dev/hakari_labs/articles/llm-judge-authority-receipts","source":"Zenn","published_at":"2026-11-28 20:54","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"LLM採点役の信頼性を測るためのκ係数と判定記録の重要性","summary":"LLM-as-a-judge（採点役）に不合格時の停止権限を与える際の判断基準を解説。一致率ではなく偶然の一致を考慮したCohenのκ係数を用い、信頼性を定量的に評価する手法を提案しています。\n\n結論として、採点役のモデルや基準が変わるたびに校正が必要であり、判定結果を「受領記録」として残すことが、後から判定の妥当性を検証するために不可欠です。自動化パイプラインにおけるAIの評価は、厳密な統計的根拠に基づくべきです。","importance":8},{"title":"生成AIは知的労働能力を「ドーピング」することはできるが、「定着」させることはできない - 渋谷駅前で働くデータサイエンティストのブログ","url":"https://tjo.hatenablog.com/entry/2026/11/28/185602","source":"Hatena","published_at":"2026-11-28 19:03","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"生成AIによる知的労働能力向上は一時的なドーピングに過ぎない","summary":"生成AIを用いたリスキリングに関するNature Human Behavior掲載論文のレビュー。生成AIは一時的に知的労働能力を向上させる「ドーピング（外骨格）」としては機能するが、自力でタスクを完遂できる「知識の定着」には至らないことがRCTで示されました。\n\n結論として、AIに依存しすぎると自身の能力を過信するリスクがあります。AIを補助として使いつつ、深い概念的理解を伴う学習を継続することが、真のリスキリングには不可欠です。","importance":9},{"title":"Farewell · Issue #601 · p-e-w/heretic","url":"https://github.com/p-e-w/heretic/issues/601","source":"Hatena","published_at":"2026-11-28 21:02","genre":"other","genre_label":"総合・その他IT","headline":"Hereticプロジェクトの終了とAI時代における思考の自由への警鐘","summary":"Hereticプロジェクトの作者がリポジトリをアーカイブし、開発終了を宣言。作者はAIが普及する中で、使用するモデルを制御することが「自由な思考」を守るための戦いであると強調しました。\n\nこのメッセージは、AIが単なるツールを超えて世界を見るレンズとなる時代において、技術の主体性を維持することの重要性をコミュニティに問いかけています。","importance":6},{"title":"君たち、Reactが好きなんじゃなくてtsxが好きなんでしょ","url":"https://zenn.dev/numekudi/articles/tsx-after-react","source":"Zenn","published_at":"2026-11-28 23:52","genre":"web","genre_label":"Web開発・言語","headline":"ReactやSolid等のフレームワークにおけるTSXの型安全性と描画モデルの比較","summary":"React、Solid 2、Remix 3、Svelteといった主要フレームワークにおけるTSX（TypeScript + JSX）の活用と描画モデルの違いを比較検証。各フレームワークは、コンポーネントの更新や状態管理において独自のリアクティビティモデルを採用しています。\n\n結論として、開発者が好むのはReactそのものよりもTSXによる型安全なUI構築体験であり、フレームワークごとの描画モデル（再レンダリングか依存関係の追跡か）を理解することが、効率的なアプリケーション開発の鍵となります。","importance":6},{"title":"ESP32-S3で植木鉢をIoT化してみた","url":"https://zenn.dev/piroft28/articles/80d394070df82b","source":"Zenn","published_at":"2026-11-28 22:03","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"ESP32-S3と各種センサーを用いた植木鉢のIoT化とWeb監視システム","summary":"ESP32-S3を活用し、土壌水分、温湿度、照度を測定してWebブラウザから監視できる植木鉢チェッカーを開発。ESP-IDF環境でHTTPサーバーを構築し、リアルタイムなデータ可視化を実現しました。\n\nポイントは、RMT機能を用いたDHT11の安定した通信と、JavaScriptによる非同期更新の実装です。安価なセンサーとマイコンを組み合わせることで、家庭内の環境モニタリングを低コストかつ柔軟に実現できることを示しました。","importance":5},{"title":"ISUCON2026に参加して119,387点で133位でした","url":"https://zenn.dev/ken_hashimoto/articles/7d302918af2626","source":"Zenn","published_at":"2026-11-28 22:49","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"ISUCON2026でAIを活用した改善ループを構築し133位を獲得","summary":"ISUCON2026に単独参加し、Claude Ultraを活用した自動化改善ループを構築して133位を記録。計測・分析・デプロイ・判定のサイクルをスラッシュコマンドで自動化し、人間はボトルネックの判断に集中する戦略を採りました。\n\nポイントは、過去の参加記を学習させたAIによる効率的な改善ループと、負荷状況を可視化する管理画面の自作です。AIを単なるツールではなく「改善を回すエージェント」として組み込むことで、限られた時間内でのパフォーマンス向上を実現しました。","importance":8},{"title":"人類はまだWin+Shift+Tで画像に表示された文字をOCRでコピー出来ることを知らない…ただしMicrosoft PowerToysを入れる必要がある","url":"https://togetter.com/li/2776106","source":"Hatena","published_at":"2026-11-28 21:07","genre":"other","genre_label":"総合・その他IT","headline":"PowerToysのText Extractorによる画像内文字のOCRコピー機能","summary":"Microsoft PowerToysの「Text Extractor」機能を利用し、Windows上で「Win+Shift+T」を押すだけで、画像内の文字をOCRでコピーできる小技が注目されています。\n\nこの機能はローカルで処理が完結するため、機密情報を含む画面のテキスト抽出にも安全に利用可能です。Snipping Toolの機能強化と合わせ、Windows環境での生産性を向上させる強力なツールとして全ユーザーが知っておくべき機能です。","importance":5},{"title":"RTX 3070 1枚で4B→9BのLLMルーターを実測して分かったこと","url":"https://zenn.dev/rozwer/articles/b7a825c224d497","source":"Zenn","published_at":"2026-11-28 23:58","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"RTX 3070でのLLMカスケード構成は応答速度と精度の両立が困難","summary":"RTX 3070（VRAM 8GB）環境で、小規模モデル（4B）から大規模モデル（9B）へ振り分けるカスケード構成を実測。根拠照合による精度向上は確認できたものの、モデル切り替えに伴うVRAM不足で応答時間が大幅に悪化しました。\n\n結論として、単一GPU環境ではモデルのロード待ちがボトルネックとなり、カスケード構成よりも9Bモデル単体での運用の方が高速かつ高精度でした。実用的なカスケード運用には、バッチ処理によるロード回数の削減や、上位モデルを別リソースへ逃がす構成が不可欠です。","importance":7},{"title":"ISUCONの立ち上げから現在まで関わった15年、運営と引き継ぎの記録 - 941::blog","url":"https://blog.kushii.net/archives/2026/11/28/194645","source":"Hatena","published_at":"2026-11-28 21:01","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"ISUCONの15年にわたる運営の歴史と引き継ぎの記録","summary":"2011年に始まったISUCONの立ち上げから現在まで、運営主担当として関わった15年間の歴史と引き継ぎの経緯を記録。エンジニアの「やりたい」という発想から始まり、技術コンテストとして定着するまでのプロセスを振り返っています。\n\n運営のクオリティにこだわり、専門家と協力してイベントを作り上げる姿勢は、技術コミュニティの運営における重要な指針となります。AIが参照可能な形でテキストとして残すことの意義も強調されています。","importance":7},{"title":"CQRS+ES実践ガイド / CQRS+ES Practice Guide","url":"https://speakerdeck.com/nrslib/cqrs-es-practice-guide","source":"Hatena","published_at":"2026-11-28 18:23","genre":"web","genre_label":"Web開発・言語","headline":"JJUG CCC 2026 Fall登壇資料：CQRS+ESの実践ガイドと設計の勘所","summary":"JJUG CCC 2026 Fallで発表されたCQRS+ES（Command Query Responsibility Segregation + Event Sourcing）の実践ガイド。現在の値のみを保持する設計の限界を指摘し、変更経緯をイベントとして記録する重要性を解説しています。\n\n読み取りと書き込みのモデルを分離し、イベント履歴を活用することで、複雑なビジネス要件や履歴追跡に対応する手法を提示。アーキテクチャの採用判断基準や、実装上の課題に対する具体的な対処法がまとめられており、困難な要求に応えるための設計指針として有用です。","importance":7},{"title":"1時間で作るPerlOS: Yet Another Perl Computer","url":"https://zenn.dev/takesako/articles/8623cbed6c1bb6","source":"Hatena","published_at":"2026-11-28 17:05","genre":"other","genre_label":"総合・その他IT","headline":"1時間で完成させるPerlOS：ベアメタル環境でのOS自作入門","summary":"C言語とアセンブリ言語を用いて、ベアメタル環境で動作する自作OS「PerlOS」を構築するハンズオン記事。QEMUを用いた仮想環境からRaspberry Pi Pico 2実機へのデプロイまでを網羅しています。\n\nprintfの自作から始まり、組み込み用Perl処理系「microperl」をOSに組み込むことで、シェルとしてPerlが動作する環境を実現。OSの起動処理やメモリ管理、ハードウェア制御の基礎を実践的に学べる、技術的好奇心を刺激する内容です。","importance":5},{"title":"Androidスマホの世界シェア、7〜9月期として過去最低の74％に　iPhone躍進　理由は？","url":"https://japan.cnet.com/article/35255520/","source":"Hatena","published_at":"2026-11-28 07:48","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Android世界シェアが過去最低の74％に低下、iPhoneは躍進","summary":"調査会社Counterpoint Researchによると、2026年7〜9月期のスマートフォン世界販売において、Androidのシェアが前年同期の79％から74％へ低下し、同調査史上最低を記録した。市場全体の販売台数は16％減少している。\n\nシェア低下の主な要因は、メモリー（RAM）の供給不足による低価格帯Android端末の打撃とされる。対照的にiPhoneは販売台数を2％伸ばし、iOSシェアは過去最高の21％に達した。市場環境が厳しい中でも、ハイエンドモデルの強さが際立つ結果となった。","importance":6},{"title":"パスキーは最強で美しいよ、正しく実装すればね","url":"https://zenn.dev/kantacky/articles/b5a03eab70c7b1","source":"Hatena","published_at":"2026-11-28 17:31","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"パスキーの仕組みと実装：フィッシング耐性を備えた次世代認証の導入","summary":"パスワード漏洩やAiTM攻撃に対抗する手段として、パスキー（Passkey）の重要性と実装の勘所を解説。FIDO2/WebAuthnをベースとした公開鍵暗号方式により、高いセキュリティと優れたUXを両立する仕組みを紐解いています。\n\n開発者向けに、自前での認証基盤構築のコストとリスクを考慮し、外部IdPの活用を推奨しつつ、iOSアプリやサーバーサイドでの具体的な実装例を紹介。セキュリティ要件と開発効率のバランスを最適化するための体系的なガイドとなっています。","importance":9},{"title":"OpenWiki は Claude Code の探索を助けるのか、精度と費用を確かめてみた","url":"https://zenn.dev/kenny2017/articles/openwiki-sakura-eval-reader-agent","source":"Zenn","published_at":"2026-11-28 22:13","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude CodeにおけるOpenWikiの導入は精度向上に寄与するがコストも増加","summary":"Claude Codeにおいて、ソースコードとWikiを併用した場合の精度とコストを検証。OpenWikiを導入し明示的に参照させることで根拠に基づく回答率は向上しましたが、自発的なWiki活用は行われず、総費用も増加する結果となりました。\n\n結論として、Wikiの先読み防止指示がClaude Codeの自律的な探索を抑制している可能性が高いです。Wikiは有用なコンテキストを提供しますが、コスト対効果を考慮した運用設計が求められます。","importance":7},{"title":"CTOからエンジニアへ","url":"https://speakerdeck.com/mirakui/20261127-yapc-lt","source":"Hatena","published_at":"2026-11-28 17:36","genre":"biz","genre_label":"ITビジネス・キャリア・マネジメント","headline":"CTOからエンジニアへ：キャリアの転換と「どうありたいか」の探求","summary":"YAPC::Tokyo 2026での登壇資料。CTOとして長年経営と開発に向き合ってきた著者が、40歳を機に再びエンジニアとして歩み始めるまでの葛藤と心境の変化を語っています。\n\n「何になりたいか」という職業的な肩書きよりも、「どうありたいか」という自身の価値観を重視する姿勢を強調。成長し続けることの楽しさや、好奇心を持って新しい挑戦を続けることの重要性を説いており、キャリアに悩むエンジニアにとって示唆に富む内容です。","importance":4},{"title":"リファクタリング再入門 - AI時代の価値考察","url":"https://speakerdeck.com/nagise/2026-jjug-ccc-fall","source":"Hatena","published_at":"2026-11-28 14:40","genre":"web","genre_label":"Web開発・言語","headline":"AI時代におけるリファクタリングの価値とソフトウェア危機の再考","summary":"JJUG CCC 2026 Fallでの登壇資料。AIがコードを生成する時代において、リファクタリングが持つ本来の価値を再定義しています。ソフトウェアの巨大化・複雑化という歴史的課題を振り返りつつ、AI時代の開発における「動いているコードに触るな」という格言の是非を考察。\n\n構造抽出の限界やIDEのサポート、ソフトウェア品質特性の重要性を論じ、AIに任せられる部分と人間が責任を持つべき設計判断の境界線を明確にしています。エンジニアが目指すべき長期的なソフトウェア品質のあり方を問い直す内容です。","importance":7},{"title":"[tauri] Android で端末内のメディアファイルの一覧を読み取る","url":"https://zenn.dev/oka_yu/articles/7da254086a2986","source":"Zenn","published_at":"2026-11-28 18:19","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"TauriでAndroid端末内のメディアファイル一覧を安全に読み取る方法","summary":"Tauriを使用してAndroidアプリを開発する際、公開ディレクトリ内のメディアファイルへアクセスするための実装手法を解説。Android特有のContent URIや権限管理の複雑さを、tauri-plugin-android-fsプラグインを用いて抽象化する方法を紹介しています。\n\n特に、ユーザーによる権限付与の「Full Access」と「Partial Access」の状態管理や、永続拒否時の設定画面への誘導など、Androidのセキュリティ要件に準拠した実装のポイントを網羅。クロスプラットフォーム開発におけるAndroid特有の課題解決策として参考になります。","importance":5},{"title":"GMOペパボへの不正アクセスについてまとめてみた - piyolog","url":"https://piyolog.hatenadiary.jp/entry/2026/11/28/110735","source":"Hatena","published_at":"2026-11-28 12:28","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"GMOペパボへの不正アクセスによる顧客情報漏えい事案のまとめ","summary":"2026年11月に発生したGMOペパボの不正アクセス事案について、公開情報を整理したレポート。内部システムへの不正アクセスにより、データ分析基盤を経由して顧客情報が外部に持ち出された経緯を解説しています。\n\n漏えいした情報の範囲や、平文で保存されていたパスワードの問題、強制リセットの対応状況などを網羅。システムの不整合により退会済み顧客のデータが残存していた点など、セキュリティ運用の課題が浮き彫りになっており、再発防止策の重要性を伝えています。","importance":9},{"title":"ENNEの「一時キャッシュノード」：重みに焼き込まず推論ごとに作業記憶グラフを組む設計","url":"https://zenn.dev/cardy0828/articles/enne-ephemeral-cache-node","source":"Zenn","published_at":"2026-11-28 21:57","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ENNEにおける一時キャッシュノードを用いた動的な作業記憶設計","summary":"TransformerのAttentionを使わずに日本語推論を行うシステム「ENNE」において、未知の前提を長期重みに焼き込まず、推論ごとに作業記憶グラフを動的に構築する「一時キャッシュノード」を設計。\n\nポイントは、推論終了時に前提履歴を破棄するライフサイクル管理です。固定的なバイト空間では困難だった長距離の論理連鎖や未知語の処理を、ローカルなグラフ伝播によって実現するアプローチは、従来のニューラルネットワークとは異なる推論モデルの可能性を示唆しています。","importance":7},{"title":"記事2,800本のHugoサイト、Netlifyのビルドを130秒→20秒に改善したぜ！","url":"https://zenn.dev/yamadatt/articles/20261128_netlify-hugo-build-time","source":"Zenn","published_at":"2026-11-28 12:35","genre":"web","genre_label":"Web開発・言語","headline":"Hugoサイトのビルド時間を130秒から20秒へ短縮したキャッシュ最適化","summary":"記事数2,800本を超えるHugoサイトにおいて、Netlifyでのビルド時間が長大化していた問題を解決した事例。ビルドログをAPIで解析し、画像変換処理が毎回全件実行されていることがボトルネックであることを特定しました。\n\nHugoのキャッシュディレクトリ（caches.images）をNetlifyのビルド間で保持する設定を行うことで、変換済み画像の再利用を実現。これによりビルド時間を大幅に短縮し、CI/CDパイプラインの効率を劇的に改善した具体的な手順と設定方法を公開しています。","importance":7},{"title":"Claude Code で KiCad 基板を設計して JLCPCB に発注し、Codex とも同じ条件で比べた","url":"https://zenn.dev/kzchd/articles/ai-kicad-pihat-claude-codex","source":"Zenn","published_at":"2026-11-27 19:30","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"Claude CodeでKiCad基板を設計しJLCPCBへ発注、AI設計の検証","summary":"Claude Codeを用いてRaspberry Pi用I/O基板を設計し、JLCPCBに発注したプロジェクトの報告。AIの設計結果を鵜呑みにせず、機械的な検査ゲート（gate.py）を設けることで、接続ミスなどのエラーを防止する仕組みを構築した。\n\n回路図のERCだけでなく、ピンごとの接続表とネットリストを突き合わせることで、つなぎ間違いを検知する手法を採用。AI駆動開発における「AIの成果物をどう検証するか」という課題に対し、具体的なフックと検査フローを提示した実践的な事例である。","importance":6},{"title":"Amazon CloudFrontで固定IPあるいは証明書を持つユーザーのみのアクセスを許可する構成","url":"https://zenn.dev/aws_japan/articles/cloudfront-mtls-ip-or-cert","source":"Zenn","published_at":"2026-11-28 11:37","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"CloudFrontで固定IPとクライアント証明書を組み合わせたアクセス制御","summary":"Amazon CloudFrontにおいて、固定IP制限とクライアント証明書（mTLS）を組み合わせた高度なアクセス制御構成を検証。在宅勤務などでIP固定が困難な環境下でも、証明書の有無とIPリストを併用することでセキュアなアクセスを実現しています。\n\nviewer mTLSのOptionalモードとConnection Functionを組み合わせ、証明書がない場合はIPで、証明書がある場合はその正当性で接続を判定するロジックを実装。CloudWatch Logsを用いた接続ログの監視と併せ、実用的なセキュリティ構成例を提示しています。","importance":8},{"title":"llama-quantizeで狙ったサイズのモデルを作成","url":"https://zenn.dev/satoshi_yoneda/articles/llama-quantize-new-feature","source":"Zenn","published_at":"2026-11-28 12:57","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"llama.cppの新機能：target-sizeで狙ったサイズのモデルを作成","summary":"llama.cpp v1.1.0で追加された量子化ツール「llama-quantize」の新機能、--target-sizeと--target-bpwを解説。VRAMサイズや精度に合わせて、モデルを最適なサイズに量子化できる実用的な機能を試用しています。\n\n誤差感度分析とパレート最適化、大域的ビット予算配分を用いることで、従来の固定的な量子化よりも効率的に精度を保持できる点を評価。GPUのVRAM制限に合わせたモデル作成や、限られたリソースでの最適化に非常に有用なツールとして紹介しています。","importance":8},{"title":"Leanで安全制約を書くと、ハザード候補がビルドエラーとして見つかる","url":"https://zenn.dev/kokeshim0chi/articles/lean-safety-constraint-build-error","source":"Zenn","published_at":"2026-11-27 13:40","genre":"web","genre_label":"Web開発・言語","headline":"Leanを用いた安全制約の形式化、ビルドエラーでハザード候補を検出","summary":"システム安全工学のSTAMP/STPA手法を、定理証明支援系「Lean」を用いて形式化する試み。部品単体では正常でも組み合わせで事故が起きるハザードを、Leanの定理として記述することで、ビルドエラーとして検出する手法を提案する。\n\n退会案内のバッチ処理を題材に、安全制約を定理として記述し、証明できない箇所をハザード候補として特定。LLMが生成したコードの検証や、コアロジックの安全性保証への応用が期待される。テストでは見つけにくい組み合わせによるバグを、静的検証によって見つけ出す先進的なアプローチである。","importance":8},{"title":"腰を守ろう。座り仕事にエルゴノミクスチェアが最適解なわけ【小寺信良のくらしDX】","url":"https://www.watch.impress.co.jp/docs/series/kodera/2159299.html","source":"Hatena","published_at":"2026-11-28 10:36","genre":"mobile","genre_label":"モバイル・ガジェット・個人開発","headline":"腰痛持ちライターが電動ワークチェア「LiberNovo Omni Pro」を徹底レビュー","summary":"長年腰痛に悩むライターが、クラウドファンディングで注目を集めた電動ワークチェア「LiberNovo Omni Pro」を試用した体験記。ロボット開発の知見を活かした本製品は、電動調整可能なランバーサポートやストレッチモード、座面の蒸れを防ぐAirFlow機構を備える。\n\n組み立ては比較的容易で、ヘッドレストの可動域が広くVR/ARグラス使用時にも快適。一方で、ランバーサポートの押し出し具合の調整には慣れが必要であり、ベストポジションを固定するよりも、こまめに設定を変えて姿勢を維持する使い方が推奨される。","importance":4},{"title":"GitHub Actions の lockfile と workflow 定義がずれたとき何が起こるのか - blog.re-taro.dev","url":"https://blog.re-taro.dev/p/01M7MSE6RTX3ZBPPK94XZC6ZZW/","source":"Hatena","published_at":"2026-11-28 21:43","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"GitHub Actionsのlockfileと定義が不一致の場合の挙動検証","summary":"GitHub Actionsに導入されたworkflow dependency lockfileについて、定義ファイルとの不一致が発生した際の挙動を検証。結論として、GitHub Actionsはlockfileを正として実行し、エントリがない場合は定義から再解決を試みる仕様であることが判明しました。\n\nCIの安全性を確保するためには、`gh actions-lock --verify`による検証をパイプラインに組み込み、不一致を未然に防ぐ運用が推奨されます。","importance":6},{"title":"AI音声による虚偽通報が深刻化","url":"https://gigazine.net/news/20261128-fake-911-call-ai/","source":"Hatena","published_at":"2026-11-28 08:02","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AI音声による自然な虚偽通報が深刻化、緊急通報センターの脅威に","summary":"AI技術の進化により、人間と区別がつかない自然な音声生成が可能となり、アメリカで警察への虚偽通報（スワッティング）が深刻化している。かつては識別が容易だった虚偽通報も、現在はAIによる自然な間や言い淀みを含んだ音声により、受付担当者の判断が困難になっている。\n\n専門家によると、緊急通報センターの約14％がAIツールの標的になったと報告されている。対策として、AIが推測しにくい細かい質問を行う訓練などが実施されているが、公共の安全を脅かす新たなサイバーセキュリティの課題として注目されている。","importance":8},{"title":"君もユーザー体験バリデーターにならないか？UI品質を向上させるデザイン批評の技術","url":"https://speakerdeck.com/ninjinkun/user-experience-validator","source":"Hatena","published_at":"2026-11-28 15:31","genre":"web","genre_label":"Web開発・言語","headline":"エンジニアのためのデザイン批評技術：UI品質を向上させるバリデーション","summary":"コーディングエージェントの普及により、エンジニアがUI生成に関与する機会が増える中、UI品質を担保するための「デザイン批評」の技術を解説。主観的な感想を客観的なフィードバックに変換する手法を提案しています。\n\nデザインの目的を理解し、文脈や制約を考慮した上で違和感を言語化する重要性を強調。デザイナーと協働する際や、AIが生成したUIを評価する際に役立つ思考法を提示しており、エンジニアが「ユーザー体験バリデーター」として活躍するための実践知が詰まっています。","importance":6},{"title":"GitHub ActionsからPATもGitHub App Private Keyも駆逐する","url":"https://zenn.dev/tmknom/articles/github-app-token-exchange-system","source":"Zenn","published_at":"2026-11-27 11:51","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"GitHub ActionsからPATとPrivate Keyを排除する「GATES」の紹介","summary":"GitHub Actionsにおけるクレデンシャル管理の課題を解決するソフトウェア「GATES（GitHub App Token Exchange System）」の紹介。PATやGitHub App Private Keyをワークフローに直接持たせるリスクを排除する。\n\nGitHub OIDCとAWS KMSを活用し、キーレスでGitHub App Tokenを払い出す仕組みを実現。LambdaがKMSの署名機能を利用することで、Private Keyの平文を参照せずにトークンを発行する。長命なクレデンシャルの漏えいリスクを最小化したい組織にとって、非常に強力なセキュリティソリューションとなる。","importance":9},{"title":"要約は手元のGemma、公開できる実装はクラウドへ。GPU 1台で回す振り分け表","url":"https://zenn.dev/mocotcn/articles/f89f20afc9f800","source":"Zenn","published_at":"2026-11-28 22:01","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ローカルLLMとクラウドAIを使い分けるGPUリソース最適化運用","summary":"限られたGPUリソースを有効活用するため、要約や小規模な処理はローカルのGemma、公開が必要な実装はクラウドのCodexへ振り分ける運用ルールを構築。実行環境の予約とモデルのアンロード管理を徹底することで、VRAMの競合を防いでいます。\n\n結論として、振り分け表による明確な運用基準を持つことで、AI利用時の迷いを減らし、セキュリティと効率を両立させることが可能です。ローカルとクラウドのハイブリッド運用は、個人開発における現実的な解となります。","importance":6},{"title":"もう他人ごとじゃないイベントソーシング：社会を支える既存システムへの部分適用","url":"https://es.kosui.workers.dev/","source":"Hatena","published_at":"2026-11-28 15:22","genre":"web","genre_label":"Web開発・言語","headline":"既存システムへのイベントソーシング部分適用：段階的導入のハンズオン","summary":"YAPC::Tokyo 2026で行われたイベントソーシングの部分適用に関するハンズオン資料。システム全体を移行することなく、既存の更新処理にイベント記録を追加することで、履歴追跡を可能にする段階的なアプローチを解説しています。\n\n架空の動物病院の来院管理システムを題材に、SQLのUPDATE処理に記録を足す手法をライブコーディング形式で紹介。既存の運用を大きく変えずに、業務イベントから「誰が・いつ・なぜ」を変更したかを説明できるようにする現実的な導入ステップを提示しています。","importance":6},{"title":"Innovation Sandbox on AWS v1.4 がリリースされました！","url":"https://zenn.dev/aws_japan/articles/innovation-sandbox-on-aws-v140-changes","source":"Zenn","published_at":"2026-11-27 15:44","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"「Innovation Sandbox on AWS v1.4」リリース、AIエージェントと統制機能を追加","summary":"AWSソリューション「Innovation Sandbox on AWS（ISB）」のv1.4がリリース。AIエージェントによる作業代行機能「Sandbox Spaces」と、MCPサーバーによる外部ツール連携が追加された。\n\nSandbox Spacesは、利用者の依頼に応じてエージェントがリソース作成や設定を行う機能で、Bedrock Guardrailsによる統制や権限セットによるアクセス制限が適用される。また、Claude CodeやCodexなどのMCPクライアントからISBを操作可能になり、開発フローの効率化が図られている。AWS環境のセルフサービス化とAI活用の両立を目指す組織に最適。","importance":7},{"title":"AIエージェントにWebのファイルを取得させるリスクについて考える","url":"https://zenn.dev/layerx/articles/65b4828efcaee2","source":"Zenn","published_at":"2026-11-27 10:48","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"AIエージェントにWebファイル読み込み機能を持たせる際のリスクと対策","summary":"AIエージェントにWeb上のPDF等を読み込ませる機能の実装に伴うセキュリティリスクを解説。特に「間接プロンプトインジェクション」により、エージェントが外部からの指示で意図しない挙動をとる危険性を指摘しています。\n\n対策として、モデルの改良に頼るのではなく、ツール実行時の制約強化や、被害を最小限に抑える構成の重要性を説いています。信頼できないコンテンツを扱う際の「致命的な3点セット」を理解し、安全なエージェント設計を行うための実践的な知見がまとめられています。","importance":9},{"title":"Perlと歩む未来 - go-perl がつなぐPerlの過去と未来 -","url":"https://speakerdeck.com/goccy/perl-to-ayumu-mirai-go-perl-ga-tsunagu-perl-no-kako-to-mirai","source":"Hatena","published_at":"2026-11-28 14:26","genre":"web","genre_label":"Web開発・言語","headline":"go-perlが切り拓くPerlの未来：CPAN資産とGoの融合","summary":"Perlの過去の資産を現代のGoエコシステムで活用するためのプロジェクト「go-perl」を紹介。Perl 5.44.0をWebAssembly経由でGoに自動変換し、Go上でPerlコードを動作させる技術的背景を解説しています。\n\n膨大なCPANモジュール資産をGoユーザーに提供し、Goのシングルバイナリやクロスコンパイル、GoroutinesといったメリットをPerlに還元することを目指しています。レガシー資産の有効活用と、言語間の垣根を超えた新しい開発体験の可能性を提示しています。","importance":6},{"title":"止められないDBをAWS DMSで移行してハマったこと（RDS for Oracle）","url":"https://zenn.dev/kiri0728/articles/c8d5f349b047dd","source":"Zenn","published_at":"2026-11-27 11:37","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"AWS DMSでRDS for Oracleを移行する際の注意点と仕組みによる再発防止策","summary":"AWS DMSを用いたRDS for Oracleの移行において、CDC（変更データキャプチャ）が同期されないトラブルと、接続テストでのエラーに直面した事例。原因はサプリメンタルロギング等の設定漏れと、ホスト名のタイプミスでした。\n\n移行成功の鍵は、その場しのぎの対応ではなく、移行前チェックリストの作成やストレージ監視の自動化など、仕組みでミスを防ぐ体制を構築することにあります。約150GBのDBを約10分の停止時間で移行した経験から、運用担当者への引き継ぎや手順の明確化の重要性が強調されています。","importance":7},{"title":"Jev使ってみてどうだった？ ～試してわかった活用のヒント～ イベントレポート","url":"https://zenn.dev/nori0__/articles/event-report-how-was-jev","source":"Zenn","published_at":"2026-11-28 19:29","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Jevを用いたポーカーAI開発における問いと設計の重要性","summary":"状態に対する問いを型付きで返すAI「Jev」を活用したポーカーAIの開発レポート。単純な選択ではなく、状況解釈・評価・決定の3フェーズに分割し、計算処理はコードで行うハイブリッド設計が有効であることが示されました。\n\nポイントは、AIに与える材料だけでなく「問いの設計」が重要である点です。Agentic Software Factoryの考え方に基づき、賢いIF文としてAIを組み込むことで、ルールベースAIと競合する高いパフォーマンスを実現しています。","importance":7},{"title":"古い PHP / Laravel の脆弱性対応は、Rector と AI でだいたい簡単に終わる","url":"https://zenn.dev/miraizuk/articles/ae8db2bc3ff561","source":"Zenn","published_at":"2026-11-28 01:15","genre":"web","genre_label":"Web開発・言語","headline":"RectorとAIを活用した古いPHP/Laravelシステムの脆弱性対応術","summary":"サポートが終了した古いPHPやLaravel環境の脆弱性対応において、個別のパッチ当てではなく、サポート対象バージョンへのアップグレードを推奨する解説記事。Rectorによる自動書き換えとAIによる修正を組み合わせることで、効率的な移行が可能となる。\n\n手順として、バージョン確認、脆弱性洗い出し、依存関係の整理、テスト環境の構築、Rectorの適用、段階的なバージョンアップ、AIによるエラー修正の順で解説。Rectorが対応できない仕様変更や型エラーを、AIにログを読み込ませて解決する手法が示されている。","importance":7},{"title":"【Win11新機能】もうインストールメディアは不要？　Windows 11「クラウドリビルド」のメリットと落とし穴","url":"https://atmarkit.itmedia.co.jp/ait/articles/2611/27/news020.html","source":"Hatena","published_at":"2026-11-27 08:18","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"USB不要でOS再インストール可能なWindows 11「クラウドリビルド」の活用法","summary":"Windows 11の新しい回復機能「クラウドリビルド」について、そのメリットと実行条件を解説。従来のインストールメディア作成が不要となり、Windows回復環境から直接最新のOSイメージとドライバを取得して再インストールが可能です。\n\n起動トラブル時の復旧やPC譲渡前のデータ消去に有効ですが、段階的ロールアウトである点や、正常時に更新プログラムを適用しておく必要がある点に注意が必要です。トラブル発生時に備え、本機能の仕組みと手順を把握しておくことが推奨されます。","importance":7},{"title":"データサイエンティストの Claude Code 活用術-Claude Code にデータ分析をさせる方法論","url":"https://speakerdeck.com/yossyds/deta-saientisuto-no-claude-code-katsuyoujutsu","source":"Hatena","published_at":"2026-11-28 12:03","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"データサイエンティストのためのClaude Code活用術：ドメイン知識の共有","summary":"Claude Codeを活用してデータ分析業務を効率化するための方法論を解説。AIに分析を丸投げするとゴールから逸脱しやすいという課題に対し、ドメイン知識を効率的に伝える仕組みを構築しています。\n\nプロジェクトごとの「logbook」や「CLAUDE.md」を活用し、過去の経緯や判断基準をAIに参照させることで、人間が付きっきりにならずとも一気通貫で分析を進められる体制を構築。AI時代のDS業務における生産性向上ノウハウを具体的に提示しています。","importance":7},{"title":"ZennのHTML埋め込みを試してみた","url":"https://zenn.dev/tyanakaz/articles/3577887b9d2d57","source":"Zenn","published_at":"2026-11-28 08:00","genre":"web","genre_label":"Web開発・言語","headline":"Zenn記事でHTML埋め込みを活用した図解・インタラクティブ表現の試み","summary":"Claude CodeやCodexを活用して生成したHTML/CSS/SVGによる図解を、Zennの記事内に埋め込む手法の検証記事。静的な画像ではなく、クリック操作やCSSアニメーションを用いたインタラクティブな表現を試みている。\n\nカテゴリによる絞り込み、タブ切り替え、折りたたみ、比較表の強調など、38個の作例を通じて、技術解説における視覚的な分かりやすさを追求。JavaScriptや文字入力欄が使えない制約下での実装テクニックがまとめられており、技術ブログの表現力を高めるための参考になる。","importance":5},{"title":"迷惑メール対策をしているのに、なぜ詐欺メールは届くのか","url":"https://zenn.dev/akagumi/articles/catch-all-phishing-invisible-chars","source":"Zenn","published_at":"2026-11-26 23:08","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"認証をすり抜ける詐欺メールの仕組みと迷惑メールフィルターの改善策","summary":"SPF/DKIM/DMARC認証を通過してしまう詐欺メールの巧妙な手口を分析。表示名とメールアドレスの不一致、見えない文字（ゼロ幅文字）の挿入、URLの偽装など、従来の認証や単純なキーワード判定では防げない手法が紹介されています。\n\nこれに対抗するため、見えない文字の除去・検知ロジックの強化や、文字参照の段階的デコード、名乗っているブランドとリンク先ドメインの照合など、より高度な判定ロジックへの作り直しが提案されています。メールセキュリティの限界と対策の最前線を知るための有益な記事です。","importance":8},{"title":"【AIボイス編集】ElevenLabsのTTSで作ったボイスのアクセントが気に入らない時、無理やり修正する方法【アクセント修正】","url":"https://zenn.dev/uxman/articles/aad71f1511633d","source":"Zenn","published_at":"2026-11-28 18:22","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"ElevenLabsのTTSアクセント修正をAIエージェントで自動化する手法","summary":"ElevenLabsのTTSで生成された音声のアクセントが意図と異なる場合、AIエージェントを活用して無理やり修正する技術的アプローチを紹介。音声を聞けないAIでも、ピッチ（F0）を数値化・解析することで、制御点を用いたピッチ曲線の再合成が可能になります。\n\n具体的には、PythonのParselmouthライブラリを用いてPraatの機能を呼び出し、特定の語のピッチを調整します。AIエージェントにスクリプト作成と実行を任せることで、人間は最終的な音声の採否を判断するだけで済むという、効率的なワークフローが提案されています。","importance":6},{"title":"自宅PCを格安ファイルサーバーとして構築してみた","url":"https://zenn.dev/nextbeat/articles/7c820845a91d7d","source":"Zenn","published_at":"2026-11-27 11:09","genre":"web","genre_label":"Web開発・言語","headline":"Cloudflare TunnelとAccessを活用したセキュアな自宅ファイルサーバー構築","summary":"ポート開放を行わず、外部から安全にアクセス可能な自宅ファイルサーバーを構築した事例。Cloudflare Tunnelで外部公開経路を確保し、Cloudflare AccessとAuth0を連携させることで、Googleアカウントによるソーシャルログインと認証を実装しました。\n\nTerraformによるインフラ管理や、セキュリティを考慮した認証フローの設計が特徴です。特に、認証情報をヘッダー経由で渡す際のセキュリティリスクや、将来的な認証統合の展望についても触れられており、個人開発におけるセキュアなネットワーク構築の参考になります。","importance":6},{"title":"Agentic CX Designer のアプリケーションを SDK でコード管理してみた","url":"https://zenn.dev/aws_japan/articles/92ccd59867575d","source":"Zenn","published_at":"2026-11-27 17:48","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Amazon ConnectのAgentic CX DesignerをSDKでコード管理する手法","summary":"Amazon ConnectのAgentic CX Designer（ACXD）において、ワークスペース画面での手動構築ではなく、SDKを用いたコードベースの管理手法を解説。Infrastructure as Codeの考え方を取り入れ、フローのデプロイやテストを自動化する。\n\nNode.jsスクリプトを用いて、あいさつを返すだけのアプリケーションを構築・デプロイする手順を紹介。APIキーによる認証や、ConnectのAWS SDKとの使い分けなど、実運用で重要となるポイントを網羅している。変更履歴の追跡や自動化を求める開発者にとって有用なガイドである。","importance":5},{"title":"「日本語で」と指示しても英語に戻るClaude Codeに、Stopフックで対処してみた","url":"https://zenn.dev/hitori_pm/articles/cc955887656339","source":"Zenn","published_at":"2026-11-26 22:22","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claude Codeの返答が英語に戻る問題を防ぐStopフックによる自動検査","summary":"Claude Codeで日本語での返答を指示しても、会話が長引くと英語に戻ってしまう問題に対し、Stopフックを用いた自動検査で対処した事例。返答内容をプログラムでチェックし、英語と判定された場合に日本語での書き直しを促す仕組みを導入しました。\n\nコードやURLは除外し、日本語文字数との比率で判定することで誤検知を抑制しています。指示ファイルに頼るだけでなく、機械的に守られているかを確認する仕組みを構築することの重要性を説いており、AIエージェント運用の実用的な知見が得られます。","importance":8},{"title":"[JSC] 数値で構成される配列に対して Array.prototype.flat を高速にした","url":"https://zenn.dev/itsu_dev/articles/1942c82c2f2e27","source":"Zenn","published_at":"2026-11-27 20:52","genre":"web","genre_label":"Web開発・言語","headline":"WebKit/JSCにおける数値配列向けArray.prototype.flatの高速化","summary":"WebKit/JavaScriptCore（JSC）の`Array.prototype.flat`実装において、数値配列に対する処理を最適化し、高速化したパッチについての技術解説。従来の実装では、配列のサイズ計算と要素コピーを再帰的に行っていたが、配列の疎密性に着目して最適化を行った。\n\nECMAScript仕様に基づき、ネストしていない配列では深さに依存せずコピーと同様の動作になることを確認。JSC内部のIndexingTypeを活用し、数値のみで構成される配列に対して効率的な処理を実現した。JavaScriptエンジンの内部実装に興味がある開発者にとって有益な知見である。","importance":5},{"title":"Frosty Friday Live Challenge まとめ Vol.10〜Vol.19","url":"https://zenn.dev/frostyfriday_jp/articles/frosty-friday-live-vol10-19","source":"Zenn","published_at":"2026-11-28 09:54","genre":"infra","genre_label":"インフラ・クラウド・セキュリティ","headline":"Snowflakeスキルアップ番組「Frosty Friday Live Challenge」Vol.10〜19まとめ","summary":"Snowflakeのスキルアップチャレンジ「Frosty Friday」を解説するYouTube番組の放送回をまとめた記事。Vol.10からVol.19までの内容を網羅している。\n\n各回では、Snowflakeの最新機能やELTアーキテクチャ、SQLテクニック、Snowpark、Streamlitなどの実践的なトピックが取り上げられている。GitHubリポジトリへのリンクや解説記事も併記されており、Snowflakeエンジニアの学習リソースとして活用できる。","importance":3},{"title":"禁止しても止まらないClaudeの「欲」を飼いならしてみる","url":"https://zenn.dev/rescuenow/articles/9d1e89a941f4f1","source":"Zenn","published_at":"2026-11-27 11:47","genre":"ai","genre_label":"AI・LLM・機械学習","headline":"Claudeの「頼まれていない挙動」を制御するプロンプトエンジニアリング実験","summary":"Claudeがコード生成時に頼まれていない機能を追加する「欲」を、どのように制御できるかを検証した実験記事。禁止命令、ドキュメント化、Issue起票、テストコードへの誘導など、複数の条件で比較を行った。\n\n結果として、肯定形で指示しても「正しく動かしたい」というAIの欲は抑えられなかったが、`@pytest.mark.xfail`を用いたテストコードとして提案させる手法が、本体コードへの余計な追加をゼロにする効果的な捌け口となった。AIの自律的な判断を適切に誘導するための実践的な知見である。","importance":6},{"title":"思いのままに変換したい〜日本語入力のためのVimプラグインCaskkを作った","url":"https://zenn.dev/ni57721/articles/vim-caskk-ime","source":"Zenn","published_at":"2026-11-27 20:00","genre":"web","genre_label":"Web開発・言語","headline":"Vim向けSKKプラグイン「Caskk」開発、AZIK対応と非同期辞書読み込みを実現","summary":"Vim向けの新しいSKKプラグイン「Caskk」の紹介。画面を見ずに変換できるIMEを目指し、候補の並び替え、動詞・形容詞の語幹変換、AZIKユーザー向けの入力テーブル設定など、高度なカスタマイズ機能を備える。\n\n特に、60万語規模の辞書を非同期で読み込むことで、起動時の待ち時間を解消した点が特徴。また、活用タグ付きの辞書作成や、登録時の活用補完機能など、実用性を重視した設計となっている。Vimでの日本語入力を効率化したいユーザーにとって強力なツールとなる。","importance":4}]};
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
