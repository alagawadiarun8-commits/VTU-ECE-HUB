import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  ImagePlus,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { SUBJECTS } from '../data/subjectsMeta';
import type {
  DiagramSpec,
  ExamQuestion,
  MCQItem,
  ModuleData,
  StudyResource,
  TopicNote,
  VerificationStatus,
} from '../types/curriculum';
import { useAuth } from '../context/AuthContext';
import { PDFProcessor } from '../components/PDFProcessor';
import { OriginalPDFViewer } from '../components/OriginalPDFViewer';
import { NotebookPage } from '../components/NotebookPage';

const VERIFICATION_STATUSES: VerificationStatus[] = [
  'Original PDF verified',
  'Text extraction verified',
  'Mathematical content verified',
  'Diagram extraction verified',
  'Ready to publish',
  'Verification required',
];

export function AdminNotesManager() {
  const { token } = useAuth();
  const [selectedCode, setSelectedCode] = useState('BEC502');
  const [selectedModNum, setSelectedModNum] = useState(1);
  const [moduleData, setModuleData] = useState<ModuleData | null>(null);
  const [activeTab, setActiveTab] = useState<
    'pdf-verify' | 'notes' | 'diagrams' | 'resources' | 'assessments'
  >('pdf-verify');
  const [previewSide, setPreviewSide] = useState<'none' | 'split'>('none');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Add Topic State
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicSummary, setNewTopicSummary] = useState('');
  const [newTopicBody, setNewTopicBody] = useState('');

  // Upload Diagram State
  const [diagTitle, setDiagTitle] = useState('');
  const [diagCaption, setDiagCaption] = useState('');
  const [diagFile, setDiagFile] = useState<File | null>(null);
  const [replaceDiagramId, setReplaceDiagramId] = useState<string>('');

  // Upload PDF / External Resource State
  const [resTitle, setResTitle] = useState('');
  const [resDesc, setResDesc] = useState('');
  const [resAttr, setResAttr] = useState('Faculty Upload · VTU ECE HUB');
  const [resUrl, setResUrl] = useState('');
  const [resKind, setResKind] = useState<StudyResource['kind']>('Authorized PDF');
  const [pdfFile, setPdfFile] = useState<File | null>(null);

  // Add MCQ State
  const [mcqQuestion, setMcqQuestion] = useState('');
  const [mcqOpts, setMcqOpts] = useState<[string, string, string, string]>(['', '', '', '']);
  const [mcqCorrect, setMcqCorrect] = useState(0);
  const [mcqExplain, setMcqExplain] = useState('');

  // Add Exam Question State
  const [examMarks, setExamMarks] = useState<2 | 5 | 10>(5);
  const [examQText, setExamQText] = useState('');
  const [examOutline, setExamOutline] = useState('');

  const selectedSubject = SUBJECTS.find((s) => s.code === selectedCode) || SUBJECTS[0];

  useEffect(() => {
    if (selectedModNum > selectedSubject.totalUnits) {
      setSelectedModNum(1);
    }
  }, [selectedSubject, selectedModNum]);

  useEffect(() => {
    if (!token) return;
    setErrorMsg(null);
    setStatusMsg(null);
    fetch(`/api/admin/subjects/${encodeURIComponent(selectedCode)}/modules/${selectedModNum}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed to load module'))))
      .then((data) => setModuleData(data.module))
      .catch((err) => setErrorMsg(err instanceof Error ? err.message : 'Unable to load module.'));
  }, [selectedCode, selectedModNum, token]);

  const persistModule = async (updated: ModuleData, message: string) => {
    if (!token) return;
    setSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const res = await fetch(
        `/api/admin/subjects/${encodeURIComponent(updated.subjectCode)}/modules/${updated.moduleNumber}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updated),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');
      setModuleData(data.module);
      setStatusMsg(message);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  const uploadFileToServer = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'File upload failed');
    return data.url as string;
  };

  const handleAddTopic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!moduleData || !newTopicTitle.trim() || !newTopicBody.trim()) return;
    const nextTopic: TopicNote = {
      id: `${moduleData.subjectCode.toLowerCase()}-m${moduleData.moduleNumber}-t${Date.now()}`,
      number: `${moduleData.moduleNumber}.${moduleData.topics.length + 1}`,
      title: newTopicTitle.trim(),
      summary: newTopicSummary.trim() || newTopicTitle.trim(),
      explanation: newTopicBody
        .split('\n\n')
        .map((p) => p.trim())
        .filter(Boolean),
      definitions: [],
      terminology: [],
      applications: ['Updated via Admin Content Manager'],
      examTips: ['Review topic definitions and diagrams carefully.'],
    };
    await persistModule(
      { ...moduleData, topics: [...moduleData.topics, nextTopic] },
      'New topic note added and published.'
    );
    setNewTopicTitle('');
    setNewTopicSummary('');
    setNewTopicBody('');
  };

  const handleUploadDiagram = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!moduleData || !diagFile || !diagTitle.trim()) return;
    try {
      setSaving(true);
      const imageUrl = await uploadFileToServer(diagFile);
      if (replaceDiagramId) {
        const updatedDiags = moduleData.diagrams.map((d) =>
          d.id === replaceDiagramId
            ? {
                ...d,
                title: diagTitle.trim(),
                caption: diagCaption.trim() || d.caption,
                kind: 'image' as const,
                imageUrl,
                attribution: 'Admin Uploaded Diagram · VTU ECE HUB',
              }
            : d
        );
        await persistModule({ ...moduleData, diagrams: updatedDiags }, 'Diagram replaced successfully.');
      } else {
        const newDiag: DiagramSpec = {
          id: `diag-${Date.now()}`,
          topicId: moduleData.topics[0]?.id || '',
          title: diagTitle.trim(),
          type: 'System Architecture',
          caption: diagCaption.trim() || diagTitle.trim(),
          labels: ['Admin Uploaded Figure'],
          kind: 'image',
          imageUrl,
          attribution: 'Admin Uploaded Diagram · VTU ECE HUB',
        };
        await persistModule(
          { ...moduleData, diagrams: [...moduleData.diagrams, newDiag] },
          'New diagram image uploaded and attached.'
        );
      }
      setDiagTitle('');
      setDiagCaption('');
      setDiagFile(null);
      setReplaceDiagramId('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Diagram upload failed.');
      setSaving(false);
    }
  };

  const handleAddResource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!moduleData || !resTitle.trim()) return;
    try {
      setSaving(true);
      let finalUrl = resUrl.trim();
      let uploadedFlag = false;
      if (pdfFile) {
        finalUrl = await uploadFileToServer(pdfFile);
        uploadedFlag = true;
      }
      if (!finalUrl) {
        throw new Error('Provide either a PDF file upload or a valid resource URL.');
      }
      const newRes: StudyResource = {
        id: `res-${Date.now()}`,
        title: resTitle.trim(),
        kind: resKind,
        description: resDesc.trim() || 'Authorized study material added by faculty administrator.',
        url: finalUrl,
        attribution: resAttr.trim() || 'VTU ECE HUB',
        isUploadedFile: uploadedFlag,
      };
      await persistModule(
        { ...moduleData, resources: [...moduleData.resources, newRes] },
        'Study material resource published.'
      );
      setResTitle('');
      setResDesc('');
      setResUrl('');
      setPdfFile(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to add resource.');
      setSaving(false);
    }
  };

  const handleAddMcq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!moduleData || !mcqQuestion.trim() || mcqOpts.some((o) => !o.trim())) return;
    const item: MCQItem = {
      id: `mcq-${Date.now()}`,
      question: mcqQuestion.trim(),
      options: [mcqOpts[0].trim(), mcqOpts[1].trim(), mcqOpts[2].trim(), mcqOpts[3].trim()],
      correctIndex: mcqCorrect,
      explanation: mcqExplain.trim() || 'Verified by subject administrator.',
    };
    await persistModule({ ...moduleData, mcqs: [...moduleData.mcqs, item] }, 'MCQ added to module quiz.');
    setMcqQuestion('');
    setMcqOpts(['', '', '', '']);
    setMcqExplain('');
  };

  const handleAddExamQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!moduleData || !examQText.trim()) return;
    const item: ExamQuestion = {
      id: `eq-${Date.now()}`,
      marks: examMarks,
      type: examMarks === 2 ? 'Short Answer' : examMarks === 5 ? 'Diagram-Based' : 'Long Essay',
      question: examQText.trim(),
      answerOutline: examOutline
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    await persistModule(
      { ...moduleData, examQuestions: [...moduleData.examQuestions, item] },
      'Examination question added.'
    );
    setExamQText('');
    setExamOutline('');
  };

  return (
    <div className="space-y-6">
      {/* Subject & Module Selector */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
            Select Subject (All 8 Subjects)
          </label>
          <select
            value={selectedCode}
            onChange={(e) => setSelectedCode(e.target.value)}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
          >
            {SUBJECTS.map((s) => (
              <option key={s.code} value={s.code}>
                {s.code} – {s.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
            Select {selectedSubject.unitLabel}
          </label>
          <select
            value={selectedModNum}
            onChange={(e) => setSelectedModNum(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
          >
            {Array.from({ length: selectedSubject.totalUnits }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {selectedSubject.unitLabel} {n}
              </option>
            ))}
          </select>
        </div>
      </div>

      {statusMsg && (
        <div className="rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-sm text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-sm text-rose-900 dark:text-rose-200">
          {errorMsg}
        </div>
      )}

      {/* Workspace Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
          {(
            [
              { id: 'pdf-verify', label: 'PDF Processor & Verification' },
              { id: 'notes', label: 'Notes & Topics' },
              { id: 'diagrams', label: 'Diagrams & Images' },
              { id: 'resources', label: 'PDFs & Links' },
              { id: 'assessments', label: 'MCQs & Exam Qs' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {moduleData && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPreviewSide((p) => (p === 'split' ? 'none' : 'split'))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Eye className="w-3.5 h-3.5 text-blue-700 dark:text-cyan-400" />
              {previewSide === 'split' ? 'Hide Split Preview' : 'Preview PDF vs Handwritten'}
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={() =>
                void persistModule(
                  { ...moduleData, published: moduleData.published === false },
                  moduleData.published === false
                    ? 'Module published for students.'
                    : 'Module unpublished (students see pending update message).'
                )
              }
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white ${
                moduleData.published === false
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-amber-600 hover:bg-amber-700'
              }`}
            >
              {moduleData.published === false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {moduleData.published === false ? 'Publish Module' : 'Unpublish Module'}
            </button>
          </div>
        )}
      </div>

      {/* Side-by-Side Original PDF vs Handwritten Conversion Preview */}
      {moduleData && previewSide === 'split' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Original Source PDF Preview
            </p>
            <OriginalPDFViewer subject={selectedSubject} moduleData={moduleData} />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Handwritten Notebook Conversion Preview (Page 1)
            </p>
            <NotebookPage
              pageNumber={1}
              totalPages={moduleData.verbatimPages?.length || moduleData.topics.length || 1}
              subjectCode={moduleData.subjectCode}
              unitTitle={moduleData.title}
              isBookmarked={false}
              onToggleBookmark={() => {}}
            >
              {moduleData.verbatimPages && moduleData.verbatimPages.length > 0 ? (
                <div className="space-y-1.5">
                  {moduleData.verbatimPages[0].lines.map((l, idx) => (
                    <p key={idx} className="font-handwriting text-lg ink-blue leading-[32px]">
                      {l.text}
                    </p>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="font-handwriting text-xl font-bold ink-red">
                    {moduleData.topics[0]?.title || moduleData.title}
                  </p>
                  {(moduleData.topics[0]?.explanation || [moduleData.introduction]).map((p, idx) => (
                    <p key={idx} className="font-handwriting text-lg ink-blue leading-[32px]">
                      {p}
                    </p>
                  ))}
                </div>
              )}
            </NotebookPage>
          </div>
        </div>
      )}

      {moduleData && token && activeTab === 'pdf-verify' && (
        <div className="space-y-6">
          <PDFProcessor
            moduleData={moduleData}
            token={token}
            onProcessed={async (fields) => {
              await persistModule(
                { ...moduleData, ...fields },
                'Original PDF processed verbatim and saved for handwritten notebook rendering.'
              );
            }}
          />

          {/* Verification Status & Verbatim Line Corrector */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              Content Verification Status &amp; Source Audit
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Verification Status
                </label>
                <select
                  value={moduleData.verificationStatus || 'Ready to publish'}
                  onChange={(e) =>
                    setModuleData({
                      ...moduleData,
                      verificationStatus: e.target.value as VerificationStatus,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                >
                  {VERIFICATION_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  VTUGO / Source URL
                </label>
                <input
                  type="url"
                  value={moduleData.sourcePdfUrl || moduleData.vtugoUrl}
                  onChange={(e) => setModuleData({ ...moduleData, sourcePdfUrl: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
            </div>

            {moduleData.verbatimPages && moduleData.verbatimPages.length > 0 && (
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Correct Extraction Errors Against Source ({moduleData.verbatimPages.length} PDF Pages)
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      void persistModule(
                        {
                          ...moduleData,
                          originalPdfStoragePath: '',
                          originalPdfFileName: '',
                          verbatimPages: [],
                          pageCount: undefined,
                          verificationStatus: 'Verification required',
                        },
                        'Processed PDF cleared from module.'
                      )
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove Stored PDF
                  </button>
                </div>

                {moduleData.verbatimPages.map((vp, pIdx) => (
                  <div key={vp.pageNumber} className="space-y-1">
                    <label className="block text-xs font-mono-code font-semibold text-blue-700 dark:text-cyan-400">
                      PDF Page {vp.pageNumber} ({vp.extractionMethod})
                    </label>
                    <textarea
                      rows={4}
                      value={vp.rawText}
                      onChange={(e) => {
                        const val = e.target.value;
                        const updatedPages = (moduleData.verbatimPages || []).map((p, idx) =>
                          idx === pIdx
                            ? {
                                ...p,
                                rawText: val,
                                lines: val.split('\n').map((t) => ({ text: t, kind: 'normal' as const })),
                              }
                            : p
                        );
                        setModuleData({ ...moduleData, verbatimPages: updatedPages });
                      }}
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 font-mono-code text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              disabled={saving}
              onClick={() => void persistModule(moduleData, 'Verification status and extracted text saved.')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold"
            >
              <Save className="w-3.5 h-3.5" />
              Save Verification &amp; Source Metadata
            </button>
          </div>
        </div>
      )}

      {moduleData && activeTab === 'notes' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Edit {moduleData.unitLabel} Overview
            </h3>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Title
              </label>
              <input
                type="text"
                value={moduleData.title}
                onChange={(e) => setModuleData({ ...moduleData, title: e.target.value })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Introduction
              </label>
              <textarea
                rows={3}
                value={moduleData.introduction}
                onChange={(e) => setModuleData({ ...moduleData, introduction: e.target.value })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
              />
            </div>
            <button
              type="button"
              disabled={saving}
              onClick={() => void persistModule(moduleData, 'Module overview saved.')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold"
            >
              <Save className="w-3.5 h-3.5" />
              Save Overview Changes
            </button>
          </div>

          <form
            onSubmit={handleAddTopic}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Add New Topic Note</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Topic Title"
                value={newTopicTitle}
                onChange={(e) => setNewTopicTitle(e.target.value)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
              />
              <input
                type="text"
                placeholder="Brief Topic Summary"
                value={newTopicSummary}
                onChange={(e) => setNewTopicSummary(e.target.value)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
              />
            </div>
            <textarea
              rows={4}
              required
              placeholder="Detailed explanation (separate paragraphs with blank lines)..."
              value={newTopicBody}
              onChange={(e) => setNewTopicBody(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold"
            >
              <Plus className="w-3.5 h-3.5" />
              Append Topic to Module
            </button>
          </form>
        </div>
      )}

      {moduleData && activeTab === 'diagrams' && (
        <div className="space-y-6">
          <form
            onSubmit={handleUploadDiagram}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Upload or Replace Diagram Image (PNG / JPG / WEBP)
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Target (Add New or Replace Existing)
                </label>
                <select
                  value={replaceDiagramId}
                  onChange={(e) => setReplaceDiagramId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                >
                  <option value="">+ Add as New Diagram</option>
                  {moduleData.diagrams.map((d) => (
                    <option key={d.id} value={d.id}>
                      Replace: {d.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Diagram Title
                </label>
                <input
                  type="text"
                  required
                  value={diagTitle}
                  onChange={(e) => setDiagTitle(e.target.value)}
                  placeholder="e.g. 16-QAM Constellation & Mapper"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <input
              type="text"
              value={diagCaption}
              onChange={(e) => setDiagCaption(e.target.value)}
              placeholder="Descriptive figure caption..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />

            <input
              type="file"
              required
              accept=".png,.jpg,.jpeg,.webp"
              onChange={(e) => setDiagFile(e.target.files?.[0] || null)}
              className="block w-full text-xs text-slate-600 dark:text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-700 file:text-white hover:file:bg-blue-800"
            />

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              {replaceDiagramId ? 'Replace Diagram' : 'Upload Diagram'}
            </button>
          </form>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Current Diagrams ({moduleData.diagrams.length})
            </h4>
            {moduleData.diagrams.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between gap-4 p-3 rounded-lg border border-slate-200 dark:border-slate-800"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{d.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{d.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    void persistModule(
                      {
                        ...moduleData,
                        diagrams: moduleData.diagrams.filter((item) => item.id !== d.id),
                      },
                      'Diagram removed.'
                    )
                  }
                  className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  aria-label="Delete diagram"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {moduleData && activeTab === 'resources' && (
        <div className="space-y-6">
          <form
            onSubmit={handleAddResource}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Upload Authorized PDF or Add External Link
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Resource Title"
                value={resTitle}
                onChange={(e) => setResTitle(e.target.value)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
              />
              <select
                value={resKind}
                onChange={(e) => setResKind(e.target.value as StudyResource['kind'])}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
              >
                <option value="Authorized PDF">Authorized PDF</option>
                <option value="Reference Book">Reference Book</option>
                <option value="Video Lecture">Video Lecture</option>
                <option value="Previous Year Paper">Previous Year Paper</option>
                <option value="External Link">External Link</option>
              </select>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="url"
                placeholder="External URL (https://...) — optional if uploading PDF"
                value={resUrl}
                onChange={(e) => setResUrl(e.target.value)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
              />
              <input
                type="text"
                placeholder="Attribution (e.g., vtugo.in / Department)"
                value={resAttr}
                onChange={(e) => setResAttr(e.target.value)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
              />
            </div>
            <input
              type="text"
              placeholder="Short description..."
              value={resDesc}
              onChange={(e) => setResDesc(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
              className="block w-full text-xs text-slate-600 dark:text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-700 file:text-white hover:file:bg-blue-800"
            />
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold"
            >
              <Upload className="w-3.5 h-3.5" />
              Publish Resource
            </button>
          </form>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Published Resources ({moduleData.resources.length})
            </h4>
            {moduleData.resources.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between gap-4 p-3 rounded-lg border border-slate-200 dark:border-slate-800"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{r.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {r.kind} · {r.url}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    void persistModule(
                      {
                        ...moduleData,
                        resources: moduleData.resources.filter((item) => item.id !== r.id),
                      },
                      'Resource deleted.'
                    )
                  }
                  className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 shrink-0"
                  aria-label="Delete resource"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {moduleData && activeTab === 'assessments' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <form
            onSubmit={handleAddMcq}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Add Module MCQ</h3>
            <input
              type="text"
              required
              placeholder="MCQ Question"
              value={mcqQuestion}
              onChange={(e) => setMcqQuestion(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
            {mcqOpts.map((opt, idx) => (
              <input
                key={idx}
                type="text"
                required
                placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                value={opt}
                onChange={(e) => {
                  const next: [string, string, string, string] = [...mcqOpts] as [
                    string,
                    string,
                    string,
                    string,
                  ];
                  next[idx] = e.target.value;
                  setMcqOpts(next);
                }}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
              />
            ))}
            <select
              value={mcqCorrect}
              onChange={(e) => setMcqCorrect(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
            >
              <option value={0}>Correct Answer: Option A</option>
              <option value={1}>Correct Answer: Option B</option>
              <option value={2}>Correct Answer: Option C</option>
              <option value={3}>Correct Answer: Option D</option>
            </select>
            <input
              type="text"
              placeholder="Answer Explanation"
              value={mcqExplain}
              onChange={(e) => setMcqExplain(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold"
            >
              <Plus className="w-3.5 h-3.5" />
              Add MCQ
            </button>
          </form>

          <form
            onSubmit={handleAddExamQuestion}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Add Exam Question
            </h3>
            <select
              value={examMarks}
              onChange={(e) => setExamMarks(Number(e.target.value) as 2 | 5 | 10)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
            >
              <option value={2}>2 Marks Question</option>
              <option value={5}>5 Marks Question</option>
              <option value={10}>10 Marks Question</option>
            </select>
            <textarea
              rows={3}
              required
              placeholder="Examination question prompt..."
              value={examQText}
              onChange={(e) => setExamQText(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
            <textarea
              rows={3}
              placeholder="Answer outline (one bullet point per line)..."
              value={examOutline}
              onChange={(e) => setExamOutline(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Exam Question
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
