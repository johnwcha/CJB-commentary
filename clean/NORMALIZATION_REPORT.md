# OCR Normalization Report

**Generated:** 2026-11-27 10:37:13
**Raw root:** `outputs_stern/raw`
**Clean root:** `outputs_stern/clean`
**Files processed:** 264
**Mode:** safe only (review reported, not applied)

## Summary

- Safe rule changes applied: 364
- Review-only matches reported (not applied): 28
- Hyphenations resolved: 34
- Hyphenations left for review: 4

## Safe rule changes (applied)

| Rule | Count |
| --- | --- |
| `ml_mt` | 88 |
| `ihe` | 54 |
| `digit_in` | 38 |
| `colon_I_digit` | 28 |
| `arc_are` | 18 |
| `paren_ref_space` | 18 |
| `verse_l` | 16 |
| `suspension_hyphen` | 14 |
| `lesous` | 8 |
| `yeshua_star_s` | 4 |
| `yosef_s` | 4 |
| `ayin_star` | 2 |
| `ben_quote` | 2 |
| `bom_yeshua` | 2 |
| `carlier` | 2 |
| `centies` | 2 |
| `certain_mat` | 2 |
| `christ_star` | 2 |
| `dash_mat_is` | 2 |
| `day_however` | 2 |
| `decimal_ref` | 2 |
| `detertminedly` | 2 |
| `em_dash_space` | 2 |
| `experiments_but` | 2 |
| `holy_spirits` | 2 |
| `iimnanu` | 2 |
| `implies_because` | 2 |
| `instanse` | 2 |
| `is_mat_the` | 2 |
| `jesus_man` | 2 |
| `jesus_star` | 2 |
| `liaving` | 2 |
| `matniyahu` | 2 |
| `miry_am` | 2 |
| `mis_tradition` | 2 |
| `paragraf` | 2 |
| `paren_mat_miryam` | 2 |
| `pin_nancy` | 2 |
| `tin_sanhedrin` | 2 |
| `umalkhuto_star` | 2 |
| `v21_period` | 2 |
| `vav_pct` | 2 |
| `vud_heh` | 2 |
| `yeshua1_quote` | 2 |
| `yeshua1_s` | 2 |
| `yeshua_quote_star` | 2 |
| `yesluu` | 2 |
| `yosef_ben_shmuel` | 2 |

## Review-only rules

_These matches were NOT applied. Re-run with `--apply-review` to apply them._

| Rule | Count |
| --- | --- |
| `caret_range` | 22 |
| `english_speakers` | 2 |
| `exodus_ref` | 2 |
| `hureh_bathers` | 2 |

## Review-only matches

### `Stern-JNT-articles_combined-2026-11-27.txt`

- `hureh_bathers`: 1 — `( hureh bathers)` → `(Church Fathers)`
- `exodus_ref`: 1 — `(Exodus 3:13)` → `(Exodus 23:13)`
- `caret_range`: 11 — `1^1` → `1-1`; `7^9` → `7-9`; `2^4` → `2-4`; `9^0` → `9-0`; `1^5` → `1-5` (+6 more)
- `english_speakers`: 1 — `English- speakers` → `English speakers`

### `stern_session_pages/003_Mattityahu_Jewish_New_Testament_chapter_1.md`

- `hureh_bathers`: 1 — `( hureh bathers)` → `(Church Fathers)`
- `exodus_ref`: 1 — `(Exodus 3:13)` → `(Exodus 23:13)`
- `caret_range`: 1 — `1^1` → `1-1`
- `english_speakers`: 1 — `English- speakers` → `English speakers`

### `stern_session_pages/007_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `caret_range`: 1 — `7^9` → `7-9`

### `stern_session_pages/025_1_Yochanan_Jewish_New_Testament_and_comment_David_.md`

- `caret_range`: 1 — `2^4` → `2-4`

### `stern_session_pages/029_Revelation_Jewish_New_Testament_JNT_CJNT_David_H_S.md`

- `caret_range`: 1 — `9^0` → `9-0`

### `stern_session_pages/033_Mattityahu_Jewish_New_Testament_chapter_5.md`

