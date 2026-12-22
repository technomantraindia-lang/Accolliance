<?php
/**
 * Accolliance Backend Admin Panel
 * Displays Contact Us enquiries stored in SQLite with search, status management, CSV export, and auth.
 */

session_start();
require_once __DIR__ . '/includes/db.php';

$pdo = accolliance_get_db();

if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}
$csrfToken = $_SESSION['csrf_token'];

$flashSuccess = '';
$flashError   = '';

// Handle Logout
if (isset($_GET['action']) && $_GET['action'] === 'logout') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], $params['secure'], $params['httponly']);
    }
    session_destroy();
    header('Location: admin.php');
    exit;
}

// Handle Login POST
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['form_action'] ?? '') === 'login') {
    $username = trim((string) ($_POST['username'] ?? ''));
    $password = (string) ($_POST['password'] ?? '');

    $stmt = $pdo->prepare('SELECT id, username, password_hash FROM admin_users WHERE username = :u LIMIT 1');
    $stmt->execute([':u' => $username]);
    $user = $stmt->fetch();

    if ($user && password_verify($password, $user['password_hash'])) {
        session_regenerate_id(true);
        $_SESSION['admin_logged_in'] = true;
        $_SESSION['admin_id']        = (int) $user['id'];
        $_SESSION['admin_username']  = $user['username'];
        $_SESSION['csrf_token']      = bin2hex(random_bytes(32));
        header('Location: admin.php');
        exit;
    } else {
        $flashError = 'Invalid username or password.';
    }
}

$isLoggedIn = !empty($_SESSION['admin_logged_in']);

// Protected Actions
if ($isLoggedIn && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $postedToken = (string) ($_POST['csrf_token'] ?? '');
    if (!hash_equals($csrfToken, $postedToken)) {
        $flashError = 'Security token mismatch. Please refresh and try again.';
    } else {
        $action = (string) ($_POST['form_action'] ?? '');

        if ($action === 'update_status') {
            $id     = (int) ($_POST['id'] ?? 0);
            $status = (string) ($_POST['status'] ?? 'New');
            $allowedStatuses = ['New', 'In Progress', 'Contacted', 'Closed'];
            if ($id > 0 && in_array($status, $allowedStatuses, true)) {
                $stmt = $pdo->prepare('UPDATE enquiries SET status = :s WHERE id = :id');
                $stmt->execute([':s' => $status, ':id' => $id]);
                $flashSuccess = "Enquiry #$id status updated to \"$status\".";
            }
        } elseif ($action === 'delete_enquiry') {
            $id = (int) ($_POST['id'] ?? 0);
            if ($id > 0) {
                $stmt = $pdo->prepare('DELETE FROM enquiries WHERE id = :id');
                $stmt->execute([':id' => $id]);
                $flashSuccess = "Enquiry #$id deleted.";
            }
        } elseif ($action === 'change_password') {
            $currentPw = (string) ($_POST['current_password'] ?? '');
            $newPw     = (string) ($_POST['new_password'] ?? '');
            $confirmPw = (string) ($_POST['confirm_password'] ?? '');

            $stmt = $pdo->prepare('SELECT password_hash FROM admin_users WHERE id = :id LIMIT 1');
            $stmt->execute([':id' => (int) ($_SESSION['admin_id'] ?? 0)]);
            $row = $stmt->fetch();

            if (!$row || !password_verify($currentPw, $row['password_hash'])) {
                $flashError = 'Current password is incorrect.';
            } elseif (strlen($newPw) < 8) {
                $flashError = 'New password must be at least 8 characters.';
            } elseif ($newPw !== $confirmPw) {
                $flashError = 'New password and confirmation do not match.';
            } else {
                $upd = $pdo->prepare('UPDATE admin_users SET password_hash = :h, updated_at = :t WHERE id = :id');
                $upd->execute([
                    ':h'  => password_hash($newPw, PASSWORD_DEFAULT),
                    ':t'  => gmdate('Y-m-d H:i:s'),
                    ':id' => (int) $_SESSION['admin_id'],
                ]);
                $flashSuccess = 'Admin password updated successfully.';
            }
        }
    }
}

