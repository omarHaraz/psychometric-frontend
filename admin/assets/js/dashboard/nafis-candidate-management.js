import { API_BASE } from "../../../../shared/config/api-config.js";

const user = JSON.parse(localStorage.getItem("user"));
if (!user || !user.token) {
    window.location.href = "../../auth/login.html";
}

const authHeader = {
    Authorization: `Bearer ${user.token}`,
    "Content-Type": "application/json"
};

const GROUPS_API = `${API_BASE}/api/admin/nafis/groups`;
const CANDIDATES_API = `${API_BASE}/api/admin/nafis/candidates`;

let allGroupsList = [];
let activeNafisCandidatesList = [];
let currentGroupId = null; // null or 'all' = all groups, number = specific group

let candidateModalInstance = null;
let groupModalInstance = null;
let assignModalInstance = null;

function getCandidateModalInstance() {
    if (!candidateModalInstance) {
        const el = document.getElementById('candidateModal');
        if (el && typeof bootstrap !== 'undefined') {
            candidateModalInstance = bootstrap.Modal.getInstance(el) || new bootstrap.Modal(el);
        }
    }
    return candidateModalInstance;
}

function getGroupModalInstance() {
    if (!groupModalInstance) {
        const el = document.getElementById('groupModal');
        if (el && typeof bootstrap !== 'undefined') {
            groupModalInstance = bootstrap.Modal.getInstance(el) || new bootstrap.Modal(el);
        }
    }
    return groupModalInstance;
}

function getAssignModalInstance() {
    if (!assignModalInstance) {
        const el = document.getElementById('assignAssessmentModal');
        if (el && typeof bootstrap !== 'undefined') {
            assignModalInstance = bootstrap.Modal.getInstance(el) || new bootstrap.Modal(el);
        }
    }
    return assignModalInstance;
}

// ==========================================
// Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
    initModals();
    initUrlParams();
    await loadGroups();
    await loadCandidates();
    initEventListeners();
});

function initModals() {
    getCandidateModalInstance();
    getGroupModalInstance();
    getAssignModalInstance();
    initAssignExamModalEvents();
}

function initUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const gid = params.get('groupId');
    if (gid && gid !== 'all') {
        currentGroupId = Number(gid);
    } else {
        currentGroupId = null;
    }

    if (params.get('action') === 'new-group') {
        setTimeout(() => openGroupModal(), 300);
    }
}

function initEventListeners() {
    // Group select filter
    const selectEl = document.getElementById('groupSelectFilter');
    if (selectEl) {
        selectEl.addEventListener('change', (e) => {
            const val = e.target.value;
            if (val === 'all') {
                currentGroupId = null;
                updateUrlParam('groupId', null);
            } else {
                currentGroupId = Number(val);
                updateUrlParam('groupId', currentGroupId);
            }
            updateGroupHeaderUI();
            loadCandidates();
        });
    }

    // Add group button
    const openAddGroupBtn = document.getElementById('openAddGroupModalBtn');
    if (openAddGroupBtn) {
        openAddGroupBtn.addEventListener('click', () => openGroupModal());
    }

    // Edit current group button
    const editGroupBtn = document.getElementById('editCurrentGroupBtn');
    if (editGroupBtn) {
        editGroupBtn.addEventListener('click', () => {
            if (currentGroupId) {
                const group = allGroupsList.find(g => g.id === currentGroupId);
                if (group) openGroupModal(group);
            }
        });
    }

    // Delete current group button
    const deleteGroupBtn = document.getElementById('deleteCurrentGroupBtn');
    if (deleteGroupBtn) {
        deleteGroupBtn.addEventListener('click', () => {
            if (currentGroupId) {
                const group = allGroupsList.find(g => g.id === currentGroupId);
                if (group) deleteGroup(group);
            }
        });
    }

    // Group form submit
    const groupForm = document.getElementById('groupForm');
    if (groupForm) {
        groupForm.addEventListener('submit', saveGroupForm);
    }

    // Candidate form submit
    const candidateForm = document.getElementById('candidateForm');
    if (candidateForm) {
        candidateForm.addEventListener('submit', saveCandidateForm);
    }

    // Search filter
    const searchInput = document.getElementById('candidateSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            renderCandidatesTable();
        });
    }

    // Export Excel button
    const exportExcelBtn = document.getElementById('exportExcelBtn');
    if (exportExcelBtn) {
        exportExcelBtn.addEventListener('click', downloadNafisExcelReport);
    }
}

async function downloadNafisExcelReport() {
    const btn = document.getElementById('exportExcelBtn');
    const originalContent = btn ? btn.innerHTML : '';
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-1" role="status"></span> Generating...';
    }

    try {
        let url = `${API_BASE}/api/admin/nafis/candidates/export-excel`;
        if (currentGroupId && currentGroupId !== 'all') {
            url += `?groupId=${currentGroupId}`;
        }

        const res = await fetch(url, {
            method: 'GET',
            headers: {
                Authorization: authHeader.Authorization
            }
        });

        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.message || 'Failed to generate Excel report');
        }

        const blob = await res.blob();
        const downloadUrl = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = downloadUrl;

        let filename = 'Nafis_Candidates_Results.xlsx';
        if (currentGroupId) {
            const currentGroup = allGroupsList.find(g => g.id === currentGroupId);
            const groupName = currentGroup ? currentGroup.name.replace(/\s+/g, '_') : `Group_${currentGroupId}`;
            filename = `Nafis_${groupName}_Results.xlsx`;
        }
        a.download = filename;

        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(downloadUrl);
        document.body.removeChild(a);
    } catch (err) {
        console.error('Error downloading Excel report:', err);
        alert('Could not generate Excel report: ' + (err.message || 'Unknown error'));
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = originalContent;
        }
    }
}

