import type { SponsorConfig } from "../types/config";

export const sponsorConfig: SponsorConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description: "",

	// 赞助用途说明
	usage: "感谢您的关注与支持！如有赞助意愿，请联系我获取赞助方式。",

	// 是否显示赞助者列表
	showSponsorsList: false,

	// 是否显示评论区，需要先在 commentConfig.ts 启用评论系统
	showComment: false,

	// 是否在文章详情页底部显示赞助按钮
	showButtonInPost: false,

	// 赞助方式列表
	methods: [
		{
			name: "支付宝",
			icon: "fa7-brands:alipay",
			// 收款码图片路径 (需要放在 public 目录下)
			qrCode: "/assets/images/sponsor/alipay.png",
			link: "",
			description: "暂无赞助需求",
			enabled: false,
		},
		{
			name: "微信",
			icon: "fa7-brands:weixin",
			qrCode: "/assets/images/sponsor/wechat.png",
			link: "",
			description: "暂无赞助需求",
			enabled: false,
		},
		{
			name: "ko-fi",
			icon: "simple-icons:kofi",
			qrCode: "",
			link: "",
			description: "",
			enabled: false,
		},
		{
			name: "爱发电",
			icon: "simple-icons:afdian",
			qrCode: "",
			link: "",
			description: "",
			enabled: false,
		},
	],

	// 赞助者列表 (可选)
	sponsors: [],
};