// Handle CSV Export
if ($isLoggedIn && isset($_GET['export']) && $_GET['export'] === 'csv') {
    $rows = $pdo->query('SELECT id, name, email, firm, phone, service, message, status, ip_address, created_at FROM enquiries ORDER BY id DESC')->fetchAll();
    header('Content-Type: text/csv; charset=UTF-8');
    header('Content-Disposition: attachment; filename="accolliance-enquiries-' . gmdate('Y-m-d') . '.csv"');
    $out = fopen('php://output', 'w');
    fputcsv($out, ['ID', 'Name', 'Email', 'Firm', 'Phone', 'Service', 'Message', 'Status', 'IP Address', 'Submitted At (UTC)']);
    foreach ($rows as $r) {
        fputcsv($out, [$r['id'], $r['name'], $r['email'], $r['firm'], $r['phone'], $r['service'], $r['message'], $r['status'], $r['ip_address'], $r['created_at']]);
    }
    fclose($out);
    exit;
}

// Fetch Dashboard Data
$searchQuery  = trim((string) ($_GET['q'] ?? ''));
$statusFilter = trim((string) ($_GET['status'] ?? ''));
$enquiries    = [];
$stats        = ['total' => 0, 'new' => 0, 'progress' => 0, 'contacted' => 0, 'closed' => 0];

if ($isLoggedIn) {
    $stats['total']     = (int) $pdo->query('SELECT COUNT(*) FROM enquiries')->fetchColumn();
    $stats['new']       = (int) $pdo->query("SELECT COUNT(*) FROM enquiries WHERE status = 'New'")->fetchColumn();
    $stats['progress']  = (int) $pdo->query("SELECT COUNT(*) FROM enquiries WHERE status = 'In Progress'")->fetchColumn();
    $stats['contacted'] = (int) $pdo->query("SELECT COUNT(*) FROM enquiries WHERE status = 'Contacted'")->fetchColumn();
    $stats['closed']    = (int) $pdo->query("SELECT COUNT(*) FROM enquiries WHERE status = 'Closed'")->fetchColumn();

    $where  = [];
    $params = [];
    if ($searchQuery !== '') {
        $where[] = '(name LIKE :q OR email LIKE :q OR firm LIKE :q OR phone LIKE :q OR service LIKE :q OR message LIKE :q)';
        $params[':q'] = '%' . $searchQuery . '%';
    }
    if ($statusFilter !== '' && in_array($statusFilter, ['New', 'In Progress', 'Contacted', 'Closed'], true)) {
        $where[] = 'status = :st';
        $params[':st'] = $statusFilter;
    }

    $sql = 'SELECT * FROM enquiries';
    if (!empty($where)) {
        $sql .= ' WHERE ' . implode(' AND ', $where);
    }
    $sql .= ' ORDER BY id DESC';

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $enquiries = $stmt->fetchAll();
}

