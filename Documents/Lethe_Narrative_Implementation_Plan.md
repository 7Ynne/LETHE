# Lethe - Narrative Implementation Planning Document

**Status:** Updated for the recovered Act 1 implementation. Existing narrative source references and unresolved DOCX issues are retained.
**Source authority:** `Documents/Lethe_Formatted_Final.docx` remains authoritative for its original scenes. `Documents/Lethe_Act1_Recovered_Scenes_04-06.md` is the source for the recovered Cafeteria body and added Classroom and Last Entry scenes. `scenes.js` is implementation data, not a narrative authority.
**Reference system:** `p.N` means paragraph N in the Word document, numbered in document order. Source text shown as evidence is read directly from the DOCX; no narrative passage is rewritten.

## Confirmed source facts and proposed implementation decisions

### Confirmed from the source

- The Word document contains 17 original scene headings distributed across four Acts.
- The recovered supplement supplies the body for the existing DOCX Cafeteria scene and two additional Act 1 scenes, Classroom and Last Entry. The implementation inventory now has 19 scenes total: 7 in Act 1, 4 in Act 2, 5 in Act 3, and 3 in Act 4.
- Original DOCX scene order, choices, and route markers remain as documented below; the three recovered scenes follow Cafeteria in supplement order.
- A single embedded Word image exists. Background image files and verified/provisional assignments are documented in `Documents/Lethe_Asset_Mapping_Draft.md`.
- There are no `[NARRATION]` section labels. Visual direction, internal-monologue, dialogue, and production labels are present.

### Implementation decisions now in use

- Keep existing scene IDs where present. The Cafeteria retains `ACT01_SCENE05_CAFETERIA`; the two new supplement scenes use `ACT01_SCENE06_THE_CLASSROOM` and `ACT01_SCENE07_THE_LAST_ENTRY`.
- Destinations not confirmed by the source remain marked unresolved. Recovered transition markers are mapped only where their numbered targets correspond to these supplied scene headings.
- Document order alone is not evidence of a conditional branch or explicit scene transition.

## 1. Complete scene inventory by Act

Scene IDs use source order within each Act and a title slug; original source headings are preserved. DOCX paragraph spans and supplement line ranges remain distinct anchors. In the source inventory below, `(asset TBD)` means the DOCX supplies no filename; see the Asset Mapping for current assignments and certainty.

### Act 1 - ACT 1 · INTRODUCTION

| Scene ID | Source scene heading | Source paragraph span | Source location / background labels | Inventory notes |
|---|---|---:|---|---|
| `ACT01_SCENE01_THE_RECORDING` | SCENE 01 — THE RECORDING | p.1-p.44 | Location: Adrian's Bedroom; background label: Bedroom interior (asset TBD) | No inventory-specific issue detected. |
| `ACT01_SCENE02_BREAKFAST` | SCENE 01.B — BREAKFAST | p.45-p.76 | Location: Adrian's Dining room; background label: Dining room (asset TBD) | No inventory-specific issue detected. |
| `ACT01_SCENE03_THE_TRAIN` | SCENE 02 — THE TRAIN | p.77-p.141 | Location: TRAIN; background label: Train interior (asset TBD) | No inventory-specific issue detected. |
| `ACT01_SCENE04_SCHOOL_LOBBY` | SCENE 03 — SCHOOL LOBBY | p.142-p.173 | Location: SCHOOL; background label: School hallway (asset TBD) | No inventory-specific issue detected. |
| `ACT01_SCENE05_CAFETERIA` | SCENE 04 — CAFETERIA | DOCX p.174-p.181; supplement L1-L376 | Location: SCHOOL; Cafeteria; `Assets/Backgrounds/Cafeteria_.jpg` | DOCX remains metadata-only; full body recovered from supplement. Existing ID retained. |
| `ACT01_SCENE06_THE_CLASSROOM` | SCENE 05 — THE CLASSROOM | supplement L384-L578 | Location: School; Classroom; `Assets/Backgrounds/Classroom_.jpg` | Recovered scene; confirmed background match. |
| `ACT01_SCENE07_THE_LAST_ENTRY` | SCENE 06 — THE LAST ENTRY | supplement L586-L840 | Location: Main Character's Bedroom; Bedroom interior; `Assets/Backgrounds/Bedroom_.jpg` | Recovered scene; Chapter 1 ending. |

### Act 2 - ACT 2 · DAY 07

| Scene ID | Source scene heading | Source paragraph span | Source location / background labels | Inventory notes |
|---|---|---:|---|---|
| `ACT02_SCENE01_THE_COMMUNITY_COURTYARD` | SCENE 01 — THE COMMUNITY COURTYARD | p.182-p.559 | Location: not specified; background label: not specified (asset TBD) | Characters field absent. Background label absent. Audio label absent. |
| `ACT02_SCENE02_THE_TRAIN` | SCENE 02 — THE TRAIN | p.560-p.992 | Location: Public Train; background label: Train interior (asset TBD) | No inventory-specific issue detected. |
| `ACT02_SCENE03_THE_UNANSWERED` | SCENE 03 — THE UNANSWERED | p.993-p.1220 | Location: Adrian's Bedroom; background label: Bedroom interior (asset TBD) | No inventory-specific issue detected. |
| `ACT02_SCENE04_THE_MONTHLY_ALLOCATION` | SCENE 01 — THE MONTHLY ALLOCATION | p.1221-p.1619 | Location: Adrian's Residence; background label: Dining room, residential interior (asset TBD) | No inventory-specific issue detected. |

### Act 3 - ACT 3 · TARTARUS

| Scene ID | Source scene heading | Source paragraph span | Source location / background labels | Inventory notes |
|---|---|---:|---|---|
| `ACT03_SCENE01_DR_NAVARRO` | SCENE 01 — DR. NAVARRO | p.1620-p.2344 | Location: School Research Wing; background label: School Research Laboratory (asset TBD) | No inventory-specific issue detected. |
| `ACT03_SCENE02_THE_SCHOOL_PARK` | SCENE 02 — THE SCHOOL PARK | p.2345-p.2601 | Location: School Park; background label: not specified (asset TBD) | Characters field absent. Background label absent. Audio label absent. |
| `ACT03_SCENE03_THE_GUIDE` | SCENE 03 — THE GUIDE | p.2602-p.2669 | Location: Adrian's Residence — Bedroom; background label: not specified (asset TBD) | Characters field absent. Background label absent. Audio label absent. |
| `ACT03_SCENE04_THE_DESCENT` | SCENE 01 — THE DESCENT | p.2670-p.3038 | Location: Adrian's Residence — Bedroom; background label: not specified (asset TBD) | Characters field absent. Background label absent. Audio label absent. |
| `ACT03_SCENE05_THE_HOUSEHOLD` | SCENE 00 — THE HOUSEHOLD | p.3039-p.3344 | Location: Adrian's Residence — Dining Area; background label: not specified (asset TBD) | Characters field absent. Background label absent. Audio label absent. Placeholder-like day value requires review. |

### Act 4 - ACT 4 · LETHE

| Scene ID | Source scene heading | Source paragraph span | Source location / background labels | Inventory notes |
|---|---|---:|---|---|
| `ACT04_SCENE01_THE_WARD` | SCENE 01 — THE WARD | p.3345-p.3894 | Location: Civic Medical Centre — Restorative Care Ward; background label: not specified (asset TBD) | Characters field absent. Background label absent. Audio label absent. |
| `ACT04_SCENE02_THE_COAST` | SCENE 01 — THE COAST | p.3895-p.4071 | Location: not specified; background label: not specified (asset TBD) | Characters field absent. Background label absent. Audio label absent. |
| `ACT04_SCENE03_THE_RETURN` | SCENE 01 — THE RETURN | p.4072-p.4326 | Location: Adrian's Residence — Bedroom; background label: Bedroom interior (asset TBD) | No inventory-specific issue detected. |

Background labels are source metadata only. Confirmed background filenames for recovered scenes match the existing asset mapping; audio labels remain descriptive metadata, not asset references.

## 2. Characters and dialogue occurrences

All counts and paragraph anchors in this section refer to speaker-label occurrences in the original DOCX only; cast metadata is not counted as dialogue. Recovered supplement speaker mappings and counts are in section 10.

