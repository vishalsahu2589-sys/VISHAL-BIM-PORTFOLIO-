import type { User } from 'firebase/auth';
import {
  DriveApiError,
  FOLDER_MIME,
  classifyDriveFile,
  createDriveFolder,
  deleteDriveFile,
  downloadDriveFile,
  formatDriveDate,
  formatFileSize,
  listDriveFiles,
  renameDriveFile,
  uploadDriveFile,
  type DriveFile,
  type DriveFilterType,
} from '../lib/drive-api';
import {
  clearAccessToken,
  getAccessToken,
  googleDriveSignIn,
  googleDriveSignOut,
  initDriveAuth,
} from '../lib/drive-auth';
import { renderSiteChrome } from '../lib/site-ui';

renderSiteChrome({ activePage: 'drive' });

interface Breadcrumb {
  id: string;
  name: string;
}

const elChecking = document.getElementById('drive-checking');
const elSignedOut = document.getElementById('drive-signed-out');
const elWorkspace = document.getElementById('drive-workspace');
const elAuthNotice = document.getElementById('drive-auth-notice');
const btnSignIn = document.getElementById('drive-signin-btn') as HTMLButtonElement | null;
const btnSignOut = document.getElementById('drive-signout-btn') as HTMLButtonElement | null;
const btnRefresh = document.getElementById('drive-refresh-btn') as HTMLButtonElement | null;
const btnNewFolder = document.getElementById('drive-new-folder-btn') as HTMLButtonElement | null;
const inputUpload = document.getElementById('drive-upload-input') as HTMLInputElement | null;
const elUserAvatar = document.getElementById('drive-user-avatar');
const elUserName = document.getElementById('drive-user-name');
const elUserEmail = document.getElementById('drive-user-email');

const formSearch = document.getElementById('drive-search-form') as HTMLFormElement | null;
const inputSearch = document.getElementById('drive-search-input') as HTMLInputElement | null;
const btnClearSearch = document.getElementById('drive-clear-search-btn') as HTMLButtonElement | null;
const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('#drive-filter-bar .filter-btn'));
const elBreadcrumbs = document.getElementById('drive-breadcrumbs');
const elStatus = document.getElementById('drive-status-bar');
const elErrorBox = document.getElementById('drive-error-box');
const elErrorMsg = document.getElementById('drive-error-msg');
const btnRetry = document.getElementById('drive-retry-btn') as HTMLButtonElement | null;
const btnReauth = document.getElementById('drive-reauth-btn') as HTMLButtonElement | null;
const elTbody = document.getElementById('drive-files-tbody');
const elEmpty = document.getElementById('drive-empty-state');
const elEmptyCopy = document.getElementById('drive-empty-copy');
const elLoadMoreWrap = document.getElementById('drive-load-more-wrap');
const btnLoadMore = document.getElementById('drive-load-more-btn') as HTMLButtonElement | null;

// Modal elements
const modalBackdrop = document.getElementById('drive-modal-backdrop');
const modalTitle = document.getElementById('drive-modal-title');
const modalBody = document.getElementById('drive-modal-body');
const modalInputWrap = document.getElementById('drive-modal-input-wrap');
const modalInputLabel = document.getElementById('drive-modal-input-label');
const modalInput = document.getElementById('drive-modal-input') as HTMLInputElement | null;
const modalError = document.getElementById('drive-modal-error');
const modalCancelBtn = document.getElementById('drive-modal-cancel-btn') as HTMLButtonElement | null;
const modalConfirmBtn = document.getElementById('drive-modal-confirm-btn') as HTMLButtonElement | null;

// Auth & data state
let currentUser: User | null = null;
let files: DriveFile[] = [];
let nextPageToken: string | undefined;
let breadcrumbs: Breadcrumb[] = [{ id: 'root', name: 'My Drive' }];
let activeFilter: DriveFilterType = 'all';
let searchTerm = '';
let isLoading = false;

type ModalConfig = {
  title: string;
  body: string;
  confirmLabel: string;
  danger?: boolean;
  inputLabel?: string;
  initialValue?: string;
  placeholder?: string;
  onConfirm: (value: string) => Promise<void>;
};

