<?php
/**
 * Accolliance SQLite Database Bootstrap
 * Zero-config file-based database for Contact Us enquiries and Admin Panel auth.
 */

function accolliance_get_db(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $dataDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'data';
    if (!is_dir($dataDir)) {
        mkdir($dataDir, 0755, true);
    }

    $htaccessPath = $dataDir . DIRECTORY_SEPARATOR . '.htaccess';
    if (!file_exists($htaccessPath)) {
        @file_put_contents(
            $htaccessPath,
            "<IfModule mod_authz_core.c>\n    Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n    Order allow,deny\n    Deny from all\n</IfModule>\n"
        );
    }

    $dbPath = $dataDir . DIRECTORY_SEPARATOR . 'accolliance.sqlite';
    $pdo = new PDO('sqlite:' . $dbPath, null, null, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);

    $pdo->exec(
        'CREATE TABLE IF NOT EXISTS enquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            firm TEXT NOT NULL,
            phone TEXT NOT NULL DEFAULT "",
            service TEXT NOT NULL DEFAULT "",
            message TEXT NOT NULL DEFAULT "",
            consent INTEGER NOT NULL DEFAULT 1,
            human_check INTEGER NOT NULL DEFAULT 1,
            status TEXT NOT NULL DEFAULT "New",
            ip_address TEXT NOT NULL DEFAULT "",
            created_at TEXT NOT NULL
        )'
    );

    $pdo->exec(
        'CREATE TABLE IF NOT EXISTS admin_users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            updated_at TEXT NOT NULL
        )'
    );

    // Seed default admin account if none exists
    $count = (int) $pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
    if ($count === 0) {
        $stmt = $pdo->prepare('INSERT INTO admin_users (username, password_hash, updated_at) VALUES (:u, :h, :t)');
        $stmt->execute([
            ':u' => 'admin',
            ':h' => password_hash('Accolliance@2026', PASSWORD_DEFAULT),
            ':t' => gmdate('Y-m-d H:i:s'),
        ]);
    }

    return $pdo;
}