### Adrian - 709 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- `ACT01_SCENE01_THE_RECORDING`: p.11, p.15, p.26, p.33, p.39
- `ACT01_SCENE02_BREAKFAST`: p.55, p.59, p.74
- `ACT01_SCENE03_THE_TRAIN`: p.109, p.117, p.126, p.130, p.134, p.139
- `ACT01_SCENE04_SCHOOL_LOBBY`: p.151, p.155, p.159, p.163, p.171
- `ACT02_SCENE01_THE_COMMUNITY_COURTYARD`: p.185, p.189, p.193, p.197, p.201, p.205, p.209, p.217, p.221, p.225, p.229, p.240, p.244, p.249, p.255, p.259, p.263, p.268, p.279, p.283, p.287, p.291, p.295, p.299, p.303, p.308, p.311, p.315, p.319, p.326, p.334, p.338, p.342, p.346, p.350, p.353, p.357, p.361, p.365, p.369, p.373, p.377, p.381, p.389, p.394, p.398, p.402, p.405, p.409, p.413, p.417, p.425, p.433, p.441, p.446, p.450, p.454, p.460, p.464, p.467, p.471, p.475, p.479, p.487, p.491, p.494, p.500, p.504, p.513, p.520, p.523, p.534, p.538, p.551
- `ACT02_SCENE02_THE_TRAIN`: p.579, p.587, p.591, p.595, p.599, p.603, p.607, p.611, p.615, p.619, p.623, p.627, p.631, p.635, p.638, p.642, p.646, p.649, p.653, p.657, p.661, p.672, p.680, p.688, p.693, p.697, p.705, p.709, p.714, p.718, p.722, p.726, p.730, p.734, p.742, p.746, p.749, p.753, p.757, p.760, p.764, p.772, p.778, p.786, p.790, p.803, p.807, p.819, p.823, p.827, p.831, p.850, p.855, p.859, p.866, p.870, p.874, p.878, p.882, p.889, p.893, p.898, p.902, p.906, p.913, p.917, p.923, p.927, p.939, p.943, p.947, p.954, p.958, p.974, p.978
- `ACT02_SCENE03_THE_UNANSWERED`: p.1010, p.1014, p.1025, p.1029, p.1033, p.1037, p.1041, p.1045, p.1054, p.1058, p.1062, p.1066, p.1070, p.1079, p.1083, p.1087, p.1091, p.1095, p.1099, p.1103, p.1109, p.1113, p.1124, p.1128, p.1134, p.1138, p.1142, p.1146, p.1155, p.1160, p.1164, p.1168, p.1177, p.1181
- `ACT02_SCENE04_THE_MONTHLY_ALLOCATION`: p.1241, p.1245, p.1249, p.1255, p.1259, p.1266, p.1270, p.1274, p.1278, p.1282, p.1286, p.1292, p.1304, p.1310, p.1314, p.1320, p.1324, p.1336, p.1340, p.1346, p.1356, p.1376, p.1390, p.1401, p.1409, p.1413, p.1417, p.1433, p.1448, p.1452, p.1476, p.1482, p.1490, p.1496, p.1505, p.1513, p.1519, p.1528, p.1534, p.1546, p.1554, p.1558, p.1564, p.1568, p.1572, p.1581, p.1585, p.1589, p.1598, p.1604
- `ACT03_SCENE01_DR_NAVARRO`: p.1638, p.1644, p.1651, p.1657, p.1661, p.1675, p.1679, p.1683, p.1689, p.1693, p.1699, p.1717, p.1721, p.1725, p.1729, p.1735, p.1739, p.1743, p.1749, p.1767, p.1771, p.1775, p.1779, p.1785, p.1789, p.1793, p.1797, p.1801, p.1805, p.1809, p.1813, p.1829, p.1833, p.1837, p.1841, p.1845, p.1853, p.1857, p.1861, p.1865, p.1869, p.1873, p.1877, p.1893, p.1897, p.1901, p.1905, p.1909, p.1913, p.1919, p.1925, p.1929, p.1935, p.1939, p.1945, p.1951, p.1959, p.1963, p.1967, p.1971, p.1975, p.1979, p.1983, p.1987, p.1993, p.1997, p.2001, p.2005, p.2009, p.2015, p.2019, p.2023, p.2027, p.2031, p.2038, p.2042, p.2046, p.2057, p.2061, p.2067, p.2071, p.2082, p.2088, p.2094, p.2098, p.2102, p.2106, p.2112, p.2116, p.2120, p.2124, p.2130, p.2137, p.2141, p.2147, p.2151, p.2155, p.2159, p.2163, p.2167, p.2175, p.2179, p.2183, p.2187, p.2191, p.2199, p.2203, p.2207, p.2211, p.2221, p.2231, p.2235, p.2239, p.2245, p.2256, p.2260, p.2268, p.2284, p.2288, p.2294, p.2298, p.2302, p.2325, p.2332
- `ACT03_SCENE02_THE_SCHOOL_PARK`: p.2354, p.2356, p.2358, p.2363, p.2365, p.2369, p.2371, p.2373, p.2377, p.2382, p.2384, p.2390, p.2392, p.2398, p.2400, p.2402, p.2404, p.2409, p.2411, p.2413, p.2417, p.2419, p.2421, p.2423, p.2427, p.2429, p.2431, p.2433, p.2437, p.2441, p.2443, p.2445, p.2447, p.2452, p.2454, p.2456, p.2460, p.2462, p.2464, p.2466, p.2472, p.2474, p.2478, p.2480, p.2485, p.2487, p.2492, p.2494, p.2499, p.2501, p.2505, p.2507, p.2512, p.2514, p.2519, p.2524, p.2526, p.2543, p.2549, p.2553, p.2555, p.2557, p.2559, p.2561, p.2565, p.2567, p.2572, p.2581, p.2588, p.2590, p.2592
- `ACT03_SCENE03_THE_GUIDE`: p.2625, p.2629, p.2631, p.2633, p.2635, p.2639, p.2641, p.2648, p.2650, p.2659
- `ACT03_SCENE04_THE_DESCENT`: p.2734
- `ACT03_SCENE05_THE_HOUSEHOLD`: p.3067, p.3074, p.3076, p.3082, p.3084, p.3086, p.3090, p.3092, p.3094, p.3108, p.3110, p.3112, p.3114, p.3118, p.3125, p.3127, p.3140, p.3142, p.3144, p.3148, p.3153, p.3155, p.3159, p.3164, p.3166, p.3168, p.3171, p.3173, p.3175, p.3177, p.3181, p.3186, p.3200, p.3202, p.3204, p.3213, p.3215, p.3217, p.3220, p.3222, p.3226, p.3232, p.3235, p.3260, p.3263, p.3278, p.3280, p.3282, p.3287, p.3289, p.3292, p.3300, p.3306, p.3310
- `ACT04_SCENE01_THE_WARD`: p.3363, p.3365, p.3369, p.3371, p.3375, p.3377, p.3379, p.3381, p.3385, p.3387, p.3389, p.3393, p.3395, p.3397, p.3401, p.3403, p.3407, p.3409, p.3411, p.3415, p.3417, p.3419, p.3421, p.3425, p.3427, p.3429, p.3433, p.3435, p.3440, p.3447, p.3452, p.3454, p.3458, p.3460, p.3462, p.3464, p.3468, p.3470, p.3472, p.3475, p.3477, p.3479, p.3484, p.3486, p.3488, p.3493, p.3495, p.3497, p.3501, p.3505, p.3507, p.3509, p.3513, p.3515, p.3517, p.3525, p.3527, p.3529, p.3531, p.3536, p.3541, p.3543, p.3557, p.3564, p.3566, p.3568, p.3573, p.3575, p.3577, p.3584, p.3589, p.3591, p.3593, p.3596, p.3598, p.3602, p.3604, p.3608, p.3610, p.3617, p.3619, p.3624, p.3626, p.3628, p.3638, p.3640, p.3642, p.3647, p.3652, p.3654, p.3656, p.3658, p.3662, p.3664, p.3666, p.3668, p.3672, p.3674, p.3676, p.3678, p.3680, p.3682, p.3686, p.3688, p.3690, p.3692, p.3694, p.3698, p.3700, p.3702, p.3704, p.3706, p.3708, p.3710, p.3714, p.3716, p.3718, p.3720, p.3722, p.3729, p.3734, p.3736, p.3738, p.3740, p.3742, p.3746, p.3748, p.3750, p.3755, p.3760, p.3762, p.3764, p.3773, p.3775, p.3777, p.3779, p.3783, p.3785, p.3789, p.3791, p.3795, p.3803, p.3809, p.3811, p.3817, p.3819, p.3821, p.3825, p.3827, p.3829, p.3833, p.3835, p.3839, p.3875, p.3877, p.3881
- `ACT04_SCENE02_THE_COAST`: p.3906, p.3913, p.3917, p.3921, p.3929, p.3933, p.3940, p.3946, p.3954, p.3960, p.3966, p.3970, p.3976, p.3984, p.3988, p.3992, p.3999, p.4008, p.4012, p.4016, p.4020, p.4029, p.4033, p.4037, p.4041, p.4054, p.4058, p.4062
- `ACT04_SCENE03_THE_RETURN`: p.4101, p.4105, p.4109, p.4123, p.4128, p.4132, p.4136, p.4143, p.4209, p.4238, p.4242, p.4290, p.4296

### Adrian's Guide - 133 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- `ACT01_SCENE01_THE_RECORDING`: p.13, p.17, p.24, p.31, p.35, p.42
- `ACT02_SCENE02_THE_TRAIN`: p.585, p.589, p.593, p.597, p.601, p.605, p.609, p.613, p.617, p.621, p.625, p.629, p.633, p.640, p.644, p.651, p.655, p.659, p.663, p.670, p.674, p.678, p.682, p.686, p.690, p.695, p.707, p.712, p.716, p.720, p.724, p.728, p.732, p.736, p.744, p.751, p.755, p.762, p.770, p.776, p.784, p.788, p.792, p.795, p.801, p.805, p.809, p.812, p.821, p.825, p.829, p.833, p.970, p.976, p.980
- `ACT02_SCENE03_THE_UNANSWERED`: p.1008, p.1012, p.1016, p.1023, p.1027, p.1031, p.1035, p.1039, p.1043, p.1047, p.1056, p.1060, p.1064, p.1068, p.1072, p.1081, p.1085, p.1089, p.1093, p.1097, p.1101, p.1111, p.1115, p.1153, p.1157, p.1162, p.1166, p.1170, p.1179, p.1183, p.1216
- `ACT02_SCENE04_THE_MONTHLY_ALLOCATION`: p.1308, p.1312, p.1316, p.1578, p.1583, p.1587
- `ACT03_SCENE01_DR_NAVARRO`: p.2219, p.2223, p.2266, p.2270, p.2323, p.2327, p.2330, p.2334
- `ACT03_SCENE03_THE_GUIDE`: p.2626, p.2630, p.2632, p.2634, p.2638, p.2640, p.2642, p.2649, p.2653, p.2660
- `ACT04_SCENE03_THE_RETURN`: p.4097, p.4103, p.4107, p.4111, p.4121, p.4130, p.4134, p.4138, p.4145, p.4204, p.4211, p.4230, p.4240, p.4244, p.4288, p.4292, p.4321

### Mother - 112 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- `ACT01_SCENE02_BREAKFAST`: p.57, p.62, p.68
- `ACT02_SCENE03_THE_UNANSWERED`: p.1122, p.1126, p.1130, p.1136, p.1140, p.1144
- `ACT02_SCENE04_THE_MONTHLY_ALLOCATION`: p.1243, p.1247, p.1257, p.1261, p.1264, p.1268, p.1272, p.1276, p.1280, p.1284, p.1288, p.1294, p.1306, p.1318, p.1322, p.1326, p.1334, p.1338, p.1342, p.1348, p.1358, p.1362, p.1366, p.1370, p.1380, p.1386, p.1405, p.1429, p.1437, p.1441, p.1458, p.1494, p.1509, p.1530, p.1540, p.1550, p.1566, p.1596, p.1600
- `ACT03_SCENE05_THE_HOUSEHOLD`: p.3060, p.3063, p.3068, p.3071, p.3075, p.3077, p.3081, p.3085, p.3087, p.3091, p.3093, p.3095, p.3099, p.3109, p.3111, p.3117, p.3123, p.3126, p.3141, p.3152, p.3165, p.3172, p.3176, p.3185, p.3196, p.3201, p.3203, p.3216, p.3221, p.3238, p.3259, p.3265, p.3271, p.3273, p.3286, p.3288, p.3305, p.3326
- `ACT04_SCENE01_THE_WARD`: p.3553, p.3556, p.3560, p.3563, p.3565, p.3567, p.3569, p.3579, p.3581, p.3585, p.3588, p.3592, p.3594, p.3603, p.3607, p.3611, p.3614, p.3616, p.3618, p.3772, p.3776, p.3782, p.3788, p.3790, p.3796, p.3798

