import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import { Document, VectorStoreIndex, Settings, PromptTemplate, getResponseSynthesizer } from "llamaindex";
import { Groq } from "@llamaindex/groq";
import { HuggingFaceEmbedding } from "@llamaindex/huggingface";

/*Standard Express setup. cors() allows your Storybook panel (running on port 6006) to call this server. express.json() lets you read the request body.*/
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3101;

/*This tells LlamaIndex to use Claude as its language model. It reads the API key from your .env file automatically.*/
app.use(cors());
app.use(express.json());

Settings.llm = new Groq({ apiKey: process.env.GROQ_API_KEY, model: "llama-3.3-70b-versatile" });
Settings.embedModel = new HuggingFaceEmbedding();



  /*This variable will hold the search engine once the index is built. It starts as null because building the index is async.*/

  let queryEngine = null;

  /*This is the RAG setup. It reads your markdown file, wraps it in a Document, then LlamaIndex converts it into vectors and stores it in memory. similarityTopK: 3 means it will find the 3 most relevant sections of your docs for each question.*/

  async function buildIndex() {
    console.log("📚 Building index from component docs...");
  
    const docsPath = path.join(__dirname, "../docs/components.md");
    const content = fs.readFileSync(docsPath, "utf-8");
  
    const document = new Document({
      text: content,
      metadata: { source: "design-system-docs" },
    });
  
    const index = await VectorStoreIndex.fromDocuments([document]);
    queryEngine = index.asQueryEngine({
      similarityTopK: 3,
      responseSynthesizer: getResponseSynthesizer("tree_summarize", {
        summaryTemplate: new PromptTemplate({
          template: `You are a design system assistant. Answer questions about the design system components directly and concisely.
Use only the information below. Do NOT mention "the provided context", "the documentation", or "the context" in your answer — just answer directly.
If the information is not available, say: "That information isn't in the design system docs."
Do NOT speculate or use outside knowledge.

{context}

Question: {query}
Answer:`,
          templateVars: ["context", "query"],
        }),
      }),
    });
  
    console.log("✅ Index ready");
  }

/*This endpoint receives questions from my Storybook panel. It enriches the question with the component name if provided, then uses the query engine to get an answer based on the indexed docs. The response is sent back as JSON.*/
  app.post("/api/ask", async (req, res) => {
    const { question, componentName } = req.body;
  
    if (!question) {
      return res.status(400).json({ error: "question is required" });
    }
  
    if (!queryEngine) {
      return res.status(503).json({ error: "Index not ready yet" });
    }
  
    try {
      const enrichedQuestion = componentName
        ? `In the context of the "${componentName}" component: ${question}`
        : question;
  
      const response = await queryEngine.query({
        query: enrichedQuestion,
      });
  
      res.json({ answer: response.response });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });

/*This endpoint is a simple health check. It lets the frontend know if the index is still being built or if it's ready to answer questions.*/

  app.get("/api/health", (req, res) => {
    res.json({ status: queryEngine ? "ready" : "indexing" });
  });

/*Finally, we call buildIndex() to start the indexing process. Once it's done, we start the server. This way, we ensure that the server only accepts requests after the index is ready.*/

  buildIndex().then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  });