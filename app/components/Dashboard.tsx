'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, Award, History, Image as ImageIcon, Trash2, 
  Copy, Download, ChevronLeft, ExternalLink, FileImage, 
  Sparkles, Check, AlertCircle 
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { pdf } from '@react-pdf/renderer';

import {
  Certificate,
  UploadAsset,
  DEFAULT_LOGOS,
  DEFAULT_SIGNATURES,
} from '@/types/certificate';
import CertificateCanvas from './CertificateCanvas';
import CertificateForm from './CertificateForm';
import { CertificatePDF } from './CertificatePDF';
import ThemeToggle from './ThemeToggle';

const STORAGE_KEY = 'certify.local.data.v1';

function createCertificateId() {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `CERT-${year}-${rand}`;
}

function getInitialWorkspaceState() {
  if (typeof window === 'undefined') {
    return {
      certificates: [] as Certificate[],
      logos: DEFAULT_LOGOS,
      signatures: DEFAULT_SIGNATURES,
    };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        certificates: [] as Certificate[],
        logos: DEFAULT_LOGOS,
        signatures: DEFAULT_SIGNATURES,
      };
    }

    const parsed = JSON.parse(raw) as {
      certificates?: Certificate[];
      logos?: UploadAsset[];
      signatures?: UploadAsset[];
    };

    return {
      certificates: Array.isArray(parsed.certificates) ? parsed.certificates : [],
      logos: [
        ...DEFAULT_LOGOS,
        ...((parsed.logos ?? []).filter((asset) => !asset.id.startsWith('preset-'))),
      ],
      signatures: [
        ...DEFAULT_SIGNATURES,
        ...((parsed.signatures ?? []).filter((asset) => !asset.id.startsWith('preset-'))),
      ],
    };
  } catch (error) {
    console.error('Failed to load local workspace data.', error);
    return {
      certificates: [] as Certificate[],
      logos: DEFAULT_LOGOS,
      signatures: DEFAULT_SIGNATURES,
    };
  }
}

const TEMPLATES = [
  { id: 'achievement', name: 'Achievement Certificate', badge: 'Classic', desc: 'Elegant navy blue border with gold accents. Ideal for contests, milestones, and high honors.', category: 'academic' },
  { id: 'appreciation', name: 'Appreciation Certificate', badge: 'Elegant', desc: 'Warm cream canvas with ornate burgundy double borders and script text. Ideal for recognition.', category: 'creative' },
  { id: 'participation', name: 'Participation Certificate', badge: 'Modern', desc: 'Geometric teal-cyan theme with crisp layout structure. Perfect for summits, contests, and meets.', category: 'modern' },
  { id: 'excellence', name: 'Excellence Certificate', badge: 'Premium', desc: 'Royal purple frame accented with sparkling details and golden crests. Designed for top performers.', category: 'academic' },
  { id: 'merit', name: 'Merit Certificate', badge: 'Academic', desc: 'Traditional forest green borders with elegant dual lines. Perfect for university and school honors.', category: 'academic' },
  { id: 'training', name: 'Training Completion', badge: 'Corporate', desc: 'Slate grey side-accent band, professional signature columns, structured layout. Ideal for training courses.', category: 'corporate' },
  { id: 'workshop', name: 'Workshop Certificate', badge: 'Creative', desc: 'Playful orange-yellow stripes, modern display fonts, sunny aesthetic. Perfect for design classes and seminars.', category: 'creative' },
  { id: 'internship', name: 'Internship Completion', badge: 'Corporate', desc: 'Minimalist steel blue top band, clean text block alignment. Perfect for professional internships.', category: 'corporate' },
  { id: 'volunteer', name: 'Volunteer Certificate', badge: 'Friendly', desc: 'Delicate mint-green body, pink accents, floral themes. Perfect for NGO, charity, and social services.', category: 'creative' },
  { id: 'organizer', name: 'Event Organizer', badge: 'Vibrant', desc: 'Neon violet and magenta borders, futuristic display geometry. Perfect for event coordinators.', category: 'modern' }
];