### Father - 80 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- `ACT01_SCENE02_BREAKFAST`: p.65
- `ACT02_SCENE04_THE_MONTHLY_ALLOCATION`: p.1354, p.1360, p.1364, p.1368, p.1372, p.1378, p.1382, p.1388, p.1392, p.1399, p.1403, p.1407, p.1411, p.1415, p.1419, p.1427, p.1431, p.1435, p.1439, p.1444, p.1450, p.1454, p.1461, p.1467, p.1472, p.1480, p.1485, p.1492, p.1498, p.1503, p.1507, p.1511, p.1515, p.1521, p.1526, p.1532, p.1536, p.1542, p.1548, p.1552, p.1556, p.1560, p.1570, p.1602
- `ACT03_SCENE05_THE_HOUSEHOLD`: p.3066, p.3083, p.3103, p.3113, p.3143, p.3154, p.3167, p.3174, p.3180, p.3205, p.3210, p.3214, p.3225, p.3227, p.3293, p.3314
- `ACT04_SCENE01_THE_WARD`: p.3572, p.3574, p.3576, p.3578, p.3580, p.3590, p.3595, p.3597, p.3601, p.3609, p.3623, p.3625, p.3627, p.3631, p.3774, p.3778, p.3784, p.3794, p.3797

### Mother's Guide - 7 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- `ACT03_SCENE05_THE_HOUSEHOLD`: p.3136, p.3147, p.3158, p.3192, p.3197, p.3256, p.3334

### Father's Guide - 3 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- `ACT03_SCENE05_THE_HOUSEHOLD`: p.3132, p.3191, p.3208

### Nico - 16 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- `ACT01_SCENE03_THE_TRAIN`: p.111, p.115, p.122, p.128, p.132, p.137
- `ACT02_SCENE01_THE_COMMUNITY_COURTYARD`: p.187, p.191, p.195, p.199, p.203, p.207, p.211, p.219, p.223, p.227

### Rando 1 - 5 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- `ACT01_SCENE03_THE_TRAIN`: p.87, p.93, p.99, p.103, p.107

### Rando 2 - 4 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- `ACT01_SCENE03_THE_TRAIN`: p.89, p.97, p.101, p.105

### Nico's Guide - 0 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- No explicit matching speaker-label anchor found.

### Rando 1's Guide - 0 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- No explicit matching speaker-label anchor found.

### Rando 2's Guide - 0 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- No explicit matching speaker-label anchor found.

### Raph - 5 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- `ACT01_SCENE04_SCHOOL_LOBBY`: p.153, p.157, p.161, p.165, p.168

### Raph's Guide - 0 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- No explicit matching speaker-label anchor found.

### Xyra - 304 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- `ACT02_SCENE01_THE_COMMUNITY_COURTYARD`: p.238, p.242, p.246, p.251, p.257, p.261, p.265, p.270, p.277, p.281, p.285, p.289, p.293, p.297, p.301, p.305, p.313, p.317, p.321, p.328, p.336, p.340, p.344, p.348, p.355, p.359, p.363, p.367, p.371, p.375, p.379, p.387, p.391, p.396, p.400, p.407, p.411, p.415, p.423, p.427, p.431, p.435, p.439, p.443, p.448, p.452, p.462, p.469, p.473, p.477, p.485, p.489, p.498, p.502, p.511, p.515, p.518, p.525, p.528, p.536, p.540, p.549, p.553
- `ACT02_SCENE02_THE_TRAIN`: p.848, p.853, p.857, p.861, p.864, p.868, p.872, p.876, p.880, p.885, p.891, p.896, p.900, p.904, p.908, p.911, p.915, p.920, p.925, p.929, p.937, p.941, p.945, p.952, p.956
- `ACT03_SCENE02_THE_SCHOOL_PARK`: p.2353, p.2355, p.2357, p.2359, p.2362, p.2364, p.2366, p.2370, p.2372, p.2374, p.2378, p.2381, p.2383, p.2385, p.2389, p.2391, p.2393, p.2397, p.2399, p.2401, p.2403, p.2405, p.2410, p.2412, p.2416, p.2418, p.2420, p.2422, p.2424, p.2428, p.2430, p.2432, p.2436, p.2438, p.2442, p.2444, p.2446, p.2451, p.2453, p.2455, p.2457, p.2461, p.2463, p.2465, p.2467, p.2471, p.2473, p.2477, p.2479, p.2481, p.2484, p.2486, p.2488, p.2491, p.2493, p.2495, p.2498, p.2500, p.2504, p.2506, p.2508, p.2511, p.2513, p.2515, p.2518, p.2520, p.2523, p.2525, p.2529, p.2532, p.2540, p.2544, p.2548, p.2550, p.2554, p.2556, p.2558, p.2560, p.2562, p.2566, p.2568, p.2571, p.2573, p.2577, p.2580, p.2582, p.2585, p.2587, p.2589, p.2591, p.2593
- `ACT04_SCENE01_THE_WARD`: p.3359, p.3362, p.3364, p.3366, p.3370, p.3372, p.3376, p.3378, p.3380, p.3382, p.3386, p.3388, p.3392, p.3394, p.3396, p.3398, p.3402, p.3404, p.3408, p.3410, p.3412, p.3416, p.3418, p.3420, p.3422, p.3426, p.3428, p.3430, p.3434, p.3436, p.3439, p.3441, p.3444, p.3448, p.3453, p.3455, p.3459, p.3461, p.3463, p.3465, p.3469, p.3471, p.3476, p.3478, p.3480, p.3485, p.3487, p.3489, p.3492, p.3494, p.3496, p.3498, p.3502, p.3506, p.3508, p.3514, p.3516, p.3518, p.3522, p.3526, p.3528, p.3530, p.3532, p.3535, p.3537, p.3540, p.3542, p.3544, p.3615, p.3715, p.3717, p.3719, p.3721, p.3725, p.3747, p.3749, p.3751, p.3754, p.3756, p.3802, p.3804, p.3808, p.3810, p.3812, p.3816, p.3818, p.3820, p.3826, p.3828, p.3834, p.3838, p.3840, p.3874, p.3876, p.3878
- `ACT04_SCENE02_THE_COAST`: p.3904, p.3911, p.3915, p.3919, p.3923, p.3931, p.3938, p.3942, p.3948, p.3958, p.3962, p.3968, p.3974, p.3978, p.3986, p.3990, p.3997, p.4001, p.4006, p.4010, p.4014, p.4018, p.4022, p.4027, p.4031, p.4035, p.4039, p.4052, p.4056, p.4060

### Passengers - 0 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- No explicit matching speaker-label anchor found.

### Dr. Navarro - 123 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- `ACT03_SCENE01_DR_NAVARRO`: p.1636, p.1640, p.1647, p.1653, p.1659, p.1663, p.1673, p.1677, p.1681, p.1685, p.1691, p.1695, p.1701, p.1715, p.1719, p.1723, p.1727, p.1731, p.1737, p.1741, p.1745, p.1751, p.1765, p.1769, p.1773, p.1777, p.1781, p.1787, p.1791, p.1795, p.1799, p.1803, p.1807, p.1811, p.1815, p.1827, p.1831, p.1835, p.1839, p.1843, p.1847, p.1855, p.1859, p.1863, p.1867, p.1871, p.1875, p.1879, p.1895, p.1899, p.1903, p.1907, p.1911, p.1915, p.1927, p.1931, p.1937, p.1941, p.1947, p.1961, p.1965, p.1969, p.1973, p.1977, p.1981, p.1985, p.1995, p.1999, p.2003, p.2007, p.2017, p.2021, p.2025, p.2029, p.2033, p.2040, p.2044, p.2048, p.2055, p.2059, p.2063, p.2069, p.2076, p.2084, p.2090, p.2096, p.2100, p.2104, p.2110, p.2114, p.2122, p.2128, p.2135, p.2139, p.2143, p.2149, p.2153, p.2157, p.2161, p.2165, p.2169, p.2177, p.2181, p.2185, p.2189, p.2197, p.2201, p.2205, p.2209, p.2213, p.2229, p.2233, p.2237, p.2241, p.2247, p.2254, p.2258, p.2262, p.2282, p.2286, p.2290, p.2296, p.2300

### Dr. Navarro's Guide - 1 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- `ACT03_SCENE01_DR_NAVARRO`: p.2264

### Students - 0 dialogue-label anchor(s)
**Source status:** listed in source Characters metadata.
- No explicit matching speaker-label anchor found.

### Public Announcement - 3 dialogue-label anchor(s)
**Source status:** additional source speaker/voice label; confirm classification.
- `ACT02_SCENE01_THE_COMMUNITY_COURTYARD`: p.546
- `ACT03_SCENE04_THE_DESCENT`: p.2934
- `ACT04_SCENE02_THE_COAST`: p.4047

### Household Guide - 1 dialogue-label anchor(s)
**Source status:** additional source speaker/voice label; confirm classification.
- `ACT02_SCENE04_THE_MONTHLY_ALLOCATION`: p.1332

### Response Officer 1 - 5 dialogue-label anchor(s)
**Source status:** additional source speaker/voice label; confirm classification.
- `ACT03_SCENE05_THE_HOUSEHOLD`: p.3270, p.3272, p.3274, p.3299, p.3301

### Response Officer 2 - 1 dialogue-label anchor(s)
**Source status:** additional source speaker/voice label; confirm classification.
- `ACT03_SCENE05_THE_HOUSEHOLD`: p.3281

