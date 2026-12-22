import { test } from 'node:test'
import assert from 'node:assert/strict'
import { IGNITION_PHASES, START, END, CX, CY, R, point, arc, TICKS, shouldPlayIgnition, markPlayed, SESSION_KEY, GAUGE_VIEWBOX, GAUGE_RENDER_WIDTH, NEEDLE_PATH, needleTransform } from '../src/ignitionGeometry.js'

test('ignition phases last 1.65 seconds and are chronological', () => {
  assert.deepEqual(IGNITION_PHASES, {selfCheck:.15,peak:.95,reveal:1.25,total:1.65})
  assert.ok(IGNITION_PHASES.selfCheck < IGNITION_PHASES.peak && IGNITION_PHASES.peak < IGNITION_PHASES.reveal && IGNITION_PHASES.reveal < IGNITION_PHASES.total)
})
test('gauge sweeps clockwise 240 degrees across the upper dial', () => {
  assert.equal(END-START, 240)
  const [sx,sy]=point(START,R), [ex,ey]=point(END,R)
  assert.ok(sx<CX && ex>CX && sy>CY && ey>CY)
  assert.ok(Math.abs(sy-ey)<1e-9)
  assert.deepEqual(point(0,R),[CX,CY-R])
  assert.match(arc(R,START,END), /A 99 99 0 1 1/)
  assert.equal(TICKS.length,41)
  assert.equal(TICKS.filter(t=>t.major).length,9)
  assert.equal(TICKS.filter(t=>t.peak).length,7)
})
test('session and reduced-motion preferences suppress the entrance', () => {
  let reduced=false
  const store=new Map()
  globalThis.window={matchMedia:()=>({matches:reduced})}
  globalThis.sessionStorage={getItem:key=>store.get(key)??null,setItem:(key,val)=>store.set(key,val)}
  try {
    assert.equal(shouldPlayIgnition(),true)
    markPlayed()
    assert.equal(store.get(SESSION_KEY),'1')
    assert.equal(shouldPlayIgnition(),false)
    store.clear()
    reduced=true
    assert.equal(shouldPlayIgnition(),false)
    reduced=false
    globalThis.sessionStorage={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}}
    assert.equal(shouldPlayIgnition(),true)
    assert.doesNotThrow(markPlayed)
  } finally {
    delete globalThis.window
    delete globalThis.sessionStorage
  }
})

test('native SVG rotation preserves the hub throughout the needle sweep', () => {
  // SVG rotation(angle cx cy) = translate(cx cy) rotate(angle) translate(-cx -cy).
  const coordinates = [...NEEDLE_PATH.matchAll(/[-\d.]+/g)].map(match => Number(match[0]))
  assert.equal(coordinates[4], CX)
  assert.equal(coordinates[5], CY - 86)
  for(let angle = START; angle <= END; angle += 1) {
    const transform = needleTransform(angle)
    const match = transform.match(/^rotate\((-?[\d.]+) ([\d.]+) ([\d.]+)\)$/)
    assert.ok(match)
    const [, rotation, pivotX, pivotY] = match.map(Number)
    assert.equal(pivotX,CX)
    assert.equal(pivotY,CY)
    const theta = rotation * Math.PI / 180
    const rotate = (x,y) => [
      pivotX + (x-pivotX)*Math.cos(theta) - (y-pivotY)*Math.sin(theta),
      pivotY + (x-pivotX)*Math.sin(theta) + (y-pivotY)*Math.cos(theta)
    ]
    assert.deepEqual(rotate(CX,CY),[CX,CY])
    const tip = rotate(CX,CY-86)
    assert.ok(Math.abs(Math.hypot(tip[0]-CX,tip[1]-CY)-86)<1e-9)
    const expected = point(angle,86)
    assert.ok(Math.abs(tip[0]-expected[0])<1e-9)
    assert.ok(Math.abs(tip[1]-expected[1])<1e-9)
  }
})
test('cropped viewBox renders a 260–300px actual dial at normal sizes', () => {
  const {x,y,width,height}=GAUGE_VIEWBOX
  const outer=R+5+2.7/2
  assert.ok(x < CX-outer && x+width > CX+outer)
  assert.ok(y < CY-outer && y+height > 238)
  for (const [vw,vh] of [[375,667],[768,1024],[1440,900],[320,568]]) {
    const rendered=Math.min(GAUGE_RENDER_WIDTH,vw-32,(vh-92)*width/height)
    const dial=2*outer*rendered/width
    assert.ok(dial>=260 && dial<=300,`dial ${dial}px at ${vw}×${vh}`)
  }
})
