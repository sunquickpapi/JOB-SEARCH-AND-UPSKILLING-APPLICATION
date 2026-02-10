# PowerShell script to add accessibility imports to remaining pages

$pages = @(
    "profile.html",
    "community.html",
    "skills.html",
    "savedjobs.html",
    "sentapplication.html",
    "notifications.html"
)

$accessibilityImports = @"
    <!-- Load Accessibility Module -->
    <link rel="stylesheet" href="accessibility-highcontrast.css">
    <script src="accessibility.js"></script>
"@

$ariaLiveRegion = @"

        <!-- ARIA Live Region for Screen Reader Announcements -->
        <div id="ariaLiveRegion" role="status" aria-live="polite" aria-atomic="true" class="sr-only" style="position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;"></div>
"@

foreach ($page in $pages) {
    $filePath = "C:\Users\60197\OneDrive\Desktop\ICT JOB APPLICATION APPS\$page"
    
    if (Test-Path $filePath) {
        $content = Get-Content $filePath -Raw
        
        # Add accessibility imports after Lucide icons script
        if ($content -notmatch "accessibility\.js") {
            $content = $content -replace '(<script src="https://unpkg\.com/lucide@latest[^>]*></script>)', "`$1`r`n$accessibilityImports"
        }
        
        # Add ARIA live region after header closing tag
        if ($content -notmatch "ariaLiveRegion") {
            $content = $content -replace '(</header>\s*\r?\n)', "`$1$ariaLiveRegion`r`n"
        }
        
        Set-Content -Path $filePath -Value $content -NoNewline
        Write-Host "Updated $page" -ForegroundColor Green
    } else {
        Write-Host "File not found: $page" -ForegroundColor Red
    }
}

Write-Host "`nAccessibility features added to all pages!" -ForegroundColor Cyan
