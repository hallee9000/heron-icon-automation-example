import { forwardRef, type ComponentPropsWithoutRef } from "react"

type IconProps = Omit<ComponentPropsWithoutRef<"svg">, "size" | "dangerouslySetInnerHTML"> & { size?: number | string }

const IconBread = forwardRef<SVGSVGElement, IconProps>(function IconBread({ size, width, height, children, ...svgProps }, ref) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" {...svgProps} width={width ?? size ?? "24"} height={height ?? size ?? "24"} ref={ref}>
      <path opacity="0.3" d="M19.1318 4.98966C21.6067 7.46453 18.3925 10.6787 14.5356 14.5356C10.6787 18.3925 7.46453 21.6067 4.98966 19.1318C3.22189 17.364 2.96476 11.9643 7.46453 7.46453C11.9643 2.96476 17.364 3.22189 19.1318 4.98966Z" fill="currentColor" />
      <path d="M7.46453 7.46453C2.96476 11.9643 3.22189 17.364 4.98966 19.1318C7.46453 21.6067 10.6787 18.3925 14.5356 14.5356C18.3925 10.6787 21.6067 7.46453 19.1318 4.98966C17.364 3.22189 11.9643 2.96476 7.46453 7.46453ZM7.46453 7.46453C7.81807 8.52521 9.2323 9.9394 10.293 10.2929M11.7072 4.63591C12.0608 5.69659 12.7679 6.40367 13.8286 6.75721M4.63617 11.7072C4.98971 12.7679 5.69683 13.475 6.75751 13.8285" strokeWidth="2" strokeLinecap="round" stroke="currentColor" />
      {children}
    </svg>
  )
})

IconBread.displayName = "IconBread"

export default IconBread
