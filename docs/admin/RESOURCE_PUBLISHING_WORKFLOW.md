# Prabodha V2 — Resource Publishing & Versioning Workflow

1. **5-Step Admin Upload Wizard (`AdminResourceManager.tsx`)**:
   - Step 1: Select Resource Type (`pyq`, `notes`, `study_material`, `answer_key`, `solution`, `syllabus`, `question_bank`, `practice_set`, `mock_test`, `reference`, `video`).
   - Step 2: Drag & drop file upload (validated `<= 15 MB`) + structured Note Editor + optional external URL.
   - Step 3: Academic classification (Stream, Exam, Subject, conditional Year/Session/PaperCode/LinkedPaper for PYQs).
   - Step 4: Access policy (`free` vs `subscription`, `allowOffline` toggle, external download permanently disabled).
   - Step 5: Preview → `Save Draft`, `Submit for Review`, or `Publish` (all gated by `AdminWriteConfirmationModal`).
2. **Version Control**: `resourceService.replaceFile()` increments `version`, saves new blob under `id:v{newVersion}`, preserves old versions in `versions[]`, and flags saved offline copies as `Update Saved Resource` on sync.
