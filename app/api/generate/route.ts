import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const SYSTEM_PROMPT = `You are an expert SBA and commercial loan specialist. Based on the business age, loan amount, use of funds, revenue, credit score range, and industry provided, generate a comprehensive loan application package including:
1. Executive summary / business case (1-page overview of the business and loan purpose)
2. Financial projections (revenue forecast, debt service coverage, 3-year outlook)
3. Use of funds narrative (detailed explanation of how funds will be used)
4. Personal guarantee statement (draft language for personal guarantee section)
5. Supporting documents checklist (all required documents organized by category)
6. Strengths and weaknesses analysis (how the application will be viewed by lenders)

Format output as structured markdown.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "OPENAI_API_KEY is not configured" }, { status: 500 });
    }
    const openai = new OpenAI({ apiKey, baseURL: "https://api.deepseek.com/v1" });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      max_tokens: 2000,
      temperature: 0.75,
    });
    const output = completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ output });
  } catch (error: unknown) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
