export const translations = {
  en: {
    welcome: "Welcome to Healthcare Scheduler",
    startChat: "Start Chat",
    // Add more English translations as needed
  },
  hi: {
    welcome: "स्वास्थ्य सेवा शेड्यूलर में आपका स्वागत है",
    startChat: "चैट शुरू करें",
    // Add more Hindi translations as needed
  },
  es: {
    welcome: "Bienvenido al Programador de Atención Médica",
    startChat: "Iniciar chat",
    // Add more Spanish translations as needed
  },
  fr: {
    welcome: "Bienvenue dans le Planificateur de Soins de Santé",
    startChat: "Démarrer la discussion",
    // Add more French translations as needed
  },
  de: {
    welcome: "Willkommen beim Gesundheitsplaner",
    startChat: "Chat starten",
    // Add more German translations as needed
  },
  zh: {
    welcome: "欢迎使用医疗保健调度程序",
    startChat: "开始聊天",
    // Add more Chinese translations as needed
  },
} as const;

export type Language = keyof typeof translations;
export const languages = Object.keys(translations) as Language[];
