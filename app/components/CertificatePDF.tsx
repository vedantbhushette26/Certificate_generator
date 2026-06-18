/* eslint-disable jsx-a11y/alt-text */
'use client';

import React from 'react';
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import { Certificate } from '@/types/certificate';

// Helper for template-specific configurations using standard PDF core fonts (always available offline)
interface TemplateConfig {
  fontFamilyTitle: string;
  fontFamilyBody: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  borderStyle: Record<string, string | number>;
  titleText: string;
  titleFontSize: number;
}

const getTemplateConfig = (templateId: string): TemplateConfig => {
  switch (templateId) {
    case 'achievement':
      return {
        fontFamilyTitle: 'Times-Bold',
        fontFamilyBody: 'Times-Roman',
        primaryColor: '#002B49', // Navy
        secondaryColor: '#D4AF37', // Gold
        backgroundColor: '#FAFAFA',
        titleFontSize: 28,
        titleText: 'CERTIFICATE OF ACHIEVEMENT',
        borderStyle: {
          border: '12pt solid #002B49',
          margin: 10,
          padding: 20,
        }
      };
    case 'appreciation':
      return {
        fontFamilyTitle: 'Times-Italic',
        fontFamilyBody: 'Times-Roman',
        primaryColor: '#722F37', // Wine Red/Burgundy
        secondaryColor: '#C5A059', // Antique Gold
        backgroundColor: '#FAF7F2', // Warm Cream
        titleFontSize: 44,
        titleText: 'Certificate of Appreciation',
        borderStyle: {
          border: '4pt solid #722F37',
          margin: 15,
          padding: 25,
        }
      };
    case 'participation':
      return {
        fontFamilyTitle: 'Helvetica-Bold',
        fontFamilyBody: 'Helvetica',
        primaryColor: '#008080', // Teal
        secondaryColor: '#4A5568', // Slate Grey
        backgroundColor: '#F7FAFC',
        titleFontSize: 24,
        titleText: 'CERTIFICATE OF PARTICIPATION',
        borderStyle: {
          border: '6pt solid #008080',
          margin: 20,
          padding: 20,
        }
      };
    case 'excellence':
      return {
        fontFamilyTitle: 'Times-Bold',
        fontFamilyBody: 'Helvetica',
        primaryColor: '#4A154B', // Royal Purple
        secondaryColor: '#D4AF37', // Gold
        backgroundColor: '#FCFAFF',
        titleFontSize: 28,
        titleText: 'CERTIFICATE OF EXCELLENCE',
        borderStyle: {
          border: '10pt solid #4A154B',
          margin: 12,
          padding: 22,
        }
      };
    case 'merit':
      return {
        fontFamilyTitle: 'Times-Bold',
        fontFamilyBody: 'Times-Roman',
        primaryColor: '#1A5F7A', // Academic Blue
        secondaryColor: '#F0B85C', // Bright Gold
        backgroundColor: '#FCFDFE',
        titleFontSize: 28,
        titleText: 'CERTIFICATE OF MERIT',
        borderStyle: {
          border: '8pt double #1A5F7A',
          margin: 18,
          padding: 22,
        }
      };
    case 'training':
      return {
        fontFamilyTitle: 'Helvetica-Bold',
        fontFamilyBody: 'Helvetica',
        primaryColor: '#2D3748', // Corporate Dark
        secondaryColor: '#718096', // Corporate Slate
        backgroundColor: '#FFFFFF',
        titleFontSize: 24,
        titleText: 'CERTIFICATE OF COMPLETION',
        borderStyle: {
          borderLeft: '15pt solid #2D3748',
          borderTop: '3pt solid #718096',
          borderBottom: '3pt solid #718096',
          borderRight: '3pt solid #718096',
          margin: 20,
          padding: 25,
        }
      };
    case 'workshop':
      return {
        fontFamilyTitle: 'Helvetica-Bold',
        fontFamilyBody: 'Helvetica',
        primaryColor: '#DD5B00', // Sticker Orange
        secondaryColor: '#2A9D99', // Sticker Teal
        backgroundColor: '#FFFDF9',
        titleFontSize: 24,
        titleText: 'WORKSHOP PARTICIPATION CERTIFICATE',
        borderStyle: {
          border: '5pt solid #DD5B00',
          margin: 15,
          padding: 25,
        }
      };
    case 'internship':
      return {
        fontFamilyTitle: 'Helvetica-Bold',
        fontFamilyBody: 'Helvetica',
        primaryColor: '#2B6CB0', // Steel Blue
        secondaryColor: '#4A5568', // Slate Grey
        backgroundColor: '#F8FAFC',
        titleFontSize: 24,
        titleText: 'CERTIFICATE OF INTERNSHIP',
        borderStyle: {
          borderTop: '12pt solid #2B6CB0',
          borderBottom: '6pt solid #4A5568',
          borderLeft: '4pt solid #4A5568',
          borderRight: '4pt solid #4A5568',
          margin: 18,
          padding: 22,
        }
      };
    case 'volunteer':
      return {
        fontFamilyTitle: 'Times-Bold',
        fontFamilyBody: 'Helvetica',
        primaryColor: '#2F855A', // Forest Green
        secondaryColor: '#ED64A6', // Soft Rose Pink
        backgroundColor: '#F0F9F4', // Light Mint
        titleFontSize: 26,
        titleText: 'CERTIFICATE OF VOLUNTEER SERVICE',
        borderStyle: {
          border: '8pt solid #2F855A',
          margin: 15,
          padding: 25,
        }
      };
    case 'organizer':
    default:
      return {
        fontFamilyTitle: 'Helvetica-Bold',
        fontFamilyBody: 'Helvetica',
        primaryColor: '#6B46C1', // Violet
        secondaryColor: '#D53F8C', // Magenta
        backgroundColor: '#FAF5FF',
        titleFontSize: 24,
        titleText: 'EVENT ORGANIZER CERTIFICATE',
        borderStyle: {
          border: '8pt solid #6B46C1',
          margin: 15,
          padding: 25,
        }
      };
  }
};

