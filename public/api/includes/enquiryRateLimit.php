<?php
declare(strict_types=1);

function hasExceededEnquiryRateLimit(): bool
{
    session_start([
        "cookie_httponly" => true,
        "cookie_samesite" => "Lax",
        "cookie_secure" => !empty($_SERVER["HTTPS"]) && $_SERVER["HTTPS"] !== "off",
    ]);

    $currentTime = time();
    $recentAttempts = array_values(
        array_filter($_SESSION["enquiry_attempts"] ?? [], static function (
            $attemptTime,
        ) use ($currentTime) {
            return $attemptTime > $currentTime - 600;
        }),
    );

    if (count($recentAttempts) >= 5) {
        session_write_close();
        return true;
    }

    $recentAttempts[] = $currentTime;
    $_SESSION["enquiry_attempts"] = $recentAttempts;
    session_write_close();

    return false;
}
