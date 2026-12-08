<?php
declare(strict_types=1);

// Pages are prerendered to static files at build time (index.html,
// websites.html, ...) and Apache serves them directly (see .htaccess).
// This file only handles what is left over:
//   1. Old addresses, which get a permanent (301) redirect.
//   2. Addresses that do not exist, which get a real 404 status and a
//      noindex tag, so Google does not index them.

$requestedPath = parse_url($_SERVER["REQUEST_URI"] ?? "/", PHP_URL_PATH);
$route = rtrim(is_string($requestedPath) ? $requestedPath : "/", "/") ?: "/";

// Keep in step with the redirects in src/App.jsx.
$redirects = [
    "/services" => "/#services",
    "/packages" => "/websites",
    "/work" => "/examples",
    "/solutions" => "/applications",
    "/areas" => "/manchester",
    "/index.html" => "/",
];

if (isset($redirects[$route])) {
    header("Location: " . $redirects[$route], true, 301);
    exit();
}

header("Content-Type: text/html; charset=utf-8");
header("Cache-Control: no-cache, max-age=0, must-revalidate");

// Safety net: if Apache did not serve the prerendered page itself, serve it
// from here rather than showing an error.
$pageFile = __DIR__ . "/" . ($route === "/" ? "index" : ltrim($route, "/")) . ".html";

if (preg_match('~^[a-z0-9-]+$~', basename($pageFile, ".html")) === 1 && is_file($pageFile)) {
    readfile($pageFile);
    exit();
}

$shell = __DIR__ . "/app-shell.html";

if (!is_file($shell)) {
    error_log("ClaireTech app-shell.html is missing.");
    http_response_code(500);
    exit("The page is temporarily unavailable.");
}

http_response_code(404);
header("X-Robots-Tag: noindex, follow");
readfile($shell);
