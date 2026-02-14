export const WHATSAPP_NUMBER = "60183954559";

export const WHATSAPP_LINKS = {
  general: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi SPR Device Market, I would like to get a quote.")}`,
  sell: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I want to sell my phone. My model is ______.")}`,
  buyUsed: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I am looking for a used phone. My budget is RM_____.")}`,
  tradeIn: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I want to trade in my phone. My current model is ______.")}`,
  buyNew: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I want to check latest phone promotion.")}`,
  model: (model: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I want the best price for ${model}.`)}`,
};

export const SITE_URL = "https://sprdevicemarket.com";
export const SITE_NAME = "SPR Device Market";
