interface GoogleDriveVideoProps {
  fileId: string;
  title?: string;
}

export function GoogleDriveVideo({ fileId, title }: GoogleDriveVideoProps) {
  // Google Drive embed URL format
  const embedUrl = `https://drive.google.com/file/d/${fileId}/preview`;

  return (
    <div className="w-full h-full">
      <iframe
        src={embedUrl}
        className="w-full h-full rounded-2xl"
        allow="autoplay"
        title={title || 'Vídeo'}
        style={{ border: 'none' }}
      />
    </div>
  );
}

// Função auxiliar para extrair o ID de um link do Google Drive
export function extractDriveFileId(url: string): string | null {
  // Formato: https://drive.google.com/file/d/FILE_ID/view
  const match = url.match(/\/d\/([^/]+)/);
  return match ? match[1] : null;
}