function updateUrlParam(key, value) {
    const url = new URL(window.location);
    if (value) {
        url.searchParams.set(key, value);
    } else {
        url.searchParams.delete(key);
    }
    window.history.replaceState({}, '', url);

    // Refresh sidebar highlighting if available
    if (typeof window.setActiveSidebarItem === 'function') {
        window.setActiveSidebarItem();
    }
}

// ==========================================
// Groups Logic
// ==========================================
async function loadGroups() {
    try {
        const res = await fetch(GROUPS_API, {
            method: 'GET',
            headers: authHeader
        });

        if (!res.ok) throw new Error('Failed to fetch Nafis groups');

        allGroupsList = await res.json();
        if ((!currentGroupId || currentGroupId === 'all') && allGroupsList.length > 0) {
            currentGroupId = allGroupsList[0].id;
        }
        populateGroupDropdowns();
        updateGroupHeaderUI();
    } catch (e) {
        console.error('Error loading Nafis groups:', e);
    }
}

function populateGroupDropdowns() {
    const filterSelect = document.getElementById('groupSelectFilter');
    const modalSelect = document.getElementById('candidateGroupId');

    if (filterSelect) {
        filterSelect.innerHTML = '';
        allGroupsList.forEach((g, idx) => {
            const opt = document.createElement('option');
            opt.value = g.id;
            opt.textContent = `${g.name} (${g.candidateCount || 0} candidates)`;
            if (currentGroupId ? currentGroupId === g.id : idx === 0) {
                opt.selected = true;
            }
            filterSelect.appendChild(opt);
        });
    }

    if (modalSelect) {
        modalSelect.innerHTML = '<option value="" disabled selected>Select Group...</option>';
        allGroupsList.forEach(g => {
            const opt = document.createElement('option');
            opt.value = g.id;
            opt.textContent = g.name;
            modalSelect.appendChild(opt);
        });
    }
}

function updateGroupHeaderUI() {
    const titleEl = document.getElementById('tableHeaderTitle');
    const subtitleEl = document.getElementById('groupSubtitle');
    const editBtn = document.getElementById('editCurrentGroupBtn');
    const deleteBtn = document.getElementById('deleteCurrentGroupBtn');

    if (currentGroupId) {
        const group = allGroupsList.find(g => g.id === currentGroupId);
        if (group) {
            if (titleEl) titleEl.textContent = `Candidates in "${group.name}"`;
            if (subtitleEl) subtitleEl.textContent = group.description ? `${group.name}: ${group.description}` : `Managing candidates in ${group.name}.`;
            if (editBtn) editBtn.disabled = false;
            if (deleteBtn) deleteBtn.disabled = false;
            return;
        }
    }

    if (titleEl) titleEl.textContent = 'All Nafis Candidates';
    if (subtitleEl) subtitleEl.textContent = 'Manage registered candidates in all Nafis programme groups.';
    if (editBtn) editBtn.disabled = true;
    if (deleteBtn) deleteBtn.disabled = true;
}

function openGroupModal(group = null) {
    const idEl = document.getElementById('modalGroupId');
    const nameEl = document.getElementById('groupName');
    const descEl = document.getElementById('groupDescription');
    const labelEl = document.getElementById('groupModalLabel');

    if (group) {
        if (idEl) idEl.value = group.id;
        if (nameEl) nameEl.value = group.name;
        if (descEl) descEl.value = group.description || '';
        if (labelEl) labelEl.innerHTML = '<i class="material-symbols-rounded text-sm me-2">edit</i><span>Edit Nafis Group</span>';
    } else {
        if (idEl) idEl.value = '';
        if (nameEl) nameEl.value = '';
        if (descEl) descEl.value = '';
        if (labelEl) labelEl.innerHTML = '<i class="material-symbols-rounded text-sm me-2">folder</i><span>Add New Nafis Group</span>';
    }

    const modal = getGroupModalInstance();
    if (modal) modal.show();
}

async function saveGroupForm(e) {
    e.preventDefault();
    const id = document.getElementById('modalGroupId').value;
    const name = document.getElementById('groupName').value.trim();
    const description = document.getElementById('groupDescription').value.trim();

    if (!name) {
        alert('Group name is required.');
        return;
    }

    const payload = { name, description };
    const saveBtn = document.getElementById('saveGroupBtn');
    if (saveBtn) saveBtn.disabled = true;

    try {
        let res;
        if (id) {
            res = await fetch(`${GROUPS_API}/${id}`, {
                method: 'PUT',
                headers: authHeader,
                body: JSON.stringify(payload)
            });
        } else {
            res = await fetch(GROUPS_API, {
                method: 'POST',
                headers: authHeader,
                body: JSON.stringify(payload)
            });
        }

        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.message || 'Failed to save group');
        }

        const savedGroup = await res.json();
        const modal = getGroupModalInstance();
        if (modal) modal.hide();

        await loadGroups();
        if (!id) {
            // If new group created, select it
            currentGroupId = savedGroup.id;
            updateUrlParam('groupId', currentGroupId);
            updateGroupHeaderUI();
        }
        await loadCandidates();

        // Refresh sidebar if on page
        if (typeof window.initNafisSidebar === 'function') {
            window.initNafisSidebar();
        }
    } catch (err) {
        console.error('Error saving group:', err);
        alert(err.message || 'Error saving group');
    } finally {
        if (saveBtn) saveBtn.disabled = false;
    }
}