### Response Officers' Guide - 1 dialogue-label anchor(s)
**Source status:** additional source speaker/voice label; confirm classification.
- `ACT03_SCENE05_THE_HOUSEHOLD`: p.3342

### Dr. Von Dim - 49 dialogue-label anchor(s)
**Source status:** additional source speaker/voice label; confirm classification.
- `ACT03_SCENE05_THE_HOUSEHOLD`: p.3277, p.3279, p.3296, p.3311
- `ACT04_SCENE01_THE_WARD`: p.3637, p.3639, p.3641, p.3643, p.3646, p.3648, p.3651, p.3653, p.3655, p.3657, p.3659, p.3663, p.3665, p.3667, p.3669, p.3673, p.3675, p.3677, p.3679, p.3681, p.3685, p.3687, p.3689, p.3691, p.3693, p.3697, p.3699, p.3701, p.3703, p.3705, p.3707, p.3709, p.3711, p.3728, p.3730, p.3733, p.3735, p.3737, p.3739, p.3741, p.3743, p.3759, p.3761, p.3763, p.3765

## 3. Player choices and route markers

Choice wording below is copied from the source paragraphs following each option marker. Markers and branches remain in source order. A marker alone does not establish an implementation destination.

### ACT01_SCENE01_THE_RECORDING
- **Choice marker:** p.19 `[PLAYER CHOICE]`
- **Option marker:** p.22 `[Choice 1]`; following source text begins: `"I’m hungry. I think I should eat."`
- **Option marker:** p.29 `[Choice 2]`; following source text begins: `"It's time to prepare for school."`

### ACT02_SCENE01_THE_COMMUNITY_COURTYARD
- **Choice marker:** p.419 `[INTERACTIVE CHOICE]`
- **Option marker:** p.421 `OPTION A`; following source text begins: `"Would he have looked like your mother? Would he have had your eyes?"`
- **Option marker:** p.429 `OPTION B`; following source text begins: `"Do you think he would have liked the same things you do?"`
- **Option marker:** p.437 `OPTION C`; following source text begins: `"Did you ever imagine what it would be like to have him around?"`
- **Convergence marker:** p.445 `[ALL ROUTES RECONVERGE]`. The source does not give an outgoing scene ID here.

### ACT02_SCENE02_THE_TRAIN
- **Choice marker:** p.666 `[INTERACTIVE CHOICE]`
- **Option marker:** p.668 `OPTION A`; following source text begins: `"Who actually reviews these standards?"`
- **Option marker:** p.676 `OPTION B`; following source text begins: `"Can a family challenge the results of an assessment?"`
- **Option marker:** p.684 `OPTION C`; following source text begins: `"So people are expected to trust a process they cannot fully question?"`
- **Convergence marker:** p.692 `[ALL ROUTES RECONVERGE]`. The source does not give an outgoing scene ID here.

### ACT02_SCENE04_THE_MONTHLY_ALLOCATION
- **Choice marker:** p.1463 `[INTERACTIVE CHOICE]`
- **Option marker:** p.1465 `OPTION A`; following source text begins: `"Of course. I wouldn't want to waste what you've worked for."`
- **Option marker:** p.1470 `OPTION B`; following source text begins: `"But isn't asking questions part of learning?"`
- **Option marker:** p.1478 `OPTION C`; following source text begins: `"What if something that's already been addressed still needs questioning?"`
- **Convergence marker:** p.1484 `[ALL ROUTES RECONVERGE]`. The source does not give an outgoing scene ID here.

### ACT03_SCENE04_THE_DESCENT
- **Choice marker:** p.2800 `[INTERACTIVE CHOICE]`
- **Option marker:** p.2802 `OPTION A`; following source text begins: `"I need to stay here. I can't let it see me."`
- **Option marker:** p.2804 `OPTION B`; following source text begins: `"I can't stay here anymore. I need to get out."`

### Conditional scene and route markers

- Act 1 conditional: p.47 `THIS SCENE ONLY OCCURS IF YOU CHOOSE OPTION 1` explicitly makes the Breakfast scene conditional on Option 1 from the Recording scene. Option 2 has no explicit destination marker.
- Descent routes: p.2806, p.2894, p.2895, and p.3034 explicitly label Hide/Route A and Escape/Route B sections/endings.
- Household route continuations: p.3048 and p.3052 explicitly mark route-dependent sections; p.3058 says routes converged. Route callbacks at p.3243 and p.3248 are followed by p.3254 `[BOTH ROUTES CONTINUE]`.
- Recovered Act 1 transitions: supplement L376 `[TRANSITION TO SCENE 05]` targets Classroom; L578 `[TRANSITION TO SCENE 06]` targets Last Entry; L840 `[END OF CHAPTER 1]` is followed by the task-specified Act 2 Community Courtyard.
- All route and continuation markers in the original DOCX (convergence markers do not identify an outgoing scene unless the source names one):
  - p.47 `THIS SCENE ONLY OCCURS IF YOU CHOOSE OPTION 1` - ACT01_SCENE02_BREAKFAST
  - p.445 `[ALL ROUTES RECONVERGE]` - outgoing destination not named
  - p.692 `[ALL ROUTES RECONVERGE]` - outgoing destination not named
  - p.1484 `[ALL ROUTES RECONVERGE]` - outgoing destination not named
  - p.1618 `TRANSITION TO SCENE 3` - outgoing target unresolved; the wording conflicts with the next printed heading
  - p.2344 `[TRANSITION TO SCENE 02]` - ACT03_SCENE01_DR_NAVARRO
  - p.2806 `[ROUTE A — HIDE]` - ACT03_SCENE04_THE_DESCENT
  - p.2894 `**[END ROUTE A]**` - ACT03_SCENE04_THE_DESCENT
  - p.2895 `[ROUTE B — ESCAPE]` - ACT03_SCENE04_THE_DESCENT
  - p.3034 `[END ROUTE B]` - ACT03_SCENE04_THE_DESCENT
  - p.3047 `[VISUAL DIRECTION — ROUTE CONTINUITY]` - ACT03_SCENE05_THE_HOUSEHOLD
  - p.3048 `[ROUTE A — IF HIDE WAS SELECTED]` - ACT03_SCENE05_THE_HOUSEHOLD
  - p.3052 `[ROUTE B — IF ESCAPE WAS SELECTED]` - ACT03_SCENE05_THE_HOUSEHOLD
  - p.3058 `[ROUTES CONVERGED]` - ACT03_SCENE05_THE_HOUSEHOLD
  - p.3242 `[VISUAL DIRECTION — ROUTE CALLBACK]` - ACT03_SCENE05_THE_HOUSEHOLD
  - p.3243 `[ROUTE A — IF HIDE WAS SELECTED]` - ACT03_SCENE05_THE_HOUSEHOLD
  - p.3248 `[ROUTE B — IF ESCAPE WAS SELECTED]` - ACT03_SCENE05_THE_HOUSEHOLD
  - p.3254 `[BOTH ROUTES CONTINUE]` - ACT03_SCENE05_THE_HOUSEHOLD
  - p.3898 `[CONTINUATION]` - ACT04_SCENE02_THE_COAST

## 4. Branching map: explicitly documented destinations

| Source | Source evidence | Documented destination/result | Status |
|---|---|---|---|
| Recording Option 1 | p.47 conditional marker | `ACT01_SCENE02_BREAKFAST` (Breakfast) | Source explicitly makes Breakfast conditional on Option 1; current implementation continues from Breakfast to Train. |
| Recording Option 2 | Option marker p.29; no destination marker | Source: none stated | Source destination remains unresolved. Current implementation sends Option 2 to `ACT01_SCENE03_THE_TRAIN`, bypassing Breakfast. |
| Community Courtyard A/B/C | Choice p.419-p.437; convergence p.445 | Routes converge at source marker; no destination scene ID | Convergence explicit; outgoing destination unresolved. |
| Act 2 Train A/B/C | Choice p.666-p.684; convergence p.692 | Routes converge at source marker; no destination scene ID | Convergence explicit; outgoing destination unresolved. |
| Monthly Allocation A/B/C | Choice p.1463-p.1478; convergence p.1484 | Routes converge at source marker; no destination scene ID | Convergence explicit; outgoing destination unresolved. |
| Descent Option A / Hide | p.2802, route p.2806, end p.2894 | Route-specific section in following Household scene p.3048 | Route follow-up explicit; implementation target ID unresolved. |
| Descent Option B / Escape | p.2804, route p.2895, end p.3034 | Route-specific section in following Household scene p.3052 | Route follow-up explicit; implementation target ID unresolved. |
| Hide / Escape route sections | Convergence p.3058; callbacks p.3243/p.3248; both continue p.3254 | Convergence and shared continuation explicitly stated | Confirmed by marker; destination scene ID not stated. |
| Dr. Navarro scene | `[TRANSITION TO SCENE 02]` at p.2344 | `ACT03_SCENE02_THE_SCHOOL_PARK` / source heading `SCENE 02 - THE SCHOOL PARK` follows | Explicit marker and next heading agree. |
| Monthly Allocation scene | `TRANSITION TO SCENE 3` at p.1618 | Next heading is `ACT03_SCENE01_DR_NAVARRO` / printed `SCENE 01 - DR. NAVARRO` | Explicit target wording conflicts with next heading; unresolved. |

## 5. Unresolved or ambiguous scene transitions

