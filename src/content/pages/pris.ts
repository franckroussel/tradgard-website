import type { PageContent } from '../types';

// Step 1 stub: only the first section's headline, so the shell and transitions can be tested.
// Sections are built in step 3 from the V5 copy.
export const page: PageContent = {
  title: 'Specifikationer & pris',
  sections: [
    { type: 'S1', code: 'P1', background: 'paper', slots: { h1: 'Trädgård er gratis. The Society of Great Gardens koster 69 kr./år.' } },
  ],
};
