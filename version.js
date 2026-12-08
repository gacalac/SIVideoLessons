// Version history for this copy of Video Lessons.
// When you change the app: add a new entry at the TOP of "history" and change "current" to match.
window.APP_VERSION = {
  current: '1.4.1',
  history: [
    { v: '1.4.1', date: '2026-12-08', items: [
      'Fix: the Canvas CSV now has the Student, ID, SIS User ID, SIS Login ID and Section columns Canvas expects, so Grades > Import accepts it.'
    ]},
    { v: '1.4', date: '2026-12-08', items: [
      'Grade: "Send to Canvas" converts each score to the Canvas point value (5, 10, or any number) — no spreadsheet step.',
      'Grade: "Download new or changed only" holds just late or regraded students since your last download.',
      'Grade: students with answers still to grade are left out of the Canvas file until graded.',
      'Grade: new Canvas column in the summary table, with a "new" tag for scores not yet downloaded.',
      'Version number and this history.'
    ]},
    { v: '1.3', date: '2026-12-03', items: [
      'Grade: assignment, section and question buttons stay at the top while scrolling.',
      'Grade: "Give full credit to ungraded answers" button for each question.',
      'Grade: scores appear immediately, the chosen quick score turns green, and each shows Saving… / Saved / Not saved.'
    ]},
    { v: '1.2', date: '2026-12-03', items: [
      'Student: the video is locked while a question or note is open.',
      'Student: fixed dragging the progress bar to the end to skip the video; students can rewind but not skip ahead.',
      'Student: questions and notes appear beside the video on MacBooks and landscape iPads.'
    ]},
    { v: '1.1', date: '2026-12-03', items: [
      'Assignments: Duplicate button makes a draft copy with its own link, to tune for another class.'
    ]},
    { v: '1.0', date: '2026-11-12', items: [
      'Started from Mr. Oliva\'s app (github.com/PhysicsMrOliva/SIVideoLessons), with its own Google Sheet backend.'
    ]}
  ]
};