- `caret_range`: 1 — `1^5` → `1-5`

### `stern_session_pages/095_Yohanan_Jewish_New_Testament_and_comments_of_David.md`

- `caret_range`: 1 — `9^1` → `9-1`

### `stern_session_pages/099_Yohanan_Jewish_New_Testament_and_comments_of_David.md`

- `caret_range`: 1 — `2^4` → `2-4`

### `stern_session_pages/103_Yohanan_Jewish_New_Testament_and_comments_of_David.md`

- `caret_range`: 1 — `1^6` → `1-6`

### `stern_session_pages/174_2_Corinthians_Jewish_New_Testament_and_comments_of.md`

- `caret_range`: 1 — `2^4` → `2-4`

### `stern_session_pages/200_1_Thessalonians_Jewish_New_Testament_and_comments_.md`

- `caret_range`: 1 — `7^8` → `7-8`

### `stern_session_pages/237_2_Kefa_Jewish_New_Testament_and_comment_David_H_St.md`

- `caret_range`: 1 — `1^1` → `1-1`

## Hyphenation left for review

- `English- speakers` → join `Englishspeakers` / keep `English-speakers` (e.g. Stern-JNT-articles_combined-2026-11-27.txt)
- `self- rather` → join `selfrather` / keep `self-rather` (e.g. Stern-JNT-articles_combined-2026-11-27.txt)

## Per-file safe changes

### `Stern-JNT-articles_combined-2026-11-27.txt`

- `yosef_ben_shmuel`: 1 — `Yosefhen-Shmu 'el` → `Yosef ben-Shmu'el`
- `pin_nancy`: 1 — `pin-nancy` → `pregnancy`
- `holy_spirits`: 1 — `Holy Spirits` → `Holy Spirit's`
- `ihe`: 27 — `ihe` → `the`; `ihe` → `the`; `ihe` → `the`; `ihe` → `the`; `ihe` → `the` (+22 more)
- `matniyahu`: 1 — `Matniyahu` → `Mattityahu`
- `liaving`: 1 — `Liaving in to run` → `leaving it to run`
- `instanse`: 1 — `instanse` → `instance`
- `carlier`: 1 — `carlier` → `earlier`
- `centies`: 1 — `centies` → `centuries`
- `detertminedly`: 1 — `detertminedly` → `determinedly`
- `paragraf`: 1 — `paragraf` → `paragraph`
- `vud_heh`: 1 — `vud-heh-vav-hehy` → `yud-heh-vav-heh`
- `iimnanu`: 1 — `iimnanu El` → `immanu El`
- `lesous`: 4 — `lesous` → `Iesous`; `lesous` → `Iesous`; `lesous` → `Iesous`; `lesous` → `Iesous`
- `ml_mt`: 44 — `Ml` → `Mt`; `Ml` → `Mt`; `Ml` → `Mt`; `Ml` → `Mt`; `Ml` → `Mt` (+39 more)
- `arc_are`: 9 — `arc` → `are`; `arc` → `are`; `arc` → `are`; `arc` → `are`; `arc` → `are` (+4 more)
- `yesluu`: 1 — `Yesluu` → `Yeshua`
- `tin_sanhedrin`: 1 — `Tin- sanhedrin` → `The Sanhedrin`
- `yeshua1_s`: 1 — `Yeshua1 s` → `Yeshua's`
- `is_mat_the`: 1 — `is mat the` → `is that the`
- `colon_I_digit`: 14 — `4:I8` → `4:18`; `2:I5` → `2:15`; `2:I4` → `2:14`; `1:I8` → `1:18`; `6:I8` → `6:18` (+9 more)
- `yeshua1_quote`: 1 — `"Yeshua1" By using` → `"Yeshua'." By using`
- `certain_mat`: 1 — `certain mat` → `certain that`
- `dash_mat_is`: 1 — `— mat is` → `— that is`
- `paren_mat_miryam`: 1 — `) mat Miryam` → `) that Miryam`
- `mis_tradition`: 1 — `mis tradition` → `this tradition`
- `jesus_man`: 1 — `Jesus man for` → `Jesus than for`
- `bom_yeshua`: 1 — `bom Yeshua` → `both Yeshua`
- `suspension_hyphen`: 7 — `fifth- or` → `fifth-or`; `men- and` → `men-and`; `th- and` → `th-and`; `open- and` → `open-and`; `nineteenth- and` → `nineteenth-and` (+2 more)
- `yeshua_star_s`: 2 — `Yeshua*s` → `Yeshua's`; `Yeshua*s` → `Yeshua's`
- `yeshua_quote_star`: 1 — `"Yeshua"*` → `"Yeshua's"`
- `jesus_star`: 1 — `Jesus*` → `Jesus'`
- `christ_star`: 1 — `"Christ,'*` → `"Christ,'"`
- `umalkhuto_star`: 1 — `umalkhuto!*` → `umalkhuto!"`
- `yosef_s`: 2 — `Yosef s` → `Yosef's`; `Yosef s` → `Yosef's`
- `miry_am`: 1 — `Miry am` → `Miryam`
- `ayin_star`: 1 — `*ayin` → `'ayin`
- `vav_pct`: 1 — `vav%` → `vav`
- `ben_quote`: 1 — `"ben'` → `"ben"`
- `verse_l`: 8 — `: l` → `:1`; `: l` → `:1`; `: l` → `:1`; `: l` → `:1`; `:l` → `:1` (+3 more)
- `digit_in`: 19 — `4IN` → `41N`; `2IN` → `21N`; `2IN` → `21N`; `2IN` → `21N`; `2IN` → `21N` (+14 more)
- `decimal_ref`: 1 — `2.15N` → `2:15N`
- `day_however`: 1 — `day. however,` → `day, however,`
- `experiments_but`: 1 — `experiments But` → `experiments. But`
- `implies_because`: 1 — `implies it. because` → `implies it. Because`
- `em_dash_space`: 1 — `16b— 17` → `16b–17`
- `paren_ref_space`: 9 — `1:13( 11)` → `1:13(11)`; `4:20( 19)` → `4:20(19)`; `9:16( 15)` → `9:16(15)`; `0:13( 14)` → `0:13(14)`; `2:16( 15)` → `2:16(15)` (+4 more)
- `v21_period`: 1 — `see v. 21  ` → `see v. 21.`

