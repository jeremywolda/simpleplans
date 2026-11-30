import TextInput from './TextInput'
import Button from './Button'

interface SearchInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

function SearchInput({
  label,
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
}: SearchInputProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <TextInput
        label={label}
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />

      {value && (
        <Button variant="tertiary" onClick={() => onChange('')}>
          Clear search
        </Button>
      )}
    </div>
  )
}

export default SearchInput
