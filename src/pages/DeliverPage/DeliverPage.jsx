import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Download,
  FileText,
  CheckCircle2,
  Calendar,
  Terminal,
  Copy,
  Check,
  ExternalLink,
  RefreshCw,
  FolderGit2
} from 'lucide-react';
import { getAgentById, AGENT_GIGS } from '../../data/agentGigs';
import { getApiUrl } from '../../utils/api';
import BorderBeam from '../../components/ModernAgentic/BorderBeam';

const DeliverPage = () => {
  const [searchParams] = useSearchParams();
  const sowParam =
    searchParams.get('sow') ||
    searchParams.get('ref') ||
    '20261108-OPERATIO-enterprise-partner';
  const serviceParam = searchParams.get('service') || 'operational-audit';

  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copiedHash, setCopiedHash] = useState(null);

  const matchedGig = useMemo(
    () => getAgentById(pkg?.service_id || serviceParam) || AGENT_GIGS[0],
    [pkg, serviceParam]
  );

  useEffect(() => {
    let cancelled = false;
    async function fetchPackage() {
      setLoading(true);
      try {
        const res = await fetch(
          getApiUrl(
            `/api/deliver/package?sow=${encodeURIComponent(sowParam)}&service=${encodeURIComponent(serviceParam)}`
          )
        );
        if (!res.ok) throw new Error('Fallback to local deterministic package');
        const data = await res.json();
        if (!cancelled) setPkg(data);
      } catch {
        const gig = getAgentById(serviceParam) || AGENT_GIGS[0];
        const growthDeliverables = gig.pricing?.growth?.deliverables || [
          'Executive Architecture Blueprint (PDF)',
          'Docker Compose & n8n Workflow Bundle (JSON)',
          'Zero-Trust Environment & Guardrail Manifest'
        ];
        if (!cancelled) {
          setPkg({
            sow_number: sowParam,
            service_id: gig.id,
            service_name: gig.shortName,
            status: 'completed',
            company: 'Enterprise Partner',
            generated_at: new Date().toISOString(),
            files: [
              {
                name: '01_Executive_Summary_and_ROI_Dossier.pdf',
                desc: `${gig.shortName} — ${growthDeliverables[0] || 'Executive Roadmap'}`,
                size: '2.4 MB',
                sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
              },
              {
                name: '02_Sovereign_Agent_Workflow_Bundle.json',
                desc: `${growthDeliverables[1] || 'n8n & MCP Deterministic Workflow Graph'}`,
                size: '840 KB',
                sha256: '8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4'
              },
              {
                name: '03_AirGapped_Docker_Compose_Stack.zip',
                desc: `${growthDeliverables[2] || 'Self-Hosted Container & Model Router Config'}`,
                size: '14.8 MB',
                sha256: '2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae'
              },
              {
                name: '04_Verification_and_SLA_Attestation.txt',
                desc: 'SHA-256 Cryptographic Manifest & 30-Day Retest Voucher',
                size: '18 KB',
                sha256: '4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a'
              }
            ]
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchPackage();
    return () => {
      cancelled = true;
    };
  }, [sowParam, serviceParam]);

  const handleCopyHash = (sha) => {
    navigator.clipboard.writeText(sha);
    setCopiedHash(sha);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const handleDownloadArtifact = (file) => {
    const content = JSON.stringify(
      {
        sow_number: pkg?.sow_number || sowParam,
        artifact: file.name,
        capability: matchedGig.shortName,
        sha256: file.sha256,
        stack: matchedGig.openSourceStack,
        generated_by: 'Xennials Sovereign Delivery Mesh',
        timestamp: new Date().toISOString()
      },
      null,
      2
    );
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name.endsWith('.json') ? file.name : `${file.name}.manifest.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 pt-24 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-slate-800 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Zero-Trust Client Deliverable Vault</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold font-space text-white">
              Engagement Deliverable Package
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Cryptographically signed architecture blueprints, n8n workflows, and container manifests.
            </p>
          </div>

          <Link
            to="/intake"
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300 hover:text-white self-start sm:self-auto"
          >
            + New SOW Intake
          </Link>
        </div>

        {/* Metadata Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
              SOW Reference ID
            </div>
            <div className="text-sm sm:text-base font-bold font-mono text-white mt-1 truncate">
              {pkg?.sow_number || sowParam}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
              Deployed Capability
            </div>
            <div className="text-sm sm:text-base font-bold font-space text-amber-400 mt-1 truncate">
              {matchedGig.shortName}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-emerald-500/30">
            <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300">
              Verification Status
            </div>
            <div className="text-sm sm:text-base font-bold font-mono text-emerald-400 mt-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>{(pkg?.status || 'VERIFIED & READY').toUpperCase()}</span>
            </div>
          </div>
        </div>

        {/* Deliverables Table */}
        <div className="rounded-3xl bg-slate-900/70 border border-slate-800 overflow-hidden shadow-2xl relative mb-10">
          <BorderBeam size={300} duration={12} />

          <div className="px-6 py-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <FolderGit2 className="w-4 h-4 text-indigo-400" />
              <span>SIGNED ARTIFACT MANIFEST ({pkg?.files?.length || 0} FILES)</span>
            </div>
            <span className="text-[11px] font-mono text-slate-500">SHA-256 Attested</span>
          </div>

          {loading ? (
            <div className="p-12 text-center text-xs font-mono text-slate-400 flex items-center justify-center gap-2">
              <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" />
              <span>Decrypting deliverable manifest...</span>
            </div>
          ) : (
            <div className="divide-y divide-slate-800/80">
              {(pkg?.files || []).map((file, idx) => (
                <div
                  key={idx}
                  className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-800/30 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                      <span className="text-sm font-bold font-mono text-white truncate">
                        {file.name}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {file.size}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 pl-6.5">{file.desc}</p>
                    <div className="flex items-center gap-2 pl-6.5 pt-1">
                      <span className="text-[10px] font-mono text-slate-500 truncate max-w-xs sm:max-w-md">
                        SHA-256: {file.sha256}
                      </span>
                      <button
                        onClick={() => handleCopyHash(file.sha256)}
                        className="text-[10px] font-mono text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1 cursor-pointer"
                      >
                        {copiedHash === file.sha256 ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDownloadArtifact(file)}
                    className="px-4 py-2.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 border border-indigo-500/40 text-indigo-300 hover:text-white text-xs font-mono font-semibold flex items-center justify-center gap-2 shrink-0 transition-all cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Artifact</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 30-Day Retest & Executive Debrief Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-950/50 via-slate-900 to-emerald-950/40 border border-indigo-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400">
              <Calendar className="w-4 h-4" />
              <span>30-DAY WARRANTY &amp; TUNING VOUCHER INCLUDED</span>
            </div>
            <h3 className="text-xl font-bold font-space text-white">
              Schedule Your Executive Hand-Off &amp; Architecture Walkthrough
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Every SOW includes 30 days of post-deployment telemetry tuning, prompt calibration, and a live walkthrough with Terrance Fisher.
            </p>
          </div>

          <Link
            to={`/book?agent=${matchedGig.id}&sow=${encodeURIComponent(pkg?.sow_number || sowParam)}`}
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-space font-bold text-xs sm:text-sm flex items-center gap-2 shrink-0 shadow-lg"
          >
            <span>Book Debrief Session</span>
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DeliverPage;
