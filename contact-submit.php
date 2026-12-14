<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');

function showContactError(int $status, string $message): never
{
    http_response_code($status);
    header('Content-Type: text/html; charset=utf-8');
    $page = file_get_contents(__DIR__ . '/contact.html');
    $error = '<p class="contact-error" role="alert">' . htmlspecialchars($message, ENT_QUOTES, 'UTF-8') . '</p>';
    echo str_replace('<!-- contact-feedback -->', $error, $page);
    exit;
}

function input(string $key, int $max, string $label, bool $required = false): string
{
    $raw = $_POST[$key] ?? '';
    if (!is_string($raw) || preg_match('//u', $raw) !== 1) {
        showContactError(422, 'Enter a valid value for ' . $label . '.');
    }
    $value = trim($raw);
    if (($required && $value === '') || strlen($value) > $max || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $value)) {
        showContactError(422, 'Check ' . $label . ' and try again.');
    }
    return $value;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    showContactError(405, 'Open the contact page and use the enquiry form.');
}
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 16000) {
    showContactError(413, 'Your enquiry is too long. Shorten your message and try again.');
}
if (input('website', 240, 'the enquiry') !== '') {
    showContactError(422, 'Your enquiry could not be accepted. Please email info@accolliance.com.');
}
if (input('consent', 3, 'privacy consent') !== 'yes') {
    showContactError(422, 'Confirm that we can use your information to respond to your enquiry.');
}

$name = input('name', 160, 'your name', true);
$email = input('email', 254, 'your email address', true);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    showContactError(422, 'Enter a valid email address.');
}
$firm = input('firm', 200, 'your firm name', true);
$phone = input('phone', 80, 'your phone number');
$service = input('service', 80, 'the service');
$services = array_column(json_decode(file_get_contents(__DIR__ . '/assets/services.json'), true, 512, JSON_THROW_ON_ERROR), 'name', 'slug');
if ($service !== '' && !isset($services[$service])) {
    showContactError(422, 'Choose a service from the list.');
}
$firmSize = input('firm_size', 100, 'your firm size');
$returnCount = input('returns_per_year', 9, 'returns per year');
if ($returnCount !== '' && !ctype_digit($returnCount)) {
    showContactError(422, 'Enter a whole number for returns per year.');
}
$software = input('tax_software', 240, 'your tax software');
$startDate = input('start_date', 10, 'your preferred start date');
if ($startDate !== '') {
    $date = DateTimeImmutable::createFromFormat('!Y-m-d', $startDate);
    if (!$date || $date->format('Y-m-d') !== $startDate) {
        showContactError(422, 'Enter a valid preferred start date.');
    }
}
$message = input('message', 4000, 'your message');

try {
    require __DIR__ . '/vendor/autoload.php';
    $webRoot = realpath($_SERVER['DOCUMENT_ROOT']);
    $configPath = $webRoot ? realpath(dirname($webRoot) . '/accolliance-private/smtp.php') : false;
    if (!$configPath || str_starts_with($configPath, $webRoot . DIRECTORY_SEPARATOR) || !is_readable($configPath)) {
        throw new RuntimeException('SMTP configuration unavailable');
    }
    $config = require $configPath;
    foreach (['host', 'username', 'password', 'from'] as $key) {
        if (!is_string($config[$key] ?? null) || $config[$key] === '') {
            throw new RuntimeException('SMTP configuration incomplete');
        }
    }
    $encryption = match ($config['encryption'] ?? '') {
        'ssl' => PHPMailer::ENCRYPTION_SMTPS,
        'tls' => PHPMailer::ENCRYPTION_STARTTLS,
        default => throw new RuntimeException('SMTP encryption required'),
    };
    $port = filter_var($config['port'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 65535]]);
    if ($port === false || !preg_match('/^[a-zA-Z0-9.-]+$/D', $config['host'])) {
        throw new RuntimeException('Invalid SMTP host or port');
    }

    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $config['host'];
    $mail->Port = $port;
    $mail->SMTPAuth = true;
    $mail->SMTPSecure = $encryption;
    $mail->Username = $config['username'];
    $mail->Password = $config['password'];
    $mail->Timeout = 15;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;
    $mail->setFrom($config['from'], 'Accolliance website');
    $mail->addAddress('info@accolliance.com');
    $mail->addReplyTo($email);
    $mail->Subject = 'Accolliance website enquiry';
    $mail->Body = implode("\n", [
        'Name: ' . $name,
        'Email: ' . $email,
        'Firm: ' . $firm,
        'Phone: ' . $phone,
        'Service: ' . ($services[$service] ?? ''),
        'Firm size: ' . $firmSize,
        'Returns per year: ' . $returnCount,
        'Tax software: ' . $software,
        'Preferred start date: ' . $startDate,
        'Privacy consent: Yes',
        '',
        $message,
    ]);
    $mail->send();
} catch (Throwable) {
    error_log('Accolliance contact enquiry: SMTP delivery failed or configuration unavailable.');
    showContactError(503, 'We could not send your enquiry. Try again later or email info@accolliance.com.');
}

header('Location: /thank-you.html', true, 303);
exit;
