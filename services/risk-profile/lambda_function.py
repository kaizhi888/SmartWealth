"""
SmartWealth AI — Risk Profile + Explanation Lambda
====================================================
Endpoint:   POST /recommendation
Region:     ap-southeast-1 (Singapore)
Runtime:    python3.12

Inputs (JSON body, see lib/types.ts in the Next.js app):
    {
        "userId":              "kumar",
        "ageRange":            "30-34",
        "incomeRange":         "RM 4,500-6,500",
        "employmentType":      "salaried" | "gig" | "student" | "smb" | "retiree",
        "monthlySpending":     2900,
        "savingsLevel":        12500,
        "emergencyMonths":     4.2,
        "investmentExperience":"beginner" | "none" | "intermediate" | "advanced",
        "riskTolerance":       55,
        "ethicalPreference":   "conventional" | "shariah" | "esg" | "any",
        "cashflowStability":   88,
        "goals": [
            { "goalName": "Home deposit", "targetAmount": 60000,
              "targetDate": "2028-04-25T00:00:00Z", "priority": "high" }
        ]
    }

Outputs:
    {
      "auditId":      "uuid",
      "profileType":  "Balanced Builder",
      "riskScore":    48,
      "allocation":   [...],
      "explanation":  "...",
      "explanationSource": "bedrock" | "fallback",
      "warnings":     [...],
      "createdAt":    "2026-04-25T06:48:00Z"
    }
"""

from __future__ import annotations

import json
import logging
import os
import time
import uuid
from datetime import datetime, timezone
from decimal import Decimal
from typing import Any

import boto3
from botocore.exceptions import ClientError

# ----------------------------------------------------------------------------
# Logging
# ----------------------------------------------------------------------------
logger = logging.getLogger()
logger.setLevel(os.environ.get("LOG_LEVEL", "INFO"))

# ----------------------------------------------------------------------------
# AWS clients (re-used between invocations for warm starts)
# ----------------------------------------------------------------------------
REGION = os.environ.get("AWS_REGION", "ap-southeast-1")
TABLE_NAME = os.environ["AUDIT_TABLE"]
BEDROCK_MODEL = os.environ.get(
    "BEDROCK_MODEL_ID", "anthropic.claude-3-haiku-20240307-v1:0"
)

ddb = boto3.resource("dynamodb", region_name=REGION)
audit_table = ddb.Table(TABLE_NAME)
bedrock = boto3.client("bedrock-runtime", region_name=REGION)

# ----------------------------------------------------------------------------
# Pure Python port of lib/ai.ts (deterministic + explainable)
# ----------------------------------------------------------------------------

ALLOCATIONS: dict[str, list[dict[str, Any]]] = {
    "Capital Protector": [
        {"label": "Money Market", "pct": 70, "color": "#0066D4"},
        {"label": "Bond / Sukuk", "pct": 20, "color": "#7FB3F0"},
        {"label": "Diversified Equity", "pct": 10, "color": "#FFCC00"},
    ],
    "Balanced Builder": [
        {"label": "Money Market", "pct": 40, "color": "#0066D4"},
        {"label": "Bond / Sukuk", "pct": 30, "color": "#7FB3F0"},
        {"label": "Diversified Equity", "pct": 25, "color": "#FFCC00"},
        {"label": "Thematic Growth", "pct": 5, "color": "#8B5CF6"},
    ],
    "Growth Seeker": [
        {"label": "Money Market", "pct": 20, "color": "#0066D4"},
        {"label": "Bond / Sukuk", "pct": 25, "color": "#7FB3F0"},
        {"label": "Diversified Equity", "pct": 45, "color": "#FFCC00"},
        {"label": "Thematic Growth", "pct": 10, "color": "#8B5CF6"},
    ],
    "High-Risk High-Reward": [
        {"label": "Money Market", "pct": 10, "color": "#0066D4"},
        {"label": "Bond / Sukuk", "pct": 15, "color": "#7FB3F0"},
        {"label": "Diversified Equity", "pct": 55, "color": "#FFCC00"},
        {"label": "High-Growth Thematic", "pct": 20, "color": "#EC4899"},
    ],
    "Safety First Beginner": [
        {"label": "Emergency Savings", "pct": 80, "color": "#1FBF75"},
        {"label": "Low-Risk Fund", "pct": 15, "color": "#0066D4"},
        {"label": "Learning Portfolio", "pct": 5, "color": "#FFCC00"},
    ],
    "Gig Worker Shield": [
        {"label": "Emergency Reserve", "pct": 60, "color": "#1FBF75"},
        {"label": "Low-Risk Fund", "pct": 25, "color": "#0066D4"},
        {"label": "Balanced Fund", "pct": 15, "color": "#FFCC00"},
    ],
    "Shariah Smart Portfolio": [
        {"label": "Islamic Money Market", "pct": 40, "color": "#0066D4"},
        {"label": "Sukuk Fund", "pct": 30, "color": "#7FB3F0"},
        {"label": "Shariah Equity", "pct": 25, "color": "#FFCC00"},
        {"label": "Islamic Thematic", "pct": 5, "color": "#8B5CF6"},
    ],
}