async function deleteGroup(group) {
    if (!confirm(`Are you sure you want to delete group "${group.name}"?`)) return;

    try {
        const res = await fetch(`${GROUPS_API}/${group.id}`, {
            method: 'DELETE',
            headers: authHeader
        });

        if (res.ok || res.status === 204) {
            alert(`Group "${group.name}" deleted successfully.`);
            currentGroupId = null;
            updateUrlParam('groupId', null);
            await loadGroups();
            await loadCandidates();
            if (typeof window.initNafisSidebar === 'function') {
                window.initNafisSidebar();
            }
        } else {
            const errData = await res.json().catch(() => ({}));
            alert(errData.message || 'Failed to delete group. Ensure it has no assigned candidates.');
        }
    } catch (err) {
        console.error('Error deleting group:', err);
        alert('Error deleting group.');
    }
}

// ==========================================
// Candidates Logic
// ==========================================
let candidateAttemptsMap = {};

async function loadCandidates() {
    try {
        let url = CANDIDATES_API;
        if (currentGroupId) {
            url += `?groupId=${currentGroupId}`;
        }

        const res = await fetch(url, {
            method: 'GET',
            headers: authHeader
        });

        if (!res.ok) throw new Error('Failed to fetch Nafis candidates');

        activeNafisCandidatesList = await res.json();

        // Fetch attempts for all candidates
        candidateAttemptsMap = {};
        await Promise.all(activeNafisCandidatesList.map(async (c) => {
            try {
                const attRes = await fetch(`${API_BASE}/api/admin/attempts?candidateId=${c.id}`, {
                    headers: authHeader
                });
                if (attRes.ok) {
                    const attempts = await attRes.json();
                    if (attempts && attempts.length > 0) {
                        const psychometric = attempts.find(a => !a.examType || a.examType === 'PSYCHOMETRIC');
                        const employment = attempts.find(a => a.examType === 'EMPLOYMENT');
                        candidateAttemptsMap[c.id] = { psychometric, employment, all: attempts };
                    }
                }
            } catch (e) {
                console.error("Failed to fetch attempts for candidate", c.id, e);
            }
        }));

        renderCandidatesTable();
    } catch (err) {
        console.error('Error loading candidates:', err);
    }
}

