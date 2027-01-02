<?php
declare(strict_types=1);

function getEnquiryMailConfig(): array
{
    $mailConfig = require __DIR__ . "/../contact-config.php";

    if (
        !filter_var($mailConfig["recipient"] ?? "", FILTER_VALIDATE_EMAIL) ||
        !filter_var($mailConfig["from"] ?? "", FILTER_VALIDATE_EMAIL)
    ) {
        respondWithJson(
            503,
            false,
            "The enquiry form is temporarily unavailable. Please try again later.",
        );
    }

    return $mailConfig;
}

function sendEnquiryEmail(array $contactDetails, array $mailConfig): bool
{
    $body = "New ClaireTech website enquiry\n\n";
    $body .= "Name: {$contactDetails["name"]}\n";
    $body .= "Email: {$contactDetails["email"]}\n";
    $body .= "Service: {$contactDetails["service"]}\n\n";
    $body .= "{$contactDetails["message"]}\n";

    $headers = [
        "From: ClaireTech website <" . $mailConfig["from"] . ">",
        "Reply-To: " . $contactDetails["email"],
        "MIME-Version: 1.0",
        "Content-Type: text/plain; charset=UTF-8",
    ];

    return function_exists("mail") &&
        @mail(
            $mailConfig["recipient"],
            "New ClaireTech website enquiry",
            $body,
            implode("\r\n", $headers),
        );
}
