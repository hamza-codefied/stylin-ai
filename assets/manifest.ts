export const ASSETS = {
  avatar: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/avatar.png",
  LoginAndSignup: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/avatar_splash.png",
  avatarPlace: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/avatarplace.png",
  bg: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/bg.png",
  calendar: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/calendar.png",
  chatbot: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/chatbot.png",
  cloud: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/cloud.png",
  edit: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/edit.png",
  image12: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/image%2012.png",
  jacket: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/jacket.png",
  logo: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/logo.png",
  outfit: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/outfit.png",
  robo: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/robo.png",
  save: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/save.png",
  shoe: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/shoe.png",
} as const

export type AssetKey = keyof typeof ASSETS
