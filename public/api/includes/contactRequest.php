<?php
declare(strict_types=1);

require_once __DIR__ . "/jsonResponse.php";

function readContactRequest(): array
{
    if ($_SERVER["REQUEST_METHOD"] !== "POST") {
        header("Allow: POST");
        respondWithJson(
            405,
            false,
            "Please use the enquiry form to send your message.",
        );
    }

    if ((int) ($_SERVER["CONTENT_LENGTH"] ?? 0) > 16384) {
        respondWithJson(
            413,
            false,
            "Your message is too long. Please shorten it and try again.",
        );
    }

    if (stripos($_SERVER["CONTENT_TYPE"] ?? "", "application/json") !== 0) {
        respondWithJson(415, false, "Please refresh the page and try again.");
    }

    $origin = $_SERVER["HTTP_ORIGIN"] ?? "";
    if (
        $origin !== "" &&
        strtolower((string) parse_url($origin, PHP_URL_HOST)) !==
            strtolower(explode(":", $_SERVER["HTTP_HOST"] ?? "")[0])
    ) {
        respondWithJson(
            403,
            false,
            "Please send your enquiry from the ClaireTech website.",
        );
    }

    $requestData = json_decode(file_get_contents("php://input"), true);
    if (!is_array($requestData)) {
        respondWithJson(400, false, "Please check the form and try again.");
    }

    foreach (["name", "email", "service", "message", "website"] as $field) {
        if (isset($requestData[$field]) && !is_string($requestData[$field])) {
            respondWithJson(422, false, "Please check the form fields.");
        }
    }

    return $requestData;
}

function validateContactDetails(array $requestData): array
{
    $contactDetails = [
        "name" => trim($requestData["name"] ?? ""),
        "email" => trim($requestData["email"] ?? ""),
        "service" => trim($requestData["service"] ?? ""),
        "message" => trim($requestData["message"] ?? ""),
    ];

    if (
        $contactDetails["name"] === "" ||
        strlen($contactDetails["name"]) > 400 ||
        strlen($contactDetails["email"]) > 200 ||
        !filter_var($contactDetails["email"], FILTER_VALIDATE_EMAIL) ||
        preg_match('/[\r\n]/', $contactDetails["email"]) ||
        $contactDetails["message"] === "" ||
        strlen($contactDetails["message"]) > 20000 ||
        strlen($contactDetails["service"]) > 200
    ) {
        respondWithJson(
            422,
            false,
            "Please enter your name, a valid email address and a message.",
        );
    }

    return $contactDetails;
}
