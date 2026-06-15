import { expect, it, test } from 'vitest'
import { add } from './sc.js'

it('return 0 for empty string', () => {
  expect(add("")).toBe(0)
})

it ('return 1 for "1"', () => {
  expect(add("1")).toBe(1)
})

it ('return 5 for "5"', () => {
  expect(add("5")).toBe(5)
})


it ('return 3 for "1,2"', () => {
  expect(add("1,2")).toBe(3)
})

it ('return 5 for "1,4"', () => {
  expect(add("1,4")).toBe(5)
})

it ('return 6 for "1,3,2"', () => {
  expect(add("1,3,2")).toBe(6)
})

it ('return 30 for "5,10,12,3"', () => {
  expect(add("5,10,12,3")).toBe(30)
})

test ('\\n work as a separator too', () => {
  expect(add("1\n3,2")).toBe(6)
})

test ('custom separator ; work too', () => {
  expect(add("//[;]\n1;2")).toBe(3)
})

test ('custom separator | work too', () => {
  expect(add("//[|]\n1|2")).toBe(3)
})


test ('negative numbers are not allowed', () => {
  expect(() => add("//[|]\n1|2|-3")).toThrow("Negative numbers not allowed : -3")
})

test ('negative numbers are not allowed and all negative numbers are reported', () => {
  expect(() => add("//[|]\n1|2|-3|-4")).toThrow("Negative numbers not allowed : -3, -4")
})

test('numbers bigger than 1000 are ignored', () => {
  expect(add("//[|]\n1001|2|3")).toBe(5)
})

test('separator can be multiple characters', () => {
  expect(add("//[||]\n1||2")).toBe(3)
})

it('can handle multiple character separators', () => {
  expect(add("//[||][**]\n1||2**3")).toBe(6)
})