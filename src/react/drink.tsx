import { forwardRef, type ComponentPropsWithoutRef } from "react"

type IconProps = Omit<ComponentPropsWithoutRef<"svg">, "size" | "dangerouslySetInnerHTML"> & { size?: number | string }

const IconDrink = forwardRef<SVGSVGElement, IconProps>(function IconDrink({ size, width, height, children, ...svgProps }, ref) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" {...svgProps} width={width ?? size ?? "24"} height={height ?? size ?? "24"} ref={ref}>
      <path opacity="0.3" d="M7.5 4C6.67157 4 6 4.67157 6 5.5V7C6 7.02833 6.00118 7.05639 6.00349 7.08412C5.41907 7.28905 5 7.84559 5 8.5V10C5 10.5506 5.44502 10.9973 5.99501 11L6.91491 20.199C7.01715 21.2214 7.87748 22 8.90499 22H15.095C16.1225 22 16.9828 21.2214 17.0851 20.199L18.005 11C18.555 10.9973 19 10.5506 19 10V8.5C19 7.84559 18.5809 7.28906 17.9965 7.08413C17.9988 7.05639 18 7.02833 18 7V5.5C18 4.67157 17.3284 4 16.5 4C13.0859 4 10.9915 4 7.5 4Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
      <path d="M7 7.99988V5.49988C7 5.22373 7.22386 4.99988 7.5 4.99988H12M12 4.99988H16.5C16.7761 4.99988 17 5.22373 17 5.49988V7.99988M12 4.99988L12.0001 4.40861L13.0001 3M6 9.99988V8.49988C6 8.22373 6.22386 7.99988 6.5 7.99988H17.5C17.7761 7.99988 18 8.22373 18 8.49988V9.99988M7 10.9999H17L16.09 20.0994C16.0389 20.6106 15.6088 20.9999 15.095 20.9999H8.90499C8.39124 20.9999 7.96107 20.6106 7.90995 20.0994L7 10.9999Z" strokeWidth="2" strokeLinecap="round" stroke="currentColor" />
      {children}
    </svg>
  )
})

IconDrink.displayName = "IconDrink"

export default IconDrink
