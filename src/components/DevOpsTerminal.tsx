import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Play, RotateCcw, CheckCircle, Cpu, GitBranch, ShieldAlert, Cloud, Activity } from 'lucide-react';
import SectionTitle from './SectionTitle';

interface LogLine {
  text: string;
  type: 'info' | 'success' | 'warning' | 'command';
  delay: number;
}

const DevOpsTerminal: React.FC = () => {
  const [pipelineState, setPipelineState] = useState<'idle' | 'running' | 'success' | 'failed'>('idle');
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [progress, setProgress] = useState(0);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const pipelineLogs: LogLine[] = [
    { text: 'nagendra:~$ ./run-prod-deploy-pipeline.sh', type: 'command', delay: 400 },
    { text: '➔ [STAGE 1/6] INITIALIZING BUILD WORKER ENVIRONMENT', type: 'info', delay: 700 },
    { text: '  ├─ Provisioning runner machine on AWS Fargate instance...', type: 'info', delay: 800 },
    { text: '  ├─ Runner ID: worker-eu-west-0982-f4', type: 'info', delay: 400 },
    { text: '  └─ Pulling Docker images & cache libraries... [CACHE HIT]', type: 'success', delay: 600 },
    { text: '➔ [STAGE 2/6] CLONING & ANALYSIS', type: 'info', delay: 700 },
    { text: '  ├─ Git clone: https://github.com/Vijayanagendrakadimi/nexagen-api.git', type: 'info', delay: 900 },
    { text: '  ├─ Active branch: refs/heads/main | commit: 4f8d22a', type: 'info', delay: 500 },
    { text: '  └─ Running Linter audits: ESLint (React TS) + Checkstyle (Java Boot)...', type: 'info', delay: 1000 },
    { text: '  └─ Analysis metrics: 0 errors, 2 warnings (resolved). [COMPLETED]', type: 'success', delay: 600 },
    { text: '➔ [STAGE 3/6] UNIT & INTEGRATION TESTING', type: 'info', delay: 700 },
    { text: '  ├─ Spawning test databases (MongoDB + PostgreSQL Testcontainers)...', type: 'info', delay: 900 },
    { text: '  ├─ Running JUnit tests (Spring Boot controller APIs)... [14/14 PASSED]', type: 'success', delay: 1200 },
    { text: '  └─ Running PyTest suits (FastAPI bedrock routing)... [8/8 PASSED]', type: 'success', delay: 800 },
    { text: '➔ [STAGE 4/6] DOCKER COMPILATION & REGISTRY PUSH', type: 'info', delay: 700 },
    { text: '  ├─ Building multi-stage production Dockerfile layers...', type: 'info', delay: 1000 },
    { text: '  ├─ Tagging image: nagendra/nexagen-api:v1.4.0', type: 'info', delay: 500 },
    { text: '  ├─ Authenticating with AWS ECR (Amazon Elastic Container Registry)...', type: 'info', delay: 700 },
    { text: '  └─ Pushing layers to ecr.us-east-1.amazonaws.com/nexagen... [ECR PUSH SUCCESS]', type: 'success', delay: 1200 },
    { text: '➔ [STAGE 5/6] KUBERNETES DEPLOYMENT (HELM)', type: 'info', delay: 700 },
    { text: '  ├─ Acquiring secure credentials for AWS EKS (Kubernetes) Cluster...', type: 'info', delay: 800 },
    { text: '  ├─ helm upgrade --install nexagen-prod ./charts/nexagen-app --namespace default', type: 'command', delay: 1100 },
    { text: '  ├─ Updating Deployment specs. Pod target replicas: 3. Strategy: RollingUpdate', type: 'info', delay: 800 },
    { text: '  └─ Upgrade status: deployed (revision #12). [SUCCESS]', type: 'success', delay: 900 },
    { text: '➔ [STAGE 6/6] HEALTH CHECKS & LIVE STAGING', type: 'info', delay: 800 },
    { text: '  ├─ Awaiting pod readiness probes: (3/3 running)...', type: 'info', delay: 1100 },
    { text: '  ├─ Target routing address resolved: https://nexagen.nagendra.ai', type: 'info', delay: 600 },
    { text: '  └─ Uptime checklist validation: 100% healthy.', type: 'success', delay: 600 },
    { text: '🚀 DEPLOYMENT COMPLETED SUCCESSFULLY IN 19.4s!', type: 'success', delay: 400 }
  ];

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const triggerPipeline = async () => {
    if (pipelineState === 'running') return;
    setLogs([]);
    setPipelineState('running');
    setProgress(0);

    let currentLogIndex = 0;
    const executeLogs = () => {
      if (currentLogIndex < pipelineLogs.length) {
        const nextLog = pipelineLogs[currentLogIndex];
        setLogs((prev) => [...prev, nextLog]);
        setProgress(Math.round(((currentLogIndex + 1) / pipelineLogs.length) * 100));
        currentLogIndex++;
        setTimeout(executeLogs, nextLog.delay);
      } else {
        setPipelineState('success');
      }
    };

    executeLogs();
  };

  const resetTerminal = () => {
    setLogs([]);
    setProgress(0);
    setPipelineState('idle');
  };

  return (
    <section id="devops-terminal" className="py-12 bg-slate-50 dark:bg-slate-900/60 transition-colors">
      <div className="container mx-auto px-6">
        <SectionTitle title="CI/CD Build Simulator" subtitle="DevOps & Automated Pipelines" />

        <div className="max-w-4xl mx-auto mt-8">
          {/* Controls bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-900 rounded-lg text-xs font-semibold text-slate-655 dark:text-slate-400">
                <GitBranch size={14} className="text-blue-500" />
                <span>branch: main</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-900 rounded-lg text-xs font-semibold text-slate-655 dark:text-slate-400">
                <Activity size={14} className="text-emerald-500 animate-pulse" />
                <span>EKS cluster: active</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {pipelineState !== 'running' ? (
                <button
                  onClick={triggerPipeline}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-550 hover:bg-blue-600 text-white font-bold transition-all text-sm shadow-md shadow-blue-500/20 active:scale-[0.98]"
                >
                  <Play size={15} /> Trigger Build Pipeline
                </button>
              ) : (
                <div className="flex items-center gap-2 text-sm text-blue-500 font-semibold animate-pulse">
                  <Cpu className="animate-spin" size={16} /> Deploying Release Layers...
                </div>
              )}

              <button
                onClick={resetTerminal}
                disabled={pipelineState === 'running'}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-330 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold transition-all text-sm disabled:opacity-50"
              >
                <RotateCcw size={15} /> Clear
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-4 bg-slate-200 dark:bg-slate-800 h-2 w-full rounded-full overflow-hidden">
            <motion.div 
              className="bg-blue-500 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>

          {/* Terminal Box UI */}
          <div className="bg-slate-950 rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
            {/* Header controls bar */}
            <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5">
                <Terminal size={13} /> devops-pipeline-runner@nagendra-core
              </span>
              <span className="text-[10px] font-bold text-slate-500 px-2 py-0.5 bg-slate-950 border border-slate-800 rounded">
                Bash v5.1
              </span>
            </div>

            {/* Console output display */}
            <div className="p-6 font-mono text-xs md:text-sm text-slate-300 min-h-[380px] max-h-[460px] overflow-y-auto space-y-2 flex flex-col justify-start">
              {logs.length === 0 && (
                <div className="text-slate-550 dark:text-slate-500 flex flex-col items-center justify-center h-64 text-center">
                  <Cloud size={40} className="mb-3 animate-bounce" />
                  <p>Click "Trigger Build Pipeline" above to execute a simulated</p>
                  <p>container build & Kubernetes deploy workflow.</p>
                </div>
              )}

              {logs.map((log, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                  className={`leading-relaxed whitespace-pre-wrap ${
                    log.type === 'command'
                      ? 'text-blue-400 font-bold'
                      : log.type === 'success'
                      ? 'text-emerald-400'
                      : log.type === 'warning'
                      ? 'text-yellow-400'
                      : 'text-slate-300'
                  }`}
                >
                  {log.text}
                </motion.div>
              ))}

              {pipelineState === 'success' && (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-3 text-emerald-400"
                >
                  <CheckCircle size={20} className="flex-shrink-0 animate-bounce" />
                  <div>
                    <p className="font-bold text-xs uppercase">Build Pipeline Status: Success</p>
                    <p className="text-[11px] opacity-90">All 22 tasks executed cleanly. Docker containers deployed to AWS EKS cluster pods successfully.</p>
                  </div>
                </motion.div>
              )}

              <div ref={terminalEndRef} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevOpsTerminal;
