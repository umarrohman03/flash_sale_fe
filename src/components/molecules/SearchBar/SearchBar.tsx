import { useState, FormEvent } from 'react'
import { Input } from '@atoms/Input'
import { Button } from '@atoms/Button'
import './SearchBar.css'

/**
 * SearchBar Molecule Component
 * Combines Input and Button atoms
 * UI Layer with minimal logic
 */
export interface SearchBarProps {
  onSearch: (query: string) => void
  placeholder?: string
  initialValue?: string
}

export function SearchBar({ onSearch, placeholder = 'Search...', initialValue = '' }: SearchBarProps) {
  const [query, setQuery] = useState(initialValue)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onSearch(query)
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-bar__input"
      />
      <Button type="submit" variant="primary">
        Search
      </Button>
    </form>
  )
}