function renderCandidatesTable() {
    const tableBody = document.getElementById('candidates-table-body');
    const countEl = document.getElementById('tableHeaderCount');
    const searchVal = (document.getElementById('candidateSearchInput')?.value || '').trim().toLowerCase();

    if (!tableBody) return;
    tableBody.innerHTML = '';

    const filtered = activeNafisCandidatesList.filter(c => {
        if (!searchVal) return true;
        const nameMatch = (c.name || '').toLowerCase().includes(searchVal);
        const emailMatch = (c.email || '').toLowerCase().includes(searchVal);
        const codeMatch = (c.nafisCode || '').toLowerCase().includes(searchVal);
        const phoneMatch = (c.phoneNumber || '').toLowerCase().includes(searchVal);
        return nameMatch || emailMatch || codeMatch || phoneMatch;
    });

    if (countEl) {
        countEl.textContent = `Showing ${filtered.length} of ${activeNafisCandidatesList.length} candidate(s)`;
    }

    if (filtered.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center py-4 text-secondary text-sm">
                    <i class="material-symbols-rounded text-lg d-block mb-1 opacity-5">person_off</i>
                    No Nafis candidates found in this view.
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(candidate => {
        const statusBadge = candidate.enabled
            ? '<span class="badge badge-sm bg-gradient-success">Active</span>'
            : '<span class="badge badge-sm bg-gradient-warning">Pending / Inactive</span>';

        const attemptsInfo = candidateAttemptsMap[candidate.id] || {};
        const psychAttempt = attemptsInfo.psychometric;
        const empAttempt = attemptsInfo.employment;

        function renderExamBadge(attempt, label, iconClass, colorClass) {
            if (!attempt) return '';
            let stateBadge = 'bg-gradient-secondary';
            if (attempt.state === 'INIT') stateBadge = 'bg-gradient-warning';
            else if (attempt.state === 'IN_PROGRESS') stateBadge = 'bg-gradient-info';
            else if (attempt.state === 'ALL_SUBMITTED') stateBadge = 'bg-gradient-primary';
            else if (attempt.state === 'SCORED') stateBadge = 'bg-gradient-dark';

            const isEmployment = (attempt.examType === 'EMPLOYMENT' || label.includes('توظيف'));
            const examBatteries = isEmployment ? ['PQ10', 'SJT', 'GCAT'] : ['PQ10', 'SJT', 'DERAILERS', 'GCAT'];
            const totalBatteries = examBatteries.length;

            const batteryText = attempt.state === 'SCORED'
                ? 'Completed'
                : `Bat ${attempt.currentBatteryIndex + 1}/${totalBatteries} (${examBatteries[attempt.currentBatteryIndex] || 'PQ10'})`;

            const isScored = attempt.state === 'SCORED';
            const tooltipText = isScored 
                ? 'تحميل التقرير الرسمي المعتمد (PDF)' 
                : `التقييم غير مكتمل (${attempt.state}) - انقر لمعاينة التفاصيل`;

            return `
                <div class="d-flex flex-column w-100 mb-1">
                    <div class="d-flex align-items-center justify-content-between p-1 px-2 border rounded mb-1 bg-white shadow-xs" style="font-size: 0.72rem; min-width: 220px;">
                        <div class="d-flex align-items-center text-start">
                            <i class="material-symbols-rounded text-xs me-1 ${colorClass}">${iconClass}</i>
                            <div>
                                <span class="font-weight-bold d-block text-xxs text-dark">${label}</span>
                                <span class="text-xxs text-muted">${batteryText}</span>
                            </div>
                        </div>
                        <div class="d-flex align-items-center gap-1 ms-2">
                            <span class="badge badge-xs ${stateBadge}">${attempt.state}</span>
                            ${attempt.state === 'SCORED' ? `
                                <button class="btn btn-xs bg-gradient-info p-1 px-2 mb-0 view-score-btn" data-token="${attempt.attemptToken}" data-name="${candidate.name}" title="View Score">
                                    <i class="material-symbols-rounded" style="font-size: 13px;">analytics</i>
                                </button>
                            ` : ''}
                        </div>
                    </div>
                    ${attempt.state === 'SCORED' ? `
                    <button type="button"
                            dir="rtl"
                            class="btn btn-xs w-100 mb-1 d-flex align-items-center justify-content-center gap-2 download-report-btn text-decoration-none shadow-2xs" 
                            data-token="${attempt.attemptToken}" 
                            data-name="${candidate.name}"
                            style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; padding: 6px 14px; font-size: 12px; font-weight: 700; color: #1e293b; box-shadow: 0 1px 2px rgba(0,0,0,0.05); text-transform: none; transition: all 0.2s;"
                            onmouseover="this.style.backgroundColor='#f8fafc'; this.style.borderColor='#94a3b8';"
                            onmouseout="this.style.backgroundColor='#ffffff'; this.style.borderColor='#cbd5e1';"
                            title="تحميل التقرير الرسمي المعتمد (PDF)">
                        <span class="material-symbols-rounded" style="font-size: 17px; color: #0d9488 !important;">download</span>
                        <span style="font-family: 'Cairo', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">تحميل التقرير</span>
                    </button>
                    ` : ''}
                </div>
            `;
        }

        let assessmentHtml = '';
        if (!candidate.enabled) {
            assessmentHtml = '<span class="text-xxs text-muted">Enable account first</span>';
        } else {
            const empHtml = renderExamBadge(empAttempt, 'اختبار التوظيف (Employment)', 'work', 'text-success');
            const psychHtml = renderExamBadge(psychAttempt, 'سيكومتري (Psychometric)', 'psychology', 'text-info');

            const hasAny = empHtml || psychHtml;
            const buttonText = hasAny ? 'Assign / Add Exam' : 'Assign Exam';

            assessmentHtml = `
                <div class="d-flex flex-column align-items-center" style="min-width: 220px;">
                    ${hasAny ? `<div class="d-flex flex-column w-100">${empHtml}${psychHtml}</div>` : ''}
                    <button class="btn btn-xs bg-gradient-primary mb-0 open-assign-modal-btn w-100" 
                            data-id="${candidate.id}" 
                            data-name="${candidate.name}">
                        <i class="material-symbols-rounded text-xs me-1">assignment_add</i> ${buttonText}
                    </button>
                </div>
            `;
        }

        const phoneDisplay = candidate.phoneNumber
            ? `<div class="text-xxs text-secondary"><i class="material-symbols-rounded text-xxs align-middle">phone</i> ${candidate.phoneNumber}</div>`
            : '<div class="text-xxs text-muted">No phone</div>';

        const primaryAttempt = empAttempt || psychAttempt;

        const row = `
            <tr>
                <td>
                    <div class="d-flex flex-column px-3 py-1">
                        <h6 class="mb-0 text-sm font-weight-bold text-dark">${candidate.name}</h6>
                        <div class="mt-1">
                            <span class="nafis-badge" title="Nafis Candidate Code">
                                <i class="material-symbols-rounded text-xxs align-middle">badge</i> ${candidate.nafisCode || 'N/A'}
                            </span>
                        </div>
                    </div>
                </td>
                <td>
                    <div class="d-flex flex-column py-1">
                        <span class="text-xs font-weight-bold text-dark">${candidate.email}</span>
                        ${phoneDisplay}
                    </div>
                </td>
                <td class="align-middle text-center text-sm">
                    <span class="badge badge-sm bg-light text-dark border">
                        <i class="material-symbols-rounded text-xxs align-middle me-1">folder</i>
                        ${candidate.groupName || 'Unassigned'}
                    </span>
                </td>
                <td class="align-middle text-center text-sm">
                    ${statusBadge}
                </td>
                <td class="align-middle text-center">
                    ${assessmentHtml}
                </td>
                <td class="align-middle text-center">
                    <button class="btn btn-link text-secondary mb-0 edit-candidate-btn" data-id="${candidate.id}">
                        <i class="material-symbols-rounded text-xs align-middle">edit</i> Edit
                    </button>
                    ${
                        candidate.enabled
                        ? `<button class="btn btn-link text-warning mb-0 deactivate-btn" data-id="${candidate.id}">Deactivate</button>`
                        : `<button class="btn btn-link text-success mb-0 reactivate-btn" data-id="${candidate.id}">Enable</button>`
                    }
                    <button class="btn btn-link text-danger mb-0 delete-perm-btn" data-id="${candidate.id}">
                        <i class="material-symbols-rounded text-xs align-middle">delete</i> Delete
                    </button>
                    ${primaryAttempt && primaryAttempt.state === 'SCORED' ? `
                        <button type="button" class="btn btn-link text-info mb-0 p-1 download-report-btn" data-token="${primaryAttempt.attemptToken}" data-name="${candidate.name}" title="تحميل التقرير">
                            <i class="material-symbols-rounded text-xs align-middle">download</i> Report
                        </button>
                    ` : ''}
                </td>
            </tr>
        `;
        tableBody.insertAdjacentHTML('beforeend', row);
    });

    attachCandidateActionListeners();
}

function attachCandidateActionListeners() {
    document.querySelectorAll('.edit-candidate-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.dataset.id;
            openEditCandidateModal(id);
        });
    });

    document.querySelectorAll('.deactivate-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = e.currentTarget.dataset.id;
            if (confirm('Are you sure you want to deactivate this Nafis candidate?')) {
                await toggleCandidateStatus(id, 'DELETE');
            }
        });
    });

    document.querySelectorAll('.reactivate-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = e.currentTarget.dataset.id;
            await toggleCandidateStatus(id, 'PATCH');
        });
    });

    document.querySelectorAll('.delete-perm-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = e.currentTarget.dataset.id;
            if (confirm('Are you sure you want to PERMANENTLY delete this Nafis candidate and all their test history? This action cannot be undone.')) {
                try {
                    const res = await fetch(`${CANDIDATES_API}/${id}/permanent`, {
                        method: 'DELETE',
                        headers: authHeader
                    });
                    if (res.ok || res.status === 204) {
                        alert('Nafis candidate permanently deleted.');
                        await loadGroups();
                        await loadCandidates();
                    } else {
                        const err = await res.json().catch(() => ({}));
                        alert(`Failed to delete candidate: ${err.message || res.statusText}`);
                    }
                } catch (err) {
                    console.error('Error deleting candidate:', err);
                    alert('Error deleting candidate permanently.');
                }
            }
        });
    });

    document.querySelectorAll('.open-assign-modal-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.dataset.id;
            const name = e.currentTarget.dataset.name;
            openAssignModal(id, name);
        });
    });

    document.querySelectorAll('.view-score-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const token = e.currentTarget.dataset.token;
            const name = e.currentTarget.dataset.name;
            await openAdminScoreModal(token, name);
        });
    });

    document.querySelectorAll('.download-report-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const token = e.currentTarget.dataset.token;
            const name = e.currentTarget.dataset.name || 'Candidate';
            if (!token) return;

            const safeName = name.trim().replace(/[\/\\?%*:|"<>]/g, '_').replace(/\s+/g, '_');
            const downloadUrl = `${API_BASE}/api/assessments/${encodeURIComponent(token)}/report/pdf`;
            const a = document.createElement('a');
            a.href = downloadUrl;
            a.download = `Report_${safeName}_${token.substring(0, 8)}.pdf`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        });
    });
}

