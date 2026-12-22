
import {
  profileMeta,
  heroRoles,
  heroTechnologies,
  heroStats,
  aboutExpertise,
  developmentProcess,
  experienceList,
  experienceSectors,
  webDevPillars,
  educationList,
  certificatesList,
  skillCategories,
  skillGroups,
  skillDetails,
  projects,
  academicProjects,
  learningProjects,
} from "../data/portfolio";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Portfolio information used as the chatbot's knowledge source
const portfolioContext = {
  profileMeta,
  heroRoles,
  heroTechnologies,
  heroStats,
  aboutExpertise,
  developmentProcess,
  experienceList,
  experienceSectors,
  webDevPillars,
  educationList,
  certificatesList,
  skillCategories,
  skillGroups,
  skillDetails,
  projects,
  academicProjects,
  learningProjects,
};

interface ChatApiResponse {
  success: boolean;
  reply?: string;
  message?: string;
}

export const sendChatMessage = async (
  message: string
): Promise<string> => {
  try {
    const response = await fetch(`${API_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        portfolioContext,
      }),
    });

    const data: ChatApiResponse = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Unable to get a response from the AI assistant."
      );
    }

    if (!data.reply) {
      throw new Error("The AI assistant returned an empty response.");
    }

    return data.reply;
  } catch (error) {
    console.error("Chat API error:", error);

    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Unable to connect to the AI assistant.");
  }
};