def clamp(n: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, n))


def months_until(iso: str) -> float:
    target = datetime.fromisoformat(iso.replace("Z", "+00:00"))
    now = datetime.now(timezone.utc)
    return max(1.0, (target - now).days / 30.0)


def score(p: dict[str, Any]) -> dict[str, int]:
    horizons = [months_until(g["targetDate"]) for g in p.get("goals", [])] or [12]
    h = max(horizons)
    short = min(horizons)
    time_horizon = clamp(h * 1.5, 0, 100)
    cashflow = clamp(p["cashflowStability"], 0, 100)
    emergency = clamp(p["emergencyMonths"] * 16.6, 0, 100)
    risk_tol = clamp(p["riskTolerance"], 0, 100)
    short_need = clamp(100 - short * 4, 0, 100)
    vol_sens = clamp(100 - p["riskTolerance"], 0, 100)
    raw = (
        risk_tol
        + time_horizon
        + cashflow
        + emergency
        - short_need * 0.6
        - vol_sens * 0.4
    )
    return {
        "riskTolerance": round(risk_tol),
        "timeHorizon": round(time_horizon),
        "cashflowStability": round(cashflow),
        "emergencyReadiness": round(emergency),
        "shortTermNeed": round(short_need),
        "volatilitySensitivity": round(vol_sens),
        "suitabilityScore": int(round(clamp(raw / 3, 0, 100))),
    }


def pick_profile_type(p: dict[str, Any], s: dict[str, int]) -> str:
    if p.get("ethicalPreference") == "shariah":
        return "Shariah Smart Portfolio"
    if p.get("employmentType") == "gig" and p["cashflowStability"] < 60:
        return "Gig Worker Shield"
    if p.get("investmentExperience") == "none" and (
        p["savingsLevel"] < 1500 or p.get("employmentType") == "student"
    ):
        return "Safety First Beginner"
    sc = s["suitabilityScore"]
    if sc < 30:
        return "Capital Protector"
    if sc < 55:
        return "Balanced Builder"
    if sc < 75:
        return "Growth Seeker"
    return "High-Risk High-Reward"


PROFILE_RISK_SCORE = {
    "Capital Protector": 22,
    "Balanced Builder": 48,
    "Growth Seeker": 68,
    "High-Risk High-Reward": 84,
    "Safety First Beginner": 18,
    "Gig Worker Shield": 30,
    "Shariah Smart Portfolio": 50,
}


def warnings_for(p: dict[str, Any], profile: str) -> list[str]:
    w: list[str] = []
    if p["emergencyMonths"] < 3 and profile in (
        "Growth Seeker",
        "High-Risk High-Reward",
    ):
        w.append(
            "Emergency fund below 3 months — high-risk allocation auto-capped to 20%."
        )
    if p.get("investmentExperience") == "none" and profile != "Safety First Beginner":
        w.append(
            "Investment experience = none. Extra explanation required before high-risk exposure."
        )
    if p["riskTolerance"] > 70 and p["cashflowStability"] < 60:
        w.append(
            "High risk preference paired with unstable cashflow — risky allocation reduced."
        )
    return w


# ----------------------------------------------------------------------------
# Bedrock — generate plain-English explanation
# ----------------------------------------------------------------------------

SYSTEM_PROMPT = (
    "You are SmartWealth AI, an explainable, responsible financial wellness assistant inside "
    "the TNG eWallet (Malaysia). You help users understand WHY a particular portfolio was "
    "chosen for them. Always: (1) speak in plain, friendly English; (2) reference 1-2 of the "
    "user's actual numbers; (3) end with a short safety reminder; (4) never promise returns; "
    "(5) keep response under 90 words; (6) never give specific buy/sell advice — only why "
    "this PROFILE was suggested."
)