// ==========================================
// Candidate Create / Edit Modal
// ==========================================
function openCreateCandidateModal() {
    const idEl = document.getElementById('candidateId');
    if (idEl) idEl.value = '';
    const nameEl = document.getElementById('candidateName');
    if (nameEl) nameEl.value = '';
    const codeEl = document.getElementById('candidateNafisCode');
    if (codeEl) codeEl.value = '';
    const emailEl = document.getElementById('candidateEmail');
    if (emailEl) emailEl.value = '';
    const phoneEl = document.getElementById('candidatePhone');
    if (phoneEl) phoneEl.value = '';

    const groupSelect = document.getElementById('candidateGroupId');
    if (groupSelect) {
        if (currentGroupId) {
            groupSelect.value = currentGroupId;
        } else if (allGroupsList.length > 0) {
            groupSelect.value = allGroupsList[0].id;
        }
    }

    const passInput = document.getElementById('candidatePassword');
    if (passInput) {
        passInput.value = '';
        passInput.required = true;
        passInput.setAttribute('minlength', '6');
    }
    const helpEl = document.getElementById('passwordHelp');
    if (helpEl) helpEl.classList.add('d-none');
    const labelEl = document.getElementById('candidateModalLabel');
    if (labelEl) labelEl.innerHTML = '<i class="material-symbols-rounded text-sm me-2">person_add</i><span>Add Nafis Candidate</span>';

    const modal = getCandidateModalInstance();
    if (modal) modal.show();
}

function openEditCandidateModal(id) {
    const candidate = activeNafisCandidatesList.find(c => String(c.id) === String(id));
    if (!candidate) return;

    const idEl = document.getElementById('candidateId');
    if (idEl) idEl.value = candidate.id;
    const nameEl = document.getElementById('candidateName');
    if (nameEl) nameEl.value = candidate.name;
    const codeEl = document.getElementById('candidateNafisCode');
    if (codeEl) codeEl.value = candidate.nafisCode || '';
    const emailEl = document.getElementById('candidateEmail');
    if (emailEl) emailEl.value = candidate.email;
    const phoneEl = document.getElementById('candidatePhone');
    if (phoneEl) phoneEl.value = candidate.phoneNumber || '';

    const groupSelect = document.getElementById('candidateGroupId');
    if (groupSelect && candidate.groupId) {
        groupSelect.value = candidate.groupId;
    }

    const passInput = document.getElementById('candidatePassword');
    if (passInput) {
        passInput.value = '';
        passInput.required = false;
        passInput.removeAttribute('minlength');
    }
    const helpEl = document.getElementById('passwordHelp');
    if (helpEl) helpEl.classList.remove('d-none');
    const labelEl = document.getElementById('candidateModalLabel');
    if (labelEl) labelEl.innerHTML = '<i class="material-symbols-rounded text-sm me-2">edit</i><span>Edit Nafis Candidate</span>';

    const modal = getCandidateModalInstance();
    if (modal) modal.show();
}

