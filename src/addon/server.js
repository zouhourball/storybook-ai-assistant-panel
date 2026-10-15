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

app.use(cors());
app.use(express.json());

/*The default Groq model comes from GROQ_MODEL in .env. GROQ_MODELS is a comma-separated list of models a request is allowed to pick, so a public server can't be used to call any model on your key.*/
const DEFAULT_MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b";
const ALLOWED_MODELS = (process.env.GROQ_MODELS || DEFAULT_MODEL)
  .split(",")
  .map((m) => m.trim())
  .filter(Boolean);
if (!ALLOWED_MODELS.includes(DEFAULT_MODEL)) ALLOWED_MODELS.push(DEFAULT_MODEL);

Settings.llm = new Groq({ apiKey: process.env.GROQ_API_KEY, model: DEFAULT_MODEL });
Settings.embedModel = new HuggingFaceEmbedding();



  /*This variable will hold the search index once it is built. It starts as null because building the index is async.*/

  let index = null;

  /*One query engine per model, created the first time that model is requested. The response synthesizer locks in its LLM when it is created, so each model needs its own engine.*/
  const queryEngines = new Map();

  function getQueryEngine(model) {
    if (!queryEngines.has(model)) {
      const llm = new Groq({ apiKey: process.env.GROQ_API_KEY, model });
      queryEngines.set(model, index.asQueryEngine({
        similarityTopK: 3,
        responseSynthesizer: getResponseSynthesizer("tree_summarize", {
          llm,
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
      }));
    }
    return queryEngines.get(model);
  }

  /*This is the RAG setup. It reads your markdown file, wraps it in a Document, then LlamaIndex converts it into vectors and stores it in memory. similarityTopK: 3 means it will find the 3 most relevant sections of your docs for each question.*/

  async function buildIndex() {
    console.log("📚 Building index from component docs...");
  
    const docsPath = path.join(__dirname, "../docs/components.md");
    const content = fs.readFileSync(docsPath, "utf-8");
  
    const document = new Document({
      text: content,
      metadata: { source: "design-system-docs" },
    });
  
    index = await VectorStoreIndex.fromDocuments([document]);

    console.log("✅ Index ready");
  }

/*This endpoint receives questions from my Storybook panel. It enriches the question with the component name if provided, then uses the query engine to get an answer based on the indexed docs. An optional "model" in the body picks one of the allowed Groq models. The response is sent back as JSON.*/
  app.post("/api/ask", async (req, res) => {
    const { question, componentName, model = DEFAULT_MODEL } = req.body;

    if (!question) {
      return res.status(400).json({ error: "question is required" });
    }

    if (!ALLOWED_MODELS.includes(model)) {
      return res.status(400).json({ error: `model must be one of: ${ALLOWED_MODELS.join(", ")}` });
    }

    if (!index) {
      return res.status(503).json({ error: "Index not ready yet" });
    }

    const queryEngine = getQueryEngine(model);

    try {
      const enrichedQuestion = componentName
        ? `In the context of the "${componentName}" component: ${question}`
        : question;
  
      const response = await queryEngine.query({
        query: enrichedQuestion,
      });
  
      res.json({ answer: response.response, model });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });

/*This endpoint is a simple health check. It lets the frontend know if the index is still being built or if it's ready to answer questions.*/

  app.get("/api/health", (req, res) => {
    res.json({ status: index ? "ready" : "indexing", defaultModel: DEFAULT_MODEL, models: ALLOWED_MODELS });
  });

/*Finally, we call buildIndex() to start the indexing process. Once it's done, we start the server. This way, we ensure that the server only accepts requests after the index is ready.*/

  buildIndex().then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  });