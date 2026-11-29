# Research: Time-Lapse Calculator  (`/time-lapse-photography-calculator/`)

- Primary keyword: time lapse photography calculator (vol 1000, KD 13) · 2026-11-29
- SERP: omnicalculator, imagen-ai (duration, interval), shotkit, expertphotography, opensourceecology, enlaps, photopills, iOS app
- Facts: photos = clip × fps; interval = event ÷ photos (expertphotography example: 45 s at 24 fps over 4 h → 13.3 s); storage = photos × file size (iOS app); intervals usually under ~30 s and fps below 12 looks choppy (snippets; not hardcoded as rules).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Solve interval / event duration / clip length | photopills | built (3 modes) |
| Frame rate choice | all | built (24/25/30/60) |
| Number of photos | all | built |
| Storage | iOS app | built |
| Speed-up factor | — | extra |
| Interval table | — | extra |
| Battery life | some apps | skip: camera-specific data |
| Subject interval suggestions (clouds, stars…) | expertphotography | skip: unsourced rules of thumb |

## Test cases
| Input | Expected |
|---|---|
| 4 h, 45 s, 24 fps, 25 MB | 13.33 s, 1,080 photos, 27 GB |
| 2 h at 5 s, 24 fps | 60 s, 120× |
| 30 s at 30 fps, 2 s | 30 min |
