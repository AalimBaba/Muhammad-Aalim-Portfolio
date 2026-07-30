import { NextResponse } from "next/server";

const RESPONSE_MATRIX: Record<string, string> = {
  "default": "Hello! I'm Aalim's AI Assistant. I can tell you about his machine learning models, his 250+ LeetCode solutions, or his availability for AI Agent/Systems Engineer roles. What would you like to know?",
  "projects": "Aalim has built over 20+ projects including GlassWall AI for real-time optical DLP, Zero Patient for outbreak simulation using GNNs, and Language Exchange AI.",
  "skills": "Aalim is highly proficient in PyTorch, Next.js, OpenCV, C++, Python, and Agentic Frameworks. He has strong foundations in deep learning, CNNs, and semantic segmentation (U-Net).",
  "leetcode": "Aalim is a strong problem solver with over 250+ LeetCode problems solved, demonstrating a deep understanding of data structures and algorithms.",
  "hire": "Aalim is currently available for AI Agent and Systems Engineer roles! He brings a unique blend of machine learning expertise, full-stack capability, and game engineering. You can contact him at aalimbaba07@gmail.com.",
  "contact": "You can reach Aalim via email at aalimbaba07@gmail.com or call him at +91-9596196610. His LinkedIn profile is linkedin.com/in/aalimbaba-",
  "glasswall": "GlassWall AI is one of his premier projects—a zero-trust optical security system that prevents physical data leaks via camera feeds.",
  "education": "He is constantly upskilling, holding certifications in Generative AI from Infosys and Cloud Computing from Coursera.",
};

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || "";

    // Match keywords to response matrix
    let responseText = RESPONSE_MATRIX["default"];
    
    if (lastMessage.includes("project") || lastMessage.includes("portfolio")) {
      responseText = RESPONSE_MATRIX["projects"];
    } else if (lastMessage.includes("skill") || lastMessage.includes("stack") || lastMessage.includes("tech")) {
      responseText = RESPONSE_MATRIX["skills"];
    } else if (lastMessage.includes("leetcode") || lastMessage.includes("algorithm")) {
      responseText = RESPONSE_MATRIX["leetcode"];
    } else if (lastMessage.includes("hire") || lastMessage.includes("job") || lastMessage.includes("work") || lastMessage.includes("role")) {
      responseText = RESPONSE_MATRIX["hire"];
    } else if (lastMessage.includes("contact") || lastMessage.includes("email") || lastMessage.includes("phone")) {
      responseText = RESPONSE_MATRIX["contact"];
    } else if (lastMessage.includes("glasswall")) {
      responseText = RESPONSE_MATRIX["glasswall"];
    } else if (lastMessage.includes("education") || lastMessage.includes("cert")) {
      responseText = RESPONSE_MATRIX["education"];
    } else if (lastMessage.includes("hello") || lastMessage.includes("hi") || lastMessage.includes("hey")) {
      responseText = RESPONSE_MATRIX["default"];
    }

    // Simulate AI thinking delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Return the response in a format that useChat expects (plain text stream for simple fallback)
    // AI SDK v4+ handles basic text responses.
    return NextResponse.json({ text: responseText });
    
  } catch (error) {
    return NextResponse.json(
      { text: "I'm having trouble connecting right now, but please email Aalim directly at aalimbaba07@gmail.com!" },
      { status: 500 }
    );
  }
}
