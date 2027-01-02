<?php
declare(strict_types=1);

require_once __DIR__ . "/includes/jsonResponse.php";
require_once __DIR__ . "/includes/contactRequest.php";
require_once __DIR__ . "/includes/enquiryRateLimit.php";
require_once __DIR__ . "/includes/enquiryMailer.php";

header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-store");

$requestData = readContactRequest();
if (trim($requestData["website"] ?? "") !== "") {
    respondWithJson(200, true, "Thank you for your enquiry.");
}

$contactDetails = validateContactDetails($requestData);
$mailConfig = getEnquiryMailConfig();

if (hasExceededEnquiryRateLimit()) {
    respondWithJson(
        429,
        false,
        "Please wait a few minutes before sending another enquiry.",
    );
}

if (!sendEnquiryEmail($contactDetails, $mailConfig)) {
    error_log("ClaireTech enquiry email could not be sent.");
    respondWithJson(
        503,
        false,
        "We could not submit your enquiry. Please try again shortly.",
    );
}

respondWithJson(200, true, "Your enquiry has been submitted.");