let activeModal: ModalConfig | null = null;

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function setAuthView(state: 'checking' | 'signed-out' | 'signed-in'): void {
  if (elChecking) elChecking.hidden = state !== 'checking';
  if (elSignedOut) elSignedOut.hidden = state !== 'signed-out';
  if (elWorkspace) elWorkspace.hidden = state !== 'signed-in';
}

function showStatus(msg: string | null): void {
  if (!elStatus) return;
  if (!msg) {
    elStatus.hidden = true;
    elStatus.textContent = '';
    return;
  }
  elStatus.hidden = false;
  elStatus.textContent = msg;
}

function showError(msg: string | null, isUnauthorized = false): void {
  if (!elErrorBox || !elErrorMsg) return;
  if (!msg) {
    elErrorBox.hidden = true;
    elErrorMsg.textContent = '';
    if (btnReauth) btnReauth.hidden = true;
    return;
  }
  elErrorBox.hidden = false;
  elErrorMsg.textContent = msg;
  if (btnReauth) btnReauth.hidden = !isUnauthorized;
}

function showAuthNotice(msg: string | null): void {
  if (!elAuthNotice) return;
  if (!msg) {
    elAuthNotice.hidden = true;
    elAuthNotice.textContent = '';
    return;
  }
  elAuthNotice.hidden = false;
  elAuthNotice.textContent = msg;
}

function renderUser(user: User): void {
  const displayName = user.displayName || user.email || 'Google User';
  if (elUserName) elUserName.textContent = displayName;
  if (elUserEmail) elUserEmail.textContent = user.email || '';
  if (elUserAvatar) {
    if (user.photoURL) {
      elUserAvatar.innerHTML = `<img src="${escapeHtml(user.photoURL)}" alt="" referrerpolicy="no-referrer" />`;
    } else {
      const initials = displayName
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((s) => s[0]?.toUpperCase() || '')
        .join('');
      elUserAvatar.textContent = initials || 'G';
    }
  }
}

function renderBreadcrumbs(): void {
  if (!elBreadcrumbs) return;
  if (searchTerm) {
    elBreadcrumbs.innerHTML = `<span class="drive-crumb-current">Search results for “${escapeHtml(searchTerm)}”</span>`;
    return;
  }
  elBreadcrumbs.innerHTML = breadcrumbs
    .map((crumb, idx) => {
      const isLast = idx === breadcrumbs.length - 1;
      if (isLast) {
        return `<span class="drive-crumb-current">${escapeHtml(crumb.name)}</span>`;
      }
      return `<button type="button" class="drive-crumb-btn" data-crumb-idx="${idx}">${escapeHtml(crumb.name)}</button><span class="drive-crumb-sep" aria-hidden="true">/</span>`;
    })
    .join('');

  elBreadcrumbs.querySelectorAll<HTMLButtonElement>('[data-crumb-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.crumbIdx);
      if (Number.isInteger(idx) && idx >= 0 && idx < breadcrumbs.length) {
        breadcrumbs = breadcrumbs.slice(0, idx + 1);
        void loadFiles(false);
      }
    });
  });
}

function renderSkeletonRows(): void {
  if (!elTbody) return;
  if (elEmpty) elEmpty.hidden = true;
  const rows = Array.from({ length: 5 }, () => `
    <tr class="drive-skeleton-row" aria-hidden="true">
      <td><div class="drive-skel" style="width:65%;"></div></td>
      <td><div class="drive-skel" style="width:58px;"></div></td>
      <td><div class="drive-skel" style="width:52px;"></div></td>
      <td><div class="drive-skel" style="width:84px;"></div></td>
      <td><div class="drive-skel" style="width:120px; margin-left:auto;"></div></td>
    </tr>
  `).join('');
  elTbody.innerHTML = rows;
}