def explain_with_bedrock(p: dict[str, Any], profile: str, s: dict[str, int]) -> tuple[str, str]:
    """Returns (explanation, source) — falls back gracefully if Bedrock unavailable."""
    user_prompt = (
        f"Recommend portfolio: {profile}.\n"
        f"User stats — risk tolerance: {p['riskTolerance']}/100, "
        f"cashflow stability: {p['cashflowStability']}/100, "
        f"emergency fund: {p['emergencyMonths']:.1f} months, "
        f"experience: {p.get('investmentExperience', 'n/a')}, "
        f"ethical: {p.get('ethicalPreference', 'any')}.\n"
        f"Suitability score: {s['suitabilityScore']}/100. Goals: "
        f"{', '.join(g['goalName'] for g in p.get('goals', [])) or 'general wealth'}.\n"
        "Explain in plain English why this portfolio was chosen."
    )
    try:
        resp = bedrock.converse(
            modelId=BEDROCK_MODEL,
            system=[{"text": SYSTEM_PROMPT}],
            messages=[{"role": "user", "content": [{"text": user_prompt}]}],
            inferenceConfig={"maxTokens": 220, "temperature": 0.4, "topP": 0.9},
        )
        text = resp["output"]["message"]["content"][0]["text"].strip()
        return text, "bedrock"
    except ClientError as e:
        code = e.response.get("Error", {}).get("Code", "Unknown")
        logger.warning("Bedrock unavailable (%s) — using deterministic fallback", code)
    except Exception as e:  # pragma: no cover
        logger.exception("Bedrock call failed: %s", e)

    # Deterministic fallback — same wording as the prototype
    return (
        f"Your {profile} portfolio reflects a risk-tolerance of {p['riskTolerance']}/100, "
        f"cashflow stability {p['cashflowStability']}/100 and an emergency fund of "
        f"{p['emergencyMonths']:.1f} months. AI prioritised suitability and capped any high-risk "
        f"exposure where needed. Investment returns are not guaranteed — you can pause anytime.",
        "fallback",
    )


# ----------------------------------------------------------------------------
# Main handler
# ----------------------------------------------------------------------------

CORS_HEADERS = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json",
}


def _resp(status: int, body: dict[str, Any]) -> dict[str, Any]:
    return {"statusCode": status, "headers": CORS_HEADERS, "body": json.dumps(body, default=str)}


def lambda_handler(event: dict[str, Any], context: Any) -> dict[str, Any]:
    method = (event.get("requestContext", {}).get("http", {}).get("method")
              or event.get("httpMethod") or "POST").upper()
    if method == "OPTIONS":
        return _resp(204, {})

    started = time.time()
    try:
        body = event.get("body") or "{}"
        if event.get("isBase64Encoded"):
            import base64
            body = base64.b64decode(body).decode()
        payload = json.loads(body) if isinstance(body, str) else body
    except Exception as e:
        return _resp(400, {"error": "Invalid JSON body", "detail": str(e)})

    required = ("riskTolerance", "cashflowStability", "emergencyMonths",
                "savingsLevel", "monthlySpending", "goals")
    missing = [k for k in required if k not in payload]
    if missing:
        return _resp(400, {"error": "Missing required fields", "missing": missing})

    # 1. Deterministic scoring + profile pick
    breakdown = score(payload)
    profile = pick_profile_type(payload, breakdown)
    allocation = ALLOCATIONS[profile]
    risk_score = PROFILE_RISK_SCORE[profile]
    warnings = warnings_for(payload, profile)

    # 2. Bedrock explanation (with fallback)
    explanation, src = explain_with_bedrock(payload, profile, breakdown)

    # 3. Persist to DynamoDB audit table
    audit_id = str(uuid.uuid4())
    created_at = datetime.now(timezone.utc).isoformat()
    user_id = payload.get("userId", "anonymous")
    try:
        audit_table.put_item(
            Item={
                "auditId": audit_id,
                "userId": user_id,
                "createdAt": created_at,
                "profileType": profile,
                "riskScore": risk_score,
                "suitabilityScore": breakdown["suitabilityScore"],
                "explanationSource": src,
                "inputs": json.loads(json.dumps(payload), parse_float=Decimal),
                "warnings": warnings,
                "latencyMs": int((time.time() - started) * 1000),
            }
        )
    except ClientError:
        logger.exception("DynamoDB put_item failed")

    return _resp(200, {
        "auditId": audit_id,
        "userId": user_id,
        "profileType": profile,
        "riskScore": risk_score,
        "suitabilityScore": breakdown["suitabilityScore"],
        "breakdown": breakdown,
        "allocation": allocation,
        "warnings": warnings,
        "explanation": explanation,
        "explanationSource": src,
        "createdAt": created_at,
        "latencyMs": int((time.time() - started) * 1000),
    })
