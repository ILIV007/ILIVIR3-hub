# ILIVIR3 Typeface Sources

These files document the official typeface upstreams and local assets selected for the approved English/Persian typography system.

## Bricolage Grotesque — English and Latin script

The official upstream is [Atelier Triay’s Bricolage Grotesque repository](https://github.com/ateliertriay/bricolage). Its README describes the family as an expressive variable font and states that it is licensed under the SIL Open Font License 1.1. The official [Google Fonts source directory](https://github.com/google/fonts/tree/main/ofl/bricolagegrotesque) also contains the family metadata and OFL file.

The existing local subsets are retained: `public/fonts/bricolage-grotesque-latin.woff2` (SHA-256 `4fd48b2c1ab27220e71f15f990550261b35245c3bdfd8d8025b4bdac0459ee2d`) and `public/fonts/bricolage-grotesque-latin-ext.woff2` (SHA-256 `a22c997a894377f36d81c904163e0c05fbbcd32f0ca2e7beedb86b39be1296a1`). The upstream notice is bundled as `public/fonts/OFL-BricolageGrotesque.txt` (downloaded from [the official repository](https://raw.githubusercontent.com/ateliertriay/bricolage/main/OFL.txt), SHA-256 `4b5a7d8f37f5602621c8a8d7358a6a2e71317e6c231c661e15aef0275d3e07ba`).

## Vazirmatn — Persian and Arabic script

The official upstream is [rastikerdar/vazirmatn](https://github.com/rastikerdar/vazirmatn). The README describes it as a Persian/Arabic typeface for web pages and applications, and points to the latest release. The latest release identified by the official release API was [v33.003](https://github.com/rastikerdar/vazirmatn/releases/tag/v33.003), and its [OFL.txt](https://raw.githubusercontent.com/rastikerdar/vazirmatn/v33.003/OFL.txt) states SIL OFL 1.1. The variable WOFF2 was downloaded from the tagged upstream path `https://raw.githubusercontent.com/rastikerdar/vazirmatn/v33.003/fonts/webfonts/Vazirmatn%5Bwght%5D.woff2` into `public/fonts/vazirmatn-variable.woff2`.

The local WOFF2 is 111,152 bytes, reports version 33.197 in its metadata, and has SHA-256 `4e3fa217d38fdafc1fea4414ceb58ca5e662cf0ab5fa735a8c8c20e8b42cad92`. The copied license is `public/fonts/OFL-Vazirmatn.txt` (SHA-256 `17e355067c8284f47743a1ee3b1ef7ff684ff0601eda357f9353b10b3016ab31`).

## Use in the site

Both font projects’ original SIL OFL 1.1 notices are bundled next to the self-hosted fonts. Vazirmatn is restricted to Persian/Arabic Unicode ranges in CSS, so Latin script on Persian pages can use Bricolage Grotesque as the fallback. Fonts are hosted locally; no Google Fonts request is needed.
