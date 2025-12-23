import { SocialPlatform } from "../types";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaTwitter,
  FaPinterestP,
  FaTiktok,
  FaWhatsapp,
  FaWeixin,
} from "react-icons/fa";

export const SOCIAL_PLATFORMS_DATA: SocialPlatform[] = [
  { key: "facebook", name: "Facebook", icon: FaFacebookF, color: "#1877F2" },
  { key: "linkedin", name: "LinkedIn", icon: FaLinkedinIn, color: "#0A66C2" },
  { key: "instagram", name: "Instagram", icon: FaInstagram, color: "#E4405F" },
  { key: "twitter", name: "Twitter", icon: FaTwitter, color: "#1DA1F2" },
  { key: "pinterest", name: "Pinterest", icon: FaPinterestP, color: "#BD081C" },
  { key: "tiktok", name: "TikTok", icon: FaTiktok, color: "#000000" },
  { key: "whatsapp", name: "WhatsApp", icon: FaWhatsapp, color: "#25D366" },
  { key: "wechat", name: "WeChat", icon: FaWeixin, color: "#1AAD19" },
];