async function saveCandidateForm(e) {
    e.preventDefault();

    const id = document.getElementById('candidateId').value;
    const name = document.getElementById('candidateName').value.trim();
    const nafisCode = document.getElementById('candidateNafisCode').value.trim();
    const email = document.getElementById('candidateEmail').value.trim();
    const phoneNumber = document.getElementById('candidatePhone').value.trim();
    const groupId = document.getElementById('candidateGroupId').value;
    const password = document.getElementById('candidatePassword').value;

    if (!groupId) {
        alert('Please select a group for this candidate.');
        return;
    }

    const payload = {
        name,
        email,
        phoneNumber,
        nafisCode,
        groupId: Number(groupId)
    };

    if (password) {
        payload.password = password;
    }

    const saveBtn = document.getElementById('saveCandidateBtn');
    if (saveBtn) saveBtn.disabled = true;

    try {
        let res;
        if (id) {
            res = await fetch(`${CANDIDATES_API}/${id}`, {
                method: 'PUT',
                headers: authHeader,
                body: JSON.stringify(payload)
            });
        } else {
            if (!password || password.length < 6) {
                alert('Password must be at least 6 characters.');
                if (saveBtn) saveBtn.disabled = false;
                return;
            }
            res = await fetch(CANDIDATES_API, {
                method: 'POST',
                headers: authHeader,
                body: JSON.stringify(payload)
            });
        }

        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.message || 'Failed to save candidate');
        }

        const modal = getCandidateModalInstance();
        if (modal) modal.hide();

        await loadGroups();
        await loadCandidates();
    } catch (err) {
        console.error('Error saving candidate:', err);
        alert(err.message || 'Error saving candidate');
    } finally {
        if (saveBtn) saveBtn.disabled = false;
    }
}

async function toggleCandidateStatus(id, method) {
    const url = method === 'PATCH' ? `${CANDIDATES_API}/${id}/reactivate` : `${CANDIDATES_API}/${id}`;
    try {
        const res = await fetch(url, {
            method: method,
            headers: authHeader
        });

        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.message || 'Action failed');
        }

        await loadCandidates();
    } catch (err) {
        console.error('Status toggle failed:', err);
        alert(err.message || 'Action failed');
    }
}

// ==========================================
// Exam Assignment
// ==========================================
function updateAssignCardStyles(selectedType) {
    const cardPsych = document.getElementById('cardPsychometric');
    const cardEmp = document.getElementById('cardEmployment');
    const radioPsych = document.getElementById('radioPsychometric');
    const radioEmp = document.getElementById('radioEmployment');

    if (selectedType === 'PSYCHOMETRIC') {
        if (radioPsych) radioPsych.checked = true;
        if (cardPsych) {
            cardPsych.style.borderColor = '#344767';
            cardPsych.style.backgroundColor = '#f8f9fa';
        }
        if (cardEmp) {
            cardEmp.style.borderColor = '#e9ecef';
            cardEmp.style.backgroundColor = '#ffffff';
        }
    } else {
        if (radioEmp) radioEmp.checked = true;
        if (cardEmp) {
            cardEmp.style.borderColor = '#2dce89';
            cardEmp.style.backgroundColor = '#f8f9fa';
        }
        if (cardPsych) {
            cardPsych.style.borderColor = '#e9ecef';
            cardPsych.style.backgroundColor = '#ffffff';
        }
    }
}

function initAssignExamModalEvents() {
    const confirmBtn = document.getElementById('confirmAssignExamBtn');

    if (confirmBtn) {
        confirmBtn.onclick = async () => {
            const candidateId = document.getElementById('assignCandidateId')?.value;
            const examType = 'EMPLOYMENT';

            if (!candidateId) {
                alert('Candidate ID is missing');
                return;
            }

            confirmBtn.disabled = true;
            const originalContent = confirmBtn.innerHTML;
            confirmBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-1" role="status"></span> Assigning...';

            try {
                const res = await fetch(`${API_BASE}/api/admin/attempts`, {
                    method: 'POST',
                    headers: authHeader,
                    body: JSON.stringify({
                        candidateId: Number(candidateId),
                        examType: examType
                    })
                });

                if (res.ok) {
                    const modal = getAssignModalInstance();
                    if (modal) modal.hide();
                    alert('اختبار التوظيف (Employment Assessment) successfully assigned!');
                    await loadCandidates();
                } else if (res.status === 409) {
                    alert('Candidate already has an active (non-scored) attempt for اختبار التوظيف (Employment Assessment).');
                } else {
                    const data = await res.json().catch(() => ({}));
                    alert(`Failed to assign assessment: ${data.message || res.statusText}`);
                }
            } catch (err) {
                console.error('Error assigning assessment:', err);
                alert('An error occurred while assigning assessment.');
            } finally {
                confirmBtn.disabled = false;
                confirmBtn.innerHTML = originalContent;
            }
        };
    }
}

function openAssignModal(candidateId, candidateName) {
    const idEl = document.getElementById('assignCandidateId');
    const nameEl = document.getElementById('assignCandidateName');
    if (idEl) idEl.value = candidateId;
    if (nameEl) nameEl.textContent = candidateName || `Candidate #${candidateId}`;

    const modal = getAssignModalInstance();
    if (modal) modal.show();
}

