// Two wings trade jobs. The five-out read and the two-wing drill share the same court.
window.CRIMSON_PLAY = (() => {
  const fillStart = {
    p1: [50, 61], p2: [84, 34], p3: [16, 34], p4: [8, 9], p5: [92, 9],
    d1: [50, 53], d2: [76, 31], d3: [25, 33], d4: [16, 15], d5: [84, 14]
  };
  const driveStart = {
    p2: [84, 34], p3: [16, 34], d2: [75, 30], d3: [25, 31]
  };
  const baseline = {
    p3: [31, 12], d3: [28, 22]
  };
  const drivePath = {
    p3: [[12, 25], [16, 15]], d3: [[24, 26]]
  };

  function makeRead(label, read, initial, frames) {
    let pos = {...initial};
    let ball;
    return {
      label,
      read,
      frames: frames.map(frame => {
        pos = {...pos, ...frame.pos};
        ball = frame.ball ?? ball;
        return {...frame, pos, ball};
      })
    };
  }

  return {
    slug: 'wing-movement',
    category: 'offense',
    title: 'Wing movement: lift, fill & drift',
    description: 'Give 2 and 3 a cue for moving up the arc and a reason to stay wide.',
    level: 'Foundation',
    setup: 'In five-out, start 2 and 3 on opposite wings. For the drive reads, use those two wings and two defenders. Leave the paint and the driving-side corner clear.',
    cues: [
      'Fill when a teammate cuts and leaves the high spot open. Move up the arc to a spot where the passer can see you and where you can safely catch.',
      'On a drive, watch your defender. If they sink toward the rim, lift into the open passing window. If the high lane is covered, keep width or drift to the open corner.',
      'Move when the cut or drive creates space. Arrive outside the lane with your hands ready, then look at the rim on the catch.'
    ],
    practice: 'Walk through the five-out fill, then play the wing reads 2-on-2. Alternate which wing drives. Coach the receiver to point to the open passing window before each rep. Reset when the pass is beyond the player’s range. Let the help defender choose after both wings can explain the lift and the drift.',
    video: {
      id: 'eGL8VSyN3Mk',
      publisher: 'Basketball WA / Mel Downer',
      cue: 'At 7:09, Downer asks the opposite wing to lift or drift when the other wing drives baseline. At 7:24, watch the receiver change the passing angle as the help defender reacts.',
      start: 401,
      end: 498,
      read: 1
    },
    options: [
      makeRead('Top opens • 3 fills',
        '1 passes to 2 and cuts. 3 replaces the open high spot so 2 has a reversal. 4 moves up behind 3.',
        fillStart,
        [
          {t: 0, ball: 'p1', caption: 'Five-out setup. 2 and 3 give 1 two wide outlets.'},
          {t: .18, ball: 'p2', caption: '1 passes to 2. 3 waits for 1 to leave the high spot.'},
          {t: .50, pos: {p1: [55, 17], p3: [43, 55], d1: [46, 23], d3: [44, 45]},
            via: {p1: [[59, 53], [60, 32]], d1: [[48, 43], [49, 31]], p3: [[23, 43], [33, 50]], d3: [[28, 36], [36, 41]]},
            caption: '1 basket cuts. 3 fills up the arc and brings X3 higher.'},
          {t: .64, pos: {p1: [48, 10], p4: [11, 24], d1: [38, 17], d4: [19, 20]},
            caption: '4 begins replacing 3 on the wing. 2 can see 3 at the top.'},
          {t: .83, ball: 'p3', pos: {p1: [8, 9], p4: [16, 34], d1: [17, 15], d4: [25, 29]},
            via: {p1: [[28, 7]]},
            caption: '2 reverses to 3. 1 clears to the open corner.'},
          {t: 1, caption: '3 faces the rim. 2 stays wide for the next action.'}
        ]),
      makeRead('Help sinks • 2 lifts',
        '3 drives baseline. X2 sinks toward the lane, so 2 moves up the opposite arc to give 3 a clear kick-out.',
        driveStart,
        [
          {t: 0, ball: 'p3', caption: 'Two wings. 3 has the ball on the left and 2 stays wide on the right.'},
          {t: .16, caption: '3 goes baseline. 2 reads X2 before relocating.'},
          {t: .54, pos: {...baseline, p2: [68, 51], d2: [50, 22]},
            via: {...drivePath, p2: [[78, 43], [73, 49]]},
            caption: 'X2 sinks to help. 2 lifts up the arc and shows both hands.'},
          {t: .77, ball: 'p2', caption: '3 kicks out above the help. 2 catches balanced.'},
          {t: 1, pos: {d2: [61, 43]}, caption: 'Read the closeout. Take the open shot or move the ball.'}
        ]),
      makeRead('High lane covered • 2 drifts',
        'X2 stays high. 2 keeps width and drifts to the corner, giving 3 a lower outlet if the pass is clear.',
        driveStart,
        [
          {t: 0, ball: 'p3', caption: 'Same two-wing setup. 3 reads the baseline.'},
          {t: .16, caption: '3 drives baseline. X2 holds the high passing lane.'},
          {t: .54, pos: {...baseline, p2: [91, 10], d2: [62, 44]},
            via: {...drivePath, p2: [[89, 25]]},
            caption: '2 drifts down to the opposite corner and stays wide.'},
          {t: .77, ball: 'p2', caption: '3 sees a clear low lane and passes out to 2.'},
          {t: 1, pos: {d2: [84, 21]}, caption: '2 faces the rim and reads the closeout from the corner.'}
        ])
    ],
    duration: 11,
    sources: [
      {title: 'Basketball WA • Mel Downer’s perimeter lift and drift', url: 'https://www.youtube.com/watch?v=eGL8VSyN3Mk&t=401s'},
      {title: 'Breakthrough Basketball • Five-out spacing and filling', url: 'https://www.breakthroughbasketball.com/offense/five-out-basketball-offense'}
    ]
  };
})();
