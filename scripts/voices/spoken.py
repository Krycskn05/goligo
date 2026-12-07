#!/usr/bin/env python3
"""What the voice model is given for a text, and the clip's file name (make-voices.py).

The site's texts stay as they are written. Here they are made readable for the model: quotation marks it cannot read
are left out (`plain`), words it misreads are written the way it reads them right (`SAY_AS`), and a sign it refuses is
left out as a last resort (`readable`) — "≠" once kept six words without any clip. `python3 spoken.py --self-test`
checks these rules without any model (tests/voices-and-sounds.test.mjs runs it).
"""
from __future__ import annotations

import hashlib
import json
import re
import sys

# Words the model misreads, written the way it reads them right. Every entry was heard in all ten voices (whisper,
# 14 November 2026) before and after: the plain spelling was wrong in most voices, this one right in most.
# A new entry changes the id of exactly the clips that contain the word (`clip_id`), so only those are made again.
SAY_AS = [
    (r'\bICE\b', 'I C E'),  # "in den ICE um" lost its E ("in den IC um", "Eisee"); letter by letter 9 of 10 voices are right
    (r'Väter', 'Fäter'),  # read with a w ("die Wetter") in all ten voices; with F all ten say Väter
    (r'väter', 'fäter'),  # Großväter, Stiefväter
    (r'\bApp(s?)\b', r'Äpp\1'),  # "eine Ab" in four voices; with Ä all ten say App
    (r'\bIzmir\b', 'Ismir'),  # "Itzmir" in some voices
    (r'ı', 'i'),  # the Turkish dotless ı (Yıldız was read "Yildes")
]


def plain(text):
    """The text without the quotation marks the model cannot read."""
    return re.sub(r'[„“”‚‘’«»"]', '', text).strip()


def speakable(text):
    """The text the model reads: no quotation marks, and the words of SAY_AS in the spelling it reads right."""
    spoken = plain(text)
    for pattern, word in SAY_AS:
        spoken = re.sub(pattern, word, spoken)
    return spoken


def readable(text):
    """A last resort for a sign the model refuses: only letters, digits and plain punctuation are left, so a new sign
    costs a pause, never the whole clip."""
    return re.sub(r'\s+', ' ', re.sub(r"[^\w\s.,!?;:'()–-]", ' ', text)).strip()


def clip_id(text, settings):
    """The clip's file name. A text that SAY_AS changes carries its spoken form in the id: when an entry is added or
    changed, the old clip is dropped and a new one is made; every other clip keeps the id it always had."""
    spoken = speakable(text)
    key = f'{settings}|{text}' if spoken == plain(text) else f'{settings}|{text}|{spoken}'
    return hashlib.sha1(key.encode('utf-8')).hexdigest()[:16]


def self_test():
    def check(condition, message):
        if not condition:
            raise SystemExit('spoken self-test failed: ' + message)

    settings = 'supertonic3-de-speed0.92-steps10-v1'
    check(plain('Der Film hat „Sommer“ geheißen.') == 'Der Film hat Sommer geheißen.', 'quotation marks are left out')
    check(speakable('Wie geht’s?') == 'Wie gehts?', 'the apostrophe as before')
    # a text without a SAY_AS word keeps the id it always had (the clips on the "sesler" branch stay)
    check(clip_id('das Haus', settings) == hashlib.sha1(f'{settings}|das Haus'.encode('utf-8')).hexdigest()[:16], 'old ids stay')
    check(clip_id('Der Film hat „Sommer“ geheißen.', settings)
          == hashlib.sha1(f'{settings}|Der Film hat „Sommer“ geheißen.'.encode('utf-8')).hexdigest()[:16], 'old ids stay with quotation marks')
    check(speakable(speakable('ICE, Väter, Großväter, App, Apps, Izmir, Yıldız')) == speakable('ICE, Väter, Großväter, App, Apps, Izmir, Yıldız'),
          'a respelt text is not changed again')
    check(speakable('ICE, Väter, Großväter, App, Apps, Izmir, Yıldız') == 'I C E, Fäter, Großfäter, Äpp, Äpps, Ismir, Yildiz', 'the respellings')
    check(speakable('der Vater, die Väter') == 'der Vater, die Fäter' and speakable('Der Appetit ist groß.') == 'Der Appetit ist groß.',
          'only the misread words')
    check(speakable('In Köln steigt sie in den ICE um.') == 'In Köln steigt sie in den I C E um.', 'ICE letter by letter')
    check(speakable('Das Eis ist kalt. NICE!') == 'Das Eis ist kalt. NICE!', 'only the whole word')
    check(clip_id('In Köln steigt sie in den ICE um.', settings)
          != hashlib.sha1(f'{settings}|In Köln steigt sie in den ICE um.'.encode('utf-8')).hexdigest()[:16], 'a respelt text gets a new clip')
    check(readable('groß ≠ klein') == 'groß klein', 'a refused sign is left out')
    check(readable('Was kostet das? – 2 Euro, bitte!') == 'Was kostet das? – 2 Euro, bitte!', 'plain punctuation stays')
    check(readable('Ich putze nicht gern. 👎') == 'Ich putze nicht gern.', 'pictures are left out')
    print(json.dumps({'self_test': 'ok'}))


if __name__ == '__main__':
    if '--self-test' in sys.argv[1:]:
        self_test()
    else:
        sys.exit('usage: spoken.py --self-test (the rules are used by make-voices.py)')
