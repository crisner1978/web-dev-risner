export interface WithDarkmodeProps {
  children: React.ReactNode
}

export function WithDarkmode({ children }: WithDarkmodeProps) {
  const searchParams = new URLSearchParams(window.location.search)
  const globals = searchParams.get('globals')
  const isDark = globals?.includes('backgrounds.value:dark') || globals?.includes('backgrounds.value%3Adark')
  return <div className={isDark ? 'dark' : ''}>{children}</div>
}
