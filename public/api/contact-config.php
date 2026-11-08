<?php
// Configure these environment variables in your hosting control panel.
// CLAIRETECH_ENQUIRY_TO: inbox that should receive website enquiries.
// CLAIRETECH_ENQUIRY_FROM: sender address on clairetech.uk, authenticated by your host.
return [
    "recipient" => getenv("CLAIRETECH_ENQUIRY_TO") ?: "info@clairetech.uk",
    "from" => getenv("CLAIRETECH_ENQUIRY_FROM") ?: "info@clairetech.uk",
];