function renderFiles(): void {
  if (!elTbody || !elEmpty) return;

  if (files.length === 0) {
    elTbody.innerHTML = '';
    elEmpty.hidden = false;
    if (elEmptyCopy) {
      elEmptyCopy.textContent = searchTerm
        ? `No files matched “${searchTerm}”. Try a different search or filter.`
        : 'This folder has no matching files yet. Upload a drawing or create a folder to get started.';
    }
    return;
  }

  elEmpty.hidden = true;
  elTbody.innerHTML = files
    .map((file) => {
      const isFolder = file.mimeType === FOLDER_MIME;
      const typeLabel = classifyDriveFile(file);
      const safeName = escapeHtml(file.name);
      const safeId = escapeHtml(file.id);
      const linkHtml = file.webViewLink
        ? `<a href="${escapeHtml(file.webViewLink)}" target="_blank" rel="noopener noreferrer" class="drive-row-action">Open</a>`
        : '';
      const dlHtml = isFolder
        ? ''
        : `<button type="button" class="drive-row-action" data-action="download" data-id="${safeId}">Download</button>`;

      const nameCell = isFolder
        ? `<button type="button" class="drive-folder-link" data-action="open-folder" data-id="${safeId}">
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/></svg>
             <span>${safeName}</span>
           </button>`
        : `<div class="drive-file-name">
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>
             <span>${safeName}</span>
           </div>`;

      return `
        <tr>
          <td class="drive-name-cell">${nameCell}</td>
          <td><span class="drive-type-label">${escapeHtml(typeLabel)}</span></td>
          <td class="mono drive-meta-cell">${escapeHtml(isFolder ? '—' : formatFileSize(file.size))}</td>
          <td class="mono drive-meta-cell">${escapeHtml(formatDriveDate(file.modifiedTime))}</td>
          <td class="drive-actions-cell">
            <div class="drive-row-actions">
              ${linkHtml}
              ${dlHtml}
              <button type="button" class="drive-row-action" data-action="rename" data-id="${safeId}">Rename</button>
              <button type="button" class="drive-row-action is-danger" data-action="delete" data-id="${safeId}">Delete</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');

  elTbody.querySelectorAll<HTMLButtonElement>('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      const target = files.find((f) => f.id === id);
      if (!target) return;

      if (action === 'open-folder') {
        breadcrumbs.push({ id: target.id, name: target.name });
        searchTerm = '';
        if (inputSearch) inputSearch.value = '';
        if (btnClearSearch) btnClearSearch.hidden = true;
        void loadFiles(false);
      } else if (action === 'download') {
        void handleDownload(target);
      } else if (action === 'rename') {
        openRenameModal(target);
      } else if (action === 'delete') {
        openDeleteModal(target);
      }
    });
  });

  if (elLoadMoreWrap) {
    elLoadMoreWrap.hidden = !nextPageToken;
  }
}

async function handleApiFailure(err: unknown): Promise<void> {
  if (err instanceof DriveApiError && err.status === 401) {
    clearAccessToken();
    showError('Your Google Drive session expired. Please sign in again to continue.', true);
    return;
  }
  const msg = err instanceof Error ? err.message : 'Unable to reach Google Drive right now.';
  showError(msg, false);
}

async function loadFiles(append = false): Promise<void> {
  const token = getAccessToken();
  if (!token) {
    setAuthView('signed-out');
    showAuthNotice('Please sign in with Google to access Google Drive.');
    return;
  }
  if (isLoading) return;
  isLoading = true;
  showError(null);
  renderBreadcrumbs();

  if (!append) {
    files = [];
    nextPageToken = undefined;
    renderSkeletonRows();
    if (elLoadMoreWrap) elLoadMoreWrap.hidden = true;
  }

  try {
    const currentFolder = breadcrumbs[breadcrumbs.length - 1]?.id || 'root';
    const data = await listDriveFiles(token, {
      folderId: currentFolder,
      search: searchTerm,
      filter: activeFilter,
      pageToken: append ? nextPageToken : undefined,
    });
    files = append ? [...files, ...(data.files ?? [])] : (data.files ?? []);
    nextPageToken = data.nextPageToken;
    renderFiles();
  } catch (err) {
    if (!append) {
      files = [];
      if (elTbody) elTbody.innerHTML = '';
    }
    await handleApiFailure(err);
  } finally {
    isLoading = false;
  }
}

async function handleDownload(file: DriveFile): Promise<void> {
  const token = getAccessToken();
  if (!token) {
    setAuthView('signed-out');
    return;
  }
  showStatus(`Downloading “${file.name}”…`);
  try {
    await downloadDriveFile(token, file);
    showStatus(`Downloaded “${file.name}”.`);
  } catch (err) {
    showStatus(null);
    await handleApiFailure(err);
  }
}

function openModal(config: ModalConfig): void {
  activeModal = config;
  if (!modalBackdrop || !modalTitle || !modalBody || !modalConfirmBtn) return;

  modalTitle.textContent = config.title;
  modalBody.textContent = config.body;
  modalConfirmBtn.textContent = config.confirmLabel;
  modalConfirmBtn.classList.toggle('is-danger-solid', Boolean(config.danger));
  modalConfirmBtn.classList.toggle('is-primary', !config.danger);
  modalConfirmBtn.disabled = false;

  if (modalError) {
    modalError.hidden = true;
    modalError.textContent = '';
  }

  if (modalInputWrap && modalInput && modalInputLabel) {
    if (config.inputLabel) {
      modalInputWrap.hidden = false;
      modalInputLabel.textContent = config.inputLabel;
      modalInput.value = config.initialValue ?? '';
      modalInput.placeholder = config.placeholder ?? '';
    } else {
      modalInputWrap.hidden = true;
      modalInput.value = '';
    }
  }

  modalBackdrop.hidden = false;
  requestAnimationFrame(() => {
    if (config.inputLabel && modalInput) {
      modalInput.focus();
      modalInput.select();
    } else {
      modalConfirmBtn.focus();
    }
  });
}

function closeModal(): void {
  activeModal = null;
  if (modalBackdrop) modalBackdrop.hidden = true;
}

function openCreateFolderModal(): void {
  const parent = breadcrumbs[breadcrumbs.length - 1]?.name || 'My Drive';
  openModal({
    title: 'Create New Folder',
    body: `Enter a name for the new folder inside “${parent}”.`,
    confirmLabel: 'Create Folder',
    inputLabel: 'Folder name',
    placeholder: 'e.g., Warren Ranch Steel Drawings',
    onConfirm: async (val) => {
      const name = val.trim();
      if (!name) throw new Error('Please enter a folder name.');
      const token = getAccessToken();
      if (!token) throw new Error('Session expired. Please sign in again.');
      const parentId = breadcrumbs[breadcrumbs.length - 1]?.id || 'root';
      await createDriveFolder(token, name, parentId);
      showStatus(`Created folder “${name}”.`);
      await loadFiles(false);
    },
  });
}

function openRenameModal(file: DriveFile): void {
  openModal({
    title: `Rename “${file.name}”?`,
    body: `This will update the name of “${file.name}” directly in your Google Drive.`,
    confirmLabel: 'Save Name',
    inputLabel: 'New name',
    initialValue: file.name,
    onConfirm: async (val) => {
      const next = val.trim();
      if (!next) throw new Error('Please enter a valid file name.');
      const token = getAccessToken();
      if (!token) throw new Error('Session expired. Please sign in again.');
      await renameDriveFile(token, file.id, next);
      showStatus(`Renamed “${file.name}” to “${next}”.`);
      await loadFiles(false);
    },
  });
}

function openDeleteModal(file: DriveFile): void {
  const isFolder = file.mimeType === FOLDER_MIME;
  openModal({
    title: `Delete ${isFolder ? 'folder' : 'file'} permanently?`,
    body: `Are you sure you want to permanently delete “${file.name}” from Google Drive? This action cannot be undone.`,
    confirmLabel: 'Delete Permanently',
    danger: true,
    onConfirm: async () => {
      const token = getAccessToken();
      if (!token) throw new Error('Session expired. Please sign in again.');
      await deleteDriveFile(token, file.id);
      showStatus(`Deleted “${file.name}”.`);
      await loadFiles(false);
    },
  });
}

async function handleSignIn(): Promise<void> {
  if (btnSignIn) btnSignIn.disabled = true;
  showAuthNotice(null);
  try {
    const result = await googleDriveSignIn();
    currentUser = result.user;
    renderUser(result.user);
    breadcrumbs = [{ id: 'root', name: 'My Drive' }];
    setAuthView('signed-in');
    await loadFiles(false);
  } catch (err) {
    const msg =
      err instanceof Error && /popup-closed|cancelled/i.test(err.message)
        ? 'Sign-in was cancelled. Click “Sign in with Google” whenever you are ready.'
        : 'Sign-in was blocked or failed. Please allow pop-ups and try again.';
    showAuthNotice(msg);
  } finally {
    if (btnSignIn) btnSignIn.disabled = false;
  }
}

async function handleUpload(file: File): Promise<void> {
  const token = getAccessToken();
  if (!token) {
    setAuthView('signed-out');
    return;
  }
  const parentId = breadcrumbs[breadcrumbs.length - 1]?.id || 'root';
  showStatus(`Uploading “${file.name}”…`);
  try {
    await uploadDriveFile(token, file, parentId);
    showStatus(`Uploaded “${file.name}” to ${breadcrumbs[breadcrumbs.length - 1]?.name || 'My Drive'}.`);
    await loadFiles(false);
  } catch (err) {
    showStatus(null);
    await handleApiFailure(err);
  }
}

// Wire events
btnSignIn?.addEventListener('click', () => void handleSignIn());
btnReauth?.addEventListener('click', () => void handleSignIn());
btnRefresh?.addEventListener('click', () => void loadFiles(false));
btnRetry?.addEventListener('click', () => void loadFiles(false));
btnNewFolder?.addEventListener('click', () => openCreateFolderModal());
btnLoadMore?.addEventListener('click', () => void loadFiles(true));

btnSignOut?.addEventListener('click', async () => {
  await googleDriveSignOut();
  currentUser = null;
  files = [];
  nextPageToken = undefined;
  breadcrumbs = [{ id: 'root', name: 'My Drive' }];
  searchTerm = '';
  if (inputSearch) inputSearch.value = '';
  showStatus(null);
  showError(null);
  setAuthView('signed-out');
});

inputUpload?.addEventListener('change', () => {
  const selected = inputUpload.files?.[0];
  inputUpload.value = '';
  if (selected) void handleUpload(selected);
});

formSearch?.addEventListener('submit', (e) => {
  e.preventDefault();
  searchTerm = (inputSearch?.value || '').trim();
  if (btnClearSearch) btnClearSearch.hidden = !searchTerm;
  void loadFiles(false);
});

btnClearSearch?.addEventListener('click', () => {
  searchTerm = '';
  if (inputSearch) inputSearch.value = '';
  btnClearSearch.hidden = true;
  void loadFiles(false);
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextFilter = (btn.dataset.filter || 'all') as DriveFilterType;
    activeFilter = nextFilter;
    filterButtons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
    void loadFiles(false);
  });
});

modalCancelBtn?.addEventListener('click', closeModal);
modalBackdrop?.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) closeModal();
});

modalConfirmBtn?.addEventListener('click', async () => {
  if (!activeModal || !modalConfirmBtn) return;
  modalConfirmBtn.disabled = true;
  if (modalError) modalError.hidden = true;
  try {
    await activeModal.onConfirm(modalInput?.value ?? '');
    closeModal();
  } catch (err) {
    if (modalError) {
      modalError.hidden = false;
      modalError.textContent = err instanceof Error ? err.message : 'Action failed. Please try again.';
    }
    modalConfirmBtn.disabled = false;
  }
});

// Boot auth state listener
initDriveAuth(
  (user) => {
    currentUser = user;
    renderUser(user);
    setAuthView('signed-in');
    void loadFiles(false);
  },
  () => {
    if (!currentUser) {
      setAuthView('signed-out');
    } else {
      currentUser = null;
      setAuthView('signed-out');
    }
  }
);
