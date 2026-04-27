<#
SmartWealth AI - Phase 1 deploy script (Windows PowerShell)
============================================================

Pre-requisites:
  1. AWS CLI v2 installed and `aws sso login` already done (see infra/aws/README.md).
  2. Default region = ap-southeast-1.
  3. Bedrock model access enabled for anthropic.claude-3-haiku-20240307-v1:0.

Usage:
  cd infra\aws
  .\deploy.ps1                 # first deploy (creates everything)
  .\deploy.ps1 -OnlyCode       # quick re-deploy when only Python code changed
#>

[CmdletBinding()]
param(
  [string]$ProjectName = "smartwealth",
  [string]$Region = "ap-southeast-1",
  [string]$Profile = $env:AWS_PROFILE,
  [switch]$OnlyCode
)

$ErrorActionPreference = "Stop"
$RepoRoot = (Resolve-Path "$PSScriptRoot\..\..").Path
$Stack = "$ProjectName-stack"
$LambdaSrc = Join-Path $RepoRoot "services\risk-profile"
$Build = Join-Path $RepoRoot ".build"
$ZipPath = Join-Path $Build "risk-profile.zip"
$Template = Join-Path $PSScriptRoot "template.yaml"

function Invoke-Aws {
    param([Parameter(ValueFromRemainingArguments = $true)] [string[]]$Args)
    $extra = @()
    if ($Profile) { $extra += @("--profile", $Profile) }
    & aws @Args --region $Region @extra
    if ($LASTEXITCODE -ne 0) { throw "aws $($Args -join ' ') failed (exit $LASTEXITCODE)" }
}

# 1. Sanity check ------------------------------------------------------------
Write-Host "[1/5] Verifying AWS identity..." -ForegroundColor Cyan
Invoke-Aws sts get-caller-identity --output table

# 2. Build Lambda zip --------------------------------------------------------
Write-Host "[2/5] Packaging Lambda zip..." -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path $Build | Out-Null
if (Test-Path $ZipPath) { Remove-Item $ZipPath -Force }
Compress-Archive -Path (Join-Path $LambdaSrc "*.py") -DestinationPath $ZipPath -Force
Write-Host "    -> $ZipPath ($([math]::Round((Get-Item $ZipPath).Length / 1KB, 1)) KB)"

# 3. Deploy CloudFormation stack (skipped if -OnlyCode) ----------------------
if (-not $OnlyCode) {
    Write-Host "[3/5] Deploying CloudFormation stack '$Stack'..." -ForegroundColor Cyan
    Invoke-Aws cloudformation deploy `
        --template-file $Template `
        --stack-name $Stack `
        --parameter-overrides "ProjectName=$ProjectName" `
        --capabilities CAPABILITY_NAMED_IAM `
        --no-fail-on-empty-changeset
} else {
    Write-Host "[3/5] -OnlyCode flag set, skipping CloudFormation." -ForegroundColor Yellow
}

# 4. Upload code -------------------------------------------------------------
Write-Host "[4/5] Updating Lambda code..." -ForegroundColor Cyan
$LambdaName = "$ProjectName-risk-profile"
Invoke-Aws lambda update-function-code `
    --function-name $LambdaName `
    --zip-file "fileb://$ZipPath" `
    --output table | Out-Null

# 5. Show outputs ------------------------------------------------------------
Write-Host "[5/5] Stack outputs:" -ForegroundColor Cyan
$outputsJson = Invoke-Aws cloudformation describe-stacks --stack-name $Stack --query "Stacks[0].Outputs" --output json
$outputs = $outputsJson | ConvertFrom-Json
foreach ($o in $outputs) {
    Write-Host ("    {0,-22} {1}" -f $o.OutputKey, $o.OutputValue) -ForegroundColor Green
}

Write-Host ""
Write-Host "Deploy complete. Try it:" -ForegroundColor Cyan
$apiUrl = ($outputs | Where-Object { $_.OutputKey -eq "RecommendationUrl" }).OutputValue
Write-Host "  curl -X POST $apiUrl ``" -ForegroundColor Gray
Write-Host "       -H 'Content-Type: application/json' ``" -ForegroundColor Gray
Write-Host "       --data `"@$RepoRoot\infra\aws\sample-event.json`"" -ForegroundColor Gray