Document order is confirmed; it is not by itself evidence of a branch target. Adjacent headings without source transition markers remain sequence-only.
- `ACT01_SCENE01_THE_RECORDING` to `ACT01_SCENE02_BREAKFAST`: Option 1 condition to Breakfast is explicit; Option 2 target unresolved. Source headings at p.1 and p.45.
- `ACT01_SCENE02_BREAKFAST` to `ACT01_SCENE03_THE_TRAIN`: Sequence only; no explicit transition marker found. Source headings at p.45 and p.77.
- `ACT01_SCENE03_THE_TRAIN` to `ACT01_SCENE04_SCHOOL_LOBBY`: Sequence only; no explicit transition marker found. Source headings at p.77 and p.142.
- `ACT01_SCENE04_SCHOOL_LOBBY` to `ACT01_SCENE05_CAFETERIA`: Sequence only; no explicit transition marker found. Source headings at p.142 and p.174.
- `ACT01_SCENE05_CAFETERIA` to `ACT01_SCENE06_THE_CLASSROOM`: Explicit `[TRANSITION TO SCENE 05]` in recovered supplement L376.
- `ACT01_SCENE06_THE_CLASSROOM` to `ACT01_SCENE07_THE_LAST_ENTRY`: Explicit `[TRANSITION TO SCENE 06]` in recovered supplement L578.
- `ACT01_SCENE07_THE_LAST_ENTRY` to `ACT02_SCENE01_THE_COMMUNITY_COURTYARD`: `[END OF CHAPTER 1]` at supplement L840; implementation follows the requested sequence into the existing Act 2 opening.
- `ACT02_SCENE01_THE_COMMUNITY_COURTYARD` to `ACT02_SCENE02_THE_TRAIN`: Sequence only; no explicit transition marker found. Source headings at p.182 and p.560.
- `ACT02_SCENE02_THE_TRAIN` to `ACT02_SCENE03_THE_UNANSWERED`: Sequence only; no explicit transition marker found. Source headings at p.560 and p.993.
- `ACT02_SCENE03_THE_UNANSWERED` to `ACT02_SCENE04_THE_MONTHLY_ALLOCATION`: Sequence only; no explicit transition marker found. Source headings at p.993 and p.1221.
- `ACT02_SCENE04_THE_MONTHLY_ALLOCATION` to `ACT03_SCENE01_DR_NAVARRO`: Explicit `Scene 3` target conflicts with next heading `Scene 01 - Dr. Navarro`. Source headings at p.1221 and p.1620; transition target unresolved.
- `ACT03_SCENE01_DR_NAVARRO` to `ACT03_SCENE02_THE_SCHOOL_PARK`: Explicit transition to Scene 02 agrees with next heading. Source headings at p.1620 and p.2345.
- `ACT03_SCENE02_THE_SCHOOL_PARK` to `ACT03_SCENE03_THE_GUIDE`: Sequence only; no explicit transition marker found. Source headings at p.2345 and p.2602.
- `ACT03_SCENE03_THE_GUIDE` to `ACT03_SCENE04_THE_DESCENT`: Sequence only; no explicit transition marker found. Source headings at p.2602 and p.2670.
- `ACT03_SCENE04_THE_DESCENT` to `ACT03_SCENE05_THE_HOUSEHOLD`: Route A/B follow-up labels appear in the next Household scene; preserve route-specific conditions. No global target ID. Source headings at p.2670 and p.3039.
- `ACT03_SCENE05_THE_HOUSEHOLD` to `ACT04_SCENE01_THE_WARD`: Sequence only; no explicit transition marker found. Source headings at p.3039 and p.3345.
- `ACT04_SCENE01_THE_WARD` to `ACT04_SCENE02_THE_COAST`: Sequence only; no explicit transition marker found. Source headings at p.3345 and p.3895.
- `ACT04_SCENE02_THE_COAST` to `ACT04_SCENE03_THE_RETURN`: [CONTINUATION] at p.3898; target not specified. Source headings at p.3895 and p.4072.

## 6. Classification review queue

