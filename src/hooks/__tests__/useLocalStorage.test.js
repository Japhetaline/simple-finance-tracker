// Basic test skeleton for useLocalStorage hook
import { renderHook, act } from '@testing-library/react'
import useLocalStorage from '../../hooks/useLocalStorage'

describe('useLocalStorage', () => {
  beforeEach(() => {
    const store = {}
    globalThis.localStorage = {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = v },
      removeItem: (k) => { delete store[k] },
      clear: () => { Object.keys(store).forEach((k) => delete store[k]) },
    }
  })

  it('reads initial and persists updates', () => {
    const { result } = renderHook(() => useLocalStorage('k', 1))
    expect(result.current[0]).toBe(1)
    act(() => result.current[1](2))
    expect(JSON.parse(localStorage.getItem('k'))).toBe(2)
  })
})


