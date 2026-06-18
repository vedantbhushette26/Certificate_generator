export interface Certificate {
  id: string;
  templateId: string;
  recipientName: string;
  eventName: string;
  organizationName: string;
  date: string;
  rank?: string;
  description: string;
  authorityName: string;
  logo: string;
  signature: string;
  createdAt: string;
}

export interface UploadAsset {
  id: string;
  name: string;
  base64: string;
}

export const DEFAULT_LOGOS: UploadAsset[] = [
  {
    id: "preset-logo-academy",
    name: "Academic Crest (Default)",
    base64:
      "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCI+CiAgPHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9Im5vbmUiLz4KICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMjEzMTgzIiBzdHJva2Utd2lkdGg9IjQiLz4KICA8cG9seWdvbiBwb2ludHM9IjUwLDIwIDgwLDc1IDIwLDc1IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDc1ZGUiIHN0cm9rZS13aWR0aD0iNCIvPgogIDxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjEwIiBmaWxsPSIjMmE5ZDk5Ii8+Cjwvc3ZnPg==",
  },
  {
    id: "preset-logo-tech",
    name: "Tech Starburst (Default)",
    base64:
      "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCI+CiAgPHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9Im5vbmUiLz4KICA8cGF0aCBkPSJNNTAsMTAgTDYwLDQwIEw5MCw1MCBMNjAsNjAgTDUwLDkwIEw0MCw2MCBMMTAsNTAgTDQwLDQwIFoiIGZpbGw9IiMwMDc1ZGUiLz4KICA8cGF0aCBkPSJNNTAsMjUgTDU1LDQ1IEw3NSw1MCBMNTUsNTUgTDUwLDc1IEw0NSw1NSBMMjUsNTAgTDQ1LDQ1IFoiIGZpbGw9IiNmZjY0YzgiLz4KPC9zdmc+",
  },
];

export const DEFAULT_SIGNATURES: UploadAsset[] = [
  {
    id: "preset-sig-jenkins",
    name: "Dr. Sarah Jenkins (Default)",
    base64:
      "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgODAiIHdpZHRoPSIyMDAiIGhlaWdodD0iODAiPgogIDxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iODAiIGZpbGw9Im5vbmUiLz4KICA8cGF0aCBkPSJNMjAsNTAgUTQwLDEwIDYwLDQ1IFQxMDAsMzUgVDE0MCw1NSBUMTgwLDMwIiBmaWxsPSJub25lIiBzdHJva2U9IiMxYzE5MTciIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgPHBhdGggZD0iTTUwLDQ1IEwxNTAsNDUiIGZpbGw9Im5vbmUiLz4KPC9zdmc+",
  },
  {
    id: "preset-sig-chen",
    name: "CEO Robert Chen (Default)",
    base64:
      "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgODAiIHdpZHRoPSIyMDAiIGhlaWdodD0iODAiPgogIDxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iODAiIGZpbGw9Im5vbmUiLz4KICA8cGF0aCBkPSJNMTUsMzUgQzQwLDIwIDUwLDYwIDcwLDMwIEM5MCwxMCAxMTAsNjUgMTMwLDQwIEMxNTAsMjAgMTcwLDU1IDE4NSwyNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMGYxNzJhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+Cjwvc3ZnPg==",
  },
];
