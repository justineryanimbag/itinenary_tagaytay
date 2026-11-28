// @vitest-environment jsdom
import React from 'react'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { afterEach, describe, it, expect, vi } from 'vitest'
import App from './App.tsx'

vi.mock('./components/ItineraryMap.tsx', () => ({ default: () => <div aria-label="Tagaytay itinerary map">Map loaded</div> }))

afterEach(() => { cleanup(); localStorage?.clear() })

describe('Somewhere in Tagaytay', () => {
  it('renders the hero and exact Day 1 itinerary', () => {
    render(<App />)
    expect(screen.getAllByText(/Somewhere/i).length).toBeGreaterThan(0)
    expect(screen.getByRole('heading', { name: /Views, Prayers/i })).toBeTruthy()
    expect(screen.getAllByText("People's Park in the Sky").length).toBeGreaterThan(0)
  })

  it('marks itinerary progress and persists it', () => {
    render(<App />)
    fireEvent.click(screen.getAllByLabelText('Mark Crosswinds Tagaytay')[0])
    expect(screen.getByText('1 of 8 moments enjoyed')).toBeTruthy()
    expect(JSON.parse(localStorage.getItem('somewhere-tagaytay-day1-progress') || '{}').crosswinds).toBe(true)
  })

  it('adds and persists a Day 2 destination', () => {
    render(<App />)
    fireEvent.click(screen.getByText('Add Destination'))
    fireEvent.change(screen.getByLabelText('Destination name'), { target: { value: 'Taal Vista deck' } })
    fireEvent.change(screen.getByLabelText('Visit time'), { target: { value: '11:00' } })
    fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'A quiet view together.' } })
    fireEvent.click(screen.getByText('Save destination'))
    expect(screen.getAllByText('Taal Vista deck').length).toBeGreaterThan(0)
    expect(localStorage.getItem('somewhere-tagaytay-day2-destinations')).toContain('Taal Vista deck')
  })

  it('renders the pre-trip journey and persists edited estimates', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'The Road to Tagaytay' })).toBeTruthy()
    expect(screen.getByText('PITX')).toBeTruthy()
    fireEvent.change(screen.getByLabelText('Edit PITX time'), { target: { value: 'Around 7:00 PM' } })
    expect(JSON.parse(localStorage.getItem('somewhere-tagaytay-pretrip-estimates') || '[]').find((stop) => stop.id === 'pitx').time).toBe('Around 7:00 PM')
  })
})
