type GatewayType = "flutterwave" | "paystack" | "monnify";

interface TestimonyData {
  name?: string;
  description?: string;
  image: string;
  job?: string;
}
interface BlogItemInterface extends BlogInterface {
  align?: "row" | "col";
}
interface BlogInterface {
  id?: string;
  title: string;
  content: string;
  keywords: string;
  images?: MediaMetaDataInterface;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  slug: string;
  _docRef?: any;
}
interface AgentInfoInterface {
  // [x: string]: string;
  phone: string;
  whatsapp_link: string;
  whatsapp_channel_link: string;
  telegram_link: string;
  tiktok_link: string;
  email: string;
  gatewayEnabled: boolean;
  gateway: GatewayType;
  publicKey: string;
  main_account?: string;
  fee_account?: string;
  applicableFee?: number;
}
interface MediaMetaDataInterface {
  directory?: string;
  extension: string;
  md5Hash?: string;
  mimetype?: string;
  name: string;
  srcset: {
    path?: string;
    type?: string;
    width?: string; // {original}, 120, 280, 300, 440, 480, 800, 1280, 3000
    unique_filename?: string;
  }[];
}

declare function gtag_report_conversion(url?: string): boolean;
