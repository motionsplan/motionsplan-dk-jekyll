#!/usr/bin/env python3
"""
Motionsplan.dk — Fase 4 oprydning af forældreløse legacy src/js/-moduler og tilhørende tests.
Kører i sikker --dry-run tilstand som standard. Brug --apply for at slette.

Eksempler:
  python3 _scripts/fase4_cleanup.py          # Viser de 65 døde src/js/-moduler (+ tests) uden at ændre noget
  python3 _scripts/fase4_cleanup.py --apply  # Sletter de døde moduler og tilhørende tests
"""

import argparse
from pathlib import Path

ORPHANED_SRC_JS = [
  "src/js/activity-equals-steps.js",
  "src/js/age-graded-running.js",
  "src/js/andersen-test.js",
  "src/js/beeptest-yyir1.js",
  "src/js/beeptest.js",
  "src/js/bmi-evaluation.js",
  "src/js/bmr-benedict-harris.js",
  "src/js/bmr-bmr.js",
  "src/js/bmr-cunningham.js",
  "src/js/bmr-gerrior-pal.js",
  "src/js/bmr-gerrior.js",
  "src/js/bmr-henry.js",
  "src/js/bmr-mifflin.js",
  "src/js/bmr-nordic-1996.js",
  "src/js/bmr-nordic-2012.js",
  "src/js/bmr-pavlidou.js",
  "src/js/bmr-schofield.js",
  "src/js/bmr-totalenergy-pal.js",
  "src/js/borg15.js",
  "src/js/cardiac-output.js",
  "src/js/cooper-2400-meter.js",
  "src/js/energy-expenditure-rer.js",
  "src/js/energy-expenditure.js",
  "src/js/etpunkttest.js",
  "src/js/fat-pct-measurements.js",
  "src/js/fat-pct-navy.js",
  "src/js/fitness-3min.js",
  "src/js/fitness-bruce.js",
  "src/js/fitness-evaluation.js",
  "src/js/fitness-hr.js",
  "src/js/fitness-jogging.js",
  "src/js/flyer-handicap.js",
  "src/js/how-tall.js",
  "src/js/index100.js",
  "src/js/ipf-points-mcculloch.js",
  "src/js/ipf-points.js",
  "src/js/jumpmat.js",
  "src/js/jumpreach.js",
  "src/js/karvonen.js",
  "src/js/maximal-muscle.js",
  "src/js/plate-calc.js",
  "src/js/rer.js",
  "src/js/rowing-ergrowing.js",
  "src/js/rowing-power-calculator.js",
  "src/js/rowing-vo2.js",
  "src/js/rpe-strength.js",
  "src/js/running-distance-vo2.js",
  "src/js/skinfold-durnin.js",
  "src/js/skinfold-lohman.js",
  "src/js/skinfold-peterson.js",
  "src/js/skinfold-pollock.js",
  "src/js/skinfold-slaughter.js",
  "src/js/somatotype.js",
  "src/js/steptest-queens-college.js",
  "src/js/steptest-ymca-modified.js",
  "src/js/steptest-ymca.js",
  "src/js/strength.js",
  "src/js/topunkttest.js",
  "src/js/treadmill.js",
  "src/js/vo2-efficiency.js",
  "src/js/waist.js",
  "src/js/walktest-rockport-16.js",
  "src/js/walktest-sixminutes.js",
  "src/js/wattmax.js",
  "src/js/y-balance.js"
]

ORPHANED_SRC_TESTS = [
  "src/test/age-graded-running.js",
  "src/test/andersen-test.js",
  "src/test/beeptest-yyir1.js",
  "src/test/beeptest.js",
  "src/test/bmi-evaluation.js",
  "src/test/bmr-benedict-harris.js",
  "src/test/bmr-bmr.js",
  "src/test/bmr-cunningham.js",
  "src/test/bmr-gerrior-pal.js",
  "src/test/bmr-gerrior.js",
  "src/test/bmr-henry.js",
  "src/test/bmr-mifflin.js",
  "src/test/bmr-nordic-1996.js",
  "src/test/bmr-nordic-2012.js",
  "src/test/bmr-pavlidou.js",
  "src/test/bmr-schofield.js",
  "src/test/bmr-totalenergy-pal.js",
  "src/test/borg15.js",
  "src/test/cooper-2400-meter.js",
  "src/test/energy-expenditure-rer.js",
  "src/test/energy-expenditure.js",
  "src/test/etpunkttest.js",
  "src/test/fat-pct-measurements.js",
  "src/test/fat-pct-navy.js",
  "src/test/fitness-bruce.js",
  "src/test/fitness-hr.js",
  "src/test/fitness-jogging.js",
  "src/test/flyer-handicap.js",
  "src/test/how-tall.js",
  "src/test/index100.js",
  "src/test/ipf-points-mcculloch.js",
  "src/test/ipf-points.js",
  "src/test/jumpmat.js",
  "src/test/jumpreach.js",
  "src/test/karvonen.js",
  "src/test/maximal-muscle.js",
  "src/test/plate-calc.js",
  "src/test/rer.js",
  "src/test/rowing-power-calculator.js",
  "src/test/rowing-vo2.js",
  "src/test/rpre-strength.js",
  "src/test/running-distance-vo2.js",
  "src/test/skinfold-durnin.js",
  "src/test/skinfold-lohman.js",
  "src/test/skinfold-peterson.js",
  "src/test/skinfold-pollock.js",
  "src/test/skinfold-slaughter.js",
  "src/test/somatotype.js",
  "src/test/steptest-queens-college.js",
  "src/test/steptest-ymca-modified.js",
  "src/test/steptest-ymca.js",
  "src/test/strength.js",
  "src/test/topunkttest.js",
  "src/test/treadmill.js",
  "src/test/vo2-efficiency.js",
  "src/test/waist.js",
  "src/test/walktest-rockport-16.js",
  "src/test/walktest-sixminutes.js",
  "src/test/wattmax.js",
  "src/test/y-balance.js"
]


def main() -> None:
    parser = argparse.ArgumentParser(description="Slet 100% forældreløse src/js/-filer efter Fase 4")
    parser.add_argument("--apply", action="store_true", help="Udfør sletning (ellers dry-run)")
    parser.add_argument("--keep-tests", action="store_true", help="Behold døde testfiler i src/test/")
    args = parser.parse_args()

    root = Path.cwd()
    if not (root / "src" / "js" / "app.bundle.js").exists():
        raise SystemExit("FEJL: Kør scriptet fra roden af motionsplan-dk-jekyll.")

    mode = "APPLY" if args.apply else "DRY-RUN"
    print(f"=== Motionsplan Fase 4 src/js oprydning [{mode}] ===\n")

    targets = list(ORPHANED_SRC_JS) + ([] if args.keep_tests else list(ORPHANED_SRC_TESTS))
    count = 0
    total_bytes = 0
    for rel in targets:
        p = root / rel
        if p.exists():
            count += 1
            total_bytes += p.stat().st_size
            if args.apply:
                p.unlink()
            print(f"  [SLET] {rel}")

    print(f"\n-> I alt: {count} filer ({total_bytes/1024:.1f} KB)")
    if not args.apply:
        print("Kør med --apply for at slette, og byg derefter bundle.js med: npm run build && npm test")
    else:
        print("Færdig! Kør nu: npm run build && npm test")


if __name__ == "__main__":
    main()
