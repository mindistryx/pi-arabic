# Pi Arabic 1.0.0 — release candidate

**Proposed owner:** MindistryX · **License:** MIT · **Runtime base:** Pi 1.8.0 (`867444aa64f64a5dd69efe74a620530fa5fd37ea`). This is a local candidate, not a published release.

## Artifacts

- `pi-arabic-1.0.0.tgz`: companion extension for stock Pi.
- `mindistryx-pi-arabic-runtime-1.0.0.tgz`: installable, isolated Node runtime with full Arabic rendering and built-in companion commands.
- `SHA256SUMS`: compare with `sha256sum -c SHA256SUMS` or PowerShell `Get-FileHash -Algorithm SHA256 <archive>`.
- [Compatibility](compatibility.md), [before](media/before.png), [after](media/after.png), [demo](media/demo.gif), [English/Arabic announcements](announcements.md), and [upstream draft](upstream-proposal.md).

## Security and privacy

The npm registry reported Pi 1.8.0 as stable. It drops the critical/high findings observed in the previous stock 1.6.1 deployment. Stock 1.8.0's production npm closure still reported two moderate entries relating to `@stablelib/ed25519` and its dependent `standardwebhooks`; this candidate does not claim to fix them. The companion production install and the runtime's external production dependencies had zero registry audit entries; that does **not** audit the bundled upstream dependency closure. Audit the upstream lock for every port. No telemetry or provider hooks were added to the extension; fixture instrumentation is not shipped as runtime code.

## Publication checklist — do not execute before approval

1. Obtain MindistryX's explicit approval for owner/repository, npm name and scope, public content, and accepted compatibility/security limitations. Check the two names again in npm; an E404 is not a reservation or proof of organization permissions.
2. Create the public repo, push reviewed contents, and create `v1.0.0`. Attach both verified archives and `SHA256SUMS` to the release. Do not replace an already published version's bytes; issue a new version instead. Enable private vulnerability reporting and branch protection.
3. Publish the companion to npm with the `pi-package` keyword retained. The current Pi package docs identify that keyword as the package-gallery discovery mechanism. Publish the scoped runtime only if the organization has the scope, or keep it a GitHub release asset. It should not carry `pi-package` because it is not a stock extension.
4. Validate fresh public installation for all URLs **after** publication and before announcements. `pi install npm:pi-arabic` and `pi install git:github.com/MindistryX/pi-arabic@v1.0.0` were exercised with a loopback registry and a locally substituted tagged Git repository, not on a public endpoint. The full RTL path remains the separate archive in the README. Check that the gallery listing clearly says so.
5. Send whichever of the bilingual announcement drafts you choose. For upstream, obtain the maintainer's `lgtm` first, start with the input fix, and discuss rendering hooks separately. No issue or PR has been opened.
