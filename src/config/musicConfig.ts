import type { MusicPlayerConfig } from "../types/config";

// 音乐播放器配置
export const musicPlayerConfig: MusicPlayerConfig = {
	// 禁用音乐播放器方法：
	// 模板默认侧边栏和导航栏两个都显示
	// 1. 侧边栏：在 sidebarConfig.ts 侧边栏配置把音乐组件 enable 设为 false 禁用即可
	// 2. 导航栏：在本配置文件把 showInNavbar 设为 false 禁用即可

	// 是否在导航栏显示音乐播放器入口
	showInNavbar: true,

	// 使用方式："meting" 使用 Meting API，"local" 使用本地音乐列表
	mode: "local",

	// 默认音量 (0-1)
	volume: 0.7,

	// 播放模式：'list'=列表循环，'one'=单曲循环，'random'=随机播放
	playMode: "list",

	// 是否显启用歌词
	showLyrics: true,

	// Meting API 配置（当 mode 为 'meting' 时使用）
	meting: {
		api: "https://api.i-meto.com/meting/api?server=:server&type=:type&id=:id&r=:r",
		server: "netease",
		type: "playlist",
		id: "10046455237",
		auth: "",
		fallbackApis: [
			"https://api.injahow.cn/meting/?server=:server&type=:type&id=:id",
			"https://api.moeyao.cn/meting/?server=:server&type=:type&id=:id",
		],
	},

	// 本地音乐配置（当 mode 为 'local' 时使用）
	local: {
		playlist: [
			// 知更鸟系列
			{
				name: "使一颗心免于哀伤",
				artist: "知更鸟 / HOYO-MiX / Chevy",
				url: "/music/01-music.mp3",
				cover: "/assets/music/cover/109951169585655912.webp",
				lrc: "/music/01-music.lrc",
			},
			{
				name: "使一颗心免于哀伤（伴奏）",
				artist: "HOYO-MiX",
				url: "/music/HOYO-MiX - 使一颗心免于哀伤（伴奏）.mp3",
				cover: "/assets/music/cover/109951169585655912.webp",
				lrc: "/music/HOYO-MiX - 使一颗心免于哀伤（伴奏）.lrc",
			},
			{
				name: "在银河中孤独摇摆",
				artist: "知更鸟 / HOYO-MiX / Chevy",
				url: "/music/02-music.mp3",
				cover: "/assets/music/cover/109951169585655912.webp",
				lrc: "/music/02-music.lrc",
			},
			{
				name: "在银河中孤独摇摆（伴奏）",
				artist: "HOYO-MiX",
				url: "/music/HOYO-MiX - 在银河中孤独摇摆（伴奏）.mp3",
				cover: "/assets/music/cover/109951169585655912.webp",
				lrc: "/music/HOYO-MiX - 在银河中孤独摇摆（伴奏）.lrc",
			},
			{
				name: "希望有羽毛和翅膀",
				artist: "知更鸟 / HOYO-MiX / Chevy",
				url: "/music/03-music.mp3",
				cover: "/assets/music/cover/109951169585655912.webp",
				lrc: "/music/03-music.lrc",
			},
			{
				name: "希望有羽毛和翅膀（伴奏）",
				artist: "HOYO-MiX",
				url: "/music/HOYO-MiX - 希望有羽毛和翅膀（伴奏）.mp3",
				cover: "/assets/music/cover/109951169585655912.webp",
				lrc: "/music/HOYO-MiX - 希望有羽毛和翅膀（伴奏）.lrc",
			},
			{
				name: "若我不曾见过太阳",
				artist: "知更鸟 / HOYO-MiX / Chevy",
				url: "/music/04-music.mp3",
				cover: "/assets/music/cover/109951169585655912.webp",
				lrc: "/music/04-music.lrc",
			},
			{
				name: "若我不曾见过太阳（伴奏）",
				artist: "HOYO-MiX",
				url: "/music/HOYO-MiX - 若我不曾见过太阳（伴奏）.mp3",
				cover: "/assets/music/cover/109951169585655912.webp",
				lrc: "/music/HOYO-MiX - 若我不曾见过太阳（伴奏）.lrc",
			},
			// 崩坏：星穹铁道 OST
			{
				name: "不眠之夜",
				artist: "张杰 / HOYO-MiX",
				url: "/music/张杰，HOYO-MiX - 不眠之夜.mp3",
				cover: "/assets/music/cover/bmzy.webp",
				lrc: "/music/张杰，HOYO-MiX - 不眠之夜.lrc",
			},
			{
				name: "拂晓 Proi Proi",
				artist: "HOYO-MiX / NIDA",
				url: "/music/HOYO-MiX,NIDA - 拂晓 Proi Proi.mp3",
				cover: "/assets/music/cover/fx.jpg",
				lrc: "/music/HOYO-MiX,NIDA - 拂晓 Proi Proi.lrc",
			},
			{
				name: "何者",
				artist: "谭晶 / HOYO-MiX",
				url: "/music/谭晶，HOYO-MiX - 何者.mp3",
				cover: "/assets/music/cover/hz.webp",
				lrc: "/music/谭晶，HOYO-MiX - 何者.lrc",
			},
			{
				name: "日冕 Coronal Radiance",
				artist: "HOYO-MiX",
				url: "/music/HOYO-MiX - 日冕 Coronal Radiance.mp3",
				cover: "/assets/music/cover/rm.png",
				lrc: "/music/HOYO-MiX - 日冕 Coronal Radiance.lrc",
			},
			{
				name: "太空漫步 Space Walk",
				artist: "HOYO-MiX",
				url: "/music/HOYO-MiX - 太空漫步 Space Walk.mp3",
				cover: "/assets/music/cover/tkmb.webp",
				lrc: "/music/HOYO-MiX - 太空漫步 Space Walk.lrc",
			},
			{
				name: "星间旅行 Interstellar Journey",
				artist: "HOYO-MiX / 茶理理",
				url: "/music/HOYO-MiX，茶理理 - 星间旅行 Interstellar Journey (中文版).mp3",
				cover: "/assets/music/cover/xjlx.png",
				lrc: "/music/HOYO-MiX，茶理理 - 星间旅行 Interstellar Journey (中文版).lrc",
			},
			{
				name: "昔涟",
				artist: "张韶涵 / HOYO-MiX",
				url: "/music/张韶涵，HOYO-MiX - 昔涟.mp3",
				cover: "/assets/music/cover/xl.webp",
				lrc: "/music/张韶涵，HOYO-MiX - 昔涟.lrc",
			},
			{
				name: "野火 Wildfire",
				artist: "HOYO-MiX / Jonathan Steingard",
				url: "/music/HOYO-MiX,Jonathan Steingard - 野火 Wildfire.mp3",
				cover: "/assets/music/cover/yh.webp",
				lrc: "/music/HOYO-MiX,Jonathan Steingard - 野火 Wildfire.lrc",
			},
		],
	},
};