### `stern_session_pages/003_Mattityahu_Jewish_New_Testament_chapter_1.md`

- `yosef_ben_shmuel`: 1 — `Yosefhen-Shmu 'el` → `Yosef ben-Shmu'el`
- `pin_nancy`: 1 — `pin-nancy` → `pregnancy`
- `holy_spirits`: 1 — `Holy Spirits` → `Holy Spirit's`
- `ihe`: 1 — `ihe` → `the`
- `matniyahu`: 1 — `Matniyahu` → `Mattityahu`
- `liaving`: 1 — `Liaving in to run` → `leaving it to run`
- `instanse`: 1 — `instanse` → `instance`
- `carlier`: 1 — `carlier` → `earlier`
- `centies`: 1 — `centies` → `centuries`
- `detertminedly`: 1 — `detertminedly` → `determinedly`
- `paragraf`: 1 — `paragraf` → `paragraph`
- `vud_heh`: 1 — `vud-heh-vav-hehy` → `yud-heh-vav-heh`
- `iimnanu`: 1 — `iimnanu El` → `immanu El`
- `lesous`: 1 — `lesous` → `Iesous`
- `arc_are`: 1 — `arc` → `are`
- `yeshua1_quote`: 1 — `"Yeshua1" By using` → `"Yeshua'." By using`
- `certain_mat`: 1 — `certain mat` → `certain that`
- `dash_mat_is`: 1 — `— mat is` → `— that is`
- `paren_mat_miryam`: 1 — `) mat Miryam` → `) that Miryam`
- `mis_tradition`: 1 — `mis tradition` → `this tradition`
- `jesus_man`: 1 — `Jesus man for` → `Jesus than for`
- `bom_yeshua`: 1 — `bom Yeshua` → `both Yeshua`
- `yeshua_star_s`: 1 — `Yeshua*s` → `Yeshua's`
- `yeshua_quote_star`: 1 — `"Yeshua"*` → `"Yeshua's"`
- `jesus_star`: 1 — `Jesus*` → `Jesus'`
- `christ_star`: 1 — `"Christ,'*` → `"Christ,'"`
- `umalkhuto_star`: 1 — `umalkhuto!*` → `umalkhuto!"`
- `yosef_s`: 2 — `Yosef s` → `Yosef's`; `Yosef s` → `Yosef's`
- `miry_am`: 1 — `Miry am` → `Miryam`
- `ayin_star`: 1 — `*ayin` → `'ayin`
- `vav_pct`: 1 — `vav%` → `vav`
- `ben_quote`: 1 — `"ben'` → `"ben"`
- `verse_l`: 1 — `: l` → `:1`
- `digit_in`: 2 — `4IN` → `41N`; `2IN` → `21N`
- `decimal_ref`: 1 — `2.15N` → `2:15N`
- `day_however`: 1 — `day. however,` → `day, however,`
- `experiments_but`: 1 — `experiments But` → `experiments. But`
- `implies_because`: 1 — `implies it. because` → `implies it. Because`
- `em_dash_space`: 1 — `16b— 17` → `16b–17`
- `paren_ref_space`: 1 — `1:13( 11)` → `1:13(11)`
- `v21_period`: 1 — `see v. 21  ` → `see v. 21.`

