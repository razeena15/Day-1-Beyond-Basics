// UsersTanStack.jsx — Day 1, Section 3


import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'

const API = 'https://jsonplaceholder.typicode.com/users/1'


export default function UsersTanStack() {
  return (
    <div style={{ fontFamily: 'Arial', maxWidth: 600, margin: '40px auto', padding: '0 20px' }}>
      <h2 style={{ color: '#041E41' }}>Section 3 — TanStack Query</h2>
      <p style={{ color: '#888' }}>
        Type the TODOs above, then replace this export with UsersTanStack.
      </p>
    </div>
  )
}
