import { forwardRef, type ComponentPropsWithoutRef } from "react"

type IconProps = Omit<ComponentPropsWithoutRef<"svg">, "size" | "dangerouslySetInnerHTML"> & { size?: number | string }

const IconPizza = forwardRef<SVGSVGElement, IconProps>(function IconPizza({ size, width, height, children, ...svgProps }, ref) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" {...svgProps} width={width ?? size ?? "24"} height={height ?? size ?? "24"} ref={ref}>
      <g opacity="0.3">
        <path d="M11.5 21C16.1944 21 20 17.1944 20 12.5C20 11.7258 19.8965 10.9757 19.7025 10.2629L11.5 12.5V4C6.80558 4 3 7.80558 3 12.5C3 17.1944 6.80558 21 11.5 21Z" fill="currentColor" />
        <path d="M19.6071 6.46205C18.5326 4.82807 16.9097 3.58679 15.0003 3L14 9.5L19.6071 6.46205Z" fill="currentColor" />
        <path d="M14 16.5C14 17.3284 13.3284 18 12.5 18C11.6716 18 11 17.3284 11 16.5C11 15.6716 11.6716 15 12.5 15C13.3284 15 14 15.6716 14 16.5Z" fill="currentColor" />
        <path d="M8 13.5C8 13.7761 7.77614 14 7.5 14C7.22386 14 7 13.7761 7 13.5C7 13.2239 7.22386 13 7.5 13C7.77614 13 8 13.2239 8 13.5Z" fill="currentColor" />
      </g>
      <path d="M8 13.5C8 13.7761 7.77614 14 7.5 14C7.22386 14 7 13.7761 7 13.5C7 13.2239 7.22386 13 7.5 13C7.77614 13 8 13.2239 8 13.5Z" fill="currentColor" />
      <path d="M8 9V9.01M17 14V14.01M20 12.5C20 17.1944 16.1944 21 11.5 21C6.80558 21 3 17.1944 3 12.5C3 7.80558 6.80558 4 11.5 4V12.5L19.7025 10.2629C19.8965 10.9757 20 11.7258 20 12.5ZM15.0003 3C16.9097 3.58679 18.5326 4.82807 19.6071 6.46205L14 9.5L15.0003 3ZM14 16.5C14 17.3284 13.3284 18 12.5 18C11.6716 18 11 17.3284 11 16.5C11 15.6716 11.6716 15 12.5 15C13.3284 15 14 15.6716 14 16.5ZM8 13.5C8 13.7761 7.77614 14 7.5 14C7.22386 14 7 13.7761 7 13.5C7 13.2239 7.22386 13 7.5 13C7.77614 13 8 13.2239 8 13.5Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      {children}
    </svg>
  )
})

IconPizza.displayName = "IconPizza"

export default IconPizza
