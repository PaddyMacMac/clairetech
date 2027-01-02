<?php
declare(strict_types=1);

function respondWithJson(int $status, bool $ok, string $message): void
{
    http_response_code($status);
    echo json_encode(["ok" => $ok, "message" => $message]);
    exit();
}
