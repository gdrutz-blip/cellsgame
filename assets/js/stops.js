/*
 * Micro Mission: the stops on the craft's path, in unit order.
 * Each stop belongs to one lesson of Unit 1: Cells. A stop opens once the class
 * has been taught up to that lesson.
 *
 * Lesson numbers follow the Cells teacher guide (25 lessons). Some lessons have no stop:
 *   Lessons 10 and 11 are two build days, so they share one stop.
 *   Lessons 20 and 21 (News Desk days 2 and 3) were cut when the News Desk became one period.
 *   Lesson 24 is the unit test and Lesson 25 is a buffer day.
 *
 * Checkpoints (with a `from` list) borrow one question from each stop they name.
 * detours: what happens to the craft when an answer sends it off course.
 */
(function () {
  'use strict';
  var MM = window.MM = window.MM || {};

  MM.LAST_LESSON = 23;

  MM.STOPS = [
    {
      id: 'theory', lesson: 1, icon: '🔍', name: 'Is It Alive?', topic: 'Cell theory',
      lessonTitle: 'Cell Theory',
      intro: 'Your craft shrinks down to the size of a cell. First, the big question: what makes something alive?',
      detours: [
        'The craft landed on a snowflake. Ice crystals have no cells, so this isn’t a living thing.',
        'The craft drifted into a campfire’s smoke. Fire grows and uses oxygen, but it has no cells.'
      ]
    },
    {
      id: 'parts', lesson: 2, icon: '🧬', name: 'Inside the Cell', topic: 'Parts of the cell',
      lessonTitle: 'Parts of the Cell',
      intro: 'The craft slips through the cell membrane. Every part in here has a job.',
      detours: [
        'The craft got stuck in the jelly-like cytoplasm. It’s slow going in here.',
        'The craft bumped the cell wall. It’s rigid, so it won’t budge.'
      ]
    },
    {
      id: 'scope', lesson: 3, icon: '🔬', name: 'Microscope Licence', topic: 'Parts and safe use of the microscope',
      lessonTitle: 'Microscope Licence',
      intro: 'To see cells, you need a microscope. Earn your licence: name the parts and follow the Scope Code.',
      detours: [
        'Someone turned the coarse focus on high power. The lens is too close to the slide: back to low power.',
        'The diaphragm is closed, so everything looks dark. The craft can’t see where it’s going.'
      ]
    },
    {
      id: 'slides', lesson: 4, icon: '🧫', name: 'Real Cells', topic: 'Looking at real cells',
      lessonTitle: 'Looking at Real Cells',
      intro: 'Time to look at real cells on real slides. Low power first, then fine focus only.',
      detours: [
        'The image is blurry. Only the fine focus should be used on high power.',
        'The craft moved the slide left, and the image went right. Everything is flipped under the lens.'
      ]
    },
    {
      id: 'compare', lesson: 5, icon: '🌿', name: 'Plant or Animal?', topic: 'Plant and animal cells',
      lessonTitle: 'Plant vs. Animal Cells',
      intro: 'The craft reaches a fork: a plant cell one way, an animal cell the other. How can you tell them apart?',
      detours: [
        'The craft went looking for a cell wall in an animal cell. There isn’t one.',
        'The craft searched an onion cell for chloroplasts. Onions grow underground, so there are none.'
      ]
    },
    {
      id: 'city', lesson: 6, icon: '🏙️', name: 'Cell City', topic: 'The cell as a city',
      lessonTitle: 'Cell City',
      intro: 'Picture the cell as a busy city. Each organelle does the job of a building or service.',
      detours: [
        'The craft took a wrong turn on the Road System (the cytoplasm) and ended up across town.',
        'The craft got stuck at the City Limits. The cell membrane decides what gets in.'
      ]
    },
    {
      id: 'checkpoint', lesson: 7, icon: '🛟', name: 'Quiz Checkpoint', topic: 'Mixed review of Lessons 1 to 6',
      lessonTitle: 'Quiz Review', boss: true, from: ['theory', 'parts', 'scope', 'slides', 'compare', 'city'],
      intro: 'Quiz coming up. The Checkpoint mixes one question from each of the first six stops.',
      detours: [
        'The craft took a wrong turn and went back the way it came.',
        'The craft’s lens fogged up. Wipe it with lens paper and try again.'
      ]
    },
    {
      id: 'menu', lesson: 8, icon: '📋', name: 'The Organelle Menu', topic: 'Ten organelles and their jobs',
      lessonTitle: 'Cells Quiz + Project Launch',
      intro: 'The Build-an-Organelle menu has ten organelles. Meet the new ones.',
      detours: [
        'The craft spun the wheel and landed on the wrong organelle. Spin again.',
        'The craft got packed into a vesicle and carried off to the wrong spot.'
      ]
    },
    {
      id: 'shape', lesson: 9, icon: '📐', name: 'Shape Fits the Job', topic: 'Structure and function',
      lessonTitle: 'Build-an-Organelle: Plan',
      intro: 'Plan your model. An organelle’s shape (structure) helps it do its job (function).',
      detours: [
        'The craft got lost in the folds inside a mitochondrion. Lots of folds means lots of space.',
        'The craft rolled down a tube of the ER and came out somewhere new.'
      ]
    },
    {
      id: 'factory', lesson: 10, lessonLabel: 'Lessons 10–11', icon: '🏭', name: 'The Protein Factory', topic: 'Organelles working together',
      lessonTitle: 'Build-an-Organelle: Build',
      intro: 'Build days. Follow a protein from where it’s made to where it leaves the cell.',
      detours: [
        'The craft was packed into a vesicle too early. The Golgi hasn’t finished with it yet.',
        'The craft floated past a ribosome and missed the protein being built.'
      ]
    },
    {
      id: 'museum', lesson: 12, icon: '🏛️', name: 'The Organelle Museum', topic: 'Every organelle and its partners',
      lessonTitle: 'The Organelle Museum',
      intro: 'Grab your passport. Visit every model at the Organelle Museum.',
      detours: [
        'The craft wandered into the wrong exhibit. Check your passport.',
        'A lysosome broke the craft’s map down with its enzymes.'
      ]
    },
    {
      id: 'unicell', lesson: 13, icon: '🦠', name: 'One Cell or Many?', topic: 'Unicellular and multicellular',
      lessonTitle: 'Unicellular vs. Multicellular',
      intro: 'The craft meets an amoeba: one cell that does every job. You are about 30 trillion cells.',
      detours: [
        'An amoeba wrapped its pseudopods around the craft and trapped it in a food vacuole.',
        'A paramecium’s cilia swept the craft away.'
      ]
    },
    {
      id: 'jigsaw', lesson: 14, icon: '🐌', name: 'Cells, Cells and More Cells', topic: 'How living things meet their needs',
      lessonTitle: 'Jigsaw: Cells, Cells, and More Cells',
      intro: 'Bacteria, diatoms, fungi, earthworms, sea stars and snails all get food, move and exchange gases. Each does it its own way.',
      detours: [
        'The craft slid off a snail’s slime trail.',
        'An earthworm swallowed the craft along with a mouthful of soil.'
      ]
    },
    {
      id: 'organize', lesson: 15, icon: '🪜', name: 'Climb the Ladder', topic: 'Cells, tissues, organs and systems',
      lessonTitle: 'Organization of Cells',
      intro: 'Zoom out. Cells make tissues, tissues make organs, organs make organ systems.',
      detours: [
        'The craft skipped a rung on the ladder and slid back down to the cell.',
        'The craft got pumped around the body by the heart.'
      ]
    },
    {
      id: 'diffuse', lesson: 16, icon: '🫧', name: 'Diffusion and Osmosis', topic: 'Particles on the move',
      lessonTitle: 'Diffusion and Osmosis',
      intro: 'Particles spread from crowded places to less crowded ones. Water does it too.',
      detours: [
        'The craft drifted the wrong way. Particles spread from high concentration to low.',
        'The craft hit a raincoat. It’s impermeable: nothing gets through.'
      ]
    },
    {
      id: 'candy', lesson: 17, icon: '🍬', name: 'The Candy Lab', topic: 'Diffusion in action',
      lessonTitle: 'Candy Diffusion Lab',
      intro: 'Colour spreads off the candy and into the water. Watch where it goes.',
      detours: [
        'The craft got caught in a swirl of candy colour. It spreads from where there’s lots to where there’s little.',
        'The craft dropped into the cold dish, where everything moves more slowly.'
      ]
    },
    {
      id: 'potato', lesson: 18, icon: '🥔', name: 'The Potato Lab', topic: 'Osmosis in action',
      lessonTitle: 'Potato Osmosis Lab + Analysis',
      intro: 'Potato strips go into plain water and salt water. Which way does the water move?',
      detours: [
        'The craft landed in the salt water. Water is rushing out of the potato cells.',
        'The craft grabbed a limp strip. Its vacuoles have shrunk.'
      ]
    },
    {
      id: 'tech', lesson: 19, icon: '📰', name: 'The News Desk', topic: 'Cell technology',
      lessonTitle: 'News Desk: Cell Tech',
      intro: 'Breaking news from the world of cell technology. Great news, or complicated news?',
      detours: [
        'The craft read only the headline and missed half the story.',
        'The craft heard just one point of view. Every technology looks different to different people.'
      ]
    },
    {
      id: 'checkpoint2', lesson: 22, icon: '🛰️', name: 'Second Checkpoint', topic: 'Mixed review of Lessons 13 to 19',
      lessonTitle: 'Retrieval Review', boss: true,
      from: ['unicell', 'jigsaw', 'organize', 'diffuse', 'candy', 'potato', 'tech'],
      intro: 'Find your weakest topics. This checkpoint mixes one question from each stop since the museum.',
      detours: [
        'The craft lost its signal and has to retrace its path.',
        'The craft drifted off course. Check your weakest topics.'
      ]
    },
    {
      id: 'home', lesson: 23, icon: '🏁', name: 'Home Base', topic: 'Review stations and the whole unit',
      lessonTitle: 'Review Stations', boss: true, from: 'all',
      intro: 'The last stop. Read the data like Station 7, then a mix from the whole mission.',
      detours: [
        'The craft circled Home Base once more. One more try.',
        'The craft took the long way around. Keep going: home is close.'
      ]
    }
  ];

  MM.stopById = function (id) {
    for (var i = 0; i < MM.STOPS.length; i++) if (MM.STOPS[i].id === id) return MM.STOPS[i];
    return null;
  };
})();
