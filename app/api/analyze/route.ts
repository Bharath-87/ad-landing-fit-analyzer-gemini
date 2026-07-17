import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { extractLandingPage } from "@/lib/extract";
import { systemPrompt, userPrompt } from "@/lib/prompts";
import { reportSchema } from "@/lib/types";

export const runtime = "nodejs";

function imagePart(dataUrl: string) {
  const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/.exec(dataUrl);

  if (!match) {
    throw new Error(
      "The screenshot could not be read. Please upload a standard image file."
    );
  }

  return {
    inlineData: {
      mimeType: match[1],
      data: match[2],
    },
  };
}

export async function POST(request: NextRequest) {
  try {
    const { adCopy, adImage, landingUrl } = (await request.json()) as {
      adCopy?: string;
      adImage?: string;
      landingUrl?: string;
    };

    if ((!adCopy?.trim() && !adImage) || !landingUrl?.trim()) {
      return NextResponse.json(
        {
          error: "Add ad copy or a screenshot, plus a landing page URL.",
        },
        { status: 400 }
      );
    }

    if (
      adImage &&
      (!adImage.startsWith("data:image/") || adImage.length > 5_000_000)
    ) {
      return NextResponse.json(
        {
          error: "Use an image smaller than 3.5 MB.",
        },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        {
          error: "GEMINI_API_KEY is missing in .env.local",
        },
        { status: 500 }
      );
    }

    const page = await extractLandingPage(landingUrl);

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const parts: Array<
      { text: string } | ReturnType<typeof imagePart>
    > = [
      {
        text: userPrompt(adCopy?.trim() ?? "", page),
      },
    ];

    if (adImage) {
      parts.push(imagePart(adImage));
    }

    const model = "models/gemini-flash-latest";

    console.log("==================================");
    console.log("Using Gemini Model:", model);
    console.log("Landing URL:", landingUrl);
    console.log("==================================");

    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          role: "user",
          parts,
        },
      ],
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    if (!response.text) {
      throw new Error("Gemini returned an empty response.");
    }

    const report = reportSchema.parse(JSON.parse(response.text));

    return NextResponse.json({
      report,
      page: {
        title: page.title,
        url: page.url,
      },
    });
  } catch (err: any) {
    console.error("========== GEMINI ERROR ==========");
    console.error(err);
    console.error("==================================");

    return NextResponse.json(
      {
        error:
          err?.message ||
          err?.error?.message ||
          "Unknown Gemini error",
      },
      { status: 500 }
    );
  }
}