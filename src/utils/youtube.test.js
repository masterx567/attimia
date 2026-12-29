import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getContentState } from './youtube.js'

const PLAYING = 1
const createFakePlayer = (playerInfo) => ({ playerInfo, getPlayerState: () => PLAYING })

test('an ad does not count as the video playing', () => {
  assert.equal(getContentState(createFakePlayer({ progressState: { allowSeeking: false } })), -1)
  assert.equal(getContentState(createFakePlayer({ progressState: { allowSeeking: true } })), PLAYING)
})

test('without ad information the player state is used', () => {
  assert.equal(getContentState(createFakePlayer(undefined)), PLAYING)
})
