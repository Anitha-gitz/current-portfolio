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

const DEFAULT_PROD_API_URL = "https://anitha-portfolio-api.onrender.com";
const rawApiUrl = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");
const API_BASE_URL =
  rawApiUrl || (import.meta.env.DEV ? "http://localhost:5000" : DEFAULT_PROD_API_URL);

export const sendChatMessage = async (message: string): Promise<string> => {
  if (!API_BASE_URL) {
    throw new Error(
      "The live chatbot backend URL (VITE_API_URL) is not configured yet. Please connect your Render Web Service URL."
    );
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: message.trim(),
        portfolioContext,
      }),
    });

    const data = (await response.json().catch(() => null)) as
      | { success?: boolean; reply?: string; message?: string }
      | null;

    if (!response.ok || !data?.reply) {
      throw new Error(
        data?.message || "Unable to get a response from the AI assistant right now."
      );
    }

    return data.reply;
  } catch (error) {
    console.error("Chat API error:", error);

    if (error instanceof TypeError) {
      throw new Error(
        "Could not reach the AI server. If hosted on Render free tier, it may be waking up—please wait a few seconds and try again.",
        { cause: error }
      );
    }

    throw error instanceof Error
      ? error
      : new Error("Unable to connect to the AI assistant. Please try again.", {
          cause: error,
        });
  }
};