The source distinguishes some types with explicit labels, but has no dedicated narration marker. Preserve every source paragraph and classify it without turning headings or metadata into narration.
- `ACT01_SCENE01_THE_RECORDING`: p.8 `[VISUAL DIRECTION]`; p.10 `[DIALOGUE]`
- `ACT01_SCENE02_BREAKFAST`: p.53 `[VISUAL DIRECTION]`; p.71 `[VISUAL DIRECTION]`
- `ACT01_SCENE03_THE_TRAIN`: p.84 `[VISUAL DIRECTION]`; p.86 `[DIALOGUE]`; p.90 `[MIC RECORDING]`; p.91 `[PROCESSING…]`; p.94 `[MIC RECORDING]`; p.95 `[PROCESSING…]`; p.113 `[VISUAL DIRECTION]`; p.118 `[MIC RECORDING]`; p.119 `[PROCESSING...]`; p.123 `[MIC RECORDING]`; p.124 `[PROCESSING...]`; p.136 `[TRAIN STOPS]`
- `ACT01_SCENE04_SCHOOL_LOBBY`: p.150 `[DIALOGUE]`; p.167 `[SCHOOL BELL RINGS]`
- `ACT02_SCENE01_THE_COMMUNITY_COURTYARD`: p.184 `[DIALOGUE]`; p.213 `[VISUAL DIRECTION]`; p.231 `[VISUAL DIRECTION]`; p.237 `[DIALOGUE]`; p.273 `[VISUAL DIRECTION]`; p.276 `[DIALOGUE]`; p.323 `[VISUAL DIRECTION]`; p.330 `[VISUAL DIRECTION]`; p.333 `[DIALOGUE]`; p.383 `[VISUAL DIRECTION]`; p.386 `[DIALOGUE]`; p.456 `[VISUAL DIRECTION]`; p.459 `[DIALOGUE]`; p.481 `[VISUAL DIRECTION]`; p.484 `[DIALOGUE]`; p.506 `[VISUAL DIRECTION]`; p.510 `[DIALOGUE]`; p.530 `[VISUAL DIRECTION]`; p.533 `[DIALOGUE]`; p.542 `[VISUAL DIRECTION]`; p.548 `[DIALOGUE]`; p.555 `[VISUAL DIRECTION]`
- `ACT02_SCENE02_THE_TRAIN`: p.568 `[VISUAL DIRECTION]`; p.578 `[DIALOGUE]`; p.699 `[VISUAL DIRECTION]`; p.704 `[DIALOGUE]`; p.738 `[VISUAL DIRECTION]`; p.741 `[DIALOGUE]`; p.766 `[VISUAL DIRECTION]`; p.769 `[DIALOGUE]`; p.780 `[VISUAL DIRECTION]`; p.783 `[DIALOGUE]`; p.797 `[VISUAL DIRECTION]`; p.800 `[DIALOGUE]`; p.814 `[VISUAL DIRECTION]`; p.818 `[DIALOGUE]`; p.835 `[VISUAL DIRECTION]`; p.841 `[VISUAL DIRECTION — THE XYRA]`; p.847 `[DIALOGUE]`; p.932 `[VISUAL DIRECTION]`; p.936 `[DIALOGUE]`; p.949 `[VISUAL DIRECTION]`; p.960 `[VISUAL DIRECTION]`; p.969 `[NOTIFICATION]`; p.973 `[DIALOGUE]`; p.982 `[VISUAL DIRECTION]`; p.988 `[VISUAL DIRECTION]`
- `ACT02_SCENE03_THE_UNANSWERED`: p.1001 `[VISUAL DIRECTION]`; p.1007 `[DIALOGUE]`; p.1018 `[VISUAL DIRECTION]`; p.1022 `[DIALOGUE]`; p.1049 `[VISUAL DIRECTION]`; p.1053 `[DIALOGUE]`; p.1074 `[VISUAL DIRECTION]`; p.1078 `[DIALOGUE]`; p.1105 `[VISUAL DIRECTION]`; p.1108 `[DIALOGUE]`; p.1117 `[VISUAL DIRECTION]`; p.1119 `[KNOCKING ON THE DOOR]`; p.1121 `[DIALOGUE]`; p.1148 `[VISUAL DIRECTION]`; p.1152 `[DIALOGUE]`; p.1172 `[VISUAL DIRECTION]`; p.1176 `[DIALOGUE]`; p.1185 `[VISUAL DIRECTION]`; p.1193 `[VISUAL DIRECTION]`; p.1204 `[INTERNAL MONOLOGUE — UNRECORDED]`; p.1208 `[VISUAL DIRECTION]`; p.1215 `[FINAL AUDIO]`; p.1218 `[FINAL VISUAL]`
- `ACT02_SCENE04_THE_MONTHLY_ALLOCATION`: p.1230 `[VISUAL DIRECTION]`; p.1240 `[DIALOGUE]`; p.1251 `[VISUAL DIRECTION]`; p.1254 `[DIALOGUE]`; p.1297 `[VISUAL DIRECTION]`; p.1303 `[DIALOGUE]`; p.1328 `[VISUAL DIRECTION]`; p.1350 `[VISUAL DIRECTION]`; p.1353 `[DIALOGUE]`; p.1396 `[VISUAL DIRECTION]`; p.1398 `[DIALOGUE]`; p.1423 `[VISUAL DIRECTION]`; p.1426 `[DIALOGUE]`; p.1487 `[VISUAL DIRECTION]`; p.1489 `[DIALOGUE]`; p.1500 `[VISUAL DIRECTION]`; p.1502 `[DIALOGUE]`; p.1523 `[VISUAL DIRECTION]`; p.1525 `[DIALOGUE]`; p.1574 `[VISUAL DIRECTION]`; p.1580 `[DIALOGUE]`; p.1591 `[VISUAL DIRECTION]`; p.1595 `[DIALOGUE]`; p.1606 `[VISUAL DIRECTION]`
- `ACT03_SCENE01_DR_NAVARRO`: p.1628 `[VISUAL DIRECTION]`; p.1635 `[DIALOGUE]`; p.1666 `[VISUAL DIRECTION]`; p.1672 `[DIALOGUE]`; p.1706 `[VISUAL DIRECTION — THE RESEARCH MODEL]`; p.1714 `[DIALOGUE]`; p.1754 `[VISUAL DIRECTION — THE ELECTRICITY DISTRIBUTION REPORT]`; p.1764 `[DIALOGUE]`; p.1817 `[VISUAL DIRECTION]`; p.1826 `[DIALOGUE]`; p.1849 `[VISUAL DIRECTION]`; p.1852 `[DIALOGUE]`; p.1881 `[VISUAL DIRECTION]`; p.1892 `[DIALOGUE]`; p.1921 `[VISUAL DIRECTION]`; p.1924 `[DIALOGUE]`; p.1954 `[VISUAL DIRECTION — THE CONVERSATION SHIFTS]`; p.1958 `[DIALOGUE]`; p.1989 `[VISUAL DIRECTION]`; p.1992 `[DIALOGUE]`; p.2011 `[VISUAL DIRECTION]`; p.2014 `[DIALOGUE]`; p.2035 `[VISUAL DIRECTION]`; p.2050 `[VISUAL DIRECTION]`; p.2054 `[DIALOGUE]`; p.2073 `[VISUAL DIRECTION]`; p.2078 `[VISUAL DIRECTION]`; p.2081 `[DIALOGUE]`; p.2118 `[VISUAL DIRECTION]`; p.2132 `[VISUAL DIRECTION]`; p.2134 `[DIALOGUE]`; p.2171 `[VISUAL DIRECTION]`; p.2174 `[DIALOGUE]`; p.2193 `[VISUAL DIRECTION]`; p.2196 `[DIALOGUE]`; p.2215 `[VISUAL DIRECTION]`; p.2218 `[DIALOGUE]`; p.2225 `[VISUAL DIRECTION]`; p.2228 `[DIALOGUE]`; p.2251 `[VISUAL DIRECTION]`; p.2253 `[DIALOGUE]`; p.2272 `[VISUAL DIRECTION]`; p.2281 `[DIALOGUE]`; p.2305 `[VISUAL DIRECTION — DEPARTURE]`; p.2322 `[DIALOGUE]`; p.2336 `[VISUAL DIRECTION]`
- `ACT03_SCENE02_THE_SCHOOL_PARK`: p.2349 `[VISUAL DIRECTION]`; p.2360 `[VISUAL DIRECTION]`; p.2367 `[VISUAL DIRECTION]`; p.2375 `[VISUAL DIRECTION]`; p.2379 `[VISUAL DIRECTION]`; p.2386 `[VISUAL DIRECTION]`; p.2394 `[VISUAL DIRECTION]`; p.2406 `[VISUAL DIRECTION]`; p.2414 `[VISUAL DIRECTION]`; p.2425 `[VISUAL DIRECTION]`; p.2434 `[VISUAL DIRECTION]`; p.2439 `[VISUAL DIRECTION]`; p.2448 `[VISUAL DIRECTION]`; p.2458 `[VISUAL DIRECTION]`; p.2468 `[VISUAL DIRECTION]`; p.2475 `[VISUAL DIRECTION]`; p.2482 `[VISUAL DIRECTION]`; p.2489 `[VISUAL DIRECTION]`; p.2496 `[VISUAL DIRECTION]`; p.2502 `[VISUAL DIRECTION]`; p.2509 `[VISUAL DIRECTION]`; p.2516 `[VISUAL DIRECTION]`; p.2521 `[VISUAL DIRECTION]`; p.2527 `[VISUAL DIRECTION]`; p.2530 `[VISUAL DIRECTION]`; p.2533 `[VISUAL DIRECTION]`; p.2541 `[VISUAL DIRECTION]`; p.2545 `[VISUAL DIRECTION]`; p.2551 `[VISUAL DIRECTION]`; p.2563 `[VISUAL DIRECTION]`; p.2569 `[VISUAL DIRECTION]`; p.2574 `[VISUAL DIRECTION]`; p.2578 `[VISUAL DIRECTION]`; p.2583 `[VISUAL DIRECTION]`; p.2594 `[VISUAL DIRECTION]`; p.2597 `[VISUAL DIRECTION]`
- `ACT03_SCENE03_THE_GUIDE`: p.2606 `[VISUAL DIRECTION]`; p.2614 `[VISUAL DIRECTION]`; p.2617 `[VISUAL DIRECTION]`; p.2622 `[VISUAL DIRECTION]`; p.2627 `[VISUAL DIRECTION]`; p.2636 `[VISUAL DIRECTION]`; p.2643 `[VISUAL DIRECTION]`; p.2651 `[VISUAL DIRECTION]`; p.2654 `[VISUAL DIRECTION]`; p.2661 `[VISUAL DIRECTION]`; p.2667 `[VISUAL DIRECTION]`
- `ACT03_SCENE04_THE_DESCENT`: p.2674 `[VISUAL DIRECTION]`; p.2680 `[VISUAL DIRECTION]`; p.2688 `[VISUAL DIRECTION]`; p.2698 `[VISUAL DIRECTION]`; p.2711 `[VISUAL DIRECTION]`; p.2722 `[VISUAL DIRECTION]`; p.2729 `[VISUAL DIRECTION]`; p.2735 `[VISUAL DIRECTION]`; p.2743 `[VISUAL DIRECTION]`; p.2753 `[VISUAL DIRECTION]`; p.2764 `[VISUAL DIRECTION]`; p.2773 `[VISUAL DIRECTION]`; p.2782 `[VISUAL DIRECTION]`; p.2796 `[VISUAL DIRECTION]`; p.2807 `[VISUAL DIRECTION]`; p.2812 `[VISUAL DIRECTION]`; p.2821 `[VISUAL DIRECTION]`; p.2827 `[VISUAL DIRECTION]`; p.2837 `[VISUAL DIRECTION]`; p.2848 `[VISUAL DIRECTION]`; p.2855 `[VISUAL DIRECTION]`; p.2861 `[VISUAL DIRECTION]`; p.2867 `[VISUAL DIRECTION]`; p.2871 `[VISUAL DIRECTION]`; p.2875 `[VISUAL DIRECTION]`; p.2882 `[VISUAL DIRECTION]`; p.2890 `[VISUAL DIRECTION]`; p.2896 `[VISUAL DIRECTION]`; p.2900 `[VISUAL DIRECTION]`; p.2906 `[VISUAL DIRECTION]`; p.2911 `[VISUAL DIRECTION]`; p.2917 `[VISUAL DIRECTION]`; p.2925 `[VISUAL DIRECTION]`; p.2932 `[VISUAL DIRECTION]`; p.2936 `[VISUAL DIRECTION]`; p.2944 `[VISUAL DIRECTION]`; p.2953 `[VISUAL DIRECTION]`; p.2960 `[VISUAL DIRECTION]`; p.2967 `[VISUAL DIRECTION]`; p.2973 `[VISUAL DIRECTION]`; p.2979 `[VISUAL DIRECTION]`; p.2986 `[VISUAL DIRECTION]`; p.2994 `[VISUAL DIRECTION]`; p.3001 `[VISUAL DIRECTION]`; p.3008 `[VISUAL DIRECTION]`; p.3013 `[VISUAL DIRECTION]`; p.3021 `[VISUAL DIRECTION]`; p.3027 `[VISUAL DIRECTION]`
- `ACT03_SCENE05_THE_HOUSEHOLD`: p.3043 `[VISUAL DIRECTION]`; p.3047 `[VISUAL DIRECTION — ROUTE CONTINUITY]`; p.3061 `[VISUAL DIRECTION]`; p.3069 `[VISUAL DIRECTION]`; p.3072 `[VISUAL DIRECTION]`; p.3078 `[VISUAL DIRECTION]`; p.3088 `[VISUAL DIRECTION]`; p.3096 `[VISUAL DIRECTION]`; p.3100 `[VISUAL DIRECTION]`; p.3104 `[VISUAL DIRECTION]`; p.3115 `[VISUAL DIRECTION]`; p.3119 `[VISUAL DIRECTION]`; p.3128 `[VISUAL DIRECTION]`; p.3133 `[VISUAL DIRECTION]`; p.3137 `[VISUAL DIRECTION]`; p.3145 `[VISUAL DIRECTION]`; p.3149 `[VISUAL DIRECTION]`; p.3156 `[VISUAL DIRECTION]`; p.3160 `[VISUAL DIRECTION]`; p.3169 `[VISUAL DIRECTION]`; p.3178 `[VISUAL DIRECTION]`; p.3182 `[VISUAL DIRECTION]`; p.3187 `[VISUAL DIRECTION]`; p.3193 `[VISUAL DIRECTION]`; p.3198 `[VISUAL DIRECTION]`; p.3206 `[VISUAL DIRECTION]`; p.3211 `[VISUAL DIRECTION]`; p.3218 `[VISUAL DIRECTION]`; p.3223 `[VISUAL DIRECTION]`; p.3228 `[VISUAL DIRECTION]`; p.3233 `[VISUAL DIRECTION]`; p.3239 `[VISUAL DIRECTION]`; p.3242 `[VISUAL DIRECTION — ROUTE CALLBACK]`; p.3257 `[VISUAL DIRECTION]`; p.3261 `[VISUAL DIRECTION]`; p.3266 `[VISUAL DIRECTION]`; p.3275 `[VISUAL DIRECTION]`; p.3283 `[VISUAL DIRECTION]`; p.3290 `[VISUAL DIRECTION]`; p.3294 `[VISUAL DIRECTION]`; p.3297 `[VISUAL DIRECTION]`; p.3302 `[VISUAL DIRECTION]`; p.3307 `[VISUAL DIRECTION]`; p.3312 `[VISUAL DIRECTION]`; p.3318 `[VISUAL DIRECTION]`; p.3327 `[VISUAL DIRECTION]`; p.3332 `[VISUAL DIRECTION]`; p.3338 `[VISUAL DIRECTION]`
- `ACT04_SCENE01_THE_WARD`: p.3349 `[VISUAL DIRECTION]`; p.3355 `[VISUAL DIRECTION]`; p.3360 `[VISUAL DIRECTION]`; p.3367 `[VISUAL DIRECTION]`; p.3373 `[VISUAL DIRECTION]`; p.3383 `[VISUAL DIRECTION]`; p.3390 `[VISUAL DIRECTION]`; p.3399 `[VISUAL DIRECTION]`; p.3405 `[VISUAL DIRECTION]`; p.3413 `[VISUAL DIRECTION]`; p.3423 `[VISUAL DIRECTION]`; p.3431 `[VISUAL DIRECTION]`; p.3437 `[VISUAL DIRECTION]`; p.3442 `[VISUAL DIRECTION]`; p.3445 `[VISUAL DIRECTION]`; p.3449 `[VISUAL DIRECTION]`; p.3456 `[VISUAL DIRECTION]`; p.3466 `[VISUAL DIRECTION]`; p.3473 `[VISUAL DIRECTION]`; p.3481 `[VISUAL DIRECTION]`; p.3490 `[VISUAL DIRECTION]`; p.3499 `[VISUAL DIRECTION]`; p.3503 `[VISUAL DIRECTION]`; p.3510 `[VISUAL DIRECTION]`; p.3519 `[VISUAL DIRECTION]`; p.3523 `[VISUAL DIRECTION]`; p.3533 `[VISUAL DIRECTION]`; p.3538 `[VISUAL DIRECTION]`; p.3545 `[VISUAL DIRECTION]`; p.3549 `[VISUAL DIRECTION]`; p.3554 `[VISUAL DIRECTION]`; p.3558 `[VISUAL DIRECTION]`; p.3561 `[VISUAL DIRECTION]`; p.3570 `[VISUAL DIRECTION]`; p.3582 `[VISUAL DIRECTION]`; p.3586 `[VISUAL DIRECTION]`; p.3599 `[VISUAL DIRECTION]`; p.3605 `[VISUAL DIRECTION]`; p.3612 `[VISUAL DIRECTION]`; p.3620 `[VISUAL DIRECTION]`; p.3629 `[VISUAL DIRECTION]`; p.3633 `[VISUAL DIRECTION]`; p.3644 `[VISUAL DIRECTION]`; p.3649 `[VISUAL DIRECTION]`; p.3660 `[VISUAL DIRECTION]`; p.3670 `[VISUAL DIRECTION]`; p.3683 `[VISUAL DIRECTION]`; p.3695 `[VISUAL DIRECTION]`; p.3712 `[VISUAL DIRECTION]`; p.3723 `[VISUAL DIRECTION]`; p.3726 `[VISUAL DIRECTION]`; p.3731 `[VISUAL DIRECTION]`; p.3744 `[VISUAL DIRECTION]`; p.3752 `[VISUAL DIRECTION]`; p.3757 `[VISUAL DIRECTION]`; p.3766 `[VISUAL DIRECTION]`; p.3769 `[VISUAL DIRECTION]`; p.3780 `[VISUAL DIRECTION]`; p.3786 `[VISUAL DIRECTION]`; p.3792 `[VISUAL DIRECTION]`; p.3799 `[VISUAL DIRECTION]`; p.3805 `[VISUAL DIRECTION]`; p.3813 `[VISUAL DIRECTION]`; p.3822 `[VISUAL DIRECTION]`; p.3830 `[VISUAL DIRECTION]`; p.3836 `[VISUAL DIRECTION]`; p.3841 `[VISUAL DIRECTION]`; p.3845 `[VISUAL DIRECTION]`; p.3855 `[VISUAL DIRECTION]`; p.3872 `[VISUAL DIRECTION]`; p.3879 `[VISUAL DIRECTION]`; p.3882 `[VISUAL DIRECTION]`; p.3889 `[VISUAL DIRECTION]`
- `ACT04_SCENE02_THE_COAST`: p.3899 `[VISUAL DIRECTION]`; p.3908 `[VISUAL DIRECTION]`; p.3925 `[VISUAL DIRECTION]`; p.3935 `[VISUAL DIRECTION]`; p.3952 `[VISUAL DIRECTION]`; p.3956 `[VISUAL DIRECTION]`; p.3972 `[VISUAL DIRECTION]`; p.3980 `[VISUAL DIRECTION]`; p.3994 `[VISUAL DIRECTION]`; p.4003 `[VISUAL DIRECTION]`; p.4024 `[VISUAL DIRECTION]`; p.4043 `[VISUAL DIRECTION]`; p.4049 `[VISUAL DIRECTION]`; p.4064 `[VISUAL DIRECTION]`
- `ACT04_SCENE03_THE_RETURN`: p.4080 `[VISUAL DIRECTION]`; p.4090 `[VISUAL DIRECTION]`; p.4099 `[VISUAL DIRECTION]`; p.4113 `[VISUAL DIRECTION]`; p.4125 `[VISUAL DIRECTION]`; p.4140 `[VISUAL DIRECTION]`; p.4147 `[VISUAL DIRECTION]`; p.4154 `[VISUAL DIRECTION]`; p.4156 `[ON-SCREEN MESSAGE]`; p.4166 `[VISUAL DIRECTION]`; p.4178 `[VISUAL DIRECTION]`; p.4189 `[VISUAL DIRECTION]`; p.4201 `[VISUAL DIRECTION]`; p.4203 `[DIALOGUE]`; p.4206 `[VISUAL DIRECTION]`; p.4213 `[VISUAL DIRECTION]`; p.4218 `[VISUAL DIRECTION]`; p.4229 `[DIALOGUE]`; p.4232 `[VISUAL DIRECTION]`; p.4246 `[VISUAL DIRECTION]`; p.4254 `[INTERNAL MONOLOGUE — UNRECORDED]`; p.4262 `[VISUAL DIRECTION]`; p.4273 `[VISUAL DIRECTION]`; p.4280 `[VISUAL DIRECTION]`; p.4287 `[FINAL DIALOGUE]`; p.4298 `[FINAL VISUAL]`; p.4311 `[VISUAL DIRECTION]`; p.4320 `[FINAL AUDIO]`

