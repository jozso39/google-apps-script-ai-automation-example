// deno-lint-ignore-file no-import-prefix no-unversioned-import
import { Type } from "npm:@google/genai";

export interface PromptRequestBody {
  contents: {
    parts: { text: string }[];
  }[];
  generationConfig: {
    responseMimeType: string;
    responseSchema: object;
    temperature: number;
  };
}

export type Question = {
  question: string;
  cell: string;
  answer?: string;
};

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      cell: {
        type: Type.STRING,
      },
      question: {
        type: Type.STRING,
      },
      answer: {
        type: Type.STRING,
      },
    },
  },
};

export const createGeminiRequestBody = (
  questions: Question[],
): PromptRequestBody => {
  const prompt =
    `Here are the questions and their cell mappings in a JSON array:
\`\`\`json
${JSON.stringify(questions)}
\`\`\`
You will recieve a JSON with an array of objects with questions and cell mapings for a Google Sheet.
You will return a JSON with questions and the answers to them while keeping the mappings to the questions in the correct JSON objects.
I want you to change this JSON array of objects and add a property "answer" to each of the objects, where you answer the question from the property "question".
Return the JSON array with properties cell, question and answer.

EXAMPLE:
when you recieve:
\`\`\`
[
  { cell: "a4", question: "What is 1+1?" },
  { cell: "a5", question: "How many legs a table usually have?" },
  { cell: "a6", question: "Can birds fly?" },
]
\`\`\`  

you would answer with:
\`\`\`
[
  { cell: "a4", question: "What is 1+1?", answer: "2" },
  { cell: "a5", question: "How many legs a table usually have?", answer: "4" },
  { cell: "a6", question: "Can birds fly?", answer: "Yes" },
]
\`\`\``;

  return {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema,
      temperature: 1,
    },
  };
};
