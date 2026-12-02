# Bonjour Club: guide de création des quiz

Internal working instructions for preparing new vocabulary collections and quizzes for the Français avec Vlada learning app.

## Product rules

- Interface language: Ukrainian.
- Learning language: French.
- Flashcard translation direction: French → Ukrainian.
- Student access is by a shareable URL. Do not require student accounts in the first version.
- Students can study content but cannot create or edit collections.
- Each collection has three stages: **Cartes** (flashcards), **Exercices** (practice), **Test final** (assessment).
- The teacher supplies source vocabulary or asks for a collection on a specified topic and level.
- Treat teacher-provided materials as the source of truth. Do not silently add, remove, correct, or reinterpret vocabulary.

## Brand

Use the Français avec Vlada / Bonjour Club visual identity:

| Name | Hex |
|---|---|
| Ocean Blue | `#061685` |
| Sky Blue | `#D0E6FD` |
| Coral Peach | `#FCAB4F` |
| Lemon Sorbet | `#FFF184` |
| Blush | `#FBEAE7` |
| Pure White | `#FFFFFF` |

Direction: clean editorial, generous white space, rounded cards, bold blue headings, small playful accents. Avoid a childish classroom look.

## Input formats

The teacher may provide:
- Pasted lines in the form `mot français — переклад українською`.
- A photo or screenshot of a vocabulary list.
- A PDF, DOCX, or workbook page.
- A topic, CEFR level, and learning objective for a new collection.

If a source is supplied, preserve its order and wording. Flag uncertain or incorrect-looking items in a separate review note; do not silently fix them.

## Content workflow

1. Extract each French item and its Ukrainian translation.
2. Preserve accents, apostrophes, hyphens, gender markers, parentheses, and multi-word expressions.
3. Normalize only whitespace and obvious formatting inconsistencies.
4. Check for exact duplicates and near-duplicates.
5. Flag typos, ambiguous translations, and off-topic words for teacher review.
6. Build flashcards from all approved vocabulary.
7. Create practice exercises using only approved vocabulary.
8. Create a final test that checks the same learning objectives without simply duplicating every exercise.
9. Validate every question, answer, and distractor.
10. Return the complete data file plus a short review summary.
11. Publish only after teacher approval.

## Data format

Store each collection as a separate JSON file under `quiz/data/collections/`, with a kebab-case ID, e.g. `apparence-physique.json`.

```json
{
  "id": "apparence-physique",
  "title": "L’apparence physique",
  "level": "A2",
  "description": "Опис зовнішності та фізичних характеристик.",
  "languagePair": "fr-uk",
  "cards": [
    { "id": "barbu", "front": "barbu", "back": "бородатий" }
  ],
  "exercises": [
    {
      "id": "ex-01",
      "type": "multiple-choice",
      "prompt": "Що означає «barbu»?",
      "options": ["бородатий", "кучерявий", "невисокий", "рудий"],
      "answer": "бородатий",
      "explanation": "«Barbu» означає «бородатий»."
    }
  ],
  "finalTest": [
    {
      "id": "test-01",
      "type": "multiple-choice",
      "prompt": "Обери правильний переклад слова «barbu».",
      "options": ["бородатий", "кучерявий", "невисокий", "рудий"],
      "answer": "бородатий",
      "explanation": "«Barbu» означає «бородатий»."
    }
  ]
}
```

## Validation rules

- Collection IDs and question IDs must be unique.
- Every card must have a non-empty French `front` and Ukrainian `back`.
- Every multiple-choice question must have 3–4 distinct, meaningful options.
- The `answer` must exactly match one of the options.
- Never use placeholder options such as `—`, duplicates, or two options that could both be correct.
- Questions must be answerable from the approved collection.
- Do not pad a short collection with weak distractors. If there are not enough valid options, use matching, ordering, categorization, or another suitable exercise type.
- Keep French spelling and diacritics intact: é, è, ê, ë, à, ù, ç, œ, apostrophes, and hyphens.
- Do not add grammar points or vocabulary that the teacher did not request.

## Exercise types

Choose only types that suit the material:
- French → Ukrainian multiple choice.
- Ukrainian → French multiple choice, only when specifically requested for that activity.
- Complete a short French context sentence.
- Match French items with Ukrainian meanings.
- Find the odd one out.
- Group vocabulary by semantic category.

Avoid ambiguous prompts and trick questions. Each task should test one clear learning point.

## Suggested volume

These are flexible defaults, not quotas:
- Small collection: all flashcards, 5–8 practice questions, 5–10 final-test questions.
- Larger collection: all flashcards, 8–12 practice questions, 10–15 final-test questions.

Scale to the size of the source and the learning objective. Avoid repeating a question just to hit a number.

## Prompt template

Use this prompt when creating the next collection:

> Create a Bonjour Club collection from the source material I provide. Follow `quiz/docs/QUIZ_CREATION_GUIDE.md`.
> - Preserve the source vocabulary and its order.
> - Keep the flashcard direction French → Ukrainian.
> - Do not add words that are not in the source.
> - Flag questionable translations instead of silently changing them.
> - Create flashcards, varied practice exercises, and a final test.
> - Use only approved vocabulary in questions and options.
> - Validate IDs, answers, and distractors.
> - Return a short teacher review summary and the complete JSON file for `quiz/data/collections/<id>.json`.
> - List anything that needs teacher approval.
> Do not publish until the teacher approves the content.

## Publishing checklist

- [ ] Teacher approved vocabulary and translations.
- [ ] Source order and spelling preserved.
- [ ] No unapproved additions or omissions.
- [ ] French accents and punctuation checked.
- [ ] No duplicate cards.
- [ ] Every question has one unambiguous correct answer.
- [ ] Every answer matches one of its options.
- [ ] No duplicate or placeholder options.
- [ ] Questions cover the topic sensibly.
- [ ] JSON parses successfully.
- [ ] Collection is added to the shared collection catalogue.
- [ ] Student-facing interface has no content-editing controls.

## Architecture and current limitations

The first prototype was a single HTML proof of concept. Its initial create-collection form stored new collections in the visitor's browser `localStorage`; those collections were not shared with students or synchronized across devices.

For the shared version:
- Do not expose collection creation to students.
- Treat repository JSON files as the source of truth for published collections.
- Keep content files separate from interface code.
- Load collections from the shared source, not from student browser storage.
- A database and teacher-only content dashboard can be added later without changing the content-authoring rules.

## Deployment

The existing marketing site is a static HTML/CSS/JS site hosted at `https://bonjour-club.vercel.app/`. The learning app belongs in the `/quiz/` subdirectory, so its public URL will be `https://bonjour-club.vercel.app/quiz/` after the hosting deployment picks up the new commit.

Do not edit the marketing site's root `index.html`, `style.css`, or `site.js` when changing the learning app. Keep all app-specific assets and data under `quiz/`.
