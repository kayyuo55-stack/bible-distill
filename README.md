# Bible distill: the life of Jesus and the Sermon on the Mount

Page: https://cursor.com/canvas/store-0889277c-4eb9-492a-b32d-dc4f2de1493c/021cdd01-1b8d-4485-aca3-329f652175d2

## Translation
World English Bible (WEB), public domain ("The World English Bible is in the Public Domain", src/eng-web_about.htm).
Source: https://ebible.org/Scriptures/eng-web_vpl.zip (verse-per-line). Saved as src/eng-web_vpl.txt; SHA-256 in src/SHA256.txt.

## Verification
- v.py: look up any reference, e.g. `python3 v.py "Matthew 5:3-12"`.
- verify.py: parses page.tsx. Every “quote” (Book ch:v) must appear verbatim (punctuation/case-normalized) in the WEB at that reference: 132/132 pass. Every <Quote> from a Christian writer must appear in the saved source text: 7/7 pass.
- refs_check.txt: every bare reference on the page with the first words of its WEB text, for manual review (all reviewed).

## Sources for readings (saved in src/)
- Augustine, Our Lord's Sermon on the Mount, Bk I: newadvent.org/fathers/16011.htm
- John Chrysostom, Homily 15 on Matthew: newadvent.org/fathers/200115.htm
- Didache: newadvent.org/fathers/0714.htm
- Calvin, Harmony of the Evangelists on Mt 5:1-12, 5:17-19: ccel.org calcom31.ix.xli / ix.xliii
- Westminster Confession, Of Lawful Oaths and Vows: ccel.org westminster3.i.xxiv
- Catechism of the Catholic Church 1965-1974: vatican.va/archive/ENG0015/__P6W.HTM
- Tolstoy, The Kingdom of God Is Within You (Garnett): gutenberg.org/ebooks/43302
Not saved (fetch blocked or no PD text): Schleitheim Confession, Luther, Bonhoeffer, Wesley.