### `stern_session_pages/006_Yohanan_Jewish_New_Testament_and_comments_of_David.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/007_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/010_2_Corinthians_Jewish_New_Testament_and_comments_of.md`

- `paren_ref_space`: 1 — `4:20( 19)` → `4:20(19)`

### `stern_session_pages/011_Galatians_Jewish_New_Testament_and_comments_of_Dav.md`

- `yeshua1_s`: 1 — `Yeshua1 s` → `Yeshua's`

### `stern_session_pages/012_Ephesians_Jewish_New_Testament_and_comments_of_Dav.md`

- `ihe`: 1 — `ihe` → `the`
- `paren_ref_space`: 1 — `9:16( 15)` → `9:16(15)`

### `stern_session_pages/021_Messianic_jews_Jewish_New_Testament_and_comments_o.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/024_2_Kefa_Jewish_New_Testament_and_comment_David_H_St.md`

- `verse_l`: 1 — `: l` → `:1`

### `stern_session_pages/025_1_Yochanan_Jewish_New_Testament_and_comment_David_.md`

- `digit_in`: 2 — `2IN` → `21N`; `2IN` → `21N`

### `stern_session_pages/030_Mattityahu_Jewish_New_Testament_chapter_2.md`

- `ihe`: 3 — `ihe` → `the`; `ihe` → `the`; `ihe` → `the`

### `stern_session_pages/032_Mattityahu_Jewish_New_Testament_chapter_4.md`

- `ihe`: 1 — `ihe` → `the`

### `stern_session_pages/033_Mattityahu_Jewish_New_Testament_chapter_5.md`

- `ihe`: 1 — `ihe` → `the`
- `ml_mt`: 1 — `Ml` → `Mt`
- `arc_are`: 3 — `arc` → `are`; `arc` → `are`; `arc` → `are`
- `paren_ref_space`: 1 — `0:13( 14)` → `0:13(14)`

### `stern_session_pages/034_Mattityahu_Jewish_New_Testament_chapter_6.md`

- `digit_in`: 1 — `2IN` → `21N`

### `stern_session_pages/037_Mattityahu_Jewish_New_Testament_chapter_9.md`

- `ihe`: 1 — `ihe` → `the`
- `is_mat_the`: 1 — `is mat the` → `is that the`

### `stern_session_pages/038_Mattityahu_Jewish_New_Testament_chapter_10.md`

- `ihe`: 1 — `ihe` → `the`
- `colon_I_digit`: 1 — `4:I8` → `4:18`
- `digit_in`: 1 — `2IN` → `21N`

### `stern_session_pages/041_Mattityahu_Jewish_New_Testament_chapter_13.md`

- `ihe`: 1 — `ihe` → `the`

