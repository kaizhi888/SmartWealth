# SmartWealth AI · AWS Phase 1 — step-by-step

You will deploy:

```
HTTP API Gateway   ──▶   Lambda (Python 3.12)   ──▶   Bedrock (Claude 3 Haiku)
                              │
                              └────▶   DynamoDB audit table
```

Region: **ap-southeast-1** (Singapore). Estimated cost: **< RM 0.50/day** at hackathon traffic (Lambda + DynamoDB on-demand are free-tier; Bedrock Haiku ≈ USD 0.00025 per call).

---

## Step 1 · Install AWS CLI v2 (one-time)

```powershell
winget install -e --id Amazon.AWSCLI
# OR download MSI: https://awscli.amazonaws.com/AWSCLIV2.msi
aws --version       # expect: aws-cli/2.x.x …
```

If `winget` is missing, double-click the MSI link above.

---

## Step 2 · Log in via SSO (you have a `finhack` SSO session)

Your AWS console URL was something like
`https://d-xxxxxxxx.awsapps.com/start#/` — get that **start URL** from the
hackathon organiser (or copy it from your AWS browser tab → top-right account
menu → "Command line or programmatic access").

```powershell
aws configure sso
# SSO session name (Recommended): finhack
# SSO start URL:                  https://<your-org>.awsapps.com/start
# SSO region:                     ap-southeast-1
# SSO registration scopes:        sso:account:access            (default - press Enter)
# (browser opens, click Allow)
# Choose the AWS account you saw in the screenshot (3168-6575-7323)
# Choose role:                    finhack_lsbUsersPS
# CLI default client Region:      ap-southeast-1
# CLI default output format:      json
# CLI profile name:               smartwealth
```

Now refresh tokens any time with one command:

```powershell
aws sso login --profile smartwealth
$env:AWS_PROFILE = "smartwealth"
aws sts get-caller-identity        # confirm: shows your federated user
```

---

## Step 3 · Enable Bedrock model access (one-time, manual)

Bedrock requires you to opt-in to each model. **This is a console step.**

1. Open **https://ap-southeast-1.console.aws.amazon.com/bedrock/home?region=ap-southeast-1#/modelaccess**
2. Click **Manage model access** (top right).
3. Tick **Anthropic → Claude 3 Haiku**.
4. Click **Request model access** (granted in seconds for Haiku in `ap-southeast-1`).

> If Anthropic models aren't available in `ap-southeast-1` for your account,
> use `amazon.titan-text-express-v1` instead — open `template.yaml` and change
> the `BedrockModelId` parameter. The Lambda code will work either way.

Verify from the CLI:

```powershell
aws bedrock list-foundation-models --query "modelSummaries[?contains(modelId,'haiku')].modelId" --output table
```

---

## Step 4 · Deploy

From the repo root:

```powershell
cd infra\aws
.\deploy.ps1
```

The script will:

1. `aws sts get-caller-identity` (sanity check)
2. Zip `services/risk-profile/lambda_function.py`
3. `aws cloudformation deploy` (creates Lambda role, function, log group, DynamoDB table, HTTP API, route, stage, permissions)
4. `aws lambda update-function-code` (upload your zip)
5. Print the **RecommendationUrl** — copy this.

Subsequent code-only re-deploys:

```powershell
.\deploy.ps1 -OnlyCode      # ~5 seconds, just re-uploads the zip
```

---

## Step 5 · Test it

```powershell
$url = (aws cloudformation describe-stacks --stack-name smartwealth-stack `
        --query "Stacks[0].Outputs[?OutputKey=='RecommendationUrl'].OutputValue" --output text)

curl -X POST $url `
     -H "Content-Type: application/json" `
     --data "@sample-event.json"
```

Expected response:

```json
{
  "auditId": "…",
  "profileType": "Balanced Builder",
  "riskScore": 48,
  "suitabilityScore": 56,
  "allocation": [ … ],
  "explanation": "Your Balanced Builder portfolio reflects …",
  "explanationSource": "bedrock",
  "createdAt": "2026-04-25T07:01:23.…"
}
```

Inspect the audit row:

```powershell
aws dynamodb scan --table-name smartwealth-audit --max-items 5
```

Tail Lambda logs live:

```powershell
aws logs tail /aws/lambda/smartwealth-risk-profile --follow
```

---

## Step 6 · (Next) wire the Next.js app to this API

Once deployment succeeds, share the `RecommendationUrl` with me and I will:

1. Create `lib/api.ts` that calls it from the browser.
2. Update `components/PersonaContext.tsx` to optionally fetch live recommendations.
3. Add a **"Live AWS"** badge on the dashboard when the call succeeds.

---

## Cleanup (when you're done)

```powershell
aws cloudformation delete-stack --stack-name smartwealth-stack
```

This removes Lambda, API, DynamoDB and IAM role. Bedrock model access stays opted-in (free).

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| `An error occurred (AccessDenied)` from `aws sts get-caller-identity` | `aws sso login --profile smartwealth` (token expired). |
| Lambda returns `explanationSource: "fallback"` | Bedrock model access not yet granted, OR your role lacks `bedrock:InvokeModel`. The CFN template grants it; just re-check Step 3. |
| `ResourceNotFoundException` on first deploy | The `update-function-code` step ran before `cloudformation deploy` completed. Re-run `.\deploy.ps1`. |
| Permission denied creating IAM role | Your hackathon SSO role may forbid `iam:CreateRole`. Ask organiser to attach `IAMFullAccess` to the SSO permission set, OR use the pre-created role pattern (ask me — I'll switch the template). |
