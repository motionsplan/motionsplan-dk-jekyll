#!/usr/bin/env python3
"""
Motionsplan.dk — Fase 1 Quick Wins oprydningsscript
Kører i sikker --dry-run tilstand som standard. Brug --apply for at udføre ændringerne.

Eksempler:
  python3 _scripts/fase1_cleanup.py                # Viser alt der vil blive ændret (rører intet)
  python3 _scripts/fase1_cleanup.py --apply        # Udfører oprydningen
  python3 _scripts/fase1_cleanup.py --apply --keep-archive-single
"""

import argparse
import os
import re
import shutil
from pathlib import Path

UNUSED_INCLUDES = [
  "_includes/calc/aastrand-etpunktstest_DELETE.html",
  "_includes/calc/bmr-pal.html",
  "_includes/calc/ramp-test-timer.html",
  "_includes/calculate-steptest-aastrands.html",
  "_includes/calculator/calculate-1rm.html",
  "_includes/calculator/calculate-activity-to-steps.html",
  "_includes/calculator/calculate-antrometri.html",
  "_includes/calculator/calculate-atq.html",
  "_includes/calculator/calculate-beeptest.html",
  "_includes/calculator/calculate-biking-economy.html",
  "_includes/calculator/calculate-bmi.html",
  "_includes/calculator/calculate-eating-disorder.html",
  "_includes/calculator/calculate-energy-expenditure.html",
  "_includes/calculator/calculate-etpunkttest.html",
  "_includes/calculator/calculate-fat-bai.html",
  "_includes/calculator/calculate-fat-percent-measurement.html",
  "_includes/calculator/calculate-fat-percent-navy.html",
  "_includes/calculator/calculate-fat-percent.html",
  "_includes/calculator/calculate-fatpercent-skinfold-children-lohman.html",
  "_includes/calculator/calculate-fatpercent-skinfold-children-slaughter.html",
  "_includes/calculator/calculate-fatpercent-skinfold-durnin-womersley.html",
  "_includes/calculator/calculate-fatpercent-skinfold-jackson-pollock-female.html",
  "_includes/calculator/calculate-fatpercent-skinfold-jackson-pollock-male.html",
  "_includes/calculator/calculate-fatpercent-skinfold-peterson.html",
  "_includes/calculator/calculate-fatpercent-skinfold-ymca.html",
  "_includes/calculator/calculate-fitness-2400-meter.html",
  "_includes/calculator/calculate-fitness-andersen-test.html",
  "_includes/calculator/calculate-fitness-borg15.html",
  "_includes/calculator/calculate-fitness-cooper.html",
  "_includes/calculator/calculate-fitness-jackson.html",
  "_includes/calculator/calculate-fitness-jog-vo2.html",
  "_includes/calculator/calculate-fitness-norwegian-2011.html",
  "_includes/calculator/calculate-fitness-rowing-2000-meter-time.html",
  "_includes/calculator/calculate-fitness-rowing-powerprofile.html",
  "_includes/calculator/calculate-fitness-rowing-trappetest.html",
  "_includes/calculator/calculate-fitness-runningdistance.html",
  "_includes/calculator/calculate-fitness-trappetest.html",
  "_includes/calculator/calculate-fitness-walking-how-fast.html",
  "_includes/calculator/calculate-fitness-walktest-6min.html",
  "_includes/calculator/calculate-fitness-walktest.html",
  "_includes/calculator/calculate-fitness-wattmax-children.html",
  "_includes/calculator/calculate-fitness-wattmax.html",
  "_includes/calculator/calculate-gross-efficiency.html",
  "_includes/calculator/calculate-hastighed-distance.html",
  "_includes/calculator/calculate-hastighed-speedlight-advanced.html",
  "_includes/calculator/calculate-hastighed-speedlight.html",
  "_includes/calculator/calculate-hastighed-time.html",
  "_includes/calculator/calculate-hastighed.html",
  "_includes/calculator/calculate-how-tall.html",
  "_includes/calculator/calculate-hr-intensity-maxpuls.html",
  "_includes/calculator/calculate-hrzones-karvonen.html",
  "_includes/calculator/calculate-hrzones-lthr.html",
  "_includes/calculator/calculate-hrzones-maxhr.html",
  "_includes/calculator/calculate-hvor-langt-per-timed-interval.html",
  "_includes/calculator/calculate-ideal-weight.html",
  "_includes/calculator/calculate-inol.html",
  "_includes/calculator/calculate-jack-daniels.html",
  "_includes/calculator/calculate-jump-reach.html",
  "_includes/calculator/calculate-kcal-kj.html",
  "_includes/calculator/calculate-kj-kcal.html",
  "_includes/calculator/calculate-kulhydrat-forbrug-cykling.html",
  "_includes/calculator/calculate-kulhydrat-forbrug.html",
  "_includes/calculator/calculate-ligevaegt.html",
  "_includes/calculator/calculate-max-hr.html",
  "_includes/calculator/calculate-mia-beck.html",
  "_includes/calculator/calculate-musclemass-upper-limit.html",
  "_includes/calculator/calculate-musclemass.html",
  "_includes/calculator/calculate-phq-9.html",
  "_includes/calculator/calculate-protein.html",
  "_includes/calculator/calculate-rem-s.html",
  "_includes/calculator/calculate-rer.html",
  "_includes/calculator/calculate-rpe-strength.html",
  "_includes/calculator/calculate-running-age-graded.html",
  "_includes/calculator/calculate-running-flyer-handicap.html",
  "_includes/calculator/calculate-somatotype.html",
  "_includes/calculator/calculate-step-length.html",
  "_includes/calculator/calculate-steptest-queens-college.html",
  "_includes/calculator/calculate-steptest-ymca-modified-stepheight.html",
  "_includes/calculator/calculate-steptest-ymca-modified.html",
  "_includes/calculator/calculate-steptest-ymca.html",
  "_includes/calculator/calculate-stofskifte-avanceret.html",
  "_includes/calculator/calculate-stofskifte-ffm.html",
  "_includes/calculator/calculate-stofskifte-pal-met.html",
  "_includes/calculator/calculate-stofskifte-pal-pal.html",
  "_includes/calculator/calculate-stofskifte-pal.html",
  "_includes/calculator/calculate-stofskifte.html",
  "_includes/calculator/calculate-strength-index-100.html",
  "_includes/calculator/calculate-strength-ipf.html",
  "_includes/calculator/calculate-strength-siff.html",
  "_includes/calculator/calculate-strength-wilks.html",
  "_includes/calculator/calculate-stress.html",
  "_includes/calculator/calculate-topunkttest.html",
  "_includes/calculator/calculate-treadmill.html",
  "_includes/calculator/calculate-vertical-jump-power.html",
  "_includes/calculator/calculate-vo2-max-hr.html",
  "_includes/calculator/calculate-waist.html",
  "_includes/calculator/calculate-walk-energy.html",
  "_includes/calculator/calculate-who5.html",
  "_includes/calculator/calculate-y-balance.html",
  "_includes/calculator/calculate-yoyo-yyir1.html",
  "_includes/calculator/convert-hastighed-kmt-minkm.html",
  "_includes/calculator/convert-hastighed-minkm-kmt.html",
  "_includes/components/aastrand-etpunktstest-test-timer.html",
  "_includes/components/aastrand-nomogram.html",
  "_includes/components/imtp-timer.html",
  "_includes/components/politi-opvarmning-player.html",
  "_includes/components/tools-table.html",
  "_includes/hex.html",
  "_includes/motionsplan/meter",
  "_includes/table/filter-table-strengthprograms.html",
  "_includes/table/filter-table-tests.html",
  "_includes/table/table-cooper-modified.html",
  "_includes/table/table-ftp.html",
  "_includes/table/table-kalorietabellen.html",
  "_includes/table/table-protein.html"
]