### `stern_session_pages/051_Mattityahu_Jewish_New_Testament_chapter_23.md`

- `ihe`: 1 — `ihe` → `the`

### `stern_session_pages/052_Mattityahu_Jewish_New_Testament_chapter_24.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/054_Mattityahu_Jewish_New_Testament_chapter_26.md`

- `verse_l`: 1 — `: l` → `:1`

### `stern_session_pages/063_Mark_Jewish_New_Testament_and_comment_David_H_Ster.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/066_Mark_Jewish_New_Testament_and_comment_David_H_Ster.md`

- `ihe`: 1 — `ihe` → `the`

### `stern_session_pages/067_Mark_Jewish_New_Testament_and_comment_David_H_Ster.md`

- `colon_I_digit`: 2 — `2:I5` → `2:15`; `2:I4` → `2:14`

### `stern_session_pages/073_Luke_Jewish_New_Testament_and_comment_David_H_Ster.md`

- `ml_mt`: 3 — `Ml` → `Mt`; `Ml` → `Mt`; `Ml` → `Mt`
- `colon_I_digit`: 1 — `1:I8` → `1:18`
- `suspension_hyphen`: 1 — `fifth- or` → `fifth-or`

### `stern_session_pages/074_Luke_Jewish_New_Testament_and_comment_David_H_Ster.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/075_Luke_Jewish_New_Testament_and_comment_David_H_Ster.md`

- `colon_I_digit`: 1 — `6:I8` → `6:18`

### `stern_session_pages/082_Luke_Jewish_New_Testament_and_comment_David_H_Ster.md`

- `suspension_hyphen`: 1 — `men- and` → `men-and`

### `stern_session_pages/084_Luke_Jewish_New_Testament_and_comment_David_H_Ster.md`

- `ml_mt`: 1 — `Ml` → `Mt`
- `suspension_hyphen`: 1 — `th- and` → `th-and`

### `stern_session_pages/085_Luke_Jewish_New_Testament_and_comment_David_H_Ster.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/088_Luke_Jewish_New_Testament_and_comment_David_H_Ster.md`

- `digit_in`: 1 — `2IN` → `21N`

### `stern_session_pages/091_Luke_Jewish_New_Testament_and_comment_David_H_Ster.md`

- `ihe`: 1 — `ihe` → `the`

### `stern_session_pages/092_Luke_Jewish_New_Testament_and_comment_David_H_Ster.md`

- `ml_mt`: 1 — `Ml` → `Mt`
- `yesluu`: 1 — `Yesluu` → `Yeshua`
- `tin_sanhedrin`: 1 — `Tin- sanhedrin` → `The Sanhedrin`

### `stern_session_pages/093_Luke_Jewish_New_Testament_and_comment_David_H_Ster.md`

- `ihe`: 1 — `ihe` → `the`
- `ml_mt`: 1 — `Ml` → `Mt`
- `digit_in`: 1 — `2IN` → `21N`

### `stern_session_pages/098_Yohanan_Jewish_New_Testament_and_comments_of_David.md`

- `ml_mt`: 2 — `Ml` → `Mt`; `Ml` → `Mt`
- `verse_l`: 1 — `: l` → `:1`

### `stern_session_pages/099_Yohanan_Jewish_New_Testament_and_comments_of_David.md`

- `ihe`: 1 — `ihe` → `the`

### `stern_session_pages/100_Yohanan_Jewish_New_Testament_and_comments_of_David.md`

- `digit_in`: 1 — `2IN` → `21N`

### `stern_session_pages/105_Yohanan_Jewish_New_Testament_and_comments_of_David.md`

- `ml_mt`: 1 — `Ml` → `Mt`
- `verse_l`: 1 — `:l` → `:1`

### `stern_session_pages/110_Yohanan_Jewish_New_Testament_and_comments_of_David.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/112_Yohanan_Jewish_New_Testament_and_comments_of_David.md`

- `ihe`: 2 — `ihe` → `the`; `ihe` → `the`
- `paren_ref_space`: 1 — `2:16( 15)` → `2:16(15)`

