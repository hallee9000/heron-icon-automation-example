import { forwardRef, type ComponentPropsWithoutRef } from "react"

type IconProps = Omit<ComponentPropsWithoutRef<"svg">, "size" | "dangerouslySetInnerHTML"> & { size?: number | string }

const IconDishCover = forwardRef<SVGSVGElement, IconProps>(function IconDishCover({ size, width, height, children, ...svgProps }, ref) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" {...svgProps} width={width ?? size ?? "24"} height={height ?? size ?? "24"} ref={ref}>
      <path opacity="0.3" d="M4.99992 17C3.08401 12.2102 6.61151 7 11.7702 7H12.2296C17.3883 7 20.9158 12.2102 18.9999 17H4.99992Z" fill="currentColor" />
      <path d="M4 20H20M10 4H14M12 4V7M19 17H5C3.08409 12.2102 6.61159 7 11.7703 7H12.2297C17.3884 7 20.9159 12.2102 19 17Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      {children}
    </svg>
  )
})

IconDishCover.displayName = "IconDishCover"

export default IconDishCover
