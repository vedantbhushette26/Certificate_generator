'use client';

import React from 'react';
import { Certificate } from '@/types/certificate';

interface CertificateCanvasProps {
  cert: Certificate;
  qrCodeUrl?: string; // Client-generated QR code base64
  innerRef?: React.RefObject<HTMLDivElement | null>; // Ref to capture for PNG
}

interface WebTemplateStyle {
  containerClass: string;
  borderClass: string;
  titleFont: string;
  bodyFont: string;
  primaryColor: string;
  secondaryColor: string;
  titleText: string;
}

const getTemplateWebStyle = (templateId: string): WebTemplateStyle => {
  switch (templateId) {
    case 'achievement':
      return {
        containerClass: 'bg-[#FAFAFA]',
        borderClass: 'border-[1.8cqw] border-[#002B49]',
        titleFont: 'font-["Cinzel"]',
        bodyFont: 'font-["Playfair_Display"]',
        primaryColor: '#002B49',
        secondaryColor: '#D4AF37',
        titleText: 'CERTIFICATE OF ACHIEVEMENT',
      };
    case 'appreciation':
      return {
        containerClass: 'bg-[#FAF7F2]',
        borderClass: 'border-[0.6cqw] border-[#722F37] outline outline-[0.2cqw] outline-offset-[-0.8cqw] outline-[#C5A059]',
        titleFont: 'font-["Great_Vibes"]',
        bodyFont: 'font-["Playfair_Display"]',
        primaryColor: '#722F37',
        secondaryColor: '#C5A059',
        titleText: 'Certificate of Appreciation',
      };
    case 'participation':
      return {
        containerClass: 'bg-[#F7FAFC]',
        borderClass: 'border-[1cqw] border-[#008080]',
        titleFont: 'font-["Montserrat"] font-bold',
        bodyFont: 'font-["Montserrat"]',
        primaryColor: '#008080',
        secondaryColor: '#4A5568',
        titleText: 'CERTIFICATE OF PARTICIPATION',
      };
    case 'excellence':
      return {
        containerClass: 'bg-[#FCFAFF]',
        borderClass: 'border-[1.5cqw] border-[#4A154B]',
        titleFont: 'font-["Cinzel"] font-bold',
        bodyFont: 'font-["Montserrat"]',
        primaryColor: '#4A154B',
        secondaryColor: '#D4AF37',
        titleText: 'CERTIFICATE OF EXCELLENCE',
      };
    case 'merit':
      return {
        containerClass: 'bg-[#FCFDFE]',
        borderClass: 'border-[1cqw] border-[#1A5F7A] outline outline-[0.1cqw] outline-offset-[-0.6cqw] outline-[#F0B85C]',
        titleFont: 'font-["Playfair_Display"] font-bold',
        bodyFont: 'font-["Playfair_Display"]',
        primaryColor: '#1A5F7A',
        secondaryColor: '#F0B85C',
        titleText: 'CERTIFICATE OF MERIT',
      };
    case 'training':
      return {
        containerClass: 'bg-white',
        borderClass: 'border-l-[2.5cqw] border-l-[#2D3748] border-y-[0.5cqw] border-y-[#718096] border-r-[0.5cqw] border-r-[#718096]',
        titleFont: 'font-["Montserrat"] font-bold',
        bodyFont: 'font-["Montserrat"]',
        primaryColor: '#2D3748',
        secondaryColor: '#718096',
        titleText: 'CERTIFICATE OF COMPLETION',
      };
    case 'workshop':
      return {
        containerClass: 'bg-[#FFFDF9]',
        borderClass: 'border-[0.8cqw] border-[#DD5B00]',
        titleFont: 'font-["Montserrat"] font-bold',
        bodyFont: 'font-["Montserrat"]',
        primaryColor: '#DD5B00',
        secondaryColor: '#2A9D99',
        titleText: 'WORKSHOP PARTICIPATION CERTIFICATE',
      };
    case 'internship':
      return {
        containerClass: 'bg-[#F8FAFC]',
        borderClass: 'border-t-[2cqw] border-t-[#2B6CB0] border-b-[1cqw] border-b-[#4A5568] border-x-[0.6cqw] border-x-[#4A5568]',
        titleFont: 'font-["Montserrat"] font-bold',
        bodyFont: 'font-["Montserrat"]',
        primaryColor: '#2B6CB0',
        secondaryColor: '#4A5568',
        titleText: 'CERTIFICATE OF INTERNSHIP',
      };
    case 'volunteer':
      return {
        containerClass: 'bg-[#F0F9F4]',
        borderClass: 'border-[1.2cqw] border-[#2F855A] outline outline-[0.2cqw] outline-offset-[-0.6cqw] outline-[#ED64A6]',
        titleFont: 'font-["Playfair_Display"] font-bold',
        bodyFont: 'font-["Montserrat"]',
        primaryColor: '#2F855A',
        secondaryColor: '#ED64A6',
        titleText: 'CERTIFICATE OF VOLUNTEER SERVICE',
      };
    case 'organizer':
    default:
      return {
        containerClass: 'bg-[#FAF5FF]',
        borderClass: 'border-[1.2cqw] border-transparent outline outline-[0.8cqw] outline-[#6B46C1]',
        titleFont: 'font-["Montserrat"] font-bold',
        bodyFont: 'font-["Montserrat"]',
        primaryColor: '#6B46C1',
        secondaryColor: '#D53F8C',
        titleText: 'EVENT ORGANIZER CERTIFICATE',
      };
  }
};

