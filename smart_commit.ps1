# ============================================
# Smart Git Commit Script
# ============================================
# This script commits a specific number of files with a custom date
# and pushes them in batches to avoid memory issues

param(
    [string]$CommitDate = "2026-02-11 18:07:00",
    [int]$MaxFiles = 100,
    [int]$BatchSize = 20,
    [switch]$DryRun = $false
)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Smart Git Commit Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Commit Date: $CommitDate" -ForegroundColor Yellow
Write-Host "Max Files: $MaxFiles" -ForegroundColor Yellow
Write-Host "Batch Size: $BatchSize" -ForegroundColor Yellow
Write-Host "Dry Run: $DryRun" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Set the committer date
$env:GIT_COMMITTER_DATE = $CommitDate
$env:GIT_AUTHOR_DATE = $CommitDate

# Get list of staged files (if any) and unstaged files
$stagedFiles = git diff --cached --name-only
$unstagedFiles = git diff --name-only
$untrackedFiles = git ls-files --others --exclude-standard

# Combine all files
$allFiles = @()
if ($stagedFiles) { $allFiles += $stagedFiles }
if ($unstagedFiles) { $allFiles += $unstagedFiles }
if ($untrackedFiles) { $allFiles += $untrackedFiles }

# Remove duplicates and get unique files
$allFiles = $allFiles | Select-Object -Unique

$totalAvailable = $allFiles.Count
Write-Host "Found $totalAvailable files to commit" -ForegroundColor Green

if ($totalAvailable -eq 0) {
    Write-Host "No files to commit. Exiting." -ForegroundColor Red
    exit
}

# Limit to MaxFiles
$filesToCommit = $allFiles | Select-Object -First $MaxFiles
$actualCount = $filesToCommit.Count

Write-Host "Will commit $actualCount files" -ForegroundColor Green
Write-Host ""

if ($DryRun) {
    Write-Host "DRY RUN MODE - No actual commits will be made" -ForegroundColor Magenta
    Write-Host ""
    Write-Host "Files that would be committed:" -ForegroundColor Magenta
    $filesToCommit | ForEach-Object { Write-Host "  - $_" -ForegroundColor Gray }
    exit
}

$commitCount = 0
$pushCount = 0

foreach ($file in $filesToCommit) {
    if (Test-Path $file) {
        $commitCount++
        Write-Host "[$commitCount/$actualCount] Committing: $file" -ForegroundColor Cyan
        
        # Add the file
        git add "$file" 2>&1 | Out-Null
        
        # Commit with the specified date
        git commit --date="$CommitDate" -m "Create $file" 2>&1 | Out-Null
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "  [OK] Committed successfully" -ForegroundColor Green
        } else {
            Write-Host "  [FAIL] Failed to commit" -ForegroundColor Red
        }
        
        # Push in batches to avoid memory issues
        if ($commitCount % $BatchSize -eq 0) {
            $pushCount++
            Write-Host ""
            Write-Host ">>> Pushing batch $pushCount (every $BatchSize commits)..." -ForegroundColor Yellow
            git push 2>&1 | Out-Null
            
            if ($LASTEXITCODE -eq 0) {
                Write-Host "  [OK] Pushed successfully" -ForegroundColor Green
                Write-Host ""
            } else {
                Write-Host "  [FAIL] Push failed - continuing anyway" -ForegroundColor Red
                Write-Host ""
            }
        }
    } else {
        Write-Host "[$commitCount/$actualCount] Skipping (not found): $file" -ForegroundColor Yellow
    }
}

# Final push for remaining commits
if ($commitCount % $BatchSize -ne 0) {
    Write-Host ""
    Write-Host ">>> Pushing final batch..." -ForegroundColor Yellow
    git push
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "  [OK] Pushed successfully" -ForegroundColor Green
    } else {
        Write-Host "  [FAIL] Push failed" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Summary" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Total commits: $commitCount" -ForegroundColor Green
Write-Host "Batches pushed: $([Math]::Ceiling($commitCount / $BatchSize))" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan

# Clean up environment variables
Remove-Item Env:\GIT_COMMITTER_DATE -ErrorAction SilentlyContinue
Remove-Item Env:\GIT_AUTHOR_DATE -ErrorAction SilentlyContinue