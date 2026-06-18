'use client';

import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, Upload, Brush, Save, X } from 'lucide-react';
import { Certificate, UploadAsset } from '@/types/certificate';

interface CertificateFormProps {
  initialData?: Certificate | null;
  savedLogos: UploadAsset[];
  savedSignatures: UploadAsset[];
  onUploadLogo: (name: string, base64: string) => UploadAsset;
  onUploadSignature: (name: string, base64: string) => UploadAsset;
  onChange: (data: Certificate) => void;
  onSave: (data: Certificate) => Promise<void>;
  onCancel: () => void;
}

const TEMPLATES = [
  { id: 'achievement', name: 'Achievement' },
  { id: 'appreciation', name: 'Appreciation' },
  { id: 'participation', name: 'Participation' },
  { id: 'excellence', name: 'Excellence' },
  { id: 'merit', name: 'Merit' },
  { id: 'training', name: 'Training Completion' },
  { id: 'workshop', name: 'Workshop Participation' },
  { id: 'internship', name: 'Internship Completion' },
  { id: 'volunteer', name: 'Volunteer Service' },
  { id: 'organizer', name: 'Event Organizer' },
];

function generateCertificateId() {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `CERT-${year}-${rand}`;
}

export default function CertificateForm({
  initialData,
  savedLogos,
  savedSignatures,
  onUploadLogo,
  onUploadSignature,
  onChange,
  onSave,
  onCancel
}: CertificateFormProps) {
  // Setup local certificate form state
  const [formData, setFormData] = useState<Certificate>({
    id: initialData?.id || generateCertificateId(),
    templateId: initialData?.templateId || 'achievement',
    recipientName: initialData?.recipientName || '',
    eventName: initialData?.eventName || '',
    organizationName: initialData?.organizationName || '',
    date: initialData?.date || new Date().toISOString().split('T')[0],
    rank: initialData?.rank || '',
    description: initialData?.description || '',
    authorityName: initialData?.authorityName || '',
    logo: initialData?.logo || savedLogos[0]?.base64 || '',
    signature: initialData?.signature || savedSignatures[0]?.base64 || '',
    createdAt: initialData?.createdAt || new Date().toISOString(),
  });

  const [isDrawingSig, setIsDrawingSig] = useState(false);
  const [isUploading, setIsUploading] = useState<{ logo: boolean; signature: boolean }>({ logo: false, signature: false });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Drawing Canvas references
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawing = useRef(false);

  // Sync state changes back to parent for preview
  useEffect(() => {
    onChange(formData);
  }, [formData, onChange]);

  const generateId = () => {
    const id = generateCertificateId();
    setFormData(prev => ({ ...prev, id }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const nextData = { ...prev, [name]: value };
      
      // Auto-generate standard description if empty or matching default pattern
      if (name === 'eventName' || name === 'recipientName' || name === 'organizationName' || name === 'templateId') {
        const defaultDesc = `For outstanding dedication and active participation in the ${nextData.eventName || '[Event Name]'} organized by ${nextData.organizationName || '[Organization Name]'}. Your achievements and contribution represent high standards of excellence.`;
        
        // Only override if description was previously empty or matches a placeholder pattern
        if (!nextData.description || nextData.description.startsWith('For outstanding dedication')) {
          nextData.description = defaultDesc;
        }
      }
      return nextData;
    });
  };

  // Preset quick selectors
  const handleLogoSelect = (base64: string) => {
    setFormData(prev => ({ ...prev, logo: base64 }));
  };

  const handleSignatureSelect = (base64: string) => {
    setFormData(prev => ({ ...prev, signature: base64 }));
  };

  // Base64 file reader helper
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'signature') => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(prev => ({ ...prev, [type]: true }));
    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      if (type === 'logo') {
        const asset = onUploadLogo(file.name, base64);
        setFormData(prev => ({ ...prev, logo: asset.base64 }));
      } else {
        const asset = onUploadSignature(file.name, base64);
        setFormData(prev => ({ ...prev, signature: asset.base64 }));
      }
      setIsUploading(prev => ({ ...prev, [type]: false }));
    };
    reader.readAsDataURL(file);
  };

  // Drawing pad implementation
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    isDrawing.current = true;
    const rect = canvas.getBoundingClientRect();
    let x, y;
    
    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    e.preventDefault();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let x, y;

    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    ctx.lineTo(x, y);
    ctx.strokeStyle = '#0f172a'; // dark navy / black ink
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  };

  const stopDrawing = () => {
    isDrawing.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const saveDrawnSignature = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Verify if canvas is empty
    const blank = document.createElement('canvas');
    blank.width = canvas.width;
    blank.height = canvas.height;
    if (canvas.toDataURL() === blank.toDataURL()) {
      alert('Please draw a signature before applying.');
      return;
    }

    const dataUrl = canvas.toDataURL('image/png');
    setIsUploading(prev => ({ ...prev, signature: true }));
    const asset = onUploadSignature(`drawn-sig-${Date.now()}.png`, dataUrl);
    setFormData(prev => ({ ...prev, signature: asset.base64 }));
    setIsDrawingSig(false);
    setIsUploading(prev => ({ ...prev, signature: false }));
  };

  // Form submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    const errors: Record<string, string> = {};
    if (!formData.recipientName.trim()) errors.recipientName = 'Recipient name is required';
    if (!formData.eventName.trim()) errors.eventName = 'Event name is required';
    if (!formData.organizationName.trim()) errors.organizationName = 'Organization name is required';
    if (!formData.authorityName.trim()) errors.authorityName = 'Authorized signatory name is required';
    if (!formData.logo) errors.logo = 'Organization logo is required';
    if (!formData.signature) errors.signature = 'Signatory signature is required';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    await onSave(formData);
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-sm text-neutral-800 dark:text-neutral-200">
      
      {/* Template Selection */}
      <div className="flex flex-col gap-2">
        <label htmlFor="templateId" className="font-semibold text-neutral-700 dark:text-neutral-300">Certificate Design Template</label>
        <select
          id="templateId"
          name="templateId"
          value={formData.templateId}
          onChange={handleInputChange}
          className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded px-3 py-2 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-[#0075de]"
        >
          {TEMPLATES.map(t => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
      </div>

      {/* Recipient Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="recipientName" className="font-semibold text-neutral-700 dark:text-neutral-300">Recipient Name *</label>
          <input
            type="text"
            id="recipientName"
            name="recipientName"
            value={formData.recipientName}
            onChange={handleInputChange}
            placeholder="John Doe"
            className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#0075de]"
          />
          {formErrors.recipientName && <span className="text-red-500 text-xs">{formErrors.recipientName}</span>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="rank" className="font-semibold text-neutral-700 dark:text-neutral-300">Rank / Position <span className="text-xs text-neutral-400 font-normal">(optional)</span></label>
          <input
            type="text"
            id="rank"
            name="rank"
            value={formData.rank}
            onChange={handleInputChange}
            placeholder="1st Place, Outstanding Intern"
            className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#0075de]"
          />
        </div>
      </div>

      {/* Event and Org Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="eventName" className="font-semibold text-neutral-700 dark:text-neutral-300">Event / Competition Name *</label>
          <input
            type="text"
            id="eventName"
            name="eventName"
            value={formData.eventName}
            onChange={handleInputChange}
            placeholder="Hackathon 2026"
            className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#0075de]"
          />
          {formErrors.eventName && <span className="text-red-500 text-xs">{formErrors.eventName}</span>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="organizationName" className="font-semibold text-neutral-700 dark:text-neutral-300">College / Organization Name *</label>
          <input
            type="text"
            id="organizationName"
            name="organizationName"
            value={formData.organizationName}
            onChange={handleInputChange}
            placeholder="Global Academy of Design"
            className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#0075de]"
          />
          {formErrors.organizationName && <span className="text-red-500 text-xs">{formErrors.organizationName}</span>}
        </div>
      </div>

      {/* Date and ID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="date" className="font-semibold text-neutral-700 dark:text-neutral-300">Issue Date *</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
            className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#0075de]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <label htmlFor="id" className="font-semibold text-neutral-700 dark:text-neutral-300">Certificate ID <span className="text-xs text-neutral-400 font-normal">(optional)</span></label>
            <button
              type="button"
              onClick={generateId}
              className="text-xs text-[#0075de] hover:underline flex items-center gap-1 font-medium"
            >
              <RefreshCw size={10} /> Auto-Generate
            </button>
          </div>
          <input
            type="text"
            id="id"
            name="id"
            value={formData.id}
            onChange={handleInputChange}
            placeholder="CERT-2026-X83DF"
            className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#0075de]"
          />
        </div>
      </div>

      {/* Description / Reason */}
      <div className="flex flex-col gap-2">
        <label htmlFor="description" className="font-semibold text-neutral-700 dark:text-neutral-300 font-sans">Description / Reason *</label>
        <textarea
          id="description"
          name="description"
          rows={3}
          value={formData.description}
          onChange={handleInputChange}
          placeholder="For successfully completing the workshop..."
          className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#0075de] leading-relaxed"
        />
        <p className="text-xs text-neutral-400 dark:text-neutral-500 italic">This content renders at the center of the certificate.</p>
      </div>

      {/* Signatory Details */}
      <div className="flex flex-col gap-2">
        <label htmlFor="authorityName" className="font-semibold text-neutral-700 dark:text-neutral-300">Signatory Authority Name *</label>
        <input
          type="text"
          id="authorityName"
          name="authorityName"
          value={formData.authorityName}
          onChange={handleInputChange}
          placeholder="Dr. Sarah Jenkins, Director"
          className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#0075de]"
        />
        {formErrors.authorityName && <span className="text-red-500 text-xs">{formErrors.authorityName}</span>}
      </div>

      {/* Logo Manager */}
      <div className="flex flex-col gap-2 border border-neutral-100 dark:border-neutral-800/80 rounded p-4 bg-neutral-50/50 dark:bg-neutral-950/20">
        <span className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Organization Logo *</span>
        <div className="flex flex-wrap gap-2 mb-3">
          {savedLogos.map(logo => (
            <button
              key={logo.id}
              type="button"
              onClick={() => handleLogoSelect(logo.base64)}
              className={`px-3 py-2 rounded text-xs border text-left flex items-center gap-2 max-w-[150px] truncate transition-all ${
                formData.logo === logo.base64
                  ? 'border-[#0075de] bg-[#0075de]/5 dark:bg-[#0075de]/10 text-[#0075de] font-semibold shadow-sm'
                  : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 text-neutral-600 dark:text-neutral-400'
              }`}
            >
              <span className="truncate">{logo.name}</span>
            </button>
          ))}
        </div>
        
        {/* Upload Logo Zone */}
        <div className="flex items-center gap-3">
          <label className="flex items-center justify-center gap-2 border border-dashed border-neutral-300 dark:border-neutral-700 rounded px-4 py-2 bg-white dark:bg-neutral-900 text-xs font-semibold cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800/50 text-neutral-600 dark:text-neutral-300 select-none">
            <Upload size={14} />
            Upload Custom Logo
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileUpload(e, 'logo')}
              disabled={isUploading.logo}
            />
          </label>
          {isUploading.logo && <span className="text-xs text-neutral-400 animate-pulse">Uploading...</span>}
        </div>
        {formErrors.logo && <span className="text-red-500 text-xs mt-1">{formErrors.logo}</span>}
      </div>

      {/* Signature Manager */}
      <div className="flex flex-col gap-2 border border-neutral-100 dark:border-neutral-800/80 rounded p-4 bg-neutral-50/50 dark:bg-neutral-950/20">
        <span className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Authorized Signature *</span>
        <div className="flex flex-wrap gap-2 mb-3">
          {savedSignatures.map(sig => (
            <button
              key={sig.id}
              type="button"
              onClick={() => handleSignatureSelect(sig.base64)}
              className={`px-3 py-2 rounded text-xs border text-left flex items-center gap-2 max-w-[180px] truncate transition-all ${
                formData.signature === sig.base64
                  ? 'border-[#0075de] bg-[#0075de]/5 dark:bg-[#0075de]/10 text-[#0075de] font-semibold shadow-sm'
                  : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 text-neutral-600 dark:text-neutral-400'
              }`}
            >
              <span className="truncate">{sig.name}</span>
            </button>
          ))}
        </div>

        {/* Action controls for Custom Signature */}
        <div className="flex items-center gap-3">
          <label className="flex items-center justify-center gap-2 border border-dashed border-neutral-300 dark:border-neutral-700 rounded px-4 py-2 bg-white dark:bg-neutral-900 text-xs font-semibold cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800/50 text-neutral-600 dark:text-neutral-300 select-none">
            <Upload size={14} />
            Upload Custom Image
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileUpload(e, 'signature')}
              disabled={isUploading.signature}
            />
          </label>

          <button
            type="button"
            onClick={() => setIsDrawingSig(true)}
            className="flex items-center justify-center gap-2 border border-dashed border-neutral-300 dark:border-neutral-700 rounded px-4 py-2 bg-white dark:bg-neutral-900 text-xs font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-800/50 text-neutral-600 dark:text-neutral-300 select-none"
          >
            <Brush size={14} />
            Draw Signature Pad
          </button>
          
          {isUploading.signature && <span className="text-xs text-neutral-400 animate-pulse">Processing...</span>}
        </div>
        {formErrors.signature && <span className="text-red-500 text-xs mt-1">{formErrors.signature}</span>}
      </div>

      {/* Signature Draw Modal dialog */}
      {isDrawingSig && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-5 w-full max-w-md shadow-2xl flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-base text-neutral-900 dark:text-zinc-50 flex items-center gap-2">
                <Brush size={18} className="text-[#0075de]" /> Draw Signature
              </h3>
              <button 
                type="button" 
                onClick={() => setIsDrawingSig(false)} 
                className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
              >
                <X size={18} />
              </button>
            </div>
            
            <p className="text-xs text-neutral-500 leading-normal">
              Use your mouse cursor, trackpad, or finger screen controls to draw inside the box below.
            </p>

            <div className="border border-neutral-200 dark:border-neutral-700 bg-white rounded overflow-hidden relative">
              <canvas
                ref={canvasRef}
                width={400}
                height={160}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                className="w-full block bg-white cursor-crosshair h-40"
              />
            </div>

            <div className="flex justify-between gap-3 text-xs">
              <button
                type="button"
                onClick={clearCanvas}
                className="px-4 py-2 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold"
              >
                Clear Draw Pad
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsDrawingSig(false)}
                  className="px-4 py-2 rounded border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={saveDrawnSignature}
                  className="px-4 py-2 rounded bg-[#0075de] hover:bg-[#005bab] text-white font-semibold"
                >
                  Apply Signature
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Save / Cancel buttons */}
      <div className="flex gap-3 justify-end pt-4 border-t border-neutral-150 dark:border-neutral-800/80">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all select-none"
        >
          Cancel & Close
        </button>
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-5 py-2.5 rounded-full bg-[#0075de] text-white font-semibold flex items-center gap-2 hover:bg-[#005bab] disabled:opacity-50 transition-all shadow-sm select-none"
        >
          <Save size={16} />
          {isSubmitting ? 'Saving...' : 'Save to History'}
        </button>
      </div>
    </form>
  );
}