// ==========================================
// Score Inspection Modal
// ==========================================
async function openAdminScoreModal(token, candidateName) {
    try {
        const modalEl = document.getElementById('adminScoreModal');
        const modalBody = document.getElementById('adminScoreModalBody');
        const printBtn = document.getElementById('adminPrintReportBtn');

        if (!modalEl || !modalBody) return;

        modalBody.innerHTML = '<div class="text-center p-4"><div class="spinner-border text-primary" role="status"></div><p class="mt-2 text-sm text-secondary">Loading score report...</p></div>';

        const modalInstance = new bootstrap.Modal(modalEl);
        modalInstance.show();

        const res = await fetch(`${API_BASE}/api/admin/attempts/${token}/score`, {
            headers: authHeader
        });

        if (!res.ok) {
            throw new Error('Failed to load assessment score details.');
        }

        const score = await res.json();
        const isSdElevated = !!score.elevatedImpressionManagement;
        const sdRisk = score.socialDesirabilityRiskPct || 0;
        const isCtElevated = !!score.elevatedCentralTendency;
        const ctRate = score.centralTendencyRatePct || 0;

        let traitsHtml = (score.traitScores || []).map(t => {
            const maxScoreText = score.examType === 'EMPLOYMENT' ? '' : ' / 68.0';
            return `
            <div class="col-md-6 mb-2">
                <div class="p-2 border rounded bg-white">
                    <div class="d-flex justify-content-between text-xs font-weight-bold">
                        <span>${t.nameAr || t.traitCode}</span>
                        <span class="text-teal text-gradient">${t.scorePct}%</span>
                    </div>
                    <small class="text-xxs text-secondary">Raw: ${t.rawScore}${maxScoreText}</small>
                    <div class="progress progress-xs mt-1">
                        <div class="progress-bar bg-gradient-info" style="width: ${Math.min(100, Math.max(0, t.scorePct))}%;"></div>
                    </div>
                </div>
            </div>
            `;
        }).join('');

        let derailersHtml = (score.derailerCategoryScores || []).map(d => `
            <div class="col-md-4 mb-2">
                <div class="p-2 border rounded bg-white">
                    <div class="d-flex justify-content-between text-xs font-weight-bold">
                        <span>${d.nameAr || d.categoryCode}</span>
                        <span class="text-warning">${d.scorePct}%</span>
                    </div>
                    <small class="text-xxs text-secondary">Raw: ${d.rawScore} / 40.0</small>
                    <div class="progress progress-xs mt-1">
                        <div class="progress-bar bg-gradient-warning" style="width: ${Math.min(100, Math.max(0, d.scorePct))}%;"></div>
                    </div>
                </div>
            </div>
        `).join('');

        let gcatHtml = (score.gcatSubtestScores || []).map(g => {
            const totalItems = g.totalCount || (score.examType === 'EMPLOYMENT' ? 10 : 14);
            const weightLabel = score.examType === 'EMPLOYMENT' ? (g.subtest && g.subtest.includes('المجرد') ? ' (40%)' : ' (30%)') : '';
            return `
            <div class="col-md-4 mb-2">
                <div class="p-2 border rounded bg-white text-center">
                    <div class="text-xs font-weight-bold mb-1">${g.subtest}${weightLabel}</div>
                    <h6 class="mb-0 text-info">${g.scorePct}%</h6>
                    <small class="text-xxs text-secondary">${g.correctCount} / ${totalItems} correct</small>
                </div>
            </div>
            `;
        }).join('');

        modalBody.innerHTML = `
            <div class="text-center mb-4">
                <div class="d-flex justify-content-center align-items-center gap-2 mb-1">
                    <h5 class="mb-0">${candidateName || score.candidateName || 'Candidate'}</h5>
                    <span class="badge ${score.examType === 'EMPLOYMENT' ? 'bg-gradient-success' : 'bg-gradient-primary'} text-xxs">
                        ${score.examType === 'EMPLOYMENT' ? 'اختبار التوظيف (Employment)' : 'التقييم السيكومتري (Psychometric)'}
                    </span>
                </div>
                <p class="text-xs text-secondary mb-0">Token: <code>${token}</code> &bull; Scored At: ${new Date(score.scoredAt).toLocaleString()}</p>
            </div>

            <!-- Composite Card -->
            <div class="card bg-gradient-dark text-white p-3 mb-4 shadow-sm">
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <span class="text-xs text-white-50 text-uppercase">
                            ${score.examType === 'EMPLOYMENT' ? 'Overall Employment Composite Score' : 'Composite Aptitude Score'}
                        </span>
                        <h2 class="text-white mb-0 font-weight-bolder">${score.compositeScore}%</h2>
                        <small class="text-xs text-white-50">Percentile: P${score.percentile} &bull; Band: ${score.readinessBandLabelAr || score.readinessBand}</small>
                        ${score.cappedPenaltyPct && score.cappedPenaltyPct > 0 ? `
                            <div class="mt-2 text-xxs text-warning">
                                <i class="material-symbols-rounded text-xs align-middle">warning</i>
                                <strong>Validity Deduction:</strong> -${score.cappedPenaltyPct}% (Raw: ${score.rawCompositeScore}% &bull; Final: ${score.compositeScore}%)
                            </div>
                        ` : ''}
                    </div>
                    <div class="text-end">
                        <span class="badge bg-success">${score.readinessBandLabelAr ? score.readinessBandLabelAr + ' (' + score.readinessBand + ')' : score.readinessBand}</span>
                    </div>
                </div>
            </div>

            <!-- Response Validity Panel -->
            <div class="card p-3 mb-4 border border-light shadow-2xs">
                <h6 class="text-xs font-weight-bold text-dark mb-2">
                    <i class="material-symbols-rounded text-sm align-middle me-1">verified_user</i>
                    مؤشرات صدق وجودة الاستجابة (Response Validity)
                </h6>
                <div class="row g-2">
                    <div class="col-md-6">
                        <div class="p-2 border rounded ${isSdElevated ? 'bg-amber-light border-warning' : 'bg-light'} d-flex justify-content-between align-items-center">
                            <div>
                                <div class="text-xs font-weight-bold ${isSdElevated ? 'text-warning' : 'text-dark'}">
                                    مقياس التظاهر الاجتماعي
                                </div>
                                <small class="text-xxs text-secondary">${isSdElevated ? 'ميل مرتفع لإظهار صورة مثالية' : 'استجابات واقعية وتلقائية'}</small>
                            </div>
                            <span class="badge ${isSdElevated ? 'bg-gradient-warning' : 'bg-gradient-success'}">${sdRisk}%</span>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="p-2 border rounded ${isCtElevated ? 'bg-amber-light border-warning' : 'bg-light'} d-flex justify-content-between align-items-center">
                            <div>
                                <div class="text-xs font-weight-bold ${isCtElevated ? 'text-warning' : 'text-dark'}">
                                    مؤشر الوسطية (Central Tendency)
                                </div>
                                <small class="text-xxs text-secondary">${isCtElevated ? 'نزعة مرتفعة نحو الحياد' : 'استجابات متوازنة ومتمايزة'}</small>
                            </div>
                            <span class="badge ${isCtElevated ? 'bg-gradient-warning' : 'bg-gradient-success'}">${ctRate}%</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Battery Overall Summary -->
            <h6 class="text-xs font-weight-bold text-dark mb-2">Battery Scores Overview</h6>
            <div class="row g-2 mb-4">
                <div class="${score.examType === 'EMPLOYMENT' ? 'col-4' : 'col-3'} text-center p-2 border rounded">
                    <small class="text-xxs text-muted d-block">${score.examType === 'EMPLOYMENT' ? '01 • Competencies (30%)' : '01 • Personality (28%)'}</small>
                    <strong class="text-sm">${score.personalityScorePct}%</strong>
                    <span class="d-block text-xxs text-secondary">${score.examType === 'EMPLOYMENT' ? '40 items' : '140 items'}</span>
                </div>
                <div class="${score.examType === 'EMPLOYMENT' ? 'col-4' : 'col-3'} text-center p-2 border rounded">
                    <small class="text-xxs text-muted d-block">${score.examType === 'EMPLOYMENT' ? '02 • SJT (30%)' : '02 • SJT (22%)'}</small>
                    <strong class="text-sm">${score.sjtScorePct}%</strong>
                    <span class="d-block text-xxs text-secondary">${score.examType === 'EMPLOYMENT' ? '10 scenarios' : '16 scenarios'}</span>
                </div>
                ${score.examType === 'EMPLOYMENT' ? '' : `
                <div class="col-3 text-center p-2 border rounded">
                    <small class="text-xxs text-muted d-block">03 • Derailers (20%)</small>
                    <strong class="text-sm">${score.derailersEffectiveScorePct}%</strong>
                    <span class="d-block text-xxs text-secondary">60 items</span>
                </div>
                `}
                <div class="${score.examType === 'EMPLOYMENT' ? 'col-4' : 'col-3'} text-center p-2 border rounded">
                    <small class="text-xxs text-muted d-block">${score.examType === 'EMPLOYMENT' ? '03 • GCAT (40%)' : '04 • GCAT (30%)'}</small>
                    <strong class="text-sm">${score.cognitiveScorePct}%</strong>
                    <span class="d-block text-xxs text-secondary">${score.examType === 'EMPLOYMENT' ? '30 items' : '42 items'}</span>
                </div>
            </div>

            <!-- Traits / Competencies -->
            <h6 class="text-xs font-weight-bold text-dark mb-2">
                ${score.examType === 'EMPLOYMENT' ? 'Employment Competencies (12 Competencies)' : 'PQ10 Leadership Competencies (8 Traits + Social Desirability)'}
            </h6>
            <div class="row g-2 mb-3">
                ${traitsHtml}
                ${score.examType === 'EMPLOYMENT' ? '' : `
                <div class="col-12">
                    <div class="p-2 border rounded ${isSdElevated ? 'bg-amber-light border-warning' : 'bg-light'}">
                        <div class="d-flex justify-content-between text-xs font-weight-bold">
                            <span>التظاهر الاجتماعي (مقياس التظاهر الاجتماعي)</span>
                            <span class="${isSdElevated ? 'text-warning' : 'text-success'}">${sdRisk}% مخاطرة</span>
                        </div>
                        <small class="text-xxs text-secondary">SOCIAL_DESIRABILITY &bull; 4 items validity scale</small>
                        <div class="progress progress-xs mt-1">
                            <div class="progress-bar ${isSdElevated ? 'bg-gradient-warning' : 'bg-gradient-success'}" style="width: ${Math.min(100, Math.max(0, sdRisk))}%;"></div>
                        </div>
                    </div>
                </div>
                `}
            </div>

            ${score.examType === 'EMPLOYMENT' ? '' : `
            <!-- Derailers -->
            <h6 class="text-xs font-weight-bold text-dark mb-2">Derailer Risk Categories (6 Drivers)</h6>
            <div class="row g-2 mb-3">
                ${derailersHtml}
            </div>
            `}

            <!-- GCAT -->
            <h6 class="text-xs font-weight-bold text-dark mb-2">
                ${score.examType === 'EMPLOYMENT' ? 'GCAT Cognitive Subtests (30% Verbal, 30% Numerical, 40% Abstract)' : 'GCAT Cognitive Subtests'}
            </h6>
            <div class="row g-2 mb-4">
                ${gcatHtml}
            </div>

            <!-- PDF Download -->
            <div class="d-flex justify-content-end gap-2 pt-3 border-top">
                <a href="${API_BASE}/api/assessments/${encodeURIComponent(token)}/report/pdf" target="_blank" class="btn btn-sm btn-primary mb-0 d-flex align-items-center gap-1">
                    <i class="material-symbols-rounded text-sm">picture_as_pdf</i>
                    <span>Download Official PDF Report</span>
                </a>
            </div>
        `;

        if (printBtn) {
            printBtn.onclick = () => {
                const printWin = window.open('', '_blank');
                printWin.document.write(`
                    <html>
                    <head><title>Candidate Assessment Score - ${candidateName}</title></head>
                    <body style="font-family: sans-serif; padding: 20px;">
                        ${modalBody.innerHTML}
                    </body>
                    </html>
                `);
                printWin.document.close();
                printWin.print();
            };
        }

    } catch (err) {
        console.error('Failed to open score modal:', err);
        alert(err.message || 'Error loading score details.');
    }
}

// Expose globally for HTML onclick triggers
Object.assign(window, {
    openCreateCandidateModal,
    openGroupModal,
    openEditCandidateModal,
    loadCandidates,
    loadGroups
});
