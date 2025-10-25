import { PromptRequestBody, Question } from "./prompt.ts";

interface GeminiApiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
    };
  }>;
}

export const askGemini = (
  body: PromptRequestBody,
  model: string = "gemini-2.5-flash",
): Question[] => {
  const apiKey = PropertiesService.getScriptProperties().getProperty(
    "GEMINI_API_KEY",
  );
  if (!apiKey) {
    throw new Error(
      `Gemini API key is not set, save it as a script property in script configuration as "GEMINI_API_KEY"`,
    );
  }

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const payload = body;

  const options = {
    method: "post" as GoogleAppsScript.URL_Fetch.HttpMethod,
    contentType: "application/json",
    payload: JSON.stringify(payload),
  };
  const response = UrlFetchApp.fetch(url, options);
  if (response.getResponseCode() !== 200) {
    throw new Error(
      `Request to Gemini API has failed with status error ${response.getResponseCode()}`,
    );
  }

  const responseData = JSON.parse(
    response.getContentText(),
  ) as GeminiApiResponse;
  return JSON.parse(responseData.candidates[0].content.parts[0].text);
};
