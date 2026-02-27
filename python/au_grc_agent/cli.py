"""
AU GRC Agent — Python CLI
Supports: Essential Eight, ISM, IRAP, SOCI, ISO27001
"""

import json
import os
import sys
from pathlib import Path

import click
from dotenv import load_dotenv

load_dotenv()

from au_grc_agent.agent import run_assessment
from au_grc_agent.repl import start_repl


@click.command()
@click.argument("files", nargs=-1, type=click.Path(exists=True))
@click.option(
    "--framework", "-f",
    default="Essential Eight",
    help='Framework: "Essential Eight", "ISM", "IRAP", "SOCI", "ISO27001"',
    show_default=True,
)
@click.option(
    "--maturity-target", "-m",
    default=2,
    type=click.IntRange(0, 3),
    help="Target Essential Eight maturity level (0-3)",
    show_default=True,
)
@click.option(
    "--classification", "-c",
    default="OFFICIAL:Sensitive",
    help="System classification level",
    show_default=True,
)
@click.option("--scope", "-s", default="demo", help="Assessment scope", show_default=True)
@click.option("--sector", default="", help="Critical infrastructure sector (for SOCI)")
@click.option("--cloud", is_flag=True, default=False, help="Include ASD Cloud Security assessment")
@click.option("--crosswalk", default=None, help="Generate crosswalk to another framework")
@click.option("--generate-irap-package", is_flag=True, default=False, help="Generate IRAP documentation package")
@click.option("--interactive", "-i", is_flag=True, default=False, help="Enter interactive REPL after assessment")
@click.option("--output", "-o", default=None, help="Save JSON output to file")
def main(
    files,
    framework,
    maturity_target,
    classification,
    scope,
    sector,
    cloud,
    crosswalk,
    generate_irap_package,
    interactive,
    output,
):
    """Australian GRC Agent — IRAP / Essential Eight assessment tool."""

    api_key = os.environ.get("ANTHROPIC_API_KEY")
    if not api_key:
        click.echo(
            "Error: ANTHROPIC_API_KEY not set. Copy .env.example to .env and add your key.",
            err=True,
        )
        sys.exit(1)

    resolved_files = [str(Path(f).resolve()) for f in files]

    config = {
        "framework": framework,
        "maturity_target": maturity_target,
        "classification": classification,
        "scope": scope,
        "sector": sector,
        "cloud": cloud,
        "crosswalk": crosswalk,
        "generate_irap_package": generate_irap_package,
        "max_turns": int(os.environ.get("GRC_MAX_TURNS", "50")),
    }

    click.echo("\n┌─────────────────────────────────────────────────────┐")
    click.echo("│          Australian GRC Agent — IRAP / E8           │")
    click.echo("└─────────────────────────────────────────────────────┘")
    click.echo(f"  Framework    : {framework}")
    if framework == "Essential Eight":
        click.echo(f"  Target ML    : ML{maturity_target}")
    click.echo(f"  Classification: {classification}")
    click.echo(f"  Scope        : {scope}")
    if resolved_files:
        click.echo(f"  Artifacts    : {', '.join(Path(f).name for f in resolved_files)}")
    click.echo("─────────────────────────────────────────────────────\n")

    result = run_assessment(resolved_files, config)

    if output:
        out_path = Path(output)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(result, indent=2), encoding="utf-8")
        click.echo(f"\n✓ Assessment saved to: {out_path}")

    if interactive:
        start_repl(result, config)


if __name__ == "__main__":
    main()
