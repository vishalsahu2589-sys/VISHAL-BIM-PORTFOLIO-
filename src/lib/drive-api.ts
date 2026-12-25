export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  modifiedTime?: string;
  webViewLink?: string;
  iconLink?: string;
  parents?: string[];
  owners?: Array<{ displayName?: string; emailAddress?: string }>;
}

export interface DriveListResponse {
  files: DriveFile[];
  nextPageToken?: string;
}

export type DriveFilterType = 'all' | 'folders' | 'pdf' | 'cad' | 'images' | 'docs';

export class DriveApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'DriveApiError';
    this.status = status;
  }
}

const DRIVE_API_BASE = 'https://www.googleapis.com/drive/v3';
const DRIVE_UPLOAD_BASE = 'https://www.googleapis.com/upload/drive/v3';

export const FOLDER_MIME = 'application/vnd.google-apps.folder';

export function buildDriveQuery(options: {
  folderId: string;
  search?: string;
  filter?: DriveFilterType;
}): string {
  const parts: string[] = ['trashed = false'];
  const searchTerm = (options.search ?? '').trim();

  if (searchTerm) {
    const escaped = searchTerm.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    parts.push(`name contains '${escaped}'`);
  } else {
    const folder = (options.folderId || 'root').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    parts.push(`'${folder}' in parents`);
  }

  switch (options.filter) {
    case 'folders':
      parts.push(`mimeType = '${FOLDER_MIME}'`);
      break;
    case 'pdf':
      parts.push(`(mimeType = 'application/pdf' or name contains '.pdf')`);
      break;
    case 'cad':
      parts.push(
        `(name contains '.dwg' or name contains '.dxf' or name contains '.rvt' or name contains '.rfa' or name contains '.ifc' or name contains '.nwd' or name contains '.nwc' or name contains '.db1' or name contains '.rcp' or name contains '.rcs')`
      );
      break;
    case 'images':
      parts.push(`mimeType contains 'image/'`);
      break;
    case 'docs':
      parts.push(
        `(mimeType contains 'google-apps.document' or mimeType contains 'google-apps.spreadsheet' or mimeType contains 'google-apps.presentation' or mimeType contains 'officedocument' or mimeType = 'text/plain')`
      );
      break;
    default:
      break;
  }

  return parts.join(' and ');
}

export function formatFileSize(bytesStr?: string): string {
  if (!bytesStr) return '—';
  const bytes = Number(bytesStr);
  if (!Number.isFinite(bytes) || bytes < 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function formatDriveDate(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

export function classifyDriveFile(file: Pick<DriveFile, 'name' | 'mimeType'>): string {
  const mime = file.mimeType || '';
  const lower = (file.name || '').toLowerCase();
  if (mime === FOLDER_MIME) return 'Folder';
  if (mime === 'application/pdf' || lower.endsWith('.pdf')) return 'PDF';
  if (lower.endsWith('.rvt') || lower.endsWith('.rfa')) return 'Revit';
  if (lower.endsWith('.dwg') || lower.endsWith('.dxf')) return 'AutoCAD';
  if (lower.endsWith('.ifc') || lower.endsWith('.nwd') || lower.endsWith('.nwc')) return 'BIM';
  if (lower.endsWith('.rcp') || lower.endsWith('.rcs')) return 'ReCap';
  if (lower.endsWith('.db1') || lower.endsWith('.tekla')) return 'Tekla';
  if (mime.startsWith('image/')) return 'Image';
  if (mime === 'application/vnd.google-apps.document') return 'Google Doc';
  if (mime === 'application/vnd.google-apps.spreadsheet') return 'Google Sheet';
  if (mime === 'application/vnd.google-apps.presentation') return 'Google Slides';
  return 'File';
}

async function parseErrorResponse(res: Response): Promise<DriveApiError> {
  let message = `Google Drive request failed (${res.status}).`;
  try {
    const body = await res.json();
    if (body?.error?.message) {
      message = body.error.message;
    }
  } catch {
    // Keep fallback message.
  }
  return new DriveApiError(message, res.status);
}

export async function listDriveFiles(
  accessToken: string,
  options: {
    folderId: string;
    search?: string;
    filter?: DriveFilterType;
    pageToken?: string;
  }
): Promise<DriveListResponse> {
  const q = buildDriveQuery(options);
  const params = new URLSearchParams({
    q,
    fields: 'nextPageToken,files(id,name,mimeType,size,modifiedTime,webViewLink,iconLink,parents,owners(displayName,emailAddress))',
    orderBy: 'folder,modifiedTime desc',
    pageSize: '50',
    supportsAllDrives: 'true',
    includeItemsFromAllDrives: 'true',
  });
  if (options.pageToken) {
    params.set('pageToken', options.pageToken);
  }

  const res = await fetch(`${DRIVE_API_BASE}/files?${params.toString()}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw await parseErrorResponse(res);
  return (await res.json()) as DriveListResponse;
}

export async function createDriveFolder(
  accessToken: string,
  name: string,
  parentId: string
): Promise<DriveFile> {
  const res = await fetch(`${DRIVE_API_BASE}/files?fields=id,name,mimeType,modifiedTime,webViewLink`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: name.trim(),
      mimeType: FOLDER_MIME,
      parents: [parentId || 'root'],
    }),
  });
  if (!res.ok) throw await parseErrorResponse(res);
  return (await res.json()) as DriveFile;
}

export async function uploadDriveFile(
  accessToken: string,
  file: File,
  parentId: string
): Promise<DriveFile> {
  const metadata = {
    name: file.name,
    parents: [parentId || 'root'],
  };
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append('file', file);

  const res = await fetch(
    `${DRIVE_UPLOAD_BASE}/files?uploadType=multipart&fields=id,name,mimeType,size,modifiedTime,webViewLink`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}` },
      body: form,
    }
  );
  if (!res.ok) throw await parseErrorResponse(res);
  return (await res.json()) as DriveFile;
}

export async function renameDriveFile(
  accessToken: string,
  fileId: string,
  newName: string
): Promise<DriveFile> {
  const res = await fetch(
    `${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}?fields=id,name,mimeType,size,modifiedTime,webViewLink`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: newName.trim() }),
    }
  );
  if (!res.ok) throw await parseErrorResponse(res);
  return (await res.json()) as DriveFile;
}

export async function deleteDriveFile(accessToken: string, fileId: string): Promise<void> {
  const res = await fetch(`${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw await parseErrorResponse(res);
}

export async function downloadDriveFile(accessToken: string, file: DriveFile): Promise<void> {
  const isGoogleDoc = file.mimeType.startsWith('application/vnd.google-apps.');
  if (isGoogleDoc) {
    if (file.webViewLink) {
      window.open(file.webViewLink, '_blank', 'noopener,noreferrer');
    }
    return;
  }

  const res = await fetch(`${DRIVE_API_BASE}/files/${encodeURIComponent(file.id)}?alt=media`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw await parseErrorResponse(res);
  const blob = await res.blob();
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = file.name;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}