### Items requiring human classification

- **Narration vs visual direction:** source-labeled visual-direction sections are listed above. Review each paragraph in those sections for camera/stage instruction versus narration treatment; do not create additional environmental prose.
- **Unmarked prose:** paragraphs outside labeled visual-direction/dialogue sections, particularly unquoted prose in The Descent and The Return, need classification as narration, internal monologue, stage direction, or on-screen text. Do not infer solely from wording.
- **Dialogue speaker association:** section 2 indexes source speaker-label anchors. Where labels are absent, inconsistent, or separated from text by cues, confirm the association manually.
- **Expression cues:** actions/expressions are embedded in directions, not a separate field. Use only explicitly stated source cues.
- **Production cues:** separate recording/processing labels, notification/on-screen text, announcements, transport/bell/knocking cues, and final audio/visual markers from spoken lines. Exact cue anchors are listed next.

### Explicit stage/action and production cue anchors

- p.90: `[MIC RECORDING]`
- p.91: `[PROCESSING…]`
- p.94: `[MIC RECORDING]`
- p.95: `[PROCESSING…]`
- p.110: `[“SAD THAT THE NEIGHBORHOOD BASKETBALL COURT IS CLOSING DOWN”, he says to himself]`
- p.118: `[MIC RECORDING]`
- p.119: `[PROCESSING...]`
- p.120: `[ADRIAN'S GUIDE: "A friendly greeting would be appropriate. Maintain a positive tone and reciprocate the inquiry. Here’s a suggested response: …"]`
- p.123: `[MIC RECORDING]`
- p.124: `[PROCESSING...]`
- p.136: `[TRAIN STOPS]`
- p.167: `[SCHOOL BELL RINGS]`
- p.247: `[Laughs.]`
- p.253: `[She reaches for his hand.]`
- p.266: `[Laughs again.]`
- p.272: `[They exchange smiles.]`
- p.310: `[He looks at her, waiting for her to continue.]`
- p.352: `[He pauses.]`
- p.404: `[He struggles to find the words.]`
- p.466: `[He looks at her.]`
- p.493: `[He pauses, visibly frustrated with himself.]`
- p.496: `[A private notification.]`
- p.517: `[A brief silence.]`
- p.522: `[He looks down.]`
- p.527: `[She reaches for his hand again.]`
- p.546: `PUBLIC ANNOUNCEMENT`
- p.581: `[He looks outside the window.]`
- p.583: `[A brief pause.]`
- p.637: `[He repeats the words quietly.]`
- p.648: `[He looks away from the camera.]`
- p.711: `[A brief pause.]`
- p.748: `[He pauses.]`
- p.759: `[He looks directly at the camera.]`
- p.774: `[He stops himself.]`
- p.775: `[He continues to think.]`
- p.782: `[The voice of Adrian's Guide remains steady, but its phrasing becomes noticeably more formal.]`
- p.794: `[A brief pause.]`
- p.811: `[A brief pause.]`
- p.851: `[Turns toward her.]`
- p.863: `[She sits beside him.]`
- p.883: `[He smiles faintly.]`
- p.887: `[She gently nudges his shoulder.]`
- p.895: `[A brief pause.]`
- p.910: `[She takes his hand.]`
- p.918: `[A small laugh.]`
- p.922: `[They exchange a smile.]`
- p.930: `[Laughs.]`
- p.969: `[NOTIFICATION]`
- p.1119: `[KNOCKING ON THE DOOR]`
- p.1132: `[She looks toward his personal device.]`
- p.1159: `[A brief pause.]`
- p.1206: `[A pause.]`
- p.1215: `[FINAL AUDIO]`
- p.1218: `[FINAL VISUAL]`
- p.1220: `RECORDING SAVED — DAY 07`
- p.1263: `[She picks up a smaller package bearing Adrian's identification.]`
- p.1290: `[She smiles.]`
- p.1296: `[She laughs softly.]`
- p.1344: `[She laughs.]`
- p.1374: `[He looks toward Adrian.]`
- p.1384: `[He chuckles.]`
- p.1394: `[He smiles.]`
- p.1421: `[He laughs.]`
- p.1443: `[They both laugh.]`
- p.1446: `[He looks around the dining room.]`
- p.1456: `[He gestures toward the household provisions.]`
- p.1460: `[She chuckles.]`
- p.1469: `[He leans back slightly.]`
- p.1474: `[He smiles.]`
- p.1517: `[He smiles proudly.]`
- p.1538: `[He gives Adrian a proud look.]`
- p.1544: `[He laughs softly.]`
- p.1562: `[He briefly places a hand on Adrian's shoulder.]`
- p.1615: `HOUSEHOLD STATUS — SATISFACTORY`
- p.1642: `[He approaches Adrian, smiling.]`
- p.1645: `[Laughs awkwardly.]`
- p.1649: `[He briefly examines Adrian's face.]`
- p.1655: `[He gives Adrian a friendly pat on the shoulder.]`
- p.1687: `[He scrolls through the publication.]`
- p.1697: `[He smiles.]`
- p.1703: `[He laughs.]`
- p.1733: `[He points toward the diagram.]`
- p.1747: `[He laughs.]`
- p.1758: `ON-SCREEN DISPLAY`
- p.1783: `[He enlarges the graph.]`
- p.1917: `[He chuckles.]`
- p.1933: `[He gestures toward the revised framework.]`
- p.1943: `[He smiles approvingly.]`
- p.1949: `[He closes the report.]`
- p.2065: `[He gives a small smile.]`
- p.2086: `[He leans back in his chair.]`
- p.2092: `[He smiles gently.]`
- p.2108: `[He looks down.]`
- p.2126: `[He pauses.]`
- p.2145: `[He pauses.]`
- p.2243: `[He smiles.]`
- p.2249: `[He gestures toward the research display.]`
- p.2292: `[He smiles approvingly.]`
- p.2329: `[A brief pause.]`
- p.2738: `ON-SCREEN NOTIFICATION: Your scheduled assistance services remain available.`
- p.2934: `PUBLIC ANNOUNCEMENT`
- p.2950: `ON-SCREEN NOTIFICATION`
- p.3018: `ON-SCREEN NOTIFICATION`
- p.3849: `ON-SCREEN DISPLAY:`
- p.3893: `ON-SCREEN DISPLAY: Stabilization ongoing. Next review scheduled.`
- p.3944: `[She smiles faintly.]`
- p.3950: `[She laughs quietly.]`
- p.3964: `[She looks toward the water again.]`
- p.4047: `PUBLIC ANNOUNCEMENT`
- p.4093: `ON-SCREEN NOTIFICATION`
- p.4150: `ON-SCREEN NOTIFICATION`
- p.4156: `[ON-SCREEN MESSAGE]`
- p.4257: `[A pause.]`
- p.4275: `ON-SCREEN DISPLAY`
- p.4277: `PRIMARY PHASE: COMPLETED`
- p.4278: `FOLLOW-UP: SCHEDULED`
- p.4279: `REINTEGRATION STATUS: ACTIVE`
- p.4294: `[A brief pause.]`
- p.4298: `[FINAL VISUAL]`
- p.4319: `RECORDING SAVED`
- p.4320: `[FINAL AUDIO]`
- **Internal monologue:** p.1204 `[INTERNAL MONOLOGUE — UNRECORDED]`; p.4254 `[INTERNAL MONOLOGUE — UNRECORDED]` Keep this separate from spoken dialogue.
- **Choice prompt vs stage direction:** at p.19, the camera-look action and the “What should he say?” prompt are not player options; only the option markers and their source text are choices.

