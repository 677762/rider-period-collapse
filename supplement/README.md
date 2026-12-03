# Reproducibility supplement: the k = 3 instance

This supplement certifies the numerical counterexample in Section 2 of the manuscript. It is not a proof for every k. The three moves are (1,-2), (1,2), (3,-4); the result is H = 60, P = 20.

## A: exact interpolation

Requirements: Python 3.9+ and a C++17 compiler named `c++`.

```sh
python3 A-interpolation/audit_rng_small_collapse.py
```

This driver builds two small C++ programs in a temporary directory. The first enumerates 54,264 choices of active equations and uses integer determinants to certify the joint denominators. The other counts the nonattacking triples using an attack graph, with degrees computed from legal steps and triangles determined by their leftmost vertex. The driver interpolates each residue class over the rational numbers and checks the period of each ordinary power-basis coefficient. Expected output: `A-interpolation/expected.txt`.

## B: exact finite differences

Requirement: Node.js 18+; no npm packages or network access.

```sh
node B-differences/check-vertices.mjs
node B-differences/check-differences.mjs
```

Code and data are not shared with Certificate A. BigInt row elimination obtains the denominator independently of the determinant routine. The counting implementation uses line histograms and monochromatic/mixed triangle counts, and cross-checks against enumeration of triples for n=1 through 8. It then tests the seventh forward difference on 420 consecutive starting values and excludes every proper divisor of 20. Expected output from the two commands in order: `B-differences/expected.txt`. The bounded Number-valued graph counts stay in the exact integer range; the binomial term and all forward differences use BigInt.

Both procedures rely on the same general Ehrhart inside-out theorem that the geometric denominator is a period. They do not depend on the all-parameter cancellation argument in the manuscript.
