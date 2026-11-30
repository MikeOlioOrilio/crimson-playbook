// Full court plays attack the right basket. Midcourt is x=94.
window.CRIMSON_PLAY = (() => {
  const approach = [
    {
      t: 0, ball: 'p5',
      pos: {p1: [26, 65], p2: [23, 87], p3: [22, 13], p4: [12, 34], p5: [12, 50]},
      caption: '5 secures the rebound. 1 shows for the outlet.'
    },
    {
      t: .08,
      caption: '5 outlets to 1. 2 and 3 sprint wide.'
    },
    {
      t: .16, ball: 'p1',
      pos: {p2: [43, 87], p3: [41, 13], p4: [23, 34], p5: [30, 50]},
      caption: '1 catches and dribbles up. 5 runs the middle. 4 trails.'
    },
    {
      t: .41,
      pos: {p1: [80, 65], p2: [126, 88], p3: [123, 12], p4: [71, 38], p5: [134, 50]},
      caption: '1 looks ahead before midcourt. The wings keep their width.'
    },
    {
      t: .48,
      pos: {p1: [94, 65], p2: [142, 88], p3: [139, 12], p4: [90, 39], p5: [149, 50]},
      caption: 'At midcourt • 1 picks up the dribble and plants to pass.'
    }
  ];
  const across = {p1: [100, 65], p2: [148, 88], p3: [145, 12], p4: [98, 39], p5: [155, 50]};
  const rim = [177.5, 50];

  function makeRead(label, read, startDefense, liveDefense, midcourtCue, finish) {
    let pos = {...startDefense};
    let ball;
    return {
      label,
      read,
      frames: [
        ...approach,
        {t: .52, pos: {...across, ...liveDefense}, caption: midcourtCue},
        ...finish
      ].map(frame => {
        pos = {...pos, ...frame.pos};
        ball = frame.ball ?? ball;
        return {...frame, pos, ball};
      })
    };
  }

  return {
    slug: 'laker-pass-only',
    category: 'drills',
    title: 'Laker: pass-only fast break',
    description: 'Run the five Laker lanes. Once 1 crosses midcourt, use passes to beat two or three defenders.',
    level: 'Foundation',
    full: true,
    original: true,
    setup: 'Full court, one ball. 5 rebounds and outlets to 1. Send 2 and 3 wide, 5 down the middle to the rim, and 4 behind the ball. Start with two defenders in the far half. Add a third when the offense can keep its spacing.',
    cues: [
      'Read the floor before midcourt. Once 1 crosses, pick up the dribble and make the first pass.',
      'On every frontcourt catch, stop under control. Pivot to see a better angle, then pass or take an open shot. Move to get open when you’re off the ball.',
      'Look for 5 at the rim, then a wide wing. If the defense takes away both, use 4 behind the ball. 4 must be in the frontcourt for that pass.'
    ],
    practice: 'Start 5-on-2. Let the defense show ball pressure, rim protection, or a wing closeout. Add X3 to make it 5-on-3. A dribble after midcourt or a travel ends the rep. Reset after one shot or a turnover and rotate lane jobs.',
    video: {
      id: 'IrOszzy0e34',
      publisher: 'Breakthrough Basketball / Tim Schuring',
      cue: 'Watch the live 5-on-3 reps. Around 10:37, Schuring asks the defense to take away the wings. The video allows dribbles. In the Crimson drill, every frontcourt catch is pass or shoot.',
      start: 602,
      end: 670,
      read: 2
    },
    options: [
      makeRead('5-on-2 • Rim open',
        'X1 shades toward the ball-side wing and X2 follows 2. The pass up the middle is open for 5.',
        {d1: [130, 58], d2: [158, 64]},
        {d1: [112, 73], d2: [159, 78]},
        '1 crosses midcourt and stops. The pass to 5 is open.',
        [
          {t: .72, ball: 'p5', pos: {p5: [169, 50], p2: [163, 88], p3: [157, 12], p4: [110, 38], d1: [124, 72], d2: [163, 79]},
            caption: '5 catches in stride, stops under control, and sees the rim.'},
          {t: .84, caption: '5 goes up from the catch.'},
          {t: 1, ball: rim, caption: 'One shot ends the trip. Rotate lanes and defenders.'}
        ]),
      makeRead('5-on-2 • Wing then rim',
        'X2 protects the rim, so 1 hits 2 wide. When X2 closes toward 2, the wing has a new angle to feed 5.',
        {d1: [128, 61], d2: [163, 57]},
        {d1: [112, 61], d2: [170, 53]},
        '1 crosses and stops. X2 takes the rim, so 1 passes wide to 2.',
        [
          {t: .67, ball: 'p2', pos: {p2: [156, 87], p3: [153, 12], p4: [104, 38], p5: [163, 47], d1: [116, 59], d2: [169, 65]},
            caption: '2 meets the pass and stops. X2 starts to close out.'},
          {t: .74, pos: {d1: [127, 72], d2: [168, 75]},
            caption: '2 pivots and feeds 5 as the low defender steps out.'},
          {t: .91, ball: 'p5', pos: {p5: [170, 46], d2: [164, 80]},
            caption: '5 catches behind the closeout and finishes from the catch.'},
          {t: 1, ball: rim, caption: 'The extra pass creates the shot.'}
        ]),
      makeRead('5-on-3 • Reverse through 4',
        'The defense covers the rim and the near wing. 1 uses 4 in the frontcourt. 4 reverses to 3, who can feed 5 if the low defender closes out.',
        {d1: [127, 61], d2: [164, 54], d3: [141, 73]},
        {d1: [112, 64], d2: [169, 56], d3: [149, 79]},
        '1 crosses and stops. With the rim and near wing covered, pass back to 4 in the frontcourt.',
        [
          {t: .63, ball: 'p4', pos: {p2: [154, 88], p3: [150, 12], p5: [159, 46], d1: [110, 58], d2: [169, 54], d3: [152, 78]},
            caption: '4 catches behind the ball with both feet in the frontcourt.'},
          {t: .69, pos: {p1: [106, 68], d1: [109, 48]}, caption: '4 turns toward the opposite side and passes to 3.'},
          {t: .81, ball: 'p3', pos: {p3: [155, 12], p5: [165, 47], d1: [125, 41], d2: [163, 28]},
            via: {d2: [[176, 44], [173, 35]]},
            caption: '3 catches wide. The low defender leaves the rim to close out.'},
          {t: .86, pos: {d2: [164, 12]}, caption: '3 stops, sees 5 inside, and passes behind the defender.'},
          {t: .96, ball: 'p5', pos: {p5: [171, 49], d1: [136, 38]},
            caption: '5 catches near the rim and goes straight up.'},
          {t: 1, ball: rim, caption: 'The reversal opens the finish. Rotate and go again.'}
        ])
    ],
    duration: 13,
    sources: [
      {title: 'Breakthrough Basketball • Tim Schuring’s 5-on-3 Cycle', url: 'https://www.breakthroughbasketball.com/drills/transition-offense-drills'},
      {title: 'Breakthrough Basketball • No-dribble 3-on-2 passing and decision-making', url: 'https://www.breakthroughbasketball.com/drills/passing-and-decission-making-drill'}
    ]
  };
})();