function h(string $str): string
{
    return htmlspecialchars($str, ENT_QUOTES, 'UTF-8');
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Panel — Accolliance</title>
    <meta name="robots" content="noindex, nofollow">
    <link rel="shortcut icon" href="assets/img/favicon.svg">
    <link rel="stylesheet" href="assets/css/bootstrap.min.css">
    <link rel="stylesheet" href="assets/css/all.min.css">
    <style>
        body {
            background: #f1f5f9;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            color: #0f172a;
        }
        .admin-navbar {
            background: #083458;
            color: #ffffff;
            padding: 14px 0;
            box-shadow: 0 2px 12px rgba(8, 52, 88, 0.16);
        }
        .stat-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            padding: 20px;
            box-shadow: 0 4px 14px rgba(15, 23, 42, 0.03);
        }
        .stat-card .stat-label {
            font-size: 13px;
            font-weight: 600;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.4px;
        }
        .stat-card .stat-val {
            font-size: 30px;
            font-weight: 700;
            color: #083458;
            margin-top: 6px;
        }
        .panel-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 16px;
            box-shadow: 0 6px 20px rgba(15, 23, 42, 0.04);
        }
        .status-badge {
            display: inline-block;
            padding: 4px 10px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 600;
        }
        .status-New { background: #e0f2fe; color: #0369a1; }
        .status-InProgress { background: #fef3c7; color: #b45309; }
        .status-Contacted { background: #dcfce7; color: #15803d; }
        .status-Closed { background: #f1f5f9; color: #475569; }
        .btn-navy {
            background: #083458;
            color: #ffffff;
            border: none;
        }
        .btn-navy:hover {
            background: #0b4675;
            color: #ffffff;
        }
        .btn-teal {
            background: #28A09C;
            color: #ffffff;
            border: none;
        }
        .btn-teal:hover {
            background: #218985;
            color: #ffffff;
        }
        .table > :not(caption) > * > * {
            vertical-align: middle;
            padding: 14px 16px;
        }
    </style>
</head>
<body>

<?php if (!$isLoggedIn): ?>
    <div class="min-vh-100 d-flex align-items-center justify-content-center p-3">
        <div class="panel-card p-4 p-md-5" style="max-width: 430px; width: 100%;">
            <div class="text-center mb-4">
                <img src="assets/clientfile/Accolliance_Logo_Final.png" alt="Accolliance" style="height: 62px; width: auto; object-fit: contain;">
                <h1 class="h4 mt-3 mb-1 fw-bold" style="color: #083458;">Admin Panel</h1>
                <p class="text-muted small mb-0">Sign in to view Contact Us submissions</p>
            </div>

            <?php if ($flashError !== ''): ?>
                <div class="alert alert-danger py-2 small"><?php echo h($flashError); ?></div>
            <?php endif; ?>

            <form method="POST" action="admin.php">
                <input type="hidden" name="form_action" value="login">
                <div class="mb-3">
                    <label class="form-label small fw-semibold">Username</label>
                    <input type="text" name="username" class="form-control" required autofocus placeholder="admin">
                </div>
                <div class="mb-4">
                    <label class="form-label small fw-semibold">Password</label>
                    <input type="password" name="password" class="form-control" required placeholder="Enter password">
                </div>
                <button type="submit" class="btn btn-navy w-100 py-2 fw-semibold rounded-3">Sign In</button>
            </form>

            <div class="text-center mt-4">
                <a href="index.html" class="text-decoration-none small" style="color: #28A09C;">&larr; Back to Accolliance Website</a>
            </div>
        </div>
    </div>
<?php else: ?>
    <nav class="admin-navbar">
        <div class="container-fluid px-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div class="d-flex align-items-center gap-3">
                <span class="bg-white rounded-3 px-2 py-1 d-inline-flex align-items-center">
                    <img src="assets/clientfile/Accolliance_Logo_Final.png" alt="Accolliance" style="height: 36px; width: auto;">
                </span>
                <div>
                    <div class="fw-bold fs-5 lh-1">Enquiry Admin Panel</div>
                    <small style="color: rgba(255,255,255,0.75);">Signed in as <?php echo h((string) $_SESSION['admin_username']); ?></small>
                </div>
            </div>
            <div class="d-flex align-items-center gap-2">
                <a href="index.html" class="btn btn-sm btn-outline-light">View Website</a>
                <a href="admin.php?export=csv" class="btn btn-sm btn-teal"><i class="fa-solid fa-download me-1"></i> Export CSV</a>
                <button type="button" class="btn btn-sm btn-outline-light" data-bs-toggle="modal" data-bs-target="#passwordModal"><i class="fa-solid fa-key me-1"></i> Password</button>
                <a href="admin.php?action=logout" class="btn btn-sm btn-light text-danger fw-semibold"><i class="fa-solid fa-right-from-bracket me-1"></i> Logout</a>
            </div>
        </div>
    </nav>

    <div class="container-fluid px-4 py-4">
        <?php if ($flashSuccess !== ''): ?>
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                <?php echo h($flashSuccess); ?>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        <?php endif; ?>
        <?php if ($flashError !== ''): ?>
            <div class="alert alert-danger alert-dismissible fade show" role="alert">
                <?php echo h($flashError); ?>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        <?php endif; ?>

        <!-- Stats Row -->
        <div class="row g-3 mb-4">
            <div class="col-6 col-lg-3">
                <div class="stat-card">
                    <div class="stat-label">Total Enquiries</div>
                    <div class="stat-val"><?php echo $stats['total']; ?></div>
                </div>
            </div>
            <div class="col-6 col-lg-3">
                <div class="stat-card">
                    <div class="stat-label">New</div>
                    <div class="stat-val" style="color: #0369a1;"><?php echo $stats['new']; ?></div>
                </div>
            </div>
            <div class="col-6 col-lg-3">
                <div class="stat-card">
                    <div class="stat-label">In Progress / Contacted</div>
                    <div class="stat-val" style="color: #28A09C;"><?php echo $stats['progress'] + $stats['contacted']; ?></div>
                </div>
            </div>
            <div class="col-6 col-lg-3">
                <div class="stat-card">
                    <div class="stat-label">Closed</div>
                    <div class="stat-val" style="color: #475569;"><?php echo $stats['closed']; ?></div>
                </div>
            </div>
        </div>

        <!-- Filter & Table -->
        <div class="panel-card overflow-hidden">
            <div class="p-3 p-md-4 border-bottom bg-white d-flex flex-wrap align-items-center justify-content-between gap-3">
                <h2 class="h5 mb-0 fw-bold" style="color: #083458;">Contact Us Submissions</h2>
                <form method="GET" action="admin.php" class="d-flex flex-wrap align-items-center gap-2">
                    <input type="text" name="q" value="<?php echo h($searchQuery); ?>" class="form-control form-control-sm" style="min-width: 220px;" placeholder="Search name, email, firm, service...">
                    <select name="status" class="form-select form-select-sm" style="width: 150px;">
                        <option value="">All Statuses</option>
                        <?php foreach (['New', 'In Progress', 'Contacted', 'Closed'] as $st): ?>
                            <option value="<?php echo h($st); ?>" <?php echo $statusFilter === $st ? 'selected' : ''; ?>><?php echo h($st); ?></option>
                        <?php endforeach; ?>
                    </select>
                    <button type="submit" class="btn btn-sm btn-navy px-3">Filter</button>
                    <?php if ($searchQuery !== '' || $statusFilter !== ''): ?>
                        <a href="admin.php" class="btn btn-sm btn-outline-secondary">Reset</a>
                    <?php endif; ?>
                </form>
            </div>

            <div class="table-responsive">
                <table class="table table-hover mb-0">
                    <thead class="table-light">
                        <tr>
                            <th>#</th>
                            <th>Date (UTC)</th>
                            <th>Name &amp; Firm</th>
                            <th>Email &amp; Phone</th>
                            <th>Service</th>
                            <th>Message</th>
                            <th>Status</th>
                            <th class="text-end">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php if (empty($enquiries)): ?>
                            <tr>
                                <td colspan="8" class="text-center py-5 text-muted">
                                    <i class="fa-regular fa-inbox fs-2 d-block mb-2"></i>
                                    No contact enquiries found yet. Submissions from <strong>contact.html</strong> will appear here automatically.
                                </td>
                            </tr>
                        <?php else: ?>
                            <?php foreach ($enquiries as $row): ?>
                                <?php $statusClass = 'status-' . str_replace(' ', '', (string) $row['status']); ?>
                                <tr>
                                    <td class="fw-semibold text-muted">#<?php echo (int) $row['id']; ?></td>
                                    <td class="small text-muted text-nowrap"><?php echo h((string) $row['created_at']); ?></td>
                                    <td>
                                        <div class="fw-semibold" style="color: #083458;"><?php echo h((string) $row['name']); ?></div>
                                        <div class="small text-muted"><?php echo h((string) $row['firm']); ?></div>
                                    </td>
                                    <td>
                                        <div><a href="mailto:<?php echo h((string) $row['email']); ?>" class="text-decoration-none"><?php echo h((string) $row['email']); ?></a></div>
                                        <div class="small text-muted"><?php echo $row['phone'] !== '' ? h((string) $row['phone']) : '—'; ?></div>
                                    </td>
                                    <td><span class="badge bg-light text-dark border"><?php echo h((string) ($row['service'] !== '' ? $row['service'] : 'Not specified')); ?></span></td>
                                    <td style="max-width: 240px;">
                                        <div class="text-truncate small text-muted" title="<?php echo h((string) $row['message']); ?>">
                                            <?php echo $row['message'] !== '' ? h((string) $row['message']) : '—'; ?>
                                        </div>
                                    </td>
                                    <td>
                                        <form method="POST" action="admin.php" class="d-inline">
                                            <input type="hidden" name="csrf_token" value="<?php echo h($csrfToken); ?>">
                                            <input type="hidden" name="form_action" value="update_status">
                                            <input type="hidden" name="id" value="<?php echo (int) $row['id']; ?>">
                                            <select name="status" class="form-select form-select-sm <?php echo h($statusClass); ?>" onchange="this.form.submit()" style="width: 132px; font-weight: 600;">
                                                <?php foreach (['New', 'In Progress', 'Contacted', 'Closed'] as $st): ?>
                                                    <option value="<?php echo h($st); ?>" <?php echo $row['status'] === $st ? 'selected' : ''; ?>><?php echo h($st); ?></option>
                                                <?php endforeach; ?>
                                            </select>
                                        </form>
                                    </td>
                                    <td class="text-end text-nowrap">
                                        <button type="button"
                                                class="btn btn-sm btn-outline-primary view-btn"
                                                data-bs-toggle="modal"
                                                data-bs-target="#detailModal"
                                                data-id="<?php echo (int) $row['id']; ?>"
                                                data-name="<?php echo h((string) $row['name']); ?>"
                                                data-email="<?php echo h((string) $row['email']); ?>"
                                                data-firm="<?php echo h((string) $row['firm']); ?>"
                                                data-phone="<?php echo h((string) $row['phone']); ?>"
                                                data-service="<?php echo h((string) $row['service']); ?>"
                                                data-message="<?php echo h((string) $row['message']); ?>"
                                                data-status="<?php echo h((string) $row['status']); ?>"
                                                data-ip="<?php echo h((string) $row['ip_address']); ?>"
                                                data-date="<?php echo h((string) $row['created_at']); ?>">
                                            View
                                        </button>
                                        <form method="POST" action="admin.php" class="d-inline" onsubmit="return confirm('Delete enquiry #<?php echo (int) $row['id']; ?>?');">
                                            <input type="hidden" name="csrf_token" value="<?php echo h($csrfToken); ?>">
                                            <input type="hidden" name="form_action" value="delete_enquiry">
                                            <input type="hidden" name="id" value="<?php echo (int) $row['id']; ?>">
                                            <button type="submit" class="btn btn-sm btn-outline-danger">Delete</button>
                                        </form>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- Enquiry Detail Modal -->
    <div class="modal fade" id="detailModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content rounded-4 border-0 shadow">
                <div class="modal-header border-bottom">
                    <h5 class="modal-title fw-bold" style="color: #083458;">Enquiry <span id="mId"></span></h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body p-4">
                    <dl class="row mb-0 small">
                        <dt class="col-sm-4 text-muted">Name</dt><dd class="col-sm-8 fw-semibold" id="mName"></dd>
                        <dt class="col-sm-4 text-muted">Firm</dt><dd class="col-sm-8" id="mFirm"></dd>
                        <dt class="col-sm-4 text-muted">Email</dt><dd class="col-sm-8" id="mEmail"></dd>
                        <dt class="col-sm-4 text-muted">Phone</dt><dd class="col-sm-8" id="mPhone"></dd>
                        <dt class="col-sm-4 text-muted">Service</dt><dd class="col-sm-8" id="mService"></dd>
                        <dt class="col-sm-4 text-muted">Status</dt><dd class="col-sm-8" id="mStatus"></dd>
                        <dt class="col-sm-4 text-muted">Submitted (UTC)</dt><dd class="col-sm-8" id="mDate"></dd>
                        <dt class="col-sm-4 text-muted">IP Address</dt><dd class="col-sm-8" id="mIp"></dd>
                        <dt class="col-sm-12 text-muted mt-3">Message</dt>
                        <dd class="col-sm-12 mt-1"><div class="p-3 rounded bg-light border" id="mMessage" style="white-space: pre-wrap;"></div></dd>
                    </dl>
                </div>
            </div>
        </div>
    </div>

    <!-- Change Password Modal -->
    <div class="modal fade" id="passwordModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content rounded-4 border-0 shadow">
                <div class="modal-header border-bottom">
                    <h5 class="modal-title fw-bold" style="color: #083458;">Change Admin Password</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <form method="POST" action="admin.php">
                    <div class="modal-body p-4">
                        <input type="hidden" name="csrf_token" value="<?php echo h($csrfToken); ?>">
                        <input type="hidden" name="form_action" value="change_password">
                        <div class="mb-3">
                            <label class="form-label small fw-semibold">Current Password</label>
                            <input type="password" name="current_password" class="form-control" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label small fw-semibold">New Password (min 8 chars)</label>
                            <input type="password" name="new_password" class="form-control" minlength="8" required>
                        </div>
                        <div class="mb-0">
                            <label class="form-label small fw-semibold">Confirm New Password</label>
                            <input type="password" name="confirm_password" class="form-control" minlength="8" required>
                        </div>
                    </div>
                    <div class="modal-footer border-top">
                        <button type="button" class="btn btn-sm btn-outline-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-sm btn-navy px-3">Update Password</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <script src="assets/js/bootstrap.bundle.min.js"></script>
    <script>
        document.querySelectorAll('.view-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                document.getElementById('mId').textContent = '#' + btn.dataset.id;
                document.getElementById('mName').textContent = btn.dataset.name || '-';
                document.getElementById('mFirm').textContent = btn.dataset.firm || '-';
                document.getElementById('mEmail').textContent = btn.dataset.email || '-';
                document.getElementById('mPhone').textContent = btn.dataset.phone || 'Not provided';
                document.getElementById('mService').textContent = btn.dataset.service || 'Not specified';
                document.getElementById('mStatus').textContent = btn.dataset.status || 'New';
                document.getElementById('mDate').textContent = btn.dataset.date || '-';
                document.getElementById('mIp').textContent = btn.dataset.ip || '-';
                document.getElementById('mMessage').textContent = btn.dataset.message || '(No message provided)';
            });
        });
    </script>
<?php endif; ?>

</body>
</html>
