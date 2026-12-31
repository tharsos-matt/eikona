'use client'

import { useLayoutEffect, useRef } from 'react'

/** Chooses the home page leads before the browser paints them. */
const leadDaypartInit = `(function(){try{
var e=document.currentScript.parentElement;
var h=new Date().getHours();
e.setAttribute('data-daypart',h>=6&&h<18?'day':'evening');
}catch(e){}})()`

export function LeadDaypart() {
  const ref = useRef<HTMLScriptElement>(null)

  // Inline scripts do not run on client-side navigation back to the home page.
  useLayoutEffect(() => {
    const list = ref.current?.parentElement
    if (!list || list.hasAttribute('data-daypart')) return
    const h = new Date().getHours()
    list.setAttribute('data-daypart', h >= 6 && h < 18 ? 'day' : 'evening')
  }, [])

  return (
    <script
      ref={ref}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: leadDaypartInit }}
    />
  )
}