## 7. Missing or potentially incomplete scenes / metadata

- **Cafeteria provenance:** the original DOCX (`p.174-p.181`) remains metadata-only. Its complete scene body is supplied by the recovered supplement (`L1-L376`).
- **Classroom and Last Entry provenance:** their bodies and headings are present in the recovered supplement (`L384-L578` and `L586-L840`) but are not among the DOCX's 17 original headings. They add two scenes; Cafeteria is not counted twice.
- **Scene numbering anomalies:** Act 2 labels the Monthly Allocation scene `SCENE 01` after Scenes 01-03; Act 3 restarts with `SCENE 01 - THE DESCENT` and labels the next `SCENE 00 - THE HOUSEHOLD`; all three Act 4 headings print `SCENE 01`. Preserved, not renumbered.
- **Potential placeholder:** Act 3 Household metadata says `Day: 0X` at p.3041. Confirm against the original Google Docs.
- **Missing metadata:** scene inventory flags absent Characters, Background, or Audio fields. Do not infer values.
- No other whole-scene omission is confirmed from this DOCX alone. The source ends with `[END OF ACT 4 - LETHE]` at p.4324 (`[END OF ACT 4 — LETHE]`).

## 8. Corrupted text and restoration requests

- The inspected DOCX contains no Unicode replacement character U+FFFD. Smart quotes, em dashes, ellipses, arrows, and middle dots are valid Unicode characters and are not labeled corrupted by appearance alone.
- **Verify against original Google Docs:** p.12 reads: `"Hello everybody my name is . This is day 4 of recording my daily life for our school project. And of course, here’s my daimon … . "` The name after `my name is` is missing in the DOCX; its intended text is not guessed. Check the ellipsis after `daimon` as well, though it may be intentional.
- **Not established as corruption:** the Guide dialogue at p.25 ends with a dash; it may be a deliberate interruption. No restoration is proposed.
- No connected Google Docs session was available, so the original online document could not be compared. Restore text only after human verification.

## 9. Globally unique scene ID convention

**Convention in use:** `ACT{two-digit act}_SCENE{two-digit source-order-within-act}_{TITLE_SLUG}`. The ordinal follows source order within the Act, not the printed heading number. IDs are uppercase ASCII letters and underscores; existing IDs are retained where possible.

| Act | Source order | Printed heading | Implemented ID |
|---:|---:|---|---|
| 1 | 01 | SCENE 01 — THE RECORDING | `ACT01_SCENE01_THE_RECORDING` |
| 1 | 02 | SCENE 01.B — BREAKFAST | `ACT01_SCENE02_BREAKFAST` |
| 1 | 03 | SCENE 02 — THE TRAIN | `ACT01_SCENE03_THE_TRAIN` |
| 1 | 04 | SCENE 03 — SCHOOL LOBBY | `ACT01_SCENE04_SCHOOL_LOBBY` |
| 1 | 05 | SCENE 04 — CAFETERIA | `ACT01_SCENE05_CAFETERIA` |
| 1 | 06 | SCENE 05 — THE CLASSROOM | `ACT01_SCENE06_THE_CLASSROOM` |
| 1 | 07 | SCENE 06 — THE LAST ENTRY | `ACT01_SCENE07_THE_LAST_ENTRY` |
| 2 | 01 | SCENE 01 — THE COMMUNITY COURTYARD | `ACT02_SCENE01_THE_COMMUNITY_COURTYARD` |
| 2 | 02 | SCENE 02 — THE TRAIN | `ACT02_SCENE02_THE_TRAIN` |
| 2 | 03 | SCENE 03 — THE UNANSWERED | `ACT02_SCENE03_THE_UNANSWERED` |
| 2 | 01 | SCENE 01 — THE MONTHLY ALLOCATION | `ACT02_SCENE04_THE_MONTHLY_ALLOCATION` |
| 3 | 01 | SCENE 01 — DR. NAVARRO | `ACT03_SCENE01_DR_NAVARRO` |
| 3 | 02 | SCENE 02 — THE SCHOOL PARK | `ACT03_SCENE02_THE_SCHOOL_PARK` |
| 3 | 03 | SCENE 03 — THE GUIDE | `ACT03_SCENE03_THE_GUIDE` |
| 3 | 04 | SCENE 01 — THE DESCENT | `ACT03_SCENE04_THE_DESCENT` |
| 3 | 05 | SCENE 00 — THE HOUSEHOLD | `ACT03_SCENE05_THE_HOUSEHOLD` |
| 4 | 01 | SCENE 01 — THE WARD | `ACT04_SCENE01_THE_WARD` |
| 4 | 02 | SCENE 01 — THE COAST | `ACT04_SCENE02_THE_COAST` |
| 4 | 03 | SCENE 01 — THE RETURN | `ACT04_SCENE03_THE_RETURN` |

The Act 1 IDs above are used in `scenes.js`. Act 2, Act 3, and Act 4 IDs remain unchanged. Printed source numbering anomalies are retained in titles; implementation ordinals remain unique.

## Remaining source and architecture review items

1. Verify the missing name and ellipsis in p.12 against Google Docs.
2. **Recording Option 2:** the DOCX does not specify a destination. The current implementation routes Option 2 to `ACT01_SCENE03_THE_TRAIN` and skips Breakfast; this is an implementation decision, not a source-confirmed destination. Option 1 enters Breakfast, then the current implementation proceeds to Train.
3. **Unresolved convergence destinations:** the source marks routes as converged at p.445, p.692, and p.1484 but does not name outgoing scene destinations. Preserve those destinations as unresolved; do not infer them from document order.
4. **Unresolved transition at p.1618:** `TRANSITION TO SCENE 3` conflicts with the next printed scene heading. Its target remains unresolved pending source review.
5. Review remaining speaker associations and classifications where source formatting is inconsistent.

## 10. Recovered Act 1 scenes - implementation addendum

**Source:** `Documents/Lethe_Act1_Recovered_Scenes_04-06.md`. Markdown line references are independent of DOCX paragraph references. The original DOCX remains unchanged and has 17 headings; the recovered material yields 19 implementation scene IDs total (7 Act 1; 12 Acts 2-4).

| Scene ID | Supplement heading | Lines | Dialogue entries | Screen-text entries | Next |
|---|---|---:|---:|---:|---|
| `ACT01_SCENE05_CAFETERIA` | SCENE 04 — CAFETERIA | L1-L376 | 64 | 1 | `ACT01_SCENE06_THE_CLASSROOM` |
| `ACT01_SCENE06_THE_CLASSROOM` | SCENE 05 — THE CLASSROOM | L384-L578 | 28 | 2 | `ACT01_SCENE07_THE_LAST_ENTRY` |
| `ACT01_SCENE07_THE_LAST_ENTRY` | SCENE 06 — THE LAST ENTRY | L586-L840 | 27 | 14 | `ACT02_SCENE01_THE_COMMUNITY_COURTYARD` |

**Total recovered dialogue entries:** 119. Explicit `[MESSAGE INTERFACE]` text and device notifications are represented as screen entries, separate from spoken dialogue. No narration is added where the source provides dialogue, directions, or production cues instead. Visual directions remain `direction` steps and are not player-facing text. No player choices are present in these three scenes.

**Speaker mapping:** Main Character -> Adrian (`CHAR_ADRIAN`); Girlfriend -> Xyra (`CHAR_XYRA`); Friend 2 -> Raph (`CHAR_RAPH`); AI Companion and Guide -> Adrian's Guide (`CHAR_ADRIANS_GUIDE`); Teacher -> Teacher (`CHAR_TEACHER`); Student 1-4 and Students -> existing group ID `CHAR_STUDENTS`. The Classroom AI Companion passage following the device-light cue is represented as screen text; the source does not label a message-interface section there.

**Backgrounds:** Cafeteria -> `Assets/Backgrounds/Cafeteria_.jpg`; Classroom -> `Assets/Backgrounds/Classroom_.jpg`; Last Entry -> `Assets/Backgrounds/Bedroom_.jpg`. All three are marked CONFIRMED from source background labels and existing preview inventory. Audio labels are metadata; no audio files are added.
