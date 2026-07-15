import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, Play, RotateCcw, CheckCircle, Cpu, GitBranch, 
  Activity, Cloud, Brain, Database, Server, ArrowRight, PlayCircle 
} from 'lucide-react';
import SectionTitle from './SectionTitle';

interface LogLine {
  text: string;
  type: 'info' | 'success' | 'warning' | 'command';
  delay: number;
}

const EngineeringPlaygrounds: React.FC = () => {
  const [activePlayground, setActivePlayground] = useState<'cicd' | 'rag' | 'cloud'>('cicd');

  // ==========================================
  // 1. CI/CD SIMULATOR STATE & LOGIC
  // ==========================================
  const [cicdState, setCicdState] = useState<'idle' | 'running' | 'success'>('idle');
  const [cicdLogs, setCicdLogs] = useState<LogLine[]>([]);
  const [cicdProgress, setCicdProgress] = useState(0);
  const cicdEndRef = useRef<HTMLDivElement>(null);

  const cicdPipelineLogs: LogLine[] = [
    { text: 'nagendra:~$ ./run-prod-deploy-pipeline.sh', type: 'command', delay: 300 },
    { text: '➔ [STAGE 1/6] INITIALIZING BUILD WORKER ENVIRONMENT', type: 'info', delay: 400 },
    { text: '  ├─ Provisioning runner machine on AWS Fargate instance...', type: 'info', delay: 400 },
    { text: '  └─ Pulling Docker images & cache libraries... [CACHE HIT]', type: 'success', delay: 450 },
    { text: '➔ [STAGE 2/6] CLONING & ANALYSIS', type: 'info', delay: 400 },
    { text: '  ├─ Git clone: https://github.com/Vijayanagendrakadimi/nexagen-api.git', type: 'info', delay: 500 },
    { text: '  └─ Running Linter audits: ESLint (React TS) + Checkstyle (Java Boot)...', type: 'info', delay: 600 },
    { text: '  └─ Analysis metrics: 0 errors, 2 warnings (resolved). [COMPLETED]', type: 'success', delay: 400 },
    { text: '➔ [STAGE 3/6] UNIT & INTEGRATION TESTING', type: 'info', delay: 400 },
    { text: '  ├─ Spawning test databases (MongoDB + PostgreSQL Testcontainers)...', type: 'info', delay: 500 },
    { text: '  ├─ Running JUnit tests (Spring Boot controller APIs)... [14/14 PASSED]', type: 'success', delay: 800 },
    { text: '  └─ Running PyTest suits (FastAPI bedrock routing)... [8/8 PASSED]', type: 'success', delay: 500 },
    { text: '➔ [STAGE 4/6] DOCKER COMPILATION & REGISTRY PUSH', type: 'info', delay: 400 },
    { text: '  ├─ Building multi-stage production Dockerfile layers...', type: 'info', delay: 600 },
    { text: '  ├─ Authenticating with AWS ECR (Amazon Elastic Container Registry)...', type: 'info', delay: 400 },
    { text: '  └─ Pushing layers to ecr.us-east-1.amazonaws.com/nexagen... [ECR PUSH SUCCESS]', type: 'success', delay: 800 },
    { text: '➔ [STAGE 5/6] KUBERNETES DEPLOYMENT (HELM)', type: 'info', delay: 400 },
    { text: '  ├─ helm upgrade --install nexagen-prod ./charts/nexagen-app --namespace default', type: 'command', delay: 700 },
    { text: '  └─ Upgrade status: deployed (revision #12). [SUCCESS]', type: 'success', delay: 500 },
    { text: '➔ [STAGE 6/6] HEALTH CHECKS & LIVE STAGING', type: 'info', delay: 500 },
    { text: '  ├─ Awaiting pod readiness probes: (3/3 running)...', type: 'info', delay: 800 },
    { text: '  └─ Target routing address resolved: https://nexagen.nagendra.ai', type: 'info', delay: 400 },
    { text: '🚀 DEPLOYMENT COMPLETED SUCCESSFULLY IN 19.4s!', type: 'success', delay: 300 }
  ];

  const triggerCicd = () => {
    if (cicdState === 'running') return;
    setCicdLogs([]);
    setCicdState('running');
    setCicdProgress(0);

    let idx = 0;
    const run = () => {
      if (idx < cicdPipelineLogs.length) {
        const line = cicdPipelineLogs[idx];
        setCicdLogs((prev) => [...prev, line]);
        setCicdProgress(Math.round(((idx + 1) / cicdPipelineLogs.length) * 100));
        idx++;
        setTimeout(run, line.delay);
      } else {
        setCicdState('success');
      }
    };
    run();
  };

  useEffect(() => {
    if (cicdEndRef.current) {
      cicdEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [cicdLogs]);

  // ==========================================
  // 2. AI RAG PLAYGROUND STATE & LOGIC
  // ==========================================
  const [ragState, setRagState] = useState<'idle' | 'vectorizing' | 'retrieving' | 'generating' | 'completed'>('idle');
  const [activeQueryIndex, setActiveQueryIndex] = useState<number | null>(null);
  const [ragAnswerText, setRagAnswerText] = useState('');
  const [selectedChunks, setSelectedChunks] = useState<{ text: string; score: number; doc: string }[]>([]);
  const [generatedVector, setGeneratedVector] = useState<string>('');

  const ragQueries = [
    {
      query: "Does Nagendra have experience with AWS?",
      vector: "[0.0142, -0.9204, 0.7241, 0.1190, -0.4058, ...]",
      chunks: [
        { text: "Kadimi Vijaya Nagendra is an AWS Certified AI Practitioner.", score: 0.97, doc: "Certifications" },
        { text: "Architected a serverless AI customer support platform on AWS using Lambda, API Gateway, and AWS SAM.", score: 0.94, doc: "Nexagen Project" }
      ],
      answer: "Yes, Nagendra is highly experienced with AWS [2]. He is an AWS Certified AI Practitioner [1] and has hands-on project experience configuring serverless API nodes, ECS Fargate crawler containers, and DynamoDB file databases [2]."
    },
    {
      query: "What is his backend development stack?",
      vector: "[-0.3012, 0.1145, 0.8924, -0.5512, 0.0410, ...]",
      chunks: [
        { text: "Java Spring Boot and Python FastAPI backends developer with 3+ years experience.", score: 0.96, doc: "Resume Bio" },
        { text: "Experienced designing scalable microservices, REST APIs, and vector databases.", score: 0.91, doc: "Core Competencies" }
      ],
      answer: "Nagendra's backend stack revolves around Java Spring Boot and Python FastAPI [1]. He designs scalable enterprise microservices, builds secure endpoints using JWT authorization rules, and sets up RAG database schemas [2]."
    }
  ];

  const triggerRagQuery = (index: number) => {
    if (ragState !== 'idle' && ragState !== 'completed') return;
    setActiveQueryIndex(index);
    setRagState('vectorizing');
    setRagAnswerText('');
    setSelectedChunks([]);
    setGeneratedVector('');

    // Phase 1: Vectorize (900ms)
    setTimeout(() => {
      setGeneratedVector(ragQueries[index].vector);
      setRagState('retrieving');

      // Phase 2: Retrieve (1000ms)
      setTimeout(() => {
        setSelectedChunks(ragQueries[index].chunks);
        setRagState('generating');

        // Phase 3: Generate Typing effect
        const fullAnswer = ragQueries[index].answer;
        let charIndex = 0;
        const typeAnswer = () => {
          if (charIndex < fullAnswer.length) {
            setRagAnswerText((prev) => prev + fullAnswer.charAt(charIndex));
            charIndex++;
            setTimeout(typeAnswer, 15);
          } else {
            setRagState('completed');
          }
        };
        typeAnswer();

      }, 1000);
    }, 900);
  };

  // ==========================================
  // 3. CLOUD IAC PROVISIONER STATE & LOGIC
  // ==========================================
  const [cloudState, setCloudState] = useState<'idle' | 'running' | 'success'>('idle');
  const [cloudLogs, setCloudLogs] = useState<string[]>([]);
  const [activeStack, setActiveStack] = useState<'serverless' | 'fargate'>('serverless');
  const [activeNodes, setActiveNodes] = useState<string[]>([]);

  const cloudLogsTemplate = {
    serverless: [
      { cmd: 'terraform init', text: 'Initializing AWS HashiCorp Provider plugins...', nodes: [] },
      { cmd: 'terraform plan', text: 'Plan: 4 to add, 0 to change, 0 to destroy.', nodes: [] },
      { cmd: 'terraform apply', text: 'aws_apigatewayv2_api.gateway: Creating...', nodes: ['apigw'] },
      { cmd: 'terraform apply', text: 'aws_lambda_function.chat_agent: Creating...', nodes: ['apigw', 'lambda'] },
      { cmd: 'terraform apply', text: 'aws_dynamodb_table.sessions: Creating...', nodes: ['apigw', 'lambda', 'dynamodb'] },
      { cmd: 'terraform apply', text: 'aws_bedrock_integration.model: Customizing...', nodes: ['apigw', 'lambda', 'dynamodb', 'bedrock'] },
      { cmd: 'terraform apply', text: 'Apply complete! Resources: 4 added, 0 changed, 0 destroyed.', nodes: ['apigw', 'lambda', 'dynamodb', 'bedrock'] }
    ],
    fargate: [
      { cmd: 'terraform init', text: 'Initializing AWS Provider modules...', nodes: [] },
      { cmd: 'terraform plan', text: 'Plan: 3 to add, 0 to change, 0 to destroy.', nodes: [] },
      { cmd: 'terraform apply', text: 'aws_ecs_cluster.site_indexing: Creating...', nodes: ['ecs'] },
      { cmd: 'terraform apply', text: 'aws_ecs_task_definition.playwright_crawler: Provisioning...', nodes: ['ecs', 'fargate'] },
      { cmd: 'terraform apply', text: 'aws_s3_bucket.scraping_storage: Partitioning...', nodes: ['ecs', 'fargate', 's3'] },
      { cmd: 'terraform apply', text: 'Apply complete! Resources: 3 added, 0 changed, 0 destroyed.', nodes: ['ecs', 'fargate', 's3'] }
    ]
  };

  const triggerCloudProvision = () => {
    if (cloudState === 'running') return;
    setCloudLogs([]);
    setActiveNodes([]);
    setCloudState('running');

    const steps = cloudLogsTemplate[activeStack];
    let stepIdx = 0;

    const runStep = () => {
      if (stepIdx < steps.length) {
        const step = steps[stepIdx];
        setCloudLogs((prev) => [...prev, `[${step.cmd}] ${step.text}`]);
        setActiveNodes(step.nodes);
        stepIdx++;
        setTimeout(runStep, 1100);
      } else {
        setCloudState('success');
      }
    };
    runStep();
  };

  return (
    <section id="playgrounds" className="py-12 bg-slate-50 dark:bg-slate-900/60 transition-colors">
      <div className="container mx-auto px-6">
        <SectionTitle title="Developer Sandboxes" subtitle="Interactive AI, Cloud & DevOps Labs" />

        {/* Tab Selectors */}
        <div className="flex justify-center gap-2 md:gap-4 max-w-2xl mx-auto mt-8 mb-8 bg-white dark:bg-slate-800 p-2 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
          {[
            { id: 'cicd', label: '🛠️ DevOps CI/CD', desc: 'Container builds & Helm' },
            { id: 'rag', label: '🤖 AI RAG Agent', desc: 'Vectors & Bedrock LLM' },
            { id: 'cloud', label: '☁️ Cloud IaC', desc: 'Terraform & Topologies' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActivePlayground(tab.id as any)}
              className={`flex-1 py-2.5 px-3 rounded-xl transition-all duration-300 flex flex-col items-center justify-center text-center ${
                activePlayground === tab.id
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900'
              }`}
            >
              <span className="text-xs md:text-sm font-bold">{tab.label}</span>
              <span className={`text-[9px] font-medium hidden sm:inline ${
                activePlayground === tab.id ? 'text-white/80' : 'text-slate-400'
              }`}>
                {tab.desc}
              </span>
            </button>
          ))}
        </div>

        {/* ==========================================
            SANDBOX 1: CI/CD SIMULATOR
           ========================================== */}
        {activePlayground === 'cicd' && (
          <div className="max-w-4xl mx-auto">
            {/* Terminal controls */}
            <div className="flex justify-between items-center bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm mb-6">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 text-xs text-slate-550 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded-lg">
                  <GitBranch size={13} className="text-blue-500" /> main
                </span>
                <span className="flex items-center gap-1.5 text-xs text-slate-550 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded-lg">
                  <Activity size={13} className="text-emerald-500 animate-pulse" /> EKS
                </span>
              </div>
              <div className="flex gap-2">
                {cicdState !== 'running' ? (
                  <button
                    onClick={triggerCicd}
                    className="flex items-center gap-1.5 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-xs font-bold rounded-xl shadow active:scale-95 transition-all"
                  >
                    <Play size={13} /> Run Pipeline
                  </button>
                ) : (
                  <span className="text-xs text-blue-500 animate-pulse font-bold">Deploying Release...</span>
                )}
                <button
                  onClick={() => { setCicdLogs([]); setCicdState('idle'); setCicdProgress(0); }}
                  className="px-3 py-2 border border-slate-205 dark:border-slate-800 rounded-xl text-xs hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-550 dark:text-slate-400"
                >
                  Clear
                </button>
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full w-full mb-4 overflow-hidden">
              <motion.div className="h-full bg-blue-500" animate={{ width: `${cicdProgress}%` }} />
            </div>

            {/* Terminal console */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex justify-between items-center text-slate-400 text-xs font-mono">
                <span>devops-pipeline-runner@nagendra-core</span>
                <span>Bash v5.1</span>
              </div>
              <div className="p-5 font-mono text-xs text-slate-350 min-h-[320px] max-h-[420px] overflow-y-auto space-y-1.5 flex flex-col justify-start">
                {cicdLogs.length === 0 && (
                  <div className="text-slate-500 text-center h-48 flex flex-col items-center justify-center">
                    <Terminal size={32} className="mb-2 animate-bounce" />
                    <p>Click "Run Pipeline" to trigger the Docker + Helm deployment.</p>
                  </div>
                )}
                {cicdLogs.map((log, i) => (
                  <div key={i} className={
                    log.type === 'command' ? 'text-blue-450 font-bold' :
                    log.type === 'success' ? 'text-emerald-400' : 'text-slate-300'
                  }>{log.text}</div>
                ))}
                {cicdState === 'success' && (
                  <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/25 rounded-xl text-emerald-400 flex items-center gap-2">
                    <CheckCircle size={16} /> Production Helm release is healthy and active!
                  </div>
                )}
                <div ref={cicdEndRef} />
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            SANDBOX 2: AI RAG PLAYGROUND
           ========================================== */}
        {activePlayground === 'rag' && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Query buttons & Vector output */}
            <div className="lg:col-span-5 space-y-4">
              <h4 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider">Select Query Template</h4>
              <div className="space-y-2">
                {ragQueries.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => triggerRagQuery(idx)}
                    disabled={ragState === 'vectorizing' || ragState === 'retrieving' || ragState === 'generating'}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs font-semibold leading-relaxed transition-all flex items-center gap-2.5 ${
                      activeQueryIndex === idx
                        ? 'border-blue-500 bg-blue-500/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-350 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <PlayCircle size={16} className="flex-shrink-0" />
                    <span>{q.query}</span>
                  </button>
                ))}
              </div>

              {/* Vector array visual block */}
              <AnimatePresence>
                {generatedVector && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 bg-slate-950 border border-slate-850 rounded-2xl font-mono text-[10px]"
                  >
                    <span className="text-blue-450 uppercase font-bold tracking-wider mb-2 block">1. Embedding Vector (text-embedding-004)</span>
                    <span className="text-slate-400 break-all leading-tight">{generatedVector}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Retrieval database logs & answer composition */}
            <div className="lg:col-span-7 space-y-4">
              {/* Retrievals Panel */}
              <div className="p-4 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-2xl min-h-[140px] flex flex-col justify-start">
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 mb-3 block">
                  2. Vector Search Results (FAISS / ChromaDB)
                </span>
                
                {ragState === 'vectorizing' && (
                  <div className="text-xs text-blue-500 font-semibold animate-pulse py-4 text-center">
                    Generating Query Embeddings...
                  </div>
                )}
                
                {ragState === 'retrieving' && (
                  <div className="text-xs text-purple-500 font-semibold animate-pulse py-4 text-center">
                    Calculating Cosine Similarity & Index Querying...
                  </div>
                )}

                {selectedChunks.length === 0 && ragState !== 'vectorizing' && ragState !== 'retrieving' && (
                  <div className="text-xs text-slate-400 text-center py-6">
                    Awaiting query vector query selection...
                  </div>
                )}

                {selectedChunks.map((chunk, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-2 last:mb-0 p-3 bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-850 rounded-xl flex flex-col gap-1 text-[11px]"
                  >
                    <div className="flex justify-between items-center text-[9px] font-bold text-slate-400">
                      <span>Source: {chunk.doc}</span>
                      <span className="text-emerald-500">Match score: {chunk.score}</span>
                    </div>
                    <p className="text-slate-655 dark:text-slate-300 leading-tight font-medium">"{chunk.text}"</p>
                  </motion.div>
                ))}
              </div>

              {/* LLM Answer Composition */}
              <div className="p-5 bg-white dark:bg-slate-950 border border-slate-250 dark:border-slate-900 rounded-2xl min-h-[180px] flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 mb-3 block">
                    3. Grounded Answer Composition (Amazon Bedrock LLM)
                  </span>
                  
                  {ragState === 'generating' && ragAnswerText === '' && (
                    <div className="text-xs text-slate-400 animate-pulse text-center py-8">
                      Instantiating composer node...
                    </div>
                  )}

                  {ragAnswerText && (
                    <p className="text-xs md:text-sm text-slate-700 dark:text-slate-205 leading-relaxed font-semibold font-mono">
                      {ragAnswerText}
                      {(ragState === 'generating') && (
                        <span className="inline-block w-1.5 h-3.5 bg-blue-500 ml-1 animate-pulse" />
                      )}
                    </p>
                  )}

                  {ragState === 'idle' && (
                    <div className="text-xs text-slate-400 text-center py-8">
                      Awaiting LLM response pipeline...
                    </div>
                  )}
                </div>

                {ragState === 'completed' && (
                  <div className="border-t border-slate-100 dark:border-slate-900 pt-3 mt-4 text-[10px] text-emerald-500 font-bold flex items-center gap-1.5">
                    <CheckCircle size={14} /> Grounding check completed. Hallucination: 0% | Sources cited correctly.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            SANDBOX 3: CLOUD IAC PROVISIONER
           ========================================== */}
        {activePlayground === 'cloud' && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Stack Selection and log operations */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex flex-col h-full justify-between space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-805 dark:text-white uppercase tracking-wider mb-3">Select IaC Profile</h4>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setActiveStack('serverless'); setCloudLogs([]); setActiveNodes([]); setCloudState('idle'); }}
                      disabled={cloudState === 'running'}
                      className={`flex-1 py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                        activeStack === 'serverless'
                          ? 'border-blue-500 bg-blue-500/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400'
                          : 'border-slate-200 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-550'
                      }`}
                    >
                      Serverless Stack
                    </button>
                    <button
                      onClick={() => { setActiveStack('fargate'); setCloudLogs([]); setActiveNodes([]); setCloudState('idle'); }}
                      disabled={cloudState === 'running'}
                      className={`flex-1 py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                        activeStack === 'fargate'
                          ? 'border-blue-500 bg-blue-500/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400'
                          : 'border-slate-200 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-550'
                      }`}
                    >
                      Fargate Crawler
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl flex-grow flex flex-col justify-between min-h-[220px]">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-2 mb-3">
                    <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">Terraform console logs</span>
                    {cloudState === 'running' ? (
                      <span className="text-[9px] text-blue-500 animate-pulse font-bold">Applying...</span>
                    ) : (
                      <button
                        onClick={triggerCloudProvision}
                        className="px-2.5 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-[10px] font-bold shadow"
                      >
                        Apply
                      </button>
                    )}
                  </div>

                  <div className="font-mono text-[9px] md:text-[10px] text-slate-400 space-y-1 overflow-y-auto max-h-[140px] flex-grow">
                    {cloudLogs.length === 0 && (
                      <p className="text-slate-600 text-center py-8">Click "Apply" to execute terraform scripts.</p>
                    )}
                    {cloudLogs.map((log, i) => (
                      <div key={i} className={
                        log.includes('[terraform apply]') ? 'text-blue-400' :
                        log.includes('complete') ? 'text-emerald-400' : 'text-slate-400'
                      }>{log}</div>
                    ))}
                    {cloudState === 'success' && (
                      <p className="text-emerald-400 font-bold mt-2">✓ Topology launched successfully!</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive cloud topology map visual */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-955 border border-slate-200 dark:border-slate-900 rounded-3xl p-5 flex flex-col justify-between h-full">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 mb-4 block">
                Deployment Topology Map
              </span>

              {/* Topology nodes flow with connector arrows */}
              <div className="flex-grow flex items-center justify-center p-4">
                {activeStack === 'serverless' ? (
                  <div className="flex flex-col md:flex-row items-center justify-center gap-3 w-full">
                    {[
                      { id: 'apigw', name: 'API Gateway', icon: <Server size={18} /> },
                      { id: 'lambda', name: 'Chat Lambda', icon: <Cpu size={18} /> },
                      { id: 'dynamodb', name: 'DynamoDB', icon: <Database size={18} /> },
                      { id: 'bedrock', name: 'Bedrock API', icon: <Brain size={18} /> }
                    ].map((node, i, arr) => {
                      const isActive = activeNodes.includes(node.id);
                      return (
                        <React.Fragment key={node.id}>
                          <div
                            className={`p-3 w-full md:w-28 rounded-2xl border transition-all duration-300 flex flex-col items-center gap-2 text-center ${
                              isActive
                                ? 'border-blue-500 bg-blue-500/10 text-blue-500 shadow-md shadow-blue-500/10 scale-105'
                                : 'border-slate-200 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/30 text-slate-400'
                            }`}
                          >
                            {node.icon}
                            <span className="text-[9px] font-bold leading-tight">{node.name}</span>
                            <span className={`text-[8px] font-semibold uppercase ${
                              isActive ? 'text-emerald-500 animate-pulse' : 'text-slate-550'
                            }`}>{isActive ? 'active' : 'idle'}</span>
                          </div>
                          {i < arr.length - 1 && (
                            <ArrowRight className="text-slate-350 dark:text-slate-700 hidden md:block flex-shrink-0" size={14} />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex flex-col md:flex-row items-center justify-center gap-4 w-full">
                    {[
                      { id: 'ecs', name: 'ECS Task', icon: <Server size={18} /> },
                      { id: 'fargate', name: 'Fargate Worker', icon: <Cpu size={18} /> },
                      { id: 's3', name: 'S3 Storage', icon: <Database size={18} /> }
                    ].map((node, i, arr) => {
                      const isActive = activeNodes.includes(node.id);
                      return (
                        <React.Fragment key={node.id}>
                          <div
                            className={`p-3 w-full md:w-32 rounded-2xl border transition-all duration-300 flex flex-col items-center gap-2 text-center ${
                              isActive
                                ? 'border-pink-500 bg-pink-500/10 text-pink-500 shadow-md shadow-pink-500/10 scale-105'
                                : 'border-slate-200 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/30 text-slate-400'
                            }`}
                          >
                            {node.icon}
                            <span className="text-[9px] font-bold leading-tight">{node.name}</span>
                            <span className={`text-[8px] font-semibold uppercase ${
                              isActive ? 'text-emerald-500 animate-pulse' : 'text-slate-550'
                            }`}>{isActive ? 'active' : 'idle'}</span>
                          </div>
                          {i < arr.length - 1 && (
                            <ArrowRight className="text-slate-350 dark:text-slate-700 hidden md:block flex-shrink-0" size={14} />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="text-[9px] text-slate-400 mt-4 leading-normal">
                💡 Nodes highlight dynamically in sequence as the simulated HashiCorp Terraform registry apply operations complete.
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default EngineeringPlaygrounds;
