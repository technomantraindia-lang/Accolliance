<?php
/**
 * Accolliance Contact Form Handler
 * Validates submission, blocks automated spam, sends email, and redirects to thank-you page.
 */

// === CONFIGURATION ===
$recipientEmail = 'info@accolliance.com';
$fromEmail      = 'noreply@accolliance.com';
$redirectUrl    = 'thank-you.html';
$minSubmitSecs  = 2;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: contact.html');
    exit;
}

// 1. Spam check: Honeypot field (must remain empty)
$honeypot = trim($_POST['website'] ?? '');
if ($honeypot !== '') {
    // Silently redirect bots to thank-you or abort
    header('Location: ' . $redirectUrl);
    exit;
}

// 2. Spam check: Minimum elapsed time between page render and submission (when provided)
if (isset($_POST['form_loaded_at']) && $_POST['form_loaded_at'] !== '') {
    $loadedAt = (int) $_POST['form_loaded_at'];
    $now      = time();
    if ($loadedAt <= 0 || ($now - $loadedAt) < $minSubmitSecs || ($now - $loadedAt) > 86400) {
        http_response_code(400);
        echo 'Submission could not be verified. Please reload the contact page and try again.';
        exit;
    }
}

// 3. Collect and sanitize fields
$cleanLine = static function (string $val): string {
    return trim(str_replace(["\r", "\n"], ' ', $val));
};

$name           = $cleanLine((string) ($_POST['name'] ?? ''));
$emailRaw       = $cleanLine((string) ($_POST['email'] ?? ''));
$firm           = $cleanLine((string) ($_POST['firm'] ?? ''));
$phone          = $cleanLine((string) ($_POST['phone'] ?? ''));
$firmSize       = $cleanLine((string) ($_POST['firm_size'] ?? ''));
$returnsPerYear = $cleanLine((string) ($_POST['returns_per_year'] ?? ''));
$service        = $cleanLine((string) ($_POST['service'] ?? ''));
$startDate      = $cleanLine((string) ($_POST['start_date'] ?? ''));
$message        = trim((string) ($_POST['message'] ?? ''));
$consent        = isset($_POST['consent']) && $_POST['consent'] === '1';
$smsPrivacyAck  = isset($_POST['sms_privacy_ack']) && $_POST['sms_privacy_ack'] === '1';
$smsConsent     = isset($_POST['sms_consent']) && $_POST['sms_consent'] === '1';
$humanCheck     = isset($_POST['human_check']) && $_POST['human_check'] === '1';

$softwareList = [];
if (!empty($_POST['software']) && is_array($_POST['software'])) {
    foreach ($_POST['software'] as $sw) {
        $swClean = $cleanLine((string) $sw);
        if ($swClean !== '') {
            $softwareList[] = $swClean;
        }
    }
}
$softwareStr = $softwareList ? implode(', ', $softwareList) : 'Not specified';

// 4. Server-side validation
$errors = [];
if ($name === '' || mb_strlen($name) > 120) {
    $errors[] = 'Please enter your name.';
}
$email = filter_var($emailRaw, FILTER_VALIDATE_EMAIL);
if (!$email) {
    $errors[] = 'Please enter a valid email address.';
}
if ($firm === '' || mb_strlen($firm) > 160) {
    $errors[] = 'Please enter your firm name.';
}
if (!$smsPrivacyAck && !$consent) {
    $errors[] = 'Please acknowledge the SMS & Privacy notice before submitting.';
}
if (!$humanCheck) {
    $errors[] = 'Please confirm that you are not a robot.';
}

if (!empty($errors)) {
    http_response_code(422);
    echo '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Form Error | Accolliance</title></head><body style="font-family:sans-serif;padding:40px;max-width:600px;margin:auto;">';
    echo '<h2>Please check your submission</h2><ul>';
    foreach ($errors as $err) {
        echo '<li>' . htmlspecialchars($err, ENT_QUOTES, 'UTF-8') . '</li>';
    }
    echo '</ul><p><a href="contact.html">&larr; Back to Contact Form</a></p></body></html>';
    exit;
}

// 5. Build and send email
$subject = '[Accolliance Enquiry] ' . $firm . ' - ' . $name;
$bodyLines = [
    'New enquiry from the Accolliance website:',
    '',
    'Name: ' . $name,
    'Email: ' . $email,
    'Firm Name: ' . $firm,
    'Phone: ' . ($phone !== '' ? $phone : 'Not provided'),
    'Firm Size: ' . ($firmSize !== '' ? $firmSize : 'Not specified'),
    'Returns Per Year: ' . ($returnsPerYear !== '' ? $returnsPerYear : 'Not specified'),
    'Tax / Accounting Software: ' . $softwareStr,
    'Service of Interest: ' . ($service !== '' ? $service : 'Not specified'),
    'Preferred Start Date: ' . ($startDate !== '' ? $startDate : 'Not specified'),
    'SMS Privacy Acknowledged: ' . (($smsPrivacyAck || $consent) ? 'Yes' : 'No'),
    'SMS Conversational Consent: ' . ($smsConsent ? 'Yes' : 'No'),
    'Human Verification: ' . ($humanCheck ? 'Verified' : 'No'),
    '',
    'Message:',
    $message !== '' ? $message : '(No message provided)',
    '',
    'Submitted at: ' . gmdate('Y-m-d H:i:s') . ' UTC',
];
$body = implode("\r\n", $bodyLines);

$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Accolliance Website <' . $fromEmail . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'X-Mailer: PHP/' . phpversion(),
]);

@mail($recipientEmail, $subject, $body, $headers);

header('Location: ' . $redirectUrl);
exit;