### `stern_session_pages/115_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `paren_ref_space`: 1 — `8:12( 11)` → `8:12(11)`

### `stern_session_pages/117_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/119_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `ihe`: 1 — `ihe` → `the`

### `stern_session_pages/122_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/123_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `verse_l`: 1 — `: l` → `:1`

### `stern_session_pages/127_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/128_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `ihe`: 1 — `ihe` → `the`
- `colon_I_digit`: 1 — `6:I3` → `6:13`

### `stern_session_pages/130_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `suspension_hyphen`: 1 — `open- and` → `open-and`

### `stern_session_pages/131_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/132_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `ihe`: 1 — `ihe` → `the`
- `ml_mt`: 2 — `Ml` → `Mt`; `Ml` → `Mt`
- `colon_I_digit`: 1 — `8:I9` → `8:19`

### `stern_session_pages/134_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `colon_I_digit`: 1 — `6:I2` → `6:12`

### `stern_session_pages/139_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `digit_in`: 1 — `4IN` → `41N`

### `stern_session_pages/140_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `digit_in`: 1 — `2IN` → `21N`

### `stern_session_pages/141_Acts_Jewish_New_Testament_and_comments_of_David_H_.md`

- `digit_in`: 1 — `2IN` → `21N`

### `stern_session_pages/142_Римлянам_Еврейский_Новый_Завет_перевод_и_комментар.md`

- `ihe`: 1 — `ihe` → `the`

### `stern_session_pages/143_Romans_Jewish_New_Testament_and_comments_of_David_.md`

- `yeshua_star_s`: 1 — `Yeshua*s` → `Yeshua's`

### `stern_session_pages/145_Romans_Jewish_New_Testament_and_comments_of_David_.md`

- `paren_ref_space`: 2 — `4:15( 14)` → `4:15(14)`; `9:13( 12)` → `9:13(12)`

### `stern_session_pages/148_Romans_Jewish_New_Testament_and_comments_of_David_.md`

- `ihe`: 1 — `ihe` → `the`

### `stern_session_pages/149_Romans_Jewish_New_Testament_and_comments_of_David_.md`

- `arc_are`: 1 — `arc` → `are`

### `stern_session_pages/151_Romans_Jewish_New_Testament_and_comments_of_David_.md`

- `ihe`: 1 — `ihe` → `the`
- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/152_Romans_Jewish_New_Testament_and_comments_of_David_.md`

- `ihe`: 1 — `ihe` → `the`
- `colon_I_digit`: 1 — `1:I7` → `1:17`

### `stern_session_pages/153_Romans_Jewish_New_Testament_and_comments_of_David_.md`

- `digit_in`: 1 — `2IN` → `21N`

### `stern_session_pages/160_1_Corinthians_Jewish_New_Testament_and_comments_of.md`

- `ml_mt`: 1 — `Ml` → `Mt`
- `colon_I_digit`: 1 — `1:I8` → `1:18`

### `stern_session_pages/162_1_Corinthians_Jewish_New_Testament_and_comments_of.md`

- `arc_are`: 1 — `arc` → `are`

### `stern_session_pages/163_1_Corinthians_Jewish_New_Testament_and_comments_of.md`

- `ml_mt`: 1 — `Ml` → `Mt`
- `digit_in`: 1 — `2IN` → `21N`

### `stern_session_pages/164_1_Corinthians_Jewish_New_Testament_and_comments_of.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/165_1_Corinthians_Jewish_New_Testament_and_comments_of.md`

- `ihe`: 1 — `ihe` → `the`

### `stern_session_pages/169_1_Corinthians_Jewish_New_Testament_and_comments_of.md`

- `digit_in`: 1 — `2IN` → `21N`

### `stern_session_pages/170_1_Corinthians_Jewish_New_Testament_and_comments_of.md`

- `ml_mt`: 2 — `Ml` → `Mt`; `Ml` → `Mt`
- `suspension_hyphen`: 1 — `nineteenth- and` → `nineteenth-and`

### `stern_session_pages/182_2_Corinthians_Jewish_New_Testament_and_comments_of.md`

- `digit_in`: 1 — `2IN` → `21N`

### `stern_session_pages/186_Galatians_Jewish_New_Testament_and_comments_of_Dav.md`

- `colon_I_digit`: 1 — `2:I5` → `2:15`

### `stern_session_pages/188_Галатам_Еврейский_Новый_Завет_перевод_и_комментари.md`

- `colon_I_digit`: 2 — `3:I6` → `3:16`; `3:I6` → `3:16`

### `stern_session_pages/189_Ephesians_Jewish_New_Testament_and_comments_of_Dav.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/193_Ephesians_Jewish_New_Testament_and_comments_of_Dav.md`

- `ml_mt`: 1 — `Ml` → `Mt`
- `verse_l`: 1 — `: l` → `:1`

### `stern_session_pages/195_Philippians_Jewish_New_Testament_and_comments_of_D.md`

- `suspension_hyphen`: 1 — `first- and` → `first-and`

### `stern_session_pages/199_Colossians_Jewish_New_Testament_and_comments_of_Da.md`

- `lesous`: 1 — `lesous` → `Iesous`
- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/202_1_Thessalonians_Jewish_New_Testament_and_comments_.md`

