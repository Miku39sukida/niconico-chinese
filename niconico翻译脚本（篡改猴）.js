// ==UserScript==
// @name         niconico中文化
// @namespace    https://space.bilibili.com/592777997
// @version      1.0
// @description  将niconico网站界面翻译为中文
// @author       ボーカロイド大好き
// @match        *://*.nicovideo.jp/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAIKADAAQAAAABAAAAIAAAAACshmLzAAACIUlEQVRYCe1XPUvDUBQ1KcWPRdpCwYIOomlL7SBx8wc4ujopDkp1cdTNuungqqiTTq6ODjp0sYLiVGhTBwcXoaUO4gf9iOeEPCjBfNhScUgg3PvuPefc925bel+gz+VRFGU8EoksR6PRp0ql8uYCN9LJZHIkHA6vgvdSrVZrThzZKcmcruuHePcbjUYewpNueGKAvSUH74Eb3nUDkiTdmCJjzWYzhwJTdqLMEYP8KDHg5u2wIi4Jx87iFBI+Bp4kQwxEq7IszxWLxft2TiKRUFut1iXwEcaBOQJmDXi9HWf1vXRAL5fLFNonmQVwyut4PD4rxOgzJooTWyqVMm7FyXftgChCi05kUWTbjL2jwDx9xC5ghugjtqNpWpa+l8fYQCqVmqjX65sgKHgdu4JiM8AMmOJfpu037Sc2cGf6dqaFhBYMBvcKhcKjhC/OCNpXgHDIjtGLODZaCwQCKRnFF/66OA/EmqzNdhs/mV6c0oPmqOPn7UGga4i/Ab8Dfgf8Dvgd8Dvgd+BfdOC56z/1zgWeZcxm55zPOtfomPlq1CYdlwoF89kWApyKjUkZM9sg/Gnm2x9geCER03B7in4/eKo1iPUDeB9mHBBdw0C6i4uL5ngvwD3gFOBFIQiRE8z8q2L9kwXnGJwVkQPnDJwlsbZaxy8hZvcVCORIgr2KxWLrVgHrmhhiTU6OGlbMr9bpdDqEq9eGqqrDXonEkkOuG+cbJFHC+1aR7VgAAAAASUVORK5CYII=
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const regexTranslations = [
        [/^(\d{4}[春夏秋冬]年?)アニメ$/, "$1季动画"],
        [/^(音楽・サウンド)\s*\([0-9,]+\)$/, "$1"],
        [/^(ゲーム)\s*\([0-9,]+\)$/, "$1"],
        [/^(エンターテイメント)\s*\([0-9,]+\)$/, "$1"],
        [/^(その他)\s*\([0-9,]+\)$/, "$1"],
        [/^(ダンス)\s*\([0-9,]+\)$/, "$1"],
        [/^(アニメ)\s*\([0-9,]+\)$/, "$1"],
        [/^(技術・工作)\s*\([0-9,]+\)$/, "$1"],
        [/^(解説・講座)\s*\([0-9,]+\)$/, "$1"],
        [/^(スポーツ)\s*\([0-9,]+\)$/, "$1"],
        [/^(ラジオ)\s*\([0-9,]+\)$/, "$1"],
        [/^(乗り物)\s*\([0-9,]+\)$/, "$1"],
        [/^(旅行・アウトドア)\s*\([0-9,]+\)$/, "$1"],
        [/^(例のソレ)\s*\([0-9,]+\)$/, "$1"],
        [/^(料理)\s*\([0-9,]+\)$/, "$1"],
        [/^(動物)\s*\([0-9,]+\)$/, "$1"],
        [/^(社会・政治・時事)\s*\([0-9,]+\)$/, "$1"],
        [/^(自然)\s*\([0-9,]+\)$/, "$1"],
    ];
    // 格式：原文→译文→是否忽略换行→是否部分匹配→是否匹配pre标签
    const translations = [
        ["スマートフォン向けゲーム『プロジェクトセカイ カラフルステージ！ feat. 初音ミク』の魅力をお届けする公式チャンネルです！", "为您带来手机游戏「世界计划 缤纷舞台！ feat. 初音未来」魅力的官方频道！", false, false, false],
        ["作成できるマイリスト数が25→50件に！マイリスト登録件数の上限は100→25,000件になります", "创建的收藏列表数量从25增加到50，收藏列表注册上限从100增加到25,000", false, false, false],
        ["クリエイターをサポートすると、クリエイターのいつもの創作活動を応援できます。", "支持创作者，可以应援创作者日常的创作活动。", false, false, false],
        ["アニメ動画や生放送・マンガ・イラスト・最新情報をまとめたニコニコのサイト", "niconico动画、直播、漫画、插图等最新信息汇总网站", false, false, false],
        ["ニコニコからの通知を受け取る場合は、ONにしてください。", "要接收niconico通知，请设置为ON。", false, false, false],
        ["ニコニコの公式・ユーザー主催のお祭り情報をまとめて紹介！", "niconico正式用户组织的活动信息汇总！", false, false, false],
        ["定期でお支払いをされている情報の確認と管理ができます。", "可以确认和管理正在定期付款的信息。", false, false, false],
        ["フォローできるマイリスト数が20件から50件になります", "可以关注的我的收藏列表数量从20个增加到50个", false, false, false],
        ["ニコニ広告された動画のビデオクリップを紹介しています", "介绍被niconico广告的视频片段", false, false, false],
        ["好きな動画や自分の投稿動画をニコニ広告で紹介しよう。", "用niconico广告介绍喜欢的视频或自己投稿的视频吧。", false, false, false],
        ["視聴履歴で閲覧できる期間が30日→180日になります", "观看历史可查看时间从30天增加到180天", false, false, false],
        ["フォロー新着に公開するアクティビティを設定できます", "可以设置关注新视频的活动", false, false, false],
        ["設定の変更やフォロー解除は、各チャンネルで行えます", "您可以在每个频道中更改设置或取消关注", false, false, false],
        ["ニコニコからの各種メールが届かない場合の対処法", "收不到niconico各类邮件时的解决方法", false, false, false],
        ["一部デバイスでのセンシティブなコンテンツの表示", "部分设备敏感内容显示", false, false, false],
        ["気になる動画を追加できる押し出し式のリストです", "可以添加感兴趣视频的滑动列表", false, false, false],
        ["所持ニコニコポイントポイントの購入・明細確認", "所持niconico积分购买・明细确认", false, false, false],
        ["サムネイル上でのプレビュー再生を有効にする", "启用缩略图预览播放", false, false, false],
        ["をもって旧検索ページの提供を終了しました", "旧搜索页面提供已结束", false, false, false],
        ["お住まいの地域・国からは視聴できません。", "您居住地的国家无法观看，想看该动画的建议科学上网挂日本IP", false, false, true],
        ["「月刊ニュータイプ」公式ニュースサイト！", "「月刊Newtype」官方新闻站！", false, false, false],
        ["※プレビュー再生対応済みのページのみ", "※仅支持预览播放的页面", false, false, false],
        ["権利侵害に関する動画投稿ガイドライン", "关于权利侵害的视频投稿指南", false, false, false],
        ["動画・生放送に使用できる音源の検索", "可用于视频・直播的音源搜索", false, false, false],
        ["サポート中のクリエイターはいません", "没有正在支持的创作者", false, false, false],
        ["フォロー中のマイリストがありません", "您没有关注的收藏列表", false, false, false],
        ["プレミアム会員なら動画が見放題！", "成为高级会员即可无限观看视频！", false, false, false],
        ["アカウント・ログインで困った場合", "账户・登录遇到问题时", false, false, false],
        ["ニコニコのサイト全体・検索・通知", "niconico网站整体・搜索・通知", false, false, false],
        ["クリエイター奨励プログラム　など", "创作者奖励计划等", false, false, false],
        ["注意すること・してはいけないこと", "注意事项・禁止事项", false, false, false],
        ["イベント・キャンペーン・お知らせ", "活动・公告・通知", false, false, false],
        ["居住地・国からは視聴できません。", "您居住地的国家无法观看，想看该动画的建议科学上网挂日本IP", false, false, true],
        ["「あとで見る」に動画がありません", "稍后观看列表为空", false, false, false],
        ["マイページに関するフィードバック", "我的页面反馈", false, false, false],
        ["会員登録・アカウント・ログイン", "会员注册・账户・登录", false, false, false],
        ["ニコニコプレミアムの登録／解約", "niconico高级会员注册／解约", false, false, false],
        ["ニコニコチャンネルの入会／退会", "niconico频道加入／退出", false, false, false],
        ["このタグランキングをもっと見る", "查看更多标签排行榜", false, false, false],
        ["お知らせの受信設定ができます。", "可以设置通知接收。", false, false, false],
        ["お探しの動画は視聴できません", "您要的视频无法观看。", false, false, false],
        ["広告出稿に関するお問い合わせ", "关于广告投放的咨询", false, false, false],
        ["▲ページトップフィードバック", "▲页面顶部反馈", false, false, false],
        ["動画・生放送を視聴する　など", "观看视频・直播等", false, false, false],
        ["ニコニコの各サービス・アプリ", "niconico各服务・应用", false, false, false],
        ["ニコニコポイントの利用　など", "niconico积分使用等", false, false, false],
        ["各種通報の方法・トラブル対応", "各种举报方法・故障应对", false, false, false],
        ["ご意見・ご要望・お問い合わせ", "意见・建议・咨询", false, false, false],
        ["dアニメストア ニコニコ支店", "d动画商城 niconico分店", false, false, false],
        ["introroduction", "介绍", false, false, false],
        ["アニメランキングをもっと見る", "查看更多动画排行榜", false, false, false],
        ["まんがタイムきらら原作アニメ", "漫画时光Kirara原作动画", false, false, false],
        ["ミステリー・サスペンスアニメ", "悬疑・推理动画", false, false, false],
        ["週刊少年ジャンプ他原作アニメ", "周刊少年Jump等原作动画", false, false, false],
        ["少女漫画・女性漫画原作アニメ", "少女漫画・女性漫画原作动画", false, false, false],
        ["コメント付でアニメが見放題！", "带弹幕无限看动画！", false, false, false],
        ["タイムシフト予約はありません", "没有时光平移预约", false, false, false],
        ["動画に使用できる音源の検索", "可用于视频的音源搜索", false, false, false],
        ["クリエイターサポートツール", "创作者支持工具", false, false, false],
        ["\u00A0見つかりました", "\u00A0已找到", false, false, false],
        ["動画・番組視聴時のトラブル", "观看视频・节目时的故障", false, false, false],
        ["登録・解約ができない　など", "无法注册・解约等", false, false, false],
        ["サービス・使用環境から探す", "按服务・使用环境搜索", false, false, false],
        ["クリエイター奨励プログラム", "创作者奖励计划", false, false, false],
        ["電ファミニコゲームマガジン", "电Fami游戏杂志", false, false, false],
        ["ブラウザのプッシュ通知設定", "浏览器推送通知设置", false, false, false],
        ["他サービスのユーザーページ", "其他服务用户页面", false, false, false],
        ["デバイスの設定に合わせる", "跟随设备设置", false, false, false],
        ["ニコニコを初めて利用する", "首次使用niconico", false, false, false],
        ["ニコニコインフォについて", "关于niconico资讯", false, false, false],
        ["VOCALOID伝説入り", "VOCALOID传说曲达成", false, false, false],
        ["設定が設定されていません", "未设置", false, false, false],
        ["外部サービスログイン連携", "外部服务登录", false, false, false],
        ["メンテナンス・障害・復旧", "维护・故障・恢复", false, false, false],
        ["踊ってみた公式チャンネル", "官方舞蹈频道", false, false, false],
        ["チャンネルをフォローする", "关注频道", false, false, false],
        ["サイトのご利用にあたって", "使用本网站须知", false, false, false],
        ["バトル・アクションアニメ", "战斗动画", false, false, false],
        ["実績の取得に失敗しました", "获取成就失败", false, false, false],
        ["あとで見る・タイムシフト", "稍后观看・时光平移", false, false, false],
        ["プレゼントシリアルコード", "礼物序列号", false, false, false],
        ["メンテナンス・障害情報", "维护・故障信息", false, false, false],
        ["サポートからのお知らせ", "支持通知", false, false, false],
        ["RSS（更新情報）一覧", "RSS（更新信息）列表", false, false, false],
        ["サイトご利用にあたって", "使用本网站须知", false, false, false],
        ["アカウントログイン状況", "账户登录状态", false, false, false],
        ["アクティビティ公開設定", "活动公开设置", false, false, false],
        ["ニンテンドーアカウント", "任天堂账号", false, false, false],
        ["ニコニコ運営のおすすめ", "niconico运营建议", false, false, false],
        ["ニコニコからのお知らせ", "来自niconico的通知", false, false, false],
        ["ピックアップ生放送番組", "精选直播节目", false, false, false],
        ["ご意見・ご要望フォーム", "意见・建议表单", false, false, false],
        ["アニメ配信情報はこちら", "动画配信信息请点这里", false, false, false],
        ["ニコニコ支店で見放題 ", "niconico支店无限观看", false, false, false],
        ["無料アニメをもっと見る", "查看更多免费动画", false, false, false],
        ["今期アニメをもっと見る", "查看更多当前动画", false, false, false],
        ["ライトノベル原作アニメ", "轻小说原作动画", false, false, false],
        ["ギャグ・コメディアニメ", "搞笑・喜剧动画", false, false, false],
        ["マイリスト数が少ない順", "收藏数少到多", false, false, false],
        ["プロジェクトセカイ公式", "世界计划官方", false, false, false],
        ["タイムシフト予約リスト", "时光平移预约列表", false, false, false],
        ["放送中の番組を確認する", "查看正在直播的节目", false, false, false],
        ["他サービスのマイページ", "其他服务的我的页面", false, false, false],
        ["干物妹！うまるちゃん", "干物妹！小埋", false, false, false],
        ["フォロー中の新着動画", "已关注的新视频", true, false, false],
        ["ニコニコ動画メニュー", "niconico视频菜单", false, false, false],
        ["クリエイター収入窓口", "创作者收入窗口", false, false, false],
        ["ヘルプ / サポート", "帮助 / 支持", false, false, false],
        ["動画を紹介するには？", "如何介绍视频？", false, false, false],
        ["クリエイターサポート", "创作者支持", false, false, false],
        ["ニコニコQ（実験中）", "niconico Q（实验中）", false, false, false],
        ["チャンネル開設・運用", "频道开设・运营", false, false, false],
        ["チャンネル開設者向け", "面向频道开设者", false, false, false],
        ["アプリケーション連携", "应用绑定", false, false, false],
        ["声優情報をもっと見る", "查看更多音优信息", false, false, false],
        ["恋愛・ラブコメアニメ", "恋爱・爱情喜剧动画", false, false, false],
        ["コメント数が少ない順", "评论数少到多", false, false, false],
        ["いいね！数が少ない順", "点赞数少到多", false, false, false],
        ["マイリスト数が多い順", "收藏数多到少", false, false, false],
        ["ニコニコ総合メニュー", "niconico综合菜单", false, false, false],
        ["生放送を予約しました", "已预约直播", false, false, false],
        ["自分の新着を確認する", "查看您的最新动态", false, false, false],
        ["高校生・青春アニメ", "高中生・青春动画", false, false, false],
        ["ホラー・怖いアニメ", "恐怖・惊悚动画", false, false, false],
        ["泣ける・感動アニメ", "催泪・感动动画", false, false, false],
        ["Nアニメスペシャル", "N动画特别篇", false, false, false],
        ["あなたへのおすすめ", "为你推荐", false, false, false],
        ["プレミアム限定動画", "高级会员限定视频", true, false, false],
        ["プレミアム会員登録", "注册高级会员", false, false, false],
        ["ニコニコ動画TOP", "niconico视频首页", false, false, false],
        ["TV放送中のアニメ", "TV播放中的动画", false, false, false],
        ["ニコニコ広場(β)", "niconico广场(β)", false, false, false],
        ["エンターテイメント", "娱乐", false, false, false],
        ["検索条件を保存する", "保存搜索条件", false, false, false],
        ["推奨環境・動作環境", "推荐环境・运行环境", false, false, false],
        ["ニコニコチャンネル", "niconico频道", false, false, false],
        ["バーチャルキャスト", "Virtual Cast", false, false, false],
        ["楽曲収益化サービス", "歌曲收益化服务", false, false, false],
        ["ニコニコ広場（β）", "niconico广场（β）", false, false, false],
        ["権利者法人の皆様へ", "致权利方企业", false, false, false],
        ["登録メールアドレス", "注册邮箱", false, false, false],
        ["定期お支払いの管理", "定期付款管理", false, false, false],
        ["ニコニコを退会する", "退出niconico", false, false, false],
        ["プレミアム限定動画", "高级会员限定视频", true, false, false],
        ["イントロダクション", "介绍", false, false, false],
        ["最新無料 声優動画", "最新免费声优动画", false, false, false],
        ["ファンタジーアニメ", "奇幻动画", false, false, false],
        ["日常系・ゆるアニメ", "日常系・轻松动画", false, false, false],
        ["投稿日時が新しい順", "投稿时间新到旧", false, false, false],
        ["コメントが新しい順", "评论时间新到旧", false, false, false],
        ["コメント数が多い順", "评论数多到少", false, false, false],
        ["いいね！数が多い順", "点赞数多到少", false, false, false],
        ["動画を投稿しました", "已发布视频", false, false, false],
        ["ニコニ広告しました", "已发布广告", false, false, false],
        ["放送リクエストする", "请求直播", false, false, false],
        ["サービスメニュー", "服务菜单", false, false, false],
        ["人気のアニメ作品", "热门动画作品", false, false, false],
        ["アニメ情報を知る", "了解动画资讯", false, false, false],
        ["アニメアンケート", "动画问卷调查", false, false, false],
        ["アニメ50音検索", "动画50音搜索", false, false, false],
        ["Nアニメについて", "关于N动画", false, false, false],
        ["アニメ関連サイト", "动画相关网站", false, false, false],
        ["マイリスト登録数", "个人收藏量", false, false, false],
        ["ニコニコインフォ", "niconico资讯", false, false, false],
        ["旅行・アウトドア", "旅行・户外", false, false, false],
        ["社会・政治・時事", "社会・政治・时事", false, false, false],
        ["カテゴリから探す", "按分类搜索", false, false, false],
        ["ニコニコについて", "关于niconico", false, false, false],
        ["クリエイター向け", "面向创作者", false, false, false],
        ["ご利用上の注意点", "使用注意事项", false, false, false],
        ["サービス別ヘルプ", "各服务帮助", false, false, false],
        ["ニコニ・コモンズ", "niconico共享", false, false, false],
        ["ニコニコニュース", "niconico新闻", false, false, false],
        ["ニコニコポイント", "niconico积分", false, false, false],
        ["カスタムキャスト", "Custom Cast", false, false, false],
        ["プロセカNEXT", "世界计划NEXT", false, false, false],
        ["プロフィール設定", "个人设置", false, false, false],
        ["セキュリティ設定", "安全设置", false, false, false],
        ["お知らせ受信設定", "通知接收设置", false, false, false],
        ["連携していません", "未绑定", false, true, false],
        ["最新無料声优视频", "最新免费声优视频", false, false, false],
        ["アニメランキング", "动画排行榜", false, false, false],
        ["アニメ生放送予定", "动画直播预定", false, false, false],
        ["ただいま放送中！", "当前直播中！", false, false, false],
        ["フォローしてね！", "记得关注哟！（好像没法汉化X的网页框架呢）", false, false, false],
        ["ゲーム原作アニメ", "游戏原作动画", false, false, false],
        ["高校・青春アニメ", "高中生・青春动画", false, false, false],
        ["生放送予約・開始", "直播预约・开始", false, false, false],
        ["投稿日時が古い順", "投稿时间旧到新", false, false, false],
        ["再生数が少ない順", "播放数少到多", false, false, false],
        ["コメントが古い順", "评论时间旧到新", false, false, false],
        ["再生時間が長い順", "播放时间长到短", false, false, false],
        ["再生時間が短い順", "播放时间短到长", false, false, false],
        ["生放送ランキング", "直播排行榜", false, false, false],
        ["ニコニコガレージ", "niconico garage", false, false, false],
        ["ショートアニメ", "短动画", false, false, false],
        ["女性向けアニメ", "女性动画", false, false, false],
        ["ヒーローアニメ", "英雄动画", false, false, false],
        ["イケメンアニメ", "帅哥动画", false, false, false],
        ["ハーレムアニメ", "后宫动画", false, false, false],
        ["新作アニメ一覧", "最新动画列表", false, false, false],
        ["放送クール一覧", "放送档期列表", false, false, false],
        ["声優50音検索", "声优50音搜索", false, false, false],
        ["ニコニコで人気", "niconico热门排序", false, false, false],
        ["設定をリセット", "重置设置", false, false, false],
        ["フィードバック", "反馈", false, false, false],
        ["プレビュー再生", "预览播放", false, false, false],
        ["▲ページトップ", "跳转顶部", false, false, false],
        ["動画を投稿する", "投稿视频", false, false, false],
        ["アカウント設定", "账户设置", false, false, false],
        ["プレミアム登録", "注册高级会员", false, false, false],
        ["ご意見・ご要望", "意见・建议", false, false, false],
        ["おすすめの動画", "推荐的视频", false, false, false],
        ["急上昇中のタグ", "急上升的标签", false, false, false],
        ["音楽・サウンド", "音乐・音效", false, false, false],
        ["が\u00A0", "为\u00A0", false, false, false],
        ["ニコニコ生放送", "niconico直播", false, false, false],
        ["その他サービス", "其他服务", false, false, false],
        ["スマートフォン", "智能手机", false, false, false],
        ["チャンネル開設", "开设频道", false, false, false],
        ["コメントリスト", "评论列表", false, false, false],
        ["パスワード変更", "密码变更", false, false, false],
        ["お住まいの地域", "居住地", false, true, false],
        ["オリジナル記事", "原创文章", false, false, false],
        ["機能追加・改善", "功能新增・改进", false, false, false],
        ["公式生放送情報", "官方直播信息", false, false, false],
        ["今話題のアニメ", "当前动画", false, false, false],
        ["最新無料アニメ", "最新免费动画", false, false, false],
        ["おすすめアニメ", "推荐动画", false, false, false],
        ["声優チャンネル", "声优频道", false, false, false],
        ["アイドルアニメ", "偶像动画", false, false, false],
        ["ロボットアニメ", "机器人动画", false, false, false],
        ["スポーツアニメ", "体育动画", false, false, false],
        ["コンテンツ投稿", "内容投稿", false, false, false],
        ["マイリスト一覧", "个人收藏列表", false, false, false],
        ["シリーズー一覧", "系列列表", false, false, false],
        ["動画・シリーズ", "视频・系列", false, false, false],
        ["再生数が多い順", "播放数多到少", false, false, false],
        ["動画ランキング", "视频排行榜", false, false, false],
        ["ニコニコ大百科", "Niconico大百科", false, false, false],
        ["動画購入履歴へ", "前往视频购买历史", false, false, false],
        ["生放送購入履歴", "直播购买历史", false, false, false],
        ["アニメを見る", "观看动画", false, false, false],
        ["アニメを探す", "寻找动画", false, false, false],
        ["コメント日時", "评论时间", false, false, false],
        ["検索フィルタ", "搜索筛选", false, false, false],
        ["24時間以内", "24小时以内", false, false, false],
        ["ライトモード", "浅色模式", false, false, false],
        ["ダークモード", "深色模式", false, false, false],
        ["おすすめ動画", "推荐视频", false, false, false],
        ["ポイント購入", "购买积分", false, false, false],
        ["ヘッダー追従", "页头跟随", false, false, false],
        ["ニコ生ゲーム", "niconico直播游戏", false, false, false],
        ["いいね！履歴", "点赞历史", false, false, false],
        ["NicoFT", "NicoFT", false, false, false],
        ["総コメント数", "评论总数", false, false, false],
        ["ニコニコ動画", "niconico视频", false, false, false],
        ["初めての方へ", "初次使用指南", false, false, false],
        ["よくある質問", "常见问题", false, false, false],
        ["有料サービス", "付费服务", false, false, false],
        ["ニコニコ静画", "niconico静画", false, false, false],
        ["端末別ヘルプ", "按设备帮助", false, false, false],
        ["サービス一覧", "服务列表", false, false, false],
        ["お問い合わせ", "联系我们", false, false, false],
        ["取材・プレス", "采访・新闻", false, false, false],
        ["ログイン日時", "登录时间", false, false, false],
        ["タイムゾーン", "时区", false, false, false],
        ["新着コメント", "新评论", false, false, false],
        ["トップに戻る", "返回顶部", false, false, false],
        ["アニメ生放送", "动画直播", false, false, false],
        ["アニメ50音", "动画50音", false, false, false],
        ["関連タイトル", "相关标题", false, false, false],
        ["前期のアニメ", "上一季动画", false, false, false],
        ["来期のアニメ", "下一季动画", false, false, false],
        ["異世界アニメ", "异世界动画", false, false, false],
        ["美少女アニメ", "美少女动画", false, false, false],
        ["お仕事アニメ", "工作动画", false, false, false],
        ["動画視聴履歴", "视频观看历史", false, false, false],
        ["生放送番組表", "直播节目表", false, false, false],
        ["サポートする", "支持", false, false, false],
        ["サポートとは", "什么是支持", false, false, false],
        ["フォロー新着", "关注最新", false, false, false],
        ["フォロー一覧", "关注列表", false, false, false],
        ["戦争アニメ", "战争动画", false, false, false],
        ["妖怪アニメ", "妖怪动画", false, false, false],
        ["探偵アニメ", "侦探动画", false, false, false],
        ["幼女アニメ", "萝莉动画", false, false, false],
        ["学園アニメ", "校园动画", false, false, false],
        ["曜日別一覧", "按星期分类列表", false, false, false],
        ["声優TOP", "声优TOP", false, false, false],
        ["いいね！数", "点赞数", false, false, false],
        ["コメント数", "评论数", false, false, false],
        ["20分以上", "20分钟以上", false, false, false],
        ["1時間以内", "1小时以内", false, false, false],
        ["1週間以内", "1周以内", false, false, false],
        ["1ヶ月以内", "1个月以内", false, false, false],
        ["日付を指定", "指定日期", false, false, false],
        ["キーワード", "关键词", false, false, false],
        ["フォロー中", "已关注", false, false, false],
        ["公式サイト", "正式网站", false, false, false],
        ["投稿／放送", "投稿／直播", false, false, false],
        ["ニコニ立体", "niconico立体", false, false, false],
        ["ニコニ貢献", "niconico贡献", false, false, false],
        ["ニコニ広告", "niconico广告", false, false, false],
        ["あとで見る", "稍后观看", false, false, false],
        ["ランキング", "排行榜", false, false, false],
        ["マイリスト", "个人收藏", false, false, false],
        ["もっと見る", "查看更多", false, false, false],
        ["チャンネル", "频道", false, false, false],
        ["ニコニコQ", "niconico Q", false, false, false],
        ["ログアウト", "登出", false, false, false],
        ["不具合報告", "故障报告", false, false, false],
        ["技術・工作", "技术・手工", false, false, false],
        ["解説・講座", "解说・讲座", false, false, false],
        ["動画の投稿", "视频投稿", false, false, false],
        ["番組の放送", "节目直播", false, false, false],
        ["総合ヘルプ", "综合帮助", false, false, false],
        ["意见・建议", "意见・建议", false, false, false],
        ["2段階認証", "2步验证", false, false, false],
        ["回答しない", "不回答", false, false, false],
        ["トピックス", "主题", false, false, false],
        ["アクセス数", "访问数", false, false, false],
        ["関連マンガ", "相关漫画", false, false, false],
        ["無料アニメ", "免费动画", false, false, false],
        ["今期アニメ", "当前动画", false, false, false],
        ["今期最新話", "本季最新话", false, false, false],
        ["SFアニメ", "科幻动画", false, false, false],
        ["音楽アニメ", "音乐动画", false, false, false],
        ["魔法アニメ", "魔法动画", false, false, false],
        ["動物アニメ", "动物动画", false, false, false],
        ["冒険アニメ", "冒险动画", false, false, false],
        ["フォロワー", "粉丝", false, false, false],
        ["読み込み中", "加载中", false, false, false],
        ["実績・図鑑", "成就・图鉴", false, false, false],
        ["ギフト図鑑", "礼物图鉴", false, false, false],
        ["ニコられた", "被nico了", false, false, false],
        ["生放送視聴", "直播观看", false, false, false],
        ["サポート中", "正在支持", false, false, false],
        ["妹アニメ", "妹系动画", false, false, false],
        ["ニコニコ", "niconico", false, false, false],
        ["投稿日時", "投稿时间", false, false, false],
        ["再生時間", "播放时长", false, false, false],
        ["動画種別", "视频类型", false, false, false],
        ["指定なし", "不指定", false, false, false],
        ["ユーザー", "用户", false, false, false],
        ["5分以内", "5分钟以内", false, false, false],
        ["1年以内", "1年以内", false, false, false],
        ["ジャンル", "类型", false, false, false],
        ["適用する", "应用", false, false, false],
        ["フィルタ", "筛选", false, false, false],
        ["新着動画", "新视频", false, false, false],
        ["表示切替", "切换显示", false, false, false],
        ["動画投稿", "视频投稿", false, false, false],
        ["動画一覧", "视频列表", false, false, false],
        ["絞り込み", "筛选", false, false, false],
        ["連続再生", "连播", false, false, false],
        ["視聴履歴", "观看历史", false, false, false],
        ["Nアニメ", "N动画", false, false, false],
        ["ブロマガ", "博客", false, false, false],
        ["コモンズ", "共享", false, false, false],
        ["ニュース", "新闻", false, false, false],
        ["ログイン", "登录", false, false, false],
        ["イラスト", "插画", false, false, false],
        ["お知らせ", "通知", false, false, false],
        ["動作環境", "运行环境", false, false, false],
        ["利用規約", "使用条款", false, false, false],
        ["運営会社", "运营公司", false, false, false],
        ["総動画数", "视频总数", false, false, false],
        ["総再生数", "播放总数", false, false, false],
        ["紹介履歴", "介绍历史", false, false, false],
        ["例のソレ", "那个", false, false, false],
        ["スポーツ", "体育", false, false, false],
        ["ウーザー", "用户", false, false, false],
        ["シリーズ", "系列", false, false, false],
        ["ボカコレ", "VocaColle", false, false, false],
        ["运营公司", "运营公司", false, false, false],
        ["故障报告", "故障报告", false, false, false],
        ["広告出稿", "广告投放", false, false, false],
        ["採用情報", "招聘信息", false, false, false],
        ["いいね！", "点赞", false, false, false],
        ["フォロー", "关注", false, false, false],
        ["サポート", "支持", false, false, false],
        ["タグ編集", "标签编辑", false, false, false],
        ["会員状態", "会员状态", false, false, false],
        ["一般会員", "普通会员", false, false, false],
        ["表示設定", "显示设置", false, false, false],
        ["生年月日", "出生日期", false, false, false],
        ["掲載記事", "发布文章", false, false, false],
        ["推しの子", "我推的孩子", false, true, false],
        ["キャスト", "Cast", false, false, false],
        ["一挙放送", "连播", false, false, false],
        ["声優特番", "声优特别节目", false, false, false],
        ["放送する", "开始直播", false, false, false],
        ["動画視聴", "视频观看", false, false, false],
        ["ニコった", "nico了", false, false, false],
        ["すべて", "全部", false, false, false],
        ["再生数", "播放数", false, false, false],
        ["開始日", "开始日", false, false, false],
        ["終了日", "结束日", false, false, false],
        ["テーマ", "主题", false, false, false],
        ["生放送", "直播", false, false, false],
        ["大百科", "大百科", false, false, false],
        ["その他", "其他", false, false, false],
        ["マンガ", "漫画", false, false, false],
        ["遊戯王", "游戏王", false, false, false],
        ["ラジオ", "广播", false, false, false],
        ["ダンス", "舞蹈", false, false, false],
        ["乗り物", "交通工具", false, false, false],
        ["アニメ", "动画", false, false, false],
        ["ゲーム", "游戏", false, false, false],
        ["ヘルプ", "帮助", false, false, false],
        ["TOP", "首页", false, false, false],
        ["を含む", "的", false, false, false],
        ["ギフト", "礼物", false, false, false],
        ["接続元", "连接源", false, false, false],
        ["連携中", "已绑定", false, false, false],
        ["アジア", "Asia", false, true, false],
        ["1週間", "1周", false, false, false],
        ["バッジ", "徽章", false, false, false],
        ["新着", "最新", false, false, false],
        ["実績", "成就", false, false, false],
        ["频道", "频道", false, false, false],
        ["タグ", "标签", false, false, false],
        ["実況", "实況", false, false, false],
        ["動画", "视频", false, false, false],
        ["静画", "静画", false, false, false],
        ["動物", "动物", false, false, false],
        ["自然", "自然", false, false, false],
        ["料理", "料理", false, false, false],
        ["この", "包含", false, false, false],
        ["設定", "设置", false, false, false],
        ["宣言", "宣言", false, false, false],
        ["共有", "分享", false, false, false],
        ["変更", "变更", false, false, false],
        ["確認", "确认", false, false, false],
        ["声優", "声优", false, false, false],
        ["全て", "全部", false, false, false],
        ["今日", "今天", false, false, false],
        ["昨日", "昨天", false, false, false],
        ["履歴", "历史", false, false, false],
        ["翻訳", "翻译", false, false, false],
        ["件", "个", false, false, false],
    ];

    function normalizeText(text) {
        return text.replace(/[\s\n\r\t\x00-\x1F\x7F]+/g, "");
    }

    function translateRegex(text) {
        for (const [regex, replacement] of regexTranslations) {
            if (regex.test(text)) {
                const replaced = text.replace(regex, replacement);
                const translated = translateText(replaced, false);
                if (translated !== null) {
                    const numberPart = text.match(/\([0-9,]+\)/);
                    return translated + (numberPart ? numberPart[0] : "");
                }
                return replaced;
            }
        }
        return text;
    }

    function translateText(text, isPre) {
        for (const [jp, cn, ignoreWhitespace, partialMatch, matchPre] of translations) {
            if (!ignoreWhitespace && !partialMatch && text === jp) {
                if (!isPre || matchPre) {
                    return cn;
                }
            }
        }
        return null;
    }

    function translatePartial(text, isPre) {
        for (const [jp, cn, ignoreWhitespace, partialMatch, matchPre] of translations) {
            if (partialMatch && text.includes(jp)) {
                if (!isPre || matchPre) {
                    return text.replace(jp, cn);
                }
            }
        }
        return null;
    }

    function translateWithWhitespace(text, hasBr, isPre) {
        const normalized = normalizeText(text);
        for (const [jp, cn, ignoreWhitespace, partialMatch, matchPre] of translations) {
            if (ignoreWhitespace && !partialMatch && normalized === normalizeText(jp)) {
                if (!isPre || matchPre) {
                    if (hasBr) {
                        return cn;
                    }
                    return cn.replace(/<br>/g, "");
                }
            }
        }
        return null;
    }

    function checkBrOnly(node) {
        let hasBr = false;
        for (const child of node.childNodes) {
            if (child.nodeType === Node.TEXT_NODE) {
                continue;
            }
            if (child.nodeType === Node.ELEMENT_NODE && (child.tagName === "BR" || child.tagName === "WBR")) {
                hasBr = true;
                continue;
            }
            return { canTranslate: false, hasBr: false };
        }
        return { canTranslate: true, hasBr };
    }

    function translateNode(node, isPre = false) {
        if (node.nodeType === Node.TEXT_NODE) {
            let translated = translateText(node.textContent, isPre);
            if (translated === null) {
                translated = translatePartial(node.textContent, isPre);
            }
            if (translated === null) {
                translated = translateRegex(node.textContent);
            }
            if (translated !== null && translated !== node.textContent) {
                node.textContent = translated;
            }
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            if (node.tagName === "SCRIPT" || node.tagName === "STYLE" || node.tagName === "TEXTAREA" || node.tagName === "INPUT") {
                return;
            }
            const currentIsPre = isPre || node.tagName === "PRE";
            if (node.tagName === "A" || node.tagName === "SPAN" || node.tagName === "BUTTON" || node.tagName === "LABEL" || node.tagName === "OPTION" || node.tagName === "P" || node.tagName === "PRE") {
                const { canTranslate, hasBr } = checkBrOnly(node);
                if (canTranslate) {
                    const translatedWS = translateWithWhitespace(node.textContent, hasBr, currentIsPre);
                    if (translatedWS !== null) {
                        if (hasBr) {
                            node.innerHTML = translatedWS;
                            return;
                        }
                        node.textContent = translatedWS;
                        return;
                    }
                }
            }
            for (const child of node.childNodes) {
                translateNode(child, currentIsPre);
            }
            if (node.tagName === "A" || node.tagName === "SPAN" || node.tagName === "BUTTON" || node.tagName === "LABEL" || node.tagName === "OPTION" || node.tagName === "PRE") {
                let translated = translateText(node.textContent, currentIsPre);
                if (translated === null) {
                    translated = translatePartial(node.textContent, currentIsPre);
                }
                if (translated === null) {
                    translated = translateRegex(node.textContent);
                }
                if (translated !== null && translated !== node.textContent) {
                    node.textContent = translated;
                }
            }
            const title = node.getAttribute("title");
            if (title) {
                let translated = translateText(title, isPre);
                if (translated === null) {
                    translated = translatePartial(title, isPre);
                }
                if (translated !== null && translated !== title) {
                    node.setAttribute("title", translated);
                }
            }
            const placeholder = node.getAttribute("placeholder");
            if (placeholder) {
                let translated = translateText(placeholder, isPre);
                if (translated === null) {
                    translated = translatePartial(placeholder, isPre);
                }
                if (translated !== null && translated !== placeholder) {
                    node.setAttribute("placeholder", translated);
                }
            }
            const ariaLabel = node.getAttribute("aria-label");
            if (ariaLabel) {
                let translated = translateText(ariaLabel, isPre);
                if (translated === null) {
                    translated = translatePartial(ariaLabel, isPre);
                }
                if (translated !== null && translated !== ariaLabel) {
                    node.setAttribute("aria-label", translated);
                }
            }
        }
    }

    const cssContentTranslations = [
        ["動画配信や生放送開始の通知が、\\a ニコレポ・スマホアプリに届きます！", "视频直播或直播开始的通知会发送到niconico报告和手机APP！"],
    ];

    function translateCssContent() {
        for (let i = 0; i < document.styleSheets.length; i++) {
            try {
                const sheet = document.styleSheets[i];
                const rules = sheet.cssRules || sheet.rules;
                for (let j = 0; j < rules.length; j++) {
                    const rule = rules[j];
                    if (rule.style && rule.style.content) {
                        let content = rule.style.content;
                        for (const [jp, cn] of cssContentTranslations) {
                            if (content.includes(jp)) {
                                rule.style.content = content.replace(jp, cn);
                            }
                        }
                    }
                }
            } catch (e) {
                // 跨域样式表会抛出错误，忽略
            }
        }
    }

    function translatePage() {
        translateNode(document.body);
        translateCssContent();
    }

    translatePage();

    const observer = new MutationObserver((mutations) => {
        let needRetranslate = false;
        for (const mutation of mutations) {
            if (mutation.type === 'childList') {
                for (const node of mutation.addedNodes) {
                    translateNode(node);
                }
            } else if (mutation.type === 'characterData') {
                translateNode(mutation.target);
            } else if (mutation.type === 'attributes') {
                const attrName = mutation.attributeName;
                if (attrName === 'title' || attrName === 'placeholder' || attrName === 'aria-label') {
                    const node = mutation.target;
                    const value = node.getAttribute(attrName);
                    if (value) {
                        let translated = translateText(value, false);
                        if (translated === null) {
                            translated = translatePartial(value, false);
                        }
                        if (translated !== null && translated !== value) {
                            node.setAttribute(attrName, translated);
                        }
                    }
                }
            }
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['title', 'placeholder', 'aria-label'],
    });

    setInterval(() => {
        translatePage();
    }, 2000);
})();
