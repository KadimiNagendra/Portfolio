import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ExternalLink, Github, X, Eye, Sparkles, Layers, ShieldCheck, 
  MessageSquare, Cpu, Database, Network, Activity, FileCode, 
  Settings, ArrowRight, BookOpen, Terminal, Code, Server, Play, Share2, Smartphone
} from 'lucide-react';
import SectionTitle from './SectionTitle';

interface Project {
  id: number;
  title: string;
  category: 'AI & RAG' | 'Cloud & DevOps';
  description: string;
  image: string;
  technologies: string[];
  links: {
    demo?: string;
    github?: string;
  };
  features: string[];
  architecture: string;
}

// Interactive Architecture Visualizer Component for Nexagen
const NexagenArchitectureVisualizer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'ingest' | 'mcp'>('chat');
  const [selectedNode, setSelectedNode] = useState<string>('user');

  const chatNodes = [
    {
      id: 'user',
      label: '1. User Request',
      icon: <MessageSquare size={16} />,
      title: 'User Input Initiation',
      latency: '< 1ms',
      description: 'The chat flow begins when the client submits a question via the React UI or Admin REST API to the AWS API Gateway endpoint.',
      payload: `{
  "message": "Where is my order #9824? Status says delayed.",
  "session_id": "sess_01abc",
  "user_id": "usr_99"
}`
    },
    {
      id: 'apigw',
      label: '2. API Gateway',
      icon: <Server size={16} />,
      title: 'API Gateway Routing',
      latency: '15ms',
      description: 'AWS API Gateway acts as the secure ingress entry point. Handles CORS validation, rate limiting, and routes traffic directly to the serverless Chat Lambda.',
      payload: `Headers: {
  "Authorization": "Bearer jwt_token_hash",
  "Content-Type": "application/json"
}
Path: POST /chat`
    },
    {
      id: 'lambda',
      label: '3. Chat Lambda',
      icon: <Cpu size={16} />,
      title: 'Serverless Orchestrator (agent.py)',
      latency: '25ms',
      description: 'A Python-based Lambda handler. Validates session state, decodes authentication contexts, and initializes the orchestrator engine.',
      payload: `class ChatHandler:
    def handle_request(self, event):
        context = self.validate_session(event)
        intent = self.classifier.detect(event.text)
        return self.orchestrate(intent, context)`
    },
    {
      id: 'intent',
      label: '4. Intent Classifier',
      icon: <Settings size={16} />,
      title: 'AWS Bedrock LLM Classification',
      latency: '340ms',
      description: 'Invokes Bedrock (Claude) with a strict prompt schema mapping the text to predefined intents (e.g. ORDER_TRACKING, return policy, shipping rules).',
      payload: `Prompt: "Classify intent: {text}"
Response Schema:
{
  "intent": "ORDER_TRACKING",
  "entities": { "order_id": "9824" }
}`
    },
    {
      id: 'kb',
      label: '5. KB Search',
      icon: <Database size={16} />,
      title: 'Hybrid Knowledge Retrieval',
      latency: '140ms',
      description: 'Executes parallel query routing. Queries OpenSearch/Pinecone with hybrid semantic dense retrieval + BM25 keyword matching, filtered by the classified intent namespace.',
      payload: `Query Request:
{
  "vector": [0.012, -0.982, ...],
  "filter": { "namespace": "policies" },
  "hybrid": { "alpha": 0.7 },
  "top_k": 3
}`
    },
    {
      id: 'mcp',
      label: '6. MCP Executor',
      icon: <Terminal size={16} />,
      title: 'Model Context Protocol (In-Process)',
      latency: '120ms',
      description: 'If the intent requires dynamic database transactions (like order details), the MCP executor runs the "order.lookup" tool in-process using secure token keys.',
      payload: `mcp_executor.run(
  tool="order.lookup",
  args={"order_id": "9824"}
)
Result: { "status": "Shipped", "eta": "2026-07-18" }`
    },
    {
      id: 'composer',
      label: '7. Response Composer',
      icon: <Code size={16} />,
      title: 'Grounded Response Generation',
      latency: '780ms',
      description: 'Aggregates retrieved KB document chunks and MCP tool outputs. Submits them as context to AWS Bedrock, returning a grounded, citation-backed answer.',
      payload: `Context: [1] "Orders ship within 2 days..." [2] "Order 9824 status is Shipped"
Prompt Guardrails: "Do not hallucinate. Cite [N]."
Answer: "Your order #9824 is shipped [2]. Expect it by July 18 [2]."
Grounded: True`
    }
  ];

  const ingestStages = [
    {
      id: 'source',
      title: '1. Source Adapters',
      desc: 'Connects to PDF documents, DOCX wikis, web scrape files, or RDBMS databases. Maps inputs into standardized work units.',
      snippet: `class DocumentAdapter(BaseAdapter):
    def fetch_stream(self, source_uri):
        # yields standardized (metadata, text_stream) bytes`
    },
    {
      id: 'crawler',
      title: '2. Site Engine (Playwright)',
      desc: 'Long-running scraping task launched on ECS Fargate. Spawns headless Playwright browsers to index javascript-rendered storefronts.',
      snippet: `import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.goto(targetUrl);
const content = await page.content();`
    },
    {
      id: 'chunker',
      title: '3. Token Chunker',
      desc: 'Splits raw text files using a sliding window overlap tokenizer, ensuring semantic boundaries are preserved without cutting sentences.',
      snippet: `def token_chunker(text, max_tokens=256, overlap=32):
    tokens = tokenizer.encode(text)
    # returns list of overlapping token arrays`
    },
    {
      id: 'embedder',
      title: '4. Titan / FastEmbed',
      desc: 'Converts chunks into dense multi-dimensional floats (1536-dim vector arrays) representing semantic meaning.',
      snippet: `response = bedrock.invoke_model(
    modelId="amazon.titan-embed-text-v2:0",
    body=json.dumps({"inputText": chunk_text})
)
embeddings = json.loads(response['body'])['embedding']`
    },
    {
      id: 'upsert',
      title: '5. Store Upsert',
      desc: 'Writes vector lists into OpenSearch indices or Pinecone indexes, mapping file tags, task metadata, and authorization nodes.',
      snippet: `opensearch.index(
    index="nexagen-kb",
    body={
      "vector_field": embeddings,
      "text": chunk_text,
      "metadata": {"source_uri": "s3://bucket/doc.pdf"}
    }
)`
    }
  ];

  const mcpItems = [
    {
      type: 'Sync In-Process Path',
      actor: 'Chat Lambda',
      description: 'Synchronous, low-latency tools triggered during chat execution (e.g. looking up database order logs). Executed in-process directly inside the Lambda execution container to eliminate unnecessary HTTP latency.',
      latency: '100ms - 150ms',
      example: 'order.lookup(order_id) -> query relational store'
    },
    {
      type: 'Async Container Path',
      actor: 'MCP API Lambda / Router',
      description: 'Long-running asynchronous jobs triggered by admin configurations (e.g. scraping a site or processing files). The handler serializes parameters and triggers ECS task executions on Fargate.',
      latency: 'Seconds to Minutes',
      example: 'site.content.scrape(url) -> spawn Playwright container'
    }
  ];

  return (
    <div className="mb-8 border border-slate-205 dark:border-slate-800 rounded-3xl overflow-hidden bg-slate-50/50 dark:bg-slate-900/40 shadow-inner">
      {/* Tab Buttons */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/60 p-2 gap-2">
        {[
          { id: 'chat', label: '💬 Chat Request Flow' },
          { id: 'ingest', label: '📥 Ingestion Pipeline' },
          { id: 'mcp', label: '🛠️ MCP Tool Layer' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              if (tab.id === 'chat') setSelectedNode('user');
              else if (tab.id === 'ingest') setSelectedNode('source');
            }}
            className={`flex-1 py-2 px-3 text-xs md:text-sm font-semibold rounded-xl transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-blue-500 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-4 md:p-6 min-h-[360px]">
        {/* TAB 1: Chat flow */}
        {activeTab === 'chat' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 flex flex-col gap-3 relative">
              {chatNodes.map((node) => (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-200 relative ${
                    selectedNode === node.id
                      ? 'border-blue-500 bg-blue-500/10 dark:bg-blue-500/15 shadow-md shadow-blue-500/10'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-slate-350 dark:hover:border-slate-700'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${
                    selectedNode === node.id 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}>
                    {node.icon}
                  </div>
                  <div className="flex-grow">
                    <p className="text-xs md:text-sm font-bold text-slate-800 dark:text-white leading-tight">{node.label}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Latency: {node.latency}</p>
                  </div>
                  {selectedNode === node.id && (
                    <motion.div 
                      layoutId="activeArrow"
                      className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 rotate-45 bg-blue-500 hidden lg:block"
                      style={{ right: '-6px' }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl shadow-sm flex flex-col h-full min-h-[420px]">
              {(() => {
                const node = chatNodes.find(n => n.id === selectedNode);
                if (!node) return null;
                return (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col h-full flex-grow justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-4 border-b border-slate-100 dark:border-slate-900 pb-3">
                        <h4 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                          <Activity size={16} className="text-blue-500 animate-pulse" /> {node.title}
                        </h4>
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-400">
                          Latency: {node.latency}
                        </span>
                      </div>
                      
                      <p className="text-sm text-slate-655 dark:text-slate-350 leading-relaxed mb-6">
                        {node.description}
                      </p>
                    </div>

                    <div className="mt-auto">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500 mb-2">
                        <FileCode size={13} /> Input Payload / Operations
                      </div>
                      <pre className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl text-xs text-slate-700 dark:text-slate-300 font-mono overflow-x-auto max-h-[180px] border border-slate-150 dark:border-slate-800/80">
                        <code>{node.payload}</code>
                      </pre>
                    </div>
                  </motion.div>
                );
              })()}
            </div>
          </div>
        )}

        {/* TAB 2: Ingestion pipeline */}
        {activeTab === 'ingest' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 flex flex-col gap-3 relative">
              {ingestStages.map((stage) => (
                <button
                  key={stage.id}
                  onClick={() => setSelectedNode(stage.id)}
                  className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition-all duration-200 relative ${
                    selectedNode === stage.id
                      ? 'border-purple-500 bg-purple-500/10 dark:bg-purple-500/15 shadow-md shadow-purple-500/10'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-slate-350 dark:hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs md:text-sm font-bold text-slate-800 dark:text-white leading-tight">{stage.title}</span>
                  {selectedNode === stage.id && (
                    <motion.div 
                      layoutId="activeArrowIngest"
                      className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 rotate-45 bg-purple-500 hidden lg:block"
                      style={{ right: '-6px' }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-white dark:bg-slate-955 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl shadow-sm flex flex-col h-full min-h-[420px]">
              {(() => {
                const stage = ingestStages.find(s => s.id === selectedNode);
                if (!stage) return null;
                return (
                  <motion.div
                    key={stage.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col h-full flex-grow justify-between"
                  >
                    <div>
                      <h4 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-1.5 mb-4 border-b border-slate-100 dark:border-slate-900 pb-3">
                        <BookOpen size={16} className="text-purple-500" /> {stage.title}
                      </h4>
                      <p className="text-sm text-slate-655 dark:text-slate-350 leading-relaxed mb-6">
                        {stage.desc}
                      </p>
                    </div>

                    <div className="mt-auto">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500 mb-2">
                        <Code size={13} /> Python / TypeScript Implementation Snippet
                      </div>
                      <pre className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl text-xs text-slate-700 dark:text-slate-350 font-mono overflow-x-auto max-h-[220px] border border-slate-150 dark:border-slate-800/80">
                        <code>{stage.snippet}</code>
                      </pre>
                    </div>
                  </motion.div>
                );
              })()}
            </div>
          </div>
        )}

        {/* TAB 3: MCP Tool execution */}
        {activeTab === 'mcp' && (
          <div className="space-y-6">
            <p className="text-sm text-slate-650 dark:text-slate-300 leading-relaxed">
              Model Context Protocol (MCP) acts as the secure action router. Tools run either synchronous (during chat session memory evaluation) or asynchronous (via tasks dispatched to AWS ECS containers).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mcpItems.map((item, index) => (
                <div key={index} className="p-5 bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-850 rounded-2xl flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 mb-2 inline-block">
                      {item.type}
                    </span>
                    <h4 className="text-base font-bold text-slate-800 dark:text-white mb-2">{item.actor}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-355 leading-relaxed mb-4">{item.description}</p>
                  </div>
                  <div className="border-t border-slate-100 dark:border-slate-900 pt-3">
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mb-1">In-Flight Specs</p>
                    <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold mb-1">Latency: {item.latency}</p>
                    <code className="text-[10px] text-purple-650 dark:text-purple-400 font-mono">{item.example}</code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Interactive Architecture Visualizer Component for KnowBot
const KnowbotArchitectureVisualizer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'ingest'>('chat');
  const [selectedNode, setSelectedNode] = useState<string>('clients');

  const chatNodes = [
    {
      id: 'clients',
      label: '1. Clients',
      icon: <Smartphone size={16} />,
      title: 'Multichannel Clients Ingress',
      latency: '< 2ms',
      description: 'Incoming interactions triggered via Admin UI, embeddable website widgets, Twilio SMS Webhooks, or direct API integration nodes.',
      payload: `{
  "message": "What is the return policy?",
  "channel": "Twilio_SMS",
  "phone": "+1234567890"
}`
    },
    {
      id: 'agent',
      label: '2. FastAPI Agent',
      icon: <Cpu size={16} />,
      title: 'FastAPI Router (app.py & main.py)',
      latency: '20ms',
      description: 'GCP Cloud Function or FastAPI service. Orchestrates core operations: UserService (GCS checks), MongoService (Atlas fetches), and ChatService (Vertex reasoning).',
      payload: `class ChatService:
    def execute_query(self, message):
        user = UserService.get_user(usr_id)
        vector = VertexEmbedder.get_embedding(message)
        context = MongoService.vector_search(vector)
        return GeminiComposer.answer(message, context)`
    },
    {
      id: 'gcs',
      label: '3. Google Storage (GCS)',
      icon: <Share2 size={16} />,
      title: 'GCS Blob Store Storefront',
      latency: '35ms',
      description: 'Maintains static metadata, parsed files, website scraping logs, and the global users.json user registration file.',
      payload: `Bucket: gs://knowbot-data-store/
Files:
  - users.json (User session configs)
  - temp/raw_page_44.html (Scrape cache)`
    },
    {
      id: 'embeddings',
      label: '4. text-embedding-004',
      icon: <Settings size={16} />,
      title: 'Vertex AI Query Vector Generation',
      latency: '115ms',
      description: 'Calls Vertex AI text-embedding-004. Converts input message text into a dense 768-dimension semantic embedding vector.',
      payload: `Request:
{
  "instances": [ { "content": "What is the return policy?" } ]
}
Result Embedding Array:
[ 0.0021, -0.0432, 0.9021, ... ]`
    },
    {
      id: 'mongo',
      label: '5. Atlas Vector Search',
      icon: <Database size={16} />,
      title: 'MongoDB Atlas Vector Search (kb-index)',
      latency: '75ms',
      description: 'Queries MongoDB Atlas using Atlas Vector Search on the "knowledgebase" collection via the pre-built index "kb-index".',
      payload: `db.knowledgebase.aggregate([
  {
    "$vectorSearch": {
      "index": "kb-index",
      "path": "embedding",
      "queryVector": [ 0.0021, -0.0432, ... ],
      "numCandidates": 100,
      "limit": 3
    }
  }
])`
    },
    {
      id: 'gemini',
      label: '6. Gemini LLM Composer',
      icon: <Code size={16} />,
      title: 'Vertex AI Gemini Response Generation',
      latency: '820ms',
      description: 'Aggregates retrieved MongoDB knowledge contexts. Vertex Gemini API synthesizes grounded, cited responses for the client.',
      payload: `Vertex Request:
{
  "contents": "System: Ground answers with Context: [1] Return window is 30 days. User Query: return policy?",
  "generationConfig": { "temperature": 0.2 }
}
Output: "Our return window is 30 days [1]."`
    }
  ];

  const ingestStages = [
    {
      id: 'trigger',
      title: '1. Ingestion Trigger',
      desc: 'DocIndexingService uploads documents to GCS, or SiteIndexingService is triggered. Spawns an asynchronous TypeScript Cloud Run Job.',
      snippet: `// FastAPI trigger
@app.post("/index/site")
def trigger_site_index(data: IndexRequest):
    run_job_client.run_job(
      name="projects/p-id/locations/loc/jobs/kb-indexer",
      overrideSpec={"containerOverrides": [{"args": [data.url]}]}
    )`
    },
    {
      id: 'gcs_stage',
      title: '2. GCS Staging & Scrape',
      desc: 'Crawled HTML files or uploaded PDFs are stored in Google Cloud Storage staging folders for pipeline consumption.',
      snippet: `Bucket: gs://knowbot-stage-bucket/
- input_file_1.pdf
- website_scrape_logs/`
    },
    {
      id: 'run_job',
      title: '3. Cloud Run Job (index.ts)',
      desc: 'TypeScript job running on GCP. Loads files, executes custom web scrapers, and invokes the document processing pipeline.',
      snippet: `import { IndexerService } from './services/indexer';
const indexer = new IndexerService();
await indexer.processStagedFiles();`
    },
    {
      id: 'embed',
      title: '4. Vertex Embedding Ingestion',
      desc: 'Extracts and chunks textual components. Generates embedding vectors utilizing the Vertex text-embedding-004 model.',
      snippet: `const embeddings = await vertexAI.getEmbeddings({
  model: 'text-embedding-004',
  contents: chunkText
});`
    },
    {
      id: 'mongo_write',
      title: '5. MongoDB Atlas Ingestion',
      desc: 'Writes JSON objects containing text chunk strings, generated embedding vector floats, and source metadata tags to MongoDB.',
      snippet: `await db.collection('knowledgebase').insertOne({
  content: chunkText,
  embedding: embeddingVector,
  metadata: { source: 'user_upload', docName: 'policy.pdf' }
});`
    }
  ];

  return (
    <div className="mb-8 border border-slate-200 dark:border-slate-805 rounded-3xl overflow-hidden bg-slate-50/50 dark:bg-slate-900/40 shadow-inner">
      {/* Tab Buttons */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/60 p-2 gap-2">
        {[
          { id: 'chat', label: '💬 Chat & API Flow' },
          { id: 'ingest', label: '📥 Indexing Pipeline' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              if (tab.id === 'chat') setSelectedNode('clients');
              else if (tab.id === 'ingest') setSelectedNode('trigger');
            }}
            className={`flex-1 py-2 px-3 text-xs md:text-sm font-semibold rounded-xl transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-blue-500 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-4 md:p-6 min-h-[360px]">
        {/* TAB 1: Chat flow */}
        {activeTab === 'chat' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 flex flex-col gap-3 relative">
              {chatNodes.map((node) => (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-200 relative ${
                    selectedNode === node.id
                      ? 'border-blue-500 bg-blue-500/10 dark:bg-blue-500/15 shadow-md shadow-blue-500/10'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-slate-350 dark:hover:border-slate-700'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${
                    selectedNode === node.id 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}>
                    {node.icon}
                  </div>
                  <div className="flex-grow">
                    <p className="text-xs md:text-sm font-bold text-slate-800 dark:text-white leading-tight">{node.label}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Latency: {node.latency}</p>
                  </div>
                  {selectedNode === node.id && (
                    <motion.div 
                      layoutId="activeArrowKnowbot"
                      className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 rotate-45 bg-blue-500 hidden lg:block"
                      style={{ right: '-6px' }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-white dark:bg-slate-955 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl shadow-sm flex flex-col h-full min-h-[420px]">
              {(() => {
                const node = chatNodes.find(n => n.id === selectedNode);
                if (!node) return null;
                return (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col h-full flex-grow justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-4 border-b border-slate-100 dark:border-slate-900 pb-3">
                        <h4 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                          <Activity size={16} className="text-blue-500 animate-pulse" /> {node.title}
                        </h4>
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-400">
                          Latency: {node.latency}
                        </span>
                      </div>
                      
                      <p className="text-sm text-slate-655 dark:text-slate-350 leading-relaxed mb-6">
                        {node.description}
                      </p>
                    </div>

                    <div className="mt-auto">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500 mb-2">
                        <FileCode size={13} /> Operation / Payload Schema
                      </div>
                      <pre className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl text-xs text-slate-700 dark:text-slate-300 font-mono overflow-x-auto max-h-[180px] border border-slate-150 dark:border-slate-800/80">
                        <code>{node.payload}</code>
                      </pre>
                    </div>
                  </motion.div>
                );
              })()}
            </div>
          </div>
        )}

        {/* TAB 2: Ingestion pipeline */}
        {activeTab === 'ingest' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 flex flex-col gap-3 relative">
              {ingestStages.map((stage) => (
                <button
                  key={stage.id}
                  onClick={() => setSelectedNode(stage.id)}
                  className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition-all duration-200 relative ${
                    selectedNode === stage.id
                      ? 'border-purple-500 bg-purple-500/10 dark:bg-purple-500/15 shadow-md shadow-purple-500/10'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-slate-350 dark:hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs md:text-sm font-bold text-slate-800 dark:text-white leading-tight">{stage.title}</span>
                  {selectedNode === stage.id && (
                    <motion.div 
                      layoutId="activeArrowIngestKnowbot"
                      className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 rotate-45 bg-purple-500 hidden lg:block"
                      style={{ right: '-6px' }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-white dark:bg-slate-955 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl shadow-sm flex flex-col h-full min-h-[420px]">
              {(() => {
                const stage = ingestStages.find(s => s.id === selectedNode);
                if (!stage) return null;
                return (
                  <motion.div
                    key={stage.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col h-full flex-grow justify-between"
                  >
                    <div>
                      <h4 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-1.5 mb-4 border-b border-slate-100 dark:border-slate-900 pb-3">
                        <BookOpen size={16} className="text-purple-500" /> {stage.title}
                      </h4>
                      <p className="text-sm text-slate-655 dark:text-slate-350 leading-relaxed mb-6">
                        {stage.desc}
                      </p>
                    </div>

                    <div className="mt-auto">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500 mb-2">
                        <Code size={13} /> Operation config / Script
                      </div>
                      <pre className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl text-xs text-slate-700 dark:text-slate-350 font-mono overflow-x-auto max-h-[220px] border border-slate-150 dark:border-slate-800/80">
                        <code>{stage.snippet}</code>
                      </pre>
                    </div>
                  </motion.div>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Interactive Architecture Visualizer Component for Travel Recommender
const TravelAgentArchitectureVisualizer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'agent'>('chat');
  const [selectedNode, setSelectedNode] = useState<string>('browser');

  const chatNodes = [
    {
      id: 'browser',
      label: '1. User Browser',
      icon: <Smartphone size={16} />,
      title: 'Browser Interface (Presentation Layer)',
      latency: '< 1ms',
      description: 'The traveler submits inquiries, parameters, or booking dates via the Chat UI (index.html), Admin UI (admin.html), or logs in via login.html.',
      payload: `{
  "message": "Plan a 3-day budget itinerary in Rome.",
  "session_id": "sess_travel_99",
  "client_version": "v1.4.0"
}`
    },
    {
      id: 'apigw',
      label: '2. AWS API Gateway',
      icon: <Server size={16} />,
      title: 'AWS API Gateway Proxy Gateway',
      latency: '10ms',
      description: 'Prod-stage API Gateway proxying /{proxy+} methods. Directs incoming HTTPS payloads to chat handler Lambda functions.',
      payload: `Headers: {
  "Content-Type": "application/json",
  "X-Forwarded-For": "user_ip_address"
}
Path Proxy: /{proxy+} (Method: ANY)`
    },
    {
      id: 'lambda',
      label: '3. handlers/chat_handler',
      icon: <Cpu size={16} />,
      title: 'AWS Lambda Entry Point',
      latency: '30ms',
      description: 'Initializes the runtime handler. Decodes headers, instantiates the LambdaRequest context, loads sessions from DynamoDB, and invokes the router.',
      payload: `def process(event, context):
    request = LambdaRequest.from_event(event)
    session = session_service.load(request.session_id)
    return app.route(request, session)`
    },
    {
      id: 'app',
      label: '4. chat/app.py Router',
      icon: <Terminal size={16} />,
      title: 'Application Routing Layer',
      latency: '15ms',
      description: 'Standard Python FastAPI router parsing routing rules, evaluating templates, and loading core configurations from Amazon S3 / Local storage configs.',
      payload: `Prompt Template (loaded from S3):
"System: You are an expert travel assistant.
Generate a structured day-by-day itinerary.
Location: {location}"`
    },
    {
      id: 'executor',
      label: '5. Agent Executor',
      icon: <Settings size={16} />,
      title: 'Agent Orchestration Engine',
      latency: '450ms',
      description: 'Coordinates agent_executor.py, agent_service, and mcp_client. Invokes AWS Bedrock/Gemini to evaluate reasoning loops and trigger tool calls.',
      payload: `class AgentExecutor:
    def run_step(self, user_msg):
        prompt = prompt_builder.build(user_msg)
        decision = bedrock.invoke(prompt)
        if decision.wants_tool():
            return mcp_client.call(decision.tool_name)`
    },
    {
      id: 'services',
      label: '6. Core Services & APIs',
      icon: <Database size={16} />,
      title: 'Services Integration & External APIs',
      latency: '220ms',
      description: 'Performs data fetching and processing. Writes user states to DynamoDB tables, crawls spatial points via OpenStreetMap, or fetches logs from Now Boarding flight API.',
      payload: `OpenStreetMap Attraction Fetch:
GET /interpreter?data=[out:json];node(around:5000,41.9028,12.4964)[tourism=attraction];out;
Result: Colosseum, Vatican Museum, Trevi Fountain`
    }
  ];

  const agentModules = [
    {
      title: 'Amazon S3 Configuration Storage',
      desc: 'Stores prompt blueprints, travel agent personalities, parameters, and locale config files loaded dynamically at handler execution.',
      code: `Bucket: s3://travel-agent-prompts/
Path: /prompts/rome_itinerary_v2.txt
"You must structure the travel guide with day cards and include map coordinates..."`
    },
    {
      title: 'MCP Client Connector (mcp_client.py)',
      desc: 'Orchestrates dynamic tool calling. Maps language model tool-calling outputs to synchronous database queries or third-party travel APIs.',
      code: `class MCPClient:
    def call_tool(self, name, args):
        if name == "maps.get_attractions":
            return osm_service.query(args["city"])
        elif name == "flights.get_status":
            return now_boarding_api.fetch(args["flight_no"])`
    },
    {
      title: 'Itinerary Enrichment Service',
      desc: 'Post-processes search results. Merges coordinates from OpenStreetMap and timing parameters from flight APIs into a unified JSON schedule.',
      code: `def enrich_itinerary(itinerary, attractions, flights):
    for day in itinerary.days:
        day.locations = [attractions.pop() for _ in range(2)]
        day.flight_info = flights.find(day.date)
    return itinerary`
    }
  ];

  return (
    <div className="mb-8 border border-slate-205 dark:border-slate-800 rounded-3xl overflow-hidden bg-slate-50/50 dark:bg-slate-900/40 shadow-inner">
      {/* Tab Buttons */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/60 p-2 gap-2">
        {[
          { id: 'chat', label: '💬 Request Execution Flow' },
          { id: 'agent', label: '🛠️ Agent Action Layer' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              if (tab.id === 'chat') setSelectedNode('browser');
              else if (tab.id === 'agent') setSelectedNode('s3');
            }}
            className={`flex-1 py-2 px-3 text-xs md:text-sm font-semibold rounded-xl transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-blue-500 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-4 md:p-6 min-h-[360px]">
        {/* TAB 1: Chat Request Flow */}
        {activeTab === 'chat' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 flex flex-col gap-3 relative">
              {chatNodes.map((node) => (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-200 relative ${
                    selectedNode === node.id
                      ? 'border-blue-500 bg-blue-500/10 dark:bg-blue-500/15 shadow-md shadow-blue-500/10'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-slate-350 dark:hover:border-slate-700'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${
                    selectedNode === node.id 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}>
                    {node.icon}
                  </div>
                  <div className="flex-grow">
                    <p className="text-xs md:text-sm font-bold text-slate-800 dark:text-white leading-tight">{node.label}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Latency: {node.latency}</p>
                  </div>
                  {selectedNode === node.id && (
                    <motion.div 
                      layoutId="activeArrowTravel"
                      className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 rotate-45 bg-blue-500 hidden lg:block"
                      style={{ right: '-6px' }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-white dark:bg-slate-955 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl shadow-sm flex flex-col h-full min-h-[420px]">
              {(() => {
                const node = chatNodes.find(n => n.id === selectedNode);
                if (!node) return null;
                return (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col h-full flex-grow justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-4 border-b border-slate-100 dark:border-slate-900 pb-3">
                        <h4 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                          <Activity size={16} className="text-blue-500 animate-pulse" /> {node.title}
                        </h4>
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-400">
                          Latency: {node.latency}
                        </span>
                      </div>
                      
                      <p className="text-sm text-slate-655 dark:text-slate-350 leading-relaxed mb-6">
                        {node.description}
                      </p>
                    </div>

                    <div className="mt-auto">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500 mb-2">
                        <FileCode size={13} /> Operation / Config
                      </div>
                      <pre className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl text-xs text-slate-700 dark:text-slate-300 font-mono overflow-x-auto max-h-[180px] border border-slate-150 dark:border-slate-800/80">
                        <code>{node.payload}</code>
                      </pre>
                    </div>
                  </motion.div>
                );
              })()}
            </div>
          </div>
        )}

        {/* TAB 2: Agent Action Layer */}
        {activeTab === 'agent' && (
          <div className="space-y-6">
            <p className="text-sm text-slate-650 dark:text-slate-300 leading-relaxed">
              The agent coordinates prompts stored on Amazon S3 and runs tooling logic via the custom `mcp_client.py` class, outputting itineraries processed by the `itinerary_enrichment` service.
            </p>

            <div className="space-y-4">
              {agentModules.map((module, i) => (
                <div key={i} className="p-5 bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-850 rounded-2xl">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500" /> {module.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-355 leading-relaxed mb-4">{module.desc}</p>
                  <pre className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl text-xs text-slate-700 dark:text-slate-300 font-mono overflow-x-auto max-h-[140px] border border-slate-150 dark:border-slate-800/80">
                    <code>{module.code}</code>
                  </pre>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<'All' | 'AI & RAG' | 'Cloud & DevOps'>('All');

  const projects: Project[] = [
    {
      id: 1,
      title: "Nexagen - Enterprise AI Platform",
      category: "AI & RAG",
      description: "Full stack Retrieval-Augmented Generation (RAG) platform built for high-performance enterprise document search.",
      image: "https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      technologies: ["React.js", "Java Spring Boot", "Python FastAPI", "AWS Bedrock", "LangChain", "OpenSearch", "DynamoDB", "PostgreSQL", "Terraform", "Docker", "Kubernetes", "AWS SAM", "AWS Lambda", "API Gateway", "ECS Fargate", "Pinecone", "Playwright"],
      links: {},
      features: [
        "Architected a serverless AI customer support platform on AWS using Lambda, API Gateway, and AWS SAM, enabling scalable chat APIs with session management, CORS support, and distributed tracing for production observability.",
        "Built a RAG (Retrieval-Augmented Generation) pipeline that ingests PDF, DOCX, TXT, and web-scraped content, chunks and embeds documents (FastEmbed/Titan), and stores vectors in OpenSearch/Pinecone for grounded, citation-backed responses.",
        "Implemented hybrid semantic + keyword search with reranking to improve retrieval accuracy, routing queries by customer intent (order tracking, returns, shipping policy, etc.) to the right knowledge namespaces.",
        "Designed an LLM orchestration workflow using AWS Bedrock (Claude) for intent classification and response composition, with strict prompt guardrails to prevent hallucinations and enforce source citations [N] in answers.",
        "Integrated Model Context Protocol (MCP) tools for dynamic action execution (e.g., order lookup, site indexing, web scraping), combining live tool outputs with KB retrieval so the agent can answer both policy and transactional queries.",
        "Developed a TypeScript/Playwright-based site-engine deployed on ECS Fargate to crawl and index e-commerce storefronts, with DynamoDB-backed task orchestration and an admin UI for model configuration and document management."
      ],
      architecture: "React.js frontend -> API Gateway & Lambda (AWS SAM Serverless Layer) -> AWS Bedrock / OpenAI Engine -> OpenSearch & Pinecone (Hybrid Search Namespace) -> Playwright crawlers on ECS Fargate -> DynamoDB."
    },
    {
      id: 2,
      title: "KnowBot - AI RAG System",
      category: "AI & RAG",
      description: "Enterprise Retrieval-Augmented Generation (RAG) platform and document intelligence system orchestrating multi-format document analysis, semantic indexing, and secure chatbot interaction.",
      image: "https://images.pexels.com/photos/6153354/pexels-photo-6153354.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      technologies: ["React.js", "TypeScript", "Java Spring Boot", "Node.js", "Python", "LangChain", "Amazon Bedrock", "OpenAI API", "FAISS", "ChromaDB", "AWS S3", "Docker", "Kubernetes", "GitHub Actions"],
      links: {},
      features: [
        "Orchestrated a document ingestion pipeline featuring parsing, intelligent chunking, and embedding generation.",
        "Built a React.js & TypeScript user dashboard for PDF uploads, processing queue monitoring, and conversational chat.",
        "Designed and implemented dual-indexing vector storage using FAISS and ChromaDB for low-latency queries.",
        "Developed serverless API middleware (AWS Lambda & API Gateway) handling prompt execution and real-time streaming.",
        "Containerized services with Docker and deployed to Kubernetes cluster with automated GitHub Actions CI/CD pipelines."
      ],
      architecture: "React.js + TS Frontend -> API Gateway -> Java Spring Boot & Node.js Microservices -> LangChain Embeddings -> FAISS / ChromaDB Indexing Store -> Bedrock / OpenAI LLM."
    },
    {
      id: 3,
      title: "ISC Travel Recommender Agent",
      category: "Cloud & DevOps",
      description: "AI-powered travel recommendations agent integrating maps, database records, and automated pipelines.",
      image: "https://images.pexels.com/photos/21014/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      technologies: ["Python", "LangChain", "OpenAI API", "Streamlit", "MongoDB", "Terraform", "Docker", "Kubernetes", "Jenkins"],
      links: {},
      features: [
        "AI Agent utilizing LangChain tool calling to query MongoDB and external travel APIs.",
        "Interactive travel dashboard built with Streamlit.",
        "Automated deployment infrastructure using Docker, Kubernetes (EKS), and Terraform.",
        "Jenkins CI/CD automation and container builds for high-availability workloads."
      ],
      architecture: "Streamlit UI -> FastAPI Agent Engine -> MongoDB / External Maps API. Managed via Terraform on AWS EKS."
    }
  ];

  const filteredProjects = projects.filter(project => {
    if (activeFilter === 'All') return true;
    return project.category === activeFilter;
  });

  const openProjectDetails = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeProjectDetails = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="projects" className="py-12 bg-white dark:bg-slate-900 transition-colors">
      <div className="container mx-auto px-6">
        <SectionTitle title="Featured Projects" subtitle="My Engineering Achievements" />

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 mt-8">
          {(['All', 'AI & RAG', 'Cloud & DevOps'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-305 ${
                activeFilter === filter
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-355 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="bg-slate-50 dark:bg-slate-805 border border-slate-150 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-500/20 dark:hover:border-blue-500/25 transition-all duration-305 cursor-pointer group flex flex-col h-full"
                onClick={() => openProjectDetails(project)}
              >
                {/* Image Wrap */}
                <div className="h-52 overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="px-4 py-2 rounded-xl bg-white/90 text-slate-900 text-xs font-bold flex items-center gap-1.5 shadow-md">
                      <Eye size={14} /> Quick View Details
                    </span>
                  </div>
                  <span className="absolute top-4 left-4 text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-500 text-white shadow-md">
                    {project.category}
                  </span>
                </div>

                {/* Text Wrap */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2 leading-tight group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-650 dark:text-slate-300 mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[10px] font-semibold rounded bg-slate-200/50 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-0.5 text-[10px] font-semibold rounded bg-slate-200/50 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Window overlay */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeProjectDetails}
            >
              <motion.div
                className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-800"
                onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              >
                {/* Hero Header image inside Modal */}
                <div className="relative h-64 md:h-72 overflow-hidden">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-955 via-slate-950/20 to-transparent" />
                  
                  <button
                    className="absolute top-4 right-4 p-2.5 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors z-20"
                    onClick={closeProjectDetails}
                  >
                    <X size={18} />
                  </button>

                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-xs font-bold px-2.5 py-1 rounded bg-blue-500 text-white mb-2 inline-block">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                      {selectedProject.title}
                    </h2>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  {/* description */}
                  <p className="text-slate-750 dark:text-slate-300 text-base leading-relaxed mb-6">
                    {selectedProject.description}
                  </p>

                  {/* Architecture Visualizer Integration */}
                  {selectedProject.id === 1 ? (
                    <NexagenArchitectureVisualizer />
                  ) : selectedProject.id === 2 ? (
                    <KnowbotArchitectureVisualizer />
                  ) : selectedProject.id === 3 ? (
                    <TravelAgentArchitectureVisualizer />
                  ) : (
                    /* Default architecture view for other projects */
                    <div className="mb-6 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                      <h3 className="text-sm font-bold text-slate-805 dark:text-white mb-2 flex items-center gap-1.5">
                        <Layers size={15} className="text-purple-500" /> Engineering Architecture
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-mono">
                        {selectedProject.architecture}
                      </p>
                    </div>
                  )}

                  {/* key features */}
                  <div className="mb-6">
                    <h3 className="text-base font-bold text-slate-800 dark:text-white mb-3 flex items-center gap-1.5 border-b pb-1 dark:border-slate-800">
                      <Sparkles size={16} className="text-blue-500 animate-pulse" /> Core Features & Contributions
                    </h3>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-650 dark:text-slate-355 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-2" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack badges */}
                  <div className="mb-8">
                    <h3 className="text-sm font-bold text-slate-805 dark:text-white mb-3">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-655 dark:text-slate-300 border border-slate-150 dark:border-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action links */}
                  <div className="flex gap-4">
                    {selectedProject.links.demo && (
                      <a
                        href={selectedProject.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-550 hover:bg-blue-600 text-white font-bold transition-all shadow-md shadow-blue-500/20 text-sm hover:scale-[1.02]"
                      >
                        <ExternalLink size={16} />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {selectedProject.links.github && (
                      <a
                        href={selectedProject.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-705 dark:text-slate-300 font-bold transition-all text-sm hover:scale-[1.02]"
                      >
                        <Github size={16} />
                        <span>Source Code</span>
                      </a>
                    )}

                    {!selectedProject.links.demo && !selectedProject.links.github && (
                      <div className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
                        <ShieldCheck size={14} className="text-green-500" /> Enterprise internal implementation; source code is private.
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;