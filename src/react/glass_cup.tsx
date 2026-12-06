import { forwardRef, type ComponentPropsWithoutRef } from "react"

type IconProps = Omit<ComponentPropsWithoutRef<"svg">, "size" | "dangerouslySetInnerHTML"> & { size?: number | string }

const IconGlassCup = forwardRef<SVGSVGElement, IconProps>(function IconGlassCup({ size, width, height, children, ...svgProps }, ref) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" {...svgProps} width={width ?? size ?? "24"} height={height ?? size ?? "24"} ref={ref}>
      <path opacity="0.3" d="M18.9383 3.55522C18.9712 3.25903 18.7394 3 18.4414 3H5.55865C5.26065 3 5.0288 3.25903 5.06171 3.55522L6.90118 20.1104C6.95745 20.6169 7.38551 21 7.89506 21H16.105C16.6145 21 17.0426 20.6169 17.0988 20.1104L18.9383 3.55522Z" fill="currentColor" />
      <path d="M6.00002 9.00011C6.00002 9.00011 8.50002 8.00011 12 9.50011C15.5 11.0001 18 10.0001 18 10.0001M10 13H10.002M13 16H13.002M16.105 21H7.89506C7.38551 21 6.95745 20.6169 6.90118 20.1104L5.06171 3.55522C5.0288 3.25903 5.26065 3 5.55865 3H18.4414C18.7394 3 18.9712 3.25903 18.9383 3.55522L17.0988 20.1104C17.0426 20.6169 16.6145 21 16.105 21Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      {children}
    </svg>
  )
})

IconGlassCup.displayName = "IconGlassCup"

export default IconGlassCup
