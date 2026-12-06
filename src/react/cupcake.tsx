import { forwardRef, type ComponentPropsWithoutRef } from "react"

type IconProps = Omit<ComponentPropsWithoutRef<"svg">, "size" | "dangerouslySetInnerHTML"> & { size?: number | string }

const IconCupcake = forwardRef<SVGSVGElement, IconProps>(function IconCupcake({ size, width, height, children, ...svgProps }, ref) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" {...svgProps} width={width ?? size ?? "24"} height={height ?? size ?? "24"} ref={ref}>
      <g opacity="0.3">
        <path d="M7 14C5.34315 14 4 12.6569 4 11C4 9.34315 5.34315 8 7 8C7.03336 8 7.06659 8.00055 7.09969 8.00163C7.56233 5.71858 9.58047 4 12 4C14.4195 4 16.4377 5.71858 16.9003 8.00163C16.9334 8.00055 16.9666 8 17 8C18.6569 8 20 9.34315 20 11C20 12.6569 18.6569 14 17 14H7Z" fill="currentColor" />
        <path d="M16.5363 18.8381L19 13.5H5L7.46396 18.8386C7.79087 19.5469 8.49956 20 9.27966 20H14.7203C15.5004 20 16.2093 19.5464 16.5363 18.8381Z" fill="currentColor" />
      </g>
      <path d="M19 13.5L16.5363 18.8381C16.2093 19.5464 15.5004 20 14.7203 20H9.27966C8.49956 20 7.79065 19.5464 7.46375 18.8381L5 13.5M7 14C5.34315 14 4 12.6569 4 11C4 9.34315 5.34315 8 7 8C7.03336 8 7.06659 8.00055 7.09969 8.00163C7.56233 5.71858 9.58047 4 12 4C14.4195 4 16.4377 5.71858 16.9003 8.00163C16.9334 8.00055 16.9666 8 17 8C18.6569 8 20 9.34315 20 11C20 12.6569 18.6569 14 17 14H7Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      {children}
    </svg>
  )
})

IconCupcake.displayName = "IconCupcake"

export default IconCupcake