export default function Dashboard() {
  // Application tabs and queries
  const [activeTab, setActiveTab] = useState<'gallery' | 'history' | 'assets'>('gallery');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [certificates, setCertificates] = useState<Certificate[]>(() => getInitialWorkspaceState().certificates);
  const [logos, setLogos] = useState<UploadAsset[]>(() => getInitialWorkspaceState().logos);
  const [signatures, setSignatures] = useState<UploadAsset[]>(() => getInitialWorkspaceState().signatures);
  
  // Editor mode state
  const [editingCert, setEditingCert] = useState<Certificate | null>(null);
  const [previewCert, setPreviewCert] = useState<Certificate | null>(null);
  
  // Status notification alert
  const [alert, setAlert] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const [isExporting, setIsExporting] = useState<{ pdf: boolean; png: boolean }>({ pdf: false, png: false });
  
  const canvasRef = useRef<HTMLDivElement | null>(null);

  // Auto-dismiss alert notification
  useEffect(() => {
    if (alert) {
      const timer = setTimeout(() => setAlert(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [alert]);

  useEffect(() => {
    const persistable = {
      certificates,
      logos: logos.filter((asset) => !asset.id.startsWith('preset-')),
      signatures: signatures.filter((asset) => !asset.id.startsWith('preset-')),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
    } catch (error) {
      console.error('Failed to persist local workspace data.', error);
    }
  }, [certificates, logos, signatures]);

  const previewVerifyUrl =
    typeof window !== 'undefined' && previewCert?.id
      ? `${window.location.origin}/verify/${previewCert.id}`
      : '';
  const qrCodeUrl = previewVerifyUrl
    ? `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(previewVerifyUrl)}`
    : '';

  // Editor triggers
  const handleSelectTemplate = (templateId: string) => {
    const freshCert: Certificate = {
      id: createCertificateId(),
      templateId,
      recipientName: '',
      eventName: '',
      organizationName: '',
      date: new Date().toISOString().split('T')[0],
      rank: '',
      description: '',
      authorityName: '',
      logo: logos[0]?.base64 || '',
      signature: signatures[0]?.base64 || '',
      createdAt: new Date().toISOString(),
    };
    
    // Auto-generate standard default text for selected template
    freshCert.description = `For outstanding dedication and active participation in the [Event Name] organized by [Organization Name]. Your achievements and contribution represent high standards of excellence.`;
    
    setEditingCert(freshCert);
    setPreviewCert(freshCert);
  };

  const handleEditExisting = (cert: Certificate) => {
    setEditingCert(cert);
    setPreviewCert(cert);
  };

  const handleDuplicate = async (cert: Certificate) => {
    const duplicated: Certificate = {
      ...cert,
      id: createCertificateId(),
      createdAt: new Date().toISOString()
    };
    
    setEditingCert(duplicated);
    setPreviewCert(duplicated);
    setAlert({ type: 'success', message: 'Certificate duplicated! Opening editor.' });
  };

  const handleDeleteCert = (id: string) => {
    if (confirm('Are you sure you want to delete this certificate from history?')) {
      setCertificates((previous) => previous.filter((cert) => cert.id !== id));
      setAlert({ type: 'success', message: 'Certificate deleted successfully' });
    }
  };

  const handleDeleteAsset = (type: 'logo' | 'signature', id: string) => {
    if (id.startsWith('preset-')) {
      setAlert({ type: 'error', message: 'Cannot delete default system presets' });
      return;
    }

    if (confirm(`Delete this uploaded ${type}?`)) {
      if (type === 'logo') {
        setLogos((previous) => previous.filter((asset) => asset.id !== id));
      } else {
        setSignatures((previous) => previous.filter((asset) => asset.id !== id));
      }

      setAlert({ type: 'success', message: `${type} asset deleted successfully` });
    }
  };

  // Document saving
  const handleSaveCertificate = async (certData: Certificate) => {
    setCertificates((previous) => {
      const index = previous.findIndex((cert) => cert.id === certData.id);
      if (index >= 0) {
        const next = [...previous];
        next[index] = {
          ...certData,
          createdAt: previous[index].createdAt,
        };
        return next;
      }

      return [...previous, certData];
    });

    setAlert({ type: 'success', message: 'Certificate saved to history successfully!' });
    setEditingCert(null);
    setPreviewCert(null);
    setActiveTab('history');
  };

  const handleUploadLogo = (name: string, base64: string): UploadAsset => {
    const asset = { id: `logo-${Date.now()}`, name, base64 };
    setLogos((previous) => [asset, ...previous.filter((item) => item.id !== asset.id)]);
    return asset;
  };

  const handleUploadSignature = (name: string, base64: string): UploadAsset => {
    const asset = { id: `sig-${Date.now()}`, name, base64 };
    setSignatures((previous) => [asset, ...previous.filter((item) => item.id !== asset.id)]);
    return asset;
  };

  // PDF Export Generation
  const handleDownloadPDF = async () => {
    if (!previewCert) return;
    setIsExporting(prev => ({ ...prev, pdf: true }));
    try {
      const doc = <CertificatePDF cert={previewCert} qrCodeUrl={qrCodeUrl} />;
      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      const filename = `${previewCert.recipientName.trim().replace(/\s+/g, '_') || 'certificate'}_${previewCert.id}.pdf`;
      
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
      setAlert({ type: 'success', message: 'PDF downloaded successfully!' });
    } catch (error) {
      console.error('PDF export failed:', error);
      setAlert({ type: 'error', message: 'Failed to generate PDF. Make sure all assets are fully loaded.' });
    } finally {
      setIsExporting(prev => ({ ...prev, pdf: false }));
    }
  };

  // PNG Export Capture
  const handleDownloadPNG = async () => {
    if (!previewCert || !canvasRef.current) return;
    setIsExporting(prev => ({ ...prev, png: true }));
    try {
      // Small timeout to allow images to paint
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const dataUrl = await toPng(canvasRef.current, { 
        cacheBust: true, 
        pixelRatio: 2.5, // 2.5x retina-scaling for high quality
        backgroundColor: '#ffffff'
      });
      const filename = `${previewCert.recipientName.trim().replace(/\s+/g, '_') || 'certificate'}_${previewCert.id}.png`;
      
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = filename;
      link.click();
      setAlert({ type: 'success', message: 'PNG downloaded successfully!' });
    } catch (error) {
      console.error('PNG export failed:', error);
      setAlert({ type: 'error', message: 'Failed to capture image. Check if images are hosted correctly.' });
    } finally {
      setIsExporting(prev => ({ ...prev, png: false }));
    }
  };

  // Filter templates / history
  const filteredTemplates = TEMPLATES.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.badge.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredHistory = certificates.filter(c => 
    c.recipientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.eventName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.organizationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 w-full max-w-[1280px] mx-auto px-4 md:px-8 py-8 flex flex-col gap-6">
      
      {/* Alert Banner */}
      {alert && (
        <div className={`fixed bottom-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-md shadow-lg border text-sm animate-fade-in ${
          alert.type === 'success' 
            ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-400' 
            : 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900 text-red-800 dark:text-red-400'
        }`}>
          {alert.type === 'success' ? <Check size={16} /> : <AlertCircle size={16} />}
          <span>{alert.message}</span>
        </div>
      )}

      {/* Editor Screen Overlay */}
      {editingCert && previewCert ? (
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800/80 pb-4">
            <button 
              onClick={() => { setEditingCert(null); setPreviewCert(null); }}
              className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 font-semibold"
            >
              <ChevronLeft size={16} /> Back to Dashboard
            </button>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <span className="text-xs px-2.5 py-1 bg-neutral-100 dark:bg-neutral-800 rounded font-semibold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                Editing: {TEMPLATES.find(t => t.id === editingCert.templateId)?.name}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Inputs (Left) */}
            <div className="lg:col-span-5 bg-white dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6 shadow-sm">
              <h2 className="text-lg font-bold text-neutral-900 dark:text-zinc-50 mb-4 flex items-center gap-2">
                <Sparkles size={18} className="text-[#0075de]" /> Configure Certificate
              </h2>
              <CertificateForm
                initialData={editingCert}
                savedLogos={logos}
                savedSignatures={signatures}
                onUploadLogo={handleUploadLogo}
                onUploadSignature={handleUploadSignature}
                onChange={(updated) => setPreviewCert(updated)}
                onSave={handleSaveCertificate}
                onCancel={() => { setEditingCert(null); setPreviewCert(null); }}
              />
            </div>

            {/* Live Preview (Right) */}
            <div className="lg:col-span-7 flex flex-col gap-6 sticky top-6">
              <div className="bg-white dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6 shadow-sm">
                <div className="flex flex-wrap justify-between items-center gap-4 border-b border-neutral-100 dark:border-neutral-800/80 pb-4 mb-5">
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-zinc-50 flex items-center gap-2">
                    Live Preview Canvas
                  </h2>
                  
                  {/* Export Buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleDownloadPNG}
                      disabled={isExporting.png}
                      className="px-3 py-1.5 rounded-md border border-neutral-200 dark:border-neutral-800 text-xs font-semibold bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 flex items-center gap-1.5 shadow-sm transition-all disabled:opacity-50 select-none"
                    >
                      <FileImage size={13} />
                      {isExporting.png ? 'Exporting...' : 'Download PNG'}
                    </button>
                    
                    <button
                      onClick={handleDownloadPDF}
                      disabled={isExporting.pdf}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#0075de] text-white hover:bg-[#005bab] flex items-center gap-1.5 shadow-sm transition-all disabled:opacity-50 select-none"
                    >
                      <Download size={13} />
                      {isExporting.pdf ? 'Compiling...' : 'Download PDF'}
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-neutral-50 dark:bg-neutral-950/40 rounded-lg border border-neutral-200/50 dark:border-neutral-800/50 flex justify-center items-center">
                  <CertificateCanvas
                    cert={previewCert}
                    qrCodeUrl={qrCodeUrl}
                    innerRef={canvasRef}
                  />
                </div>
                
                <div className="mt-4 flex gap-2 items-center text-xs text-neutral-400 dark:text-neutral-500 bg-neutral-50 dark:bg-neutral-950/20 p-3 rounded border border-neutral-200/40 dark:border-neutral-800/40">
                  <AlertCircle size={14} className="text-[#0075de]" />
                  <span>The PNG generates from the live HTML canvas. The PDF exports as a vectorized document using crisp font subsets.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Standard Dashboard (View Mode) */
        <div className="flex flex-col gap-6">
          
          {/* Header section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-zinc-50 flex items-center gap-2 font-sans leading-none">
                🏅 Certificate Builder
              </h1>
              <p className="text-neutral-500 text-sm mt-1 leading-relaxed">
                Choose a template, complete details, and export credentials instantly.
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <ThemeToggle />
            </div>
          </div>

          {/* Navigation and search options */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-neutral-100/60 dark:bg-neutral-900/50 p-2 rounded-lg border border-neutral-200/50 dark:border-neutral-800/50">
            <div className="flex gap-1">
              <button
                onClick={() => { setActiveTab('gallery'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-4 py-2 rounded text-xs font-semibold transition-all ${
                  activeTab === 'gallery'
                    ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-zinc-50 shadow-sm border border-neutral-200/50 dark:border-neutral-700/50'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-zinc-50'
                }`}
              >
                <Award size={14} /> Templates Gallery
              </button>
              
              <button
                onClick={() => { setActiveTab('history'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-4 py-2 rounded text-xs font-semibold transition-all ${
                  activeTab === 'history'
                    ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-zinc-50 shadow-sm border border-neutral-200/50 dark:border-neutral-700/50'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-zinc-50'
                }`}
              >
                <History size={14} /> Generated History ({certificates.length})
              </button>

              <button
                onClick={() => { setActiveTab('assets'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-4 py-2 rounded text-xs font-semibold transition-all ${
                  activeTab === 'assets'
                    ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-zinc-50 shadow-sm border border-neutral-200/50 dark:border-neutral-700/50'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-zinc-50'
                }`}
              >
                <ImageIcon size={14} /> Asset Manager
              </button>
            </div>

            {/* Global Search Bar */}
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-600" size={14} />
              <input
                type="text"
                placeholder={
                  activeTab === 'gallery' ? 'Search templates...' : 
                  activeTab === 'history' ? 'Search records...' : 'Search assets...'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#0075de]"
              />
            </div>
          </div>

          {/* TAB CONTENT: GALLERY */}
          {activeTab === 'gallery' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTemplates.length > 0 ? (
                filteredTemplates.map(tpl => (
                  <div 
                    key={tpl.id} 
                    className="group flex flex-col justify-between bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-5 shadow-sm hover:shadow-md hover:border-[#0075de] transition-all"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                          tpl.category === 'academic' ? 'bg-[#0075de]/10 text-[#0075de]' :
                          tpl.category === 'corporate' ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300' :
                          'bg-[#dd5b00]/10 text-[#dd5b00]'
                        }`}>
                          {tpl.badge}
                        </span>
                      </div>
                      
                      <h3 className="text-base font-bold text-neutral-900 dark:text-zinc-50 mb-1 flex items-center justify-between">
                        {tpl.name}
                      </h3>
                      <p className="text-neutral-500 text-xs leading-normal mb-5">
                        {tpl.desc}
                      </p>
                    </div>

                    {/* Button trigger */}
                    <button
                      onClick={() => handleSelectTemplate(tpl.id)}
                      className="w-full py-2 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-[#0075de] hover:bg-[#0075de] hover:text-white rounded text-xs font-semibold transition-all select-none"
                    >
                      Use Template
                    </button>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-12 text-center text-neutral-400">
                  No templates match &ldquo;{searchQuery}&rdquo;
                </div>
              )}
            </div>
          )}

          {/* TAB CONTENT: HISTORY */}
          {activeTab === 'history' && (
            <div className="flex flex-col gap-4">
              {filteredHistory.length > 0 ? (
                <div className="overflow-x-auto border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900/20">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 text-neutral-500 text-xs font-semibold uppercase tracking-wider">
                        <th className="px-5 py-3.5">ID</th>
                        <th className="px-5 py-3.5">Recipient</th>
                        <th className="px-5 py-3.5">Event & Org</th>
                        <th className="px-5 py-3.5">Template</th>
                        <th className="px-5 py-3.5">Date</th>
                        <th className="px-5 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/80 text-xs text-neutral-700 dark:text-neutral-300">
                      {filteredHistory.map(cert => (
                        <tr key={cert.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-900/40">
                          <td className="px-5 py-3.5 font-mono text-[11px] font-semibold text-neutral-900 dark:text-zinc-50">{cert.id}</td>
                          <td className="px-5 py-3.5 font-semibold">{cert.recipientName}</td>
                          <td className="px-5 py-3.5">
                            <span className="font-medium">{cert.eventName}</span>
                            <span className="block text-[10px] text-neutral-400">{cert.organizationName}</span>
                          </td>
                          <td className="px-5 py-3.5 capitalize">{TEMPLATES.find(t => t.id === cert.templateId)?.name || cert.templateId}</td>
                          <td className="px-5 py-3.5 whitespace-nowrap">
                            {cert.date ? new Date(cert.date).toLocaleDateString() : ''}
                          </td>
                          <td className="px-5 py-3.5 text-right whitespace-nowrap">
                            <div className="flex justify-end gap-1">
                              <button
                                onClick={() => handleEditExisting(cert)}
                                className="p-1.5 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 text-[#0075de]"
                                title="Edit Certificate"
                              >
                                Edit
                              </button>
                              
                              <button
                                onClick={() => handleDuplicate(cert)}
                                className="p-1.5 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500 hover:text-neutral-900 dark:hover:text-zinc-50"
                                title="Duplicate"
                              >
                                <Copy size={13} />
                              </button>
                              
                              <a
                                href={`/verify/${cert.id}`}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500 hover:text-neutral-900 dark:hover:text-zinc-50"
                                title="Verify Page (QR)"
                              >
                                <ExternalLink size={13} />
                              </a>
                              
                              <button
                                onClick={() => handleDeleteCert(cert.id)}
                                className="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600"
                                title="Delete"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-16 text-center border border-dashed border-neutral-200 dark:border-neutral-800 rounded-lg text-neutral-400 bg-white dark:bg-neutral-900/10">
                  <History size={32} className="mx-auto text-neutral-300 mb-2" />
                  <p className="text-sm font-semibold text-neutral-600 dark:text-neutral-400">No records found</p>
                  <p className="text-xs text-neutral-400 mt-1">Select a template above to generate your first certificate.</p>
                </div>
              )}
            </div>
          )}

          {/* TAB CONTENT: ASSET MANAGER */}
          {activeTab === 'assets' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Logos Column */}
              <div className="bg-white dark:bg-neutral-900/20 border border-neutral-200 dark:border-neutral-800 rounded-lg p-5 flex flex-col gap-4">
                <h3 className="font-bold text-sm text-neutral-900 dark:text-zinc-50 border-b border-neutral-100 dark:border-neutral-800 pb-2">
                  Uploaded Logos ({logos.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[350px] overflow-y-auto pr-1">
                  {logos.map(logo => (
                    <div 
                      key={logo.id} 
                      className="border border-neutral-100 dark:border-neutral-800 rounded p-3 flex justify-between items-center gap-3 bg-neutral-50/50 dark:bg-neutral-950/10"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={logo.base64} alt={logo.name} className="w-8 h-8 object-contain rounded bg-white p-1 border border-neutral-200/50" />
                        <span className="text-xs font-medium truncate text-neutral-700 dark:text-neutral-300" title={logo.name}>
                          {logo.name}
                        </span>
                      </div>
                      
                      {!logo.id.startsWith('preset-') && (
                        <button
                          onClick={() => handleDeleteAsset('logo', logo.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 p-1.5 rounded transition-all"
                          title="Delete Logo"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Signatures Column */}
              <div className="bg-white dark:bg-neutral-900/20 border border-neutral-200 dark:border-neutral-800 rounded-lg p-5 flex flex-col gap-4">
                <h3 className="font-bold text-sm text-neutral-900 dark:text-zinc-50 border-b border-neutral-100 dark:border-neutral-800 pb-2">
                  Uploaded Signatures ({signatures.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[350px] overflow-y-auto pr-1">
                  {signatures.map(sig => (
                    <div 
                      key={sig.id} 
                      className="border border-neutral-100 dark:border-neutral-800 rounded p-3 flex justify-between items-center gap-3 bg-neutral-50/50 dark:bg-neutral-950/10"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={sig.base64} alt={sig.name} className="w-12 h-6 object-contain rounded bg-white p-0.5 border border-neutral-200/50" />
                        <span className="text-xs font-medium truncate text-neutral-700 dark:text-neutral-300" title={sig.name}>
                          {sig.name}
                        </span>
                      </div>
                      
                      {!sig.id.startsWith('preset-') && (
                        <button
                          onClick={() => handleDeleteAsset('signature', sig.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 p-1.5 rounded transition-all"
                          title="Delete Signature"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>
      )}
    </div>
  );
}
