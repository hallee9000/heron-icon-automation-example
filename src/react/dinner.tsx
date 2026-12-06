import { forwardRef, type ComponentPropsWithoutRef } from "react"

type IconProps = Omit<ComponentPropsWithoutRef<"svg">, "size" | "dangerouslySetInnerHTML"> & { size?: number | string }

const IconDinner = forwardRef<SVGSVGElement, IconProps>(function IconDinner({ size, width, height, children, ...svgProps }, ref) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" {...svgProps} width={width ?? size ?? "24"} height={height ?? size ?? "24"} ref={ref}>
      <path opacity="0.3" d="M4.06189 9C4.02104 9.32759 4 9.66134 4 10C4 13.5792 6.35053 16.6095 9.59218 17.6313L9 20H15L14.4078 17.6313C17.6495 16.6095 20 13.5792 20 10C20 9.66134 19.979 9.32759 19.9381 9H4.06189Z" fill="currentColor" />
      <path d="M19 3L13 9M14 3L8 9M4.06189 9C4.02104 9.32759 4 9.66134 4 10C4 13.5792 6.35053 16.6095 9.59218 17.6313L9 20H15L14.4078 17.6313C17.6495 16.6095 20 13.5792 20 10C20 9.66134 19.979 9.32759 19.9381 9H4.06189Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      {children}
    </svg>
  )
})

IconDinner.displayName = "IconDinner"

export default IconDinner