export default function CertificateCanvas({ cert, qrCodeUrl, innerRef }: CertificateCanvasProps) {
  const style = getTemplateWebStyle(cert.templateId);
  const formattedDate = cert.date 
    ? new Date(cert.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : '';

  return (
    <div className="w-full flex justify-center">
      {/* 
        A4 Aspect Ratio Box.
        We establish a container context here for relative measurements.
      */}
      <div
        ref={innerRef}
        className={`w-full max-w-[800px] aspect-[1.414/1] relative select-none shadow-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden ${style.containerClass}`}
        style={{ containerType: 'inline-size' }}
      >
        <div className={`w-full h-full p-[3cqw] flex flex-col justify-between relative ${style.borderClass}`}>
          
          {/* Template-specific corner decorations */}
          {(cert.templateId === 'achievement' || cert.templateId === 'excellence') && (
            <>
              <div className="absolute top-[0.8cqw] left-[0.8cqw] w-[4cqw] h-[4cqw] border-t-[0.3cqw] border-l-[0.3cqw]" style={{ borderColor: style.secondaryColor }} />
              <div className="absolute top-[0.8cqw] right-[0.8cqw] w-[4cqw] h-[4cqw] border-t-[0.3cqw] border-r-[0.3cqw]" style={{ borderColor: style.secondaryColor }} />
              <div className="absolute bottom-[0.8cqw] left-[0.8cqw] w-[4cqw] h-[4cqw] border-b-[0.3cqw] border-l-[0.3cqw]" style={{ borderColor: style.secondaryColor }} />
              <div className="absolute bottom-[0.8cqw] right-[0.8cqw] w-[4cqw] h-[4cqw] border-b-[0.3cqw] border-r-[0.3cqw]" style={{ borderColor: style.secondaryColor }} />
            </>
          )}

          {/* Appreciation top accent */}
          {cert.templateId === 'appreciation' && (
            <div 
              className="absolute top-[1.5cqw] left-1/2 -translate-x-1/2 text-[2.5cqw]" 
              style={{ color: style.secondaryColor, fontFamily: 'Great Vibes' }}
            >
              ❧  ❦  ❧
            </div>
          )}

          {/* Dynamic shapes for participation template */}
          {cert.templateId === 'participation' && (
            <>
              <div className="absolute top-0 left-0 w-0 h-0 border-t-[6cqw] border-t-[#008080] border-r-[6cqw] border-r-transparent opacity-20" />
              <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[6cqw] border-b-[#008080] border-l-[6cqw] border-l-transparent opacity-20" />
            </>
          )}

          {/* Header Area */}
          <div className="flex items-center justify-center gap-[1.5cqw] mt-[1cqw]">
            {cert.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={cert.logo} alt="Org Logo" className="h-[6cqw] w-auto object-contain" />
            ) : (
              <div className="h-[6cqw] w-[6cqw] rounded-full border border-dashed border-neutral-300 dark:border-neutral-700 flex items-center justify-center text-[0.8cqw] text-neutral-400">
                Logo
              </div>
            )}
            <span 
              className="font-semibold tracking-[0.2cqw] text-[1.4cqw] uppercase"
              style={{ color: style.primaryColor }}
            >
              {cert.organizationName || 'Issuing Organization'}
            </span>
          </div>

          {/* Certificate Main Text Panel */}
          <div className="flex flex-col items-center justify-center flex-1 my-[2cqw]">
            <h2 
              className={`text-center font-bold tracking-[0.1cqw] ${style.titleFont}`}
              style={{ 
                color: style.primaryColor, 
                fontSize: cert.templateId === 'appreciation' ? '6.5cqw' : '4cqw' 
              }}
            >
              {style.titleText}
            </h2>
            <span 
              className={`text-[#718096] tracking-[0.2cqw] uppercase my-[1cqw] font-semibold text-[1.1cqw] ${style.bodyFont}`}
            >
              This certificate is proudly presented to
            </span>
            
            <h1 
              className={`text-center font-bold my-[0.5cqw] min-w-[35cqw] ${
                cert.templateId === 'appreciation' ? 'font-["Great_Vibes"] text-[6.5cqw]' : `${style.titleFont} text-[4.5cqw]`
              }`}
              style={{ 
                color: cert.templateId === 'achievement' || cert.templateId === 'excellence' ? style.secondaryColor : style.primaryColor,
                borderBottom: cert.templateId === 'training' || cert.templateId === 'internship' ? `0.2cqw solid ${style.primaryColor}` : 'none',
                paddingBottom: '0.4cqw'
              }}
            >
              {cert.recipientName || 'Recipient Name'}
            </h1>
            
            {cert.templateId !== 'training' && cert.templateId !== 'internship' && (
              <div className="w-[25cqw] h-[0.15cqw] my-[1cqw]" style={{ backgroundColor: style.secondaryColor }} />
            )}

            {/* Rank/Position Badge */}
            {cert.rank && (
              <div 
                className="px-[1.5cqw] py-[0.4cqw] rounded-[0.5cqw] my-[0.5cqw] inline-block font-bold text-[1cqw] uppercase"
                style={{ 
                  backgroundColor: style.secondaryColor, 
                  color: cert.templateId === 'achievement' || cert.templateId === 'excellence' ? '#000000' : '#FFFFFF' 
                }}
              >
                {cert.rank}
              </div>
            )}

            <p 
              className={`text-[#4A5568] dark:text-neutral-400 text-center leading-[1.6] max-w-[70cqw] text-[1.4cqw] mt-[1.5cqw] ${style.bodyFont}`}
            >
              {cert.description || (
                <>
                  For outstanding dedication and active participation in the <span className="font-semibold" style={{ color: style.primaryColor }}>{cert.eventName || '[Event Name]'}</span> organized by {cert.organizationName || '[Organization Name]'}. Your achievements and contribution represent high standards of excellence.
                </>
              )}
            </p>
          </div>

          {/* Footer Area with Signatures and QR Code */}
          <div className="flex justify-between items-end px-[3cqw] mb-[1.2cqw]">
            {/* Issued Date */}
            <div className="flex flex-col items-center w-[22cqw]">
              <span className="text-neutral-800 dark:text-neutral-200 font-semibold text-[1.4cqw] mb-[0.8cqw]">
                {formattedDate || 'Date Issued'}
              </span>
              <div className="w-full h-[0.1cqw] bg-[#CBD5E0] dark:bg-neutral-800 mb-[0.6cqw]" />
              <span className="text-[#718096] text-[1.1cqw] uppercase tracking-[0.1cqw]">Date Issued</span>
            </div>

            {/* QR Code Verification */}
            <div className="flex flex-col items-center justify-center">
              {qrCodeUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={qrCodeUrl} alt="Verification QR" className="h-[7.5cqw] w-[7.5cqw] p-[0.3cqw] bg-white border border-neutral-100 rounded" />
              ) : (
                <div className="h-[7.5cqw] w-[7.5cqw] bg-white/50 border border-dashed border-neutral-300 dark:border-neutral-700 flex items-center justify-center text-[0.7cqw] text-neutral-400">
                  QR Code
                </div>
              )}
              <span className="text-[#A0AEC0] text-[0.7cqw] tracking-[0.1cqw] mt-[0.5cqw] uppercase">Scan to Verify</span>
            </div>

            {/* Signature Area */}
            <div className="flex flex-col items-center w-[22cqw]">
              {cert.signature ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={cert.signature} alt="Signature" className="h-[5cqw] w-auto object-contain mb-[0.4cqw]" />
              ) : (
                <div className="h-[5cqw] flex items-center justify-center text-[0.8cqw] text-neutral-400 italic">
                  Signature
                </div>
              )}
              <div className="w-full h-[0.1cqw] bg-[#CBD5E0] dark:bg-neutral-800 mb-[0.6cqw]" />
              <span className="text-neutral-800 dark:text-neutral-200 font-bold text-[1.2cqw] tracking-[0.05cqw]">
                {cert.authorityName || 'Authorized Person'}
              </span>
              <span className="text-[#718096] text-[0.9cqw] uppercase tracking-[0.1cqw] mt-[0.2cqw]">Authorized Signatory</span>
            </div>
          </div>

          {/* Absolute bottom: Certificate ID */}
          {cert.id && (
            <div className="absolute bottom-[0.8cqw] left-0 right-0 flex justify-center">
              <span className="text-[#A0AEC0] text-[0.9cqw] tracking-[0.15cqw]">
                CERTIFICATE ID: {cert.id}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
