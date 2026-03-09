import React from 'react'

export interface WithScrollmodeProps {
  children: React.ReactNode
}

export function WithScrollmode({ children }: WithScrollmodeProps) {
  const [scrolled, setScrolled] = React.useState<boolean>(false)
  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return <div className={scrolled ? 'bg-background/90 backdrop-blur-md border-b border-border shadow-sm' : 'bg-transparent'}>{children}</div>
}
