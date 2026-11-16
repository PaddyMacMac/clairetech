<?php
declare(strict_types=1);

$pageTitles = [
    "/" => "ClaireTech.uk",
    "/ai-consultancy" => "AI consultancy",
    "/websites" => "Website plans and fixed-price packages",
    "/applications" => "Applications",
    "/portfolio" => "Portfolio",
    "/about" => "About us",
    "/contact" => "Discuss your project",
    "/faqs" => "Frequently asked questions",
    "/solutions" => "Digital solutions",
    "/privacy" => "Enquiry privacy",
];

$requestedPath = parse_url($_SERVER["REQUEST_URI"] ?? "/", PHP_URL_PATH);
$requestedRoute = rtrim(
    is_string($requestedPath) ? $requestedPath : "/",
    "/",
) ?: "/";

if ($requestedRoute === "/services") {
    header("Location: /", true, 301);
    exit();
}

if ($requestedRoute === "/packages") {
    header("Location: /websites", true, 301);
    exit();
}

if ($requestedRoute === "/work") {
    header("Location: /portfolio", true, 301);
    exit();
}

function clairetechRespondUnavailable(): void
{
    http_response_code(500);
    exit("The page is temporarily unavailable.");
}

function clairetechEscapeHtml(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8");
}

function clairetechLoadRouteDescriptions(): array
{
    $filePath = __DIR__ . "/seo-routes.json";
    $fileContents = file_get_contents($filePath);
    $routeDescriptions = is_string($fileContents)
        ? json_decode($fileContents, true)
        : null;

    if (!is_array($routeDescriptions)) {
        error_log("Unable to load ClaireTech SEO route descriptions.");
        clairetechRespondUnavailable();
    }

    return $routeDescriptions;
}

function clairetechReplaceTagAttribute(
    string $html,
    string $tagName,
    string $selectorName,
    string $selectorValue,
    string $attributeName,
    string $attributeValue,
): string {
    $tagPattern =
        '~<' .
        preg_quote($tagName, "~") .
        '\b(?=[^>]*\b' .
        preg_quote($selectorName, "~") .
        '\s*=\s*"' .
        preg_quote($selectorValue, "~") .
        '")[^>]*>~i';
    $attributePattern =
        '/(\b' .
        preg_quote($attributeName, "/") .
        '\s*=\s*")[^"]*(")/i';
    $matchedTags = 0;
    $updatedHtml = preg_replace_callback(
        $tagPattern,
        static function (array $tagMatches) use (
            $attributePattern,
            $attributeValue,
            &$matchedTags,
        ): string {
            $matchedTags++;
            $matchedAttributes = 0;
            $updatedTag = preg_replace_callback(
                $attributePattern,
                static function (array $attributeMatches) use (
                    $attributeValue,
                    &$matchedAttributes,
                ): string {
                    $matchedAttributes++;
                    return $attributeMatches[1] .
                        clairetechEscapeHtml($attributeValue) .
                        $attributeMatches[2];
                },
                $tagMatches[0],
                1,
            );

            if ($updatedTag === null || $matchedAttributes !== 1) {
                error_log("Unable to update ClaireTech page metadata.");
                clairetechRespondUnavailable();
            }

            return $updatedTag;
        },
        $html,
        1,
    );

    if ($updatedHtml === null || $matchedTags !== 1) {
        error_log("Unable to find ClaireTech page metadata in the HTML shell.");
        clairetechRespondUnavailable();
    }

    return $updatedHtml;
}

function clairetechReplaceTitle(string $html, string $title): string
{
    $updatedHtml = preg_replace_callback(
        '/<title\b[^>]*>.*?<\/title>/is',
        static fn(array $matches): string =>
            "<title>" . clairetechEscapeHtml($title) . "</title>",
        $html,
        1,
        $matchedTitles,
    );

    if ($updatedHtml === null || $matchedTitles !== 1) {
        error_log("Unable to update ClaireTech page title.");
        clairetechRespondUnavailable();
    }

    return $updatedHtml;
}

function clairetechRenderPage(
    string $html,
    string $title,
    string $description,
    string $canonicalUrl,
    bool $isKnownRoute,
): string {
    $html = clairetechReplaceTitle($html, $title);
    $html = clairetechReplaceTagAttribute(
        $html,
        "meta",
        "name",
        "description",
        "content",
        $description,
    );

    foreach (
        [
            "og:title" => $title,
            "og:description" => $description,
            "og:url" => $canonicalUrl,
        ]
        as $property => $value
    ) {
        $html = clairetechReplaceTagAttribute(
            $html,
            "meta",
            "property",
            $property,
            "content",
            $value,
        );
    }

    $html = clairetechReplaceTagAttribute(
        $html,
        "link",
        "rel",
        "canonical",
        "href",
        $canonicalUrl,
    );

    if (!$isKnownRoute) {
        $html = str_replace(
            "</head>",
            '<meta name="robots" content="noindex"></head>',
            $html,
        );
    }

    return $html;
}

$routeDescriptions = clairetechLoadRouteDescriptions();
$route = $requestedRoute;
$isKnownRoute = isset($pageTitles[$route]);

if (!$isKnownRoute) {
    http_response_code(404);
}

$pageTitle = $route === "/"
    ? "ClaireTech.uk"
    : ($pageTitles[$route] ?? "Page not found") . " | ClaireTech.uk";
$pageDescription =
    $routeDescriptions[$route] ?? "The requested page could not be found.";
$canonicalPath = $isKnownRoute ? $route : "/";
$canonicalUrl = "https://clairetech.uk" . $canonicalPath;
$html = file_get_contents(__DIR__ . "/index.html");

if (!is_string($html)) {
    error_log("Unable to load the ClaireTech HTML shell.");
    clairetechRespondUnavailable();
}

header("Content-Type: text/html; charset=utf-8");
header("Cache-Control: no-cache, max-age=0, must-revalidate");
echo clairetechRenderPage(
    $html,
    $pageTitle,
    $pageDescription,
    $canonicalUrl,
    $isKnownRoute,
);
