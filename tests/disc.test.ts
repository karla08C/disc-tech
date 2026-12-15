import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateCareerMatches, calculateDiscResult } from '../src/utils/discCalculator';
import {
  buildAnswersFromPercentages,
  decodeSharedProfile,
  encodeSharedProfile,
} from '../src/utils/shareUtils';
import type { DiscLetter } from '../src/types/disc';

test('calculateDiscResult computes exact counts, dominant/secondary archetypes, and 100% sum', () => {
  const answers: DiscLetter[] = [
    'D', 'D', 'D', 'D', 'D', 'D', 'D', 'D', // 8 -> 40%
    'I', 'I', 'I', 'I', 'I',                // 5 -> 25%
    'S', 'S', 'S', 'S',                     // 4 -> 20%
    'C', 'C', 'C',                          // 3 -> 15%
  ];

  const result = calculateDiscResult(answers);

  assert.deepEqual(result.counts, { D: 8, I: 5, S: 4, C: 3 });
  assert.deepEqual(result.pct, { D: 40, I: 25, S: 20, C: 15 });
  assert.equal(result.pct.D + result.pct.I + result.pct.S + result.pct.C, 100);
  assert.equal(result.dominant, 'D');
  assert.equal(result.secondary, 'I');
  assert.equal(result.dualCode, 'DI');
});

test('calculateCareerMatches returns careers ordered by descending matchScore within valid bounds', () => {
  const matches = calculateCareerMatches({ D: 45, I: 25, S: 15, C: 15 });

  assert.ok(matches.length > 0, 'Expected at least one career match');

  for (let i = 0; i < matches.length; i++) {
    assert.ok(
      matches[i].matchScore >= 55 && matches[i].matchScore <= 99,
      `matchScore ${matches[i].matchScore} out of bounds [55, 99]`
    );
    if (i > 0) {
      assert.ok(
        matches[i - 1].matchScore >= matches[i].matchScore,
        'Career matches must be sorted descending by matchScore'
      );
    }
  }
});

test('encodeSharedProfile and decodeSharedProfile preserve Unicode names and percentages', () => {
  const original = {
    name: 'Karla Castro — Mentoria Tech',
    dominant: 'D' as DiscLetter,
    secondary: 'I' as DiscLetter,
    pct: { D: 45, I: 30, S: 15, C: 10 },
  };

  const token = encodeSharedProfile(original);
  assert.ok(token.length > 0);

  const decoded = decodeSharedProfile(token);
  assert.ok(decoded !== null);
  assert.equal(decoded.name, original.name);
  assert.equal(decoded.dominant, 'D');
  assert.equal(decoded.secondary, 'I');
  assert.equal(decoded.dualCode, 'DI');
  assert.deepEqual(decoded.pct, original.pct);
});

test('decodeSharedProfile safely returns null for empty or malformed tokens', () => {
  assert.equal(decodeSharedProfile(''), null);
  assert.equal(decodeSharedProfile('not-valid-base64!!!'), null);
  assert.equal(decodeSharedProfile(btoa(encodeURIComponent(JSON.stringify({ invalid: true })))), null);
});

test('buildAnswersFromPercentages reconstructs 20 valid DISC answers matching distribution', () => {
  const answers = buildAnswersFromPercentages({ D: 50, I: 20, S: 20, C: 10 });

  assert.equal(answers.length, 20);
  const result = calculateDiscResult(answers);
  assert.deepEqual(result.pct, { D: 50, I: 20, S: 20, C: 10 });
  assert.equal(result.dominant, 'D');
});