interface CertificatePDFProps {
  cert: Certificate;
  qrCodeUrl?: string; // QR code base64 generated client side
}

export const CertificatePDF = ({ cert, qrCodeUrl }: CertificatePDFProps) => {
  const config = getTemplateConfig(cert.templateId);

  // Stylesheet generation based on active template properties
  const styles = StyleSheet.create({
    page: {
      flexDirection: 'column',
      backgroundColor: config.backgroundColor,
      width: '100%',
      height: '100%',
    },
    borderContainer: {
      flex: 1,
      ...config.borderStyle,
      justifyContent: 'space-between',
      position: 'relative',
    },
    // Decorative Corner Details
    goldCornerTL: {
      position: 'absolute',
      top: 5,
      left: 5,
      width: 25,
      height: 25,
      borderTop: `2pt solid ${config.secondaryColor}`,
      borderLeft: `2pt solid ${config.secondaryColor}`,
      display: cert.templateId === 'achievement' || cert.templateId === 'excellence' ? 'flex' : 'none',
    },
    goldCornerTR: {
      position: 'absolute',
      top: 5,
      right: 5,
      width: 25,
      height: 25,
      borderTop: `2pt solid ${config.secondaryColor}`,
      borderRight: `2pt solid ${config.secondaryColor}`,
      display: cert.templateId === 'achievement' || cert.templateId === 'excellence' ? 'flex' : 'none',
    },
    goldCornerBL: {
      position: 'absolute',
      bottom: 5,
      left: 5,
      width: 25,
      height: 25,
      borderBottom: `2pt solid ${config.secondaryColor}`,
      borderLeft: `2pt solid ${config.secondaryColor}`,
      display: cert.templateId === 'achievement' || cert.templateId === 'excellence' ? 'flex' : 'none',
    },
    goldCornerBR: {
      position: 'absolute',
      bottom: 5,
      right: 5,
      width: 25,
      height: 25,
      borderBottom: `2pt solid ${config.secondaryColor}`,
      borderRight: `2pt solid ${config.secondaryColor}`,
      display: cert.templateId === 'achievement' || cert.templateId === 'excellence' ? 'flex' : 'none',
    },
    // Ornate accents for appreciation template
    appreciationAccent: {
      position: 'absolute',
      top: 10,
      left: '50%',
      transform: 'translate(-50%, 0)',
      color: config.secondaryColor,
      fontFamily: 'Times-Italic',
      fontSize: 18,
      display: cert.templateId === 'appreciation' ? 'flex' : 'none',
    },
    // Top Brand Bar
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 15,
      gap: 10,
    },
    logo: {
      width: 45,
      height: 45,
      objectFit: 'contain',
    },
    orgName: {
      fontFamily: 'Helvetica-Bold',
      fontSize: 12,
      color: config.primaryColor,
      textTransform: 'uppercase',
      letterSpacing: 2,
    },
    // Certificate Core Content
    content: {
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
      marginHorizontal: 40,
    },
    certificateTitle: {
      fontFamily: config.fontFamilyTitle,
      fontSize: config.titleFontSize,
      color: config.primaryColor,
      textAlign: 'center',
      marginBottom: 10,
      letterSpacing: cert.templateId === 'appreciation' ? 0 : 2,
    },
    subTitle: {
      fontFamily: config.fontFamilyBody,
      fontSize: 10,
      color: '#718096',
      textTransform: 'uppercase',
      letterSpacing: 3,
      marginBottom: 20,
      textAlign: 'center',
    },
    recipient: {
      fontFamily: cert.templateId === 'appreciation' ? 'Times-Italic' : config.fontFamilyTitle,
      fontSize: cert.templateId === 'appreciation' ? 36 : 28,
      color: cert.templateId === 'achievement' || cert.templateId === 'excellence' ? config.secondaryColor : config.primaryColor,
      textAlign: 'center',
      marginBottom: 5,
      borderBottom: cert.templateId === 'training' || cert.templateId === 'internship' ? `1.5pt solid ${config.primaryColor}` : 'none',
      paddingBottom: 5,
      minWidth: 250,
    },
    recipientLine: {
      width: 180,
      height: 1,
      backgroundColor: config.secondaryColor,
      marginBottom: 15,
      display: cert.templateId !== 'training' && cert.templateId !== 'internship' ? 'flex' : 'none',
    },
    reason: {
      fontFamily: config.fontFamilyBody,
      fontSize: 11,
      color: '#4A5568',
      textAlign: 'center',
      lineHeight: 1.6,
      marginBottom: 15,
      maxWidth: 550,
    },
    eventHighlight: {
      color: config.primaryColor,
    },
    rankBadge: {
      marginTop: -5,
      marginBottom: 15,
      paddingHorizontal: 10,
      paddingVertical: 3,
      backgroundColor: config.secondaryColor,
      borderRadius: 4,
      display: cert.rank ? 'flex' : 'none',
    },
    rankText: {
      fontFamily: 'Helvetica-Bold',
      fontSize: 9,
      color: cert.templateId === 'achievement' || cert.templateId === 'excellence' ? '#000000' : '#FFFFFF',
      textTransform: 'uppercase',
    },
    // Footer / Signing & QR Area
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginHorizontal: 30,
      marginBottom: 20,
    },
    footerColumn: {
      alignItems: 'center',
      width: 160,
    },
    footerLine: {
      width: 140,
      height: 1,
      backgroundColor: '#CBD5E0',
      marginBottom: 5,
    },
    footerText: {
      fontFamily: 'Helvetica',
      fontSize: 8,
      color: '#718096',
      textTransform: 'uppercase',
      letterSpacing: 1,
      textAlign: 'center',
    },
    signatureImage: {
      width: 70,
      height: 30,
      objectFit: 'contain',
      marginBottom: 3,
    },
    qrCodeContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 60,
      height: 60,
    },
    qrCodeImage: {
      width: 50,
      height: 50,
    },
    // Absolute bottom metadata
    metaBottom: {
      position: 'absolute',
      bottom: 6,
      left: 0,
      right: 0,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    certIdText: {
      fontFamily: 'Helvetica',
      fontSize: 7,
      color: '#A0AEC0',
      letterSpacing: 1.5,
    }
  });

  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        <View style={styles.borderContainer}>
          {/* Corner Elements for Achievement & Excellence */}
          <View style={styles.goldCornerTL} />
          <View style={styles.goldCornerTR} />
          <View style={styles.goldCornerBL} />
          <View style={styles.goldCornerBR} />

          {/* Appreciation Accent Details */}
          <Text style={styles.appreciationAccent}>❧  ❦  ❧</Text>

          {/* Header Section */}
          <View style={styles.header}>
            {cert.logo ? <Image src={cert.logo} style={styles.logo} /> : null}
            <Text style={styles.orgName}>{cert.organizationName}</Text>
          </View>

          {/* Body Section */}
          <View style={styles.content}>
            <Text style={styles.certificateTitle}>{config.titleText}</Text>
            <Text style={styles.subTitle}>THIS CERTIFICATE IS PROUDLY PRESENTED TO</Text>
            
            <Text style={styles.recipient}>{cert.recipientName}</Text>
            <View style={styles.recipientLine} />

            {/* Rank display if provided */}
            {cert.rank ? (
              <View style={styles.rankBadge}>
                <Text style={styles.rankText}>{cert.rank}</Text>
              </View>
            ) : null}

            <Text style={styles.reason}>
              {cert.description || `For outstanding dedication and active participation in the ${cert.eventName || 'event'} organized by ${cert.organizationName}. Your achievements and contribution represent high standards of excellence.`}
            </Text>
          </View>

          {/* Footer Section */}
          <View style={styles.footer}>
            {/* Left: Date */}
            <View style={styles.footerColumn}>
              <Text style={{ fontFamily: 'Helvetica', fontSize: 10, marginBottom: 15, color: '#2D3748' }}>
                {cert.date ? new Date(cert.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : ''}
              </Text>
              <View style={styles.footerLine} />
              <Text style={styles.footerText}>Date Issued</Text>
            </View>

            {/* Middle: Verification QR Code */}
            {qrCodeUrl ? (
              <View style={styles.qrCodeContainer}>
                <Image src={qrCodeUrl} style={styles.qrCodeImage} />
                <Text style={{ fontFamily: 'Helvetica', fontSize: 5, color: '#A0AEC0', marginTop: 2 }}>SCAN TO VERIFY</Text>
              </View>
            ) : (
              <View style={styles.qrCodeContainer} />
            )}

            {/* Right: Signature */}
            <View style={styles.footerColumn}>
              {cert.signature ? <Image src={cert.signature} style={styles.signatureImage} /> : null}
              <View style={styles.footerLine} />
              <Text style={[styles.footerText, { fontFamily: 'Helvetica-Bold', color: '#2D3748' }]}>{cert.authorityName}</Text>
              <Text style={[styles.footerText, { fontSize: 6, marginTop: 1 }]}>Authorized Signatory</Text>
            </View>
          </View>

          {/* Absolute bottom: Certificate ID */}
          {cert.id ? (
            <View style={styles.metaBottom}>
              <Text style={styles.certIdText}>CERTIFICATE ID: {cert.id}</Text>
            </View>
          ) : null}
        </View>
      </Page>
    </Document>
  );
};