- `ml_mt`: 1 — `Ml` → `Mt`
- `suspension_hyphen`: 1 — `Post- and` → `Post-and`

### `stern_session_pages/204_2_Thessalonians_Jewish_Bible_New_Testament_and_com.md`

- `ihe`: 1 — `ihe` → `the`
- `colon_I_digit`: 1 — `2:I8` → `2:18`

### `stern_session_pages/207_1_Timothy_Jewish_New_Testament_and_comment_David_H.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/208_1_Timothy_Jewish_New_Testament_and_comment_David_H.md`

- `arc_are`: 1 — `arc` → `are`

### `stern_session_pages/211_2_Timothy_Jewish_New_Testament_and_comments_of_Dav.md`

- `arc_are`: 1 — `arc` → `are`

### `stern_session_pages/213_2_Timothy_Jewish_New_Testament_and_comments_of_Dav.md`

- `ml_mt`: 1 — `Ml` → `Mt`
- `digit_in`: 1 — `2IN` → `21N`

### `stern_session_pages/218_Messianic_jews_Jewish_New_Testament_and_comments_o.md`

- `lesous`: 1 — `lesous` → `Iesous`
- `verse_l`: 1 — `: l` → `:1`

### `stern_session_pages/222_Messianic_jews_Jewish_New_Testament_and_comments_o.md`

- `ihe`: 1 — `ihe` → `the`

### `stern_session_pages/223_Messianic_jews_Jewish_New_Testament_and_comments_o.md`

- `ml_mt`: 1 — `Ml` → `Mt`
- `arc_are`: 1 — `arc` → `are`

### `stern_session_pages/225_Messianic_jews_Jewish_New_Testament_and_comments_o.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/226_Messianic_jews_Jewish_New_Testament_and_comments_o.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/227_Messianic_jews_Jewish_New_Testament_and_comments_o.md`

- `ml_mt`: 1 — `Ml` → `Mt`
- `paren_ref_space`: 1 — `1:19( 17)` → `1:19(17)`

### `stern_session_pages/230_Yaakov_Jewish_New_Testament_and_comment_David_H_St.md`

- `digit_in`: 1 — `1IN` → `11N`

### `stern_session_pages/241_1_Yochanan_Jewish_New_Testament_and_comment_David_.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/243_Revelation_Jewish_New_Testament_JNT_CJNT_David_H_S.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/246_Revelation_Jewish_New_Testament_JNT_CJNT_David_H_S.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/251_Revelation_Jewish_New_Testament_JNT_CJNT_David_H_S.md`

- `ml_mt`: 1 — `Ml` → `Mt`

### `stern_session_pages/253_Revelation_Jewish_New_Testament_JNT_CJNT_David_H_S.md`

- `lesous`: 1 — `lesous` → `Iesous`

### `stern_session_pages/262_Revelation_Jewish_New_Testament_JNT_CJNT_David_H_S.md`

- `digit_in`: 1 — `2IN` → `21N`
