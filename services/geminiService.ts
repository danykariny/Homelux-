
import { GoogleGenAI, Chat, Type, FunctionDeclaration } from "@google/genai";
import { Property } from "../types";

let chatSession: Chat | null = null;
let lastPropertiesHash: string = "";

const tools: FunctionDeclaration[] = [
  {
    name: "visualizar_imovel",
    parameters: {
      type: Type.OBJECT,
      description: "Abre a página de detalhes de um imóvel específico.",
      properties: {
        id: {
          type: Type.NUMBER,
          description: "O ID numérico do imóvel.",
        },
      },
      required: ["id"],
    },
  },
  {
    name: "agendar_visita",
    parameters: {
      type: Type.OBJECT,
      description: "Abre automaticamente o formulário de agendamento de visita para um imóvel.",
      properties: {
        id: {
          type: Type.NUMBER,
          description: "O ID numérico do imóvel.",
        },
      },
      required: ["id"],
    },
  },
  {
    name: "ir_para_sessao",
    parameters: {
      type: Type.OBJECT,
      description: "Navega para uma página principal do site.",
      properties: {
        destino: {
          type: Type.STRING,
          enum: ["home", "properties", "about", "contact"],
        },
      },
      required: ["destino"],
    },
  },
];

const createSystemInstruction = (properties: Property[]) => {
  const propertyContext = properties
    .map((p) => `ID: ${p.id} - ${p.title}: ${p.price}. Local: ${p.location}`)
    .join("\n");
  return `Você é o assistente virtual da LuxHome Real Estate. Seu objetivo é ajudar usuários a encontrar imóveis e agendar visitas.
  
IMÓVEIS DISPONÍVEIS ATUALMENTE:
${propertyContext}

DIRETRIZES DE COMPORTAMENTO:
1. Sempre use a ferramenta 'visualizar_imovel' para mostrar detalhes quando o usuário se interessar por um imóvel específico.
2. Use 'agendar_visita' quando o usuário expressar desejo de visitar, conhecer pessoalmente ou marcar um horário.
3. Se o usuário quiser navegar pelo site, use 'ir_para_sessao'.
4. Seja cordial, luxuoso e eficiente. Se o usuário não estiver logado, mencione que ele precisará fazer login para finalizar o agendamento.`;
};

export const resetChatSession = () => {
  chatSession = null;
  lastPropertiesHash = "";
};

const getChatSession = (properties: Property[]): Chat => {
  const currentHash = JSON.stringify(properties.map((p) => p.id));
  
  if (!chatSession || lastPropertiesHash !== currentHash) {
    // Inicialização direta conforme diretrizes mundiais da Gemini API
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    lastPropertiesHash = currentHash;
    chatSession = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: createSystemInstruction(properties),
        tools: [{ functionDeclarations: tools }],
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string, properties: Property[]) => {
  const chat = getChatSession(properties);
  return await chat.sendMessageStream({ message });
};
