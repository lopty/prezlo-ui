# Typography and layout rhythm

26 November 2026 — Changes confined to the independent prezlo ui prototype.

- Manrope replaces Inter across the marketing theme. Mobile hero uses 500 weight, 40px type and 1.12 line height; 36px on the narrowest breakpoint.
- Automatic heading wraps replace forced line breaks. Four content sections use a left-heading/right-description alignment on desktop; all section headings align left on mobile.
- Landing sections share 96px desktop and 64px mobile vertical padding. Desktop feature cards have equal 340px heights, aligned title/copy tracks and 24px grid gaps. Card padding and results grids use common spacing tokens.
- Office stock photos replaced with outdoor concept imagery. The supplied skateboard photo was a mood reference and was not used.

Concept photo sources:
https://unsplash.com/photos/man-in-black-jacket-and-blue-denim-jeans-standing-beside-orange-wall-vO9H0eGfvSo — Phil Hearing.
https://www.pexels.com/photo/person-sport-bike-bicycle-907/
Fonts: Manrope from Google Fonts.

Validation: syntax checks passed; no horizontal overflow at 320, 390, 768 and 1440px. Desktop feature card heights confirmed at 340px each. All eight landing content sections have 96px desktop top padding. No browser console errors observed. The old office images are no longer referenced in the landing DOM.
