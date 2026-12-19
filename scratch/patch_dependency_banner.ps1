$file = "C:\Users\user\.gemini\antigravity\scratch\funding-easy\js\views\EntrepreneurDashboardView.js"
$content = Get-Content $file -Raw
$content = $content -replace '\$\{this\.getDependencyBannerHtml\(\)\}', '${this.getGlobalBannerHtml()}'
Set-Content $file $content