DELETE_UI_FILES = [
  "assets/js/ui/DELETE-bmr-ui.js",
  "assets/js/ui/DELETE-skinfold-durnin-4-ui.js",
  "assets/js/ui/DELETE-skinfold-jackson-pollock-3-ui.js",
  "assets/js/ui/DELETE-skinfold-lohman-2-ui.js",
  "assets/js/ui/DELETE-skinfold-peterson-4-ui.js",
  "assets/js/ui/DELETE-skinfold-slaughter-2-ui.js",
  "assets/js/ui/aastrand-etpunktstest-ui_DELETE.js"
]

ZONE_FILES = [
  "_sass/calculator.scss:Zone.Identifier",
  "_sass/components.scss:Zone.Identifier",
  "_sass/dashboard.scss:Zone.Identifier",
  "_sass/flashcard.scss:Zone.Identifier",
  "_sass/interactive-widgets.scss:Zone.Identifier",
  "_sass/mathjax.scss:Zone.Identifier",
  "_sass/method-cards.scss:Zone.Identifier",
  "_sass/pyramid.scss:Zone.Identifier",
  "_sass/signup.scss:Zone.Identifier",
  "_sass/star-rating.scss:Zone.Identifier"
]

H2C_SCRIPT_TAG = re.compile(
    r'^[ \t]*<script[^>]*html2canvas[^>]*>\s*</script>[ \t]*\r?\n?',
    re.IGNORECASE | re.MULTILINE,
)


