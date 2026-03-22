import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "sk-48987c1a1dc246ecb1b52a01647e8b16",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { prospectName, solutionOffered, pricingTier, contractTerms, timeline, championName } =
      await req.json();

    const prompt = `You are an expert sales proposal writer. Generate a complete, professional sales proposal based on the following:

- Prospect Name: ${prospectName}
- Solution Offered: ${solutionOffered}
- Pricing Tier: ${pricingTier}
- Contract Terms: ${contractTerms}
- Timeline: ${timeline}
- Champion Name: ${championName}

Create a formal sales proposal document including:
1. Executive Summary
2. Problem Statement (the prospect's challenge)
3. Solution Overview (your offering)
4. Pricing Table (formatted with line items)
5. Implementation Timeline (phased)
6. Terms & Conditions
7. Signature Block

Make it compelling, professional, and tailored to the prospect's context. Use proper business proposal formatting with markdown. Include placeholder data where specific numbers aren't provided.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are an expert sales proposal writer. Create compelling, professional business proposals that close deals.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.5,
      max_tokens: 2500,
    });

    const generatedContent =
      completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ result: generatedContent });
  } catch (error: unknown) {
    console.error("Error generating sales proposal:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate proposal" },
      { status: 500 }
    );
  }
}