def human_kb(num_bytes: int) -> str:
    if num_bytes >= 1024 * 1024:
        return f"{num_bytes / (1024 * 1024):.2f} MB"
    return f"{num_bytes / 1024:.1f} KB"


def main() -> None:
    parser = argparse.ArgumentParser(description="Motionsplan Fase 1 oprydning")
    parser.add_argument("--apply", action="store_true", help="Udfør faktisk sletning/flytning (ellers dry-run)")
    parser.add_argument("--keep-archive-single", action="store_true", help="Behold lokal _includes/archive-single.html")
    args = parser.parse_args()

    root = Path.cwd()
    if not (root / "_config.yml").exists() or not (root / "_includes").exists():
        raise SystemExit("FEJL: Kør scriptet fra roden af motionsplan-dk-jekyll (hvor _config.yml ligger).")

    mode = "APPLY" if args.apply else "DRY-RUN (ingen filer ændres)"
    print(f"=== Motionsplan Fase 1 Oprydning [{mode}] ===\n")

    # 1. Slet verificerede døde filer + Zone.Identifier + evt. archive-single.html
    to_delete = list(UNUSED_INCLUDES) + list(DELETE_UI_FILES) + list(ZONE_FILES)
    if not args.keep_archive_single:
        to_delete.append("_includes/archive-single.html")

    # Fang også eventuelle ekstra :Zone.Identifier-filer i _sass/
    for p in (root / "_sass").glob("*Zone.Identifier*"):
        rel = p.relative_to(root).as_posix()
        if rel not in to_delete:
            to_delete.append(rel)

    deleted_count = 0
    deleted_bytes = 0
    for rel in to_delete:
        p = root / rel
        if p.exists():
            deleted_count += 1
            deleted_bytes += p.stat().st_size
            if args.apply:
                p.unlink()
            print(f"  [SLET] {rel}")

    print(f"-> I alt til sletning: {deleted_count} filer ({human_kb(deleted_bytes)})\n")

    # 2. Flyt _data/exercises/raw/ (18 MB) -> _scripts/raw-data/exercises/
    src_raw = root / "_data" / "exercises" / "raw"
    dst_raw = root / "_scripts" / "raw-data" / "exercises"
    if src_raw.exists():
        raw_bytes = sum(f.stat().st_size for f in src_raw.rglob("*") if f.is_file())
        print(f"  [FLYT] _data/exercises/raw/ -> _scripts/raw-data/exercises/ ({human_kb(raw_bytes)})")
        if args.apply:
            dst_raw.parent.mkdir(parents=True, exist_ok=True)
            if dst_raw.exists():
                shutil.rmtree(dst_raw)
            shutil.move(str(src_raw), str(dst_raw))

        # Opdatér sti i _scripts/generate-mapping.js
        gm = root / "_scripts" / "generate-mapping.js"
        if gm.exists():
            old_line = "const rawDir = path.join(exercisesDir, 'raw');"
            new_line = "const rawDir = path.resolve(__dirname, 'raw-data/exercises');"
            txt = gm.read_text(encoding="utf-8")
            if old_line in txt:
                print("  [OPDATÉR] _scripts/generate-mapping.js (rawDir -> raw-data/exercises)")
                if args.apply:
                    gm.write_text(txt.replace(old_line, new_line, 1), encoding="utf-8", newline="\n")
    else:
        print("  [SPRING OVER] _data/exercises/raw/ findes ikke (allerede flyttet?)")
    print()

    # 3. Fjern 31 overflødige <script src="...html2canvas..."> tags i aktive _includes/
    #    (dækkes nu 100% af den transparente lazy-proxy i _includes/footer/custom.html)
    stripped_files = 0
    for p in sorted((root / "_includes").rglob("*.html")):
        if not p.exists():
            continue
        rel = p.relative_to(root).as_posix()
        if rel in to_delete:
            continue
        txt = p.read_text(encoding="utf-8", errors="replace")
        new_txt, n = H2C_SCRIPT_TAG.subn("", txt)
        if n > 0:
            stripped_files += 1
            print(f"  [LAZY H2C] Fjerner {n}x eager html2canvas <script>-tag i {rel}")
            if args.apply:
                p.write_text(new_txt, encoding="utf-8", newline="\n")

    print(f"-> Fjernet eager html2canvas-tag i {stripped_files} aktive include-filer\n")

    if not args.apply:
        print("Intet blev ændret endnu. Kør med --apply når listen ser rigtig ud:")
        print("  python3 _scripts/fase1_cleanup.py --apply")
    else:
        print("Færdig! Kør nu 'git status' og 'bundle exec jekyll build' for at verificere.")


if __name__ == "__main__":
    main()
